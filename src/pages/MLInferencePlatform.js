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
  { id: 'model-registry', label: 'Model Registry & Versioning' },
  { id: 'model-serving', label: 'Model Serving Infrastructure' },
  { id: 'feature-store', label: 'Feature Store Integration' },
  { id: 'autoscaling', label: 'Autoscaling & GPU Management' },
  { id: 'ab-testing', label: 'A/B Testing & Canary Deployments' },
  { id: 'monitoring', label: 'Monitoring & Observability' },
  { id: 'batch-vs-realtime', label: 'Batch vs Real-Time Inference' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MLInferencePlatform() {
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
            <h1 className="problem-detail__title">Design a Real-Time ML Inference Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Uber, Netflix</span>
              <span className="problem-detail__meta-item">🏗️ ML Infrastructure</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">ML Infrastructure</span>
              <span className="tag tag--database">GPU Computing</span>
              <span className="tag tag--caching">Model Serving</span>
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
                    <span className="summary-box__item-value">Design a platform that serves ML model predictions in real-time at massive scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500+ models, 1M+ predictions/sec, p99 latency &lt;50ms</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU orchestration, model versioning, feature consistency, autoscaling, drift detection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">gRPC, Triton/TorchServe, Feature Store, Kafka, Redis, GPU Clusters, Kubernetes</span>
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
                  A real-time ML inference platform is the backbone of modern AI-powered products. Every time you see a
                  personalized recommendation on Netflix, a fraud alert on your bank transaction, or an auto-complete
                  suggestion in Google Search, an ML model made a prediction in real-time — often within single-digit
                  milliseconds.
                </p>
                <p>
                  The scale of these systems is staggering. <strong>Google serves over 10 billion predictions per day</strong> across
                  Search, Ads, YouTube, and Gmail. <strong>Meta runs over 200 trillion ML inferences per day</strong> for feed ranking,
                  ad targeting, and content moderation. <strong>Uber's Michelangelo platform</strong> serves millions of ride-time
                  predictions per minute across geographies. These are not batch jobs running overnight — they are
                  real-time predictions embedded in every user interaction.
                </p>
                <p>
                  Designing such a platform is one of the most challenging system design problems because it sits at the
                  intersection of <strong>distributed systems</strong>, <strong>GPU infrastructure</strong>,{' '}
                  <strong>ML operations (MLOps)</strong>, and <strong>low-latency systems engineering</strong>. You must
                  reason about model versioning, hardware heterogeneity, feature consistency, autoscaling under non-linear
                  load patterns, and operational observability that goes far beyond traditional monitoring.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This question tests whether you can design beyond traditional web systems. Interviewers want to
                    see that you understand GPU constraints, model lifecycle management, and the unique challenges
                    of ML in production — not just "put it behind a load balancer." Start by clarifying: How many
                    models? What types (vision, NLP, tabular)? What latency SLA? These shape everything.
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
                  mental model a senior ML infrastructure engineer follows, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the ML Serving Problem into Core Operations
                </h3>
                <p>
                  Before thinking about GPUs, containers, or any technology, ask: <strong>what does an ML inference
                  platform actually do?</strong> Strip away the complexity and reduce it to fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Model lifecycle:</strong> Store, version, validate, and deploy trained models from data science teams.</li>
                  <li><strong>Prediction path:</strong> Accept a request, assemble features, run inference on the model, return the prediction.</li>
                  <li><strong>Operational control:</strong> Route traffic between model versions, scale compute, monitor model health.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: <strong>the prediction path is latency-sensitive (real-time),
                  but the model lifecycle is throughput-sensitive (batch)</strong>. These two paths have fundamentally different
                  performance requirements, which means they need different infrastructure. A system that conflates deployment
                  with serving will fail at scale.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you separate the "model management plane" from the "model serving
                    data plane," they immediately know you have worked with production ML systems. This separation
                    is the single most important architectural decision in the entire design.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of an ML inference platform are equally difficult. We rank sub-problems by complexity
                  to know where to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Autoscaling</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>GPUs cost $2-30/hour each. Over-provisioning wastes millions; under-provisioning causes latency spikes. GPU scaling is non-linear: a model consumes a fixed amount of GPU memory regardless of load. You cannot "half-load" a model onto a GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Consistency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Training-serving skew silently degrades model accuracy. If the training pipeline computes "average session duration over 7 days" differently than the serving pipeline, the model's predictions become unreliable. There is no error — just worse predictions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safe Model Deployment</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A bad model version can cost millions in revenue within minutes. You need canary rollouts, automated rollback, and shadow testing — all while maintaining p99 &lt;50ms latency during transitions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Latency Serving</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>p99 &lt;50ms requires optimized model formats (ONNX, TensorRT), dynamic batching, GPU memory pre-allocation, and connection pooling. Well-understood but requires careful engineering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Registry</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Essentially artifact storage with metadata. S3 + a metadata database. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU autoscaling and feature consistency are the hardest problems. This is
                  where 60% of the design effort and interview discussion should focus. Model registries and basic serving
                  are well-solved problems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don't pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>1M+ predictions/sec</strong> — A single GPU (A100) handles ~5K inferences/sec for a
                    typical recommendation model. We need 200+ GPUs just for throughput, before accounting for
                    redundancy and different model types. This rules out any single-machine deployment.
                  </li>
                  <li>
                    <strong>p99 &lt;50ms end-to-end</strong> — This budget includes: network hop (2ms), feature
                    retrieval (5-10ms), model inference (10-30ms), response serialization (1-2ms). Every millisecond
                    is precious. This rules out REST+JSON (overhead ~5ms per request) in favor of <TechTooltip techId="grpc">gRPC</TechTooltip>+protobuf (~0.5ms).
                  </li>
                  <li>
                    <strong>500+ models in production</strong> — Each model may be 100MB-10GB. A single A100 has 80GB
                    memory. You cannot load all models onto every GPU. This requires intelligent model placement and
                    routing.
                  </li>
                  <li>
                    <strong>99.99% availability</strong> — At most 52 minutes of downtime per year. Model deployments,
                    GPU failures, and traffic spikes cannot cause outages. Every component needs redundancy.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use gRPC instead of
                    REST not because gRPC is "cooler," but because at 1M requests/sec, the 5ms overhead of JSON
                    serialization per request translates to 5,000 seconds of cumulative CPU time per second across
                    the fleet. The constraint forced the choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Serving Monolith</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>All models in one process sharing GPU memory. One OOM from a large model kills all predictions. Cannot scale recommendation models independently from fraud detection models. Deployment of one model risks all others.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless (Lambda-style)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Works for CPU-based models with low QPS. Fails for GPU models: cold start loading a 2GB model takes 30+ seconds. GPU Lambdas don't exist at most cloud providers. Cannot maintain warm GPU memory pools.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Containerized Microservices on K8s</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each model runs in its own container with dedicated GPU allocation. Kubernetes handles scheduling, health checks, and rolling deployments. NVIDIA GPU Operator manages device plugins. Models scale independently — recommender models at 100 replicas, fraud models at 10.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> Containerized <TechTooltip techId="microservices">microservices</TechTooltip> on Kubernetes is chosen because GPU workloads
                  need persistent memory allocation (models stay loaded), independent scaling per model, and isolation
                  (one model's failure cannot crash another). Kubernetes with the NVIDIA device plugin provides native
                  GPU scheduling that no serverless platform offers at this maturity level.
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
                      desc: 'Draw the request path from client to prediction. Identify the management plane (model registry, CI/CD) and data plane (serving, routing, features). This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into GPU autoscaling and feature store integration. Design the scaling policies, model placement strategy, and online feature retrieval path. This is where you prove depth.',
                    },
                    {
                      title: 'Model Lifecycle & Deployment',
                      desc: 'Define how models flow from training to production. Version management, A/B testing, canary rollouts, and automated rollback. This shows operational maturity.',
                    },
                    {
                      title: 'API & Data Format Design',
                      desc: 'Define the gRPC service contracts, feature schemas, and prediction response format. Include batching semantics and timeout handling.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your GPU cluster have enough memory for all models? Does your feature store handle the read throughput? Does the budget work? Numbers catch wishful thinking.',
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
                    Many candidates treat ML serving as "just another REST API behind a load balancer." They miss
                    that GPU memory is a fundamentally different resource than CPU/RAM. You cannot overcommit GPU
                    memory — loading a 4GB model onto a GPU with 3GB free causes an OOM crash, not a slowdown.
                    This single constraint shapes the entire autoscaling and placement strategy.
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
                  Before diving into the design, let's define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Model registry with version management and metadata tracking</li>
                      <li>Support for multiple ML frameworks (TensorFlow, PyTorch, ONNX, XGBoost)</li>
                      <li>Real-time prediction API with &lt;50ms p99 latency</li>
                      <li>Batch prediction support for offline scoring</li>
                      <li>A/B testing between model versions with traffic splitting</li>
                      <li>Canary deployments with automated rollback</li>
                      <li>Feature store integration for online and offline features</li>
                      <li>GPU and CPU serving with dynamic resource allocation</li>
                      <li>Model monitoring with drift detection and alerting</li>
                      <li>Shadow mode for testing new models without affecting production traffic</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>p99 inference latency &lt;50ms for real-time models</li>
                      <li>99.99% availability (52 min downtime/year max)</li>
                      <li>Horizontal scaling to 1M+ predictions/second</li>
                      <li>Support for 500+ models concurrently in production</li>
                      <li>Zero-downtime model deployments</li>
                      <li>GPU utilization &gt;70% (cost efficiency)</li>
                      <li>Feature retrieval latency &lt;5ms at p99</li>
                      <li>Model deployment time &lt;5 minutes from registry to serving</li>
                      <li>Automated rollback within 30 seconds of detecting degradation</li>
                      <li>Multi-region deployment for global low latency</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"p99 latency &lt;50ms"</strong> — This single constraint eliminates REST+JSON APIs (serialization
                    overhead alone is 3-5ms), forces us to use <TechTooltip techId="grpc">gRPC</TechTooltip> with Protocol
                    Buffers, and mandates that features be pre-computed and cached rather than computed on-the-fly. It also
                    means models must be permanently loaded in GPU memory — loading on each request would add 10+ seconds.
                    <br /><br />
                    <strong>"99.99% availability"</strong> — At 1M predictions/sec, even 1 second of downtime means 1 million
                    failed predictions. This requires redundant model replicas across multiple nodes, health-checked load
                    balancing, and graceful degradation patterns (serve from a simpler fallback model if the primary is down).
                    <br /><br />
                    <strong>"GPU utilization &gt;70%"</strong> — GPUs are the dominant cost. An A100 costs $32/hour. A fleet
                    of 200 GPUs at 30% utilization wastes $3.6M/year. This constraint forces dynamic batching (grouping multiple
                    requests into one GPU forward pass) and intelligent model co-location (packing small models onto shared GPUs).
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the real-time inference path — the hot path where every millisecond matters.
                    We will cover batch inference at a high level but will not deep-dive into training infrastructure,
                    data pipelines, or feature engineering. Those are separate systems that feed into this platform.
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
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Models in Production</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1M+</div>
                    <div className="estimation-card__label">Predictions/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">p99 Latency Target</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">200+</div>
                    <div className="estimation-card__label">GPUs Required</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference QPS</td>
                        <td>1M predictions/sec baseline</td>
                        <td><code>~1,000,000</code></td>
                        <td>No single server can handle this. Requires distributed fleet of model servers with load balancing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>1M x 3 (peak factor)</td>
                        <td><code>~3,000,000</code></td>
                        <td>Autoscaling must handle 3x burst. Pre-warming GPUs takes minutes, so headroom must be maintained.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Count (Inference)</td>
                        <td>1M QPS / ~5K QPS per GPU</td>
                        <td><code>~200 GPUs</code></td>
                        <td>At $32/hr per A100, baseline cost is $56M/year. GPU utilization optimization is existentially important.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Model Storage</td>
                        <td>500 models x 1GB avg</td>
                        <td><code>~500 GB</code></td>
                        <td>Fits in S3 easily. But loading 500GB across GPUs (80GB each) requires intelligent placement — not all models on all GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Reads</td>
                        <td>1M QPS x 10 features avg</td>
                        <td><code>~10M reads/sec</code></td>
                        <td>No traditional database handles 10M point-reads/sec. Requires in-memory store (Redis cluster) for the online path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth</td>
                        <td>1M x 2KB avg request + response</td>
                        <td><code>~16 Gbps</code></td>
                        <td>Manageable within a data center. gRPC binary serialization reduces this vs REST+JSON by ~60%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Predictions</td>
                        <td>1M/sec x 86,400</td>
                        <td><code>~86 Billion/day</code></td>
                        <td>Prediction logs at 500B each = 43TB/day of logging data. Need streaming pipeline (Kafka) for real-time monitoring.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Cost Dominates Everything</strong>
                    At $56M/year for GPUs alone, every 1% improvement in GPU utilization saves $560K/year.
                    This is why <strong>dynamic batching</strong> (grouping requests to maximize GPU throughput) and{' '}
                    <strong>model co-location</strong> (packing multiple small models onto one GPU) are not optimizations
                    — they are core architectural requirements. A naive one-model-per-GPU deployment with 30% utilization
                    would cost $186M/year for the same throughput.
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
                      title: 'Why a Model Registry?',
                      desc: 'Constraint: 500+ models from dozens of teams, each with multiple versions. Without a centralized registry, teams deploy models ad-hoc — directly pushing containers or overwriting files. This leads to "which version is running in prod?" becoming unanswerable. A model registry is the single source of truth: every model artifact is immutably versioned, tagged with training metrics, and linked to its training data lineage. When a model degrades, you need to know exactly which version to roll back to. The registry makes this a one-click operation.',
                    },
                    {
                      title: 'Why Containerized Serving?',
                      desc: 'Constraint: Multi-framework support (TensorFlow, PyTorch, XGBoost) with different runtime dependencies. A TensorFlow model needs TF runtime 2.15, a PyTorch model needs CUDA 12.1, and an XGBoost model needs libgomp. Installing all dependencies on one machine creates version conflicts and a fragile environment. Containers isolate each model with its exact dependencies. More critically, containers enable Kubernetes-based orchestration — rolling deployments, health checks, resource limits, and GPU device mapping. Without containers, deploying 500 models is an operational nightmare.',
                    },
                    {
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: Training-serving skew is the #1 cause of ML model degradation in production. If the training pipeline computes "user_avg_session_duration" using pandas with a left join, but the serving pipeline computes it using SQL with an inner join, the feature values differ slightly — and the model\'s predictions become subtly wrong. A feature store enforces that the exact same feature computation logic is used in both training and serving. It also decouples feature engineering from model serving — the serving path reads pre-computed features from a low-latency store (Redis) instead of computing them on each request.',
                    },
                    {
                      title: 'Why GPU Autoscaling (Not Just CPU)?',
                      desc: 'Constraint: GPU memory is a hard limit, not a soft one. CPU workloads degrade gracefully under load (higher latency, slower responses). GPU workloads crash — if you try to load a 10GB model onto a GPU with 8GB free, you get an OOM kill. This means autoscaling must be proactive (scale before you need it), not reactive (scale when latency spikes). GPU scaling also takes minutes (boot instance, load model into GPU memory) vs seconds for CPU scaling. The autoscaler must predict load 5-10 minutes ahead using time-series forecasting.',
                    },
                    {
                      title: 'Why Canary Deployments?',
                      desc: 'Constraint: An ML model that passes all offline validation can still fail in production. A fraud detection model might have 99.5% accuracy on test data but produce 10x false positives in production because the test data did not capture a new fraud pattern. Canary deployments route 1-5% of traffic to the new model, monitor real-time metrics (latency, error rate, business KPIs), and automatically roll back if any metric degrades. This limits the blast radius of a bad model to 5% of traffic instead of 100%.',
                    },
                    {
                      title: 'Why gRPC (Not REST)?',
                      desc: 'Constraint: p99 < 50ms end-to-end, 1M requests/sec. REST+JSON serialization adds 3-5ms per request (parsing JSON, UTF-8 encoding). gRPC with Protocol Buffers uses binary serialization — 10x smaller payloads, 10x faster parsing. HTTP/2 multiplexing means one TCP connection handles thousands of concurrent requests (no head-of-line blocking). At 1M QPS, REST would need 5x more CPU cores for serialization alone. For internal service-to-service communication, the human readability of JSON is irrelevant — machines read binary faster.',
                    },
                    {
                      title: 'Why Kafka for Prediction Logging?',
                      desc: 'Constraint: 86 billion predictions/day must be logged for monitoring, debugging, and retraining. Writing 1M events/sec directly to a database would overwhelm any write-optimized store. Kafka acts as a durable buffer — predictions are written to Kafka at 1M/sec (trivial for Kafka), then consumed by multiple downstream systems (monitoring, data warehouse, drift detection) at their own pace. If the monitoring system falls behind, predictions are buffered in Kafka for hours without data loss.',
                    },
                    {
                      title: 'Why Redis for Online Features (Not a Database)?',
                      desc: 'Constraint: 10M feature reads/sec at <5ms p99. Even a well-tuned PostgreSQL cluster handles ~100K reads/sec with 5ms latency. DynamoDB handles more but at 10-15ms latency. Only an in-memory store achieves <1ms reads at 10M QPS. Redis with a cluster of 20 nodes (128GB each) stores the entire online feature set in memory. The tradeoff: RAM costs 10x more than SSD. But 5ms feature retrieval vs 15ms means the difference between meeting and missing the 50ms SLA.',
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
                    Notice that we did not start with "let's use Triton" or "let's use Feast." We started
                    with constraints (latency, GPU memory, feature consistency) and derived the technology choices.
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
                  Now that we have justified every component, let's see how they connect. The system is split into
                  a <strong>management plane</strong> (model lifecycle, deployment) and a <strong>data plane</strong> (real-time
                  prediction serving). This separation follows{' '}
                  <TechTooltip techId="microservices">microservices architecture</TechTooltip> principles where the
                  control path and the hot path are independently scalable.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-amber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">ML Inference Platform — High-Level Architecture</text>

                    {/* Client Layer */}
                    <rect x="350" y="50" width="200" height="40" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="450" y="75" textAnchor="middle" fill="#a5b4fc" fontSize="13" fontWeight="600">Client Applications</text>

                    {/* Arrow: Client -> API Gateway */}
                    <line x1="450" y1="90" x2="450" y2="120" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* API Gateway */}
                    <rect x="320" y="120" width="260" height="40" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="450" y="145" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="600">API Gateway (Auth, Rate Limit, Routing)</text>

                    {/* Arrow: API Gateway -> Router */}
                    <line x1="450" y1="160" x2="450" y2="195" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Prediction Router / A/B */}
                    <rect x="310" y="195" width="280" height="44" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="450" y="214" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Prediction Router</text>
                    <text x="450" y="230" textAnchor="middle" fill="#fbbf24" fontSize="10">(A/B Testing | Canary | Shadow Mode)</text>

                    {/* Arrow: Router -> Model Servers */}
                    <line x1="380" y1="239" x2="200" y2="290" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="450" y1="239" x2="450" y2="290" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="520" y1="239" x2="700" y2="290" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Model Server Pool A */}
                    <rect x="80" y="290" width="240" height="70" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="200" y="312" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">GPU Model Server Pool A</text>
                    <text x="200" y="330" textAnchor="middle" fill="#f87171" fontSize="10">Triton / TorchServe</text>
                    <text x="200" y="346" textAnchor="middle" fill="#fca5a5" fontSize="10">Recommender Models (v2.3, v2.4)</text>

                    {/* Model Server Pool B */}
                    <rect x="330" y="290" width="240" height="70" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="450" y="312" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">GPU Model Server Pool B</text>
                    <text x="450" y="330" textAnchor="middle" fill="#f87171" fontSize="10">Triton / TorchServe</text>
                    <text x="450" y="346" textAnchor="middle" fill="#fca5a5" fontSize="10">Fraud Detection (v1.8)</text>

                    {/* CPU Model Server Pool */}
                    <rect x="580" y="290" width="240" height="70" rx="8" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="700" y="312" textAnchor="middle" fill="#d8b4fe" fontSize="12" fontWeight="600">CPU Model Server Pool</text>
                    <text x="700" y="330" textAnchor="middle" fill="#c084fc" fontSize="10">XGBoost / LightGBM</text>
                    <text x="700" y="346" textAnchor="middle" fill="#d8b4fe" fontSize="10">Tabular Models (v3.1)</text>

                    {/* Feature Store */}
                    <line x1="200" y1="360" x2="200" y2="410" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />
                    <line x1="450" y1="360" x2="450" y2="410" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    <rect x="160" y="410" width="340" height="50" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="330" y="433" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="600">Feature Store (Online: Redis | Offline: S3)</text>
                    <text x="330" y="449" textAnchor="middle" fill="#34d399" fontSize="10">Pre-computed user, item, and context features</text>

                    {/* Side components - Model Registry */}
                    <rect x="30" y="440" width="120" height="65" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="90" y="463" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Model</text>
                    <text x="90" y="478" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Registry</text>
                    <text x="90" y="496" textAnchor="middle" fill="#818cf8" fontSize="9">(S3 + Metadata DB)</text>

                    {/* CI/CD Pipeline */}
                    <rect x="30" y="520" width="120" height="50" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="90" y="543" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">CI/CD Pipeline</text>
                    <text x="90" y="558" textAnchor="middle" fill="#818cf8" fontSize="9">(Build + Deploy)</text>

                    {/* Arrow: Registry -> CI/CD */}
                    <line x1="90" y1="505" x2="90" y2="520" stroke="#6366f1" strokeWidth="1" markerEnd="url(#arrowhead)" />

                    {/* Arrow: CI/CD -> Model Servers (dashed) */}
                    <line x1="150" y1="540" x2="200" y2="360" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />

                    {/* Monitoring */}
                    <rect x="700" y="410" width="170" height="65" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="785" y="433" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Monitoring &amp;</text>
                    <text x="785" y="448" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Observability</text>
                    <text x="785" y="466" textAnchor="middle" fill="#fbbf24" fontSize="9">(Drift, Latency, Errors)</text>

                    {/* Arrow: Model Servers -> Monitoring */}
                    <line x1="700" y1="360" x2="785" y2="410" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrowhead-amber)" />

                    {/* Kafka */}
                    <rect x="520" y="490" width="180" height="45" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="610" y="510" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="600">Kafka</text>
                    <text x="610" y="525" textAnchor="middle" fill="#818cf8" fontSize="10">(Prediction Logs &amp; Events)</text>

                    {/* Autoscaler */}
                    <rect x="700" y="490" width="170" height="45" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="785" y="510" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Autoscaler</text>
                    <text x="785" y="525" textAnchor="middle" fill="#f87171" fontSize="9">(GPU &amp; CPU Scaling Policies)</text>

                    {/* Data Plane label */}
                    <rect x="10" y="115" width="60" height="260" rx="4" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="250" textAnchor="middle" fill="#60a5fa" fontSize="9" fontWeight="600" transform="rotate(-90, 40, 250)">DATA PLANE</text>

                    {/* Management Plane label */}
                    <rect x="10" y="430" width="60" height="160" rx="4" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                    <text x="40" y="510" textAnchor="middle" fill="#6366f1" fontSize="9" fontWeight="600" transform="rotate(-90, 40, 510)">MGMT PLANE</text>

                    {/* Legend */}
                    <text x="200" y="590" textAnchor="start" fill="#94a3b8" fontSize="10">
                      —— Data flow (real-time)     - - - Control flow (async)
                    </text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: <>Upstream services (recommendation engine, fraud system, search ranker) call the inference platform via <TechTooltip techId="grpc">gRPC</TechTooltip>. Why gRPC over REST? These are internal service-to-service calls at 1M QPS. Binary serialization saves 3-5ms per request. HTTP/2 multiplexing eliminates connection overhead. Strongly-typed .proto contracts prevent schema mismatches across 50+ client teams.</>,
                    },
                    {
                      title: 'Edge Layer (API Gateway)',
                      desc: <>The <TechTooltip techId="api-gateway">API Gateway</TechTooltip> handles authentication (verify API keys), rate limiting (prevent runaway clients from consuming all GPU capacity), request validation (check input tensor shapes), and routing (direct to correct model endpoint). Why a gateway instead of putting auth in each model server? Because 500 model servers each implementing rate limiting independently is unmaintainable. Centralize cross-cutting concerns.</>,
                    },
                    {
                      title: 'Prediction Router (A/B + Canary)',
                      desc: <>The router is the brain of the data plane. It decides WHICH model version serves each request based on <TechTooltip techId="ab-testing">A/B testing</TechTooltip> configuration, canary percentages, and shadow mode flags. It uses a deterministic hash of user_id + experiment_id to ensure consistent assignment (the same user always sees the same model version within an experiment). Why a separate router instead of load-balancer rules? Because A/B routing requires business logic (experiment configuration, user segmentation) that load balancers cannot express.</>,
                    },
                    {
                      title: 'Model Server Pools (GPU & CPU)',
                      desc: <><TechTooltip techId="gpu-cluster">GPU server pools</TechTooltip> run the heavy models (deep learning recommenders, NLP, vision). CPU server pools run lightweight models (XGBoost, LightGBM, logistic regression). Why separate pools? GPU instances cost 10-20x more than CPU instances. Running an XGBoost model on a $32/hr GPU instance when a $3/hr CPU instance suffices wastes 90% of the cost. Each pool autoscales independently based on its own load characteristics.</>,
                    },
                    {
                      title: 'Feature Store (Online + Offline)',
                      desc: <>The <TechTooltip techId="feature-store">Feature Store</TechTooltip> serves pre-computed features to model servers during inference. The online store (<TechTooltip techId="redis">Redis</TechTooltip>) provides sub-millisecond lookups for real-time features. The offline store (<TechTooltip techId="aws-s3">S3</TechTooltip>) provides historical features for batch inference and model training. Why two stores? Because the access patterns are fundamentally different: online needs point-reads at 10M QPS with &lt;5ms; offline needs full-table scans of terabytes for training. No single store optimizes for both.</>,
                    },
                    {
                      title: 'Infrastructure Layer (Kafka + Monitoring + Autoscaler)',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> captures every prediction for logging, monitoring, and retraining. The monitoring system consumes these events to detect model drift, latency anomalies, and error spikes. The autoscaler monitors GPU utilization and queue depth, scaling model server pods up and down. Why are these separate from the serving path? Because they are asynchronous — adding them to the synchronous prediction path would increase latency. They observe and react without blocking predictions.</>,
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

          {/* ============ MODEL REGISTRY & VERSIONING ============ */}
          <section id="model-registry">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Model Registry & Versioning
                </h2>
                <p>
                  The model registry is the single source of truth for all production models. It answers the
                  question every on-call engineer needs at 3 AM: <strong>"Which exact model version is currently
                  serving traffic, and what changed since the last known-good version?"</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Versioning is Critical for Rollbacks
                </h3>
                <p>
                  Without immutable versioning, rollbacks are impossible. Consider this scenario: a data scientist
                  overwrites <code>fraud_model_prod.pkl</code> with a new version. The new version increases false
                  positives 10x. To roll back, you need the previous file — but it was overwritten. The registry
                  solves this by making every version immutable: <code>fraud_model/v1.8</code> always returns
                  the exact same artifact, forever. Version <code>v1.9</code> is a new, separate artifact.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Model Registry Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Model metadata stored in the registry
model:
  name: "recommendation-ranker"
  version: "v2.4.1"
  framework: "pytorch"
  artifact_path: "s3://model-registry/recommendation-ranker/v2.4.1/model.pt"

  # Training metadata — critical for debugging
  training:
    dataset: "s3://datasets/user-interactions/2026-02-01/"
    training_date: "2026-02-10T14:30:00Z"
    training_duration: "4h 23m"
    git_commit: "a1b2c3d4e5f6"

  # Performance metrics — gate for deployment
  metrics:
    offline_auc: 0.847
    offline_ndcg: 0.712
    p99_latency_ms: 28.4
    model_size_mb: 1240

  # Deployment configuration
  serving:
    min_replicas: 5
    max_replicas: 50
    gpu_type: "nvidia-a100"
    gpu_memory_required_gb: 8
    batch_size: 32
    max_batch_delay_ms: 5

  # Lineage — who approved, what tests passed
  lifecycle:
    stage: "production"  # staging | canary | production | archived
    approved_by: "ml-review-bot"
    approval_date: "2026-02-12T09:00:00Z"
    validation_tests_passed: true
    canary_result: "passed"  # 2h canary with 5% traffic`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Model Promotion Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Registration',
                      desc: 'Training pipeline uploads model artifact to S3 and registers metadata in the registry. Automated validation checks: model loads successfully, input/output shapes match spec, inference latency within SLA on reference hardware. If any check fails, the model is rejected.',
                    },
                    {
                      title: 'Staging',
                      desc: 'Model is deployed to a staging environment with production-like traffic replayed from Kafka logs. Compare offline metrics against the current production model. If AUC regresses by >1%, the model is flagged for manual review. This catches most issues before any real user is affected.',
                    },
                    {
                      title: 'Canary (5% Traffic)',
                      desc: 'Model is deployed to production but receives only 5% of live traffic. Online metrics (click-through rate, conversion, latency) are monitored for 2-24 hours. Statistical significance tests compare canary vs control. Automated rollback triggers if any guardrail metric degrades by >0.5%.',
                    },
                    {
                      title: 'Production (100% Traffic)',
                      desc: 'If canary passes all checks, traffic is gradually ramped: 5% -> 25% -> 50% -> 100% over hours. Each step includes a monitoring checkpoint. The previous version remains loaded (not unloaded) for 24 hours as a warm standby for instant rollback.',
                    },
                    {
                      title: 'Archival',
                      desc: 'Old versions are marked "archived" but never deleted. Artifact stays in S3 (cheap storage). Metadata stays in the registry. This enables auditing ("what model was serving on Feb 3rd?") and rollback to any historical version if needed.',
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
                    <strong>Why Immutable Artifacts + Mutable Lifecycle Stage</strong>
                    <br />
                    The model artifact (weights, config) is immutable — <code>v2.4.1</code> always returns the same
                    bytes. But the lifecycle stage (<code>staging -&gt; canary -&gt; production -&gt; archived</code>) is mutable.
                    This separation means you can promote and roll back models by changing a single metadata field
                    without re-uploading any artifacts. A rollback from v2.4.1 to v2.3.0 takes seconds: update
                    v2.4.1's stage to "archived" and v2.3.0's stage to "production."
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL SERVING INFRASTRUCTURE ============ */}
          <section id="model-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Model Serving Infrastructure
                </h2>
                <p>
                  The <TechTooltip techId="model-serving">model serving layer</TechTooltip> is where predictions happen.
                  It loads trained models into GPU/CPU memory and exposes them as low-latency APIs.
                  The choice of serving framework and containerization strategy directly determines whether
                  we meet the p99 &lt;50ms SLA.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Serving Framework Comparison
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Framework</th>
                        <th>Best For</th>
                        <th>Strengths</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVIDIA Triton</td>
                        <td>Multi-framework, GPU-heavy</td>
                        <td>Supports TF, PyTorch, ONNX, TensorRT natively. Best dynamic batching. GPU memory management. Model ensembles.</td>
                        <td>Complex configuration. Heavyweight container images (~8GB). Steeper learning curve.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TorchServe</td>
                        <td>PyTorch-native workloads</td>
                        <td>Deep PyTorch integration. Easy custom handlers. Good for complex preprocessing. Active community.</td>
                        <td>PyTorch only. Dynamic batching less mature than Triton. No native TensorRT support.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TF Serving</td>
                        <td>TensorFlow/Keras models</td>
                        <td>Production-proven at Google scale. Efficient SavedModel loading. Built-in version management.</td>
                        <td>TensorFlow only. gRPC API is not user-friendly. Limited custom preprocessing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>vLLM</td>
                        <td>Large Language Models</td>
                        <td>PagedAttention for efficient GPU memory. Continuous batching. 2-4x throughput vs TGI for LLMs.</td>
                        <td>LLM-specific. Not suitable for traditional ML models (tabular, vision).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Our Choice: Triton as Primary, with Specialized Servers</strong>
                    <br />
                    We use NVIDIA Triton as the primary serving framework because it supports all major frameworks
                    (TensorFlow, PyTorch, ONNX, TensorRT) in a single server process. This means one operational
                    stack to maintain rather than three. For LLM workloads specifically, we use vLLM because
                    Triton's standard batching does not handle autoregressive generation efficiently. The key
                    principle: use the general solution where possible, specialize only where the general
                    solution demonstrably fails.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Why Containerization Matters for ML Serving
                </h3>
                <p>
                  Each model runs in a Docker container with its specific dependencies and is orchestrated by Kubernetes.
                  Here is the serving container configuration:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Kubernetes Deployment for a Model Server</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: recommendation-ranker-v2-4
  labels:
    model: recommendation-ranker
    version: v2.4
