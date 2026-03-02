import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import TechTooltip from '../components/TechTooltip';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'thought-process', label: 'Thought Process' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'capacity', label: 'Capacity Estimation' },
  { id: 'why-architecture', label: 'Why This Architecture' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'data-ingestion', label: 'Data Ingestion & Preprocessing' },
  { id: 'distributed-training', label: 'Distributed Training' },
  { id: 'hyperparameter-tuning', label: 'Hyperparameter Tuning' },
  { id: 'experiment-tracking', label: 'Experiment Tracking & Registry' },
  { id: 'training-infrastructure', label: 'Training Infrastructure' },
  { id: 'model-validation', label: 'Model Validation & Promotion' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ModelTrainingPipeline() {
  const [activeSection, setActiveSection] = useState('summary');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -60% 0px' }
    );

    tocItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      <div className="container" style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
        {/* Table of Contents - Sidebar */}
        <aside style={{ width: 220, flexShrink: 0, position: 'sticky', top: 'calc(var(--nav-height) + 24px)' }} className="toc-sidebar">
          <style>{`
            @media (max-width: 1024px) {
              .toc-sidebar { display: none !important; }
            }
          `}</style>
          <div className="toc">
            <div className="toc__title">On This Page</div>
            <ul className="toc__list">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="problem-detail" style={{ flex: 1, minWidth: 0 }}>
          {/* Back Link */}
          <Link to="/problems" className="back-link">
            ← Back to Problems
          </Link>

          {/* Header */}
          <motion.div
            className="problem-detail__header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="problem-detail__difficulty problem-detail__difficulty--hard">
              Hard
            </span>
            <h1 className="problem-detail__title">Design a Model Training Pipeline at Scale</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #59</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Google, Meta, Amazon, Microsoft, Netflix</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">Distributed Systems</span>
              <span className="tag tag--database">AI Architecture</span>
              <span className="tag tag--scalability">Data Engineering</span>
            </div>
          </motion.div>

          {/* ============ SUMMARY ============ */}
          <section id="summary">
            <AnimatedSection>
              <div className="summary-box">
                <div className="summary-box__title">Quick Summary</div>
                <div className="summary-box__content">
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Problem</span>
                    <span className="summary-box__item-value">Design an end-to-end ML training pipeline that handles petabyte-scale data, distributed GPU training, and continuous model delivery</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">50+ PB training data, 10,000+ GPU cluster, 500+ experiments/day, 100+ models in production</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Distributed training orchestration, data pipeline throughput, GPU utilization, experiment reproducibility</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, Kubernetes, Spark, Kafka, S3, MLflow, Airflow, Prometheus</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INTRODUCTION ============ */}
          <section id="introduction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📌</span>
                  Introduction
                </h2>
                <p>
                  A model training pipeline is the backbone of any AI-driven organization. It encompasses everything
                  from raw data ingestion and feature engineering through distributed model training, hyperparameter
                  optimization, experiment tracking, and finally model validation and deployment. Companies like
                  Google, Meta, and Netflix train thousands of models daily, from recommendation engines and content
                  ranking models to fraud detection systems and natural language understanding models.
                </p>
                <p>
                  At scale, training a single large language model can consume <strong>thousands of GPUs for weeks</strong>,
                  costing millions of dollars in compute. A recommendation model at Netflix processes{' '}
                  <strong>petabytes of viewing history</strong> and retrains daily. Google trains over{' '}
                  <strong>10,000 models per day</strong> across its infrastructure. The training pipeline must
                  orchestrate all of this reliably, efficiently, and reproducibly.
                </p>
                <p>
                  Designing this system tests your understanding of distributed computing, data engineering, GPU
                  cluster management, ML operations (MLOps), and the trade-offs between training throughput, cost
                  efficiency, and model quality. It is one of the most challenging system design problems because it
                  spans multiple engineering disciplines.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem has enormous scope. Clarify with your interviewer whether they want breadth
                    (end-to-end pipeline overview) or depth (deep dive into distributed training or data
                    preprocessing). Most interviewers expect you to sketch the full pipeline, then zoom into
                    1-2 components. Prioritize distributed training and data ingestion since those are the
                    hardest sub-problems.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ THOUGHT PROCESS ============ */}
          <section id="thought-process">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  System design is not about memorizing architectures. It is about <strong>deriving the
                  architecture from first principles</strong> using a systematic framework. Here is the exact
                  mental model a senior ML engineer or interviewer expects you to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Stages
                </h3>
                <p>
                  A model training pipeline, at its core, is a series of data transformations. Strip away the
                  buzzwords and reduce it to fundamental stages:
                </p>
                <ul className="inline-list">
                  <li><strong>Data stage:</strong> Raw data arrives, gets validated, cleaned, and transformed into features suitable for training.</li>
                  <li><strong>Training stage:</strong> A model architecture consumes features, computes gradients, and iteratively updates weights across distributed hardware.</li>
                  <li><strong>Evaluation stage:</strong> Trained models are validated against holdout data, compared to baselines, and promoted (or rejected) for production deployment.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>bottleneck asymmetry</strong>.
                  The data stage is I/O-bound (reading petabytes from storage). The training stage is
                  compute-bound (GPU matrix multiplications). The evaluation stage is latency-sensitive
                  (fast feedback loops accelerate research). Each stage requires fundamentally different
                  optimization strategies.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you start with "Let me decompose this into data, training, and evaluation stages and
                    understand the bottleneck profile of each," you immediately signal systems-level thinking.
                    Most candidates jump straight to "use PyTorch with Kubernetes" without understanding why.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to allocate
                  our design effort:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It Is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Training Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Synchronizing gradient updates across 1000+ GPUs with minimal communication overhead. A single slow GPU (straggler) can bottleneck the entire training run. Network bandwidth between nodes becomes the limiting factor.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Pipeline at Petabyte Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Processing 50+ PB of raw data into training-ready features. Data must be shuffled, augmented, and streamed to GPUs faster than GPUs can consume it. If the data pipeline is slower than GPU throughput, expensive GPUs sit idle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fault Tolerance and Checkpointing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A training run on 1000 GPUs for 2 weeks has a near-certain probability of hardware failure. Without checkpointing, a single GPU failure restarts the entire run from scratch, wasting days of compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hyperparameter Optimization</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>The search space is enormous (learning rate, batch size, architecture choices). Each evaluation costs GPU-hours. Naive grid search is exponentially expensive. Need intelligent search strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experiment Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>500+ experiments per day across dozens of teams. Each experiment must be fully reproducible: same data, same code, same hyperparameters must yield the same result. Metadata management at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Validation and Promotion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium-Low</td>
                        <td>Well-understood patterns from CI/CD. The challenge is defining quality gates specific to ML: statistical significance of metric improvements, fairness checks, latency constraints.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Distributed training and data pipeline throughput are the hardest
                  problems. This is where 60% of your design effort should go. An interviewer will probe your
                  understanding of data parallelism, gradient synchronization, and I/O bottlenecks.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>50+ PB of training data</strong> — No single machine has this storage capacity.
                    We need distributed object storage (<TechTooltip techId="s3">S3</TechTooltip>) or a
                    distributed file system (HDFS). Data must be partitioned and streamed, not loaded in full.
                  </li>
                  <li>
                    <strong>10,000+ GPUs</strong> — Cannot be managed manually. Need a cluster orchestrator
                    (<TechTooltip techId="kubernetes">Kubernetes</TechTooltip>) with GPU-aware scheduling.
                    GPU failures are not rare events; they are statistical certainties at this scale.
                  </li>
                  <li>
                    <strong>500+ experiments/day</strong> — Each experiment involves code, data snapshots,
                    hyperparameters, and metrics. Manual tracking is impossible. Need automated experiment
                    tracking (<TechTooltip techId="mlflow">MLflow</TechTooltip>) with version control for everything.
                  </li>
                  <li>
                    <strong>Multi-billion parameter models</strong> — A single model with 175B parameters
                    requires ~350 GB in FP16. No single GPU (80 GB A100) can hold this. Model parallelism
                    across multiple GPUs is not optional, it is physically required.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    Kubernetes for GPU scheduling not because it is trendy, but because manually assigning
                    training jobs to 10,000 GPUs with fault recovery is humanly impossible. The constraint
                    forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the full pipeline from data lake to deployment. Identify every stage, data store, and orchestration layer. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into distributed training strategies (data parallel vs. model parallel vs. pipeline parallel) and the data ingestion pipeline. This is where you prove depth.',
                    },
                    {
                      title: 'Infrastructure and Resource Management',
                      desc: 'Design the GPU cluster topology, spot instance strategy, and checkpointing mechanism. Show you understand the cost-performance trade-offs of GPU compute.',
                    },
                    {
                      title: 'Experiment Tracking and Model Registry',
                      desc: 'Define how experiments are tracked, models are versioned, and artifacts are stored. This is what enables reproducibility and team collaboration.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does your data pipeline feed GPUs fast enough? Can your checkpoint frequency survive mean-time-between-failures? Numbers catch wishful thinking.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates treat this as a pure ML problem and focus on model architectures (transformers,
                    CNNs). This is a <strong>systems design</strong> problem. The interviewer wants to hear about
                    data pipelines, distributed computing, fault tolerance, and infrastructure, not about
                    attention mechanisms or loss functions.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REQUIREMENTS ============ */}
          <section id="requirements">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📋</span>
                  Requirements
                </h2>
                <p>
                  Before diving into the design, let us define the functional and non-functional requirements.
                  In an interview, discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest and preprocess petabyte-scale training data from multiple sources</li>
                      <li>Support distributed training across thousands of GPUs</li>
                      <li>Enable data parallel, model parallel, and pipeline parallel training strategies</li>
                      <li>Automate hyperparameter tuning with intelligent search algorithms</li>
                      <li>Track all experiments with full reproducibility (code, data, config, metrics)</li>
                      <li>Version and store trained model artifacts in a model registry</li>
                      <li>Validate models against quality gates before production promotion</li>
                      <li>Support continuous training with automated retraining triggers</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High GPU utilization (target 85%+ across the cluster)</li>
                      <li>Fault tolerance: survive individual GPU/node failures without restarting from scratch</li>
                      <li>Data pipeline throughput must exceed GPU consumption rate (no GPU idle time)</li>
                      <li>Checkpoint overhead must be less than 5% of total training time</li>
                      <li>Experiment metadata query latency under 500ms for 10M+ experiments</li>
                      <li>Support 500+ concurrent training jobs across multiple teams</li>
                      <li>Cost optimization: leverage spot/preemptible instances for 60%+ cost reduction</li>
                      <li>End-to-end pipeline latency from data change to deployed model under 24 hours</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"85%+ GPU utilization"</strong> — GPUs cost $1-3/hour each. A 10,000 GPU cluster
                    costs $10,000-30,000 per hour. At 50% utilization, you are wasting $5,000-15,000/hour.
                    This single requirement drives the need for GPU-aware scheduling, data pipeline
                    optimization, and efficient communication primitives. Every percentage point of utilization
                    improvement saves millions annually.
                    <br /><br />
                    <strong>"Survive individual GPU failures"</strong> — With 10,000 GPUs running 24/7, the
                    mean time between failures (MTBF) for the cluster is approximately 1-2 hours. A training
                    run lasting 2 weeks will experience dozens of hardware failures. Without checkpointing,
                    every failure restarts from zero, making large-scale training literally impossible.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the training pipeline itself: data ingestion through model
                    validation. We will not cover model serving/inference infrastructure or feature stores for
                    online serving in depth, but will note how they connect to the pipeline.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CAPACITY ESTIMATION ============ */}
          <section id="capacity">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧮</span>
                  Capacity Estimation
                </h2>
                <p>
                  Back-of-the-envelope calculations are not just an interview ritual — they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50+ PB</div>
                    <div className="estimation-card__label">Training Data</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10,000+</div>
                    <div className="estimation-card__label">GPUs in Cluster</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Experiments/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">85%+</div>
                    <div className="estimation-card__label">GPU Utilization Target</div>
                  </motion.div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Calculation</th>
                        <th>Result</th>
                        <th>Design Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Cost</td>
                        <td>10,000 GPUs x $2/hr x 24h x 365d</td>
                        <td><code>~$175M/year</code></td>
                        <td>Every 1% utilization improvement saves $1.75M/year. GPU scheduling efficiency is a top priority.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Pipeline Throughput</td>
                        <td>10,000 GPUs x 4 GB/s per GPU</td>
                        <td><code>~40 TB/s aggregate</code></td>
                        <td>Data must be prefetched and cached locally. Remote storage cannot sustain this bandwidth continuously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Size (Large Model)</td>
                        <td>175B params x 2 bytes (FP16) + optimizer state</td>
                        <td><code>~1 TB per checkpoint</code></td>
                        <td>Checkpoints every 30 min. Need high-throughput storage (parallel writes to S3 or distributed FS).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Storage/Month</td>
                        <td>1 TB x 48/day x 30 days x 10 active runs</td>
                        <td><code>~14.4 PB/month</code></td>
                        <td>Need lifecycle policies: keep last 5 checkpoints, archive rest to cold storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster MTBF</td>
                        <td>10,000 GPUs, single GPU MTBF ~10,000 hrs</td>
                        <td><code>~1 failure/hour</code></td>
                        <td>Checkpointing is not optional. Elastic training (auto-recover from failures) is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experiment Metadata</td>
                        <td>500 experiments/day x 365 x 5 years</td>
                        <td><code>~912K experiments</code></td>
                        <td>Need indexed metadata store. Each experiment has 100+ metrics and parameters. PostgreSQL with proper indexing suffices.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Artifact Storage</td>
                        <td>Avg 5 GB/model x 500/day x 365</td>
                        <td><code>~912 TB/year</code></td>
                        <td>S3 with versioning. Most artifacts are intermediate; only production models need long-term retention.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The GPU Utilization Imperative</strong>
                    At $175M/year in GPU costs, this pipeline is dominated by compute expense. The most
                    impactful optimization is not a faster algorithm — it is keeping GPUs busy. Every time
                    a GPU waits for data, waits for gradient synchronization, or sits idle between jobs,
                    you are burning money. This insight drives the entire architecture: fast data pipelines,
                    efficient collective communication, and aggressive job scheduling.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WHY THIS ARCHITECTURE ============ */}
          <section id="why-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Why This Architecture: Deriving Each Component
                </h2>
                <p>
                  Every box in the architecture diagram exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Data Lake (S3)?',
                      desc: 'Constraint: 50+ PB of heterogeneous training data (images, text, logs, embeddings) from dozens of sources. No relational database can store 50 PB affordably. S3 provides unlimited capacity at $0.023/GB/month, with 11 nines durability. The data lake is schema-on-read — raw data lands first, transformations happen downstream. This decouples data producers from training consumers.',
                    },
                    {
                      title: 'Why Apache Spark for Preprocessing?',
                      desc: 'Constraint: Transforming petabytes of raw data into training features. A single machine cannot process 50 PB in any reasonable time. Spark distributes the workload across hundreds of worker nodes, processing data in parallel. Why Spark over Flink? Batch preprocessing of training data is not latency-sensitive (hours are acceptable). Spark excels at batch workloads with its mature ecosystem of data connectors and transformation libraries.',
                    },
                    {
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: Multiple teams train models on overlapping features. Without a feature store, Team A computes "user_click_rate_7d" differently from Team B, causing silent data inconsistency. A feature store provides a single source of truth for feature definitions and values. It also bridges training (batch features) and serving (real-time features), preventing training-serving skew.',
                    },
                    {
                      title: 'Why Kubernetes for Training Orchestration?',
                      desc: 'Constraint: 500+ concurrent jobs competing for 10,000 GPUs. Jobs have different resource requirements (some need 8 GPUs, others need 256). Manual allocation is impossible. Kubernetes with GPU-aware scheduling assigns GPUs to jobs, handles preemption (higher-priority jobs can reclaim GPUs), auto-restarts failed pods, and provides resource quotas per team.',
                    },
                    {
                      title: 'Why Distributed Training Frameworks (PyTorch DDP)?',
                      desc: 'Constraint: A 175B parameter model requires 350 GB of memory. The largest GPU has 80 GB. Even for smaller models, training on a single GPU takes weeks when hours are needed. PyTorch Distributed Data Parallel (DDP) splits data across GPUs, computes gradients in parallel, and synchronizes with AllReduce. For models too large for one GPU, FSDP (Fully Sharded Data Parallel) or pipeline parallelism shards the model itself.',
                    },
                    {
                      title: 'Why MLflow for Experiment Tracking?',
                      desc: 'Constraint: 500+ experiments/day. Without tracking, researchers cannot reproduce results, compare runs, or audit model lineage. MLflow logs every hyperparameter, metric, code version, and artifact. It provides a model registry for versioning and promotion stages (staging to production). Why MLflow over custom solution? It is open-source, integrates with PyTorch/TensorFlow natively, and avoids vendor lock-in.',
                    },
                    {
                      title: 'Why Kafka for Pipeline Events?',
                      desc: 'Constraint: Multiple stages must communicate asynchronously. When new data arrives, preprocessing must trigger. When training completes, validation must start. When a model is promoted, deployment must begin. Kafka decouples these stages: each publishes events, downstream consumers react independently. If the validation service is slow, training is unaffected.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for Monitoring?',
                      desc: 'Constraint: 10,000 GPUs generating metrics (utilization, temperature, memory, throughput). Training jobs emitting loss curves, learning rates, gradient norms. Need real-time visibility into cluster health and training progress. Prometheus scrapes metrics at 15-second intervals. Grafana visualizes dashboards. Alerts fire when GPU utilization drops below threshold or training loss diverges.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Notice that we did not start with "let us use Kubernetes and PyTorch." We started with
                    constraints (GPU count, data volume, failure rates) and derived the technology choices.
                    This is the difference between a junior engineer who lists technologies and a senior
                    engineer who justifies them. In an interview, the justification IS the answer.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HIGH-LEVEL ARCHITECTURE ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have justified every component, let us see how they connect. The pipeline
                  follows a staged architecture where data flows left-to-right through transformation
                  stages, with experiment tracking and monitoring as cross-cutting concerns overlaying
                  every stage.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, marginTop: 20, overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', minWidth: 800, height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-purple" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a78bfa" />
                      </marker>
                      <linearGradient id="dataLakeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="pipelineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="featureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="trainingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="registryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="validationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f472b6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#db2777" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="deployGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <rect width="1100" height="620" fill="url(#grid)" />

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Model Training Pipeline Architecture</text>

                    {/* === Main Pipeline Row (y=180) === */}

                    {/* Data Lake */}
                    <rect x="20" y="150" width="120" height="80" rx="12" fill="url(#dataLakeGrad)" stroke="#0ea5e9" strokeWidth="1.5" />
                    <text x="80" y="180" textAnchor="middle" fill="#0ea5e9" fontSize="11" fontWeight="700">Data Lake</text>
                    <text x="80" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">(S3 / HDFS)</text>
                    <text x="80" y="212" textAnchor="middle" fill="#64748b" fontSize="8">50+ PB</text>

                    {/* Arrow: Data Lake -> Data Pipeline */}
                    <line x1="140" y1="190" x2="175" y2="190" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Data Pipeline */}
                    <rect x="180" y="150" width="120" height="80" rx="12" fill="url(#pipelineGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="240" y="180" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Data Pipeline</text>
                    <text x="240" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">(Spark / Flink)</text>
                    <text x="240" y="212" textAnchor="middle" fill="#64748b" fontSize="8">ETL + Validation</text>

                    {/* Arrow: Data Pipeline -> Feature Store */}
                    <line x1="300" y1="190" x2="335" y2="190" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Feature Store */}
                    <rect x="340" y="150" width="120" height="80" rx="12" fill="url(#featureGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="400" y="180" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Feature Store</text>
                    <text x="400" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">(Redis + S3)</text>
                    <text x="400" y="212" textAnchor="middle" fill="#64748b" fontSize="8">Versioned Features</text>

                    {/* Arrow: Feature Store -> Training Cluster */}
                    <line x1="460" y1="190" x2="495" y2="190" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Training Cluster (larger box) */}
                    <rect x="500" y="130" width="160" height="120" rx="12" fill="url(#trainingGrad)" stroke="#ef4444" strokeWidth="2" />
                    <text x="580" y="158" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="700">Training Cluster</text>
                    <text x="580" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9">(PyTorch + K8s)</text>
                    {/* GPU icons */}
                    <rect x="520" y="186" width="28" height="18" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="534" y="199" textAnchor="middle" fill="#ef4444" fontSize="7" fontWeight="600">GPU</text>
                    <rect x="554" y="186" width="28" height="18" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="568" y="199" textAnchor="middle" fill="#ef4444" fontSize="7" fontWeight="600">GPU</text>
                    <rect x="588" y="186" width="28" height="18" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="602" y="199" textAnchor="middle" fill="#ef4444" fontSize="7" fontWeight="600">GPU</text>
                    <rect x="622" y="186" width="28" height="18" rx="3" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="636" y="199" textAnchor="middle" fill="#ef4444" fontSize="7" fontWeight="600">GPU</text>
                    <text x="580" y="230" textAnchor="middle" fill="#64748b" fontSize="8">10,000+ GPUs</text>

                    {/* Arrow: Training Cluster -> Model Registry */}
                    <line x1="660" y1="190" x2="695" y2="190" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Model Registry */}
                    <rect x="700" y="150" width="120" height="80" rx="12" fill="url(#registryGrad)" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="760" y="178" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">Model Registry</text>
                    <text x="760" y="194" textAnchor="middle" fill="#94a3b8" fontSize="9">(MLflow)</text>
                    <text x="760" y="210" textAnchor="middle" fill="#64748b" fontSize="8">Versioned Artifacts</text>

                    {/* Arrow: Model Registry -> Validation */}
                    <line x1="820" y1="190" x2="855" y2="190" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Validation */}
                    <rect x="860" y="150" width="100" height="80" rx="12" fill="url(#validationGrad)" stroke="#f472b6" strokeWidth="1.5" />
                    <text x="910" y="180" textAnchor="middle" fill="#f472b6" fontSize="11" fontWeight="700">Validation</text>
                    <text x="910" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">A/B + Shadow</text>
                    <text x="910" y="212" textAnchor="middle" fill="#64748b" fontSize="8">Quality Gates</text>

                    {/* Arrow: Validation -> Deployment */}
                    <line x1="960" y1="190" x2="985" y2="190" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Deployment */}
                    <rect x="990" y="150" width="90" height="80" rx="12" fill="url(#deployGrad)" stroke="#34d399" strokeWidth="1.5" />
                    <text x="1035" y="180" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">Deploy</text>
                    <text x="1035" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">Production</text>
                    <text x="1035" y="212" textAnchor="middle" fill="#64748b" fontSize="8">Serving</text>

                    {/* === Cross-cutting: Experiment Tracker (top) === */}
                    <rect x="300" y="50" width="500" height="55" rx="10" fill="rgba(168,85,247,0.08)" stroke="#a78bfa" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="550" y="73" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">Experiment Tracker (MLflow / W&B)</text>
                    <text x="550" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">Params, Metrics, Artifacts, Code Versions, Data Lineage</text>

                    {/* Dotted lines from components to experiment tracker */}
                    <line x1="400" y1="150" x2="400" y2="105" stroke="#a78bfa" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="580" y1="130" x2="580" y2="105" stroke="#a78bfa" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="760" y1="150" x2="760" y2="105" stroke="#a78bfa" strokeWidth="0.8" strokeDasharray="4,3" />

                    {/* === Cross-cutting: Hyperparameter Optimizer (below training) === */}
                    <rect x="430" y="290" width="200" height="50" rx="10" fill="rgba(251,191,36,0.08)" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="530" y="312" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">Hyperparameter Optimizer</text>
                    <text x="530" y="328" textAnchor="middle" fill="#94a3b8" fontSize="8">Bayesian Opt / Early Stopping</text>

                    {/* Arrow: HP Optimizer <-> Training Cluster (bidirectional) */}
                    <line x1="560" y1="290" x2="575" y2="250" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />
                    <line x1="540" y1="250" x2="525" y2="290" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4,3" />

                    {/* === Cross-cutting: Monitoring (bottom) === */}
                    <rect x="180" y="390" width="720" height="55" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="540" y="413" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Monitoring and Alerting (Prometheus + Grafana)</text>
                    <text x="540" y="430" textAnchor="middle" fill="#94a3b8" fontSize="9">GPU Utilization, Training Loss, Data Pipeline Throughput, Cluster Health</text>

                    {/* Dotted lines from components to monitoring */}
                    <line x1="240" y1="230" x2="240" y2="390" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="400" y1="230" x2="400" y2="390" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="580" y1="250" x2="580" y2="390" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="760" y1="230" x2="760" y2="390" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4,3" />
                    <line x1="910" y1="230" x2="910" y2="390" stroke="#10b981" strokeWidth="0.8" strokeDasharray="4,3" />

                    {/* === Orchestrator (Airflow) at very bottom === */}
                    <rect x="320" y="480" width="460" height="50" rx="10" fill="rgba(96,165,250,0.08)" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="550" y="503" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">Pipeline Orchestrator (Apache Airflow)</text>
                    <text x="550" y="519" textAnchor="middle" fill="#94a3b8" fontSize="9">DAG Scheduling, Dependency Management, Retry Logic, SLA Monitoring</text>

                    {/* Arrow from Airflow up to monitoring */}
                    <line x1="550" y1="480" x2="550" y2="445" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,3" />

                    {/* === Event Bus (Kafka) connecting stages === */}
                    <rect x="180" y="560" width="720" height="40" rx="8" fill="rgba(249,115,22,0.08)" stroke="#f97316" strokeWidth="1" />
                    <text x="540" y="585" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700">Event Bus (Kafka) — Data Ready | Training Complete | Model Promoted | Validation Passed</text>

                    {/* Dotted lines from Kafka to key components */}
                    <line x1="240" y1="560" x2="240" y2="445" stroke="#f97316" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="580" y1="560" x2="580" y2="445" stroke="#f97316" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="760" y1="560" x2="760" y2="445" stroke="#f97316" strokeWidth="0.8" strokeDasharray="3,3" />

                    {/* Legend */}
                    <rect x="20" y="560" width="130" height="50" rx="8" fill="rgba(15,23,42,0.5)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.5" />
                    <text x="30" y="577" fill="#94a3b8" fontSize="8" fontWeight="600">LEGEND</text>
                    <line x1="30" y1="588" x2="50" y2="588" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="55" y="592" fill="#94a3b8" fontSize="8">Data Flow</text>
                    <line x1="30" y1="600" x2="50" y2="600" stroke="#a78bfa" strokeWidth="0.8" strokeDasharray="4,3" />
                    <text x="55" y="604" fill="#94a3b8" fontSize="8">Metadata Flow</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Stage-by-Stage Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Data Lake (S3 / HDFS)',
                      desc: 'The single source of truth for all raw training data. Stores structured data (logs, tables), unstructured data (images, text, audio), and pre-computed embeddings. Why a data lake and not a data warehouse? Training data is heterogeneous — you cannot force images and text into the same relational schema. The data lake stores everything in its native format. Schema is applied during the ETL stage when specific training datasets are constructed.',
                    },
                    {
                      title: 'Data Pipeline (Spark + Flink)',
                      desc: 'Transforms raw data into training-ready datasets. Spark handles batch preprocessing (daily recomputation of feature tables). Flink handles streaming features that need near-real-time updates. Why both? Some features (user lifetime value) are computed daily in batch. Others (recent click rate) must update continuously. Using only batch would make streaming features stale; using only streaming would make historical features expensive to recompute.',
                    },
                    {
                      title: 'Feature Store (Redis + S3)',
                      desc: 'Centralized repository for versioned features. Redis serves the online path (low-latency feature lookups during inference). S3 stores the offline path (batch feature tables used during training). The feature store ensures training and serving use identical feature definitions, eliminating the training-serving skew that is the most common cause of ML production failures.',
                    },
                    {
                      title: 'Training Cluster (PyTorch + Kubernetes)',
                      desc: 'The compute engine. Kubernetes manages GPU allocation, job scheduling, and fault recovery. PyTorch handles the actual training loop with distributed strategies (DDP, FSDP, pipeline parallelism). Why Kubernetes over a custom scheduler? K8s provides battle-tested scheduling, health checks, auto-restart, and a massive ecosystem of operators. Building a custom GPU scheduler would take years and still be less reliable.',
                    },
                    {
                      title: 'Model Registry (MLflow)',
                      desc: 'Stores versioned model artifacts with full lineage (which data, code, and hyperparameters produced this model). Models progress through stages: None, Staging, Production, Archived. Why a registry and not just S3? A registry adds semantic metadata — you can query "show me all production models trained on dataset v3.2 in the last month." S3 only gives you file paths.',
                    },
                    {
                      title: 'Validation and Deployment',
                      desc: 'Automated quality gates evaluate models before production promotion. Shadow deployment routes real traffic to the new model without affecting users (predictions are logged but not served). A/B testing gates require statistical significance before full rollout. Why this rigor? A bad model in production can cost millions in revenue (wrong recommendations) or cause harm (biased content moderation).',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA INGESTION & PREPROCESSING ============ */}
          <section id="data-ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Data Ingestion and Preprocessing
                </h2>
                <p>
                  The data pipeline is the foundation of the entire training system. If the data is wrong,
                  every model trained on it is wrong. If the data pipeline is slow, expensive GPUs sit idle.
                  This stage is where most ML pipeline failures originate.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  ETL Pipeline Design
                </h3>
                <p>
                  Data flows through three transformation stages, each with distinct responsibilities:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Extract: Data Ingestion',
                      desc: 'Raw data arrives from multiple sources: application databases (PostgreSQL replicas), event streams (Kafka topics), third-party APIs, and data vendors. Ingestion runs on Apache Spark, reading from source systems in parallel across hundreds of worker nodes. Data lands in the data lake in raw, immutable form. Why immutable? If a bug in transformation logic corrupts data, the raw layer allows re-processing from scratch without re-extracting from source systems.',
                    },
                    {
                      title: 'Transform: Data Cleaning and Feature Engineering',
                      desc: 'Spark jobs clean data (handle nulls, remove duplicates, fix encoding issues), apply business logic transformations (compute derived features like "7-day rolling average click rate"), and join multiple data sources. Feature engineering is the most impactful step — a well-engineered feature can improve model accuracy more than a better architecture. Transformations are defined as code in version control, making them reproducible and auditable.',
                    },
                    {
                      title: 'Load: Feature Store Population',
                      desc: 'Transformed features are written to the feature store with versioning. Each feature set gets a version tag (e.g., features_v3.2_2026-02-15). Training jobs reference specific versions, ensuring reproducibility. The feature store supports both batch loading (full recomputation) and incremental updates (append new data without recomputing everything). Why versioning? If model v42 performs better than v43, you need to know exactly which features each used.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Data Validation Framework
                </h3>
                <p>
                  Data quality issues are the number one cause of model degradation in production. We
                  implement automated validation at every stage of the pipeline:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Validation Type</th>
                        <th>What It Checks</th>
                        <th>Action on Failure</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Validation</td>
                        <td>Column names, types, and required fields match expected schema</td>
                        <td>Block pipeline, alert data engineering team</td>
                        <td>A new column appears in source data; a required column is missing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistical Drift Detection</td>
                        <td>Feature distributions compared against baseline using KL-divergence and KS-test</td>
                        <td>Alert ML team, optionally block training</td>
                        <td>Mean of "user_age" shifts from 32 to 45, indicating a data collection change</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Completeness Checks</td>
                        <td>Null rate per column is below configured threshold</td>
                        <td>Block pipeline if critical features exceed 5% null rate</td>
                        <td>Payment feature has 80% nulls due to upstream outage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness Checks</td>
                        <td>Data timestamp is within expected recency window</td>
                        <td>Alert, delay training until fresh data arrives</td>
                        <td>Daily feature table has not been updated in 48 hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Volume Checks</td>
                        <td>Row count is within expected range (not 10x too small or too large)</td>
                        <td>Block pipeline, investigate upstream</td>
                        <td>Daily events table has 100 rows instead of usual 10M (source outage)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Optimizing Data Pipeline Throughput
                </h3>
                <p>
                  The data pipeline must feed GPUs faster than they consume data. Here are the key
                  optimizations:
                </p>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📦',
                      title: 'Columnar Storage (Parquet)',
                      desc: 'Training data stored in Apache Parquet format. Columnar layout means reading only needed features (10 columns out of 500) skips 98% of I/O. Predicate pushdown filters rows at the storage level before data enters memory.',
                    },
                    {
                      icon: '🔄',
                      title: 'Data Prefetching',
                      desc: 'While the GPU processes batch N, the data loader asynchronously fetches and preprocesses batch N+1 (and N+2, N+3). Multiple worker threads handle I/O in parallel. The GPU never waits for data unless the pipeline is fundamentally undersized.',
                    },
                    {
                      icon: '💾',
                      title: 'Local SSD Caching',
                      desc: 'Frequently accessed datasets are cached on NVMe SSDs attached to training nodes. First epoch reads from S3 (slow); subsequent epochs read from local SSD (10x faster). This is critical for multi-epoch training where the same data is processed 10-100 times.',
                    },
                    {
                      icon: '🗜️',
                      title: 'Mixed Precision Data',
                      desc: 'Features stored as FP16 or INT8 where full precision is not needed. Halving the data size doubles effective I/O throughput. Combined with GPU tensor cores that operate natively in FP16, this delivers 2-3x speedup with negligible accuracy loss.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Data Pipeline Bottleneck Test</strong>
                    <br />
                    Run training with a synthetic data generator (no I/O) and compare throughput to real
                    data. If synthetic is 2x faster, your data pipeline is the bottleneck, not your model
                    or GPUs. At Google, teams measure "GPU active time" vs. "GPU waiting for data" time.
                    Any ratio below 95:5 triggers a data pipeline optimization sprint.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DISTRIBUTED TRAINING ============ */}
          <section id="distributed-training">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Distributed Training Strategies
                </h2>
                <p>
                  Distributed training is the hardest sub-problem in the entire pipeline. The goal is
                  simple: use N GPUs to train N times faster. The challenge is that gradient
                  synchronization, communication overhead, and memory constraints make linear scaling
                  nearly impossible. Here we derive the correct strategy through elimination.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Best For</th>
                        <th>Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Parallel (DDP)</td>
                        <td>Each GPU holds a full copy of the model. Data is split across GPUs. Gradients are averaged via AllReduce after each batch.</td>
                        <td>Models that fit in a single GPU memory (under 80 GB for A100). Most common strategy.</td>
                        <td>Model must fit on one GPU. Communication overhead grows with model size (AllReduce transfers full gradient).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fully Sharded Data Parallel (FSDP)</td>
                        <td>Model parameters, gradients, and optimizer states are sharded across GPUs. Each GPU only holds 1/N of the model. Parameters are gathered on-demand for forward/backward pass.</td>
                        <td>Large models (10B-100B params) that do not fit on a single GPU but have relatively uniform layer sizes.</td>
                        <td>Higher communication volume than DDP (must gather parameters before each layer). Requires high-bandwidth interconnect.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Parallel (Tensor)</td>
                        <td>Individual layers are split across GPUs. For example, a large matrix multiplication is divided so each GPU computes a slice.</td>
                        <td>Single layers too large for one GPU (e.g., embedding tables with billions of entries).</td>
                        <td>Complex to implement. Inter-GPU communication on every forward pass. Requires NVLink or equivalent high-bandwidth interconnect within a node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Parallel</td>
                        <td>Model is divided into sequential stages, each assigned to a different GPU. Data flows through stages like an assembly line. Micro-batching keeps all stages busy.</td>
                        <td>Very deep models (100+ layers) where each stage fits on one GPU but the full model does not.</td>
                        <td>Pipeline bubbles: the first and last stages are idle during ramp-up/ramp-down. Micro-batching reduces but does not eliminate this waste.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Hybrid Parallelism (What We Use)
                </h3>
                <p>
                  For large-scale training (models with more than 10B parameters), no single strategy suffices.
                  We combine them:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Intra-Node: Tensor Parallelism',
                      desc: 'Within a single 8-GPU node connected by NVLink (600 GB/s bandwidth), we use tensor parallelism to split large layers across all 8 GPUs. NVLink provides enough bandwidth for the frequent communication tensor parallelism requires. We never run tensor parallelism across nodes because network bandwidth (100 Gbps = 12.5 GB/s) is 48x slower than NVLink.',
                    },
                    {
                      title: 'Inter-Node: Pipeline Parallelism',
                      desc: 'The model is divided into pipeline stages across nodes. Stage 1 (layers 1-20) runs on Node A, Stage 2 (layers 21-40) on Node B, and so on. Communication between stages is only the activations at stage boundaries — much less data than full gradient synchronization. We use 4-8 micro-batches to minimize pipeline bubbles.',
                    },
                    {
                      title: 'Across Pipeline Replicas: Data Parallelism',
                      desc: 'The entire pipeline (all stages) is replicated N times. Each replica processes different data. Gradients are synchronized across replicas using AllReduce. With FSDP, optimizer states are sharded across replicas, reducing per-GPU memory by the replication factor. This is the outer parallelism layer that provides the bulk of the scaling.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Communication Optimization
                </h3>
                <p>
                  At 1000+ GPUs, communication becomes the dominant cost. Here are the key optimizations:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Optimization</th>
                        <th>Technique</th>
                        <th>Speedup</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gradient Compression</td>
                        <td>Compress gradients to FP16 or INT8 before AllReduce, decompress after</td>
                        <td>2-4x less communication</td>
                        <td>Minor accuracy loss (under 0.1% typically). Some models are sensitive to aggressive quantization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overlapped Communication</td>
                        <td>Start AllReduce for layer N while computing gradients for layer N-1</td>
                        <td>Hides 60-80% of communication latency</td>
                        <td>Increased memory usage (must hold gradients for multiple layers simultaneously).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ring AllReduce</td>
                        <td>Gradients flow in a ring topology. Each GPU sends and receives simultaneously. Total communication is 2(N-1)/N of the gradient size, independent of GPU count.</td>
                        <td>Near-optimal bandwidth utilization</td>
                        <td>Latency scales with ring size. For very large clusters, hierarchical AllReduce (ring within nodes, tree across nodes) is preferred.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gradient Accumulation</td>
                        <td>Compute gradients for K micro-batches before synchronizing. Simulates a larger batch size while reducing communication frequency by K times.</td>
                        <td>Kx fewer AllReduce operations</td>
                        <td>Increases effective batch size, which may require learning rate adjustment. Very large batch sizes can hurt convergence.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Scaling Efficiency Benchmarks</strong>
                    <br />
                    A well-optimized distributed training setup achieves approximately{' '}
                    <strong>90% scaling efficiency</strong> up to 256 GPUs with data parallelism (256 GPUs
                    are 230x faster than 1 GPU, not 256x). Beyond 256 GPUs, efficiency drops to 70-80%
                    due to communication overhead. At 1024 GPUs, expect 65-75% efficiency. These numbers
                    assume 100 Gbps InfiniBand interconnect. With slower Ethernet (25 Gbps), efficiency
                    drops to 40-50% at 256 GPUs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HYPERPARAMETER TUNING ============ */}
          <section id="hyperparameter-tuning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎛️</span>
                  Hyperparameter Tuning
                </h2>
                <p>
                  Hyperparameters (learning rate, batch size, weight decay, architecture choices) have
                  enormous impact on model quality. The search space is typically continuous and
                  high-dimensional. A bad learning rate can cause training to diverge entirely.
                  A good one can improve accuracy by 5-10%. The challenge: each evaluation costs
                  GPU-hours of compute.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Search Strategy Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>GPU Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Grid Search</td>
                        <td>Evaluate every combination on a predefined grid. E.g., LR in [0.001, 0.01, 0.1] x batch size in [32, 64, 128] = 9 trials.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very High</td>
                        <td>Under 3 hyperparameters with known good ranges. Exponentially expensive beyond that.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Random Search</td>
                        <td>Sample hyperparameters randomly from defined distributions. Often finds good configurations faster than grid search.</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>High</td>
                        <td>When you have budget for 50-100 trials. Empirically finds top 5% configurations 3x faster than grid search.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bayesian Optimization</td>
                        <td>Builds a probabilistic model (Gaussian Process or Tree-Parzen Estimator) of the objective function. Each new trial is chosen to maximize expected improvement based on prior results.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Moderate</td>
                        <td>Default choice. Finds near-optimal configurations in 20-50 trials by learning from previous evaluations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Population-Based Training (PBT)</td>
                        <td>Runs a population of trials in parallel. Periodically, poorly performing trials copy hyperparameters from top performers and mutate them.</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>High (but efficient)</td>
                        <td>Dynamic hyperparameters (learning rate schedule). PBT adapts hyperparameters during training, not just at the start.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Early Stopping and Resource Efficiency
                </h3>
                <p>
                  The most impactful optimization for hyperparameter tuning is not finding better configurations
                  faster — it is killing bad configurations sooner:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Successive Halving (SHA)',
                      desc: 'Start 64 trials with a small budget (1 epoch each). Keep the best 32, double their budget (2 epochs). Keep the best 16, double again (4 epochs). Continue halving until 1-2 trials remain with the full budget. Total cost: equivalent to running ~6 full trials instead of 64. This is approximately 10x cheaper than running all 64 to completion.',
                    },
                    {
                      title: 'ASHA (Asynchronous SHA)',
                      desc: 'Same as SHA but trials run asynchronously. When a trial completes a rung (budget level), it is immediately promoted or killed. No need to wait for all trials at a rung to finish. This keeps GPU utilization high — there is no "synchronization barrier" where GPUs sit idle waiting for the slowest trial.',
                    },
                    {
                      title: 'Learning Curve Extrapolation',
                      desc: 'After 10% of training, fit a parametric model to the loss curve. If the extrapolated final loss is worse than the current best, terminate early. This catches doomed trials even before SHA rungs. Combined with ASHA, this can eliminate 80% of wasted compute.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Cost of Tuning</strong>
                    <br />
                    A common interview question: "How do you tune hyperparameters for a model that costs
                    $100K per training run?" Answer: Use Bayesian optimization with ASHA early stopping.
                    Start with small-scale proxy experiments (1/10 data, 1/10 model size) to narrow the search
                    space. Then run 5-10 full-scale trials in the narrowed space. Total cost: ~$500K instead
                    of $6.4M for 64 grid search trials. This demonstrates cost awareness — a critical skill
                    at companies spending $100M+ annually on compute.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EXPERIMENT TRACKING & MODEL REGISTRY ============ */}
          <section id="experiment-tracking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Experiment Tracking and Model Registry
                </h2>
                <p>
                  With 500+ experiments per day across dozens of teams, tracking what was run, with what
                  configuration, and what results it produced is essential. Without systematic experiment
                  tracking, teams waste GPU-hours re-running experiments, cannot reproduce published
                  results, and have no audit trail for production models.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  What We Track per Experiment
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Tracked Items</th>
                        <th>Storage</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code</td>
                        <td>Git commit hash, branch, diff from main, Docker image tag</td>
                        <td><TechTooltip techId="docker">Docker</TechTooltip> registry + Git</td>
                        <td>Exact code that produced the model. "Works on my machine" is not acceptable when debugging production regressions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data</td>
                        <td>Dataset version, feature store snapshot ID, data hash, row count</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> with versioning</td>
                        <td>Same code with different data produces different models. Data versioning is as important as code versioning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hyperparameters</td>
                        <td>All training config: learning rate, batch size, optimizer, schedule, architecture</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Enables reproducing and comparing experiments. "What changed between the model that worked and the one that did not?"</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metrics</td>
                        <td>Loss curves, accuracy, F1, AUC, custom business metrics, per-epoch and per-step</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> + time-series</td>
                        <td>Loss curves reveal training dynamics: is the model underfitting, overfitting, or diverging? Per-step granularity catches mid-training anomalies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Artifacts</td>
                        <td>Model weights, checkpoints, evaluation reports, confusion matrices</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> (avg 5 GB/model)</td>
                        <td>The final output. Model artifacts must be immutable and content-addressed for deployment integrity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Environment</td>
                        <td>GPU type, CUDA version, library versions, cluster topology</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Models can behave differently on different hardware. A model trained on A100 may have subtle numerical differences when run on V100.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Registry Lifecycle
                </h3>
                <p>
                  The model registry (<TechTooltip techId="mlflow">MLflow</TechTooltip>) manages models
                  through a promotion pipeline with defined stages:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage: None (Experimental)',
                      desc: 'Every trained model is automatically logged here. This is the "dumping ground" for all experiment outputs. No quality guarantees. 500+ models land here daily. Retention: 30 days, then auto-archived to cold storage.',
                    },
                    {
                      title: 'Stage: Candidate',
                      desc: 'A researcher manually or automatically promotes a model after reviewing metrics. This triggers automated validation: unit tests on model inputs/outputs, benchmark against baseline on holdout set, fairness and bias checks, latency profiling on target serving hardware.',
                    },
                    {
                      title: 'Stage: Staging',
                      desc: 'Model passes validation and enters shadow deployment. Real production traffic is sent to both the current production model and the staging model. Predictions from the staging model are logged but not served to users. Comparison metrics are collected for 24-72 hours.',
                    },
                    {
                      title: 'Stage: Production',
                      desc: 'Shadow deployment metrics confirm improvement (statistically significant, typically p-value under 0.05). The model is promoted to production via canary rollout: 1% traffic, then 10%, then 50%, then 100%. Automatic rollback if error rate exceeds threshold at any stage.',
                    },
                    {
                      title: 'Stage: Archived',
                      desc: 'Previous production models are archived (not deleted). They are available for instant rollback if the new production model degrades. Retention: 1 year for production models, 30 days for experimental. Archived models are moved to S3 Glacier for cost savings.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>MLflow vs. Weights and Biases</strong>
                    <br />
                    <TechTooltip techId="mlflow">MLflow</TechTooltip> is open-source and self-hosted,
                    giving full control over data and avoiding vendor lock-in. Weights and Biases (W&B)
                    offers superior visualization and collaboration features but is SaaS (data leaves your
                    infrastructure). For companies with strict data governance (finance, healthcare), MLflow
                    is the default. For research teams that prioritize collaboration and experiment
                    visualization, W&B is often preferred. Many teams use both: W&B for interactive
                    exploration, MLflow for the official model registry and promotion pipeline.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING INFRASTRUCTURE ============ */}
          <section id="training-infrastructure">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖥️</span>
                  Training Infrastructure
                </h2>
                <p>
                  The training infrastructure is the physical backbone of the pipeline. At $175M/year in
                  GPU costs, every architectural decision here has direct financial impact. The goal is
                  maximum GPU utilization at minimum cost while maintaining fault tolerance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  GPU Cluster Topology
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Specification</th>
                        <th>Quantity</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU</td>
                        <td>NVIDIA A100 80GB (or H100)</td>
                        <td>10,000+</td>
                        <td>A100 provides 312 TFLOPS FP16, 80 GB HBM2e memory. The 80 GB variant is essential for large models. H100 offers 2x throughput for transformer architectures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node</td>
                        <td>DGX A100 (8 GPUs per node)</td>
                        <td>1,250 nodes</td>
                        <td>8 GPUs connected by NVLink (600 GB/s) within a node. NVLink bandwidth is critical for tensor parallelism. Larger nodes (16 GPUs) exist but have diminishing returns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network</td>
                        <td>400 Gbps InfiniBand HDR</td>
                        <td>Fat-tree topology</td>
                        <td>InfiniBand provides RDMA (Remote Direct Memory Access), bypassing the CPU for GPU-to-GPU communication. 4x faster than 100 Gbps Ethernet. Non-blocking fat-tree ensures any GPU can communicate with any other at full bandwidth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>NVMe SSDs (local) + S3 (remote)</td>
                        <td>15 TB per node (local)</td>
                        <td>Local SSDs cache training data for fast I/O. S3 stores the canonical dataset. First epoch reads from S3, subsequent epochs from local SSD. This 2-tier approach balances cost and throughput.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Spot Instance Strategy
                </h3>
                <p>
                  Cloud GPU instances (on-demand) cost $2-3/hour per GPU. Spot instances (preemptible)
                  cost $0.60-0.90/hour — a 60-70% discount. The catch: spot instances can be reclaimed
                  with 2 minutes notice. Here is how we use them safely:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '💰',
                      title: 'Cost Allocation',
                      desc: 'On-demand GPUs: 30% of cluster (for production-critical retraining with SLA). Spot GPUs: 70% of cluster (for research experiments and hyperparameter tuning). This split saves approximately $90M/year while guaranteeing that production retraining always has resources.',
                    },
                    {
                      icon: '💾',
                      title: 'Frequent Checkpointing',
                      desc: 'Spot instances checkpoint every 15 minutes (vs. 30 minutes for on-demand). When preempted, the job resumes from the latest checkpoint on a new instance. Maximum lost work: 15 minutes of compute per preemption. At $0.60/GPU-hour, that is $0.15 wasted per preemption — far less than the hourly savings.',
                    },
                    {
                      icon: '🔄',
                      title: 'Elastic Training',
                      desc: 'Training jobs adapt to available GPU count. If 100 GPUs are preempted, the job continues on 900 GPUs (with adjusted batch size and learning rate). When new instances become available, they join the existing job. PyTorch Elastic (TorchElastic) provides this capability natively.',
                    },
                    {
                      icon: '📊',
                      title: 'Multi-Region Arbitrage',
                      desc: 'Spot prices vary by region and time. A job scheduler monitors prices across regions and launches instances where they are cheapest. Data is replicated across regions in S3, so jobs can run anywhere. This "spot arbitrage" reduces effective cost by an additional 15-20%.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Checkpointing Strategy
                </h3>
                <p>
                  With a cluster MTBF of approximately 1 hour, checkpointing is not optional. The
                  challenge is that checkpoints for large models are huge (up to 1 TB) and writing them
                  to storage takes time during which GPUs are idle.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>How It Works</th>
                        <th>Checkpoint Overhead</th>
                        <th>Recovery Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous Checkpoint</td>
                        <td>Training pauses, all GPUs write their state to shared storage, training resumes</td>
                        <td style={{ color: '#ef4444' }}>5-15 minutes for 1TB model (GPUs idle)</td>
                        <td>Load from storage: 5-15 min</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async Checkpoint (Recommended)</td>
                        <td>State is copied to CPU memory, training resumes immediately. A background thread writes from CPU memory to storage.</td>
                        <td style={{ color: '#10b981' }}>Under 30 seconds (memory copy only)</td>
                        <td>Load from storage: 5-15 min</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Checkpoint</td>
                        <td>Each GPU writes only its shard of the model/optimizer state. N GPUs write 1/N of the checkpoint in parallel.</td>
                        <td style={{ color: '#10b981' }}>Under 60 seconds for even TB-scale models</td>
                        <td>Each GPU loads its shard: under 2 min</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-Memory Replication</td>
                        <td>Each GPU replicates its state to a peer GPU on a different node. If a node fails, the peer provides the checkpoint without touching storage.</td>
                        <td style={{ color: '#10b981' }}>Near-zero (piggybacked on AllReduce)</td>
                        <td>Under 10 seconds (memory to memory)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Checkpoint Frequency Calculation</strong>
                    <br />
                    Optimal checkpoint frequency balances overhead vs. lost work. With cluster MTBF = 1 hour
                    and async checkpoint cost = 30 seconds: checkpointing every 30 minutes means 1 minute
                    overhead per hour (1.7% of training time) and maximum 30 minutes lost work per failure.
                    Checkpointing every 10 minutes means 3 minutes overhead per hour (5%) but only 10 minutes
                    lost work. The sweet spot is typically <strong>15-30 minutes</strong> depending on model
                    size and failure rate.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL VALIDATION & PROMOTION ============ */}
          <section id="model-validation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✅</span>
                  Model Validation and Promotion
                </h2>
                <p>
                  A trained model is not a deployed model. Between training completion and production
                  serving, a model must pass through multiple quality gates. These gates protect against
                  the most common ML production failures: performance regressions, fairness violations,
                  latency increases, and data leakage.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Validation Gates
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Gate 1: Offline Evaluation',
                      desc: 'Run the model against a held-out test set that was never seen during training. Compute business-critical metrics (AUC, NDCG, precision-at-k). The model must exceed the current production baseline by a configurable margin (e.g., 0.5% relative improvement). Statistical significance is required: 95% confidence interval must not overlap with the baseline. This gate catches models that overfit to training data.',
                    },
                    {
                      title: 'Gate 2: Fairness and Bias Checks',
                      desc: 'Evaluate model predictions across demographic slices (age, gender, geography). Metric parity across slices must be within acceptable bounds (e.g., false positive rate differs by no more than 5% across groups). This gate catches models that perform well on average but discriminate against underrepresented groups. Failure triggers a manual review by the responsible AI team.',
                    },
                    {
                      title: 'Gate 3: Latency and Resource Profiling',
                      desc: 'Deploy the model on target serving hardware and measure inference latency (p50, p95, p99), memory footprint, and throughput. The model must meet SLA constraints (e.g., p99 latency under 50ms). A model that is 5% more accurate but 3x slower may not be deployable. This gate catches models that are too large or computationally expensive for the serving budget.',
                    },
                    {
                      title: 'Gate 4: Shadow Deployment',
                      desc: 'The model runs alongside the production model on live traffic. Both models receive identical inputs; only the production model\'s predictions are served to users. The shadow model\'s predictions are logged and compared. Shadow deployment runs for 24-72 hours, long enough to capture daily traffic patterns (morning vs. evening, weekday vs. weekend). This catches issues that do not appear in offline evaluation: distribution shift between test set and live traffic.',
                    },
                    {
                      title: 'Gate 5: A/B Test (Canary Rollout)',
                      desc: 'The model is served to 1% of users. Business metrics (click-through rate, revenue, engagement) are monitored in real-time. If metrics are neutral or positive after 6-24 hours, traffic increases to 10%, then 50%, then 100%. If any metric degrades beyond threshold at any stage, automatic rollback to the previous model occurs within 5 minutes.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number">{i + 1}</div>
                        <div className="step-flow__line" />
                      </div>
                      <div className="step-flow__content">
                        <div className="step-flow__title">{step.title}</div>
                        <div className="step-flow__desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Continuous Training Triggers
                </h3>
                <p>
                  Models are not trained once and forgotten. Production models degrade over time as the
                  world changes (concept drift). The pipeline supports automated retraining:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Trigger Type</th>
                        <th>Condition</th>
                        <th>Response</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduled</td>
                        <td>Fixed cadence (daily, weekly)</td>
                        <td>Full retraining on latest data</td>
                        <td>Recommendation model retrains nightly on last 30 days of interaction data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance Degradation</td>
                        <td>Production metrics drop below threshold</td>
                        <td>Emergency retraining + alert to ML team</td>
                        <td>Click-through rate drops 10% — likely concept drift from a trending event</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Drift</td>
                        <td>Feature distributions shift significantly (KL-divergence exceeds threshold)</td>
                        <td>Retraining on updated data distribution</td>
                        <td>User demographics shift due to expansion into a new market</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manual</td>
                        <td>Researcher triggers with new architecture or features</td>
                        <td>Experiment tracked as usual, promoted through standard gates</td>
                        <td>New transformer architecture shows promising results in research</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Rollback Imperative</strong>
                    <br />
                    Every production deployment must have an instant rollback path. The previous production
                    model is kept warm (loaded in memory on standby serving instances). If the new model
                    causes issues, rollback happens in under 60 seconds by switching a load balancer rule.
                    This is not optional — at companies like Netflix, a bad recommendation model can cost
                    millions in subscriber churn within hours.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in a large-scale training pipeline and how we
                  address each one. Interviewers often ask: "What would fail first if you doubled the
                  cluster size?"
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Why It Happens</th>
                        <th>Mitigation</th>
                        <th>Failure Mode If Unaddressed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Pipeline Starvation</td>
                        <td>GPUs consume data faster than the pipeline can produce it, especially after local cache is exhausted</td>
                        <td>Prefetch 3-5 batches ahead. Cache full epochs on local NVMe. Use multiple data loader workers (16-32 per node). Profile with PyTorch DataLoader bottleneck analysis.</td>
                        <td>GPU utilization drops to 30-50%. Training takes 2-3x longer. $87.5M/year wasted at 50% utilization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AllReduce Communication Bottleneck</td>
                        <td>Gradient synchronization saturates network bandwidth at large GPU counts. Time scales with model size and inversely with bandwidth.</td>
                        <td>Gradient compression (FP16), overlapped compute-communication, hierarchical AllReduce (intra-node NVLink, inter-node InfiniBand). Gradient accumulation reduces sync frequency.</td>
                        <td>Scaling efficiency drops below 50%. Adding more GPUs actually slows training (communication exceeds compute).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Straggler GPUs</td>
                        <td>One slow GPU (thermal throttling, faulty memory, noisy neighbor on shared infra) holds back all other GPUs in synchronous training</td>
                        <td>Monitor per-GPU step time. Auto-detect and evict stragglers (replace with spare GPU). Bounded-staleness gradient updates tolerate slow GPUs.</td>
                        <td>Effective throughput limited to the slowest GPU. A single 50% slower GPU reduces 1000-GPU throughput by 50%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Storage Throughput</td>
                        <td>Writing a 1 TB checkpoint to S3 at 10 GB/s takes 100 seconds. During this time, GPUs may be idle.</td>
                        <td>Asynchronous checkpointing (copy to CPU memory, write in background). Distributed checkpoints (each GPU writes its shard in parallel). NVMe buffer for fast local writes.</td>
                        <td>10-15% of training time wasted on checkpointing. For a 2-week training run, that is 2-3 days of lost compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Fragmentation</td>
                        <td>Dynamic batch sizes and variable-length sequences cause memory allocation/deallocation patterns that fragment GPU VRAM</td>
                        <td>Memory pooling (PyTorch CUDA caching allocator). Fixed tensor sizes with padding. Gradient checkpointing (recompute activations instead of storing them).</td>
                        <td>Out-of-memory errors that crash training. Reduced effective batch size as available contiguous memory shrinks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduling Fragmentation</td>
                        <td>Large jobs (256 GPUs) cannot be scheduled because available GPUs are fragmented across nodes (50 GPUs free on 20 different nodes, but the job needs 32 contiguous GPUs on 4 nodes)</td>
                        <td>Gang scheduling (allocate all GPUs atomically or none). Defragmentation by preempting low-priority jobs. Topology-aware scheduling that respects network locality.</td>
                        <td>Large training jobs wait in queue for hours/days despite overall cluster utilization being only 60%. Queue starvation for large jobs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates real-world experience. Say: "The biggest
                    risk in this design is data pipeline starvation causing GPU idle time. Here is how I
                    would detect it (monitor GPU utilization per step) and mitigate it (prefetching, local
                    caching, profiling)..." This instantly signals senior-level thinking. Quantifying the cost
                    impact ("50% GPU utilization wastes $87.5M/year") shows business awareness.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Key Decisions
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the "right" choice — it is being able to <strong>articulate what you are giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot instances for 70% of cluster</td>
                        <td>60-70% cost reduction (~$90M/year savings)</td>
                        <td>Training interruptions, need for frequent checkpointing and elastic training</td>
                        <td>Checkpoint overhead is 2-5% of training time. The 60% cost savings far exceeds the small overhead. Research experiments are inherently interruptible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous gradient updates (vs. async)</td>
                        <td>Mathematically equivalent to single-GPU training (same convergence guarantees)</td>
                        <td>Susceptible to straggler problem. All GPUs must wait for the slowest one.</td>
                        <td>Async SGD introduces gradient staleness that can diverge or converge to worse solutions. The straggler problem is mitigated by fast interconnect and straggler detection. Correctness is more important than throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid parallelism (data + tensor + pipeline)</td>
                        <td>Enables training models of any size on any cluster configuration</td>
                        <td>Extreme implementation complexity. Three parallelism strategies interacting creates subtle bugs.</td>
                        <td>The alternative is training smaller models, which sacrifices accuracy. At the frontier of AI, model size directly correlates with capability. The complexity is unavoidable for state-of-the-art models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature store (centralized vs. per-team)</td>
                        <td>Consistency across teams, no training-serving skew, feature reuse</td>
                        <td>Feature store becomes a dependency for every team. Downtime affects all training pipelines.</td>
                        <td>Training-serving skew is the number one cause of ML production failures. The organizational overhead of a centralized store is far less costly than debugging silent data inconsistencies across 50 teams.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5-stage validation gates</td>
                        <td>Catches bad models before they reach users. Protects revenue and user trust.</td>
                        <td>Adds 3-7 days between training completion and full production deployment</td>
                        <td>A bad recommendation model deployed instantly can cause $10M+ in lost revenue before it is detected. The 3-7 day delay is cheap insurance. For time-sensitive models (trending content), fast-track gates with relaxed thresholds are available.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PyTorch over TensorFlow</td>
                        <td>Pythonic API, easier debugging (eager execution), dominant in research (90%+ of papers)</td>
                        <td>TensorFlow has more mature production tooling (TFX, TF Serving) and better mobile deployment (TFLite)</td>
                        <td>Researcher productivity is the bottleneck, not serving infrastructure. A researcher who can iterate 2x faster produces better models. Serving can be handled by converting to ONNX or TorchScript. Most major companies (Meta, Tesla, OpenAI) have converged on PyTorch.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost-Quality-Speed Triangle</strong>
                    <br />
                    In ML training, you can optimize for two of three:
                    <br /><br />
                    <strong>Cost + Speed</strong>: Train fast and cheap by using fewer GPUs with spot instances
                    and simpler models. Quality suffers because you cannot explore the full hyperparameter
                    space or train for enough epochs.
                    <br /><br />
                    <strong>Cost + Quality</strong>: Train slowly but well by using spot instances with
                    extensive hyperparameter tuning. Speed suffers because tuning on spot instances with
                    frequent preemptions takes longer.
                    <br /><br />
                    <strong>Speed + Quality</strong>: Use on-demand instances with massive parallelism and
                    extensive tuning. Cost explodes. This is what frontier AI labs (OpenAI, Anthropic, Google
                    DeepMind) do for flagship models where quality is paramount and cost is secondary.
                    <br /><br />
                    The pipeline must support all three modes for different use cases within the same
                    organization.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM" - NVIDIA Research (pipeline and tensor parallelism)</li>
                  <li><span>2.</span>"ZeRO: Memory Optimizations Toward Training Trillion Parameter Models" - Microsoft DeepSpeed (FSDP foundations)</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters on batch and stream processing</li>
                  <li><span>4.</span>"Scaling Distributed Machine Learning with the Parameter Server" - Mu Li et al. (distributed training foundations)</li>
                  <li><span>5.</span>"Hidden Technical Debt in Machine Learning Systems" - Google (MLOps anti-patterns and best practices)</li>
                  <li><span>6.</span>"MLflow: A Platform for the Machine Learning Lifecycle" - Databricks (experiment tracking and model registry)</li>
                  <li><span>7.</span>"PyTorch Distributed: Experiences on Accelerating Data Parallel Training" - Meta (DDP implementation details)</li>
                  <li><span>8.</span>"Hyperband: A Novel Bandit-Based Approach to Hyperparameter Optimization" - Li et al. (ASHA foundations)</li>
                  <li><span>9.</span>"Reliable Machine Learning" by Cathy Chen et al. (O'Reilly) - Production ML systems patterns</li>
                  <li><span>10.</span>"Pathways: Asynchronous Distributed Dataflow for ML" - Google (next-gen distributed training infrastructure)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'spark', name: 'Apache Spark', icon: '⚡' },
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'mlflow', name: 'MLflow', icon: '📊' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌊' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }}>{tech.icon}</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>→</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default ModelTrainingPipeline;
