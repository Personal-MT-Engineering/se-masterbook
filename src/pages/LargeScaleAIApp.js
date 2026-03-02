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
  { id: 'data-pipeline', label: 'Data Pipeline' },
  { id: 'feature-store', label: 'Feature Engineering & Store' },
  { id: 'training-infra', label: 'Training Infrastructure' },
  { id: 'experiment-tracking', label: 'Experiment Tracking & MLOps' },
  { id: 'model-registry', label: 'Model Registry & CI/CD' },
  { id: 'serving-infra', label: 'Serving Infrastructure' },
  { id: 'monitoring', label: 'Monitoring & Observability' },
  { id: 'continuous-learning', label: 'Continuous Learning' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function LargeScaleAIApp() {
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
            &larr; Back to Problems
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
            <h1 className="problem-detail__title">Design a Large-Scale AI Application</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Netflix, OpenAI</span>
              <span className="problem-detail__meta-item">🏗️ ML System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">ML Infrastructure</span>
              <span className="tag tag--caching">MLOps</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design an end-to-end platform for building, deploying, and operating AI/ML at planet scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Petabytes of training data, 1000s of GPU hours, millions of inference QPS</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Data pipeline reliability, training-serving skew, model drift, GPU orchestration, reproducibility</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Feature Store, GPU Clusters, Model Serving, gRPC, Redis, S3</span>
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
                  A "large-scale AI application" is not a single model running on a laptop. It is an entire
                  industrial platform that manages the <strong>full lifecycle</strong> of machine learning: from
                  raw data collection to feature engineering, distributed model training, experiment tracking,
                  automated deployment, real-time inference, monitoring for data and model drift, and continuous
                  retraining. It is, fundamentally, a <strong>software system that produces and operates other
                  software</strong> (the trained models).
                </p>
                <p>
                  Companies like <strong>Google</strong> (TFX), <strong>Meta</strong> (FBLearner Flow),
                  <strong> Netflix</strong> (Metaflow), <strong>Uber</strong> (Michelangelo), and
                  <strong> Spotify</strong> run AI at planet scale. Google processes over <strong>1 exabyte of
                  training data per week</strong>. Netflix runs <strong>hundreds of A/B tests concurrently</strong>,
                  each powered by different ML model versions. Meta trains <strong>thousands of models daily</strong> across
                  recommendation, content moderation, and ad ranking. These systems do not succeed because their
                  individual models are brilliant — they succeed because the <strong>infrastructure around the
                  models</strong> enables rapid iteration, safe deployment, and continuous improvement.
                </p>
                <p>
                  Designing this platform is one of the most complex system design challenges in modern engineering.
                  It tests your understanding of distributed systems, data engineering, ML fundamentals, DevOps
                  practices, and the unique operational challenges that make ML systems fundamentally different from
                  traditional software.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When an interviewer says "design a large-scale AI application," they are NOT asking you to
                    design a neural network architecture. They are asking about the <strong>platform and
                    infrastructure</strong> that enables teams to build, deploy, and iterate on ML models safely
                    at scale. Focus on the system, not the math.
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
                  ML system design is not about memorizing pipeline diagrams. It is about <strong>understanding
                  the AI lifecycle as a system of interconnected stages</strong> where each stage has distinct
                  infrastructure requirements. Here is the exact mental model that a senior ML engineer follows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the AI Lifecycle
                </h3>
                <p>
                  Before drawing any boxes, recognize that an ML system is a <strong>cyclic pipeline</strong>, not
                  a linear one. A traditional software system is: Code &rarr; Build &rarr; Deploy &rarr; Monitor.
                  An ML system is: Data &rarr; Features &rarr; Train &rarr; Evaluate &rarr; Deploy &rarr;
                  Monitor &rarr; Retrain &rarr; (back to Data). The cyclic nature is critical because{' '}
                  <strong>the model's quality degrades over time</strong> as the real world changes (concept drift),
                  demanding continuous retraining. This observation alone means we cannot treat deployment as a
                  terminal step.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When a candidate starts with "ML is a cycle, not a pipeline, and the deployment is not the end,"
                    the interviewer immediately knows they have production ML experience. Most junior candidates
                    draw a linear pipeline that terminates at deployment and never mention retraining or drift.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Pipeline Stages
                </h3>
                <p>
                  Decompose the lifecycle into discrete stages, each with its own input, output, compute profile,
                  and failure modes:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Input &rarr; Output</th>
                        <th>Compute Profile</th>
                        <th>Why It's Its Own Stage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Collection</td>
                        <td>Raw sources &rarr; Validated datasets</td>
                        <td>I/O heavy, distributed storage</td>
                        <td>Bad data in = bad model out. Data validation must be a gate, not an afterthought.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Engineering</td>
                        <td>Validated data &rarr; Feature vectors</td>
                        <td>CPU-heavy batch + low-latency online</td>
                        <td>Training and serving need identical features. A separate Feature Store prevents skew.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training</td>
                        <td>Features &rarr; Model artifacts</td>
                        <td>GPU-intensive, hours to days</td>
                        <td>Most expensive stage. GPU utilization directly impacts cost and iteration speed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evaluation</td>
                        <td>Model + test data &rarr; Metrics</td>
                        <td>Moderate GPU/CPU</td>
                        <td>Automated quality gates prevent bad models from reaching production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment</td>
                        <td>Approved model &rarr; Serving endpoint</td>
                        <td>Container orchestration</td>
                        <td>ML deployments have unique rollback requirements (cannot just revert code; must revert model).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serving</td>
                        <td>Request &rarr; Prediction</td>
                        <td>Low-latency GPU/CPU</td>
                        <td>Latency budgets in milliseconds. Batching, caching, and hardware optimization are mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td>Predictions + ground truth &rarr; Drift alerts</td>
                        <td>Streaming analytics</td>
                        <td>Traditional monitoring catches crashes. ML monitoring must catch silent degradation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Infrastructure Needs from Each Stage
                </h3>
                <p>
                  Each stage's compute profile dictates the technology. Data collection needs distributed
                  storage (<TechTooltip techId="aws-s3">S3</TechTooltip> and{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>). Training needs{' '}
                  <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip> with high-bandwidth interconnects.
                  Serving needs <TechTooltip techId="model-serving">model serving infrastructure</TechTooltip>{' '}
                  with auto-scaling. We do not pick technologies first and hope they fit — we let the stage
                  requirements force our hand.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design for Iteration Speed
                </h3>
                <p>
                  The single most important metric for an ML platform is <strong>iteration velocity</strong>:
                  how quickly can a data scientist go from "I have an idea" to "the model is in production
                  serving real users." At Google, this cycle is measured in days. At companies without proper
                  ML infrastructure, it takes months. The platform must minimize friction at every stage:
                  self-service data access, one-click training jobs, automated model evaluation, push-button
                  deployment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Validate with Operational Requirements
                </h3>
                <p>
                  Finally, overlay operational requirements: Can we reproduce any past experiment? Can we
                  roll back a model in under 60 seconds? Can we trace a bad prediction to the exact training
                  data that caused it? Can we detect model degradation before users notice? These operational
                  capabilities are what separate a "model" from a "product."
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Understand the AI Lifecycle',
                      desc: 'Recognize ML is cyclic: Data -> Features -> Train -> Deploy -> Monitor -> Retrain. Deployment is not the end. This drives the need for continuous learning infrastructure.',
                    },
                    {
                      title: 'Identify Pipeline Stages',
                      desc: 'Decompose into 7 discrete stages, each with distinct compute, I/O, and failure profiles. Each stage needs its own infrastructure component.',
                    },
                    {
                      title: 'Derive Infrastructure Needs',
                      desc: 'Map stage requirements to technology choices. GPU clusters for training, feature stores for consistency, streaming for monitoring. Let constraints force decisions.',
                    },
                    {
                      title: 'Design for Iteration Speed',
                      desc: 'The platform exists to accelerate experimentation. Self-service data, one-click training, automated evaluation, push-button deployment.',
                    },
                    {
                      title: 'Validate with Operational Requirements',
                      desc: 'Reproducibility, rollback, traceability, drift detection. These non-functional requirements shape the architecture as much as the functional ones.',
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
                    Many candidates focus solely on model architecture (layers, attention heads, loss functions)
                    and neglect everything around it. In production, <strong>only 5% of ML code is the model
                    itself</strong>. The other 95% is data pipelines, feature engineering, training orchestration,
                    serving infrastructure, and monitoring. Google's famous "Hidden Technical Debt in ML Systems"
                    paper shows this clearly.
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
                  Before designing anything, we define the functional and non-functional requirements. In an
                  interview, this scoping conversation demonstrates maturity.{' '}
                  <strong>ML requirements are unique because they span both the development workflow AND
                  the production runtime.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest and validate training data from diverse sources (databases, streams, files, APIs)</li>
                      <li>Label management: assign, track, and version human annotations</li>
                      <li>Feature engineering: compute, store, and serve features with online/offline consistency</li>
                      <li>Distributed model training across GPU clusters with fault tolerance</li>
                      <li>Experiment tracking: log every hyperparameter, metric, and artifact for reproducibility</li>
                      <li>Model registry: version, stage (dev/staging/prod), and approve model artifacts</li>
                      <li>Automated deployment pipeline with canary rollout and rollback</li>
                      <li>Real-time and batch inference serving with auto-scaling</li>
                      <li>Monitoring: detect data drift, model drift, and performance degradation</li>
                      <li>Automated retraining triggered by drift or schedule</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Training pipeline end-to-end completion: &lt;24 hours for full retrain</li>
                      <li>Online inference latency: p99 &lt; 50ms for ranking models, p99 &lt; 200ms for generative</li>
                      <li>Model freshness: new model deployed within 4 hours of retraining trigger</li>
                      <li>Full reproducibility: any past experiment re-runnable with identical results</li>
                      <li>GPU cluster utilization: &gt;80% sustained</li>
                      <li>Serving availability: 99.99% uptime</li>
                      <li>Data pipeline reliability: exactly-once processing semantics</li>
                      <li>Support 100+ concurrent experiments across multiple teams</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Full reproducibility"</strong> — This requirement alone demands that we version
                    EVERYTHING: data, features, code, hyperparameters, and the exact software environment (Docker
                    image). Without it, when a model in production misbehaves, we cannot recreate the training
                    conditions to debug it. This drives the need for a Data Version Control system, an experiment
                    tracker, and a model registry — three components that would not exist in a traditional software
                    architecture.
                    <br /><br />
                    <strong>"p99 &lt; 50ms inference"</strong> — This eliminates naive Python-based serving.
                    We need optimized inference runtimes (ONNX, TensorRT), GPU-accelerated serving with dynamic
                    batching, and a <TechTooltip techId="redis">Redis</TechTooltip> cache for pre-computed
                    features. The latency budget shapes the entire serving architecture.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    This design covers the complete ML platform: data pipelines, feature store, training
                    infrastructure, model registry, serving, monitoring, and continuous learning. We will not
                    cover the internal architecture of any specific model (e.g., transformer layers) — that is a
                    separate ML algorithm design question.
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
                  ML capacity estimation differs from traditional systems because we must plan for two
                  distinct workloads: the <strong>training plane</strong> (batch, GPU-heavy, periodic) and
                  the <strong>serving plane</strong> (online, latency-sensitive, continuous). Each has
                  different scaling characteristics and cost profiles.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10 PB</div>
                    <div className="estimation-card__label">Training Data Volume</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">GPU Hours / Week</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2M</div>
                    <div className="estimation-card__label">Inference QPS (Peak)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Models in Production</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data Ingestion</td>
                        <td>User events + logs + external sources</td>
                        <td><code>~500 TB/day</code></td>
                        <td>Cannot ingest with single-node ETL. Need distributed streaming (Kafka + Spark).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Computation</td>
                        <td>500TB raw &rarr; ~50TB features (10:1 compression via aggregation)</td>
                        <td><code>~50 TB/day</code></td>
                        <td>Feature pipelines must process within the training window. Batch + stream hybrid needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Compute</td>
                        <td>500 models x avg 100 GPU-hours each</td>
                        <td><code>~50K GPU-hrs/week</code></td>
                        <td>Requires 300+ GPUs sustained. At $32/hr per A100, ~$1.6M/week. GPU utilization optimization is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Artifact Storage</td>
                        <td>500 models x 10 versions x avg 5GB each</td>
                        <td><code>~25 TB</code></td>
                        <td>Manageable with S3. Need lifecycle policies to archive old versions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serving QPS (Total)</td>
                        <td>500M users x 4 model calls per request</td>
                        <td><code>~2M peak QPS</code></td>
                        <td>2M QPS at 50ms p99 requires thousands of serving instances with GPU acceleration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Online Reads</td>
                        <td>2M QPS x avg 20 features per request</td>
                        <td><code>~40M key lookups/s</code></td>
                        <td>Only an in-memory store like Redis can serve 40M lookups/s at sub-ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring Data Volume</td>
                        <td>2M QPS x (prediction + metadata) x 86400s</td>
                        <td><code>~50 TB/day</code></td>
                        <td>Must sample intelligently. Cannot store every prediction. Statistical sampling at 1% still yields 20K events/s.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Two Separate Scaling Dimensions</strong>
                    Training scales with <strong>data volume and model complexity</strong> (more data or bigger
                    model = more GPUs = more cost). Serving scales with <strong>user traffic</strong> (more users
                    = more QPS = more serving instances). These are independent dimensions: a model that takes 1000
                    GPU-hours to train might serve at only 100 QPS, while a small model that trains in 1 hour
                    might serve at 1M QPS. The platform must handle both extremes.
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
                  Every component in the ML platform exists because a specific constraint demands it. Here
                  we trace the logical chain from problem to solution. If a component cannot be justified by a
                  concrete constraint, it does not belong in the design.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Data Pipeline First?',
                      desc: 'Constraint: "Garbage in, garbage out" is the #1 law of ML. Google\'s ML engineers spend 60-80% of their time on data quality, not model architecture. A model trained on clean, well-structured data with a simple architecture will outperform a sophisticated model trained on dirty data every time. The data pipeline — collection, validation, cleaning, and versioning — is not a preliminary step; it is the foundation of the entire system. Without reliable data infrastructure, every downstream component is building on sand.',
                    },
                    {
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: Training-serving skew is the #1 cause of ML model failures in production. During training, features are computed in batch (e.g., "user\'s average session length over 30 days" computed on a Spark cluster). During serving, the same feature must be available in <5ms for real-time inference. If the batch computation and online lookup return different values for the same feature, the model receives inputs at serving time that look nothing like what it trained on — and produces garbage predictions. A feature store guarantees identical feature definitions across both contexts. It is not a nice-to-have; it is the only systematic solution to training-serving skew.',
                    },
                    {
                      title: 'Why Experiment Tracking?',
                      desc: 'Constraint: A team running 100+ experiments per week cannot rely on spreadsheets or Jupyter notebooks for tracking. Without automated tracking, when model v47 outperforms v46, nobody can confidently answer: "What changed?" Was it the learning rate? The data? The feature set? Experiment tracking (MLflow, W&B) automatically logs every hyperparameter, data version, code commit, metric curve, and artifact. It makes ML experiments reproducible — a non-negotiable requirement in regulated industries (healthcare, finance) and a massive productivity multiplier everywhere else.',
                    },
                    {
                      title: 'Why CI/CD for ML?',
                      desc: 'Constraint: Traditional CI/CD tests code — does the function return the correct output for a given input? ML CI/CD must test the model — does the model achieve acceptable performance on a held-out test set? Does it regress on critical subgroups? Does its latency fit within the serving budget? These are fundamentally different validation criteria. A model can pass all unit tests (the code is correct) and still be a terrible model (it memorized the training data). ML CI/CD adds model-specific gates: performance benchmarks, fairness checks, latency profiling, and shadow deployment before full rollout.',
                    },
                    {
                      title: 'Why is ML Monitoring Different?',
                      desc: 'Constraint: Traditional software either works or crashes. ML models fail silently. A recommendation model serving stale predictions will not throw an error — it will just quietly reduce click-through rates by 15%. You will not know until revenue dips days later. ML monitoring must detect: (1) data drift — the input distribution has changed from what the model trained on, (2) concept drift — the relationship between inputs and outputs has changed, (3) prediction drift — the model\'s output distribution has shifted. None of these trigger HTTP 500 errors or exceptions. They require statistical monitoring that compares current distributions against training baselines.',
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
                    Notice that we did not start with "let's use MLflow" or "let's build a feature store."
                    We started with failure modes (training-serving skew, silent degradation, irreproducibility)
                    and derived the components needed to prevent them. This is the difference between a data
                    scientist who knows tools and an ML engineer who designs systems.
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
                  Now that we have justified every component, here is how they connect. The system follows a{' '}
                  <TechTooltip techId="microservices">microservices architecture</TechTooltip> organized as
                  a directed acyclic graph (DAG) for the training path, with a separate low-latency serving
                  path, and a feedback loop connecting monitoring back to data ingestion.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 620" style={{ width: '100%', maxWidth: 1000, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Large-Scale AI Application — End-to-End Architecture</text>

                    {/* Data Sources */}
                    <rect x="20" y="60" width="120" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="80" y="82" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Data Sources</text>
                    <text x="80" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">DBs, APIs, Streams</text>

                    {/* Arrow: Data Sources -> Data Pipeline */}
                    <line x1="140" y1="85" x2="175" y2="85" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Data Pipeline */}
                    <rect x="180" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="245" y="82" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Data Pipeline (ETL)</text>
                    <text x="245" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">Kafka + Spark + DVC</text>

                    {/* Arrow: Data Pipeline -> Feature Store */}
                    <line x1="310" y1="85" x2="345" y2="85" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Feature Store */}
                    <rect x="350" y="60" width="130" height="50" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="415" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Feature Store</text>
                    <text x="415" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">Offline + Online</text>

                    {/* Arrow: Feature Store -> Training Pipeline */}
                    <line x1="480" y1="85" x2="515" y2="85" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Training Pipeline */}
                    <rect x="520" y="60" width="140" height="50" rx="8" fill="#3b1a3a" stroke="#c084fc" strokeWidth="1.5"/>
                    <text x="590" y="82" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">Training Pipeline</text>
                    <text x="590" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">GPU Cluster + Dist. Train</text>

                    {/* Arrow: Training -> Model Registry */}
                    <line x1="590" y1="110" x2="590" y2="155" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Model Registry */}
                    <rect x="520" y="160" width="140" height="50" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="590" y="182" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Model Registry</text>
                    <text x="590" y="198" textAnchor="middle" fill="#94a3b8" fontSize="8">Versioning + Approval</text>

                    {/* Arrow: Model Registry -> Deployment Pipeline */}
                    <line x1="590" y1="210" x2="590" y2="255" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Deployment Pipeline */}
                    <rect x="520" y="260" width="140" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="590" y="282" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Deployment Pipeline</text>
                    <text x="590" y="298" textAnchor="middle" fill="#94a3b8" fontSize="8">CI/CD + Canary</text>

                    {/* Arrow: Deployment -> Serving */}
                    <line x1="590" y1="310" x2="590" y2="355" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Serving Infrastructure */}
                    <rect x="490" y="360" width="200" height="55" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="590" y="382" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Serving Infrastructure</text>
                    <text x="590" y="398" textAnchor="middle" fill="#94a3b8" fontSize="8">Triton + gRPC + Load Balancer</text>

                    {/* Arrow: Serving -> Monitoring */}
                    <line x1="590" y1="415" x2="590" y2="455" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Monitoring */}
                    <rect x="490" y="460" width="200" height="55" rx="8" fill="#3a1a1a" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="590" y="482" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Monitoring & Observability</text>
                    <text x="590" y="498" textAnchor="middle" fill="#94a3b8" fontSize="8">Data Drift + Model Drift + Alerts</text>

                    {/* Feedback Loop: Monitoring -> Data Pipeline */}
                    <path d="M 490 487 L 100 487 L 100 110 L 245 110" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowheadRed)"/>
                    <text x="100" y="320" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600" transform="rotate(-90, 100, 320)">Feedback Loop (Retrain Trigger)</text>

                    {/* Feature Store -> Serving (online features) */}
                    <path d="M 415 110 L 415 387 L 490 387" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowheadGreen)"/>
                    <text x="430" y="250" textAnchor="start" fill="#6ee7b7" fontSize="8" fontWeight="600">Online Features</text>

                    {/* Side components */}
                    {/* Experiment Tracker */}
                    <rect x="740" y="60" width="140" height="50" rx="8" fill="#1e2a3f" stroke="#60a5fa" strokeWidth="1.5"/>
                    <text x="810" y="82" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Experiment Tracker</text>
                    <text x="810" y="98" textAnchor="middle" fill="#94a3b8" fontSize="8">MLflow / W&B</text>
                    <line x1="660" y1="85" x2="740" y2="85" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)"/>

                    {/* Orchestrator */}
                    <rect x="740" y="160" width="140" height="50" rx="8" fill="#1e2a3f" stroke="#60a5fa" strokeWidth="1.5"/>
                    <text x="810" y="182" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Orchestrator</text>
                    <text x="810" y="198" textAnchor="middle" fill="#94a3b8" fontSize="8">Airflow / Kubeflow</text>
                    <line x1="660" y1="185" x2="740" y2="185" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)"/>

                    {/* A/B Testing */}
                    <rect x="740" y="360" width="140" height="55" rx="8" fill="#1e2a3f" stroke="#60a5fa" strokeWidth="1.5"/>
                    <text x="810" y="382" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">A/B Testing</text>
                    <text x="810" y="398" textAnchor="middle" fill="#94a3b8" fontSize="8">Traffic Splitting</text>
                    <line x1="690" y1="387" x2="740" y2="387" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)"/>

                    {/* Users */}
                    <rect x="490" y="545" width="200" height="45" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5"/>
                    <text x="590" y="572" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Users / Client Applications</text>
                    <line x1="590" y1="545" x2="590" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>

                    {/* Label between Users and Serving */}
                    <text x="605" y="535" fill="#94a3b8" fontSize="8">API Gateway</text>

                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
                      </marker>
                      <marker id="arrowheadRed" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444"/>
                      </marker>
                      <marker id="arrowheadGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981"/>
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Data Layer (Sources + Pipeline + Feature Store)',
                      desc: 'Raw data flows from diverse sources (user events via Kafka, database CDC, file drops on S3) through validation and transformation into the Feature Store. Why three sub-components? Because data collection (getting data in), data validation (ensuring quality), and feature computation (deriving ML-ready features) have fundamentally different failure modes and SLAs. A validation failure should halt training but not stop data collection.',
                    },
                    {
                      title: 'Training Layer (Training Pipeline + Experiment Tracker)',
                      desc: 'Consumes features from the offline store, trains models on GPU clusters, logs everything to the experiment tracker. The orchestrator (Airflow/Kubeflow) manages the DAG of training steps. Why separate orchestrator? Because training involves many steps (data sampling, preprocessing, training, evaluation, registration) that must execute in order with retry logic. The orchestrator handles scheduling, dependency resolution, and failure recovery.',
                    },
                    {
                      title: 'Deployment Layer (Model Registry + CI/CD Pipeline)',
                      desc: 'The Model Registry stores versioned model artifacts with metadata (metrics, data lineage, approval status). The CI/CD pipeline automates testing (offline evaluation, latency benchmarks) and deployment (canary rollout). Why a separate registry instead of just saving to S3? Because the registry enforces governance: only models approved by automated quality gates AND human review can reach production.',
                    },
                    {
                      title: 'Serving Layer (Inference + Feature Store Online + API Gateway)',
                      desc: 'Real-time requests flow through the API Gateway to model servers (Triton, TorchServe). The serving layer fetches online features from the Feature Store\'s online store (Redis) and runs inference. Why does serving need its own feature store connection? Because features computed in batch 6 hours ago must be augmented with real-time features (e.g., "user\'s actions in the last 5 minutes") that only the online store can provide.',
                    },
                    {
                      title: 'Feedback Layer (Monitoring + Continuous Learning)',
                      desc: 'Predictions and outcomes are logged, compared against baselines, and analyzed for drift. When drift exceeds thresholds, the feedback loop triggers retraining via the orchestrator. Why is this a separate layer? Because monitoring is cross-cutting — it observes the serving layer, compares against training data, and triggers actions in the training layer. It cannot belong to any single stage.',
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

          {/* ============ DATA PIPELINE ============ */}
          <section id="data-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Pipeline
                </h2>
                <p>
                  The data pipeline is the foundation of the entire ML platform. Its job is to collect raw data
                  from diverse sources, validate its quality, transform it into a usable format, and version it
                  for reproducibility. <strong>WHY data quality is the #1 determinant of model quality:</strong>{' '}
                  a 2021 study by Andrew Ng's team showed that improving data quality by 10% improved model
                  accuracy more than any architectural change to the model itself.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Data Collection & Ingestion
                </h3>
                <p>
                  Data arrives from multiple sources with different latency profiles. Real-time user events
                  (clicks, views, purchases) stream through <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                  topics. Batch data (daily database snapshots, third-party datasets) is uploaded to{' '}
                  <TechTooltip techId="aws-s3">S3</TechTooltip>. Change Data Capture (CDC) from production
                  databases provides near-real-time updates.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Data Validation with Great Expectations)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Data validation is NOT optional — it is a hard gate
