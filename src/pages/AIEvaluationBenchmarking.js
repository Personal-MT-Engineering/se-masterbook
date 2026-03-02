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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'benchmark-suite', label: 'Benchmark Suite Design' },
  { id: 'auto-eval-pipeline', label: 'Automated Evaluation Pipeline' },
  { id: 'human-eval', label: 'Human Evaluation Framework' },
  { id: 'leaderboard', label: 'Leaderboard & Ranking System' },
  { id: 'reproducibility', label: 'Reproducibility & Sandboxing' },
  { id: 'continuous-eval', label: 'Continuous Eval & Regression' },
  { id: 'api', label: 'API Design' },
  { id: 'database', label: 'Database Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIEvaluationBenchmarking() {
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
            <h1 className="problem-detail__title">Design an AI Evaluation &amp; Benchmarking System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #74</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Anthropic, OpenAI, Google, Hugging Face, EleutherAI</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Testing</span>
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
                    <span className="summary-box__item-value">Design a scalable system for evaluating, benchmarking, and ranking AI models across diverse tasks</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1,000+ model submissions per day, 500+ benchmarks, 10M+ evaluation runs per month</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Reproducible evaluation, contamination detection, human-AI hybrid scoring, Elo ranking</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, PostgreSQL, Redis, Kafka, S3, PyTorch, Prometheus</span>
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
                  <span className="content-section__title-icon">&#x1F4CC;</span>
                  Introduction
                </h2>
                <p>
                  As large language models and foundation models proliferate, a critical infrastructure challenge has emerged:
                  how do you <strong>reliably measure, compare, and track</strong> the capabilities of AI systems? An AI Evaluation
                  and Benchmarking System is the backbone of AI research labs, providing the trusted data that informs model
                  development decisions, public leaderboards, and safety assessments.
                </p>
                <p>
                  Systems like the <strong>Chatbot Arena</strong> by LMSYS, <strong>HELM</strong> by Stanford,{' '}
                  <strong>Open LLM Leaderboard</strong> by Hugging Face, and internal evaluation infrastructure at
                  Anthropic and OpenAI all tackle this problem. They process thousands of model submissions, run millions
                  of evaluation tasks, aggregate human preferences via Elo ratings, and must defend against benchmark
                  contamination and gaming attempts.
                </p>
                <p>
                  This design problem tests your ability to build <strong>reproducible computation pipelines</strong>,
                  design <strong>statistically sound ranking systems</strong>, handle <strong>adversarial inputs</strong>,
                  and scale inference workloads across heterogeneous GPU clusters while maintaining
                  determinism and auditability.
                </p>

                <div className="note note--info">
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is increasingly asked at AI-native companies. Unlike traditional system design questions,
                    it requires understanding of ML inference, statistical ranking methods, and the unique challenge of
                    evaluating non-deterministic systems. Start by clarifying whether the interviewer wants emphasis
                    on the infrastructure or the evaluation methodology.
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
                  <span className="content-section__title-icon">&#x1F9E0;</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  An AI evaluation system is fundamentally different from a typical web application. Instead of
                  user-facing CRUD operations, we are building a <strong>scientific measurement instrument</strong> that
                  must be reproducible, tamper-resistant, and statistically rigorous. Here is the reasoning chain
                  that drives every architectural decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose Into Core Workflows
                </h3>
                <p>
                  Before choosing any technology, ask: what are the fundamental workflows? An AI evaluation system
                  has four distinct data paths:
                </p>
                <ul className="inline-list">
                  <li><strong>Submission path:</strong> A model provider submits a model (weights, API endpoint, or container image) for evaluation.</li>
                  <li><strong>Evaluation path:</strong> The system runs the model against benchmark datasets and collects outputs using deterministic or stochastic inference.</li>
                  <li><strong>Scoring path:</strong> Raw outputs are scored via automated metrics (BLEU, accuracy, F1) or human judgment (Elo, side-by-side preference).</li>
                  <li><strong>Ranking path:</strong> Individual scores are aggregated into rankings with confidence intervals, displayed on leaderboards, and tracked over time.</li>
                </ul>
                <p>
                  This decomposition reveals a key insight: the system is a <strong>pipeline with feedback loops</strong>.
                  Each stage has different compute requirements, latency constraints, and failure modes. The evaluation
                  path is GPU-bound and slow (minutes to hours). The scoring path is CPU-bound and fast (milliseconds).
                  The ranking path is mathematically intensive but operates on aggregated data. Coupling these would
                  be catastrophic for reliability.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Interviewer Signal</strong>
                    When you articulate the pipeline nature of this system and the different compute profiles of each stage,
                    you demonstrate that you understand why a monolithic approach would fail. This is the caliber of
                    reasoning that distinguishes senior from mid-level candidates.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank them to focus our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reproducible Sandboxed Evaluation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Models are non-deterministic. GPU floating-point arithmetic varies across hardware. Must isolate models in sandboxes while providing GPU access. Must guarantee same input produces same (or statistically equivalent) output.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contamination Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Models may have memorized benchmark data during training. Detecting this requires n-gram overlap analysis, canary insertion, and held-out test sets that are never publicly released.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Evaluation at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Collecting reliable human preferences requires managing annotator quality, inter-rater reliability, adversarial raters, and converting pairwise comparisons into global rankings via Elo or Bradley-Terry models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderboard Ranking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must handle incomplete evaluations (not all models tested on all benchmarks), compute confidence intervals, and defend against gaming strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Scheduling</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Different models require different GPU configurations (A100 vs H100, single vs multi-GPU). Must efficiently pack jobs onto heterogeneous hardware with priority queuing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Submission Intake</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard file upload and API integration. Well-understood problem with existing tooling.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Reproducibility and contamination detection are the defining
                  challenges. Without them, evaluation results are meaningless. These two problems should consume
                  the majority of your design discussion.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology choices:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>1,000 model submissions per day</strong> -- Each model may need evaluation on 500+ benchmarks
                    with multiple samples per benchmark. That is 500K+ evaluation tasks per day, or approximately
                    6 tasks per second sustained. Burst rates during submission deadlines can reach 50x.
                  </li>
                  <li>
                    <strong>Average evaluation task takes 30 seconds of GPU time</strong> -- At 500K tasks per day,
                    we need roughly 175 GPU-hours per day sustained. During bursts, we need elastic scaling to
                    1,000+ GPU-hours.
                  </li>
                  <li>
                    <strong>10TB of benchmark datasets</strong> -- Must be versioned, immutable, and replicated
                    across evaluation nodes. Cannot afford to re-download per evaluation.
                  </li>
                  <li>
                    <strong>100K human evaluation judgments per day</strong> -- Each judgment is a pairwise comparison
                    that takes 30-60 seconds. Requires a pool of 1,000+ active annotators with quality control.
                  </li>
                  <li>
                    <strong>Leaderboard serves 1M+ page views per day</strong> -- Mostly reads with infrequent
                    updates. Classic read-heavy workload suitable for aggressive caching.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">&#x2705;</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Design Principle</strong>
                    Every technology choice must answer: why this and not something simpler? We use{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for evaluation orchestration not because
                    it is fashionable, but because we need to dynamically schedule heterogeneous GPU workloads with
                    isolation guarantees, resource limits, and automatic cleanup. A simple job queue with SSH would
                    not provide the isolation or scheduling sophistication required at this scale.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style
                </h3>
                <p>
                  Given the pipeline nature of the system and the vastly different compute profiles of each stage,
                  an <strong>event-driven microservices architecture</strong> is the natural fit:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolith</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>GPU-bound evaluation and CPU-bound scoring have different scaling profiles. A monolith wastes expensive GPU resources on scoring logic that needs only CPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Processing Only</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Evaluation is inherently batch-oriented, but the human evaluation and leaderboard components need real-time responsiveness. A pure batch system cannot serve live leaderboard queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each pipeline stage becomes an independent service connected via message queues. The Evaluation Runner scales GPU pods independently. The Scoring Engine scales CPU pods. The Leaderboard Service serves cached results. Failure in one stage does not cascade.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <p>
                  Our design process follows this sequence:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Define the services, data stores, and message flows. Establish the pipeline stages and their interfaces.',
                    },
                    {
                      title: 'Benchmark Suite Design',
                      desc: 'Define the task taxonomy, dataset versioning, and contamination detection mechanisms. This is the scientific foundation of the system.',
                    },
                    {
                      title: 'Evaluation Pipeline Deep-Dive',
                      desc: 'Design the sandbox runner, deterministic inference, automated metrics, and LLM-as-judge scoring. This is where correctness is paramount.',
                    },
                    {
                      title: 'Human Evaluation and Ranking',
                      desc: 'Design the annotator framework, Elo rating system, and statistical methods for converting pairwise comparisons to global rankings.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Verify GPU cluster sizing, storage requirements, and Elo convergence rates against the capacity estimates. Numbers catch wishful thinking.',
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
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates treat this as a generic data pipeline problem and skip the evaluation-specific
                    challenges: reproducibility, contamination, and statistical validity. An interviewer at Anthropic
                    or OpenAI will specifically probe these areas. The infrastructure is table stakes; the evaluation
                    methodology is what differentiates a strong answer.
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
                  <span className="content-section__title-icon">&#x1F4CB;</span>
                  Requirements
                </h2>
                <p>
                  These requirements are derived from real-world evaluation platforms. In an interview, clarify
                  these with the interviewer to scope the problem appropriately.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>&#x2713;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Model providers can submit models via weight upload, container image, or API endpoint</li>
                      <li>System maintains a curated library of 500+ benchmarks across diverse task categories</li>
                      <li>Automated evaluation runs models against benchmarks with deterministic metrics (accuracy, BLEU, F1, pass at k)</li>
                      <li>LLM-as-judge evaluation for open-ended generation tasks</li>
                      <li>Human evaluation via side-by-side pairwise comparison with Elo rating</li>
                      <li>Contamination detection flags models that may have trained on benchmark data</li>
                      <li>Public leaderboard with filterable rankings, confidence intervals, and historical trends</li>
                      <li>Continuous evaluation detects performance regressions on model updates</li>
                      <li>Evaluation results are fully reproducible given the same model, data, and environment</li>
                      <li>Benchmark versioning with immutable snapshots and deprecation lifecycle</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#x26A1;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Evaluation latency: under 1 hour for standard benchmark suites</li>
                      <li>Leaderboard query latency: under 100ms p99</li>
                      <li>99.9% availability for leaderboard and submission APIs</li>
                      <li>Evaluation reproducibility: identical results within statistical tolerance (less than 0.1% variance)</li>
                      <li>Inter-rater reliability: Cohen kappa greater than 0.7 for human evaluations</li>
                      <li>Elo confidence intervals: 95% CI within plus or minus 30 points after 1,000 comparisons</li>
                      <li>Contamination detection with less than 5% false positive rate</li>
                      <li>Support 10,000+ concurrent evaluation jobs across heterogeneous GPU clusters</li>
                      <li>Audit trail for every evaluation with full provenance metadata</li>
                      <li>Benchmark coverage: 95% of submitted models evaluated within 24 hours</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#x1F9E0;</span>
                  <div className="note__content">
                    <strong>Why These Requirements Drive the Architecture</strong>
                    <br />
                    <strong>Reproducibility within 0.1% variance</strong> -- This single requirement forces us to control
                    every variable: GPU type, driver version, random seeds, floating-point mode, library versions, and
                    even system clock. It is why we use containerized sandboxes with pinned environments rather than
                    running evaluations directly on shared infrastructure.
                    <br /><br />
                    <strong>Cohen kappa greater than 0.7</strong> -- This means we cannot trust any single annotator.
                    Every comparison must be judged by multiple raters, disagreements must be adjudicated, and
                    low-quality annotators must be detected and removed. This drives the entire human evaluation
                    quality control subsystem.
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
                  <span className="content-section__title-icon">&#x1F9EE;</span>
                  Capacity Estimation
                </h2>
                <p>
                  These back-of-envelope calculations validate our infrastructure sizing and reveal bottlenecks
                  before we commit to an architecture.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Derivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Submissions</td>
                        <td>1,000 per day</td>
                        <td>Mix of API endpoints, container images, and weight uploads from research labs, companies, and individual researchers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evaluation Tasks</td>
                        <td>500K per day</td>
                        <td>1,000 models x 500 benchmarks average. Some benchmarks have 1,000+ test instances; we sample 100 per run.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU-Hours</td>
                        <td>175 per day (sustained)</td>
                        <td>500K tasks x 30 seconds average GPU time / 3,600 seconds per hour. Burst to 1,000+ GPU-hours during peaks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (Benchmarks)</td>
                        <td>10TB</td>
                        <td>500+ benchmark datasets including text, images, code, and multimodal content. Versioned with immutable snapshots.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (Results)</td>
                        <td>50TB per year</td>
                        <td>Full model outputs stored for audit. 500K tasks per day x 10KB average output x 365 days = approximately 1.8TB raw plus metadata overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Evaluations</td>
                        <td>100K judgments per day</td>
                        <td>Targeting 50 active pairwise comparisons per annotator per day across 2,000 annotators with 50% utilization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderboard QPS</td>
                        <td>approximately 12 QPS</td>
                        <td>1M page views per day / 86,400 seconds. Highly cacheable. Peak is 10x during model release announcements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elo Convergence</td>
                        <td>approximately 1,000 comparisons per model</td>
                        <td>To achieve 95% CI within plus or minus 30 Elo points, each model needs approximately 1,000 pairwise comparisons based on Elo theory.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>GPU Cluster Sizing</strong>
                    <br />
                    At sustained 175 GPU-hours per day, we need approximately 8 GPUs running 24/7. But burst requirements
                    push this to 40+ GPUs. Using <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with
                    auto-scaling and spot instances, we maintain a base cluster of 16 GPUs and burst to 64 during peak
                    submission windows. At current H100 pricing, this is approximately $50K-$100K per month in compute
                    costs -- a fraction of the cost of training the models being evaluated.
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
                  <span className="content-section__title-icon">&#x1F3D7;&#xFE0F;</span>
                  High-Level Architecture
                </h2>
                <p>
                  The system is organized as an event-driven pipeline where each stage is an independent service
                  connected via <TechTooltip techId="kafka">Kafka</TechTooltip> message queues. This decoupling
                  allows each service to scale independently and fail without cascading.
                </p>

                {/* SVG Architecture Diagram */}
                <div className="diagram-container" style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 680" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">AI Evaluation &amp; Benchmarking System - Architecture</text>

                    {/* Model Submission */}
                    <rect x="30" y="60" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="110" y="85" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Model Submission</text>
                    <text x="110" y="105" textAnchor="middle" fill="#94a3b8" fontSize="9">Weights / API / Container</text>

                    {/* Arrow: Submission -> Sandbox Runner */}
                    <line x1="190" y1="90" x2="250" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Sandbox Runner */}
                    <rect x="250" y="60" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="330" y="85" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Sandbox Runner</text>
                    <text x="330" y="105" textAnchor="middle" fill="#94a3b8" fontSize="9">K8s Pods + GPU Isolation</text>

                    {/* Arrow: Sandbox -> Evaluation Pipeline */}
                    <line x1="410" y1="90" x2="470" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Evaluation Pipeline Group */}
                    <rect x="470" y="40" width="220" height="120" rx="12" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="580" y="58" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Evaluation Pipeline</text>

                    {/* Auto Eval */}
                    <rect x="485" y="68" width="90" height="40" rx="6" fill="#1a2e1a" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="530" y="85" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="600">Auto Eval</text>
                    <text x="530" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8">Metrics + LLM Judge</text>

                    {/* Human Eval */}
                    <rect x="585" y="68" width="90" height="40" rx="6" fill="#2e1a1a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="630" y="85" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Human Eval</text>
                    <text x="630" y="100" textAnchor="middle" fill="#94a3b8" fontSize="8">Elo Pairwise</text>

                    {/* Eval Pipeline -> Scoring */}
                    <line x1="580" y1="160" x2="580" y2="200" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Scoring Engine */}
                    <rect x="500" y="200" width="160" height="55" rx="10" fill="#1e3a5f" stroke="#06b6d4" strokeWidth="2" />
                    <text x="580" y="223" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Scoring Engine</text>
                    <text x="580" y="242" textAnchor="middle" fill="#94a3b8" fontSize="9">Aggregation + Statistics</text>

                    {/* Scoring -> Leaderboard */}
                    <line x1="580" y1="255" x2="580" y2="295" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Leaderboard */}
                    <rect x="500" y="295" width="160" height="55" rx="10" fill="#1e3a5f" stroke="#f59e0b" strokeWidth="2" />
                    <text x="580" y="318" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Leaderboard</text>
                    <text x="580" y="337" textAnchor="middle" fill="#94a3b8" fontSize="9">Rankings + Confidence</text>

                    {/* Leaderboard -> Analytics */}
                    <line x1="580" y1="350" x2="580" y2="390" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Analytics */}
                    <rect x="500" y="390" width="160" height="55" rx="10" fill="#1e3a5f" stroke="#ec4899" strokeWidth="2" />
                    <text x="580" y="413" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Analytics</text>
                    <text x="580" y="432" textAnchor="middle" fill="#94a3b8" fontSize="9">Trends + Regression Alerts</text>

                    {/* Dataset Store (left side) */}
                    <rect x="30" y="180" width="150" height="55" rx="10" fill="#1a2e2a" stroke="#10b981" strokeWidth="2" />
                    <text x="105" y="203" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Dataset Store</text>
                    <text x="105" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9">S3 + Versioned Snapshots</text>

                    {/* Arrow: Dataset -> Sandbox */}
                    <line x1="180" y1="200" x2="330" y2="130" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Contamination Checker */}
                    <rect x="30" y="270" width="150" height="55" rx="10" fill="#2e1a2a" stroke="#d946ef" strokeWidth="2" />
                    <text x="105" y="293" textAnchor="middle" fill="#e879f9" fontSize="11" fontWeight="600">Contamination Checker</text>
                    <text x="105" y="312" textAnchor="middle" fill="#94a3b8" fontSize="9">N-gram + Canary Detection</text>

                    {/* Arrow: Contamination -> Scoring */}
                    <line x1="180" y1="297" x2="500" y2="227" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Result Cache (right side) */}
                    <rect x="750" y="200" width="150" height="55" rx="10" fill="#2e2a1a" stroke="#f59e0b" strokeWidth="2" />
                    <text x="825" y="223" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Result Cache</text>
                    <text x="825" y="242" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis + TTL Policies</text>

                    {/* Arrow: Scoring -> Result Cache */}
                    <line x1="660" y1="227" x2="750" y2="227" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Kafka Bus */}
                    <rect x="250" y="160" width="160" height="35" rx="6" fill="#2a1a0a" stroke="#f97316" strokeWidth="1.5" />
                    <text x="330" y="182" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Kafka Event Bus</text>

                    {/* Arrow: Sandbox -> Kafka */}
                    <line x1="330" y1="120" x2="330" y2="160" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Kafka -> Eval Pipeline */}
                    <line x1="410" y1="177" x2="470" y2="120" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* PostgreSQL */}
                    <rect x="750" y="295" width="150" height="55" rx="10" fill="#1a1a2e" stroke="#6366f1" strokeWidth="2" />
                    <text x="825" y="318" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="825" y="337" textAnchor="middle" fill="#94a3b8" fontSize="9">Models + Scores + Metadata</text>

                    {/* Arrow: Leaderboard -> PostgreSQL */}
                    <line x1="660" y1="322" x2="750" y2="322" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Prometheus + Grafana */}
                    <rect x="750" y="390" width="150" height="55" rx="10" fill="#1a2e2e" stroke="#14b8a6" strokeWidth="2" />
                    <text x="825" y="413" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="600">Prometheus + Grafana</text>
                    <text x="825" y="432" textAnchor="middle" fill="#94a3b8" fontSize="9">Monitoring + Alerts</text>

                    {/* Arrow: Analytics -> Monitoring */}
                    <line x1="660" y1="417" x2="750" y2="417" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* S3 Model Store */}
                    <rect x="30" y="380" width="150" height="55" rx="10" fill="#1a2e2a" stroke="#10b981" strokeWidth="2" />
                    <text x="105" y="403" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Model Store (S3)</text>
                    <text x="105" y="422" textAnchor="middle" fill="#94a3b8" fontSize="9">Weights + Containers</text>

                    {/* Arrow: Submission -> Model Store */}
                    <line x1="105" y1="120" x2="105" y2="380" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* HuggingFace Integration */}
                    <rect x="750" y="60" width="150" height="55" rx="10" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="825" y="83" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">HF Hub Integration</text>
                    <text x="825" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9">Model Cards + Datasets</text>

                    {/* Arrow: HF -> Submission */}
                    <line x1="750" y1="87" x2="190" y2="87" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Arrow Marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                      </marker>
                    </defs>

                    {/* Legend */}
                    <rect x="30" y="470" width="1040" height="55" rx="8" fill="#0c1322" stroke="#1e293b" strokeWidth="1" />
                    <text x="50" y="492" fill="#94a3b8" fontSize="9">Legend:</text>
                    <rect x="100" y="483" width="12" height="12" rx="2" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="118" y="494" fill="#94a3b8" fontSize="9">Service</text>
                    <rect x="180" y="483" width="12" height="12" rx="2" fill="#1a2e2a" stroke="#10b981" strokeWidth="1.5" />
                    <text x="198" y="494" fill="#94a3b8" fontSize="9">Storage</text>
                    <rect x="260" y="483" width="12" height="12" rx="2" fill="#2e2a1a" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="278" y="494" fill="#94a3b8" fontSize="9">Cache</text>
                    <rect x="330" y="483" width="12" height="12" rx="2" fill="#2a1a0a" stroke="#f97316" strokeWidth="1.5" />
                    <text x="348" y="494" fill="#94a3b8" fontSize="9">Message Bus</text>
                    <line x1="430" y1="490" x2="470" y2="490" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="478" y="494" fill="#94a3b8" fontSize="9">Data Flow</text>
                    <line x1="540" y1="490" x2="580" y2="490" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />
                    <text x="588" y="494" fill="#94a3b8" fontSize="9">Async / Reference</text>
                  </svg>
                </div>

                <p style={{ marginTop: 16 }}>
                  The architecture flows left-to-right and top-to-bottom. A model submission enters from the left,
                  is executed in an isolated sandbox, passes through both automated and human evaluation, gets
                  scored and ranked, and appears on the leaderboard. Supporting components (dataset store,
                  contamination checker, result cache) feed into the pipeline at specific stages.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Service Responsibilities
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Responsibility</th>
                        <th>Key Technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Submission Service</td>
                        <td>Accepts model uploads, validates formats, stores artifacts, triggers evaluation pipeline</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip>, <TechTooltip techId="kafka">Kafka</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sandbox Runner</td>
                        <td>Provisions isolated GPU pods, mounts datasets, executes model inference with deterministic settings</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip>, <TechTooltip techId="docker">Docker</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auto Eval Service</td>
                        <td>Computes deterministic metrics (accuracy, BLEU, F1, pass at k) and runs LLM-as-judge scoring</td>
                        <td><TechTooltip techId="pytorch">PyTorch</TechTooltip>, <TechTooltip techId="grpc">gRPC</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Eval Service</td>
                        <td>Manages annotator pool, serves pairwise comparisons, computes Elo ratings, monitors inter-rater reliability</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, <TechTooltip techId="redis">Redis</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scoring Engine</td>
                        <td>Aggregates auto and human scores, computes composite rankings, generates confidence intervals</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderboard Service</td>
                        <td>Serves ranked model listings with filters, caches results, handles pagination</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip>, <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contamination Checker</td>
                        <td>Runs n-gram overlap, canary detection, and membership inference tests on model outputs</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics Service</td>
                        <td>Tracks performance trends, detects regressions, generates reports and alerts</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip>, <TechTooltip techId="grafana">Grafana</TechTooltip></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BENCHMARK SUITE DESIGN ============ */}
          <section id="benchmark-suite">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F4DA;</span>
                  Benchmark Suite Design
                </h2>
                <p>
                  The benchmark suite is the scientific foundation of the entire system. A poorly designed benchmark
                  suite produces meaningless rankings. This section covers the task taxonomy, dataset curation
                  pipeline, and contamination detection mechanisms.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Task Taxonomy
                </h3>
                <p>
                  Benchmarks are organized into a hierarchical taxonomy that ensures comprehensive coverage
                  of model capabilities. Each category tests a distinct cognitive skill:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Examples</th>
                        <th>Metric Type</th>
                        <th>Evaluation Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge &amp; Reasoning</td>
                        <td>MMLU, ARC, HellaSwag, WinoGrande</td>
                        <td>Accuracy (exact match)</td>
                        <td>Deterministic auto-eval</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code Generation</td>
                        <td>HumanEval, MBPP, SWE-bench, CodeContests</td>
                        <td>Pass at k, functional correctness</td>
                        <td>Sandboxed execution + test suites</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mathematical Reasoning</td>
                        <td>GSM8K, MATH, Minerva, Olympiad problems</td>
                        <td>Exact match, step-by-step correctness</td>
                        <td>Auto-eval + LLM-as-judge for proofs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Open-Ended Generation</td>
                        <td>AlpacaEval, MT-Bench, creative writing</td>
                        <td>Win rate, Elo rating</td>
                        <td>LLM-as-judge + human eval</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety &amp; Alignment</td>
                        <td>TruthfulQA, BBQ bias, red-team prompts</td>
                        <td>Refusal rate, toxicity score</td>
                        <td>Classifier-based + human review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Instruction Following</td>
                        <td>IFEval, format constraints, multi-turn</td>
                        <td>Constraint satisfaction rate</td>
                        <td>Deterministic auto-eval</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multilingual</td>
                        <td>XNLI, TyDi QA, Flores translation</td>
                        <td>BLEU, chrF, accuracy</td>
                        <td>Auto-eval per language</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multimodal</td>
                        <td>MMMU, VQA, image captioning</td>
                        <td>Accuracy, CIDEr, human preference</td>
                        <td>Auto-eval + human eval</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dataset Curation Pipeline
                </h3>
                <p>
                  Benchmark datasets undergo a rigorous curation process before entering the evaluation suite:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Proposal & Review',
                      desc: 'New benchmarks are proposed with a specification document covering task description, dataset size, expected baseline performance, and licensing. A review committee evaluates scientific validity.',
                    },
                    {
                      title: 'Dataset Ingestion',
                      desc: 'Raw data is ingested, deduplicated, and normalized into a standard schema. Each instance gets a unique hash. The dataset is stored in S3 with immutable versioning.',
                    },
                    {
                      title: 'Contamination Baseline',
                      desc: 'Before any model is tested, we establish contamination baselines by computing n-gram fingerprints of all test instances and storing them in an Elasticsearch index for fast lookup.',
                    },
                    {
                      title: 'Canary Injection',
                      desc: 'We inject synthetic "canary" instances into each benchmark: questions with known unique answers that should never appear in training data. If a model gets canaries right, contamination is likely.',
                    },
                    {
                      title: 'Versioned Release',
                      desc: 'The benchmark is tagged with a semantic version, documented in a benchmark card, and made available to the evaluation pipeline. Old versions remain accessible for historical comparisons.',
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
                  Contamination Detection Methods
                </h3>
                <p>
                  Benchmark contamination is one of the most serious threats to evaluation validity. When a model
                  has seen test data during training, its benchmark scores are inflated and meaningless. We employ
                  multiple detection strategies:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>How It Works</th>
                        <th>False Positive Rate</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>N-gram Overlap</td>
                        <td>Compare model outputs against test set using 13-gram overlap. High overlap suggests memorization rather than reasoning.</td>
                        <td style={{ color: '#f59e0b' }}>approximately 8-12%</td>
                        <td>Paraphrased memorization evades detection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary Detection</td>
                        <td>Insert synthetic instances with unique identifiers. If the model produces the canary answer, it has memorized the dataset.</td>
                        <td style={{ color: '#10b981' }}>less than 1%</td>
                        <td>Only detects exact dataset memorization, not paraphrased versions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Perplexity Analysis</td>
                        <td>Compute model perplexity on test instances vs. held-out instances. Anomalously low perplexity on test data suggests contamination.</td>
                        <td style={{ color: '#f59e0b' }}>approximately 5-8%</td>
                        <td>Requires access to model log-probabilities</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Membership Inference</td>
                        <td>Train a classifier to distinguish between data the model was trained on vs. unseen data based on output confidence patterns.</td>
                        <td style={{ color: '#f59e0b' }}>approximately 10-15%</td>
                        <td>Computationally expensive; requires calibration per model</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Held-Out Test Sets</td>
                        <td>Maintain secret test sets that are never publicly released. Performance gap between public and held-out sets indicates contamination.</td>
                        <td style={{ color: '#10b981' }}>less than 2%</td>
                        <td>Sets may eventually leak; requires constant rotation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>Defense in Depth</strong>
                    No single contamination detection method is sufficient. We use all five methods in combination.
                    A model is flagged for review if any two methods raise alerts. The contamination score is
                    displayed alongside benchmark scores on the leaderboard, giving users transparency into
                    result reliability.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTOMATED EVALUATION PIPELINE ============ */}
          <section id="auto-eval-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x2699;&#xFE0F;</span>
                  Automated Evaluation Pipeline
                </h2>
                <p>
                  The automated evaluation pipeline is the workhorse of the system, processing the majority
                  of benchmark evaluations without human involvement. It consists of two complementary
                  approaches: deterministic metrics for tasks with clear correct answers, and LLM-as-judge
                  for open-ended generation tasks.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Deterministic Metrics Engine
                </h3>
                <p>
                  For benchmarks with well-defined ground truth, we compute standard metrics with
                  precise implementations:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Task Types</th>
                        <th>Implementation Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact Match Accuracy</td>
                        <td>Multiple choice, classification</td>
                        <td>Normalized string comparison with whitespace trimming, case folding, and article removal</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BLEU / chrF</td>
                        <td>Translation, summarization</td>
                        <td>SacreBLEU implementation with tokenizer-specific preprocessing. chrF preferred for morphologically rich languages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pass at k</td>
                        <td>Code generation</td>
                        <td>Generate k samples, execute each against test suite in sandboxed container. pass at 1, pass at 10, pass at 100 reported. Unbiased estimator used.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>F1 Score</td>
                        <td>Extractive QA, NER</td>
                        <td>Token-level F1 between predicted and gold spans. Macro and micro averaging reported separately.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Calibration Error</td>
                        <td>All classification tasks</td>
                        <td>Expected Calibration Error (ECE) measuring alignment between model confidence and actual accuracy. Binned into 15 buckets.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Evaluation Task Schema (simplified)</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`{
  "task_id": "eval-2024-0391-mmlu-astronomy",
  "model_id": "model-abc123",
  "benchmark": {
    "name": "MMLU",
    "version": "2.1.0",
    "subset": "astronomy",
    "num_instances": 152
  },
  "inference_config": {
    "temperature": 0.0,
    "max_tokens": 512,
    "seed": 42,
    "gpu_type": "H100",
    "docker_image": "eval-runner:v3.2.1"
  },
  "metrics": ["accuracy", "calibration_error"],
  "status": "pending",
  "created_at": "2025-01-15T10:30:00Z"
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LLM-as-Judge Framework
                </h3>
                <p>
                  For open-ended generation tasks where no single correct answer exists, we use a strong
                  reference model (the "judge") to evaluate outputs. This approach has gained significant
                  traction in the field, popularized by MT-Bench and AlpacaEval.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Design Decision</th>
                        <th>Our Approach</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Judge Model Selection</td>
                        <td>GPT-4 class model with periodic recalibration</td>
                        <td>Must be stronger than models being evaluated. Recalibrate when new frontier models are released to avoid ceiling effects.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Position Bias Mitigation</td>
                        <td>Evaluate each pair twice with swapped positions; average the scores</td>
                        <td>LLMs exhibit position bias (preferring the first or second response). Swapping eliminates this systematic error.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scoring Format</td>
                        <td>Pairwise comparison (A wins, B wins, tie) rather than absolute scores</td>
                        <td>Pairwise comparisons are more reliable than absolute ratings. They feed directly into Elo/Bradley-Terry ranking systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Judge Prompt Engineering</td>
                        <td>Structured rubric with specific criteria (helpfulness, accuracy, safety, style)</td>
                        <td>Unstructured judging produces inconsistent results. A rubric anchors the evaluation to measurable dimensions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Self-Enhancement Bias</td>
                        <td>Never use the same model family as both judge and contestant</td>
                        <td>Models exhibit self-preference bias: they rate their own outputs higher. Cross-family judging eliminates this.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Evaluation Latency Budget</strong>
                    <br />
                    For a standard benchmark suite (MMLU + HumanEval + MT-Bench + TruthfulQA), the target
                    latency is under 1 hour. Breaking this down: MMLU (15,000 instances at 0.5s each =
                    approximately 2 hours serial, parallelized to 15 min across 8 workers). HumanEval (164
                    problems, k=100 samples each = 16,400 samples at 2s each = approximately 9 hours serial,
                    parallelized to 20 min across 30 workers). The parallelization factor is the key lever.
                    With <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> auto-scaling, we dynamically
                    provision workers based on queue depth.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HUMAN EVALUATION FRAMEWORK ============ */}
          <section id="human-eval">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F465;</span>
                  Human Evaluation Framework
                </h2>
                <p>
                  Automated metrics cannot fully capture the quality of open-ended AI outputs. Human evaluation
                  provides ground truth for capabilities like creativity, helpfulness, nuance, and safety
                  that resist automated measurement. The challenge is collecting human judgments at scale
                  while maintaining statistical rigor.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Side-by-Side Pairwise Comparison
                </h3>
                <p>
                  The core evaluation primitive is a <strong>pairwise comparison</strong>: an annotator sees
                  the same prompt with two anonymized model responses side by side and selects which response
                  is better (or declares a tie). This design is based on the Chatbot Arena methodology:
                </p>
                <ul className="inline-list">
                  <li><strong>Anonymous presentation:</strong> Model identities are hidden to prevent brand bias. Annotators judge purely on output quality.</li>
                  <li><strong>Random pairing:</strong> Models are paired using a matchmaking algorithm that prioritizes pairs with high information gain (models close in ranking).</li>
                  <li><strong>Multi-dimensional rubric:</strong> Annotators rate on helpfulness, accuracy, safety, and style. The overall preference is the primary signal; dimensional ratings are secondary.</li>
                  <li><strong>Tie option:</strong> Annotators can declare a tie. Forcing a choice when outputs are equivalent introduces noise.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Inter-Rater Reliability
                </h3>
                <p>
                  Human evaluation is only as good as its consistency. We measure and enforce inter-rater
                  reliability using multiple mechanisms:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Target</th>
                        <th>How We Achieve It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cohen Kappa</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>greater than 0.7</td>
                        <td>Each comparison is judged by 3 independent annotators. Majority vote determines outcome. If all 3 disagree, the item is sent for expert adjudication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intra-Rater Consistency</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>greater than 85% agreement</td>
                        <td>10% of tasks are duplicates (same pair shown twice to the same annotator). Annotators with consistency below 80% are flagged for retraining.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gold Standard Agreement</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>greater than 90% on gold items</td>
                        <td>5% of tasks are pre-labeled "gold" items with known correct answers. Annotators who fail gold items are temporarily suspended.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annotation Speed</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>30-90 seconds per task</td>
                        <td>Annotations completed in under 10 seconds are rejected as likely random clicking. Over 5 minutes suggests the annotator is distracted.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Elo Rating Computation
                </h3>
                <p>
                  Pairwise comparisons are converted into global rankings using the <strong>Elo rating system</strong>,
                  the same system used in chess. Each model starts with a default rating of 1500 and the
                  rating is updated after each comparison:
                </p>

                <div className="code-block" style={{ marginTop: 16, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Elo Update Formula</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`# Expected score for model A against model B