spec:
  replicas: 10  # Managed by HPA
  selector:
    matchLabels:
      model: recommendation-ranker
      version: v2.4
  template:
    spec:
      containers:
      - name: triton-server
        image: nvcr.io/nvidia/tritonserver:24.01-py3
        ports:
        - containerPort: 8001  # gRPC
          name: grpc
        - containerPort: 8002  # Metrics (Prometheus)
          name: metrics
        resources:
          limits:
            nvidia.com/gpu: 1          # 1 GPU per pod
            memory: "16Gi"
            cpu: "4"
          requests:
            nvidia.com/gpu: 1
            memory: "12Gi"
            cpu: "2"
        volumeMounts:
        - name: model-store
          mountPath: /models
        readinessProbe:
          httpGet:
            path: /v2/health/ready
            port: 8000
          initialDelaySeconds: 30      # Model loading time
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /v2/health/live
            port: 8000
          periodSeconds: 15
      # Init container downloads model from registry
      initContainers:
      - name: model-downloader
        image: model-tools:latest
        command: ["download-model"]
        args: ["--model=recommendation-ranker", "--version=v2.4"]
        volumeMounts:
        - name: model-store
          mountPath: /models
      volumes:
      - name: model-store
        emptyDir:
          medium: Memory  # tmpfs — faster model loading
          sizeLimit: "10Gi"
      nodeSelector:
        gpu-type: nvidia-a100
      tolerations:
      - key: nvidia.com/gpu
        operator: Exists
        effect: NoSchedule`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Dynamic Batching: Why It Matters
                </h3>
                <p>
                  GPUs achieve peak throughput when processing batches, not individual requests. A single inference
                  on an A100 takes ~5ms. A batch of 32 inferences takes ~8ms. That is 32 predictions in 8ms
                  vs 32 x 5ms = 160ms sequentially — a <strong>20x throughput improvement</strong>.
                </p>
                <p>
                  Dynamic batching groups incoming requests into batches. The serving framework waits up to{' '}
                  <code>max_batch_delay_ms</code> (e.g., 5ms) to accumulate requests, then processes them
                  as a single GPU operation. The tradeoff: individual latency increases by up to 5ms (the wait time),
                  but throughput increases dramatically. At 1M QPS, this is the difference between needing 200 GPUs
                  and needing 1,000 GPUs.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">protobuf - Triton Dynamic Batching Config</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# model_config.pbtxt
name: "recommendation_ranker"
platform: "pytorch_libtorch"
max_batch_size: 64

dynamic_batching {
  preferred_batch_size: [16, 32, 64]
  max_queue_delay_microseconds: 5000  # 5ms max wait

  # Priority levels: premium clients get lower latency
  priority_levels: 3
  default_priority_level: 2
}

instance_group [
  {
    count: 2              # 2 model instances per GPU
    kind: KIND_GPU
    gpus: [0]
    rate_limiter {
      resources [
        { name: "gpu_memory", count: 8 }  # 8GB per instance
      ]
    }
  }
]

# Input/Output tensor specifications
input [
  {
    name: "user_features"
    data_type: TYPE_FP32
    dims: [128]           # 128-dim user embedding
  },
  {
    name: "item_features"
    data_type: TYPE_FP32
    dims: [256]           # 256-dim item embedding
  }
]
output [
  {
    name: "score"
    data_type: TYPE_FP32
    dims: [1]             # Relevance score
  }
]`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>GPU Memory is Not Fungible</strong>
                    <br />
                    A critical mistake: assuming you can load any number of models onto a GPU as long as total
                    memory fits. In practice, CUDA memory fragmentation means a GPU with 20GB free may not be able
                    to load a 15GB model due to non-contiguous memory blocks. The serving infrastructure must
                    track not just total GPU memory, but contiguous available blocks. NVIDIA's MPS (Multi-Process
                    Service) and MIG (Multi-Instance GPU) help partition GPU resources cleanly, but add operational
                    complexity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE STORE INTEGRATION ============ */}
          <section id="feature-store">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏪</span>
                  Feature Store Integration
                </h2>
                <p>
                  The <TechTooltip techId="feature-store">Feature Store</TechTooltip> is perhaps the most
                  underappreciated component in ML infrastructure. It solves a problem that is invisible
                  until it causes millions of dollars in lost revenue: <strong>training-serving skew</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Feature Consistency is Crucial
                </h3>
                <p>
                  Consider a fraud detection model trained on the feature "number of transactions in the last hour."
                  During training, this feature was computed from a batch SQL query: <code>SELECT COUNT(*) FROM
                  transactions WHERE user_id = ? AND timestamp &gt; NOW() - INTERVAL 1 HOUR</code>. During
                  serving, the engineering team implements it differently: they use a Redis counter that increments
                  on each transaction and resets every hour using a cron job.
                </p>
                <p>
                  The subtle difference: the SQL query uses a sliding 1-hour window, while the Redis counter
                  uses a fixed hourly window (resets at :00). At 2:45 PM, the SQL version counts transactions
                  from 1:45-2:45 PM, but the Redis version counts only from 2:00-2:45 PM. The feature values
                  diverge by up to 50%. The model's fraud detection accuracy drops silently — no errors,
                  just worse predictions. This is training-serving skew, and it is the #1 cause of ML model
                  degradation in production.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Online Serving Path
                </h3>

                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 800 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 800, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <defs>
                      <marker id="arrow-fs" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* Request */}
                    <rect x="20" y="70" width="100" height="50" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="70" y="92" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Prediction</text>
                    <text x="70" y="106" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Request</text>

                    <line x1="120" y1="95" x2="155" y2="95" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-fs)" />

                    {/* Model Server */}
                    <rect x="160" y="55" width="120" height="80" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="220" y="82" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Model Server</text>
                    <text x="220" y="98" textAnchor="middle" fill="#f87171" fontSize="9">1. Parse request</text>
                    <text x="220" y="112" textAnchor="middle" fill="#f87171" fontSize="9">4. Run inference</text>
                    <text x="220" y="126" textAnchor="middle" fill="#f87171" fontSize="9">5. Return result</text>

                    <line x1="280" y1="85" x2="315" y2="85" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-fs)" />
                    <text x="297" y="78" textAnchor="middle" fill="#94a3b8" fontSize="8">2. fetch</text>

                    {/* Feature Store Online */}
                    <rect x="320" y="55" width="140" height="80" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="390" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Feature Store</text>
                    <text x="390" y="96" textAnchor="middle" fill="#34d399" fontSize="10">(Online — Redis)</text>
                    <text x="390" y="114" textAnchor="middle" fill="#34d399" fontSize="9">3. Return features</text>
                    <text x="390" y="128" textAnchor="middle" fill="#34d399" fontSize="9">&lt;1ms latency</text>

                    {/* Arrow back */}
                    <path d="M 320,110 L 280,110" fill="none" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow-fs)" />

                    {/* Stream Pipeline */}
                    <rect x="520" y="20" width="130" height="50" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="585" y="42" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Stream Pipeline</text>
                    <text x="585" y="58" textAnchor="middle" fill="#fbbf24" fontSize="9">(Flink / Spark)</text>

                    <line x1="520" y1="55" x2="465" y2="75" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" />

                    {/* Batch Pipeline */}
                    <rect x="520" y="120" width="130" height="50" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="585" y="142" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Batch Pipeline</text>
                    <text x="585" y="158" textAnchor="middle" fill="#fbbf24" fontSize="9">(Spark / Airflow)</text>

                    <line x1="520" y1="135" x2="465" y2="115" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" />

                    {/* Raw Data Sources */}
                    <rect x="690" y="55" width="100" height="80" rx="6" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="740" y="82" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Raw Data</text>
                    <text x="740" y="98" textAnchor="middle" fill="#818cf8" fontSize="9">Kafka events</text>
                    <text x="740" y="112" textAnchor="middle" fill="#818cf8" fontSize="9">DB changes</text>
                    <text x="740" y="126" textAnchor="middle" fill="#818cf8" fontSize="9">API logs</text>

                    <line x1="690" y1="80" x2="655" y2="50" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                    <line x1="690" y1="110" x2="655" y2="140" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                  </svg>
                </div>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Feature Retrieval in Model Server</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Feature retrieval during inference (simplified)