import great_expectations as ge

def validate_training_batch(df, dataset_version):
    """
    WHY: If even 1% of labels are corrupted, the model
    learns wrong patterns. Catching this here costs minutes.
    Catching it after training costs GPU-hours + days of debugging.
    """
    expectations = ge.dataset.PandasDataset(df)

    # Schema validation: correct columns, correct types
    expectations.expect_column_to_exist("user_id")
    expectations.expect_column_to_exist("label")
    expectations.expect_column_values_to_not_be_null("label")

    # Statistical validation: detect distribution shift
    expectations.expect_column_mean_to_be_between(
        "feature_1", min_value=0.3, max_value=0.7
    )

    # Volume validation: detect missing data
    expectations.expect_table_row_count_to_be_between(
        min_value=1_000_000,
        max_value=10_000_000
    )

    results = expectations.validate()
    if not results["success"]:
        raise DataQualityError(
            f"Batch {dataset_version} failed validation: "
            f"{results['statistics']['unsuccessful_expectations']} checks failed"
        )
    return results`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Data Versioning
                </h3>
                <p>
                  <strong>WHY version data?</strong> Because ML models are a function of both code AND data.
                  If you can version-control code (git) but not data, you can only reproduce half the equation.
                  When a model in production misbehaves, the first question is: "What data was it trained on?"
                  Without data versioning, this question is unanswerable.
                </p>
                <p>
                  We use DVC (Data Version Control) to track dataset versions alongside code in Git. Each
                  training run references a specific data version hash, enabling full reproducibility. Large
                  datasets remain in <TechTooltip techId="aws-s3">S3</TechTooltip>; DVC stores only the
                  lightweight metadata (hash pointers) in Git.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Data Quality Pyramid</strong>
                    <br />
                    Data quality has four levels, each building on the previous:
                    <br /><br />
                    <strong>1. Completeness</strong> — Is all expected data present? (Detect missing batches)
                    <br />
                    <strong>2. Freshness</strong> — Is the data recent enough? (Detect stale ingestion)
                    <br />
                    <strong>3. Schema Conformity</strong> — Are types and formats correct? (Detect upstream schema changes)
                    <br />
                    <strong>4. Statistical Validity</strong> — Are distributions within expected ranges? (Detect data drift)
                    <br /><br />
                    Most pipelines only check level 1 and 3. The ML platform must check all four because
                    a model cannot distinguish "valid but shifted data" from "data it was designed to handle."
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE ENGINEERING & STORE ============ */}
          <section id="feature-store">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏪</span>
                  Feature Engineering & Store
                </h2>
                <p>
                  The <TechTooltip techId="feature-store">Feature Store</TechTooltip> is the component that
                  bridges training and serving. Its purpose is to ensure that the exact same feature values used
                  during training are available at serving time. <strong>WHY a feature store prevents
                  training-serving skew:</strong> Without it, data scientists compute features one way in their
                  Jupyter notebooks (using Pandas) and engineers implement the same features differently in the
                  serving path (using Java/C++). Subtle differences — rounding, null handling, aggregation windows
                  — cause the model to receive inputs at serving time that look nothing like what it trained on.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Two-Store Architecture
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Store</th>
                        <th>Technology</th>
                        <th>Latency</th>
                        <th>Use Case</th>
                        <th>Why This Technology?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Store</td>
                        <td><code>S3 + Parquet</code></td>
                        <td>Seconds</td>
                        <td>Training data joins, historical feature backfills</td>
                        <td>Training reads TB of feature data. S3 + Parquet provides columnar storage with predicate pushdown for fast scans. Cost: ~$0.023/GB/month. No alternative is cheaper at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Store</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>&lt;5ms</td>
                        <td>Real-time feature serving for inference</td>
                        <td>40M key lookups/s at sub-ms latency. Only an in-memory store achieves this. Redis Cluster shards across 50+ nodes with consistent hashing.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Computation Pipeline
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Feature Definition in Feast)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from feast import Entity, Feature, FeatureView, FileSource
from feast.types import Float32, Int64
from datetime import timedelta

# Entity: the primary key for feature lookup
user = Entity(name="user_id", value_type=Int64)

# Feature View: defines how features are computed
# WHY: This single definition is used for BOTH training AND serving
# guaranteeing consistency. Change it once, both paths update.
user_activity_fv = FeatureView(
    name="user_activity_features",
    entities=["user_id"],
    ttl=timedelta(hours=24),  # features older than 24h are stale
    features=[
        Feature(name="avg_session_duration_7d", dtype=Float32),
        Feature(name="total_clicks_24h", dtype=Int64),
        Feature(name="purchase_count_30d", dtype=Int64),
        Feature(name="last_active_minutes_ago", dtype=Float32),
    ],
    online=True,   # serve from Redis for inference
    offline=True,  # serve from S3/Parquet for training
    source=FileSource(
        path="s3://ml-platform/features/user_activity/",
        event_timestamp_column="event_timestamp",
    ),
)

# During training:
# training_df = store.get_historical_features(entity_df, features)
# This performs a point-in-time join — no future data leakage!

# During serving:
# online_features = store.get_online_features(entity_rows, features)
# Returns latest feature values from Redis in <5ms`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Point-in-Time Correctness: Why It Matters</strong>
                    <br />
                    Imagine training a fraud detection model. For a transaction that happened on March 1st, the
                    feature "user's purchase count in last 30 days" must reflect the count as of March 1st —
                    NOT today's count. If we accidentally use today's count (which includes March 2-31), we are
                    leaking future information into training, creating a model that performs amazingly in
                    offline evaluation but terribly in production (because in production, it cannot see the future).
                    <br /><br />
                    The Feature Store's offline store performs <strong>point-in-time joins</strong> to prevent
                    this. For each training example, it retrieves the feature values as they existed at the
                    time of that example — not the latest values.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING INFRASTRUCTURE ============ */}
          <section id="training-infra">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎮</span>
                  Training Infrastructure
                </h2>
                <p>
                  Training is the most computationally expensive stage of the ML lifecycle. A single large
                  model training run can consume <strong>thousands of GPU-hours</strong> costing hundreds of
                  thousands of dollars. <strong>WHY distributed training requires careful system design:</strong>{' '}
                  because GPUs are the most expensive resource in the stack ($32/hr per A100), and poor
                  utilization means burning money. A{' '}
                  <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> running at 50% utilization
                  wastes $800K/year per 100 GPUs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Distributed Training Strategies
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>When to Use</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Parallelism</td>
                        <td>Same model replicated on N GPUs. Each GPU processes 1/N of the data. Gradients averaged across GPUs.</td>
                        <td>Model fits in single GPU memory. Want to train faster on more data.</td>
                        <td>Communication overhead for gradient sync. Diminishing returns beyond ~64 GPUs due to batch size scaling limits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Parallelism</td>
                        <td>Model split across GPUs. Each GPU holds a different portion of the model layers.</td>
                        <td>Model too large for single GPU (e.g., GPT-4 with 1.8T parameters).</td>
                        <td>Complex pipeline scheduling. GPU idle time ("pipeline bubbles") unless carefully overlapped.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tensor Parallelism</td>
                        <td>Individual layers split across GPUs. Matrix multiplications distributed.</td>
                        <td>Very large layers (e.g., attention heads in <TechTooltip techId="transformer">Transformers</TechTooltip>).</td>
                        <td>Requires high-bandwidth GPU interconnects (NVLink). Does not work well across nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ZeRO / FSDP</td>
                        <td>Optimizer states, gradients, and parameters sharded across GPUs. Each GPU holds 1/N of state.</td>
                        <td>Large models that need memory optimization but also data parallelism benefits.</td>
                        <td>Increased communication for parameter gathering before each forward/backward pass.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  GPU Cluster Architecture
                </h3>
                <p>
                  The <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> is organized hierarchically:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Node level:</strong> 8 GPUs per node connected via NVLink (900 GB/s bandwidth).
                    Intra-node communication is fast enough for tensor parallelism.
                  </li>
                  <li>
                    <strong>Rack level:</strong> 4-8 nodes per rack connected via InfiniBand (400 Gbps).
                    Rack-level bandwidth supports data parallelism with gradient sync.
                  </li>
                  <li>
                    <strong>Cluster level:</strong> Multiple racks managed by a scheduler (Kubernetes + GPU
                    operator or SLURM). The scheduler assigns training jobs to available nodes, handles
                    preemption, and restarts failed jobs from checkpoints.
                  </li>
                </ul>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Kubernetes Training Job Definition)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# PyTorchJob CRD for distributed training on Kubernetes
