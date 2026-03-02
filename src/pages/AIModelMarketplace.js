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
  { id: 'inference-api', label: 'Serverless Inference API' },
  { id: 'discovery', label: 'Model Discovery & Search' },
  { id: 'fine-tuning', label: 'Fine-Tuning as a Service' },
  { id: 'billing', label: 'Billing & Usage Metering' },
  { id: 'security', label: 'Security & Access Control' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIModelMarketplace() {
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
            <h1 className="problem-detail__title">Design an AI Model Marketplace</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #61</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Hugging Face, AWS, Google, Microsoft, Replicate</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--scalability">Cloud</span>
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
                    <span className="summary-box__item-value">Design a platform where developers publish, discover, and run AI/ML models via API</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500K+ models, 10M+ developers, 1B+ inference requests/day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU-efficient inference, model versioning at TB scale, cold start latency, usage metering</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, S3, Redis, Kafka, PostgreSQL, Elasticsearch, gRPC, Prometheus</span>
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
                  An AI Model Marketplace is a platform where researchers and developers can publish trained machine
                  learning models, and consumers can discover, evaluate, and deploy those models for inference via
                  API or direct download. Think of it as the combination of a package registry (like npm or PyPI)
                  with a serverless compute platform (like AWS Lambda) specifically optimized for ML workloads.
                </p>
                <p>
                  Companies like <strong>Hugging Face</strong> host over 500,000 models with 10+ million developers,
                  while platforms like <strong>Replicate</strong> and <strong>AWS SageMaker</strong> focus on
                  serverless inference. The market for ML model deployment is projected to exceed $15 billion by 2027,
                  making this one of the most commercially relevant system design problems today.
                </p>
                <p>
                  The core challenge is unique: unlike traditional web services where the "compute unit" is a
                  stateless HTTP handler, an AI model marketplace must manage <strong>GPU-bound compute</strong> where
                  a single model can range from 100MB (DistilBERT) to 1TB+ (Llama 405B), cold starts take 30-120
                  seconds instead of milliseconds, and inference costs vary by 1000x depending on model size.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem sits at the intersection of traditional distributed systems and ML infrastructure.
                    Clarify with your interviewer early: are they more interested in the marketplace platform
                    (registry, discovery, billing) or the inference infrastructure (GPU scheduling, auto-scaling,
                    cold starts)? Both are deep topics. This guide covers both comprehensively.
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
                  system actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations. An AI Model Marketplace, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Publish path:</strong> A model creator uploads model weights, metadata, and documentation (a model card).</li>
                  <li><strong>Discover path:</strong> A consumer searches for models by task, architecture, framework, or performance benchmarks.</li>
                  <li><strong>Inference path:</strong> A consumer sends input data to a deployed model and receives predictions back via API.</li>
                  <li><strong>Fine-tune path:</strong> A consumer customizes a base model on their own dataset and saves the result as a new model version.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>compute asymmetry</strong>.
                  Publishing and discovery are standard web operations (CPU-bound, stateless). But inference and
                  fine-tuning are GPU-bound, stateful, and can take anywhere from 50ms (text classification) to
                  hours (training a LoRA adapter). This single observation drives the entire architecture toward
                  a split between a lightweight web platform and a heavyweight GPU compute plane.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "The key insight here is the split between CPU-bound
                    marketplace operations and GPU-bound inference operations, which demand fundamentally different
                    scaling strategies," they immediately know you understand the ML infrastructure domain.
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
                        <th>Why It Is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless Inference</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>GPU resources are scarce and expensive ($2-30/hr per GPU). Models range from 100MB to 1TB. Cold starts (loading model into GPU VRAM) take 30-120s. Must share GPUs across models efficiently while meeting latency SLAs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage and Distribution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A single model can be 500GB+. Users download models globally. Storing 500K models at avg 2GB = 1PB. Must support versioning, incremental updates, and integrity verification.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fine-Tuning Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Training jobs run for hours on multi-GPU nodes. Must manage dataset upload, checkpointing, hyperparameter sweeps, and cost tracking. Failures mid-training must be recoverable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Usage Metering and Billing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must track per-token, per-request, and per-GPU-second usage in real-time. Revenue sharing with model publishers requires exact accounting. Any metering error directly impacts revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Discovery</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Full-text search across model cards, tags, benchmark scores, and community ratings. Ranking must balance relevance, popularity, and recency. Solved by Elasticsearch but needs custom scoring.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Authentication</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Standard OAuth2/JWT with organization-level permissions. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Serverless inference is the hardest problem. This is where 50% of our
                  design effort should go. An interviewer will probe deeply on GPU scheduling, cold start mitigation,
                  and auto-scaling strategies.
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
                    <strong>1B inference requests/day at ~11.5K QPS average</strong> — This includes everything from
                    tiny text classification (5ms) to large language model generation (2-30s). The variance is
                    extreme, which means a simple request queue will not work. We need model-aware routing.
                  </li>
                  <li>
                    <strong>1PB+ of model weights in storage</strong> — 500K models at an average of 2GB each.
                    Popular models (top 1%) account for 80% of downloads. Must use tiered storage with CDN
                    for hot models and cold storage for long-tail models.
                  </li>
                  <li>
                    <strong>10,000+ concurrent GPU workloads</strong> — GPUs cost $2-30/hr each. At 10K GPUs,
                    that is $20K-300K/hour in compute costs. Every percentage point improvement in GPU
                    utilization saves millions annually. This makes scheduling the most economically impactful
                    component.
                  </li>
                  <li>
                    <strong>50ms-2s inference latency SLA</strong> — Depending on model type. Text classification
                    must return in under 100ms. Image generation can tolerate 2-10s. LLM token streaming
                    must begin within 500ms. These varied SLAs demand different serving strategies.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    Kubernetes for GPU orchestration not because it is trendy, but because manually managing
                    10,000 GPU instances with different model loading states, health checks, and auto-scaling
                    policies would require building a custom orchestrator from scratch. Kubernetes provides
                    the scheduling primitives; we extend them for GPU awareness.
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
                        <td>The web platform (marketplace, auth, search) and GPU compute plane (inference, training) have completely different resource requirements. Coupling them means every marketplace web server would need GPU drivers installed and every inference node would run Django. Enormous waste.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices (CPU only)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Works for the marketplace platform but does not address GPU scheduling, model loading, and VRAM management. We need a specialized compute layer that understands GPU topology.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Split-Plane: Marketplace + GPU Compute</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>A CPU-based microservices control plane handles the marketplace, API gateway, billing, and discovery. A separate GPU compute plane handles inference and training, managed by Kubernetes with GPU-aware scheduling. The two planes communicate via gRPC and Kafka. Each scales independently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The split-plane architecture is not chosen because it is complex.
                  It is chosen because CPU and GPU workloads have fundamentally different scaling profiles.
                  The marketplace might need 200 CPU instances during a product launch while inference needs
                  5,000 GPUs for a viral model. Coupling them would mean scaling both together, wasting
                  either CPU or GPU resources at all times.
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
                      desc: 'Draw the control plane (marketplace) and data plane (GPU compute). Identify services, data stores, and communication patterns between the two planes.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into serverless inference (GPU scheduling, cold start, auto-scaling) and model registry (versioning, storage, distribution). These are where you prove depth.',
                    },
                    {
                      title: 'Database Schema and Access Patterns',
                      desc: 'Define the data model for models, versions, users, organizations, usage records, and billing. Access patterns drive schema: "get all models by user" versus "get model by task tag."',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the contract for model CRUD, inference endpoints, fine-tuning jobs, and billing. Include versioning, authentication, rate limiting, and streaming for LLM outputs.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can we actually serve 1B inference requests/day with our GPU fleet? Does the storage cost for 1PB of model weights fit the business model? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "use Kubernetes with GPUs." Without first understanding
                    the model size distribution, inference latency requirements, and cold start constraints,
                    you will design a system that either wastes GPU resources (over-provisioning) or fails
                    latency SLAs (under-provisioning). The thought process above ensures every decision is
                    grounded in actual requirements.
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
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality -- it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Publishers can upload models with weights, model cards, and metadata</li>
                      <li>Models support versioning with Git-like semantics (tags, branches, commits)</li>
                      <li>Users can discover models by task, framework, license, and benchmarks</li>
                      <li>Users can run inference on any published model via REST API</li>
                      <li>Users can fine-tune base models on custom datasets (LoRA, full fine-tune)</li>
                      <li>Usage metering tracks per-token, per-request, and per-GPU-second consumption</li>
                      <li>Organizations can manage teams, permissions, and shared billing</li>
                      <li>Community features: likes, downloads count, comments, and model rankings</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.95% uptime for inference API)</li>
                      <li>Inference latency under 100ms for small models, streaming start under 500ms for LLMs</li>
                      <li>Cold start for serverless inference under 30 seconds</li>
                      <li>Model downloads at 1+ Gbps globally via CDN</li>
                      <li>Support 500K+ models, 10M+ developers, 1B+ daily inference calls</li>
                      <li>Exact billing accuracy (no under- or over-counting usage)</li>
                      <li>Model weights must be stored with 11-nines durability</li>
                      <li>Security scanning of all uploaded models for malicious code</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Cold start under 30 seconds"</strong> -- This single constraint eliminates naive
                    serverless approaches where models are loaded from S3 on every request. A 70B parameter LLM
                    is 140GB in FP16. Downloading 140GB from S3 takes 112 seconds at 10Gbps. We must pre-cache
                    model weights on local NVMe drives attached to GPU nodes, which means maintaining a warm pool
                    of pre-loaded models. This fundamentally changes the architecture from stateless to stateful.
                    <br /><br />
                    <strong>"Exact billing accuracy"</strong> -- Approximate metering is not acceptable when real
                    money is involved. This means we cannot rely on eventually-consistent counters alone. We need
                    a durable event log (<TechTooltip techId="kafka">Kafka</TechTooltip>) for every inference
                    request, with exactly-once processing semantics in the billing pipeline.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the six core deep-dives: model registry, serverless
                    inference, discovery, fine-tuning, billing, and security. We will not cover the social
                    features (comments, discussions) or the web IDE in detail, but will note where they fit.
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
                  Back-of-the-envelope calculations are not just an interview ritual -- they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K+</div>
                    <div className="estimation-card__label">Published Models</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Developers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B</div>
                    <div className="estimation-card__label">Daily Inference Calls</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~11.5K</div>
                    <div className="estimation-card__label">Avg Inference QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Inference QPS</td>
                        <td>1B / 86,400s</td>
                        <td><code>~11,574</code></td>
                        <td>Manageable per-request, but each request may consume GPU for 50ms to 30s. Effective GPU-seconds/day is the real constraint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Inference QPS</td>
                        <td>11,574 x 5 (peak factor)</td>
                        <td><code>~57,870</code></td>
                        <td>Must auto-scale GPU fleet rapidly. Pre-warming models on standby GPUs is essential during traffic ramps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily GPU-Hours (inference)</td>
                        <td>1B reqs x 200ms avg GPU time</td>
                        <td><code>~55,556 GPU-hrs</code></td>
                        <td>At $2/hr (A100 spot), that is $111K/day in compute. GPU utilization optimization directly impacts profitability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Model Storage</td>
                        <td>500K models x 2GB avg</td>
                        <td><code>~1 PB</code></td>
                        <td>Object storage mandatory. At $0.023/GB (S3 Standard), that is ~$23K/month. Hot/cold tiering essential for cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Model Downloads</td>
                        <td>5M downloads x 2GB avg</td>
                        <td><code>~10 PB/day</code></td>
                        <td>CDN is mandatory. At $0.085/GB egress, origin-only would cost $850K/day. CDN reduces to ~$50K/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Usage Events/Day</td>
                        <td>1B inference + 5M downloads + 100K fine-tune events</td>
                        <td><code>~1.005B events</code></td>
                        <td>Kafka cluster must sustain ~12K events/sec avg, 60K peak. Standard Kafka cluster handles this easily.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index Size</td>
                        <td>500K models x 10KB metadata</td>
                        <td><code>~5 GB</code></td>
                        <td>Fits on a single Elasticsearch node. Search is not a storage challenge here, it is a ranking challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound, Not CPU-Bound</strong>
                    Unlike most web systems where CPU or memory is the bottleneck, this system is constrained
                    by <strong>GPU availability and cost</strong>. A single A100 GPU costs $2-3/hr spot or $10-30/hr
                    on-demand. With 55,556 GPU-hours/day, compute cost dwarfs everything else. This makes GPU
                    utilization the single most important optimization metric. Every 1% improvement in utilization
                    saves over $1M/year. This drives the entire inference architecture toward model batching,
                    GPU sharing, and intelligent scheduling.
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
                      title: 'Why a CDN for Model Weights?',
                      desc: 'Constraint: 10PB/day of model downloads, users on every continent. A 70B LLM is 140GB. Downloading from a single origin at 1Gbps takes 18 minutes; from a CDN edge at 10Gbps it takes 2 minutes. The CDN caches the top 1% of models (which account for 80% of downloads) at edge locations. Without it, S3 egress costs alone would bankrupt the platform.',
                    },
                    {
                      title: 'Why Kubernetes for GPU Orchestration?',
                      desc: 'Constraint: 10,000+ concurrent GPU workloads with different model sizes, memory requirements, and SLAs. Kubernetes provides pod scheduling with resource requests/limits, node affinity for GPU types (A100 vs H100), and custom resource definitions for GPU fractional sharing. Building a custom GPU scheduler from scratch would take years. Kubernetes with NVIDIA device plugin gives us 80% of what we need out of the box.',
                    },
                    {
                      title: 'Why a Model Registry (not just S3)?',
                      desc: 'Constraint: Models have versions, branches, metadata, dependencies, and lineage. Raw S3 gives us blob storage but no version graph, no model card rendering, no dependency tracking. The registry adds a metadata layer on top of S3 that tracks which version of model X was fine-tuned from which version of model Y, using which dataset and hyperparameters. This is essential for reproducibility and compliance.',
                    },
                    {
                      title: 'Why Kafka for Usage Metering?',
                      desc: 'Constraint: 1B+ inference events/day must be captured with exactly-once semantics for billing accuracy. HTTP-based logging would lose events during spikes. A relational database insert per request would bottleneck at 10K QPS. Kafka provides durable, ordered event streams with exactly-once delivery. The billing service consumes events asynchronously, aggregates them, and writes billing records. If the billing service is temporarily down, events are retained in Kafka for days.',
                    },
                    {
                      title: 'Why Redis for Inference Routing?',
                      desc: 'Constraint: The inference router must know which models are currently loaded on which GPU nodes, in real-time. This mapping changes every second as models are loaded/evicted. A database query per inference request would add 5-10ms. Redis stores the model-to-node mapping as a hash map with sub-millisecond lookups. The scheduler updates Redis whenever a model is loaded or evicted from a GPU.',
                    },
                    {
                      title: 'Why Elasticsearch for Model Discovery?',
                      desc: 'Constraint: Users search for models by natural language queries ("image segmentation for medical scans"), tags, license type, framework, and benchmark scores. PostgreSQL full-text search cannot rank results by a weighted combination of text relevance, download count, recency, and benchmark accuracy. Elasticsearch supports custom scoring functions that combine these signals into a single relevance score.',
                    },
                    {
                      title: 'Why PostgreSQL for Core Data (not NoSQL)?',
                      desc: 'Constraint: Users, organizations, billing records, and API keys require strong consistency and ACID transactions. When a user rotates their API key, the old key must be immediately invalid. When a billing charge is applied, the balance must be atomically decremented. These are relational operations that benefit from foreign keys, constraints, and transactions. The dataset is relatively small (millions of rows, not billions).',
                    },
                    {
                      title: 'Why gRPC Between Control and Data Plane?',
                      desc: 'Constraint: The inference router makes thousands of RPC calls per second to GPU nodes for health checks, model loading commands, and inference requests. REST/JSON adds serialization overhead and lacks built-in streaming. gRPC uses Protocol Buffers (binary, 3-10x smaller than JSON), supports bidirectional streaming (essential for LLM token streaming), and provides built-in load balancing and retries.',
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
                    Notice that we did not start with "let us use Kubernetes" or "let us use Kafka." We started
                    with constraints (GPU cost, billing accuracy, model sizes) and derived the technology choices.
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
                  The system follows a <strong>split-plane architecture</strong>: a CPU-based control plane
                  for the marketplace and a GPU-based data plane for inference and training. The two
                  communicate via <TechTooltip techId="grpc">gRPC</TechTooltip> and{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>. Each plane scales independently.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: '32px 16px', margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, display: 'block', margin: '0 auto' }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">AI Model Marketplace - High-Level Architecture</text>

                    {/* Model Publisher */}
                    <rect x="30" y="60" width="140" height="50" rx="10" fill="#1e40af" stroke="#3b82f6" strokeWidth="2" />
                    <text x="100" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Model Publisher</text>

                    {/* User App */}
                    <rect x="830" y="60" width="140" height="50" rx="10" fill="#1e40af" stroke="#3b82f6" strokeWidth="2" />
                    <text x="900" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">User App</text>

                    {/* Arrow: Publisher -> Registry */}
                    <line x1="170" y1="85" x2="230" y2="85" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* API Gateway */}
                    <rect x="230" y="55" width="160" height="60" rx="10" fill="#0f766e" stroke="#2dd4bf" strokeWidth="2" />
                    <text x="310" y="82" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">API Gateway</text>
                    <text x="310" y="100" textAnchor="middle" fill="#94a3b8" fontSize="10">Auth, Rate Limit, Route</text>

                    {/* Arrow: Gateway -> services */}
                    <line x1="390" y1="75" x2="450" y2="75" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <line x1="310" y1="115" x2="310" y2="160" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Control Plane Box */}
                    <rect x="420" y="50" width="380" height="250" rx="12" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8,4" />
                    <text x="610" y="72" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">CONTROL PLANE (CPU)</text>

                    {/* Model Registry */}
                    <rect x="440" y="85" width="150" height="45" rx="8" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="515" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Model Registry</text>
                    <text x="515" y="122" textAnchor="middle" fill="#c4b5fd" fontSize="9">Versioning, Lineage</text>

                    {/* Discovery / Search */}
                    <rect x="620" y="85" width="150" height="45" rx="8" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="695" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Discovery / Search</text>
                    <text x="695" y="122" textAnchor="middle" fill="#c4b5fd" fontSize="9">Tags, Benchmarks, Rank</text>

                    {/* Billing Service */}
                    <rect x="440" y="145" width="150" height="45" rx="8" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="515" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Billing Service</text>
                    <text x="515" y="182" textAnchor="middle" fill="#c4b5fd" fontSize="9">Metering, Subscriptions</text>

                    {/* Security Service */}
                    <rect x="620" y="145" width="150" height="45" rx="8" fill="#4c1d95" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="695" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Security Service</text>
                    <text x="695" y="182" textAnchor="middle" fill="#c4b5fd" fontSize="9">Model Scan, API Keys</text>

                    {/* Inference Router */}
                    <rect x="440" y="210" width="330" height="45" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                    <text x="605" y="233" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Inference Router / Load Balancer</text>
                    <text x="605" y="247" textAnchor="middle" fill="#6ee7b7" fontSize="9">Model-aware routing, batching, queue</text>

                    {/* Arrow: Discovery -> User */}
                    <line x1="770" y1="107" x2="830" y2="90" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Arrow: Router -> Data Plane */}
                    <line x1="605" y1="255" x2="605" y2="320" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrowGreen)" />

                    {/* Data Plane Box */}
                    <rect x="200" y="320" width="600" height="170" rx="12" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8,4" />
                    <text x="500" y="342" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA PLANE (GPU) - Kubernetes Cluster</text>

                    {/* GPU Node 1 */}
                    <rect x="225" y="355" width="120" height="55" rx="8" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.5" />
                    <text x="285" y="378" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">GPU Node (A100)</text>
                    <text x="285" y="400" textAnchor="middle" fill="#fdba74" fontSize="9">LLM Inference</text>

                    {/* GPU Node 2 */}
                    <rect x="370" y="355" width="120" height="55" rx="8" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.5" />
                    <text x="430" y="378" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">GPU Node (T4)</text>
                    <text x="430" y="400" textAnchor="middle" fill="#fdba74" fontSize="9">Vision Models</text>

                    {/* GPU Node 3 */}
                    <rect x="515" y="355" width="120" height="55" rx="8" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.5" />
                    <text x="575" y="378" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">GPU Node (H100)</text>
                    <text x="575" y="400" textAnchor="middle" fill="#fdba74" fontSize="9">Fine-Tuning</text>

                    {/* GPU Node 4 */}
                    <rect x="660" y="355" width="120" height="55" rx="8" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.5" />
                    <text x="720" y="378" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">GPU Pool (spot)</text>
                    <text x="720" y="400" textAnchor="middle" fill="#fdba74" fontSize="9">Batch Jobs</text>

                    {/* Fine-Tuning Service */}
                    <rect x="225" y="425" width="265" height="45" rx="8" fill="#713f12" stroke="#facc15" strokeWidth="1.5" />
                    <text x="357" y="448" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Fine-Tuning Orchestrator</text>
                    <text x="357" y="462" textAnchor="middle" fill="#fde68a" fontSize="9">LoRA, QLoRA, Full FT, Checkpointing</text>

                    {/* Model Cache */}
                    <rect x="515" y="425" width="265" height="45" rx="8" fill="#713f12" stroke="#facc15" strokeWidth="1.5" />
                    <text x="647" y="448" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Local Model Cache (NVMe)</text>
                    <text x="647" y="462" textAnchor="middle" fill="#fde68a" fontSize="9">Pre-loaded weights, LRU eviction</text>

                    {/* Infrastructure Layer */}
                    <rect x="80" y="520" width="840" height="80" rx="12" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8,4" />
                    <text x="500" y="540" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">INFRASTRUCTURE LAYER</text>

                    {/* Kafka */}
                    <rect x="100" y="550" width="110" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="155" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Kafka</text>

                    {/* Redis */}
                    <rect x="230" y="550" width="110" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="285" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Redis</text>

                    {/* Prometheus */}
                    <rect x="360" y="550" width="110" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="415" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Prometheus</text>

                    {/* Grafana */}
                    <rect x="490" y="550" width="110" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="545" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Grafana</text>

                    {/* Elasticsearch */}
                    <rect x="620" y="550" width="130" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="685" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Elasticsearch</text>

                    {/* CDN */}
                    <rect x="770" y="550" width="130" height="40" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="835" y="575" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">CDN (Weights)</text>

                    {/* Data Layer */}
                    <rect x="80" y="630" width="840" height="70" rx="12" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8,4" />
                    <text x="500" y="650" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA LAYER</text>

                    {/* PostgreSQL */}
                    <rect x="100" y="660" width="130" height="35" rx="8" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="165" y="682" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">PostgreSQL</text>

                    {/* MongoDB */}
                    <rect x="250" y="660" width="130" height="35" rx="8" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="315" y="682" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">MongoDB</text>

                    {/* S3 */}
                    <rect x="400" y="660" width="130" height="35" rx="8" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="465" y="682" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">S3 (Model Weights)</text>

                    {/* Git LFS */}
                    <rect x="550" y="660" width="130" height="35" rx="8" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="615" y="682" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Git LFS</text>

                    {/* Vector DB */}
                    <rect x="700" y="660" width="200" height="35" rx="8" fill="#3b0764" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="800" y="682" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Time-Series DB (Metrics)</text>

                    {/* Monitoring box */}
                    <rect x="830" y="320" width="140" height="55" rx="10" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="900" y="345" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="900" y="362" textAnchor="middle" fill="#7dd3fc" fontSize="9">Latency, GPU Util, Cost</text>

                    {/* Connection lines */}
                    <line x1="605" y1="490" x2="605" y2="520" stroke="#475569" strokeWidth="1.5" />
                    <line x1="500" y1="600" x2="500" y2="630" stroke="#475569" strokeWidth="1.5" />

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowBlue" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="10" markerHeight="7" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowGreen" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="10" markerHeight="7" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#34d399" />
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
                      title: 'Client Layer (Publisher + Consumer)',
                      desc: 'Model publishers interact via CLI (like `huggingface-cli push`) or web UI. Consumers interact via REST API, Python SDK, or web playground. Publishers need Git-like push semantics. Consumers need low-latency inference endpoints. These are fundamentally different access patterns served by different backend paths.',
                    },
                    {
                      title: 'Edge Layer (API Gateway)',
                      desc: 'Centralizes authentication (API key validation, OAuth), rate limiting (per-key quotas), and routing. Inference requests route to the GPU data plane. Metadata requests route to the CPU control plane. The gateway also handles request validation and API versioning. Why not put auth in each service? Because 1B daily requests means validating 1B tokens. Doing it once at the edge is 5x more efficient than in each downstream service.',
                    },
                    {
                      title: 'Control Plane (4 Microservices)',
                      desc: 'Model Registry (versioning, metadata, lineage), Discovery/Search (Elasticsearch-backed), Billing (metering, subscriptions, revenue share), Security (model scanning, API key management, org permissions). These are standard CPU-bound web services. They share a PostgreSQL database cluster and communicate via REST internally.',
                    },
                    {
                      title: 'Data Plane (GPU Kubernetes Cluster)',
                      desc: 'The inference router receives requests from the API gateway and routes them to GPU nodes based on which node has the requested model loaded in VRAM. GPU nodes run model serving containers (TensorRT, vLLM, Triton). The fine-tuning orchestrator manages multi-GPU training jobs. Local NVMe caches pre-load model weights to avoid S3 downloads on every cold start.',
                    },
                    {
                      title: 'Infrastructure Layer (Kafka, Redis, Monitoring)',
                      desc: 'Kafka captures every inference event for billing and analytics. Redis stores the real-time model-to-node mapping and caches frequently accessed metadata. Prometheus/Grafana provide GPU utilization metrics, inference latency dashboards, and cost tracking. These are cross-cutting concerns shared by both planes.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'PostgreSQL for ACID-compliant user/org/billing data. MongoDB for flexible model card documents. S3 for model weight blobs. Git LFS for version-controlled model files. Time-series DB for GPU metrics. Each store is chosen for its specific access pattern.',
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
                  Deep Dive 1: Model Registry and Versioning
                </h2>
                <p>
                  The model registry is the backbone of the marketplace. It manages the lifecycle of every model
                  from initial upload through versioning, discovery, deployment, and eventual deprecation. Think
                  of it as Git + npm + Docker Hub, purpose-built for ML artifacts that range from megabytes to terabytes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Git LFS-Based Storage Architecture
                </h3>
                <p>
                  Model weights are too large for standard Git (a 7B parameter model is ~14GB in FP16). We use
                  a Git LFS (Large File Storage) approach: the Git repository stores lightweight pointer files
                  that reference blobs in <TechTooltip techId="s3">S3</TechTooltip>. The actual weights live in
                  object storage. This gives us Git semantics (branches, tags, commit history) without storing
                  terabytes in the Git database.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Model Repository Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`my-organization/llama-3-8b-instruct/
├── README.md                    # Model card (rendered on web UI)
├── config.json                  # Model architecture config (768 bytes)
├── tokenizer.json               # Tokenizer vocabulary (1.2 MB)
├── model.safetensors            # LFS pointer -> S3 (16.1 GB)
├── model.safetensors.index.json # Shard mapping (4 KB)
├── generation_config.json       # Inference defaults (256 bytes)
└── .modelcard.yml               # Structured metadata
    ├── task: text-generation
    ├── framework: pytorch
    ├── license: llama3
    ├── base_model: meta-llama/llama-3-8b
    ├── datasets: [HuggingFaceH4/ultrachat_200k]
    └── metrics:
        ├── mmlu: 0.672
        ├── hellaswag: 0.815
        └── truthfulqa: 0.514`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Model Card: Why It Matters
                </h3>
                <p>
                  A model card is structured documentation that describes a model's intended use, limitations,
                  training data, evaluation results, and ethical considerations. It is not optional metadata --
                  it is a <strong>critical trust signal</strong> that determines whether a developer will use your model.
                  Models with complete model cards see 3-5x more downloads than those without.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Size Category</th>
                        <th>Parameter Count</th>
                        <th>FP16 Weight Size</th>
                        <th>Quantized (4-bit)</th>
                        <th>Cold Start Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiny</td>
                        <td>10M-100M (DistilBERT)</td>
                        <td>200 MB - 400 MB</td>
                        <td>50 MB - 100 MB</td>
                        <td>2-5 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small</td>
                        <td>100M-1B (BERT-Large)</td>
                        <td>400 MB - 2 GB</td>
                        <td>100 MB - 500 MB</td>
                        <td>3-8 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium</td>
                        <td>1B-7B (Mistral-7B)</td>
                        <td>2 GB - 14 GB</td>
                        <td>500 MB - 4 GB</td>
                        <td>8-20 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large</td>
                        <td>7B-70B (Llama-3-70B)</td>
                        <td>14 GB - 140 GB</td>
                        <td>4 GB - 40 GB</td>
                        <td>20-60 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>XL</td>
                        <td>70B-400B+ (Llama-3-405B)</td>
                        <td>140 GB - 810 GB</td>
                        <td>40 GB - 200 GB</td>
                        <td>60-120 seconds</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Versioning and Lineage Tracking
                </h3>
                <p>
                  Every model version creates an immutable snapshot. The lineage graph tracks which base model
                  was used, which dataset it was fine-tuned on, and which hyperparameters were applied. This is
                  essential for reproducibility, compliance (EU AI Act requires model provenance), and debugging
                  when a fine-tuned model produces unexpected outputs.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Upload: Publisher pushes model via CLI',
                      desc: 'CLI computes SHA256 hash of each file, checks if blob already exists in S3 (deduplication). Only new/changed blobs are uploaded. A 70B model with a 1-line config change only uploads the config file, not 140GB of unchanged weights. Git commit records the pointer file update.',
                    },
                    {
                      title: 'Validation: Automated model scanning',
                      desc: 'Security service scans uploaded files for pickle-based exploits (a major attack vector in PyTorch .pt files), validates safetensors format integrity, checks for embedded executable code. Model card is parsed and validated for required fields. Failed validation blocks publication.',
                    },
                    {
                      title: 'Indexing: Metadata written to search and registry',
                      desc: 'Model metadata (task, framework, license, benchmarks) is written to PostgreSQL (source of truth) and replicated to Elasticsearch (search index). Download counter initialized. CDN pre-warming triggered for models from popular publishers.',
                    },
                    {
                      title: 'Lineage: Dependency graph updated',
                      desc: 'If this model is a fine-tune of a base model, the lineage graph records the parent-child relationship. Users can browse the full family tree: "Llama 3 8B -> my-org/llama-3-8b-medical -> my-org/llama-3-8b-radiology-v2."',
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
                    <strong>Deduplication Saves Petabytes</strong>
                    <br />
                    Many models share the same base weights (e.g., 10,000 LoRA fine-tunes of Llama 3 8B all
                    share the same 14GB base weights). Content-addressable storage (hash-based keys in{' '}
                    <TechTooltip techId="s3">S3</TechTooltip>) means the 14GB base is stored exactly once.
                    Each fine-tune only stores the LoRA adapter (~100MB). Without deduplication, 10,000
                    fine-tunes would consume 140TB. With it: 14GB + 10,000 x 100MB = ~1.01TB. A 140x saving.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SERVERLESS INFERENCE API ============ */}
          <section id="inference-api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Deep Dive 2: Serverless Inference API
                </h2>
                <p>
                  The inference API is the revenue engine. Users send input data and receive model predictions
                  without managing any infrastructure. The challenge: models range from 100MB to 1TB, GPU VRAM
                  is limited (40-80GB per GPU), and cold starts can take 30-120 seconds. Solving this requires
                  a sophisticated scheduling and caching system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Auto-Scaling Strategy: Scale-to-Zero with Warm Pools
                </h3>
                <p>
                  The core tension: GPUs are expensive ($2-30/hr), so idle GPUs waste money. But cold starts
                  are slow (30-120s), so scaling from zero gives terrible latency. The solution is a tiered
                  warm pool strategy:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Model Popularity</th>
                        <th>Strategy</th>
                        <th>Cold Start</th>
                        <th>Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot</td>
                        <td>Top 100 models (50% of traffic)</td>
                        <td>Always loaded in VRAM on dedicated GPUs</td>
                        <td>0ms (always warm)</td>
                        <td>High but justified by volume</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm</td>
                        <td>Top 5,000 (40% of traffic)</td>
                        <td>Weights on local NVMe, loaded to VRAM on first request</td>
                        <td>2-8 seconds (NVMe to VRAM)</td>
                        <td>Medium (NVMe storage is cheap)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold</td>
                        <td>Remaining 495K (10% of traffic)</td>
                        <td>Weights in S3, downloaded to NVMe then loaded to VRAM</td>
                        <td>30-120 seconds (S3 download + load)</td>
                        <td>Low (only pay for S3 storage)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  GPU Sharing and Batching
                </h3>
                <p>
                  A single A100 GPU has 80GB of VRAM. A small BERT model uses 1.3GB. Running one BERT model
                  per GPU wastes 78.7GB of VRAM. <strong>GPU sharing</strong> allows multiple small models to
                  share a single GPU via NVIDIA MPS (Multi-Process Service) or MIG (Multi-Instance GPU).
                </p>
                <p>
                  <strong>Dynamic batching</strong> is equally important: instead of processing one inference
                  request at a time, the serving framework collects requests arriving within a short window
                  (5-50ms) and processes them as a batch. GPUs are massively parallel -- processing 32 requests
                  takes only 1.2x as long as processing 1, giving a 25x throughput improvement.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'Continuous Batching (LLMs)',
                      desc: 'For autoregressive LLMs, different requests finish at different times. Continuous batching (used by vLLM) allows new requests to join a running batch as slots free up, instead of waiting for the entire batch to complete. This increases GPU utilization from ~40% to ~80% for LLM workloads.',
                    },
                    {
                      icon: '📊',
                      title: 'PagedAttention Memory',
                      desc: 'LLM KV-cache (the memory used to store attention states) is allocated in fixed-size pages rather than contiguous blocks. This eliminates memory fragmentation, allowing 2-4x more concurrent requests per GPU. Without it, a 70B model on A100 serves 2 concurrent requests; with it, 8+.',
                    },
                    {
                      icon: '🎯',
                      title: 'Model-Aware Routing',
                      desc: <>The <TechTooltip techId="redis">Redis</TechTooltip>-backed inference router maintains a real-time map of which models are loaded on which nodes. Requests route to nodes that already have the model loaded. If no node has it, the request queues while the model loads on the optimal node (least loaded GPU with enough VRAM).</>,
                    },
                    {
                      icon: '📈',
                      title: 'Predictive Auto-Scaling',
                      desc: <>Instead of reactive scaling (add GPUs when queue depth exceeds threshold), we use time-series forecasting on historical traffic patterns. If model X gets 3x traffic every Monday at 9am PST, we pre-warm GPUs at 8:50am. <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics feed the forecasting model.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Inference Latency Breakdown
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Hot Model</th>
                        <th>Warm Model</th>
                        <th>Cold Model</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway (auth, routing)</td>
                        <td>2ms</td>
                        <td>2ms</td>
                        <td>2ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference Router lookup</td>
                        <td>1ms</td>
                        <td>1ms</td>
                        <td>1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 download to NVMe</td>
                        <td>0ms</td>
                        <td>0ms</td>
                        <td>10-90s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVMe to GPU VRAM load</td>
                        <td>0ms</td>
                        <td>2-8s</td>
                        <td>2-8s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model inference</td>
                        <td>5ms-2s</td>
                        <td>5ms-2s</td>
                        <td>5ms-2s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Response serialization</td>
                        <td>1ms</td>
                        <td>1ms</td>
                        <td>1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Total</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>9ms-2s</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>2-10s</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>12-100s</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cold Start Mitigation Summary</strong>
                    <br />
                    For cold models, return HTTP 202 (Accepted) immediately with a status URL. The client polls
                    until the model is loaded and inference completes. For hot and warm models, return synchronously.
                    This prevents 120-second HTTP timeouts while keeping the API contract simple.
                    Alternatively, use WebSocket or Server-Sent Events to stream the loading status followed by
                    the inference result.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL DISCOVERY & SEARCH ============ */}
          <section id="discovery">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Deep Dive 3: Model Discovery and Search
                </h2>
                <p>
                  With 500K+ models, discovery is the difference between a useful marketplace and a graveyard
                  of forgotten models. Users must be able to find the right model for their task within seconds.
                  The search system must handle structured queries (task=text-generation, framework=pytorch),
                  full-text queries ("medical image segmentation"), and relevance ranking that balances multiple
                  signals.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Search Architecture
                </h3>
                <p>
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> powers the search layer.
                  Model metadata is indexed with custom analyzers for technical terms (e.g., "gpt-3.5" should
                  not be split at the hyphen). The index includes:
                </p>
                <ul className="inline-list">
                  <li><strong>Model name and description</strong> -- Full-text searchable with BM25 scoring</li>
                  <li><strong>Tags and tasks</strong> -- Keyword fields for exact filtering (task: "text-classification")</li>
                  <li><strong>Benchmark scores</strong> -- Numeric fields for range queries (mmlu_score &gt; 0.7)</li>
                  <li><strong>Community signals</strong> -- Downloads, likes, and trending velocity</li>
                  <li><strong>Recency</strong> -- Exponential time decay so newer models rank higher for equal relevance</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Custom Ranking Formula
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Elasticsearch Function Score Query</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "query": {
    "function_score": {
      "query": {
        "bool": {
          "must": [
            { "multi_match": { "query": "text generation", "fields": ["name^3", "description", "tags^2"] } }
          ],
          "filter": [
            { "term": { "framework": "pytorch" } },
            { "term": { "license": "apache-2.0" } }
          ]
        }
      },
      "functions": [
        {
          "field_value_factor": {
            "field": "downloads_30d",
            "modifier": "log1p",
            "factor": 0.5
          }
        },
        {
          "gauss": {
            "updated_at": {
              "origin": "now",
              "scale": "30d",
              "decay": 0.5
            }
          }
        },
        {
          "field_value_factor": {
            "field": "avg_benchmark_score",
            "modifier": "none",
            "factor": 2.0
          }
        }
      ],
      "score_mode": "sum",
      "boost_mode": "multiply"
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Ranking Signal</th>
                        <th>Weight</th>
                        <th>Why This Signal</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Relevance (BM25)</td>
                        <td>Base score</td>
                        <td>Core relevance to the search query. Name matches weighted 3x higher than description matches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Downloads (30-day)</td>
                        <td>0.5x log1p</td>
                        <td>Social proof. Logarithmic to prevent mega-popular models from dominating all results. A model with 1M downloads scores only 3x higher than one with 1K.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recency</td>
                        <td>Gaussian decay, 30d scale</td>
                        <td>ML moves fast. A model updated last week is likely better than one from 2 years ago. Decay halves the score every 30 days of staleness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Benchmark Score</td>
                        <td>2.0x direct</td>
                        <td>Objective quality metric. A model with 0.85 accuracy on MMLU should rank above one with 0.60, regardless of download count. Weighted highest to prioritize quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Community Likes</td>
                        <td>0.3x log1p</td>
                        <td>Expert endorsement signal. Lower weight than downloads because likes are easily gamed but downloads reflect actual usage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Trending Models Algorithm</strong>
                    <br />
                    The "Trending" page uses a velocity-based ranking: models are scored by the ratio of
                    recent downloads (last 24h) to historical average daily downloads. A model that normally
                    gets 100 downloads/day but suddenly gets 10,000 has a trending score of 100x, and surfaces
                    at the top. This catches viral new releases regardless of their total download count.
                    Implemented as a scheduled job that recalculates every 15 minutes using{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> sorted sets.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FINE-TUNING AS A SERVICE ============ */}
          <section id="fine-tuning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎛️</span>
                  Deep Dive 4: Fine-Tuning as a Service
                </h2>
                <p>
                  Fine-tuning allows users to customize a base model on their own data. This is the highest-value
                  feature in the marketplace because it converts free model consumers into paying compute customers.
                  The challenge: training jobs run for hours on expensive multi-GPU nodes, and failures mid-training
                  must be recoverable without starting over.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  LoRA: Why Full Fine-Tuning Is Rarely Needed
                </h3>
                <p>
                  Full fine-tuning updates all model parameters, requiring GPU memory equal to 4x the model size
                  (weights + gradients + optimizer states + activations). For a 70B model, that is 560GB --
                  requiring 8x A100 GPUs at $240/hr. <strong>LoRA (Low-Rank Adaptation)</strong> freezes the base
                  model and trains only small adapter matrices (0.1-1% of parameters). This reduces memory to
                  ~1.2x model size, cost to ~$30/hr on 1x A100, and training time from days to hours.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Fine-Tune Method</th>
                        <th>Parameters Trained</th>
                        <th>GPU Memory</th>
                        <th>Cost (7B model, 1 epoch)</th>
                        <th>Quality</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Fine-Tune</td>
                        <td>100% (7B params)</td>
                        <td>~56 GB (4x model)</td>
                        <td>$50-200 (2-4 A100s, 4-8hrs)</td>
                        <td>Best for large domain shifts</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA (r=16)</td>
                        <td>0.1-0.5% (~20M params)</td>
                        <td>~18 GB (1.2x model)</td>
                        <td>$5-15 (1 A100, 1-2hrs)</td>
                        <td>90-95% of full FT quality</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>QLoRA (4-bit)</td>
                        <td>0.1-0.5% (~20M params)</td>
                        <td>~6 GB (quantized base)</td>
                        <td>$2-8 (1 T4/L4, 1-3hrs)</td>
                        <td>85-92% of full FT quality</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Tuning</td>
                        <td>0.001% (~100K params)</td>
                        <td>~15 GB (base only)</td>
                        <td>$1-3 (1 T4, 30min)</td>
                        <td>Good for narrow tasks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Fine-Tuning Job Lifecycle
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Dataset Upload and Validation',
                      desc: 'User uploads training data (JSONL format with input/output pairs). System validates format, checks for PII (optional), and estimates training cost based on dataset size, model size, and selected method (LoRA vs full). Stores dataset in S3 with encryption at rest.',
                    },
                    {
                      title: 'Job Scheduling',
                      desc: <>Fine-tuning orchestrator selects optimal GPU type based on model size and method. LoRA for 7B fits on 1x A100; full FT for 70B needs 8x H100. Job enters a priority queue. Users on paid plans get priority over free-tier users. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> custom resource (TrainingJob CRD) manages the pod lifecycle.</>,
                    },
                    {
                      title: 'Training with Checkpointing',
                      desc: 'Training begins with automatic checkpointing every N steps (default: every 500 steps). Checkpoints saved to S3. If the node fails or spot instance is reclaimed, the job resumes from the last checkpoint. User can monitor loss curves and validation metrics in real-time via the dashboard.',
                    },
                    {
                      title: 'Evaluation and Publishing',
                      desc: 'After training, the system runs automated evaluation on a held-out validation set. Results are compared against the base model to quantify improvement. User can publish the fine-tuned model to the registry (public or private) or discard it. Published models include lineage linking back to the base model and training dataset.',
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
                    <strong>Spot Instance Strategy</strong>
                    <br />
                    Training jobs are ideal for spot instances (70-90% cheaper than on-demand). The key is
                    aggressive checkpointing. If a spot instance is reclaimed with 2-minute warning, the
                    orchestrator saves a checkpoint and re-queues the job. With checkpoints every 500 steps
                    (~10 minutes of training), at most 10 minutes of work is lost. At $2/hr spot vs $10/hr
                    on-demand for A100s, this saves 80% on training costs -- directly passed to users as
                    lower prices.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BILLING & USAGE METERING ============ */}
          <section id="billing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Deep Dive 5: Billing and Usage Metering
                </h2>
                <p>
                  Billing in an AI marketplace is more complex than typical SaaS. Usage is measured in multiple
                  dimensions: per-token (LLMs), per-request (classification models), per-GPU-second (training),
                  and per-GB (model storage and downloads). Revenue must be split between the platform and model
                  publishers. Any metering error directly impacts trust and revenue.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pricing Models
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pricing Model</th>
                        <th>Unit</th>
                        <th>Example Price</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Token</td>
                        <td>1M input/output tokens</td>
                        <td>$0.15 / $0.60 per 1M tokens</td>
                        <td>LLMs (GPT-style, Llama, Mistral). Input cheaper than output because generation is more GPU-intensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Request</td>
                        <td>1,000 requests</td>
                        <td>$0.01 - $0.10 per 1K requests</td>
                        <td>Classification, embeddings, and fixed-output models. Simpler to meter than tokens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-GPU-Second</td>
                        <td>GPU-seconds consumed</td>
                        <td>$0.0008 - $0.008 per GPU-second</td>
                        <td>Fine-tuning and long-running batch inference. Most transparent for compute-heavy tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Subscription</td>
                        <td>Monthly flat fee</td>
                        <td>$9 / $49 / $199 per month</td>
                        <td>Includes a quota of requests/tokens. Overages billed at per-unit rate. Provides predictable revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>GB per month</td>
                        <td>$0.02 - $0.05 per GB/month</td>
                        <td>Private model hosting. Free for public models (platform absorbs cost as investment in ecosystem).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Metering Pipeline Architecture
                </h3>
                <p>
                  The metering pipeline must guarantee <strong>exactly-once counting</strong>. Losing events
                  means under-billing (revenue loss). Counting events twice means over-billing (trust loss).
                  The pipeline uses <TechTooltip techId="kafka">Kafka</TechTooltip> with idempotent producers
                  and transactional consumers.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Event Emission (Inference Node)',
                      desc: 'After each inference request completes, the serving container publishes a UsageEvent to Kafka with: request_id (UUID), model_id, user_id, input_tokens, output_tokens, gpu_time_ms, timestamp. The request_id enables idempotent deduplication downstream. Events are batched and sent every 100ms to reduce Kafka producer overhead.',
                    },
                    {
                      title: 'Stream Processing (Aggregation)',
                      desc: 'A Kafka Streams application consumes events and aggregates them into 1-minute windows per (user_id, model_id). Window aggregates: total_tokens, total_requests, total_gpu_seconds. Aggregates are written to a billing_usage table in PostgreSQL with upsert semantics. This reduces the write volume from 1B events/day to ~100M aggregated records/day.',
                    },
                    {
                      title: 'Real-Time Balance Check',
                      desc: <>For prepaid users, the system checks balance before allowing inference. A <TechTooltip techId="redis">Redis</TechTooltip> counter tracks remaining balance with atomic DECRBY operations. If balance hits zero, requests return HTTP 402 (Payment Required). Redis is eventually consistent with the billing DB but accurate enough for real-time gating (reconciled every minute).</>,
                    },
                    {
                      title: 'Invoice Generation (Monthly)',
                      desc: 'At month end, a batch job aggregates all usage records per user, applies pricing tiers and discounts, calculates revenue share for model publishers (typically 70/30 or 80/20 split), and generates invoices. Invoices are stored in PostgreSQL with immutable audit trail. Stripe handles payment processing.',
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
                    <strong>Revenue Share Economics</strong>
                    <br />
                    When user A runs inference on model B published by developer C, the $0.001 per request
                    is split: platform keeps 20-30% ($0.0002-0.0003) and developer C receives 70-80%
                    ($0.0007-0.0008). This incentivizes developers to publish high-quality models. Popular
                    model publishers with 1M+ daily requests earn $500-800/day passively. The platform profits
                    from aggregate volume across 500K models.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECURITY & ACCESS CONTROL ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Deep Dive 6: Security and Access Control
                </h2>
                <p>
                  ML model marketplaces face unique security challenges. Model files can contain arbitrary
                  executable code (pickle deserialization attacks). GPU nodes process sensitive user data.
                  API keys must support fine-grained permissions at the organization level. The attack surface
                  is large and the consequences of a breach are severe.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Security Scanning
                </h3>
                <p>
                  The most critical security feature: every uploaded model is scanned before publication.
                  PyTorch's default serialization format (pickle) allows arbitrary code execution on load.
                  A malicious model file could contain code that steals API keys, exfiltrates training data,
                  or installs a cryptocurrency miner on GPU nodes.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Threat</th>
                        <th>Attack Vector</th>
                        <th>Mitigation</th>
                        <th>Detection Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pickle Exploit</td>
                        <td>Malicious __reduce__ in .pt/.pkl files executes arbitrary Python on model load</td>
                        <td>Mandate safetensors format (no executable code). Scan pickles with picklescan. Sandbox loading in gVisor containers.</td>
                        <td style={{ color: '#10b981' }}>99%+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weight Poisoning</td>
                        <td>Model weights modified to produce harmful outputs for specific inputs (backdoor)</td>
                        <td>Automated benchmark evaluation on known test sets. Anomaly detection on weight distributions. Community reporting.</td>
                        <td style={{ color: '#f59e0b' }}>70-80%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Exfiltration</td>
                        <td>Model serving code phones home with user input data</td>
                        <td>Network isolation for inference containers (no outbound internet). Egress firewall allows only internal services.</td>
                        <td style={{ color: '#10b981' }}>99%+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resource Exhaustion</td>
                        <td>Malicious model claims 1GB but actually needs 80GB VRAM, crashing the GPU node</td>
                        <td>Resource limits enforced by Kubernetes cgroups. VRAM monitoring with OOM kill for exceeding containers.</td>
                        <td style={{ color: '#10b981' }}>95%+</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  API Key and Access Control Architecture
                </h3>
                <p>
                  The platform supports three levels of access control: individual API keys, team-level
                  permissions within organizations, and model-level visibility (public, private, gated).
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔑',
                      title: 'API Key Management',
                      desc: 'Users can create multiple API keys with different permissions (read-only, inference-only, admin). Keys are hashed with bcrypt and stored in PostgreSQL. The raw key is shown only once at creation. Keys support expiration dates and IP allowlists. Rotated keys have a 24-hour grace period where both old and new keys work.',
                    },
                    {
                      icon: '👥',
                      title: 'Organization Permissions (RBAC)',
                      desc: 'Organizations have roles: Owner (full control), Admin (manage members, billing), Developer (publish models, run inference), Viewer (read-only). Role-based access control is enforced at the API gateway. Permissions are cached in Redis with 5-minute TTL to avoid hitting PostgreSQL on every request.',
                    },
                    {
                      icon: '🚪',
                      title: 'Gated Model Access',
                      desc: 'Model publishers can require users to accept a license agreement before accessing a model. The user clicks "Accept" on the model page, and the system records the acceptance. Subsequent API calls check the acceptance record. This enables compliance with model licenses (e.g., Llama license requires agreeing to acceptable use policy).',
                    },
                    {
                      icon: '🛡️',
                      title: 'Inference Data Isolation',
                      desc: <>User input data sent for inference is processed in ephemeral containers. Data is never written to persistent storage on GPU nodes. Containers are destroyed after inference completes. Network policies (enforced by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> NetworkPolicy) prevent cross-tenant data access.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Safetensors Over Pickle</strong>
                    <br />
                    The safetensors format (created by <TechTooltip techId="huggingface">Hugging Face</TechTooltip>)
                    stores tensors in a flat binary format with a JSON header. No executable code, no
                    deserialization exploits. Loading is also 3-5x faster than pickle because it supports
                    memory-mapped I/O (mmap) -- the OS loads tensor data directly from disk to GPU without
                    copying through CPU memory. This is both a security improvement and a performance win.
                    The marketplace should offer incentives (better search ranking, "Verified Safe" badge) for
                    models that use safetensors exclusively.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE DESIGN ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Design
                </h2>
                <p>
                  The database design uses a <strong>polyglot persistence strategy</strong>. Each data store
                  is chosen for its specific access pattern. The core transactional data lives in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, model metadata documents in{' '}
                  <TechTooltip techId="mongodb">MongoDB</TechTooltip>, model weights in{' '}
                  <TechTooltip techId="s3">S3</TechTooltip>, and search indices in{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Schema (PostgreSQL)
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Users and Organizations
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username        VARCHAR(64) UNIQUE NOT NULL,
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   VARCHAR(255) NOT NULL,
    org_id          UUID REFERENCES organizations(id),
    role            VARCHAR(20) DEFAULT 'developer',
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE organizations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(128) UNIQUE NOT NULL,
    plan            VARCHAR(20) DEFAULT 'free',  -- free, pro, enterprise
    billing_email   VARCHAR(255),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Model Registry
CREATE TABLE models (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_id          UUID REFERENCES organizations(id),
    name            VARCHAR(256) NOT NULL,       -- e.g., "llama-3-8b-instruct"
    full_name       VARCHAR(512) UNIQUE NOT NULL, -- e.g., "meta-llama/llama-3-8b-instruct"
    task            VARCHAR(64) NOT NULL,         -- text-generation, image-classification
    framework       VARCHAR(32) NOT NULL,         -- pytorch, tensorflow, jax
    license         VARCHAR(64),
    visibility      VARCHAR(16) DEFAULT 'public', -- public, private, gated
    downloads_total BIGINT DEFAULT 0,
    downloads_30d   INTEGER DEFAULT 0,
    likes           INTEGER DEFAULT 0,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE model_versions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_id        UUID REFERENCES models(id),
    version_tag     VARCHAR(64) NOT NULL,         -- v1.0, main, dev
    commit_sha      VARCHAR(40) NOT NULL,
    weight_size_bytes BIGINT NOT NULL,
    s3_prefix       VARCHAR(512) NOT NULL,        -- s3://models/{hash}/
    parent_model_id UUID REFERENCES models(id),   -- lineage: fine-tuned from
    status          VARCHAR(20) DEFAULT 'scanning', -- scanning, published, failed
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(model_id, version_tag)
);

-- API Keys
CREATE TABLE api_keys (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id),
    key_hash        VARCHAR(255) NOT NULL,
    name            VARCHAR(128),
    permissions     JSONB DEFAULT '["inference"]',
    rate_limit      INTEGER DEFAULT 1000,        -- requests per minute
    expires_at      TIMESTAMPTZ,
    last_used_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Usage and Billing
CREATE TABLE usage_records (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id),
    model_id        UUID REFERENCES models(id),
    period_start    TIMESTAMPTZ NOT NULL,
    period_end      TIMESTAMPTZ NOT NULL,
    total_requests  BIGINT DEFAULT 0,
    total_input_tokens  BIGINT DEFAULT 0,
    total_output_tokens BIGINT DEFAULT 0,
    total_gpu_seconds   DECIMAL(12,3) DEFAULT 0,
    cost_usd        DECIMAL(10,4) DEFAULT 0,
    UNIQUE(user_id, model_id, period_start)
);

-- Indexes for common access patterns
CREATE INDEX idx_models_task ON models(task);
CREATE INDEX idx_models_org ON models(org_id);
CREATE INDEX idx_models_updated ON models(updated_at DESC);
CREATE INDEX idx_usage_user_period ON usage_records(user_id, period_start);
CREATE INDEX idx_versions_model ON model_versions(model_id, created_at DESC);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Database Choice Rationale
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Database</th>
                        <th>Access Pattern</th>
                        <th>Why This Database?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Users, Orgs, API Keys</td>
                        <td><code>PostgreSQL</code></td>
                        <td>CRUD, auth lookups, RBAC queries</td>
                        <td>Strong consistency required. Password changes must be immediately effective. API key rotation must atomically invalidate old keys. ACID transactions are non-negotiable for auth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Metadata</td>
                        <td><code>PostgreSQL + MongoDB</code></td>
                        <td>Structured fields in PG, flexible model cards in Mongo</td>
                        <td>Model cards have variable schema (some have 5 benchmark scores, others have 50). MongoDB handles schemaless documents well. Core relational data (ownership, licensing) stays in PostgreSQL for JOIN capability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Weights</td>
                        <td><code>S3 + Git LFS</code></td>
                        <td>Write once, read many, content-addressed</td>
                        <td>Weights are immutable binary blobs up to 1TB. S3 provides unlimited storage, 11-nines durability, and native CDN integration. Git LFS adds versioning semantics on top.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search, faceted filtering, custom scoring</td>
                        <td>PostgreSQL full-text search cannot handle the complex ranking formula (text relevance x downloads x recency x benchmarks). Elasticsearch supports function_score queries natively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Usage Events</td>
                        <td><code>Kafka + PostgreSQL</code></td>
                        <td>High-throughput writes, aggregated reads</td>
                        <td>Raw events go to Kafka (1B/day throughput). Aggregated usage records written to PostgreSQL for billing queries. Kafka provides durability and exactly-once semantics.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Metrics</td>
                        <td><code>Prometheus + Time-Series DB</code></td>
                        <td>High-frequency writes, time-range queries</td>
                        <td>GPU utilization, VRAM usage, and inference latency are time-series data sampled every 15 seconds. Prometheus is purpose-built for this. Long-term storage uses Thanos or Cortex for retention beyond 2 weeks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not a Single Database?</strong>
                    <br />
                    The data access patterns are too diverse. Model weights need blob storage (S3). Search needs
                    inverted indexes (Elasticsearch). Usage events need high-throughput append (Kafka). Auth needs
                    ACID transactions (PostgreSQL). GPU metrics need time-series optimization (Prometheus). Using
                    PostgreSQL for everything would mean storing 1PB of model weights in a relational database
                    (absurd) or building a search engine on top of B-tree indexes (painfully slow). Polyglot
                    persistence is the only viable approach at this scale.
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
                  The API is the primary interface for the entire platform. Every model upload, discovery query,
                  inference request, and billing check flows through it. We use <strong>RESTful conventions</strong> for
                  CRUD operations and <strong>Server-Sent Events (SSE)</strong> for streaming LLM outputs.
                  All endpoints are versioned (<code>/api/v1/</code>) and authenticated via Bearer token.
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
                        <td><code>/api/v1/models</code></td>
                        <td>Register a new model</td>
                        <td>Creates the model record and returns an upload URL. Actual weights are uploaded separately via presigned S3 URL to avoid proxying large files through the API server.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/models?task=...&sort=...</code></td>
                        <td>Search and discover models</td>
                        <td>Routed to Elasticsearch. Supports faceted filtering (task, framework, license), sorting (downloads, trending, recent), and cursor-based pagination.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/models/:id/inference</code></td>
                        <td>Run inference on a model</td>
                        <td>Synchronous for fast models (&lt;5s). Returns streaming SSE for LLMs. Routes to GPU data plane via the inference router. Includes input/output token counts in response headers for transparency.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/fine-tune</code></td>
                        <td>Start a fine-tuning job</td>
                        <td>Returns immediately with job_id. Client polls GET /fine-tune/:job_id for status. Long-running jobs use webhooks for completion notification. Cost estimate included in the 202 response.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/usage?period=...</code></td>
                        <td>Get usage and billing data</td>
                        <td>Returns aggregated usage by model, time period, and cost. Supports daily, weekly, and monthly granularity. Used by dashboards and for budget alerts.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/api-keys</code></td>
                        <td>Create a new API key</td>
                        <td>Returns the raw key only once. Subsequent reads show only the last 4 characters. Supports scoped permissions (inference-only, read-only, admin).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Inference API Response Example (Streaming LLM)
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HTTP Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /api/v1/models/meta-llama/llama-3-8b-instruct/inference HTTP/1.1
Authorization: Bearer hf_aBcDeFgHiJkLmNoPqRsTuVwXyZ
Content-Type: application/json

{
  "inputs": "Explain the CAP theorem in 3 sentences.",
  "parameters": {
    "max_new_tokens": 256,
    "temperature": 0.7,
    "top_p": 0.9,
    "stream": true
  }
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SSE Response (Streaming)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`HTTP/1.1 200 OK
Content-Type: text/event-stream
X-Request-Id: req_7f3a2b1c
X-Model-Version: v1.2.0

data: {"token": "The", "logprob": -0.12}

data: {"token": " CAP", "logprob": -0.08}

data: {"token": " theorem", "logprob": -0.05}

data: {"token": " states", "logprob": -0.15}

...

data: {"token": "", "finish_reason": "stop", "usage": {"input_tokens": 12, "output_tokens": 87, "total_tokens": 99, "inference_time_ms": 1842}}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Server-Sent Events (Not WebSocket) for Streaming</strong>
                    <br />
                    LLM inference is unidirectional: client sends one request, server streams many tokens back.
                    SSE is designed for exactly this pattern. WebSocket adds bidirectional complexity that is not
                    needed. SSE also works natively with HTTP/2 multiplexing, CDN caching proxies, and standard
                    load balancers. WebSocket requires protocol upgrades that some proxies and firewalls block.
                    The only case for WebSocket is if the client needs to cancel mid-stream -- but this is
                    handled by simply closing the SSE connection.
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
                  A senior engineer does not just design a system -- they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if a model goes viral overnight?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Exhaustion</td>
                        <td>A viral model (e.g., new Llama release) gets 100x normal traffic overnight. GPU fleet cannot scale fast enough.</td>
                        <td>Request queuing with priority (paid users first). Pre-warm popular models on standby GPUs. Use spot instances for burst capacity. Return HTTP 503 with Retry-After header for overflow.</td>
                        <td>All inference requests timeout. Paying customers get degraded service alongside free users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Thundering Herd</td>
                        <td>1000 users request the same cold model simultaneously. System tries to load 1000 copies of a 14GB model.</td>
                        <td>Request coalescing: first request triggers model load, subsequent requests queue behind it. Only one copy loads. All queued requests served from the single loaded instance.</td>
                        <td>NVMe bandwidth saturated loading the same model 1000 times. All 1000 users timeout.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag (Billing)</td>
                        <td>Usage event volume spikes during peak hours. Billing aggregation consumers fall behind.</td>
                        <td>Auto-scale Kafka consumer instances based on lag metric. Partition by user_id for parallelism. Real-time balance checks use Redis (eventual consistency acceptable for a few minutes).</td>
                        <td>Billing records are delayed. Users exceed quotas before being cut off. Revenue reconciliation errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Egress Cost Explosion</td>
                        <td>A popular new model gets 1M downloads in a day. Each download is 14GB. Total: 14PB of S3 egress at $0.09/GB = $1.26M in one day.</td>
                        <td>CDN caching (CloudFront) reduces origin fetches by 95%+. P2P distribution (BitTorrent-style) for very large models. Rate limit downloads for free-tier users.</td>
                        <td>S3 egress bill exceeds monthly revenue. Platform loses money on every download.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VRAM Fragmentation</td>
                        <td>Small models (500MB) and large models (40GB) share GPUs. After many load/unload cycles, VRAM is fragmented and cannot fit a contiguous 40GB allocation.</td>
                        <td>Dedicated GPU pools by model size tier (small: T4, medium: A10, large: A100, XL: H100). Periodic VRAM defragmentation during low-traffic windows.</td>
                        <td>Large model loads fail despite sufficient total free VRAM. Error rates spike for large models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index Staleness</td>
                        <td>New model published but not yet indexed in Elasticsearch. Publisher complains model is invisible.</td>
                        <td>Near-real-time indexing via Kafka (publish event triggers index update within 5 seconds). Dedicated Elasticsearch refresh interval of 1 second for the models index.</td>
                        <td>Newly published models invisible in search for minutes. Publishers lose trust.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks demonstrates you understand ML infrastructure.
                    Say: "The biggest risk in this design is the thundering herd on cold model loads. Here is how
                    I would implement request coalescing..." This instantly signals that you have worked with
                    real GPU serving systems.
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
                  making the "right" choice -- it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm pool (not pure serverless)</td>
                        <td>2-8s cold start instead of 30-120s. Better user experience.</td>
                        <td>Always-on GPU cost for warm models. NVMe storage cost on every GPU node.</td>
                        <td>Users will not wait 2 minutes for inference. A 2-minute cold start means 80% of users abandon the request. The warm pool cost is recouped by retaining users who would otherwise leave.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safetensors mandate</td>
                        <td>Eliminates pickle-based attacks. Faster model loading via mmap.</td>
                        <td>Rejects legacy models that only have .pt/.pkl formats. Publisher friction.</td>
                        <td>Security is non-negotiable for a platform that runs arbitrary model code. A single malicious model could compromise GPU nodes serving other customers. Provide a conversion tool to reduce friction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka for billing events</td>
                        <td>Exactly-once metering. Durable event log. Async decoupling.</td>
                        <td>Operational complexity of running Kafka. 1-2 minute delay in billing visibility.</td>
                        <td>Missing billing events means lost revenue. At 1B events/day, even 0.01% loss rate is 100K missed charges. Kafka provides durability that no in-memory system can match. The 1-2 minute delay is invisible to users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-addressable storage</td>
                        <td>Deduplication saves 100x storage for fine-tuned model variants.</td>
                        <td>Complexity in garbage collection (must track references before deleting blobs).</td>
                        <td>Without deduplication, 10K LoRA fine-tunes of Llama 3 would consume 140TB instead of 1TB. The 140x storage saving far outweighs the reference-counting complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Split control/data plane</td>
                        <td>Independent scaling. CPU and GPU resources sized independently.</td>
                        <td>Network latency between planes. More complex deployment. Two separate Kubernetes clusters to manage.</td>
                        <td>A monolithic approach would require every marketplace web server to have GPU drivers. During a product launch, scaling the web UI to 200 instances would also scale 200 GPU instances -- a $6K/hr waste. The split saves millions annually.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA over full fine-tuning (default)</td>
                        <td>10-50x cheaper training. Fits on a single GPU. Composable adapters.</td>
                        <td>5-15% quality gap versus full fine-tuning for large domain shifts.</td>
                        <td>90% of fine-tuning use cases (custom chatbots, domain adaptation) do not need the marginal quality improvement of full FT. Offer full FT as a premium option but default to LoRA to keep costs accessible.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>GPU Cost: The Elephant in the Room</strong>
                    <br />
                    The single biggest business risk is GPU cost. At 55,556 GPU-hours/day, even spot pricing
                    adds up to $40M+/year. The platform must achieve &gt;60% GPU utilization to be profitable.
                    Below 40%, the business loses money on every inference request. This is why model batching,
                    GPU sharing, and intelligent scheduling are not optimizations -- they are existential
                    requirements. <TechTooltip techId="prometheus">Prometheus</TechTooltip> dashboards showing
                    per-model GPU utilization should be the most-watched metrics in the company, displayed on{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> screens in every engineering office.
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
                  <li><span>1.</span>"Scaling the Hugging Face Hub to 500K Models" - Hugging Face Engineering Blog</li>
                  <li><span>2.</span>"Efficient Memory Management for Large Language Model Serving with PagedAttention" - vLLM Paper (UC Berkeley)</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters on stream processing and exactly-once semantics</li>
                  <li><span>4.</span>"LoRA: Low-Rank Adaptation of Large Language Models" - Hu et al., Microsoft Research</li>
                  <li><span>5.</span>"Safetensors: A Simple, Safe and Fast Tensor Serialization Format" - Hugging Face</li>
                  <li><span>6.</span>"NVIDIA Triton Inference Server Architecture" - NVIDIA Developer Documentation</li>
                  <li><span>7.</span>"MLOps: Continuous Delivery for Machine Learning" - Google Cloud Architecture Center</li>
                  <li><span>8.</span>"Building Machine Learning Pipelines" by Hannes Hapke and Catherine Nelson (O'Reilly)</li>
                  <li><span>9.</span>"Model Cards for Model Reporting" - Mitchell et al., Google Research</li>
                  <li><span>10.</span>"Kubernetes GPU Scheduling: Best Practices" - NVIDIA and Google (KubeCon 2024)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'huggingface', name: 'Hugging Face', icon: '🤗' },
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

export default AIModelMarketplace;
