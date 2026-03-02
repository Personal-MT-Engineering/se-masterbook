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
  { id: 'generative-models', label: 'Generative Models for Tabular Data' },
  { id: 'text-generation', label: 'Text Generation with LLMs' },
  { id: 'image-video-synthesis', label: 'Image & Video Synthesis' },
  { id: 'privacy-preservation', label: 'Privacy & Differential Privacy' },
  { id: 'quality-metrics', label: 'Quality Metrics & Validation' },
  { id: 'data-pipeline', label: 'Data Pipeline Integration' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SyntheticDataGeneration() {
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
            <h1 className="problem-detail__title">Design a Synthetic Data Generation Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Mostly AI, Gretel, NVIDIA, Google, Meta</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
              <span className="problem-detail__meta-item">#73</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a platform that generates realistic, privacy-preserving synthetic data across tabular, text, image, and video modalities</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ synthetic records/hour, 50+ concurrent generation jobs, sub-second latency for streaming generation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Statistical fidelity, privacy guarantees (differential privacy), bias detection, multi-modal generation, quality validation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, Kafka, PostgreSQL, S3, Redis, Kubernetes, Spark, Prometheus</span>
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
                  A Synthetic Data Generation Platform produces artificial datasets that statistically mirror
                  real-world data without containing any actual individual records. The generated data preserves
                  the statistical properties, correlations, and distributions of the original dataset while
                  providing mathematically provable privacy guarantees through techniques like differential privacy.
                </p>
                <p>
                  The synthetic data market has grown exponentially as organizations face three converging pressures:
                  increasingly strict privacy regulations (GDPR, CCPA, HIPAA), the insatiable demand for training
                  data in machine learning, and the prohibitive cost of manually labeling real-world datasets.
                  Gartner projects that by 2030, <strong>synthetic data will completely overshadow real data
                  in AI model training</strong>. Companies like Mostly AI, Gretel, and NVIDIA have built
                  billion-dollar platforms around this capability.
                </p>
                <p>
                  Designing such a platform tests your understanding of generative modeling (GANs, VAEs,
                  diffusion models, LLMs), privacy-preserving computation, distributed training infrastructure,
                  and quality validation pipelines. It sits at the intersection of ML systems engineering and
                  data infrastructure, making it one of the most comprehensive system design problems in AI.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem spans multiple domains. Clarify the scope immediately: which data modalities
                    (tabular, text, image, video), what privacy requirements (regulatory compliance vs. best-effort),
                    and whether the platform is self-service (API-driven) or managed (white-glove). Each answer
                    dramatically changes the architecture.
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
                  mental model a senior engineer or interviewer expects you to follow, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about servers, databases, or any technology, ask: <strong>what does the
                  system actually do?</strong> Strip away the product name and reduce it to fundamental
                  operations. A Synthetic Data Generation Platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> A user provides real data and a configuration specifying what to generate (schema, constraints, privacy budget).</li>
                  <li><strong>Train path:</strong> The platform trains a generative model (GAN, VAE, diffusion model, or fine-tunes an LLM) on the real data to learn its statistical properties.</li>
                  <li><strong>Generate path:</strong> The trained model produces synthetic records that match the learned distribution without memorizing individual real records.</li>
                  <li><strong>Validate path:</strong> Quality metrics assess statistical fidelity, utility preservation, and privacy leakage before the synthetic data is released.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>compute-heavy, batch-oriented nature</strong> of the system.
                  Unlike a web application where the hot path is serving reads, here the hot path is GPU-intensive
                  model training and generation. This single observation drives the architecture toward GPU cluster
                  management, job scheduling, and asynchronous processing.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When an interviewer hears you identify the four distinct paths (ingest, train, generate, validate)
                    and recognize the compute-heavy nature, they immediately know you understand this is fundamentally
                    different from a CRUD application. This problem is about orchestrating ML workloads, not serving web requests.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank sub-problems by complexity to know
                  where to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>{"Why It's Hard"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy-Preserving Generation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must provide mathematically provable privacy guarantees (epsilon-delta differential privacy) while maintaining data utility. Too much noise destroys utility; too little leaks private information. The privacy-utility trade-off has no universal solution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Modal Generation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Tabular data, free-form text, images, and video each require fundamentally different generative architectures. A GAN for tabular data looks nothing like a diffusion model for images. Supporting all modalities in one platform requires a pluggable model architecture.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Validation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Defining and measuring data quality has no single metric. Statistical fidelity, downstream ML utility, privacy leakage, and bias amplification must all be measured. A dataset can score well on one metric and fail catastrophically on another.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Training generative models requires GPUs. Multiple concurrent jobs compete for limited GPU resources. Scheduling, preemption, and fault tolerance for long-running training jobs are non-trivial.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Matching and Format Conversion</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Real-world data comes in CSV, Parquet, JSON, database dumps, and proprietary formats. The platform must auto-detect schemas, handle missing values, and output in the same format. Edge cases are endless.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Management and API</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard authentication, authorization, and REST API design. Well-understood problem with established patterns.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Privacy-preserving generation and quality validation are the hardest
                  problems. This is where 60% of our design effort should go. An interviewer will probe your understanding
                  of differential privacy epsilon values and how you measure whether synthetic data is actually useful.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We do not pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M+ synthetic records/hour throughput</strong> — A single GPU generating tabular rows
                    via a GAN produces roughly 500K records/hour. To hit 10M, we need at minimum 20 GPUs running
                    in parallel, plus overhead for mixed modalities (image generation is 100x slower per record).
                  </li>
                  <li>
                    <strong>50+ concurrent generation jobs</strong> — Each training job consumes 1-8 GPUs for hours.
                    50 concurrent jobs require 50-400 GPUs. This rules out a single machine and demands a GPU cluster
                    with a job scheduler like Kubernetes.
                  </li>
                  <li>
                    <strong>Sub-second generation latency for streaming</strong> — Some use cases need real-time
                    synthetic data (e.g., augmenting a training pipeline on-the-fly). Pre-trained models must be
                    loaded into GPU memory and serve inference requests with under 100ms latency.
                  </li>
                  <li>
                    <strong>TB-scale input datasets</strong> — Healthcare, financial, and telco datasets can be
                    terabytes. The platform must ingest, profile, and train on data that does not fit in memory.
                    This rules out in-memory-only solutions and demands distributed data processing.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>{"The \"Why\" Framework"}</strong>
                    Every technology choice should answer: {"\"Why this and not something simpler?\""} If a simpler
                    solution works, use it. We use <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for GPU
                    scheduling not because it is trendy, but because no simpler abstraction handles heterogeneous GPU
                    nodes, job preemption, and auto-scaling across 400+ GPUs. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We have three broad options:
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
                        <td>Data ingestion, model training, generation, and validation have vastly different compute profiles. Training needs GPUs for hours; validation needs CPUs for minutes; the API needs always-on servers. Coupling them wastes resources and creates deployment nightmares.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless Functions</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Model training runs for hours with GPU requirements. Serverless platforms have execution time limits (15 min on Lambda) and no native GPU support. Generation inference needs warm GPU instances, not cold starts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices with Job Orchestration</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>API services handle lightweight requests. A job orchestrator (Kubernetes + custom scheduler) manages long-running GPU workloads. Each modality (tabular, text, image) can scale independently. Training and generation are separate services with different scaling profiles.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The microservices-plus-orchestration pattern is chosen because the workloads
                  are heterogeneous. The API layer handles thousands of lightweight HTTP requests per second (CPU-bound).
                  The training layer runs a handful of GPU-intensive jobs for hours. The generation layer serves
                  burst inference requests. These three profiles require fundamentally different scaling strategies
                  that cannot coexist in a single deployable unit.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map of the entire platform.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into generative model selection, privacy mechanisms, and quality validation. These are where you prove depth and differentiate from junior candidates.',
                    },
                    {
                      title: 'Data Pipeline and Schema Management',
                      desc: 'Define how data flows from ingestion through training to generation. The schema registry and format conversion layer determine platform usability.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the contract between users and the platform. Include job submission, status polling, result retrieval, and quality report endpoints.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your GPU cluster have enough capacity for 50 concurrent jobs? Can your storage handle TB-scale datasets? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to discussing GANs vs. diffusion models without first understanding
                    the system requirements. The choice of generative model is a detail that flows from the constraints
                    (latency, privacy budget, data modality), not a starting point. Always establish requirements first.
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
                  Before diving into the design, we define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can upload real datasets in multiple formats (CSV, Parquet, JSON, SQL dumps)</li>
                      <li>Platform automatically profiles data (distributions, correlations, cardinality, missing values)</li>
                      <li>Users can configure generation parameters (row count, privacy budget epsilon, model type)</li>
                      <li>Support tabular, text, image, and video synthetic data generation</li>
                      <li>Provide differential privacy guarantees with configurable epsilon values</li>
                      <li>Generate quality reports with statistical fidelity, utility, and privacy metrics</li>
                      <li>Detect and report bias amplification in synthetic data vs. original</li>
                      <li>Export synthetic data in the same format as the input</li>
                      <li>Support both batch generation and streaming (real-time) generation APIs</li>
                      <li>Version control for trained generative models</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Generation throughput of 10M+ tabular records per hour</li>
                      <li>Support 50+ concurrent training and generation jobs</li>
                      <li>Sub-second latency for streaming generation (pre-trained models)</li>
                      <li>{"99.9% availability for API and generation services"}</li>
                      <li>Real data must never leave the secure training environment</li>
                      <li>Horizontal scalability for GPU compute resources</li>
                      <li>Support datasets up to 10TB in size</li>
                      <li>Quality validation must complete within 10 minutes for 1M-row datasets</li>
                      <li>Audit trail for all data access and generation events</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Real data must never leave the secure training environment\""}</strong> — This single
                    requirement means we cannot ship real data to external services for profiling or validation.
                    All processing must happen within our controlled infrastructure. This rules out third-party
                    data profiling SaaS and mandates that our training pipeline runs in an isolated, auditable environment.
                    <br /><br />
                    <strong>{"\"Differential privacy with configurable epsilon\""}</strong> — This means the platform
                    must integrate DP-SGD (Differentially Private Stochastic Gradient Descent) into the training
                    loop itself, not just add noise post-hoc. The epsilon value controls the privacy-utility
                    trade-off: epsilon = 1 provides strong privacy but may degrade data quality; epsilon = 10
                    provides weaker privacy but higher fidelity. Users must understand and choose this trade-off.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we cover the full multi-modal platform with emphasis on tabular data generation
                    (the most common enterprise use case), privacy mechanisms, and quality validation. We will
                    discuss text and image generation architectures at a high level and note how they integrate.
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
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Records/Hour</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50+</div>
                    <div className="estimation-card__label">Concurrent Jobs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10 TB</div>
                    <div className="estimation-card__label">Max Dataset Size</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"< 100ms"}</div>
                    <div className="estimation-card__label">Streaming Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Requirement (Training)</td>
                        <td>50 jobs x 4 GPUs avg per job</td>
                        <td><code>200 GPUs</code></td>
                        <td>Requires a managed GPU cluster. Cannot use on-demand cloud instances alone (spin-up latency too high). Need reserved capacity + burst to spot instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Requirement (Generation)</td>
                        <td>10M records/hr / 500K per GPU</td>
                        <td><code>20 GPUs</code></td>
                        <td>Generation is lighter than training. Can use smaller GPUs (T4/L4) vs. training (A100/H100). Separate node pools for cost optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (Input Datasets)</td>
                        <td>100 active datasets x 100GB avg</td>
                        <td><code>10 TB</code></td>
                        <td>Fits in S3. Need encryption at rest (AES-256) and access controls. Real data is the most sensitive asset.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (Generated Data)</td>
                        <td>500 generation jobs/day x 10GB avg output</td>
                        <td><code>5 TB/day</code></td>
                        <td>S3 with lifecycle policies. Generated data accessed frequently for 7 days, then moves to infrequent access tier.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage</td>
                        <td>1000 trained models x 2GB avg</td>
                        <td><code>2 TB</code></td>
                        <td>Model registry in S3 + metadata in PostgreSQL. Models are versioned and immutable once trained.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Request Rate</td>
                        <td>1000 users x 10 requests/hr avg</td>
                        <td><code>~3 QPS</code></td>
                        <td>API traffic is lightweight. The bottleneck is GPU compute, not HTTP serving. A few API server instances suffice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation Compute</td>
                        <td>500 jobs/day x 10 min validation avg</td>
                        <td><code>~85 CPU-hours/day</code></td>
                        <td>Validation is CPU-bound (statistical tests, not ML inference). A pool of 10 CPU nodes handles this comfortably.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound System</strong>
                    Unlike web applications where the bottleneck is I/O or database queries, this system is
                    fundamentally <strong>GPU-bound</strong>. The API handles trivial traffic (3 QPS), but training
                    and generation consume 220+ GPUs. Every architectural decision should optimize GPU utilization:
                    minimize idle time between jobs, share GPU memory across small models, and preempt low-priority
                    jobs when high-priority ones arrive.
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
                      title: 'Why a Schema Registry?',
                      desc: 'Constraint: Input data comes in dozens of formats with inconsistent schemas. A GAN cannot train on raw CSVs — it needs a normalized internal representation (column types, value ranges, categorical mappings). The Schema Registry auto-detects column types, computes statistics (min, max, cardinality, null rate), and produces a canonical schema. Without it, every generation job would re-derive this metadata, wasting hours and risking inconsistency.',
                    },
                    {
                      title: 'Why a Model Registry?',
                      desc: 'Constraint: Trained models are expensive assets (hours of GPU time). Users want to retrain on updated data, roll back to previous versions, and share models across teams. The Model Registry (backed by S3 + PostgreSQL metadata) provides versioning, lineage tracking (which dataset and config produced this model), and access control. Without it, models would be ephemeral artifacts lost after the training pod terminates.',
                    },
                    {
                      title: 'Why Kafka for Job Orchestration?',
                      desc: 'Constraint: A generation request triggers a multi-step pipeline (ingest → profile → train → generate → validate → export). Each step may take minutes to hours and can fail independently. Kafka provides durable, ordered event streams that decouple these stages. If the validation service crashes, the generated data persists in S3 and the validation event stays in Kafka until the service recovers. No data is lost.',
                    },
                    {
                      title: 'Why Kubernetes for GPU Management?',
                      desc: 'Constraint: 220+ GPUs across heterogeneous node types (A100 for training, T4 for inference). Jobs have different resource requirements (1 GPU for a small tabular GAN, 8 GPUs for a large diffusion model). Kubernetes with the NVIDIA device plugin provides GPU-aware scheduling, node affinity (route training to A100 nodes), resource quotas (prevent one team from monopolizing all GPUs), and automatic pod restart on failure.',
                    },
                    {
                      title: 'Why Separate Training and Inference Services?',
                      desc: 'Constraint: Training is a long-running batch process (hours, high GPU memory). Inference is a short-lived request-response (milliseconds, lower GPU memory). Running both on the same GPU wastes resources: during training, the GPU is 100% utilized and cannot serve inference; during inference, GPU utilization is bursty (0-80%). Separating them allows independent scaling: 200 GPUs for training, 20 for inference, with auto-scaling on the inference pool.',
                    },
                    {
                      title: 'Why a Privacy Auditor as a Separate Service?',
                      desc: 'Constraint: Privacy guarantees must be independently verifiable. If the privacy mechanism is embedded in the generator, a bug in the generator could silently compromise privacy. The Privacy Auditor runs independently: it receives the generated data and the real data (in a secure enclave), performs membership inference attacks, nearest-neighbor distance checks, and epsilon accounting. If any check fails, the generated data is quarantined — never released to the user.',
                    },
                    {
                      title: 'Why Redis for Job Status and Caching?',
                      desc: 'Constraint: Users poll for job status frequently (every 2-5 seconds during generation). Hitting PostgreSQL for every status check at 50+ concurrent jobs would add unnecessary load. Redis stores ephemeral job state (status, progress percentage, current step) with sub-millisecond reads. It also caches frequently-accessed schema metadata and model configurations. Total cache size is under 1GB — trivially fits in a single Redis instance.',
                    },
                    {
                      title: 'Why Spark for Data Profiling?',
                      desc: 'Constraint: Profiling a 10TB dataset (computing column distributions, correlation matrices, cardinality counts) cannot happen on a single machine. A 10TB CSV has ~100 billion rows. Computing a correlation matrix requires a full pass over all rows. Apache Spark distributes this computation across a cluster, processing the 10TB dataset in 20-30 minutes instead of the 10+ hours a single machine would require.',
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
                    Notice that we did not start with {"\"let's use Kafka\""} or {"\"let's use Kubernetes.\""} We started
                    with constraints (privacy, GPU heterogeneity, multi-step pipelines) and derived the technology choices.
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
                  Now that we have justified every component, here is how they connect. The system
                  follows a microservices-plus-orchestration architecture organized into layers. Data flows
                  left-to-right through the generation pipeline, with feedback loops from the validation
                  and privacy audit stages.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Synthetic Data Generation Platform — End-to-End Pipeline</text>

                    {/* Row 1: Input Layer */}
                    <rect x="30" y="55" width="140" height="60" rx="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="100" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Real Data</text>
                    <text x="100" y="100" textAnchor="middle" fill="#64748b" fontSize="9">CSV / Parquet / JSON</text>

                    {/* Arrow 1 */}
                    <line x1="170" y1="85" x2="210" y2="85" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Statistical Analysis */}
                    <rect x="210" y="55" width="150" height="60" rx="10" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="285" y="82" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Statistical Analysis</text>
                    <text x="285" y="100" textAnchor="middle" fill="#64748b" fontSize="9">Profiling / Spark</text>

                    {/* Arrow 2 */}
                    <line x1="360" y1="85" x2="400" y2="85" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowIndigo)" />

                    {/* Generator Model */}
                    <rect x="400" y="45" width="200" height="80" rx="12" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="2" />
                    <text x="500" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Generator Model</text>
                    <text x="500" y="92" textAnchor="middle" fill="#64748b" fontSize="10">GAN / Diffusion / LLM</text>
                    <text x="500" y="110" textAnchor="middle" fill="#64748b" fontSize="9">PyTorch + DP-SGD</text>

                    {/* Arrow 3 */}
                    <line x1="600" y1="85" x2="640" y2="85" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Synthetic Data */}
                    <rect x="640" y="55" width="140" height="60" rx="10" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="710" y="82" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Synthetic Data</text>
                    <text x="710" y="100" textAnchor="middle" fill="#64748b" fontSize="9">Raw Generated Output</text>

                    {/* Arrow 4 */}
                    <line x1="780" y1="75" x2="820" y2="75" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />

                    {/* Quality Validator */}
                    <rect x="820" y="45" width="140" height="40" rx="8" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="890" y="70" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Quality Validator</text>

                    {/* Arrow 5 */}
                    <line x1="780" y1="95" x2="820" y2="95" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />

                    {/* Privacy Auditor */}
                    <rect x="820" y="85" width="140" height="40" rx="8" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="890" y="110" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Privacy Auditor</text>

                    {/* Arrow to Output */}
                    <line x1="960" y1="65" x2="1000" y2="85" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />
                    <line x1="960" y1="105" x2="1000" y2="85" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrowRed)" />

                    {/* Output Dataset */}
                    <rect x="1000" y="60" width="80" height="50" rx="10" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="2" />
                    <text x="1040" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Output</text>
                    <text x="1040" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="9">Dataset</text>

                    {/* Row 2: Supporting Services */}
                    <text x="550" y="165" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Supporting Services</text>

                    {/* Schema Registry */}
                    <rect x="60" y="180" width="150" height="55" rx="8" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="135" y="203" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Schema Registry</text>
                    <text x="135" y="220" textAnchor="middle" fill="#64748b" fontSize="9">Auto-detect / Normalize</text>

                    {/* Model Registry */}
                    <rect x="240" y="180" width="150" height="55" rx="8" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="315" y="203" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Model Registry</text>
                    <text x="315" y="220" textAnchor="middle" fill="#64748b" fontSize="9">Versioning / Lineage</text>

                    {/* Bias Detector */}
                    <rect x="420" y="180" width="150" height="55" rx="8" fill="rgba(251, 146, 60, 0.15)" stroke="#fb923c" strokeWidth="1" />
                    <text x="495" y="203" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Bias Detector</text>
                    <text x="495" y="220" textAnchor="middle" fill="#64748b" fontSize="9">Fairness / Distribution Shift</text>

                    {/* Job Orchestrator */}
                    <rect x="600" y="180" width="150" height="55" rx="8" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="675" y="203" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Job Orchestrator</text>
                    <text x="675" y="220" textAnchor="middle" fill="#64748b" fontSize="9">Kubernetes / Scheduler</text>

                    {/* Audit Logger */}
                    <rect x="780" y="180" width="150" height="55" rx="8" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="855" y="203" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Audit Logger</text>
                    <text x="855" y="220" textAnchor="middle" fill="#64748b" fontSize="9">Compliance / Lineage</text>

                    {/* Row 3: Infrastructure */}
                    <text x="550" y="275" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Infrastructure Layer</text>

                    {/* Kafka */}
                    <rect x="60" y="290" width="130" height="50" rx="8" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="125" y="313" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Kafka</text>
                    <text x="125" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Event Streaming</text>

                    {/* Redis */}
                    <rect x="210" y="290" width="130" height="50" rx="8" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="1" />
                    <text x="275" y="313" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Redis</text>
                    <text x="275" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Cache / Job Status</text>

                    {/* PostgreSQL */}
                    <rect x="360" y="290" width="130" height="50" rx="8" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="425" y="313" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="425" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Metadata / Users</text>

                    {/* S3 */}
                    <rect x="510" y="290" width="130" height="50" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1" />
                    <text x="575" y="313" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">S3</text>
                    <text x="575" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Data / Models / Outputs</text>

                    {/* Spark */}
                    <rect x="660" y="290" width="130" height="50" rx="8" fill="rgba(251, 146, 60, 0.1)" stroke="#fb923c" strokeWidth="1" />
                    <text x="725" y="313" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Spark</text>
                    <text x="725" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Data Profiling</text>

                    {/* Prometheus + Grafana */}
                    <rect x="810" y="290" width="160" height="50" rx="8" fill="rgba(139, 92, 246, 0.1)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="890" y="313" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Prometheus + Grafana</text>
                    <text x="890" y="328" textAnchor="middle" fill="#64748b" fontSize="9">Monitoring / Alerts</text>

                    {/* Row 4: GPU Cluster */}
                    <text x="550" y="385" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">GPU Compute Cluster</text>

                    {/* Training Pool */}
                    <rect x="100" y="400" width="280" height="70" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" strokeDasharray="5,3" />
                    <text x="240" y="422" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Training Pool (A100 / H100)</text>
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <rect key={`train-gpu-${i}`} x={120 + i * 30} y="435" width="24" height="24" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" strokeWidth="0.5" />
                    ))}
                    <text x="240" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="7">GPU GPU GPU GPU GPU GPU GPU GPU</text>

                    {/* Inference Pool */}
                    <rect x="420" y="400" width="260" height="70" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="5,3" />
                    <text x="550" y="422" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Inference Pool (T4 / L4)</text>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <rect key={`inf-gpu-${i}`} x={445 + i * 40} y="435" width="28" height="24" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" strokeWidth="0.5" />
                    ))}
                    <text x="550" y="450" textAnchor="middle" fill="#93c5fd" fontSize="7">GPU GPU GPU GPU GPU</text>

                    {/* Validation Pool */}
                    <rect x="720" y="400" width="240" height="70" rx="10" fill="rgba(139, 92, 246, 0.08)" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="5,3" />
                    <text x="840" y="422" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Validation Pool (CPU)</text>
                    {[0, 1, 2, 3].map((i) => (
                      <rect key={`val-cpu-${i}`} x={755 + i * 40} y="435" width="28" height="24" rx="4" fill="rgba(139, 92, 246, 0.25)" stroke="#8b5cf6" strokeWidth="0.5" />
                    ))}
                    <text x="840" y="450" textAnchor="middle" fill="#c4b5fd" fontSize="7">CPU CPU CPU CPU</text>

                    {/* Row 5: Data Flow Legend */}
                    <rect x="60" y="500" width="980" height="105" rx="10" fill="rgba(30, 41, 59, 0.5)" stroke="rgba(99, 102, 241, 0.1)" strokeWidth="1" />
                    <text x="550" y="522" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Key Metrics</text>

                    <text x="100" y="545" textAnchor="start" fill="#6ee7b7" fontSize="10">Statistical Fidelity:</text>
                    <text x="220" y="545" textAnchor="start" fill="#94a3b8" fontSize="10">KS-test p-value greater than 0.05, correlation MAE less than 0.02</text>

                    <text x="100" y="565" textAnchor="start" fill="#fca5a5" fontSize="10">Privacy Guarantee:</text>
                    <text x="220" y="565" textAnchor="start" fill="#94a3b8" fontSize="10">Epsilon = 1-10 (configurable), delta = 1e-5, membership inference AUC less than 0.55</text>

                    <text x="100" y="585" textAnchor="start" fill="#93c5fd" fontSize="10">Generation Throughput:</text>
                    <text x="245" y="585" textAnchor="start" fill="#94a3b8" fontSize="10">10M tabular rows/hr, 50K images/hr, 1M text records/hr</text>

                    <text x="600" y="545" textAnchor="start" fill="#fcd34d" fontSize="10">Utility Preservation:</text>
                    <text x="730" y="545" textAnchor="start" fill="#94a3b8" fontSize="10">ML model accuracy within 2-5% of real data</text>

                    <text x="600" y="565" textAnchor="start" fill="#c4b5fd" fontSize="10">Bias Detection:</text>
                    <text x="710" y="565" textAnchor="start" fill="#94a3b8" fontSize="10">Demographic parity diff less than 0.05</text>

                    <text x="600" y="585" textAnchor="start" fill="#67e8f9" fontSize="10">Validation Time:</text>
                    <text x="710" y="585" textAnchor="start" fill="#94a3b8" fontSize="10">Under 10 min for 1M rows</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#3b82f6" /></marker>
                      <marker id="arrowIndigo" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#6366f1" /></marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#10b981" /></marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#f59e0b" /></marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#8b5cf6" /></marker>
                      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#ef4444" /></marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'API and Ingestion Layer',
                      desc: 'REST API for job submission, status polling, and data download. Handles authentication (JWT/OAuth), rate limiting, and request validation. Data upload goes directly to S3 via pre-signed URLs — the API server never touches raw data bytes. Why pre-signed URLs? Because datasets can be 10TB. Proxying that through the API server would require massive bandwidth and memory. The client uploads directly to S3, then notifies the API with the S3 key.',
                    },
                    {
                      title: 'Orchestration Layer (Kafka + Job Scheduler)',
                      desc: 'Kafka topics drive the pipeline: job.submitted → job.profiling → job.training → job.generating → job.validating → job.complete. The Job Scheduler (built on Kubernetes CRDs) translates pipeline events into GPU pod deployments. Each step is idempotent — if a pod crashes, the scheduler retries from the last checkpoint without re-running previous steps.',
                    },
                    {
                      title: 'Processing Layer (Training, Generation, Validation Services)',
                      desc: 'Three distinct service types, each with different compute profiles. Training Service runs on A100/H100 GPUs, consumes real data from S3, and produces model artifacts. Generation Service loads trained models onto T4/L4 GPUs and produces synthetic records. Validation Service runs on CPU nodes and computes quality metrics. This separation lets us scale each independently.',
                    },
                    {
                      title: 'Data Layer (S3, PostgreSQL, Redis)',
                      desc: 'S3 stores all large artifacts: input datasets, trained models, generated data, quality reports. PostgreSQL stores structured metadata: job configurations, user accounts, schema definitions, quality scores. Redis caches job status, frequently-accessed schemas, and generation progress. This polyglot persistence matches each access pattern to the right store.',
                    },
                    {
                      title: 'Monitoring Layer (Prometheus + Grafana)',
                      desc: 'GPU utilization, job queue depth, generation throughput, training loss curves, and privacy budget consumption are all tracked. Alerting rules fire when GPU utilization drops below 60% (wasted spend), when job queue depth exceeds 100 (capacity crunch), or when a privacy audit fails (security incident). Without this layer, you are flying blind at 220+ GPUs.',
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

          {/* ============ GENERATIVE MODELS FOR TABULAR DATA ============ */}
          <section id="generative-models">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Generative Models for Tabular Data
                </h2>
                <p>
                  Tabular data generation is the most common enterprise use case — healthcare records, financial
                  transactions, customer databases. The challenge is preserving complex inter-column correlations,
                  handling mixed data types (continuous, categorical, datetime), and respecting business constraints
                  (e.g., age must be positive, email must be unique). Here we evaluate three generative approaches
                  and derive the best fit for each scenario.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Approach Comparison: GANs vs. VAEs vs. Diffusion Models
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Architecture</th>
                        <th>Strengths</th>
                        <th>Weaknesses</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CTGAN</td>
                        <td>Conditional GAN with mode-specific normalization</td>
                        <td>Handles mixed types well, captures multi-modal distributions, fast generation after training</td>
                        <td>Training instability (mode collapse), sensitive to hyperparameters, struggles with high-cardinality categorical columns</td>
                        <td>Medium-sized datasets (10K-1M rows) with complex distributions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TVAE</td>
                        <td>Variational Autoencoder with tabular-specific encoder</td>
                        <td>Stable training, smooth latent space, good for interpolation and conditional generation</td>
                        <td>Tends to produce blurry (averaged) outputs, may underfit multi-modal distributions</td>
                        <td>Datasets where training stability matters more than perfect fidelity</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TabDDPM</td>
                        <td>Denoising Diffusion Probabilistic Model adapted for tabular data</td>
                        <td>State-of-the-art fidelity, handles mixed types naturally, no mode collapse</td>
                        <td>Slow generation (requires 100-1000 denoising steps), high GPU memory, newer and less battle-tested</td>
                        <td>High-fidelity requirements where generation speed is not critical</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  CTGAN Architecture Deep Dive
                </h3>
                <p>
                  The Conditional Tabular GAN (CTGAN) is the workhorse of tabular synthetic data. Its key innovation
                  is <strong>mode-specific normalization</strong>: instead of naively normalizing all continuous columns
                  to [0,1] (which destroys multi-modal distributions), CTGAN fits a Gaussian Mixture Model to each
                  continuous column and samples from the appropriate mode during training.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (CTGAN Training Loop — Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Simplified CTGAN training loop with DP-SGD integration
class CTGANTrainer:
    def __init__(self, epsilon=None, delta=1e-5):
        self.generator = Generator(latent_dim=128, output_dim=n_columns)
        self.discriminator = Discriminator(input_dim=n_columns)

        # If privacy budget specified, use DP-SGD optimizer
        if epsilon:
            self.d_optimizer = DPSGD(
                self.discriminator.parameters(),
                noise_multiplier=compute_noise(epsilon, delta, n_epochs, batch_size),
                max_grad_norm=1.0
            )
        else:
            self.d_optimizer = Adam(self.discriminator.parameters(), lr=2e-4)

    def train_step(self, real_batch):
        # 1. Mode-specific normalization
        normalized = self.transform.apply(real_batch)

        # 2. Sample conditional vector (which column/mode to condition on)
        cond_vector = sample_conditional_vector(normalized)

        # 3. Generator produces fake rows
        noise = torch.randn(batch_size, 128)
        fake_batch = self.generator(noise, cond_vector)

        # 4. Discriminator classifies real vs. fake
        d_real = self.discriminator(normalized, cond_vector)
        d_fake = self.discriminator(fake_batch.detach(), cond_vector)

        # 5. Update discriminator (with DP-SGD if privacy enabled)
        d_loss = wasserstein_loss(d_real, d_fake) + gradient_penalty(...)
        self.d_optimizer.step(d_loss)

        # 6. Update generator
        g_loss = -self.discriminator(fake_batch, cond_vector).mean()
        self.g_optimizer.step(g_loss)

        return {"d_loss": d_loss.item(), "g_loss": g_loss.item()}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Mode-Specific Normalization Matters</strong>
                    <br />
                    Consider an {"\"age\""} column with a bimodal distribution: one peak at 25 (college students) and
                    another at 55 (retirees). Standard min-max normalization maps both peaks to a flat range.
                    The GAN would generate ages uniformly distributed between 25-55, completely missing the bimodal
                    structure. Mode-specific normalization preserves each mode as a separate Gaussian, letting the
                    GAN learn to sample from both modes with the correct proportions.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Handling Mixed Data Types
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Column Type</th>
                        <th>Preprocessing</th>
                        <th>Generator Output</th>
                        <th>Postprocessing</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Continuous (float)</td>
                        <td>GMM normalization (fit K modes, normalize within each mode)</td>
                        <td>Scalar value + mode selection softmax</td>
                        <td>Inverse GMM transform back to original scale</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Categorical (string)</td>
                        <td>One-hot encoding with frequency-based ordering</td>
                        <td>Gumbel-softmax (differentiable sampling)</td>
                        <td>Argmax to select category, map back to string</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Datetime</td>
                        <td>Convert to Unix timestamp, then treat as continuous</td>
                        <td>Scalar (normalized timestamp)</td>
                        <td>Round to nearest second, convert back to datetime format</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Boolean</td>
                        <td>Binary encoding (0/1)</td>
                        <td>Sigmoid output</td>
                        <td>Threshold at 0.5</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-cardinality categorical</td>
                        <td>Entity embedding (learned dense vector per category)</td>
                        <td>Dense vector in embedding space</td>
                        <td>Nearest-neighbor lookup to find closest real category</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The High-Cardinality Problem</strong>
                    <br />
                    A column like {"\"zip_code\""} with 40,000+ unique values cannot be one-hot encoded (the
                    vector would be 40,000 dimensions). Entity embeddings compress each zip code to a 32-64
                    dimensional vector where similar zip codes (same city, similar demographics) are close together.
                    The generator learns to produce vectors in this embedding space, and postprocessing maps back
                    to the nearest real zip code. This is the same technique used in recommendation systems.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEXT GENERATION WITH LLMs ============ */}
          <section id="text-generation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Text Generation with LLMs
                </h2>
                <p>
                  Synthetic text generation covers free-form text fields (medical notes, customer reviews,
                  support tickets), structured text (addresses, names), and domain-specific language (legal
                  contracts, financial reports). The approach differs fundamentally from tabular generation
                  because text has sequential structure, variable length, and semantic meaning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Architecture: Fine-Tuned LLMs with Constraints
                </h3>
                <p>
                  The platform uses a two-stage approach for text generation:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage 1: Domain-Specific Fine-Tuning',
                      desc: 'Start with a pre-trained LLM (Llama 2/3 or Mistral, 7B-13B parameters). Fine-tune on the domain corpus using LoRA (Low-Rank Adaptation) to minimize GPU memory. For a medical notes dataset, the model learns the vocabulary, sentence structure, and clinical coding patterns specific to that domain. Fine-tuning takes 2-8 hours on 4 A100 GPUs. LoRA reduces trainable parameters from 7B to ~10M, making this feasible.',
                    },
                    {
                      title: 'Stage 2: Constrained Generation with Schema Awareness',
                      desc: 'At generation time, the model receives a structured prompt containing the schema constraints: "Generate a medical note for a 45-year-old male patient with diabetes and hypertension. Include: chief_complaint, history_of_present_illness, assessment, plan." The model generates text that follows the schema structure. Post-processing validates that all required fields are present and within expected length ranges.',
                    },
                    {
                      title: 'Stage 3: Privacy Filtering',
                      desc: 'A NER (Named Entity Recognition) model scans generated text for potential PII leakage — real names, addresses, or phone numbers that the LLM may have memorized from training data. Any detected PII is replaced with synthetic alternatives (fake names, addresses). This is a safety net beyond the DP guarantees in the training process.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Selection by Use Case
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Use Case</th>
                        <th>Model</th>
                        <th>Parameters</th>
                        <th>GPU Requirement</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Short text (names, addresses)</td>
                        <td>Markov Chain + Rules</td>
                        <td>N/A</td>
                        <td>CPU only</td>
                        <td>LLMs are overkill. Statistical sampling from distribution of name frequencies and address patterns is faster and cheaper.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium text (reviews, tickets)</td>
                        <td>Mistral 7B + LoRA</td>
                        <td>7B</td>
                        <td>1 A100 (80GB)</td>
                        <td>Good balance of quality and cost. LoRA fine-tuning completes in 2 hours. Generation at 500 tokens/second.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long text (medical notes, legal docs)</td>
                        <td>Llama 3 13B + LoRA</td>
                        <td>13B</td>
                        <td>2 A100 (80GB)</td>
                        <td>Longer context window needed. Higher parameter count captures complex domain-specific patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code and structured output</td>
                        <td>CodeLlama 7B + LoRA</td>
                        <td>7B</td>
                        <td>1 A100 (80GB)</td>
                        <td>Pre-trained on code understands JSON/XML structure natively. Generates syntactically valid structured output.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why LoRA Instead of Full Fine-Tuning</strong>
                    <br />
                    Full fine-tuning of a 7B parameter model requires 56GB of GPU memory just for the model weights
                    (7B x 4 bytes per float32 parameter), plus optimizer states (another 112GB for Adam). Total: 168GB,
                    requiring 3+ A100 GPUs. LoRA freezes all base weights and adds tiny trainable adapter matrices
                    (rank 8-16). This reduces trainable parameters from 7B to ~10M, fitting on a single GPU. The
                    quality trade-off is minimal: LoRA achieves 95-98% of full fine-tuning performance on most tasks.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ IMAGE & VIDEO SYNTHESIS ============ */}
          <section id="image-video-synthesis">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖼️</span>
                  {"Image & Video Synthesis"}
                </h2>
                <p>
                  Synthetic image and video generation serves use cases from medical imaging (generating rare
                  pathology images for training diagnostic models) to autonomous driving (simulating edge-case
                  traffic scenarios) to e-commerce (product image variations). The generative approach depends
                  heavily on whether we need photorealistic novel images or variations of existing images.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Generative Architecture Comparison
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Architecture</th>
                        <th>Output Quality</th>
                        <th>Speed</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stable Diffusion (fine-tuned)</td>
                        <td>Latent diffusion model with U-Net denoiser</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                        <td>~2s per image (50 steps)</td>
                        <td>Photorealistic image generation with text conditioning</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>StyleGAN3</td>
                        <td>Progressive GAN with style mixing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                        <td>~50ms per image</td>
                        <td>Face generation, texture synthesis (limited to trained domain)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Augmentation Pipeline</td>
                        <td>Geometric + photometric transforms</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Good</td>
                        <td>~1ms per image</td>
                        <td>Expanding existing datasets with variations (flips, crops, color jitter)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NeRF (Neural Radiance Fields)</td>
                        <td>Implicit neural representation of 3D scenes</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent</td>
                        <td>~30s per novel view</td>
                        <td>Generating novel viewpoints of 3D objects from sparse input images</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Diffusion</td>
                        <td>3D U-Net with temporal attention layers</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Good</td>
                        <td>~2 min per 4s clip</td>
                        <td>Synthetic video clips for training action recognition models</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Diffusion Model Pipeline for Image Generation
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Domain-Specific Fine-Tuning (DreamBooth / LoRA)',
                      desc: 'Fine-tune Stable Diffusion on the target domain (e.g., 5000 chest X-ray images). DreamBooth learns a new "concept" token that represents the domain. LoRA adapts the cross-attention layers with minimal parameter overhead. Training: 2-4 hours on 1 A100 GPU. The fine-tuned model generates domain-realistic images from text prompts like "chest X-ray showing pneumonia in left lower lobe."',
                    },
                    {
                      title: 'Conditional Generation with Class Labels',
                      desc: 'For supervised datasets, each generated image needs a corresponding label. The diffusion model is conditioned on the class label during generation. For imbalanced datasets (rare diseases), we oversample minority classes to create balanced synthetic training sets. This addresses the data imbalance problem that plagues medical AI.',
                    },
                    {
                      title: 'Quality Filtering with CLIP Scores',
                      desc: 'Not all generated images are usable. A CLIP model scores each image against its text prompt. Images with CLIP scores below a threshold are discarded. For medical images, domain-expert classifiers additionally verify that the synthetic pathology is anatomically plausible. Rejection rate is typically 10-20%.',
                    },
                    {
                      title: 'Privacy Verification via Image Similarity',
                      desc: 'Every generated image is compared against the training set using perceptual hashing (pHash) and SSIM. If any generated image is too similar to a real training image (SSIM greater than 0.95), it is discarded. This prevents the diffusion model from simply memorizing and reproducing training images, which would violate privacy.',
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
                    <strong>GPU Memory Planning for Image Generation</strong>
                    <br />
                    Stable Diffusion at 512x512 resolution requires ~6GB GPU memory for inference. At 1024x1024,
                    it requires ~18GB. Batch generation of 8 images simultaneously at 512x512 requires ~24GB —
                    fitting on a single A100 (80GB) with room for the VAE decoder and CLIP text encoder. The
                    platform routes generation requests to appropriately-sized GPU nodes based on the requested
                    resolution, using <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> node affinity rules.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRIVACY PRESERVATION ============ */}
          <section id="privacy-preservation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  {"Privacy Preservation & Differential Privacy"}
                </h2>
                <p>
                  Privacy is not a feature — it is the <strong>fundamental value proposition</strong> of a
                  synthetic data platform. If the generated data leaks information about real individuals,
                  the platform is worse than useless — it is a liability. The platform provides mathematically
                  provable privacy guarantees through differential privacy, the gold standard in privacy-preserving
                  computation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Differential Privacy: The Mathematical Foundation
                </h3>
                <p>
                  Differential privacy provides a formal guarantee: the output of the generation process is
                  approximately the same whether or not any single individual{"'"}s data is included in the training
                  set. Formally, a mechanism M satisfies (epsilon, delta)-differential privacy if for all datasets
                  D1 and D2 differing in one record, and for all possible outputs S:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Mathematical Definition</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`P[M(D1) ∈ S] ≤ exp(ε) × P[M(D2) ∈ S] + δ

Where:
  ε (epsilon) = Privacy budget. Lower = more private.
    ε = 0.1  → Very strong privacy (nearly indistinguishable)
    ε = 1.0  → Strong privacy (standard for sensitive data)
    ε = 10.0 → Moderate privacy (acceptable for low-sensitivity data)

  δ (delta) = Probability of catastrophic privacy failure.
    δ = 1e-5 → Acceptable (1 in 100,000 chance of failure)
    δ = 0    → Pure DP (ideal but often impractical)

Intuition: If you remove yourself from the dataset and retrain,
the synthetic data produced would be nearly identical. An attacker
cannot determine if you were in the training data or not.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  DP-SGD: How Privacy Enters the Training Loop
                </h3>
                <p>
                  Differentially Private Stochastic Gradient Descent (DP-SGD) modifies the standard training
                  loop in two critical ways:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Standard SGD</th>
                        <th>DP-SGD Modification</th>
                        <th>Why This Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute gradient per sample</td>
                        <td>Clip each per-sample gradient to max norm C</td>
                        <td>Bounding sensitivity ensures no single training example can disproportionately influence the model. Without clipping, an outlier record could encode itself into the model weights.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average gradients across batch</td>
                        <td>Add calibrated Gaussian noise (sigma proportional to C/batch_size)</td>
                        <td>The noise masks the contribution of any single example. The noise scale is calibrated to achieve the target epsilon given the number of training steps and batch size. More steps = more noise needed to maintain the same epsilon.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (DP-SGD Implementation)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def dp_sgd_step(model, batch, target_epsilon, delta, max_grad_norm=1.0):
    """One training step with differential privacy guarantees."""

    # 1. Compute per-sample gradients (not batch-averaged)
    per_sample_grads = compute_per_sample_gradients(model, batch)

    # 2. Clip each sample's gradient to bound sensitivity
    clipped_grads = []
    for grad in per_sample_grads:
        grad_norm = torch.norm(grad)
        clip_factor = min(1.0, max_grad_norm / (grad_norm + 1e-6))
        clipped_grads.append(grad * clip_factor)

    # 3. Average clipped gradients
    avg_grad = torch.stack(clipped_grads).mean(dim=0)

    # 4. Add calibrated Gaussian noise
    noise_scale = compute_noise_multiplier(
        target_epsilon=target_epsilon,
        delta=delta,
        sample_rate=batch_size / dataset_size,
        num_steps=total_training_steps
    )
    noise = torch.randn_like(avg_grad) * noise_scale * max_grad_norm
    noisy_grad = avg_grad + noise / batch_size

    # 5. Update model parameters
    model.parameters -= learning_rate * noisy_grad

    # 6. Track privacy budget consumed
    privacy_accountant.accumulate(noise_scale, batch_size / dataset_size)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Privacy Budget Management
                </h3>
                <p>
                  The platform maintains a <strong>privacy accountant</strong> that tracks the cumulative privacy
                  budget consumed across all training steps. This is critical because privacy degrades with
                  composition: each training step consumes a fraction of the total budget.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Epsilon Range</th>
                        <th>Privacy Level</th>
                        <th>Typical Use Case</th>
                        <th>Expected Utility Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.1 - 1.0</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Very Strong</td>
                        <td>Healthcare (HIPAA), financial PII</td>
                        <td>10-30% reduction in ML model accuracy vs. real data. Significant noise visible in distributions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1.0 - 5.0</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>Strong</td>
                        <td>General enterprise data, GDPR compliance</td>
                        <td>2-10% reduction in ML accuracy. Distributions closely match. Recommended default.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5.0 - 10.0</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Moderate</td>
                        <td>Low-sensitivity analytics, internal testing</td>
                        <td>Under 2% accuracy reduction. Near-identical distributions. Faster training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>No DP (infinity)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>None</td>
                        <td>Publicly available data, augmentation only</td>
                        <td>Maximum fidelity. No privacy guarantee. Suitable only for non-sensitive data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Privacy-Utility Trade-off is Real</strong>
                    <br />
                    There is no free lunch. Stronger privacy (lower epsilon) means more noise in the training
                    process, which means lower-fidelity synthetic data. A healthcare client requesting epsilon = 0.1
                    must understand that their synthetic data will have noticeably different distributions from the
                    real data. The platform{"'"}s quality report explicitly shows the utility impact at the requested
                    privacy level, alongside a comparison of what the quality would be at epsilon = 1.0 and epsilon = 10.0,
                    so users can make an informed decision.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Beyond DP: Multi-Layered Privacy Defense
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔐',
                      title: 'Membership Inference Testing',
                      desc: 'An adversarial classifier attempts to determine if a specific record was in the training data by examining the synthetic output. If the classifier achieves AUC greater than 0.55 (barely better than random), the privacy guarantee holds. If higher, the model may be memorizing.',
                    },
                    {
                      icon: '📏',
                      title: 'Nearest-Neighbor Distance',
                      desc: 'For each synthetic record, compute the distance to its nearest real record. If any synthetic record is too close (within a configurable threshold), it is flagged as a potential privacy risk. The distribution of nearest-neighbor distances should be similar to the distribution between real records.',
                    },
                    {
                      icon: '🧬',
                      title: 'Attribute Inference Testing',
                      desc: 'Given a synthetic record with one attribute hidden, an attacker tries to predict the hidden attribute using other attributes. If prediction accuracy on synthetic data significantly exceeds the baseline (predicting from marginals alone), sensitive correlations may be leaking.',
                    },
                    {
                      icon: '🔍',
                      title: 'Singling-Out Attack Detection',
                      desc: 'Tests whether an attacker can craft a query that uniquely identifies a real individual through the synthetic data. For example, "male, age 87, zip 94301" might match exactly one person. The platform detects and flags records that could enable singling out.',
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

          {/* ============ QUALITY METRICS & VALIDATION ============ */}
          <section id="quality-metrics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  {"Quality Metrics & Validation"}
                </h2>
                <p>
                  Quality validation is what separates a production-grade synthetic data platform from a research
                  prototype. The platform computes three categories of metrics: <strong>statistical fidelity</strong>
                  {' '}(does the synthetic data look like the real data?), <strong>utility preservation</strong>
                  {' '}(can ML models trained on synthetic data perform as well as on real data?), and{' '}
                  <strong>privacy leakage</strong> (does the synthetic data reveal information about real individuals?).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Statistical Fidelity Metrics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Measures</th>
                        <th>Good Threshold</th>
                        <th>How It Is Computed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KS Test (per column)</td>
                        <td>Whether the synthetic column distribution matches the real distribution</td>
                        <td style={{ color: '#10b981' }}>p-value greater than 0.05</td>
                        <td>Kolmogorov-Smirnov two-sample test on each continuous column. A p-value above 0.05 means we cannot reject the null hypothesis that the distributions are the same.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Correlation Matrix MAE</td>
                        <td>Whether inter-column correlations are preserved</td>
                        <td style={{ color: '#10b981' }}>MAE less than 0.02</td>
                        <td>Compute Pearson correlation matrix for real and synthetic data. Mean Absolute Error between the two matrices. A low MAE means relationships between columns are preserved.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Jensen-Shannon Divergence</td>
                        <td>Similarity between probability distributions (categorical columns)</td>
                        <td style={{ color: '#10b981' }}>JSD less than 0.01</td>
                        <td>Compute category frequency distributions for real and synthetic. JSD measures divergence. Zero means identical distributions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mutual Information Score</td>
                        <td>Whether complex non-linear dependencies are preserved</td>
                        <td style={{ color: '#10b981' }}>Within 10% of real MI</td>
                        <td>Compute pairwise mutual information for all column pairs. Compare real vs. synthetic. Captures non-linear relationships that correlation misses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality Preservation</td>
                        <td>Whether the number of unique values per column is preserved</td>
                        <td style={{ color: '#10b981' }}>Within 5% of real cardinality</td>
                        <td>Count distinct values per column. If real "city" has 500 unique values and synthetic has 480-520, the test passes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Utility Preservation: The Train-on-Synthetic-Test-on-Real (TSTR) Framework
                </h3>
                <p>
                  The ultimate test of synthetic data quality: train an ML model on synthetic data and evaluate
                  it on real test data. If the model performs comparably to one trained on real data, the
                  synthetic data has preserved the utility of the original dataset.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (TSTR Evaluation Pipeline)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def evaluate_utility(real_data, synthetic_data, target_column):
    """Train-on-Synthetic, Test-on-Real (TSTR) evaluation."""

    # Split real data into train/test
    real_train, real_test = train_test_split(real_data, test_size=0.2)

    # Baseline: Train on real, test on real (TRTR)
    model_real = XGBClassifier().fit(real_train.drop(target_column), real_train[target_column])
    trtr_score = f1_score(real_test[target_column], model_real.predict(real_test.drop(target_column)))

    # Test: Train on synthetic, test on real (TSTR)
    model_synth = XGBClassifier().fit(synthetic_data.drop(target_column), synthetic_data[target_column])
    tstr_score = f1_score(real_test[target_column], model_synth.predict(real_test.drop(target_column)))

    # Utility score: TSTR / TRTR (1.0 = perfect utility preservation)
    utility_ratio = tstr_score / trtr_score

    return {
        "trtr_f1": trtr_score,       # e.g., 0.85
        "tstr_f1": tstr_score,       # e.g., 0.82
        "utility_ratio": utility_ratio,  # e.g., 0.965 (96.5% utility preserved)
        "verdict": "PASS" if utility_ratio > 0.90 else "WARN" if utility_ratio > 0.80 else "FAIL"
    }`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Bias Detection and Fairness Metrics
                </h3>
                <p>
                  Generative models can amplify biases present in the training data. A dataset where 90% of
                  {"\"engineer\""} records are male may produce synthetic data where 95% are male — the model
                  over-learns the pattern. The bias detector compares protected attribute distributions and
                  downstream fairness metrics between real and synthetic data.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Fairness Metric</th>
                        <th>What It Measures</th>
                        <th>Acceptable Drift</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demographic Parity Difference</td>
                        <td>Difference in positive outcome rate across protected groups</td>
                        <td>Absolute change less than 0.05 vs. real data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Equalized Odds Difference</td>
                        <td>Difference in TPR and FPR across groups for a downstream classifier</td>
                        <td>Absolute change less than 0.05 vs. real data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Protected Attribute Distribution Shift</td>
                        <td>Whether the distribution of gender, race, age groups has shifted</td>
                        <td>JSD less than 0.005 for each protected attribute</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intersectional Analysis</td>
                        <td>Bias at the intersection of multiple attributes (e.g., Black + female)</td>
                        <td>No subgroup with representation change greater than 20%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Quality Report</strong>
                    <br />
                    Every generation job produces a comprehensive quality report containing all the metrics
                    above, presented as a scored dashboard. The overall quality score is a weighted average:
                    40% statistical fidelity, 30% utility preservation, 20% privacy compliance, 10% bias
                    assessment. A score below 70% triggers a warning; below 50% blocks the data release
                    and recommends re-generation with adjusted parameters (more training epochs, different
                    model architecture, or relaxed privacy budget).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA PIPELINE INTEGRATION ============ */}
          <section id="data-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Pipeline Integration
                </h2>
                <p>
                  A synthetic data platform is only useful if it integrates seamlessly into existing data
                  workflows. Data engineers should not need to learn a new paradigm — the platform must
                  accept data in familiar formats, process it transparently, and output in the same format.
                  This section covers the end-to-end data pipeline from ingestion to output.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Format Conversion Layer
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Input Format</th>
                        <th>Internal Representation</th>
                        <th>Conversion Strategy</th>
                        <th>Output Format</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CSV</td>
                        <td>Apache Arrow (columnar)</td>
                        <td>Schema inference via type detection (integer, float, string, datetime). Handle edge cases: mixed-type columns default to string.</td>
                        <td>CSV (matching original delimiter, encoding, header format)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parquet</td>
                        <td>Apache Arrow (zero-copy)</td>
                        <td>Schema is embedded in Parquet metadata. Direct conversion to Arrow with no type inference needed.</td>
                        <td>Parquet (matching compression codec, row group size)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JSON / JSONL</td>
                        <td>Flattened Arrow table</td>
                        <td>Nested JSON is flattened (address.city becomes address_city). Arrays are exploded into separate rows or encoded as JSON strings.</td>
                        <td>JSON/JSONL (re-nested to match original structure)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SQL Database Dump</td>
                        <td>Multi-table Arrow dataset</td>
                        <td>Parse DDL for schema. Foreign key relationships preserved via referential integrity constraints during generation.</td>
                        <td>SQL INSERT statements or direct database load</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Images (directory of files)</td>
                        <td>Tensor dataset (PyTorch DataLoader)</td>
                        <td>Resize to uniform dimensions, normalize pixel values. Metadata (labels, filenames) stored in companion CSV.</td>
                        <td>Directory of images + metadata CSV</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Schema Matching for Multi-Table Datasets
                </h3>
                <p>
                  Real-world databases have multiple related tables with foreign key constraints. Generating
                  tables independently would break referential integrity (an order referencing a non-existent
                  customer). The platform uses a <strong>dependency-ordered generation strategy</strong>:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Parse Foreign Key Graph',
                      desc: 'Analyze the database schema to build a dependency graph. Customers → Orders → Order_Items forms a directed acyclic graph (DAG). Tables with no foreign key dependencies are "root" tables.',
                    },
                    {
                      title: 'Generate Root Tables First',
                      desc: 'Generate the Customers table first (no dependencies). Each synthetic customer gets a unique synthetic_customer_id. The ID mapping (real → synthetic) is stored securely and never exposed.',
                    },
                    {
                      title: 'Generate Dependent Tables with FK Constraints',
                      desc: 'Generate the Orders table conditioned on the synthetic customer IDs. The model learns the joint distribution of (customer_attributes, order_attributes) and generates orders whose foreign keys reference valid synthetic customers. Cardinality ratios are preserved: if a real customer had 5 orders on average, synthetic customers also average 5 orders.',
                    },
                    {
                      title: 'Validate Referential Integrity',
                      desc: 'Post-generation check: every foreign key in child tables must reference a valid primary key in parent tables. Any orphaned references are resolved by either deleting the orphan row or reassigning to a valid parent. Integrity violation rate should be under 0.01%.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  End-to-End Job Pipeline with Timing
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'T+0s: User Submits Generation Job',
                      desc: 'API receives job configuration (dataset S3 path, row count, epsilon, model type). Job ID is generated, status set to "queued" in Redis. Kafka event published to job.submitted topic.',
                    },
                    {
                      title: 'T+5s: Data Profiling Begins',
                      desc: 'Spark cluster reads the dataset from S3. Computes per-column statistics (type, distribution, cardinality, null rate, correlations). For a 1M-row dataset, profiling takes 30-60 seconds. Schema is stored in the Schema Registry (PostgreSQL).',
                    },
                    {
                      title: 'T+1-5min: Model Training Starts',
                      desc: 'Kubernetes schedules a training pod on a GPU node. The pod pulls the profiled data from S3, initializes the generator model (CTGAN/TVAE/TabDDPM based on config), and begins training with DP-SGD if epsilon is specified. Training time: 10 minutes to 4 hours depending on dataset size and model complexity.',
                    },
                    {
                      title: 'T+15min-4hr: Training Complete, Model Saved',
                      desc: 'Trained model checkpoint saved to S3. Model metadata (architecture, hyperparameters, training loss curve, privacy budget consumed) recorded in the Model Registry. Kafka event published to job.trained.',
                    },
                    {
                      title: 'T+15min-4hr+30s: Generation Begins',
                      desc: 'An inference pod loads the trained model onto a T4 GPU. Generates the requested number of synthetic rows in batches of 10,000. For 1M rows, generation takes 2-5 minutes. Output written to S3 in chunks.',
                    },
                    {
                      title: 'T+completion+5min: Validation Runs',
                      desc: 'Validation service computes all quality metrics: statistical fidelity (KS tests, correlation MAE), utility (TSTR), privacy (membership inference, nearest-neighbor), and bias (demographic parity). For 1M rows, validation takes 5-10 minutes on CPU.',
                    },
                    {
                      title: 'T+completion+10min: Quality Report and Release',
                      desc: 'If all quality checks pass, the synthetic dataset is marked as "available." Quality report (PDF + JSON) stored in S3 alongside the data. User notified via webhook/email. If checks fail, status set to "quality_failed" with detailed diagnostics.',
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
                    <strong>Why Apache Arrow as Internal Representation</strong>
                    <br />
                    Arrow is a columnar, in-memory format that is zero-copy interoperable between{' '}
                    <TechTooltip techId="spark">Spark</TechTooltip>,{' '}
                    <TechTooltip techId="pytorch">PyTorch</TechTooltip>, and Pandas. When the profiling
                    service (Spark) produces statistics and the training service (PyTorch) consumes the data,
                    no serialization/deserialization is needed if both use Arrow. For a 10GB dataset, this
                    eliminates ~30 seconds of conversion overhead per pipeline stage.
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
                  <span className="content-section__title-icon">🔌</span>
                  API Design
                </h2>
                <p>
                  The API is the primary interface for the platform. It supports both batch generation
                  (submit a job, poll for completion) and streaming generation (real-time synthesis via
                  a pre-trained model). All endpoints require JWT authentication and are rate-limited.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Endpoints
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                        <th>Design Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/datasets</code></td>
                        <td>Register a dataset for generation</td>
                        <td>Returns a pre-signed S3 URL for direct upload. Client uploads data to S3, then confirms. The API server never handles raw data bytes.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/jobs</code></td>
                        <td>Submit a generation job</td>
                        <td>Accepts dataset_id, model_type, row_count, epsilon, and constraints. Returns job_id immediately. Actual processing is asynchronous via Kafka.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/jobs/:id</code></td>
                        <td>Get job status and progress</td>
                        <td>Reads from Redis cache (sub-millisecond). Returns status (queued/profiling/training/generating/validating/complete/failed), progress percentage, and ETA.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/jobs/:id/quality</code></td>
                        <td>Get quality report</td>
                        <td>Returns the full quality assessment: fidelity scores, utility ratio, privacy metrics, bias analysis. Available once validation completes.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/jobs/:id/download</code></td>
                        <td>Download synthetic data</td>
                        <td>Returns a pre-signed S3 download URL. Data is only downloadable if the quality check passed. URL expires after 1 hour for security.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/generate/stream</code></td>
                        <td>Real-time streaming generation</td>
                        <td>Uses a pre-trained model for instant generation. Returns synthetic records as a streaming JSON response. Requires model_id of a previously trained model.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/models</code></td>
                        <td>List trained models</td>
                        <td>Returns model registry entries with metadata: model type, training dataset, epsilon used, quality scores, creation date.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Job Submission Request Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "dataset_id": "ds_healthcare_2024",
  "model_type": "ctgan",
  "num_rows": 1000000,
  "privacy": {
    "epsilon": 3.0,
    "delta": 1e-5,
    "mechanism": "dp_sgd"
  },
  "constraints": {
    "age": { "min": 0, "max": 120 },
    "email": { "unique": true, "format": "email" },
    "diagnosis_code": { "valid_values": "ICD10" }
  },
  "training_config": {
    "epochs": 300,
    "batch_size": 500,
    "gpu_type": "A100",
    "num_gpus": 2
  },
  "output_format": "parquet",
  "webhook_url": "https://myapp.com/webhooks/synth-complete"
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Quality Report Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "job_id": "job_abc123",
  "overall_score": 87.5,
  "verdict": "PASS",
  "statistical_fidelity": {
    "score": 92.0,
    "ks_test_pass_rate": 0.95,
    "correlation_mae": 0.018,
    "jsd_mean": 0.006,
    "column_details": [
      { "column": "age", "ks_p_value": 0.42, "status": "pass" },
      { "column": "income", "ks_p_value": 0.08, "status": "pass" },
      { "column": "zip_code", "jsd": 0.003, "status": "pass" }
    ]
  },
  "utility_preservation": {
    "score": 85.0,
    "trtr_f1": 0.847,
    "tstr_f1": 0.819,
    "utility_ratio": 0.967,
    "model_used": "XGBClassifier"
  },
  "privacy_compliance": {
    "score": 95.0,
    "epsilon_achieved": 2.87,
    "delta": 1e-5,
    "membership_inference_auc": 0.52,
    "nearest_neighbor_distance_ratio": 1.12,
    "singling_out_risk": "low"
  },
  "bias_assessment": {
    "score": 78.0,
    "demographic_parity_drift": 0.03,
    "flagged_attributes": ["income_by_gender"],
    "recommendation": "Minor bias amplification detected in income distribution across gender. Consider adding fairness constraints."
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Async Jobs with Webhooks (Not Synchronous API)</strong>
                    <br />
                    Generation jobs take minutes to hours. A synchronous API would require keeping an HTTP
                    connection open for that entire duration — fragile and impractical. Instead, the client
                    submits a job (returns instantly with job_id), then either polls{' '}
                    <code>GET /api/v1/jobs/:id</code> or receives a webhook when the job completes. The
                    webhook includes the job status, quality score, and download URL, enabling fully
                    automated pipelines with no polling overhead.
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
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. We do not apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🎮',
                      title: 'GPU Cluster Auto-Scaling',
                      desc: <>The <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster uses the NVIDIA GPU Operator and Cluster Autoscaler. When the job queue exceeds capacity, new GPU nodes are provisioned from the cloud provider (2-5 minute spin-up). Reserved instances handle baseline load (200 GPUs); spot/preemptible instances handle burst (up to 400 GPUs at 70% cost reduction). Long-running training jobs use reserved instances; short generation jobs tolerate spot preemption with checkpointing.</>,
                    },
                    {
                      icon: '📊',
                      title: 'Distributed Training with Data Parallelism',
                      desc: <>Large datasets (more than 1M rows) benefit from distributed training across multiple GPUs. <TechTooltip techId="pytorch">PyTorch</TechTooltip> DistributedDataParallel (DDP) splits the batch across GPUs, each computes gradients locally, then gradients are synchronized via AllReduce. For DP-SGD, the noise is added after the AllReduce step, preserving privacy guarantees while utilizing N GPUs for N-fold speedup. An 8-GPU training job finishes 6-7x faster than a single GPU (not 8x due to communication overhead).</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Model Serving with GPU Sharing',
                      desc: <>Streaming generation loads a trained model into GPU memory and serves inference requests. A single T4 GPU (16GB) can host 2-3 small tabular models simultaneously using NVIDIA MPS (Multi-Process Service). This reduces the GPU cost per streaming endpoint by 60-70%. The platform routes requests to the GPU that already has the requested model loaded, minimizing cold-start latency.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Event-Driven Pipeline with Kafka',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> partitions enable parallel processing of the generation pipeline. Each pipeline stage (profiling, training, generation, validation) has its own consumer group with auto-scaling consumers. If validation becomes a bottleneck, we add more validation pods without affecting other stages. Kafka{"'"}s at-least-once delivery ensures no job is lost even if a consumer crashes.</>,
                    },
                    {
                      icon: '💾',
                      title: 'Tiered Storage with S3 Lifecycle',
                      desc: <><TechTooltip techId="s3">S3</TechTooltip> lifecycle policies automatically tier data by age. Generated datasets accessed within 7 days stay in S3 Standard. After 7 days, they move to S3 Infrequent Access (40% cheaper). After 90 days, to S3 Glacier (80% cheaper). Input datasets are encrypted with customer-managed KMS keys. At 5TB/day of generated data, tiered storage saves approximately $50K/month vs. keeping everything in Standard tier.</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Caching with Redis for Hot Metadata',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> caches three types of hot data: job status (polled every 2-5 seconds by clients), schema metadata (read on every generation request), and model configurations (loaded when inference pods start). Total cache footprint is under 1GB. TTL-based eviction ensures stale data expires. Cache hit rate exceeds 95% for job status checks, reducing PostgreSQL load by 20x.</>,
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

          {/* ============ BOTTLENECKS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  {"Bottlenecks & Mitigations"}
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: {"\"What would fail first if traffic doubled?\""}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion</td>
                        <td>Large models (diffusion 1B+ params) or large batch sizes exceed GPU VRAM</td>
                        <td>Gradient checkpointing (trade compute for memory), mixed-precision training (FP16 halves memory), model sharding across GPUs for models larger than single GPU VRAM.</td>
                        <td>CUDA OOM errors, training job crashes, wasted GPU-hours on failed runs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Instability (Mode Collapse)</td>
                        <td>GAN discriminator dominates, generator produces limited diversity</td>
                        <td>Wasserstein loss with gradient penalty (WGAN-GP), spectral normalization, automatic early stopping when diversity metrics drop. Fallback to VAE or diffusion model if GAN fails repeatedly.</td>
                        <td>Generated data covers only a subset of the real distribution. Quality check catches this (KS test fails).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Budget Exhaustion</td>
                        <td>DP-SGD consumes more epsilon than expected (too many training steps)</td>
                        <td>Privacy accountant runs alongside training. If budget reaches 80% of target epsilon, training stops early. The platform offers "privacy budget preview" before training starts, estimating final epsilon based on config.</td>
                        <td>Generated data exceeds the promised privacy guarantee. In regulated industries, this is a compliance violation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spark Job Slowness on Skewed Data</td>
                        <td>Data profiling with Spark hangs on columns with extreme cardinality (100M+ unique values)</td>
                        <td>Approximate distinct count (HyperLogLog instead of exact COUNT DISTINCT), sampling-based profiling for datasets over 10M rows, configurable profiling depth.</td>
                        <td>Profiling step takes hours instead of minutes, delaying the entire pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Validation service cannot keep up during burst of completed generation jobs</td>
                        <td>Auto-scale validation pods based on Kafka consumer lag metric. Priority queuing: high-priority jobs (paying customers) validated first.</td>
                        <td>Quality reports delayed by hours. Users cannot download data until validation completes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency for Streaming</td>
                        <td>First streaming request to a model requires loading weights from S3 to GPU (30-60 seconds)</td>
                        <td>Model pre-warming: keep the N most popular models loaded on inference GPUs. LRU eviction for less-used models. Predictive loading based on recent API access patterns.</td>
                        <td>First request times out. User perceives the streaming API as unreliable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the privacy-utility trade-off and mode collapse mitigation demonstrates
                    deep ML systems experience. Say: {"\"The biggest operational risk is privacy budget exhaustion during training. Here's how I'd mitigate it...\""} This instantly signals senior-level thinking that combines
                    ML knowledge with systems engineering.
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
                  {"Trade-offs & Key Decisions"}
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the {"\"right\""} choice — it is being able to <strong>articulate what you are giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>{"Why It's Worth It"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DP-SGD over post-hoc noise injection</td>
                        <td>Mathematically provable privacy guarantees with composability (can precisely track total budget)</td>
                        <td>10-30% reduction in generation quality, 2-3x slower training (per-sample gradients are expensive)</td>
                        <td>Post-hoc noise has no formal guarantee — an attacker could potentially reverse the noise. DP-SGD{"'"}s guarantee holds against any adversary, which is essential for healthcare and financial data. The quality loss is measurable and disclosed to users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-model architecture (GAN + VAE + Diffusion) over single model</td>
                        <td>Best model for each data type and use case, flexibility to adopt new model architectures</td>
                        <td>Higher engineering complexity, more models to maintain, users must choose or platform must auto-select</td>
                        <td>No single model dominates all scenarios. GANs excel at speed, diffusion models at quality, VAEs at stability. The platform auto-selects based on data profile: small datasets get VAE (stable with less data), large datasets get CTGAN (better with more data), high-fidelity requirements get TabDDPM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kubernetes over custom GPU scheduler</td>
                        <td>Rich ecosystem (monitoring, networking, service mesh), community-maintained GPU plugins, cloud portability</td>
                        <td>K8s overhead (etcd, control plane), learning curve, pod scheduling latency (5-15 seconds)</td>
                        <td>Building a custom GPU scheduler is a 6-month engineering effort with ongoing maintenance. Kubernetes with the NVIDIA device plugin provides 90% of the needed functionality out of the box. The 15-second scheduling latency is negligible for jobs that run for hours.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate validation service over inline validation</td>
                        <td>Independent scaling, validation cannot block generation, validation code can be updated without redeploying generation service</td>
                        <td>Extra pipeline step, 5-10 minutes of additional latency before data is available</td>
                        <td>Validation is CPU-bound while generation is GPU-bound. Coupling them would waste GPUs on CPU work. The 10-minute delay is acceptable: users submit batch jobs expecting hours, not seconds. The separation also enables re-validation without re-generation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-signed S3 URLs over API-proxied data transfer</td>
                        <td>Zero data transfer through API servers, unlimited upload/download bandwidth, direct client-to-S3 speed</td>
                        <td>More complex client integration (two-step upload: get URL, then upload), client handles S3 errors</td>
                        <td>At 10TB max dataset size, proxying through API servers would require massive bandwidth. A pre-signed URL lets the client upload at full network speed directly to S3. The two-step flow adds 50ms — invisible to users uploading multi-GB datasets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Apache Arrow over CSV as internal format</td>
                        <td>Zero-copy interop between Spark and PyTorch, columnar layout optimal for statistical operations, 5-10x faster I/O</td>
                        <td>Additional dependency, less human-readable for debugging, conversion overhead for non-Arrow sources</td>
                        <td>The platform processes data through multiple stages (profiling, training, generation, validation). Each stage conversion (CSV parse, type inference) takes 30+ seconds for large datasets. Arrow eliminates this overhead. The debugging concern is addressed by providing CSV export for debugging tools.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Central Trade-off: Privacy vs. Utility</strong>
                    <br />
                    Every decision in this system ultimately connects to the fundamental tension between
                    privacy and utility. Stronger privacy (lower epsilon) means more noise, which means
                    lower-fidelity data, which means ML models trained on it perform worse. The platform
                    does not resolve this tension — it makes it <strong>transparent and configurable</strong>.
                    Users see exactly how much utility they lose at each privacy level, and they choose based
                    on their regulatory requirements and use case. This transparency is itself an architectural
                    decision: hiding the trade-off would be technically dishonest and could lead to compliance
                    failures when users assume stronger privacy than they actually have.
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
                  {"References & Further Reading"}
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>{"\"Modeling Tabular Data using Conditional GAN\""} by Lei Xu et al. (NeurIPS 2019) — The CTGAN paper that established the standard for tabular synthetic data</li>
                  <li><span>2.</span>{"\"Deep Learning with Differential Privacy\""} by Abadi et al. (CCS 2016) — The foundational DP-SGD paper</li>
                  <li><span>3.</span>{"\"The Algorithmic Foundations of Differential Privacy\""} by Dwork and Roth — The definitive textbook on differential privacy theory</li>
                  <li><span>4.</span>{"\"TabDDPM: Modelling Tabular Data with Diffusion Models\""} by Kotelnikov et al. (ICML 2023) — State-of-the-art diffusion models for tabular data</li>
                  <li><span>5.</span>{"\"Denoising Diffusion Probabilistic Models\""} by Ho et al. (NeurIPS 2020) — The DDPM paper that started the diffusion model revolution</li>
                  <li><span>6.</span>{"\"LoRA: Low-Rank Adaptation of Large Language Models\""} by Hu et al. (ICLR 2022) — Parameter-efficient fine-tuning for LLMs</li>
                  <li><span>7.</span>{"\"Synthetic Data Generation: Quality, Privacy, Bias\""} by Jordon et al. — Comprehensive survey of synthetic data quality metrics</li>
                  <li><span>8.</span>{"\"Membership Inference Attacks Against Machine Learning Models\""} by Shokri et al. — The attack that motivates privacy auditing in synthetic data</li>
                  <li><span>9.</span>{"\"Gretel Synthetics: Open-Source Synthetic Data\""} — Gretel.ai{"'"}s open-source library for synthetic data generation</li>
                  <li><span>10.</span>{"\"NVIDIA NeMo: Framework for Building, Training, and Fine-Tuning GPU-Accelerated AI Models\""} — Production ML infrastructure reference</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 's3', name: 'S3', icon: '🪣' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'spark', name: 'Spark', icon: '✨' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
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

export default SyntheticDataGeneration;