apiVersion: kubeflow.org/v1
kind: PyTorchJob
metadata:
  name: recommendation-model-v47
spec:
  # WHY elasticPolicy? If a node fails mid-training,
  # the job continues on remaining nodes instead of crashing.
  # At $32/hr per GPU, a 100-GPU job that crashes at 90%
  # completion wastes $2,880.
  elasticPolicy:
    minReplicas: 8
    maxReplicas: 16
  pytorchReplicaSpecs:
    Master:
      replicas: 1
      template:
        spec:
          containers:
          - name: pytorch
            image: ml-platform/training:v2.1
            resources:
              limits:
                nvidia.com/gpu: 8  # 8 A100 GPUs per node
                memory: "640Gi"
            env:
            - name: NCCL_DEBUG
              value: "INFO"
    Worker:
      replicas: 15  # 15 worker nodes = 120 GPUs total
      template:
        spec:
          containers:
          - name: pytorch
            image: ml-platform/training:v2.1
            resources:
              limits:
                nvidia.com/gpu: 8`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Checkpointing: Non-Negotiable for Large Training Runs</strong>
                    <br />
                    A 1000 GPU-hour training run takes ~4 days on a 256-GPU cluster. Without periodic
                    checkpointing (saving model state to <TechTooltip techId="aws-s3">S3</TechTooltip> every
                    30 minutes), a single hardware failure at 95% completion would require restarting from
                    scratch — wasting ~$30,000 in GPU compute. Checkpoints allow resuming from the last
                    saved state, limiting loss to at most 30 minutes of work.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EXPERIMENT TRACKING & MLOPS ============ */}
          <section id="experiment-tracking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Experiment Tracking & MLOps
                </h2>
                <p>
                  <strong>WHY reproducibility is non-negotiable:</strong> In traditional software, if a bug
                  appears, you can check out the exact commit that caused it and reproduce the issue. In ML,
                  a "bug" (model degradation) depends on code + data + hyperparameters + random seed +
                  hardware + library versions. Without tracking ALL of these, debugging production ML issues
                  is impossible. Experiment tracking is the version control system for ML experiments.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  What Gets Tracked
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Artifact</th>
                        <th>Why Track It?</th>
                        <th>Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hyperparameters</td>
                        <td>To answer "what changed between v46 and v47?" Enables systematic hyperparameter search.</td>
                        <td>MLflow/W&B database</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metrics over time</td>
                        <td>Loss curves, accuracy curves reveal training dynamics. Detect overfitting, divergence, or stalled training early.</td>
                        <td>Time-series database</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data version hash</td>
                        <td>Links each experiment to the exact data snapshot used. Without this, reproducing results is guesswork.</td>
                        <td>DVC metadata in Git</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code commit</td>
                        <td>Links experiment to exact code version. Automatically captured from Git HEAD.</td>
                        <td>Git SHA reference</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Environment</td>
                        <td>Docker image hash, library versions (requirements.txt), CUDA version. Same code + different PyTorch version = different results.</td>
                        <td>Container registry</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model artifact</td>
                        <td>The trained model weights. Must be stored immutably for deployment and rollback.</td>
                        <td><TechTooltip techId="aws-s3">S3</TechTooltip> with versioning</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Experiment Tracking with MLflow)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import mlflow

def train_model(config, data_version):
    """
    Every training run is fully tracked.
    WHY: 6 months from now, when this model is in production and
    starts degrading, we can trace back to EXACTLY what produced it.
    """
    with mlflow.start_run(run_name=f"rec-model-{config['version']}"):
        # Log everything needed for reproduction
        mlflow.log_params(config)
        mlflow.log_param("data_version", data_version)
        mlflow.log_param("git_commit", get_git_sha())
        mlflow.log_param("docker_image", get_docker_image_hash())

        model = build_model(config)

        for epoch in range(config["epochs"]):
            metrics = train_one_epoch(model, train_loader)
            val_metrics = evaluate(model, val_loader)

            # Log metrics at each step for loss curve visualization
            mlflow.log_metrics({
                "train_loss": metrics["loss"],
                "val_loss": val_metrics["loss"],
                "val_auc": val_metrics["auc"],
                "val_ndcg@10": val_metrics["ndcg_at_10"],
            }, step=epoch)

        # Log final model artifact
        mlflow.pytorch.log_model(model, "model")

        # Log evaluation on critical subgroups (fairness)
        for subgroup in ["new_users", "power_users", "cold_start"]:
            subgroup_metrics = evaluate_subgroup(model, subgroup)
            mlflow.log_metrics({
                f"{subgroup}_auc": subgroup_metrics["auc"],
                f"{subgroup}_ndcg": subgroup_metrics["ndcg"],
            })`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Experiment Comparison: The Power of Tracking</strong>
                    <br />
                    With tracking in place, a data scientist can run a query like: "Show me all experiments
                    in the last month where val_auc &gt; 0.85 and latency_p99 &lt; 50ms, sorted by ndcg@10."
                    The experiment tracker returns a table of candidates, each with a one-click "deploy" button.
                    This transforms model selection from "I think v47 was good" to a data-driven decision.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL REGISTRY & CI/CD ============ */}
          <section id="model-registry">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Model Registry & CI/CD
                </h2>
                <p>
                  <strong>WHY ML CI/CD differs from software CI/CD:</strong> In traditional software, if all
                  unit tests pass and the code compiles, you can deploy with confidence. In ML, passing tests
                  means nothing about model quality. A model can be bug-free code that produces terrible
                  predictions. ML CI/CD must add model-specific validation gates that traditional CI/CD
                  does not have.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Lifecycle Stages
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Development',
                      desc: 'Data scientist trains model locally or on shared GPU cluster. Experiment tracked in MLflow. Model artifact stored in S3. At this stage, the model is a candidate — it has not been validated against production requirements.',
                    },
                    {
                      title: 'Staging (Automated Validation)',
                      desc: 'Automated pipeline runs: (1) Offline evaluation on held-out test set — must meet minimum AUC/NDCG thresholds. (2) Fairness checks — performance must not degrade >5% for any protected subgroup. (3) Latency profiling — inference must meet p99 < 50ms on target hardware. (4) Model size check — must fit in serving GPU memory.',
                    },
                    {
                      title: 'Approved (Human Review)',
                      desc: 'ML engineer reviews automated results, checks for data leakage, verifies feature importance makes domain sense. Signs off on deployment. WHY human review? Because automated metrics can miss subtle issues (e.g., model exploits a data artifact that will disappear next quarter).',
                    },
                    {
                      title: 'Production (Canary Deployment)',
                      desc: 'Model deployed to 5% of traffic via canary. Online metrics (CTR, revenue, engagement) monitored for 24 hours. If metrics match or exceed the current production model, traffic gradually increased to 100%. If not, automatic rollback.',
                    },
                    {
                      title: 'Archived',
                      desc: 'Previous production model is archived (not deleted). Retained for 90 days for instant rollback. WHY keep old models? Because the new model might show degradation only on a specific user segment discovered days later. Instant rollback to the previous version buys time to investigate.',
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
                  ML CI/CD Pipeline
                </h3>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (ML CI/CD Pipeline Definition)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# GitHub Actions / Argo Workflow for ML CI/CD
stages:
  - name: unit_tests
    # Traditional: does the code work?
    run: pytest tests/ --cov=src --cov-fail-under=80

  - name: data_validation
    # ML-specific: is the training data valid?
    run: python validate_data.py --version $DATA_VERSION

  - name: model_training
    # Train on full dataset
    resources:
      gpu: 8
      memory: 640Gi
    run: python train.py --config configs/prod.yaml

  - name: offline_evaluation
    # ML-specific: does the model meet quality bars?
    run: python evaluate.py --model $MODEL_PATH
    gates:
      - metric: auc
        threshold: 0.85
        comparison: ">="
      - metric: ndcg_at_10
        threshold: 0.42
        comparison: ">="

  - name: fairness_check
    # ML-specific: no subgroup regression
    run: python fairness.py --model $MODEL_PATH
    gates:
      - metric: max_subgroup_auc_drop
        threshold: 0.05
        comparison: "<="

  - name: latency_benchmark
    # ML-specific: meets serving SLA
    run: python benchmark.py --model $MODEL_PATH --target-p99 50ms

  - name: canary_deploy
    # Deploy to 5% traffic
    run: kubectl apply -f canary-deployment.yaml
    monitoring:
      duration: 24h
      rollback_if:
        - metric: online_ctr
          drop: ">5%"
        - metric: error_rate
          increase: ">0.1%"`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The "Shadow Mode" Pattern</strong>
                    <br />
                    Before canary deployment, run the new model in "shadow mode": it receives real production
                    traffic and generates predictions, but those predictions are NOT served to users. Instead,
                    they are logged alongside the current production model's predictions. This allows comparing
                    the two models on real traffic without any user impact. Only if shadow metrics look good
                    do we proceed to canary. This pattern catches issues that offline evaluation misses —
                    because offline test sets can never perfectly represent live traffic.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SERVING INFRASTRUCTURE ============ */}
          <section id="serving-infra">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Serving Infrastructure
                </h2>
                <p>
                  <strong>WHY serving is not "just deploy a model":</strong> A data scientist's model running
                  in a Jupyter notebook handles 1 request at a time with 500ms latency. Production serving
                  must handle <strong>2M QPS at &lt;50ms p99</strong>. This is a 4-million-fold increase in
                  throughput and a 10x reduction in latency. The gap between "model works" and "model serves
                  at scale" is where <TechTooltip techId="model-serving">serving infrastructure</TechTooltip>{' '}
                  earns its place.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Serving Architecture
                </h3>

                {/* Inline SVG: Serving Infrastructure */}
                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 300" style={{ width: '100%', maxWidth: 900, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 16 }}>
                    <text x="450" y="25" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">Serving Architecture — Request Flow</text>

                    {/* Client */}
                    <rect x="20" y="120" width="100" height="50" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5"/>
                    <text x="70" y="150" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Client App</text>

                    <line x1="120" y1="145" x2="160" y2="145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>

                    {/* API Gateway */}
                    <rect x="165" y="120" width="100" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="215" y="142" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">API Gateway</text>
                    <text x="215" y="157" textAnchor="middle" fill="#94a3b8" fontSize="8">Auth + Rate Limit</text>

                    <line x1="265" y1="145" x2="300" y2="145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>

                    {/* Load Balancer */}
                    <rect x="305" y="120" width="100" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="355" y="142" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Load Balancer</text>
                    <text x="355" y="157" textAnchor="middle" fill="#94a3b8" fontSize="8">Round Robin</text>

                    {/* Model Server Replicas */}
                    <line x1="405" y1="135" x2="450" y2="85" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>
                    <line x1="405" y1="145" x2="450" y2="145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>
                    <line x1="405" y1="155" x2="450" y2="205" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>

                    <rect x="455" y="60" width="130" height="45" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="520" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Model Server #1</text>
                    <text x="520" y="95" textAnchor="middle" fill="#94a3b8" fontSize="8">Triton + GPU</text>

                    <rect x="455" y="120" width="130" height="45" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="520" y="140" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Model Server #2</text>
                    <text x="520" y="155" textAnchor="middle" fill="#94a3b8" fontSize="8">Triton + GPU</text>

                    <rect x="455" y="180" width="130" height="45" rx="8" fill="#1a3a2a" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="520" y="200" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Model Server #N</text>
                    <text x="520" y="215" textAnchor="middle" fill="#94a3b8" fontSize="8">Triton + GPU</text>

                    {/* Feature Store */}
                    <rect x="455" y="250" width="130" height="40" rx="8" fill="#3a2a1a" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="520" y="275" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="600">Redis (Online Features)</text>
                    <line x1="520" y1="225" x2="520" y2="250" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrServeYellow)"/>

                    {/* Result cache */}
                    <rect x="650" y="120" width="110" height="50" rx="8" fill="#3b1a3a" stroke="#c084fc" strokeWidth="1.5"/>
                    <text x="705" y="142" textAnchor="middle" fill="#d8b4fe" fontSize="9" fontWeight="600">Result Cache</text>
                    <text x="705" y="157" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis (TTL: 60s)</text>
                    <line x1="585" y1="145" x2="650" y2="145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrServe)"/>

                    {/* gRPC label */}
                    <text x="430" y="115" fill="#94a3b8" fontSize="7" fontWeight="600">gRPC</text>

                    <defs>
                      <marker id="arrServe" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
                      </marker>
                      <marker id="arrServeYellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b"/>
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Serving Modes
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>Latency</th>
                        <th>Use Case</th>
                        <th>Why This Mode?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online (Real-time)</td>
                        <td>&lt;50ms p99</td>
                        <td>Search ranking, recommendations, fraud detection</td>
                        <td>User is waiting for a response. Latency directly impacts conversion rate. Every 100ms of latency costs 1% revenue (Amazon study).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch (Offline)</td>
                        <td>Minutes to hours</td>
                        <td>Email recommendations, daily reports, pre-computed embeddings</td>
                        <td>No user is waiting. Can use larger models, process entire user base. Cost-efficient with spot GPU instances at 60% discount.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming (Near-real-time)</td>
                        <td>Seconds</td>
                        <td>Content moderation, live video classification</td>
                        <td>Not as latency-critical as search ranking, but cannot wait for batch. Consumes events from <TechTooltip techId="kafka">Kafka</TechTooltip>, processes, and writes results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge</td>
                        <td>&lt;10ms</td>
                        <td>On-device ML (keyboard prediction, face detection)</td>
                        <td>Zero network latency. Works offline. But model must be small (ONNX, TFLite) — limited by device memory and compute.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Serving Optimizations
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📦',
                      title: 'Dynamic Batching',
                      desc: 'Individual requests queue for up to 5ms, then are batched into a single GPU forward pass. Increases GPU utilization from ~30% to ~80%. A batch of 32 requests takes only 20% longer than a single request on GPU (parallelism). This is why model servers (Triton) exist — naive Flask APIs cannot batch.',
                    },
                    {
                      icon: '⚡',
                      title: 'Model Optimization',
                      desc: 'Convert PyTorch models to TensorRT or ONNX Runtime for 2-5x inference speedup. Quantize from FP32 to INT8 for another 2x speedup with <1% accuracy loss. WHY? Because the difference between 50ms and 200ms latency is the difference between meeting or failing the SLA.',
                    },
                    {
                      icon: '📡',
                      title: <>Use <TechTooltip techId="grpc">gRPC</TechTooltip> not REST</>,
                      desc: 'Internal model serving uses gRPC with Protocol Buffers. Binary serialization is 10x smaller than JSON. HTTP/2 multiplexing handles concurrent requests on a single connection. For 2M QPS, the serialization overhead of REST+JSON would consume significant CPU and bandwidth.',
                    },
                    {
                      icon: '🗄️',
                      title: 'Prediction Caching',
                      desc: <>Cache predictions in <TechTooltip techId="redis">Redis</TechTooltip> with short TTL (60s). For recommendation models, the same user requesting the homepage twice in 60 seconds should get the same results without re-running inference. Cache hit rate of 30-40% reduces GPU load proportionally.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & OBSERVABILITY ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring & Observability
                </h2>
                <p>
                  <strong>WHY ML monitoring is fundamentally different from traditional software
                  monitoring:</strong> Traditional monitoring answers "Is the service up?" and "Is it fast?"
                  ML monitoring must additionally answer "Is the model still accurate?" and "Has the world
                  changed since we trained this model?" A recommendation model can return HTTP 200 with 10ms
                  latency while serving completely irrelevant recommendations because the underlying user
                  behavior has shifted. This is the unique challenge of ML systems: they can be operationally
                  healthy but <strong>semantically broken</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Four Layers of ML Monitoring
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>What It Detects</th>
                        <th>Detection Method</th>
                        <th>Alert Threshold</th>
                        <th>Why It Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td>Service crashes, GPU OOM, high latency</td>
                        <td>Prometheus + Grafana</td>
                        <td>p99 &gt; 100ms, error rate &gt; 0.1%</td>
                        <td>Same as traditional software. Catches hardware failures, resource exhaustion, network issues.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Drift</td>
                        <td>Input feature distributions have shifted from training distribution</td>
                        <td>Kolmogorov-Smirnov test, Population Stability Index (PSI)</td>
                        <td>PSI &gt; 0.2 (significant drift)</td>
                        <td>If inputs look different from training data, model predictions are extrapolations — unreliable. Early warning before model degradation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction Drift</td>
                        <td>Output distribution has changed (e.g., model predicts "buy" 50% less often)</td>
                        <td>Distribution comparison of prediction scores over rolling windows</td>
                        <td>Jensen-Shannon divergence &gt; 0.1</td>
                        <td>Even if inputs look normal, the model's internal representation may have issues. Prediction drift catches this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Performance</td>
                        <td>Accuracy/AUC/NDCG has degraded against ground truth labels</td>
                        <td>Delayed ground truth comparison (e.g., did the user actually click?)</td>
                        <td>AUC drop &gt; 3% vs. baseline</td>
                        <td>The definitive signal. But ground truth arrives with delay (hours to weeks). Other layers provide early warning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Data Drift Detection)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import numpy as np
from scipy import stats

def detect_data_drift(reference_data, production_data, threshold=0.05):
    """
    Compare production feature distributions against training baseline.

    WHY Kolmogorov-Smirnov test? It's non-parametric (no distribution
    assumptions), works for continuous features, and the p-value gives
    a clear signal: p < 0.05 means distributions are statistically
    different with 95% confidence.
    """
    drift_report = {}

    for feature in reference_data.columns:
        ref_values = reference_data[feature].dropna()
        prod_values = production_data[feature].dropna()

        # KS test: are these from the same distribution?
        ks_stat, p_value = stats.ks_2samp(ref_values, prod_values)

        # Population Stability Index (more interpretable)
        psi = calculate_psi(ref_values, prod_values, buckets=10)

        drift_report[feature] = {
            "ks_statistic": ks_stat,
            "p_value": p_value,
            "psi": psi,
            "is_drifting": psi > 0.2,  # PSI > 0.2 = significant drift
            "severity": "critical" if psi > 0.25 else
                        "warning" if psi > 0.1 else "normal"
        }

    drifting_features = [
        f for f, r in drift_report.items() if r["is_drifting"]
    ]

    if drifting_features:
        trigger_alert(
            severity="warning",
            message=f"Data drift detected in {len(drifting_features)} "
                    f"features: {drifting_features}. Consider retraining."
        )

    return drift_report`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Feedback Delay Problem</strong>
                    <br />
                    The fundamental challenge of ML monitoring: ground truth arrives late. For a recommendation
                    model, we know if the prediction was good when the user clicks (or does not click) — seconds
                    to minutes later. For a credit scoring model, we know if the prediction was good when the
                    loan defaults (or does not) — months later. The longer the feedback delay, the more we must
                    rely on proxy signals (data drift, prediction drift) as early warning systems. This is why
                    the monitoring layer has four sub-layers, not just one.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTINUOUS LEARNING ============ */}
          <section id="continuous-learning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔁</span>
                  Continuous Learning
                </h2>
                <p>
                  <strong>WHY continuous improvement is necessary:</strong> The world changes. User preferences
                  shift, new products launch, economic conditions fluctuate, language evolves. A model trained
                  on January's data makes predictions based on January's world. By March, the world has changed
                  enough that the model's assumptions are stale. Netflix reported that their recommendation
                  model loses <strong>~2% accuracy per week</strong> without retraining. At scale, a 2%
                  accuracy drop translates to millions of dollars in lost engagement.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Retraining Triggers
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Trigger Type</th>
                        <th>Signal</th>
                        <th>Response</th>
                        <th>Why This Trigger?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduled</td>
                        <td>Cron (e.g., weekly)</td>
                        <td>Full retrain on latest data</td>
                        <td>Baseline freshness guarantee. Even without detected drift, periodic retraining captures gradual shifts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Drift</td>
                        <td>PSI &gt; 0.2 on key features</td>
                        <td>Triggered retrain within 4 hours</td>
                        <td>Proactive: retrains BEFORE performance degrades. Catches sudden distribution shifts (e.g., seasonal event).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance Drop</td>
                        <td>Online AUC drops &gt;3%</td>
                        <td>Emergency retrain + investigate root cause</td>
                        <td>Reactive: the model is already degraded. This is the last line of defense.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Volume</td>
                        <td>New labeled data exceeds threshold</td>
                        <td>Retrain with expanded dataset</td>
                        <td>More data = better model. When enough new data accumulates, retraining captures new patterns.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Safe Model Rollout with <TechTooltip techId="ab-testing">A/B Testing</TechTooltip>
                </h3>
                <p>
                  Every retrained model is a new experiment. We never simply replace the production model.
                  Instead, the rollout follows a rigorous process:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shadow Mode (0% user impact)',
                      desc: 'New model runs alongside production model on the same traffic. Predictions are logged but NOT served. Compare predictions offline. Duration: 6-12 hours.',
                    },
                    {
                      title: 'Canary (5% traffic)',
                      desc: 'New model serves 5% of randomly selected users. Monitor online metrics (CTR, revenue, latency) against the 95% control group. Statistical significance required before proceeding. Duration: 24-48 hours.',
                    },
                    {
                      title: 'Gradual Rollout (5% -> 25% -> 50% -> 100%)',
                      desc: 'Each step doubles traffic and requires continued metric validation. At any point, if metrics degrade beyond threshold, automatic rollback to previous model. Total duration: 3-7 days.',
                    },
                    {
                      title: 'Full Deployment + Monitoring',
                      desc: 'New model serves 100% of traffic. Previous model archived for 90 days for instant rollback. Monitoring continues indefinitely.',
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
                    <strong>The Virtuous Cycle</strong>
                    <br />
                    Continuous learning creates a flywheel: better model &rarr; more user engagement &rarr;
                    more data &rarr; better features &rarr; even better model. Companies with mature ML
                    platforms iterate 10-50x faster than those doing manual retraining. This iteration speed
                    is the real competitive advantage — not any individual model architecture.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCALING STRATEGIES ============ */}
          <section id="scaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Scaling Strategies
                </h2>
                <p>
                  An ML platform must scale along three independent dimensions: data pipeline throughput,
                  training compute, and serving capacity. Each dimension has different bottlenecks and
                  different scaling solutions.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'Data Pipeline Scaling',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> partitions scale horizontally. Adding partitions distributes ingestion load across more consumers. Spark clusters auto-scale based on data volume. The key insight: data pipeline scaling is about throughput (TB/hour), not latency. We can tolerate minutes of processing delay as long as the pipeline completes within the training window.</>,
                    },
                    {
                      icon: '🎮',
                      title: 'Training Scaling',
                      desc: <><TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> scales by adding nodes. But scaling training is not linear — communication overhead grows with node count. Data parallelism scales to ~256 GPUs efficiently. Beyond that, model parallelism or pipeline parallelism is needed. The orchestrator (Kubeflow) manages job scheduling, preemption, and priority queuing across hundreds of concurrent training jobs.</>,
                    },
                    {
                      icon: '🚀',
                      title: 'Serving Scaling',
                      desc: <><TechTooltip techId="model-serving">Model serving</TechTooltip> scales horizontally by adding inference replicas behind a <TechTooltip techId="load-balancer">load balancer</TechTooltip>. Auto-scaling based on GPU utilization and request queue depth. Each replica handles ~1000 QPS with dynamic batching. For 2M QPS, we need ~2000 replicas across multiple regions.</>,
                    },
                    {
                      icon: '🏪',
                      title: 'Feature Store Scaling',
                      desc: <>Online store (<TechTooltip techId="redis">Redis</TechTooltip> Cluster) scales by adding shards. 40M lookups/s requires 50+ Redis nodes with consistent hashing. Offline store (S3 + Parquet) scales inherently — S3 is virtually infinite. Feature computation scales via Spark cluster auto-scaling.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: <>Serving infrastructure deployed in 3+ regions (US, EU, APAC). <TechTooltip techId="api-gateway">API Gateway</TechTooltip> routes users to nearest region. Models and feature data replicated across regions. Training remains centralized (GPU clusters are expensive to duplicate), but serving is distributed for latency and availability.</>,
                    },
                    {
                      icon: '📊',
                      title: 'Monitoring Scaling',
                      desc: <>At 2M QPS, logging every prediction would generate 50TB/day of monitoring data. Instead, use statistical sampling: log 1% of predictions (20K/s — still statistically significant) and aggregate the rest into windowed metrics. Sampling reduces monitoring storage by 100x while maintaining drift detection accuracy.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior ML engineer does not just design the happy path — they anticipate where the
                  system will break. Here are the most likely bottlenecks and how we address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Pipeline Lag</td>
                        <td>Upstream schema changes break ETL jobs. Data volume spikes during events.</td>
                        <td>Schema registry for backward compatibility. Auto-scaling Spark clusters. Dead-letter queues for failed records.</td>
                        <td>Training data becomes stale. Models retrained on old data, degrading prediction quality without any alert.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Utilization &lt; 50%</td>
                        <td>Small jobs wasting GPU time. Jobs waiting for data loading. Memory fragmentation.</td>
                        <td>Multi-tenant GPU sharing (NVIDIA MIG). Prefetch data pipeline. Job packing — co-locate small inference jobs on underutilized training GPUs.</td>
                        <td>$1.6M/week GPU budget yields only $800K of actual compute. 50% waste at this scale is unacceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training-Serving Skew</td>
                        <td>Feature definitions diverge between batch (training) and online (serving) code paths.</td>
                        <td><TechTooltip techId="feature-store">Feature Store</TechTooltip> with single feature definition used by both paths. Integration tests comparing offline and online feature values.</td>
                        <td>Model receives different inputs at serving time than training time. Predictions are garbage, but no error is thrown.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Staleness</td>
                        <td>Retraining pipeline takes too long. Approval process has human bottleneck.</td>
                        <td>Optimize training pipeline (data sampling, mixed-precision training). Automate approval for low-risk models. Accelerate canary with multi-armed bandit allocation.</td>
                        <td>Model serves stale predictions for weeks. In fast-changing domains (e-commerce, news), this means significant revenue loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Latency Spike</td>
                        <td>Redis cluster experiences hot keys (popular user features). Network partition between serving and feature store.</td>
                        <td>Read replicas for hot keys. Local feature cache on model servers with 10s TTL. Fallback to default feature values during partition.</td>
                        <td>Serving latency exceeds p99 budget (50ms). Requests timeout, causing user-facing errors or degraded recommendations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experiment Interference</td>
                        <td>100+ concurrent A/B tests interact in unexpected ways. Model A improves CTR but degrades Model B's predictions.</td>
                        <td>Layered experimentation framework (like Google's). Experiments in the same layer are mutually exclusive. Cross-layer interaction monitoring.</td>
                        <td>Experiment results are unreliable. Teams make decisions based on metrics contaminated by other experiments.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates production ML experience. Say: "The most
                    dangerous bottleneck in this design is training-serving skew — because it causes silent
                    failures that no infrastructure alert catches. Here's how the Feature Store prevents it..."
                    This instantly signals senior-level thinking.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs & Key Decisions
                </h2>
                <p>
                  Every architectural decision in an ML platform involves trade-offs unique to ML systems.
                  The mark of a senior ML engineer is articulating <strong>what you are giving up and
                  why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It's Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build vs. Buy (Feature Store)</td>
                        <td>Building: full control, deep integration with existing stack</td>
                        <td>Building: 6-12 months engineering time, ongoing maintenance burden</td>
                        <td>At our scale (40M lookups/s), managed solutions either cannot handle the load or cost more than building in-house. Google, Meta, Netflix all built custom. Smaller companies should buy (Feast/Tecton).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch vs. Real-time Features</td>
                        <td>Batch: simpler, cheaper, covers 80% of use cases</td>
                        <td>Batch: features are hours old, cannot capture real-time user behavior</td>
                        <td>Use both. Batch features for stable attributes (demographics, 30-day averages). Real-time features (via <TechTooltip techId="kafka">Kafka</TechTooltip> Streams) for session context. The 20% of features that are real-time drive 50% of model lift.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy vs. Latency</td>
                        <td>Larger models (<TechTooltip techId="transformer">Transformer</TechTooltip>-large, GPT-4) produce better predictions</td>
                        <td>Larger models have higher latency (100ms+ vs. 10ms)</td>
                        <td>Use a cascade: fast, small model filters 95% of candidates in 5ms. Large, accurate model re-ranks top 50 candidates in 40ms. Total: 45ms with near-large-model accuracy. Used by every major search engine.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost vs. Freshness</td>
                        <td>More frequent retraining = fresher model = better predictions</td>
                        <td>More frequent retraining = higher GPU cost ($1.6M/week at current scale)</td>
                        <td>Retrain weekly by default. Enable drift-triggered retraining only for models where freshness has measurable business impact (ad ranking: yes, content moderation: no). Monitor the "freshness vs. performance" curve for each model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online vs. Offline Evaluation</td>
                        <td>Online (<TechTooltip techId="ab-testing">A/B test</TechTooltip>): measures real business impact</td>
                        <td>Online: takes days, risks user experience, limited experiment slots</td>
                        <td>Gate with offline evaluation first. Only models passing offline thresholds proceed to online A/B tests. Reduces "bad" experiments reaching users from ~50% to ~10%, preserving user experience and A/B test capacity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized vs. Decentralized ML</td>
                        <td>Centralized: consistent platform, shared infrastructure, economies of scale</td>
                        <td>Centralized: slower iteration for individual teams, one-size-fits-all limitations</td>
                        <td>Centralized platform with team-level flexibility. The platform provides the rails (data pipeline, feature store, serving, monitoring). Teams choose their own model architectures and experiment designs. This is the "paved road" pattern used at Netflix and Spotify.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The "Technical Debt" Trade-off Unique to ML</strong>
                    <br />
                    In traditional software, technical debt accumulates in code. In ML, technical debt
                    accumulates in <strong>data, features, and model dependencies</strong>. A feature
                    computed from a table that another team might deprecate creates a hidden dependency.
                    A model trained on a dataset with a labeling bug creates a cascade of downstream
                    model issues. ML technical debt is harder to detect (no compiler warnings for bad data)
                    and harder to fix (retraining takes hours, not minutes). The platform must provide
                    lineage tracking — the ability to trace any prediction back through the model, to
                    the features, to the raw data, to the source system — to make this debt visible and manageable.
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
                  References & Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"MLOps: Continuous delivery and automation pipelines in machine learning" - Google Cloud Architecture Center (MLOps Whitepaper)</li>
                  <li><span>2.</span>"Meet Michelangelo: Uber's Machine Learning Platform" - Uber Engineering Blog — End-to-end ML platform design at scale</li>
                  <li><span>3.</span>"ML Infrastructure at Netflix" - Netflix Tech Blog — How Netflix manages 100s of ML models in production</li>
                  <li><span>4.</span>"Hidden Technical Debt in Machine Learning Systems" - Google (NeurIPS 2015) — The seminal paper on ML system complexity</li>
                  <li><span>5.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Comprehensive guide to production ML systems</li>
                  <li><span>6.</span>"Scaling Machine Learning at Uber with Michelangelo" - IEEE Data Engineering Bulletin</li>
                  <li><span>7.</span>"FBLearner Flow: Managing Facebook's ML Workflow" - Meta Engineering — Feature store, experiment tracking, and workflow orchestration</li>
                  <li><span>8.</span>"TFX: A TensorFlow-Based Production-Scale Machine Learning Platform" - Google (KDD 2017)</li>
                  <li><span>9.</span>"Feature Stores for ML" - Tecton.ai Whitepaper — Why feature stores prevent training-serving skew</li>
                  <li><span>10.</span>"Reliable Machine Learning" by Cathy Chen et al. (O'Reilly) — Monitoring, testing, and deploying ML reliably</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'feature-store', name: 'Feature Store', icon: '🏪' },
                    { id: 'gpu-cluster', name: 'GPU Cluster', icon: '🎮' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
                    { id: 'ab-testing', name: 'A/B Testing', icon: '🧪' },
                    { id: 'vector-database', name: 'Vector Database', icon: '🔢' },
                    { id: 'embedding-model', name: 'Embedding Models', icon: '🧬' },
                    { id: 'transformer', name: 'Transformer', icon: '🤖' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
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
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>&rarr;</span>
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

export default LargeScaleAIApp;