class InferenceHandler:
    def __init__(self, feature_store_client, model):
        self.fs = feature_store_client  # Redis-backed online store
        self.model = model

    async def predict(self, request: PredictionRequest) -> PredictionResponse:
        # Step 1: Fetch pre-computed features (< 1ms from Redis)
        user_features = await self.fs.get_features(
            entity_id=request.user_id,
            feature_names=[
                "user:avg_session_duration_7d",
                "user:purchase_count_30d",
                "user:embedding_v3",        # 128-dim pre-computed embedding
                "user:segment",
            ]
        )

        item_features = await self.fs.get_features(
            entity_id=request.item_id,
            feature_names=[
                "item:category_embedding",   # 64-dim
                "item:popularity_score_24h",
                "item:price_bucket",
            ]
        )

        # Step 2: Combine with real-time request features
        # (These come directly from the request, not the store)
        context_features = {
            "time_of_day": request.timestamp.hour,
            "device_type": request.device_type,
            "page_context": request.page_context,
        }

        # Step 3: Assemble feature vector
        feature_tensor = self._assemble_features(
            user_features, item_features, context_features
        )

        # Step 4: Run model inference (10-30ms on GPU)
        score = self.model.predict(feature_tensor)

        return PredictionResponse(
            score=score,
            model_version="v2.4.1",
            feature_freshness_ms=user_features.age_ms,  # For monitoring
        )`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Feature Freshness Trade-off</strong>
                    <br />
                    Some features are computed in real-time streams (Flink/Spark Streaming): "items viewed in current
                    session" updates within seconds. Others are computed in batch (daily Spark jobs): "average purchase
                    value over 90 days" updates daily. The feature store manages both: streaming features write to Redis
                    continuously, batch features are bulk-loaded after each pipeline run. Each feature has a{' '}
                    <code>freshness_sla</code> — the monitoring system alerts if a feature's last update exceeds
                    its SLA. Stale features are worse than missing features: a 90-day-old "real-time" session
                    feature is actively misleading.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTOSCALING & GPU MANAGEMENT ============ */}
          <section id="autoscaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Autoscaling & GPU Management
                </h2>
                <p>
                  Autoscaling ML workloads is fundamentally different from scaling web applications. A web
                  server can spin up in seconds. A <TechTooltip techId="gpu-cluster">GPU model server</TechTooltip> takes
                  2-5 minutes: instance boot (30s), container start (15s), model download from S3 (30-120s),
                  model loading into GPU memory (30-60s), warm-up inference runs (15s). This startup time
                  makes reactive scaling dangerous — by the time new GPUs are ready, the traffic spike
                  may have already caused thousands of timeouts.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why GPU Autoscaling Differs from CPU Autoscaling
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>CPU Web Server Scaling</th>
                        <th>GPU Model Server Scaling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Startup time</td>
                        <td>5-15 seconds</td>
                        <td>2-5 minutes (model loading)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per instance</td>
                        <td>$0.05-0.50/hour</td>
                        <td>$2-32/hour (GPU)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overload behavior</td>
                        <td>Graceful degradation (slower responses)</td>
                        <td>Hard failure (OOM crash)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scaling signal</td>
                        <td>CPU utilization, request rate</td>
                        <td>GPU utilization, batch queue depth, inference latency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scaling strategy</td>
                        <td>Reactive (scale when CPU &gt; 70%)</td>
                        <td>Predictive (scale 5 min BEFORE predicted load)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resource granularity</td>
                        <td>0.25 vCPU increments</td>
                        <td>Whole GPUs (cannot use half a GPU easily)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Scaling Policy Design
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Kubernetes HPA with Custom GPU Metrics</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: recommendation-ranker-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: recommendation-ranker-v2-4
  minReplicas: 5          # Never go below 5 (baseline traffic)
  maxReplicas: 50         # Hard cap for cost control

  metrics:
  # Primary: GPU utilization (from DCGM exporter)
  - type: Pods
    pods:
      metric:
        name: DCGM_FI_DEV_GPU_UTIL  # NVIDIA GPU utilization %
      target:
        type: AverageValue
        averageValue: "70"          # Scale up at 70% GPU util

  # Secondary: Inference queue depth
  - type: Pods
    pods:
      metric:
        name: triton_request_queue_size
      target:
        type: AverageValue
        averageValue: "10"          # Scale if >10 requests queued

  # Tertiary: p99 latency
  - type: Pods
    pods:
      metric:
        name: triton_inference_p99_ms
      target:
        type: AverageValue
        averageValue: "40"          # Scale if p99 > 40ms (buffer)

  behavior:
    scaleUp:
      stabilizationWindowSeconds: 60    # Wait 1min before more
      policies:
      - type: Pods
        value: 5                         # Add max 5 pods at once
        periodSeconds: 120               # Every 2 minutes
    scaleDown:
      stabilizationWindowSeconds: 600   # Wait 10min before down
      policies:
      - type: Pods
        value: 2                         # Remove max 2 pods
        periodSeconds: 300               # Every 5 minutes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  GPU Sharing and Spot Instances
                </h3>
                <p>
                  <strong>Model co-location:</strong> Small models (&lt;4GB) can share a GPU using NVIDIA MIG
                  (Multi-Instance GPU) on A100s. MIG partitions a single A100 into up to 7 independent GPU
                  instances, each with isolated memory and compute. A fraud detection model (2GB) and a
                  click prediction model (3GB) can share one A100 without interfering with each other.
                  This increases effective GPU utilization from 30% to 70%+.
                </p>
                <p>
                  <strong>Spot instances for non-critical models:</strong> Models with relaxed latency SLAs
                  (e.g., email recommendations where 200ms is acceptable) run on spot GPU instances at
                  60-70% discount. When spot instances are reclaimed (2-minute warning), traffic reroutes
                  to on-demand instances. The autoscaler maintains a minimum on-demand baseline and uses
                  spot for burst capacity.
                </p>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Predictive Scaling Imperative</strong>
                    <br />
                    Reactive scaling (scale when load spikes) does not work for GPU workloads because of the
                    2-5 minute startup time. By the time new GPUs are ready, a 3-minute traffic spike has
                    already caused thousands of failed predictions. The solution: train a time-series
                    forecasting model (ironically, using the same platform) on historical traffic patterns
                    to predict load 10 minutes ahead. Scale proactively based on predicted load, not current load.
                    E-commerce platforms see 5x traffic spikes during flash sales that are predictable hours in advance.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ A/B TESTING & CANARY ============ */}
          <section id="ab-testing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  A/B Testing & Canary Deployments
                </h2>
                <p>
                  Deploying a new model version is the most dangerous operation on an ML platform. A model
                  that achieves 0.5% higher AUC offline might decrease revenue by 2% online due to
                  distribution shift, data leakage in the test set, or an interaction effect with another
                  system.{' '}
                  <TechTooltip techId="ab-testing">A/B testing</TechTooltip> and canary deployments are
                  the safety nets that prevent bad models from reaching 100% of users.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Traffic Splitting Strategy
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shadow Mode (0% user impact)',
                      desc: 'New model receives a copy of all production traffic but its predictions are discarded. Only logged for comparison. The production model\'s predictions are always used. This reveals latency issues, error rates, and output distribution differences with zero risk. Run for 24-48 hours.',
                    },
                    {
                      title: 'Canary (1-5% traffic)',
                      desc: 'New model serves real predictions for 1-5% of traffic. A deterministic hash of user_id + experiment_id ensures users are consistently assigned. Monitor: p99 latency, error rate, and business metrics (CTR, conversion). Automated rollback if any guardrail metric degrades by >0.5% with statistical significance. Run for 2-24 hours.',
                    },
                    {
                      title: 'A/B Test (50/50 split)',
                      desc: 'If canary passes, run a proper A/B test with 50/50 traffic split for statistical power. The test runs until the primary metric reaches 95% confidence. For a 0.5% effect size on CTR with 1M samples/day, this typically takes 3-7 days. Guard-rail metrics are monitored continuously.',
                    },
                    {
                      title: 'Progressive Rollout (5% -> 25% -> 50% -> 100%)',
                      desc: 'If the A/B test confirms improvement, gradually ramp the winner. Each step has a monitoring checkpoint (30 min - 2 hours). The previous version remains loaded for instant rollback. At 100%, the old version stays warm for 24 hours, then is gracefully decommissioned.',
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

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - A/B Test Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "experiment_id": "rec-ranker-v24-vs-v23",
  "model_name": "recommendation-ranker",
  "status": "running",
  "created_at": "2026-02-10T09:00:00Z",

  "variants": [
    {
      "name": "control",
      "model_version": "v2.3.0",
      "traffic_percentage": 50,
      "description": "Current production model"
    },
    {
      "name": "treatment",
      "model_version": "v2.4.1",
      "traffic_percentage": 50,
      "description": "New model with transformer attention layer"
    }
  ],

  "assignment": {
    "method": "deterministic_hash",
    "hash_key": "user_id + experiment_id",
    "sticky": true
  },

  "metrics": {
    "primary": {
      "name": "click_through_rate",
      "minimum_detectable_effect": 0.005,
      "confidence_level": 0.95
    },
    "guardrails": [
      {
        "name": "p99_latency_ms",
        "max_regression": 5,
        "auto_rollback": true
      },
      {
        "name": "error_rate",
        "max_regression": 0.001,
        "auto_rollback": true
      },
      {
        "name": "revenue_per_user",
        "max_regression": 0.01,
        "auto_rollback": true
      }
    ]
  },

  "auto_rollback": {
    "enabled": true,
    "check_interval_seconds": 300,
    "min_samples_before_decision": 10000
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Deterministic Hashing for User Assignment</strong>
                    <br />
                    Random assignment per request would mean a user sees model v2.3's recommendations on one
                    page load and v2.4's on the next. This inconsistency corrupts metric measurement (you cannot
                    attribute a click to a specific model version if the user saw both) and creates a jarring
                    user experience. Deterministic hashing of <code>user_id + experiment_id</code> ensures each
                    user is consistently assigned to one variant for the entire experiment duration.
                  </div>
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
                  ML monitoring is fundamentally different from traditional application monitoring.
                  A web server either works (returns 200) or doesn't (returns 500). An ML model can
                  return 200 OK with perfectly formatted JSON — and the prediction inside can be
                  completely wrong. <strong>ML systems fail silently</strong>, which makes monitoring
                  not just important, but existentially critical.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why ML Monitoring Differs from Traditional Monitoring
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Traditional Monitoring</th>
                        <th>ML Monitoring</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Failure mode</td>
                        <td>Errors, crashes, timeouts (observable)</td>
                        <td>Silent accuracy degradation (invisible without specialized detection)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key metrics</td>
                        <td>Latency, error rate, throughput</td>
                        <td>Prediction distribution, feature drift, data quality, model accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Root cause</td>
                        <td>Code bugs, infra failures</td>
                        <td>Data distribution shift, feature pipeline failures, concept drift</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Detection latency</td>
                        <td>Seconds (error rates spike immediately)</td>
                        <td>Hours to days (accuracy degrades gradually)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Remediation</td>
                        <td>Rollback code, restart services</td>
                        <td>Retrain model, fix feature pipeline, rollback to previous version</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Four Pillars of ML Observability
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📉',
                      title: 'Model Performance Monitoring',
                      desc: 'Track prediction quality in real-time by comparing predictions against delayed ground truth labels (e.g., did the user actually click the recommended item?). Compute rolling AUC, precision, recall. Alert when any metric drops below threshold. The challenge: ground truth labels are often delayed by hours or days (did the fraud actually occur?), so proxy metrics (prediction confidence distribution, score calibration) provide early warning signals.',
                    },
                    {
                      icon: '📊',
                      title: 'Data & Feature Drift Detection',
                      desc: 'Monitor input feature distributions using statistical tests (KS test, PSI, chi-squared). If "user_age" shifts from mean=32 to mean=45 over a week, the model is operating on data it was not trained on. Feature drift often precedes model degradation by days — catching it early prevents silent accuracy loss. Run drift detection on a 1% sample of predictions to minimize compute cost.',
                    },
                    {
                      icon: '⚡',
                      title: 'Operational Metrics',
                      desc: 'Traditional metrics still matter: p50/p99/p999 latency, error rates, GPU utilization, batch queue depth, feature store latency. These catch infrastructure issues (GPU memory leak, Redis connection exhaustion, model server OOM). Dashboard: per-model latency distributions, per-GPU utilization heatmaps, feature store cache hit rates.',
                    },
                    {
                      icon: '🔍',
                      title: 'Prediction Audit Logging',
                      desc: 'Log every prediction: input features, model version, output score, latency, feature freshness. This enables post-hoc debugging ("why did the model recommend X to user Y on Feb 3rd?"), regulatory compliance (explainability), and retraining data collection. Stream to Kafka, consume into data warehouse (BigQuery/Redshift) for analysis.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The "Model Looked Fine on All Metrics" Trap</strong>
                    <br />
                    A common failure mode: the model's average accuracy is stable, but accuracy for a specific
                    user segment (e.g., new users with no history) has dropped 30%. Aggregate metrics mask
                    segment-level degradation. The monitoring system must compute metrics per user segment, per
                    geography, per device type, and per feature value range. This is why prediction logging is
                    essential — you cannot slice metrics you did not record.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BATCH VS REAL-TIME ============ */}
          <section id="batch-vs-realtime">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Batch vs Real-Time Inference
                </h2>
                <p>
                  Not every prediction needs to happen in 50ms. Choosing the right inference mode
                  for each use case can reduce costs by 10x while maintaining user experience quality.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Real-Time Inference</th>
                        <th>Batch Inference</th>
                        <th>Near Real-Time (Micro-batch)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency</td>
                        <td>&lt;50ms per prediction</td>
                        <td>Minutes to hours for entire dataset</td>
                        <td>1-30 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Use cases</td>
                        <td>Search ranking, fraud detection, ad bidding</td>
                        <td>Email recommendations, daily reports, churn scoring</td>
                        <td>Push notifications, content moderation queue</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per prediction</td>
                        <td>$0.00001 (GPU always warm)</td>
                        <td>$0.000001 (shared batch compute)</td>
                        <td>$0.000005</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute efficiency</td>
                        <td>30-80% GPU utilization</td>
                        <td>95%+ GPU utilization (perfect batching)</td>
                        <td>60-90% GPU utilization</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature freshness</td>
                        <td>Real-time features (seconds old)</td>
                        <td>Batch features (hours old)</td>
                        <td>Near-real-time features (minutes old)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td>Always-on GPU fleet + feature store</td>
                        <td>Ephemeral Spark/GPU cluster</td>
                        <td>Streaming framework (Flink) + GPU pool</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  The Hybrid Approach: Pre-compute What You Can, Compute What You Must
                </h3>
                <p>
                  The optimal strategy combines all three modes. Consider a product recommendation system:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Batch (nightly):</strong> Pre-compute the top 1,000 candidate items per user based on
                    collaborative filtering. Store results in the feature store. This narrows the search space from
                    millions of items to 1,000.
                  </li>
                  <li>
                    <strong>Near real-time (every 5 minutes):</strong> Re-rank candidates for active users based on
                    recent browsing behavior via a streaming pipeline. Update the cached rankings in Redis.
                  </li>
                  <li>
                    <strong>Real-time (per request):</strong> Final ranking of the top 50 candidates using real-time
                    context (time of day, device, current page). This is the only step that needs &lt;50ms latency.
                  </li>
                </ul>
                <p>
                  This hybrid reduces real-time GPU load by 20x (ranking 50 items instead of 1,000) while
                  maintaining prediction freshness where it matters most.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Caching Insight</strong>
                    <br />
                    Many predictions are repeated. If 10,000 users visit the same product page within a minute,
                    the "product popularity score" prediction is identical for all of them. Caching predictions
                    with a short TTL (30-60 seconds) in <TechTooltip techId="redis">Redis</TechTooltip> can reduce
                    GPU load by 40-60% for item-side predictions. This only works for predictions that depend on
                    item features (stable) not user features (unique per user). Knowing which predictions are
                    cacheable requires understanding the feature composition — another reason feature stores matter.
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
                  <span className="content-section__title-icon">🚀</span>
                  Scaling Strategies
                </h2>
                <p>
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. We don't apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Horizontal GPU Scaling',
                      desc: <>Each model deployment runs behind a <TechTooltip techId="load-balancer">load balancer</TechTooltip> distributing requests across GPU pods. Scaling is per-model: the recommendation model scales to 50 replicas during peak hours while the fraud model stays at 5. Why per-model instead of a shared GPU pool? Because models have different latency SLAs, batch sizes, and GPU memory requirements. A shared pool would either over-provision for small models or under-provision for large ones.</>,
                    },
                    {
                      icon: '📦',
                      title: 'Model Sharding',
                      desc: 'Large models (>40GB, like LLMs) that do not fit on a single GPU are sharded across multiple GPUs using tensor parallelism. The model\'s layers are split across GPUs, with high-bandwidth NVLink connections between them. This adds ~2ms of inter-GPU communication per inference but enables serving models that would be impossible on a single GPU. Only used for models exceeding single-GPU memory.',
                    },
                    {
                      icon: '⚡',
                      title: 'Prediction Caching',
                      desc: <>Cache identical predictions in <TechTooltip techId="redis">Redis</TechTooltip> with a TTL matching the feature freshness SLA. If a product's relevance score changes only when its features update (hourly), cache predictions for 30 minutes. Cache key: hash(model_version + feature_values). This reduces GPU load by 40-60% for item-centric predictions. Cache invalidation triggered by feature store updates.</>,
                    },
                    {
                      icon: '🔧',
                      title: 'Model Optimization',
                      desc: 'Before scaling hardware, optimize the model itself. TensorRT compilation provides 2-4x speedup on NVIDIA GPUs. ONNX Runtime provides 1.5-2x speedup for framework-agnostic models. Quantization (FP32 -> FP16 -> INT8) reduces model size and inference time by 2-4x with <0.1% accuracy loss for most models. These optimizations are free performance — no additional hardware cost.',
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: <>Deploy model servers in US-East, EU-West, and AP-Southeast. Route requests to the nearest region via DNS. Each region has full serving capability for all models. Cross-region replication of model artifacts via <TechTooltip techId="aws-s3">S3</TechTooltip> cross-region replication. Feature store replication via Redis cross-region active-active clusters. Why active-active? Because latency from Asia to US is 200ms — double our entire SLA budget.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Async Preprocessing',
                      desc: <>Offload heavy preprocessing (image resizing, text tokenization, embedding lookup) to CPU workers via <TechTooltip techId="kafka">Kafka</TechTooltip> when possible. For synchronous requests, run preprocessing on CPU threads while GPU inference runs in parallel on the previous batch. This pipeline parallelism ensures GPUs are never idle waiting for preprocessing — the most expensive resource (GPU) stays maximally utilized.</>,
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
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. The difference between a good design and a great one
                  is whether you identify them proactively and build mitigations into the architecture
                  from the start.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Root Cause</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency</td>
                        <td style={{ color: '#ef4444' }}>2-5 min delay for new GPU pods</td>
                        <td>Model download (S3) + GPU memory allocation + warm-up inference</td>
                        <td>Pre-warm buffer pools: maintain 2 idle pods per model. Use model caching on local NVMe SSDs. Pre-download models to node local storage via DaemonSet.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Limits</td>
                        <td style={{ color: '#ef4444' }}>OOM crashes, cannot load more models</td>
                        <td>A100 has 80GB. Large models consume 10-40GB each. Memory fragmentation wastes 10-20%.</td>
                        <td>Model quantization (FP16/INT8). NVIDIA MIG for small model co-location. Model offloading (keep inactive model weights in CPU RAM, swap to GPU on demand in ~100ms).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Serving Latency</td>
                        <td style={{ color: '#f59e0b' }}>5-15ms added to prediction path</td>
                        <td>Redis network round-trip + multiple feature key lookups per request</td>
                        <td>Batch feature lookups (MGET instead of multiple GETs). Co-locate feature store Redis nodes in same AZ as model servers. Pre-fetch features during request parsing (parallel execution).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Deployment Storms</td>
                        <td style={{ color: '#f59e0b' }}>Temporary capacity reduction during rollout</td>
                        <td>Rolling update kills old pods before new pods are ready. New pods downloading model = reduced serving capacity.</td>
                        <td>Blue-green deployment: spin up entirely new replica set, switch traffic after all pods are ready. Surge capacity: allow maxSurge=25% during deployments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thundering Herd</td>
                        <td style={{ color: '#f59e0b' }}>Spike overloads model servers</td>
                        <td>Cache expiry causes all requests to hit model servers simultaneously</td>
                        <td>Staggered cache TTLs (add random jitter). Request coalescing (deduplicate identical in-flight requests). Adaptive rate limiting per client.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training-Serving Skew</td>
                        <td style={{ color: '#ef4444' }}>Silent accuracy degradation</td>
                        <td>Feature computation differences between offline training and online serving</td>
                        <td>Feature store ensures identical computation. Feature validation pipeline compares online vs offline feature values daily. Alert on divergence &gt;1%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Graceful Degradation Strategy
                </h3>
                <p>
                  When the primary model is unavailable (GPU failure, model loading, capacity exhaustion),
                  the system must not return errors. Instead, it falls back through a hierarchy:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Primary: Full ML Model (p99 < 50ms)',
                      desc: 'The production model running on GPU. Returns the highest-quality predictions. This is the normal operating mode for 99.9% of requests.',
                    },
                    {
                      title: 'Fallback 1: Lightweight Model (p99 < 10ms)',
                      desc: 'A simpler model (logistic regression, small gradient boosting) running on CPU. Lower prediction quality but always available because CPU instances are plentiful and cheap. Pre-trained to approximate the full model\'s outputs.',
                    },
                    {
                      title: 'Fallback 2: Cached Predictions (p99 < 2ms)',
                      desc: 'Serve the most recent cached prediction for this entity. Stale by minutes to hours, but better than nothing. Useful for item-centric predictions that change slowly.',
                    },
                    {
                      title: 'Fallback 3: Default/Popular (p99 < 1ms)',
                      desc: 'Return a static default (global average, most popular items). Zero ML intelligence, but the application keeps working. Users see generic rather than personalized results.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 0 ? 'linear-gradient(135deg, #10b981, #059669)' :
                            i === 3 ? 'linear-gradient(135deg, #ef4444, #dc2626)' :
                            'linear-gradient(135deg, #f59e0b, #d97706)',
                        }}>
                          {i + 1}
                        </div>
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
                    <strong>Why Each Fallback Level Exists</strong>
                    <br />
                    The fallback hierarchy trades prediction quality for availability and latency. A fraud detection
                    system that returns "no prediction" causes the transaction to be either blocked (bad UX) or
                    allowed without checks (security risk). The lightweight CPU model provides 80% of the full
                    model's accuracy at 1/10th the cost and 5x the reliability. Netflix famously uses this pattern:
                    when their recommendation models are down, users see popularity-based recommendations rather
                    than an error page.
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
                  Trade-offs & Decisions
                </h2>
                <p>
                  System design is fundamentally about trade-offs. There are no "correct" answers — only
                  trade-offs that are well-reasoned given your specific constraints. Here are the key
                  decisions in this design and the reasoning behind each.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice & Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency vs Throughput</td>
                        <td>No batching: lowest latency (~5ms), lowest GPU utilization (~20%)</td>
                        <td>Aggressive batching: highest throughput, higher latency (~20ms)</td>
                        <td><strong>Moderate batching (5ms max wait)</strong>. At 5ms wait + 8ms batch inference = 13ms, well within 50ms budget. Throughput increases 10x. The 5ms penalty is invisible to users but reduces GPU cost by 80%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost vs Availability</td>
                        <td>Minimal redundancy: 1 replica per model, scale reactively</td>
                        <td>Full redundancy: 3+ replicas, pre-warmed standby pools</td>
                        <td><strong>2 replicas minimum + 1 warm standby</strong>. 1 replica means any single GPU failure causes downtime. 3 replicas adds 50% cost. 2 replicas with 1 standby balances cost and availability — can survive 1 failure while standby takes over in ~30 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generality vs Optimization</td>
                        <td>One serving framework for all models (simpler ops)</td>
                        <td>Specialized frameworks per model type (best performance)</td>
                        <td><strong>Triton as default + specialized servers for LLMs</strong>. 95% of models work well on Triton. LLMs need specialized serving (vLLM) because autoregressive generation has fundamentally different batching semantics. Maintaining 2 frameworks is manageable; 5 would be an ops burden.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Freshness vs Cost</td>
                        <td>All features computed in real-time streams</td>
                        <td>All features pre-computed in batch</td>
                        <td><strong>Hybrid: real-time for session features, batch for historical</strong>. "Items viewed this session" must be real-time (seconds old). "Average purchase value over 90 days" can be daily batch. Real-time streaming costs 5x more than batch. Only pay the premium where freshness actually impacts prediction quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC vs REST</td>
                        <td>REST+JSON: human-readable, universal client support, easier debugging</td>
                        <td>gRPC+Protobuf: 10x faster serialization, streaming, strong typing</td>
                        <td><strong>gRPC for internal, REST for external</strong>. Internal service-to-service calls benefit from gRPC's speed (saves 3-5ms/request at 1M QPS). External clients (mobile apps, third-party integrators) get a REST gateway because gRPC browser support is limited and REST is more accessible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Test Duration vs Speed</td>
                        <td>Short tests (1-2 days): ship faster, less statistical power</td>
                        <td>Long tests (2-4 weeks): high confidence, slower iteration</td>
                        <td><strong>Adaptive duration based on effect size</strong>. Large improvements (&gt;2% CTR lift) reach significance in 1-2 days. Small improvements (0.1%) need 2+ weeks. Use sequential testing (monitor p-values daily, stop early if result is clear) to balance speed and rigor.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Meta-Lesson on Trade-offs</strong>
                    <br />
                    In an interview, articulating trade-offs is more valuable than picking the "right" answer.
                    When you say "We chose moderate batching because..." you demonstrate that you understand
                    both sides and made a deliberate decision. This is what distinguishes a senior engineer
                    from a junior one. Junior engineers pick technologies; senior engineers justify decisions.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  End-to-End Prediction Latency Budget
                </h3>
                <p>
                  Here is how we allocate the 50ms latency budget across the prediction path:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Latency Budget Breakdown</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Total Budget: 50ms (p99)
├── Network: Client -> API Gateway           2ms
├── API Gateway: Auth + Rate Limit           1ms
├── Router: A/B assignment + routing         1ms
├── Feature Store: Redis MGET                3ms (p99)
├── Preprocessing: Feature assembly          2ms
├── Model Inference: GPU forward pass       25ms (p99, with batching)
├── Postprocessing: Score transform          1ms
├── Network: Response serialization          1ms
├── Buffer: Safety margin                   14ms
└── Total                                   50ms

Key insight: Model inference dominates (50% of budget).
Optimization priority: Model optimization > Feature retrieval > Everything else.
The 14ms buffer absorbs tail latency spikes without SLA violation.`}</pre>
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
                  References
                </h2>
                <p>
                  These references provide deeper dives into specific aspects of ML inference platforms.
                  Each one is battle-tested at massive scale.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Organization</th>
                        <th>Key Takeaway</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TFX: A TensorFlow-Based Production-Scale ML Platform</td>
                        <td>Google (KDD 2017)</td>
                        <td>End-to-end ML platform design including serving, validation, and monitoring. Introduced the concept of continuous model validation that influenced the entire industry.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Michelangelo: Uber's ML Platform</td>
                        <td>Uber Engineering</td>
                        <td>Pioneered the feature store concept. Demonstrated how a unified platform reduces time-to-production from months to days. Serves millions of predictions per minute for ride pricing, ETA, and fraud.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FBLearner Flow</td>
                        <td>Meta</td>
                        <td>Handles 200+ trillion predictions per day. Key insight: standardize the ML workflow (train, evaluate, deploy) so any engineer can deploy models without ML infrastructure expertise.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clipper: A Low-Latency Online Prediction Serving System</td>
                        <td>UC Berkeley (NSDI 2017)</td>
                        <td>Introduced the prediction cache and model container abstraction. Demonstrated that caching can reduce serving cost by 2-3x for recommendation workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVIDIA Triton Inference Server Architecture</td>
                        <td>NVIDIA</td>
                        <td>Reference architecture for dynamic batching, model ensembles, and multi-GPU serving. The de facto standard for GPU-accelerated inference.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feast: An Open-Source Feature Store</td>
                        <td>Tecton / Gojek</td>
                        <td>Open-source feature store that decouples feature engineering from model serving. Key pattern: dual online/offline stores with unified feature definitions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hidden Technical Debt in ML Systems</td>
                        <td>Google (NeurIPS 2015)</td>
                        <td>Seminal paper on ML systems debt. Key insight: the ML model code is a tiny fraction of a real ML system. The surrounding infrastructure (data pipelines, monitoring, serving) is where complexity lives.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Efficient Large-Scale Inference with vLLM</td>
                        <td>UC Berkeley (2023)</td>
                        <td>PagedAttention algorithm that enables 2-4x throughput improvement for LLM inference. Essential reading for anyone serving large language models.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Preparation</strong>
                    <br />
                    If you are preparing for a system design interview on ML infrastructure, prioritize
                    reading the Google "Hidden Technical Debt" paper and Uber's Michelangelo blog post.
                    Together, they cover 80% of what interviewers expect you to know about production ML
                    systems. The key themes: feature stores prevent training-serving skew, model monitoring
                    catches silent failures, and the serving infrastructure is far more complex than the
                    model training code.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

        </main>
      </div>
    </div>
  );
}

export default MLInferencePlatform;