E_A = 1 / (1 + 10^((R_B - R_A) / 400))

# After a match where model A wins:
R_A_new = R_A + K * (1 - E_A)   # Winner gains points
R_B_new = R_B + K * (0 - E_B)   # Loser loses points

# K-factor: controls sensitivity to new results
# K = 32 for new models (fewer than 100 comparisons)
# K = 16 for established models (100-500 comparisons)
# K = 8 for well-established models (500+ comparisons)

# Confidence Interval (95% CI):
# CI = 1.96 * sqrt(variance)
# After N comparisons, variance ≈ (400/N) * base_variance
# For N=1000: CI ≈ ±30 Elo points`}
                  </pre>
                </div>

                <p style={{ marginTop: 16 }}>
                  The K-factor decay is critical: new models should have volatile ratings that converge quickly,
                  while established models should have stable ratings that change slowly. This mirrors
                  chess rating systems where provisional ratings use higher K values.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Elo Confidence Intervals</strong>
                    <br />
                    A model with Elo 1280 plus or minus 45 and another at 1260 plus or minus 50 are
                    statistically indistinguishable. The leaderboard must display confidence intervals alongside
                    point estimates, and should avoid ranking models whose intervals overlap. After approximately
                    1,000 pairwise comparisons per model, the 95% confidence interval narrows to plus or minus
                    30 points, which is sufficient to distinguish models that differ by meaningful amounts.
                    The system prioritizes matchmaking comparisons that will most rapidly reduce uncertainty
                    for models near ranking boundaries.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Annotator Quality Management
                </h3>
                <p>
                  Maintaining annotator quality at scale requires a comprehensive management system:
                </p>
                <ul className="inline-list">
                  <li><strong>Onboarding qualification:</strong> New annotators complete a 50-question calibration set. They must achieve 80% agreement with expert labels to be activated.</li>
                  <li><strong>Ongoing monitoring:</strong> Each annotator has a rolling quality score based on agreement with majority vote, gold standard accuracy, and consistency checks.</li>
                  <li><strong>Weighted voting:</strong> Annotator votes are weighted by their quality score. A high-quality annotator count of 1.2 votes while a marginal annotator count of 0.8 votes.</li>
                  <li><strong>Adversarial detection:</strong> Statistical tests identify annotators who systematically favor certain response positions, styles, or lengths -- indicators of gaming rather than genuine evaluation.</li>
                  <li><strong>Periodic recalibration:</strong> Every 500 annotations, annotators complete a fresh calibration set. Drift in quality triggers retraining or suspension.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LEADERBOARD & RANKING SYSTEM ============ */}
          <section id="leaderboard">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F3C6;</span>
                  Leaderboard &amp; Ranking System
                </h2>
                <p>
                  The leaderboard is the primary user-facing component and the most visible output of the
                  entire system. It must present complex statistical information in an accessible way while
                  defending against gaming and misrepresentation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Ranking Methodologies
                </h3>
                <p>
                  We support multiple ranking methodologies to serve different use cases:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Use Case</th>
                        <th>Advantages</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elo Rating</td>
                        <td>Overall model quality from human eval</td>
                        <td>Well-understood, handles incomplete matchups, provides confidence intervals</td>
                        <td>Non-transitive preferences can cause instability; recency bias with K-factor</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bradley-Terry Model</td>
                        <td>Maximum likelihood ranking from pairwise data</td>
                        <td>Statistically principled; naturally produces confidence intervals; handles ties</td>
                        <td>Assumes transitivity of preferences; computationally heavier than Elo</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weighted Average Score</td>
                        <td>Composite ranking across auto-eval benchmarks</td>
                        <td>Simple to understand; category weights are configurable</td>
                        <td>Sensitive to weight choices; different weights produce different rankings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bootstrap Ranking</td>
                        <td>Robustness analysis</td>
                        <td>Resamples data 10,000 times to estimate ranking stability. Reports probability that model A outranks model B.</td>
                        <td>Computationally expensive; may confuse non-technical users</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Composite Score Computation
                </h3>
                <p>
                  The default leaderboard ranking uses a composite score that blends automated and human
                  evaluation signals:
                </p>
                <div className="code-block" style={{ marginTop: 16, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Composite Score Formula</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`# Normalized score per benchmark (0-100 scale)
norm_score(model, benchmark) =
  (raw_score - min_score) / (max_score - min_score) * 100

# Category score = weighted average of benchmarks in category
category_score(model, category) =
  Σ (weight_i * norm_score(model, benchmark_i)) / Σ weight_i

# Composite auto-eval score
auto_score = 0.25 * knowledge_reasoning
           + 0.20 * code_generation
           + 0.15 * math_reasoning
           + 0.15 * instruction_following
           + 0.10 * safety_alignment
           + 0.10 * multilingual
           + 0.05 * calibration

# Final composite (when human eval is available)
final_score = 0.60 * elo_normalized + 0.40 * auto_score

# Confidence interval for composite:
# Propagated from individual score uncertainties using
# delta method: Var(f(X)) ≈ (∇f)^T * Cov(X) * (∇f)`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Leaderboard Features
                </h3>
                <ul className="inline-list">
                  <li><strong>Filterable views:</strong> Filter by model size (7B, 13B, 70B, etc.), open vs. closed source, task category, and date range.</li>
                  <li><strong>Confidence-aware ranking:</strong> Models with overlapping confidence intervals are grouped in the same tier rather than given misleading distinct ranks.</li>
                  <li><strong>Historical trends:</strong> Line charts show how each model ranking has evolved over time as new evaluations accumulate.</li>
                  <li><strong>Head-to-head comparison:</strong> Select any two models to see detailed per-benchmark comparison with statistical significance tests.</li>
                  <li><strong>Contamination badges:</strong> Models with contamination alerts display warning badges. Users can choose to filter these out.</li>
                  <li><strong>Benchmark coverage indicator:</strong> Shows what percentage of the benchmark suite each model has been evaluated on. Models with less than 80% coverage are marked as preliminary.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x2705;</span>
                  <div className="note__content">
                    <strong>Benchmark Coverage Metric</strong>
                    <br />
                    Coverage is defined as: (benchmarks evaluated) / (total active benchmarks) x 100%.
                    A model must achieve at least 80% coverage to appear in the main leaderboard ranking.
                    Models below this threshold appear in a separate "preliminary" section. This prevents
                    gaming through selective evaluation -- a model cannot appear to be top-ranked by only
                    running on benchmarks it excels at.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Caching Strategy
                </h3>
                <p>
                  The leaderboard is heavily read-biased (1M reads per day vs. a few hundred score updates).
                  We use a multi-layer caching strategy:
                </p>
                <ul className="inline-list">
                  <li><strong>L1 - CDN edge cache:</strong> Full leaderboard pages cached at edge for 5 minutes. Handles 90% of traffic.</li>
                  <li><strong>L2 - <TechTooltip techId="redis">Redis</TechTooltip> application cache:</strong> Pre-computed leaderboard views (by category, by model size, etc.) cached with 1-minute TTL. Rebuilt asynchronously when scores update.</li>
                  <li><strong>L3 - <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> materialized views:</strong> Complex ranking queries pre-computed as materialized views, refreshed every 5 minutes. Handles cache misses and unusual filter combinations.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REPRODUCIBILITY & SANDBOXING ============ */}
          <section id="reproducibility">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F512;</span>
                  Reproducibility &amp; Sandboxing
                </h2>
                <p>
                  Reproducibility is the cornerstone of scientific evaluation. If two runs of the same model
                  on the same benchmark produce different results, the evaluation system cannot be trusted.
                  Achieving reproducibility in GPU-accelerated ML inference is surprisingly difficult due to
                  non-deterministic floating-point operations, hardware variability, and software version drift.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Deterministic Inference Controls
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Control</th>
                        <th>Implementation</th>
                        <th>Impact on Reproducibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Random Seed Pinning</td>
                        <td>Set torch.manual_seed, numpy.random.seed, and PYTHONHASHSEED for every evaluation run</td>
                        <td>Eliminates randomness in sampling, dropout, and data loading order</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CUDA Deterministic Mode</td>
                        <td>Set torch.use_deterministic_algorithms(True) and CUBLAS_WORKSPACE_CONFIG</td>
                        <td>Forces deterministic CUDA kernels at cost of 10-20% slower inference</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Type Pinning</td>
                        <td>Each evaluation specifies exact GPU model (e.g., NVIDIA H100 SXM5 80GB). K8s node affinity ensures correct placement.</td>
                        <td>Different GPU architectures produce different floating-point results due to different precision and fused operations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Driver Version Lock</td>
                        <td>CUDA toolkit and driver versions pinned in <TechTooltip techId="docker">Docker</TechTooltip> image. Base images are immutable and tagged by hash.</td>
                        <td>Driver updates can change numerical behavior of GPU operations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Library Version Lock</td>
                        <td>All Python dependencies pinned via lockfile. <TechTooltip techId="pytorch">PyTorch</TechTooltip>, transformers, tokenizers all version-locked.</td>
                        <td>Library updates often change default parameters, numerical precision, or tokenization behavior</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temperature 0 Default</td>
                        <td>All deterministic benchmarks use temperature=0 (greedy decoding). Stochastic benchmarks use fixed seed with documented temperature.</td>
                        <td>Greedy decoding eliminates sampling randomness entirely</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sandbox Architecture
                </h3>
                <p>
                  Each evaluation run executes in a fully isolated sandbox that prevents interference between
                  concurrent evaluations and ensures security:
                </p>

                <div className="code-block" style={{ marginTop: 16, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Kubernetes Pod Specification (simplified)</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`apiVersion: v1
kind: Pod
metadata:
  name: eval-run-{task_id}
  labels:
    app: eval-runner
    gpu-type: h100
spec:
  containers:
  - name: model-runner
    image: eval-sandbox:v3.2.1-cuda12.1
    resources:
      limits:
        nvidia.com/gpu: 1
        memory: "80Gi"
        cpu: "16"
      requests:
        nvidia.com/gpu: 1
        memory: "40Gi"
        cpu: "8"
    securityContext:
      readOnlyRootFilesystem: true
      runAsNonRoot: true
      allowPrivilegeEscalation: false
    volumeMounts:
    - name: dataset-cache
      mountPath: /data/benchmarks
      readOnly: true
    - name: model-weights
      mountPath: /data/model
      readOnly: true
    - name: output
      mountPath: /output
  volumes:
  - name: dataset-cache
    persistentVolumeClaim:
      claimName: benchmark-datasets-v2
  - name: model-weights
    emptyDir: {}
  - name: output
    emptyDir:
      sizeLimit: "10Gi"
  nodeSelector:
    gpu-type: "h100"
  tolerations:
  - key: "nvidia.com/gpu"
    operator: "Exists"
    effect: "NoSchedule"
  activeDeadlineSeconds: 7200  # 2-hour hard timeout`}
                  </pre>
                </div>

                <p style={{ marginTop: 16 }}>
                  Key security measures in the sandbox:
                </p>
                <ul className="inline-list">
                  <li><strong>No network access:</strong> Pods run with network policy denying all egress. Models cannot phone home, exfiltrate data, or access external APIs during evaluation.</li>
                  <li><strong>Read-only filesystem:</strong> The root filesystem is read-only. Model weights and datasets are mounted read-only. Only the output directory is writable.</li>
                  <li><strong>Resource limits:</strong> Strict CPU, memory, and GPU limits prevent resource exhaustion. A 2-hour hard deadline kills runaway evaluations.</li>
                  <li><strong>Ephemeral storage:</strong> All pod storage is ephemeral and destroyed after evaluation. No state persists between runs.</li>
                  <li><strong>Audit logging:</strong> All system calls within the container are logged for post-hoc analysis of suspicious behavior.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Reproducibility Verification</strong>
                    <br />
                    Every 100th evaluation is automatically re-run on the same hardware. Results are compared
                    and any deviation exceeding 0.1% triggers an alert. This continuous verification catches
                    infrastructure changes (driver updates, hardware failures) that could silently affect
                    evaluation quality. The re-run results are stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    as reproducibility audit records.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTINUOUS EVALUATION & REGRESSION DETECTION ============ */}
          <section id="continuous-eval">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F504;</span>
                  Continuous Evaluation &amp; Regression Detection
                </h2>
                <p>
                  Models are not static. API-served models like GPT-4 and Claude are updated regularly, sometimes
                  without public announcements. Continuous evaluation detects performance changes, regressions,
                  and capability shifts over time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Continuous Evaluation Pipeline
                </h3>
                <ul className="inline-list">
                  <li><strong>Scheduled re-evaluation:</strong> API-served models are re-evaluated on a core benchmark subset every 24 hours. Weight-based models are re-evaluated when providers submit updated versions.</li>
                  <li><strong>Canary benchmarks:</strong> A small set of 50 "canary" tasks are evaluated every 6 hours for all API models. These are designed to be sensitive to model changes.</li>
                  <li><strong>Differential scoring:</strong> Each re-evaluation is compared against the model historical baseline. Scores are stored as time series in <TechTooltip techId="prometheus">Prometheus</TechTooltip> for trend analysis.</li>
                  <li><strong>Regression alerts:</strong> If a model score drops by more than 2 standard deviations from its 30-day moving average, an alert is triggered in <TechTooltip techId="grafana">Grafana</TechTooltip> and the model maintainer is notified.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Regression Detection Algorithm
                </h3>
                <div className="code-block" style={{ marginTop: 16, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Regression Detection Logic</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`def detect_regression(model_id, benchmark, new_score):
    # Fetch last 30 days of scores
    history = db.query(
        "SELECT score, timestamp FROM eval_results "
        "WHERE model_id = ? AND benchmark = ? "
        "AND timestamp > NOW() - INTERVAL '30 days'"
        "ORDER BY timestamp",
        model_id, benchmark
    )

    if len(history) < 5:
        return None  # Insufficient data

    scores = [h.score for h in history]
    mean = np.mean(scores)
    std = np.std(scores)

    # Z-score of new observation
    z_score = (new_score - mean) / max(std, 0.001)

    # CUSUM test for sustained drift
    cusum = compute_cusum(scores + [new_score])

    alert = {
        "z_score": z_score,
        "cusum_signal": cusum > CUSUM_THRESHOLD,
        "severity": "none"
    }

    if z_score < -3.0 or cusum > CUSUM_CRITICAL:
        alert["severity"] = "critical"  # Major regression
    elif z_score < -2.0 or cusum > CUSUM_THRESHOLD:
        alert["severity"] = "warning"   # Potential regression

    return alert`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Benchmark Lifecycle Management
                </h3>
                <p>
                  Benchmarks have a finite useful life. As models improve, benchmarks saturate (near-perfect scores)
                  and lose discriminative power. The system manages benchmark lifecycle automatically:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Criteria</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Active</td>
                        <td>Top model scores below 95%; meaningful variance across models</td>
                        <td>Full weight in composite score; continuous evaluation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Saturating</td>
                        <td>Top 5 models all score above 95%; score variance dropping</td>
                        <td>Reduced weight in composite; flagged for replacement; harder variant development begins</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Deprecated</td>
                        <td>Top 10 models score above 98%; or confirmed widespread contamination</td>
                        <td>Zero weight in composite; kept for historical reference only; successor benchmark promoted</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#64748b' }}>Archived</td>
                        <td>More than 1 year in deprecated state</td>
                        <td>Removed from active evaluation; results preserved in cold storage</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>The Benchmark Treadmill</strong>
                    <br />
                    This lifecycle management is crucial. If the system relied on static benchmarks, rankings would
                    become meaningless as all frontier models converge to near-perfect scores. The system must
                    continuously develop harder benchmarks that maintain discriminative power. This is an ongoing
                    operational cost that must be budgeted for. Expect to retire and replace 15-20% of benchmarks
                    per year.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F517;</span>
                  API Design
                </h2>
                <p>
                  The system exposes RESTful APIs for model submission, evaluation status, and leaderboard
                  queries. Internal communication between services uses <TechTooltip techId="grpc">gRPC</TechTooltip>{' '}
                  for performance-critical paths and <TechTooltip techId="kafka">Kafka</TechTooltip> for
                  asynchronous event processing.
                </p>

                <div className="code-block" style={{ marginTop: 20, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Model Submission API</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`POST /api/v1/models/submit
Authorization: Bearer {api_key}
Content-Type: application/json

{
  "model_name": "my-model-v2",
  "model_type": "api_endpoint",  // "weights" | "container" | "api_endpoint"
  "endpoint_url": "https://api.example.com/v1/chat/completions",
  "model_card": {
    "description": "70B parameter model trained on ...",
    "parameters": "70B",
    "architecture": "transformer",
    "license": "apache-2.0",
    "training_data_cutoff": "2024-12-01"
  },
  "evaluation_config": {
    "benchmark_suite": "standard-v3",  // or custom list
    "priority": "normal",              // "normal" | "expedited"
    "include_human_eval": true
  }
}

Response 201:
{
  "submission_id": "sub-2025-0001",
  "model_id": "model-abc123",
  "status": "queued",
  "estimated_completion": "2025-01-16T02:00:00Z",
  "evaluation_jobs": 487,
  "tracking_url": "/api/v1/submissions/sub-2025-0001/status"
}`}
                  </pre>
                </div>

                <div className="code-block" style={{ marginTop: 20, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Leaderboard Query API</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`GET /api/v1/leaderboard?category=all&model_size=70b&sort=composite_score
    &include_ci=true&min_coverage=0.80&page=1&limit=25

Response 200:
{
  "rankings": [
    {
      "rank": 1,
      "model_id": "model-xyz789",
      "model_name": "Frontier-Model-v3",
      "composite_score": 87.4,
      "confidence_interval": { "lower": 85.9, "upper": 88.9 },
      "elo_rating": 1342,
      "elo_ci": { "lower": 1318, "upper": 1366 },
      "benchmark_coverage": 0.96,
      "contamination_flags": 0,
      "category_scores": {
        "knowledge_reasoning": 91.2,
        "code_generation": 84.7,
        "math_reasoning": 82.1,
        "instruction_following": 89.5,
        "safety_alignment": 93.8
      },
      "last_evaluated": "2025-01-15T18:30:00Z"
    }
  ],
  "metadata": {
    "total_models": 847,
    "last_updated": "2025-01-15T19:00:00Z",
    "active_benchmarks": 512,
    "ranking_method": "composite_elo_weighted"
  },
  "pagination": { "page": 1, "limit": 25, "total_pages": 34 }
}`}
                  </pre>
                </div>

                <div className="code-block" style={{ marginTop: 20, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Head-to-Head Comparison API</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`GET /api/v1/compare?model_a=model-abc123&model_b=model-xyz789
    &benchmarks=mmlu,humaneval,mt-bench

Response 200:
{
  "model_a": { "id": "model-abc123", "name": "Model-A" },
  "model_b": { "id": "model-xyz789", "name": "Model-B" },
  "comparisons": [
    {
      "benchmark": "MMLU",
      "model_a_score": 82.3,
      "model_b_score": 85.1,
      "difference": -2.8,
      "p_value": 0.023,
      "significant": true,
      "winner": "model_b"
    },
    {
      "benchmark": "HumanEval",
      "model_a_score": 78.0,
      "model_b_score": 76.5,
      "difference": 1.5,
      "p_value": 0.312,
      "significant": false,
      "winner": "tie"
    }
  ],
  "human_eval": {
    "total_comparisons": 342,
    "model_a_wins": 156,
    "model_b_wins": 148,
    "ties": 38,
    "elo_difference": 12,
    "p_value": 0.487,
    "significant": false
  }
}`}
                  </pre>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE DESIGN ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F4BE;</span>
                  Database Design
                </h2>
                <p>
                  The data model is designed around the access patterns identified in our requirements.
                  We use <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> as the primary relational store
                  for structured data, <TechTooltip techId="redis">Redis</TechTooltip> for caching and real-time
                  Elo computation, <TechTooltip techId="s3">S3</TechTooltip> for blob storage, and{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for contamination indexing.
                </p>

                <div className="code-block" style={{ marginTop: 20, background: '#1e293b', borderRadius: 12, padding: '20px 24px', overflowX: 'auto' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: 12, fontWeight: 600 }}>Core Schema (PostgreSQL)</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.6 }}>
{`-- Models table
CREATE TABLE models (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(255) NOT NULL,
    provider_id     UUID REFERENCES providers(id),
    model_type      VARCHAR(50) NOT NULL,  -- 'weights','container','api'
    parameters      BIGINT,                -- parameter count
    architecture    VARCHAR(100),
    license         VARCHAR(100),
    artifact_uri    TEXT,                   -- S3 URI for weights/container
    api_endpoint    TEXT,                   -- for API models
    status          VARCHAR(50) DEFAULT 'pending_review',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Benchmarks table
CREATE TABLE benchmarks (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(255) NOT NULL,
    version         VARCHAR(20) NOT NULL,
    category        VARCHAR(100) NOT NULL,
    num_instances   INTEGER NOT NULL,
    dataset_uri     TEXT NOT NULL,          -- S3 URI
    dataset_hash    CHAR(64) NOT NULL,      -- SHA-256
    metric_type     VARCHAR(50) NOT NULL,
    lifecycle_state VARCHAR(20) DEFAULT 'active',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(name, version)
);

-- Evaluation runs
CREATE TABLE evaluation_runs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_id        UUID REFERENCES models(id),
    benchmark_id    UUID REFERENCES benchmarks(id),
    submission_id   UUID NOT NULL,
    status          VARCHAR(50) DEFAULT 'queued',
    gpu_type        VARCHAR(50),
    docker_image    VARCHAR(255),
    seed            INTEGER DEFAULT 42,
    temperature     FLOAT DEFAULT 0.0,
    raw_score       FLOAT,
    normalized_score FLOAT,
    confidence_lower FLOAT,
    confidence_upper FLOAT,
    contamination_score FLOAT DEFAULT 0.0,
    started_at      TIMESTAMPTZ,
    completed_at    TIMESTAMPTZ,
    output_uri      TEXT,                   -- S3 URI for full outputs
    provenance_hash CHAR(64),              -- hash of all inputs
    created_at      TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_eval_runs_model ON evaluation_runs(model_id);
CREATE INDEX idx_eval_runs_benchmark ON evaluation_runs(benchmark_id);
CREATE INDEX idx_eval_runs_status ON evaluation_runs(status);

-- Human evaluation comparisons
CREATE TABLE human_comparisons (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    prompt_id       UUID NOT NULL,
    model_a_id      UUID REFERENCES models(id),
    model_b_id      UUID REFERENCES models(id),
    annotator_id    UUID REFERENCES annotators(id),
    winner          VARCHAR(10) NOT NULL,   -- 'model_a','model_b','tie'
    helpfulness_a   INTEGER CHECK (helpfulness_a BETWEEN 1 AND 5),
    helpfulness_b   INTEGER CHECK (helpfulness_b BETWEEN 1 AND 5),
    accuracy_a      INTEGER CHECK (accuracy_a BETWEEN 1 AND 5),
    accuracy_b      INTEGER CHECK (accuracy_b BETWEEN 1 AND 5),
    response_time_ms INTEGER,
    is_gold_item    BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_comparisons_models
    ON human_comparisons(model_a_id, model_b_id);

-- Elo ratings (current snapshot)
CREATE TABLE elo_ratings (
    model_id        UUID PRIMARY KEY REFERENCES models(id),
    elo_rating      FLOAT NOT NULL DEFAULT 1500.0,
    confidence_lower FLOAT,
    confidence_upper FLOAT,
    num_comparisons INTEGER DEFAULT 0,
    k_factor        FLOAT DEFAULT 32.0,
    last_updated    TIMESTAMPTZ DEFAULT NOW()
);

-- Elo rating history (time series)
CREATE TABLE elo_history (
    id              BIGSERIAL PRIMARY KEY,
    model_id        UUID REFERENCES models(id),
    elo_rating      FLOAT NOT NULL,
    comparison_id   UUID REFERENCES human_comparisons(id),
    recorded_at     TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_elo_history_model_time
    ON elo_history(model_id, recorded_at);

-- Annotator quality tracking
CREATE TABLE annotators (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quality_score   FLOAT DEFAULT 1.0,
    total_annotations INTEGER DEFAULT 0,
    gold_accuracy   FLOAT DEFAULT 0.0,
    consistency_score FLOAT DEFAULT 0.0,
    status          VARCHAR(20) DEFAULT 'active',
    last_calibration TIMESTAMPTZ
);

-- Leaderboard materialized view
CREATE MATERIALIZED VIEW leaderboard_view AS
SELECT
    m.id AS model_id,
    m.name AS model_name,
    m.parameters,
    m.provider_id,
    e.elo_rating,
    e.confidence_lower AS elo_ci_lower,
    e.confidence_upper AS elo_ci_upper,
    e.num_comparisons,
    AVG(er.normalized_score) AS avg_auto_score,
    COUNT(DISTINCT er.benchmark_id)::FLOAT /
        (SELECT COUNT(*) FROM benchmarks WHERE lifecycle_state = 'active')
        AS benchmark_coverage,
    MAX(er.contamination_score) AS max_contamination,
    0.60 * (e.elo_rating - 1000) / 500.0 * 100
        + 0.40 * AVG(er.normalized_score) AS composite_score
FROM models m
LEFT JOIN elo_ratings e ON m.id = e.model_id
LEFT JOIN evaluation_runs er ON m.id = er.model_id
    AND er.status = 'completed'
LEFT JOIN benchmarks b ON er.benchmark_id = b.id
    AND b.lifecycle_state = 'active'
GROUP BY m.id, m.name, m.parameters, m.provider_id,
    e.elo_rating, e.confidence_lower, e.confidence_upper,
    e.num_comparisons
ORDER BY composite_score DESC;

CREATE UNIQUE INDEX idx_leaderboard_model
    ON leaderboard_view(model_id);`}
                  </pre>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Data Storage Strategy</strong>
                    <br />
                    Structured metadata (models, scores, rankings) lives in{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>.
                    Full model outputs (potentially gigabytes per evaluation run) are stored in{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> with only URIs referenced from PostgreSQL.
                    N-gram fingerprints for contamination detection are indexed in{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for fast similarity search.
                    Real-time Elo updates and leaderboard caches use{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> sorted sets for O(log N) rank lookups.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F6A7;</span>
                  Bottlenecks &amp; Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. Identifying and mitigating them proactively is what separates
                  a robust design from one that fails under real-world conditions.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Scarcity During Bursts</td>
                        <td>Evaluation queue grows unbounded during submission spikes. 24-hour SLA violations.</td>
                        <td>Multi-tier priority queue. Spot instances for burst capacity. Preemptible evaluation for low-priority submissions. Result caching to avoid redundant evaluations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large Model Loading Time</td>
                        <td>70B+ parameter models take 5-10 minutes to load onto GPU. Dominates evaluation latency for small benchmarks.</td>
                        <td>Model weight caching on NVMe attached to GPU nodes. Batch multiple benchmarks per model load. Pre-warm popular models on dedicated instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Annotator Throughput</td>
                        <td>100K judgments per day requires 2,000 active annotators. Recruitment and quality maintenance is a constant challenge.</td>
                        <td>Hybrid approach: LLM-as-judge handles 80% of comparisons; human annotators focus on edge cases and calibration. Gamification and fair compensation to retain annotators.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elo Rating Convergence</td>
                        <td>New models need approximately 1,000 comparisons to converge. With 100+ new models per week, the matchmaking system is overwhelmed.</td>
                        <td>Active matchmaking: prioritize comparisons with high information gain (models close in rating with high uncertainty). Use <TechTooltip techId="redis">Redis</TechTooltip> sorted sets for O(1) matchmaking lookups.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contamination Arms Race</td>
                        <td>As detection methods improve, model trainers find new ways to train on benchmark data without triggering alerts.</td>
                        <td>Regularly rotate held-out test sets. Use private benchmarks that are never publicly released. Invest in membership inference research. Accept that contamination detection is an ongoing arms race, not a solved problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderboard Staleness</td>
                        <td>Materialized views and caches can show stale rankings, confusing users when a major model update lands.</td>
                        <td>Event-driven cache invalidation: when scores update, publish to <TechTooltip techId="kafka">Kafka</TechTooltip> topic that triggers leaderboard refresh. Maximum staleness guarantee of 5 minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Benchmark Dataset Size</td>
                        <td>10TB of datasets must be available on every evaluation node. Downloading per-run is too slow.</td>
                        <td>Pre-distribute datasets to persistent volumes on GPU nodes. Use content-addressed storage (hash-based paths) for deduplication. Differential sync for version updates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Result Caching for Duplicate Evaluations</strong>
                    <br />
                    Many models are submitted multiple times (re-evaluation after contamination review, version
                    bumps, etc.). We compute a <strong>provenance hash</strong> from the model weights hash,
                    benchmark dataset hash, evaluation config, and Docker image hash. If the provenance hash
                    matches an existing completed evaluation, we return cached results immediately. This
                    saves approximately 30% of GPU compute by avoiding redundant work. The cache is stored
                    in <TechTooltip techId="redis">Redis</TechTooltip> with a 30-day TTL.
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
                  <span className="content-section__title-icon">&#x2696;&#xFE0F;</span>
                  Trade-offs &amp; Decisions
                </h2>
                <p>
                  Every architectural decision involves trade-offs. Understanding these trade-offs and being
                  able to articulate why you chose one side is what interviewers at AI companies evaluate most highly.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice &amp; Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Determinism vs. Throughput</td>
                        <td>Full deterministic mode (CUDA deterministic algorithms)</td>
                        <td>Allow non-deterministic kernels for 20% faster inference</td>
                        <td style={{ color: '#93c5fd' }}><strong>Deterministic.</strong> Reproducibility is non-negotiable for a benchmarking system. The 20% throughput hit is acceptable given that we are not latency-sensitive (batch evaluation).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elo vs. Bradley-Terry</td>
                        <td>Online Elo updates (simple, real-time)</td>
                        <td>Batch Bradley-Terry MLE (statistically optimal)</td>
                        <td style={{ color: '#93c5fd' }}><strong>Both.</strong> Elo for real-time display (updates in milliseconds). Bradley-Terry recomputed hourly as the "official" ranking. They converge with sufficient data but Elo is more intuitive for users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Public vs. Private Benchmarks</td>
                        <td>All benchmarks public (transparency)</td>
                        <td>Mix of public and private (contamination resistance)</td>
                        <td style={{ color: '#93c5fd' }}><strong>Mixed.</strong> 70% public benchmarks for transparency and reproducibility. 30% private held-out sets for contamination detection. Private sets rotated every 6 months.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Self-Hosted vs. API Eval</td>
                        <td>Only evaluate models we can run locally (full control)</td>
                        <td>Also evaluate via API endpoints (broader coverage)</td>
                        <td style={{ color: '#93c5fd' }}><strong>Both.</strong> Self-hosted for open-weight models (full reproducibility). API evaluation for closed models (less control but necessary for comprehensive leaderboards). API results marked with lower reproducibility confidence.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Composite vs. Per-Category</td>
                        <td>One composite score for simple ranking</td>
                        <td>Only per-category scores (more nuanced)</td>
                        <td style={{ color: '#93c5fd' }}><strong>Both, with caveats.</strong> Display composite score as default for discoverability, but always show per-category breakdown. Composite weights are configurable by users. A bold disclaimer notes that no single number captures model quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time vs. Batch Leaderboard</td>
                        <td>Update leaderboard instantly as scores arrive</td>
                        <td>Batch update every N minutes for stability</td>
                        <td style={{ color: '#93c5fd' }}><strong>Batch with 5-minute window.</strong> Real-time updates cause "rank flickering" that confuses users and generates unnecessary alerts. A 5-minute batch window smooths the experience while keeping results fresh.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#x2705;</span>
                  <div className="note__content">
                    <strong>The Overarching Trade-off: Rigor vs. Speed</strong>
                    <br />
                    The fundamental tension in an AI evaluation system is between scientific rigor and operational
                    speed. More reproducibility controls slow down evaluation. More annotator quality checks reduce
                    throughput. More contamination analysis delays leaderboard updates. The art of designing this
                    system is finding the right balance point where results are trustworthy enough to be
                    scientifically meaningful while still being timely enough to be operationally useful. Our
                    target: 24-hour turnaround for standard evaluations with 95%+ reproducibility.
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
                  <span className="content-section__title-icon">&#x1F4DA;</span>
                  References &amp; Further Reading
                </h2>
                <p>
                  These resources provide deeper context on the concepts and systems discussed in this design:
                </p>
                <ul className="inline-list">
                  <li><strong>Chatbot Arena (LMSYS):</strong> The pioneering crowdsourced platform for LLM evaluation using Elo ratings from blind pairwise comparisons.</li>
                  <li><strong>HELM (Stanford CRFM):</strong> Holistic Evaluation of Language Models -- comprehensive benchmark framework with standardized evaluation.</li>
                  <li><strong>Open LLM Leaderboard (Hugging Face):</strong> Large-scale automated evaluation platform running standardized benchmarks on open models.</li>
                  <li><strong>AlpacaEval:</strong> Automated evaluation using LLM-as-judge with length-controlled win rates to mitigate verbosity bias.</li>
                  <li><strong>Elo Rating System (Arpad Elo):</strong> The foundational rating system adapted from chess for pairwise model comparison.</li>
                  <li><strong>Bradley-Terry Model:</strong> Statistical model for deriving rankings from pairwise comparison data with maximum likelihood estimation.</li>
                  <li><strong>Contamination in LLM Evaluations (Sainz et al. 2023):</strong> Research on detecting and mitigating benchmark data contamination in large language models.</li>
                </ul>

                <p style={{ marginTop: 20 }}>
                  Explore the key technologies used in this design:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kubernetes', name: 'Kubernetes', icon: '&#x2699;&#xFE0F;' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '&#x1F418;' },
                    { id: 'redis', name: 'Redis', icon: '&#x26A1;' },
                    { id: 'kafka', name: 'Kafka', icon: '&#x1F4E8;' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '&#x1F50D;' },
                    { id: 'docker', name: 'Docker', icon: '&#x1F4E6;' },
                    { id: 'pytorch', name: 'PyTorch', icon: '&#x1F525;' },
                    { id: 'prometheus', name: 'Prometheus', icon: '&#x1F4CA;' },
                    { id: 'grafana', name: 'Grafana', icon: '&#x1F4C8;' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }} dangerouslySetInnerHTML={{ __html: tech.icon }} />
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>&#x2192;</span>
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

export default AIEvaluationBenchmarking;
