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
  { id: 'model-serving', label: 'Embedding Model Serving' },
  { id: 'multi-modal', label: 'Multi-Modal Embedding' },
  { id: 'caching', label: 'Caching Strategy' },
  { id: 'api', label: 'API Design & Rate Limiting' },
  { id: 'versioning', label: 'Model Versioning & Migration' },
  { id: 'quality', label: 'Quality Monitoring & Drift' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RealTimeEmbeddingService() {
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
            <h1 className="problem-detail__title">Design a Real-Time Embedding Service</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Google, Cohere, Pinecone, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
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
                    <span className="summary-box__item-value">Design a low-latency, high-throughput service that generates vector embeddings in real time for text, images, and audio</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K+ requests/sec, sub-100ms p99 latency, 50B+ embeddings generated daily</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU resource management, multi-modal support, semantic caching, model versioning, drift detection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">GPU clusters, PyTorch/TensorFlow, Redis, Kafka, gRPC, Kubernetes, Pinecone/Weaviate</span>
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
                  An embedding service converts unstructured data — text, images, audio, or video — into
                  dense numerical vectors (embeddings) that capture semantic meaning. These vectors power
                  virtually every modern AI application: semantic search, recommendation engines, retrieval-augmented
                  generation (RAG), anomaly detection, and clustering.
                </p>
                <p>
                  Companies like OpenAI, Google, and Cohere expose embedding APIs that serve{' '}
                  <strong>billions of requests daily</strong>. OpenAI alone processes over{' '}
                  <strong>50 billion embedding tokens per day</strong> across its API. Google Vertex AI
                  generates embeddings for search, ads ranking, and YouTube recommendations at a scale
                  that dwarfs most public APIs. <TechTooltip techId="pinecone">Pinecone</TechTooltip> and{' '}
                  <TechTooltip techId="weaviate">Weaviate</TechTooltip> depend on fast embedding generation
                  as the critical upstream dependency for their vector databases.
                </p>
                <p>
                  Designing a real-time embedding service is one of the most technically demanding system
                  design problems at AI-native companies. It tests your understanding of GPU resource management,
                  ML model serving, caching strategies for high-dimensional vectors, API design for batch
                  and streaming workloads, and the unique challenges of model versioning when downstream
                  systems depend on embedding consistency.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by asking your interviewer: "What modalities do we need to support — text only,
                    or multi-modal? What is the target latency SLA? Are embeddings used for real-time
                    search or batch processing?" These questions immediately demonstrate you understand
                    that embedding services have vastly different designs depending on the use case.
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
                  architecture from first principles</strong>. Here is the exact mental model for reasoning
                  about an embedding service, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about GPUs or caching, ask: <strong>what does the system actually do?</strong>{' '}
                  Strip away the ML jargon and reduce it to fundamental operations. A real-time embedding
                  service does three things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest:</strong> Accept raw input data (text strings, image bytes, audio samples) via API.</li>
                  <li><strong>Transform:</strong> Pass input through a neural network model to produce a fixed-size dense vector.</li>
                  <li><strong>Serve:</strong> Return the embedding vector to the caller with low latency and high reliability.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>compute-bound bottleneck</strong>. Unlike typical web
                  services that are I/O-bound (waiting on databases), embedding generation is GPU-compute-bound.
                  The neural network forward pass dominates latency. This single observation drives the entire
                  architecture toward GPU optimization, batching strategies, and aggressive caching.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you say "This is a compute-bound system, not I/O-bound, so
                    our optimization strategies differ fundamentally from a typical web service," they know
                    you understand the unique challenge of ML serving systems.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to know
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Resource Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>GPUs are expensive and scarce. A single A100 costs $2-3/hour. Must maximize utilization through batching, but batching adds latency. The tension between throughput and latency is the core design challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Versioning</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Changing the embedding model changes the vector space. All existing embeddings become incompatible. Must support multiple model versions simultaneously and coordinate re-embedding of billions of stored vectors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Caching</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Exact-match caching is trivial but has low hit rates. Semantically similar inputs produce nearly identical embeddings — can we exploit this without sacrificing accuracy? Requires approximate matching in the cache key space.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Modal Support</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Text, image, and audio have different preprocessing pipelines, model architectures, and latency profiles. Cross-modal embeddings (text-to-image similarity) add another layer of complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Monitoring</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Embedding drift is silent. Unlike a 500 error, degraded embedding quality does not trigger alerts unless you specifically measure it. Must detect distribution shifts in real time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API and Rate Limiting</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood patterns. Standard token bucket with per-customer quotas. The interesting part is batch vs. streaming endpoint design.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU resource management is the hardest problem. This is where
                  60% of our design effort should go. An interviewer will probe your batching strategy,
                  GPU sharing approach, and how you handle variable-length inputs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10K+ embedding requests/sec</strong> — A single GPU can process approximately
                    500-2000 requests/sec depending on model size and batch size. We need at minimum
                    5-20 GPUs for the inference pool alone, plus redundancy.
                  </li>
                  <li>
                    <strong>Sub-100ms p99 latency</strong> — A single forward pass through a 110M parameter
                    model takes 5-15ms on an A100. But request queuing, tokenization, padding, network
                    transfer, and response serialization add overhead. Every millisecond counts.
                  </li>
                  <li>
                    <strong>Multiple model sizes (384 to 3072 dimensions)</strong> — Different use cases need
                    different models. Search may use 384-dim for speed; RAG may use 1536-dim for accuracy.
                    Each model consumes GPU memory. An A100 has 80GB — fitting multiple large models
                    requires careful memory management.
                  </li>
                  <li>
                    <strong>99.99% availability</strong> — At 10K QPS, even 0.01% downtime means 86 failed
                    requests per second during an outage. GPU hardware failures are more common than
                    CPU server failures. Redundancy is not optional.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    GPU clusters instead of CPU inference not because GPUs are "better" — but because
                    a transformer forward pass is a massive matrix multiplication, and GPUs have 10,000+
                    cores optimized for parallel matrix operations. A CPU would take 200ms per request;
                    a GPU takes 10ms. The physics of the computation forced the choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic Model Server</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A single service handling API, preprocessing, inference, and caching cannot scale GPU and CPU components independently. Tokenization is CPU-bound; inference is GPU-bound. Coupling them wastes expensive GPU resources on CPU work.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless (Lambda-style)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>GPU cold starts take 10-30 seconds (loading model weights into GPU memory). Serverless is designed for stateless, fast-starting functions. ML models are the opposite — large state (weights) that must persist in GPU memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices with Dedicated GPU Pool</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Separate API gateway, preprocessing, inference, and caching into independent services. The GPU inference pool scales based on GPU utilization; the API layer scales based on request count. Each component evolves independently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The microservices approach with a dedicated GPU pool is not chosen
                  because microservices are trendy. It is chosen because GPU and CPU workloads have fundamentally
                  different scaling characteristics. GPU instances cost 10-50x more than CPU instances. Running
                  tokenization on a $30/hour A100 GPU node when a $0.50/hour CPU node would suffice is a direct
                  waste of money. Separating them lets us right-size each resource pool.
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
                      desc: 'Draw the boxes and arrows. Identify services: API gateway, batch processor, GPU inference pool, cache layer, model registry, quality monitor. Data flows request-to-response.',
                    },
                    {
                      title: 'Deep-Dive GPU Serving',
                      desc: 'Zoom into the inference pool. Design batching strategy, GPU memory management, model loading, and request scheduling. This is where you prove depth.',
                    },
                    {
                      title: 'Caching & Deduplication',
                      desc: 'Design the multi-tier cache: exact-match hash cache, semantic dedup layer, and embedding result cache. Calculate hit rates and memory requirements.',
                    },
                    {
                      title: 'API Design & Rate Limiting',
                      desc: 'Define single, batch, and streaming endpoints. Token-based rate limiting. Model version headers. Error handling for GPU OOM and queue overflow.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the GPU pool have enough capacity? Does the Redis cache fit in memory? Can Kafka handle the throughput for async batch jobs? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "use NVIDIA Triton Inference Server" without explaining
                    why. Without understanding the batching-latency tradeoff and GPU memory constraints,
                    you cannot justify any technology choice. The thought process above ensures every
                    component in your diagram exists for a reason you can articulate.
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
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Generate embeddings for text inputs (1 to 8192 tokens)</li>
                      <li>Generate embeddings for image inputs (JPEG, PNG, WebP up to 20MB)</li>
                      <li>Generate embeddings for audio inputs (WAV, MP3 up to 25MB)</li>
                      <li>Support single-input and batch-input API endpoints</li>
                      <li>Support multiple embedding models with configurable dimensions (384, 768, 1024, 1536, 3072)</li>
                      <li>Support cross-modal embeddings (text and image in same vector space)</li>
                      <li>Return normalized embedding vectors with optional dimensionality reduction</li>
                      <li>Provide model version selection via API parameters</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-100ms p99 latency for single text embeddings</li>
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Support 10K+ requests per second sustained throughput</li>
                      <li>Horizontally scalable GPU inference pool</li>
                      <li>Graceful degradation under load (queue overflow returns 429, not 500)</li>
                      <li>Zero-downtime model version upgrades</li>
                      <li>Embedding consistency (same input + same model = same output)</li>
                      <li>Cost-efficient GPU utilization (target greater than 80% utilization)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-100ms p99 latency"</strong> — This constraint eliminates naive batching strategies.
                    If we batch requests and wait for the batch to fill (say, 100ms timeout), we have already
                    consumed the entire latency budget before the GPU even starts computing. We need adaptive
                    batching that dynamically adjusts batch size and wait time based on current load.
                    <br /><br />
                    <strong>"Embedding consistency"</strong> — The same text must always produce the exact same
                    vector. This means we cannot use non-deterministic GPU operations (some CUDA kernels are
                    non-deterministic by default for performance). We must set deterministic mode flags, which
                    reduces GPU throughput by 5-10% — a trade-off we accept.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core embedding service: model serving, caching, API design,
                    and quality monitoring. We will not cover the vector database that stores the embeddings
                    downstream, nor the training pipeline that produces the models. We will note how they
                    integrate at the boundary.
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
                  <strong> the mechanism by which we determine GPU fleet size, cache capacity, and bandwidth requirements</strong>.
                  Each number below directly constrains technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Requests/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50B+</div>
                    <div className="estimation-card__label">Tokens/day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;100ms</div>
                    <div className="estimation-card__label">P99 Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">99.99%</div>
                    <div className="estimation-card__label">Availability</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average Tokens per Request</td>
                        <td>Typical text: 50-500 tokens</td>
                        <td><code>~256 tokens avg</code></td>
                        <td>Padding to max length wastes GPU compute. Dynamic batching with variable-length padding is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Throughput (text, batch=32)</td>
                        <td>A100: ~1500 req/s for 384-dim model</td>
                        <td><code>~1,500 req/s/GPU</code></td>
                        <td>At 10K QPS, we need minimum 7 GPUs. With 2x redundancy and headroom, target 16-20 GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Throughput (text, batch=32)</td>
                        <td>A100: ~400 req/s for 1536-dim model</td>
                        <td><code>~400 req/s/GPU</code></td>
                        <td>Larger models are 3-4x slower. Fleet must be sized for the model mix, not just the fastest model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency per Token (384-dim)</td>
                        <td>Forward pass: ~5ms for 256 tokens</td>
                        <td><code>~0.02ms/token</code></td>
                        <td>Tokenization and network overhead dominate for short texts. GPU compute becomes bottleneck only for longer inputs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per Model</td>
                        <td>110M params x 2 bytes (FP16)</td>
                        <td><code>~220 MB (small), ~2.4 GB (large)</code></td>
                        <td>A100 has 80GB. Can fit 30+ small models or 10+ large models. Multi-model serving on single GPU is viable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Output Size</td>
                        <td>1536 dims x 4 bytes (float32)</td>
                        <td><code>~6 KB per embedding</code></td>
                        <td>10K QPS x 6KB = 60 MB/s egress. Modest bandwidth — not a bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Size (24h window)</td>
                        <td>10K QPS x 86,400s x 30% unique x 6KB</td>
                        <td><code>~1.5 TB</code></td>
                        <td>Fits in a Redis cluster (12-15 nodes at 128GB each). Cache hit rate of 30-50% reduces GPU load significantly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Million Tokens</td>
                        <td>A100 at $2.50/hr, 1500 req/s x 256 tok</td>
                        <td><code>~$0.006 / 1M tokens</code></td>
                        <td>At 50B tokens/day, raw GPU cost is ~$300/day for the small model. Caching and batching reduce this by 30-50%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Utilization Is Everything</strong>
                    GPU time is the dominant cost. At $2.50/hour per A100, a fleet of 20 GPUs costs
                    $1,200/day. If average GPU utilization is 40% (due to poor batching), you are wasting
                    $720/day. The <strong>batching strategy directly impacts the bottom line</strong> more
                    than any other design decision. This is why GPU resource management is the hardest
                    sub-problem.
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
                      title: 'Why a Load Balancer with GPU-Aware Routing?',
                      desc: 'Constraint: 10K QPS must be distributed across GPU nodes, but not all nodes serve all models. A standard round-robin LB would send a text-embedding-3-large request to a node running only text-embedding-3-small. We need content-based routing that inspects the model parameter in the request and routes to the correct GPU pool. This is L7 (application-layer) load balancing.',
                    },
                    {
                      title: 'Why a Dedicated Batch Processor?',
                      desc: 'Constraint: Individual requests arrive asynchronously, but GPUs are most efficient processing batches of 32-128 inputs. The batch processor accumulates incoming requests into micro-batches, waiting up to 5-10ms before dispatching to GPU. Without it, each request gets a batch size of 1, wasting 90% of GPU parallelism. The batch processor is the single most impactful component for cost efficiency.',
                    },
                    {
                      title: 'Why a Model Registry?',
                      desc: 'Constraint: Multiple model versions must coexist. Customers pin to specific versions (e.g., text-embedding-3-small-v2). The model registry tracks which model weights are deployed on which GPU nodes, their health status, and canary deployment percentages. Without it, model updates are a manual, error-prone process that risks breaking downstream applications.',
                    },
                    {
                      title: 'Why Redis for Embedding Cache?',
                      desc: 'Constraint: 30-50% of requests are duplicates or near-duplicates (e.g., the same product descriptions re-embedded hourly). Each cache hit saves 5-15ms of GPU time. At 10K QPS with 40% hit rate, the cache saves 4,000 GPU inferences per second — equivalent to 2-3 GPUs worth of compute. Redis provides sub-millisecond lookups with 1.5TB capacity in a cluster.',
                    },
                    {
                      title: 'Why Kafka for Async Batch Jobs?',
                      desc: 'Constraint: Bulk re-embedding jobs (millions of documents after a model upgrade) cannot go through the real-time API — they would consume the entire GPU fleet and spike latency for real-time users. Kafka decouples batch jobs from real-time traffic. Batch requests are queued in Kafka and processed by a separate consumer group using spare GPU capacity during off-peak hours.',
                    },
                    {
                      title: 'Why gRPC (Not REST) for Internal Communication?',
                      desc: 'Constraint: Embedding vectors are dense float arrays (6KB for 1536 dimensions). JSON serialization of float arrays is 3-4x larger than binary (each float becomes a text string). gRPC with Protocol Buffers transmits embeddings in native binary format, reducing serialization overhead and network bandwidth. For the external API, we still offer REST for developer friendliness.',
                    },
                    {
                      title: 'Why a Quality Monitor?',
                      desc: 'Constraint: Embedding quality degradation is silent. Unlike a crash (which triggers alerts), a model producing subtly worse embeddings does not produce errors — it produces worse search results. The quality monitor continuously samples embedding outputs, checks distribution statistics (mean, variance, cosine similarity to reference set), and alerts on drift. Without it, you discover quality issues from customer complaints days later.',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: GPU nodes fail more often than CPU nodes (thermal throttling, CUDA errors, hardware defects). Kubernetes detects unhealthy GPU pods, drains them, and schedules replacements automatically. It also handles GPU device plugin management, ensuring pods are scheduled only on nodes with available GPU slots. Manual GPU fleet management at 20+ nodes is operationally unsustainable.',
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
                    Notice that we did not start with "let us use Triton Inference Server" or "let us use Redis."
                    We started with constraints (latency, throughput, cost, reliability) and derived the
                    technology choices. This is the difference between a junior engineer who lists technologies
                    and a senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows a layered architecture with a dedicated GPU inference pool at its core. Data flows
                  left-to-right for requests and right-to-left for responses.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 16, border: '1px solid rgba(148,163,184,0.1)' }}>
                    {/* Title */}
                    <text x="550" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Real-Time Embedding Service — High-Level Architecture</text>

                    {/* API Request */}
                    <rect x="20" y="230" width="120" height="60" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="80" y="255" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">API Request</text>
                    <text x="80" y="275" textAnchor="middle" fill="#64748b" fontSize="9">REST / gRPC</text>

                    {/* Arrow: API Request -> Load Balancer */}
                    <line x1="140" y1="260" x2="175" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Load Balancer */}
                    <rect x="180" y="220" width="120" height="80" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="240" y="248" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Load Balancer</text>
                    <text x="240" y="265" textAnchor="middle" fill="#64748b" fontSize="9">GPU-Aware</text>
                    <text x="240" y="280" textAnchor="middle" fill="#64748b" fontSize="9">Routing + Rate</text>
                    <text x="240" y="293" textAnchor="middle" fill="#64748b" fontSize="9">Limiting</text>

                    {/* Arrow: LB -> Embedding Service */}
                    <line x1="300" y1="260" x2="365" y2="260" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowPurple)" />

                    {/* Embedding Service (GPU Pool) - Main Box */}
                    <rect x="370" y="120" width="280" height="280" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6,3" />
                    <text x="510" y="148" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Embedding Service (GPU Pool)</text>

                    {/* Batch Processor inside */}
                    <rect x="390" y="165" width="110" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="445" y="186" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Batch Processor</text>
                    <text x="445" y="200" textAnchor="middle" fill="#64748b" fontSize="8">Dynamic Batching</text>

                    {/* GPU Inference Nodes inside */}
                    <rect x="520" y="165" width="110" height="50" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="575" y="186" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">GPU Inference</text>
                    <text x="575" y="200" textAnchor="middle" fill="#64748b" fontSize="8">A100 / H100 Nodes</text>

                    {/* Arrow: Batch -> GPU */}
                    <line x1="500" y1="190" x2="518" y2="190" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />

                    {/* Model Registry inside */}
                    <rect x="390" y="230" width="110" height="50" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="445" y="251" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Model Registry</text>
                    <text x="445" y="265" textAnchor="middle" fill="#64748b" fontSize="8">Version Control</text>

                    {/* Quality Monitor inside */}
                    <rect x="520" y="230" width="110" height="50" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="575" y="251" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Quality Monitor</text>
                    <text x="575" y="265" textAnchor="middle" fill="#64748b" fontSize="8">Drift Detection</text>

                    {/* Preprocessor inside */}
                    <rect x="390" y="300" width="240" height="42" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                    <text x="510" y="318" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">Preprocessor: Tokenize / Resize / Encode</text>
                    <text x="510" y="333" textAnchor="middle" fill="#64748b" fontSize="8">Text, Image, Audio Pipelines</text>

                    {/* Arrow: Embedding Service -> Cache Layer */}
                    <line x1="650" y1="260" x2="700" y2="260" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />

                    {/* Cache Layer (Redis) */}
                    <rect x="705" y="210" width="130" height="100" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
                    <text x="770" y="240" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Cache Layer</text>
                    <text x="770" y="258" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="600">Redis Cluster</text>
                    <text x="770" y="275" textAnchor="middle" fill="#64748b" fontSize="9">Exact-Match Cache</text>
                    <text x="770" y="290" textAnchor="middle" fill="#64748b" fontSize="9">Semantic Dedup</text>
                    <text x="770" y="305" textAnchor="middle" fill="#64748b" fontSize="9">40% Hit Rate</text>

                    {/* Arrow: Cache -> Response */}
                    <line x1="835" y1="260" x2="885" y2="260" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowRed)" />

                    {/* Response */}
                    <rect x="890" y="230" width="120" height="60" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
                    <text x="950" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Response</text>
                    <text x="950" y="275" textAnchor="middle" fill="#64748b" fontSize="9">Embedding Vector</text>

                    {/* Vector Store Integration - bottom */}
                    <rect x="705" y="360" width="130" height="55" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="770" y="382" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Vector Store</text>
                    <text x="770" y="398" textAnchor="middle" fill="#64748b" fontSize="9">Pinecone / Weaviate</text>
                    <text x="770" y="410" textAnchor="middle" fill="#64748b" fontSize="8">Downstream Integration</text>

                    {/* Arrow: Cache -> Vector Store */}
                    <line x1="770" y1="310" x2="770" y2="358" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowPurple)" />

                    {/* Kafka - async batch path (top) */}
                    <rect x="390" y="55" width="230" height="45" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="505" y="75" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Kafka — Async Batch Queue</text>
                    <text x="505" y="90" textAnchor="middle" fill="#64748b" fontSize="8">Bulk Re-Embedding Jobs / Batch API</text>

                    {/* Arrow: Kafka -> Embedding Service */}
                    <line x1="505" y1="100" x2="505" y2="118" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowYellow)" />

                    {/* Monitoring (bottom right) */}
                    <rect x="890" y="360" width="130" height="55" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="955" y="382" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Prometheus</text>
                    <text x="955" y="398" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">+ Grafana</text>
                    <text x="955" y="410" textAnchor="middle" fill="#64748b" fontSize="8">Metrics / Alerts</text>

                    {/* Arrow: Quality Monitor -> Monitoring */}
                    <path d="M 630 265 Q 760 430 888 385" fill="none" stroke="#06b6d4" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrowCyan)" />

                    {/* Bidirectional arrow: LB <-> Cache (cache-first path) */}
                    <path d="M 280 220 Q 280 140 700 140 Q 750 140 770 208" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowRed)" />
                    <text x="490" y="130" textAnchor="middle" fill="#ef4444" fontSize="8" fontStyle="italic">Cache-first lookup path</text>

                    {/* Legend */}
                    <rect x="20" y="460" width="1060" height="140" rx="10" fill="#0c1222" stroke="rgba(148,163,184,0.15)" strokeWidth="1" />
                    <text x="40" y="485" fill="#94a3b8" fontSize="11" fontWeight="700">FLOW LEGEND</text>

                    <line x1="40" y1="505" x2="80" y2="505" stroke="#3b82f6" strokeWidth="2" />
                    <text x="90" y="509" fill="#94a3b8" fontSize="10">Client Request Path</text>

                    <line x1="40" y1="525" x2="80" y2="525" stroke="#10b981" strokeWidth="2" />
                    <text x="90" y="529" fill="#94a3b8" fontSize="10">GPU Inference Path</text>

                    <line x1="40" y1="545" x2="80" y2="545" stroke="#ef4444" strokeWidth="2" />
                    <text x="90" y="549" fill="#94a3b8" fontSize="10">Cache Path (Redis)</text>

                    <line x1="40" y1="565" x2="80" y2="565" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,3" />
                    <text x="90" y="569" fill="#94a3b8" fontSize="10">Async Batch Path (Kafka)</text>

                    <line x1="40" y1="585" x2="80" y2="585" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="90" y="589" fill="#94a3b8" fontSize="10">Monitoring / Metrics Path</text>

                    {/* Performance Stats in Legend */}
                    <text x="450" y="485" fill="#94a3b8" fontSize="11" fontWeight="700">KEY METRICS</text>
                    <text x="450" y="509" fill="#6ee7b7" fontSize="10">Single text embedding: 8-15ms (p50), 40-90ms (p99)</text>
                    <text x="450" y="529" fill="#6ee7b7" fontSize="10">Batch of 32 texts: 15-30ms total (amortized 0.5-1ms each)</text>
                    <text x="450" y="549" fill="#6ee7b7" fontSize="10">Cache hit: less than 1ms response time</text>
                    <text x="450" y="569" fill="#6ee7b7" fontSize="10">GPU utilization target: 80%+ with adaptive batching</text>
                    <text x="450" y="589" fill="#6ee7b7" fontSize="10">Fleet: 16-20 A100 GPUs across 3 availability zones</text>

                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowCyan" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#06b6d4" />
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
                      title: 'Client Layer (REST + gRPC)',
                      desc: 'External clients use REST for simplicity (curl-friendly, JSON payloads). Internal microservices use gRPC for performance (binary serialization, HTTP/2 multiplexing, bidirectional streaming). Why both? Because developer experience and performance are both requirements, and they conflict. REST wins for DX; gRPC wins for throughput. We serve both through the same load balancer with protocol detection.',
                    },
                    {
                      title: 'Edge Layer (Load Balancer + Rate Limiter)',
                      desc: 'The load balancer inspects the "model" parameter in each request and routes to the correct GPU pool. Rate limiting uses a token bucket per API key, with separate quotas for real-time and batch endpoints. Why rate limit at the edge? Because a single runaway client sending 50K QPS would consume the entire GPU fleet. Rate limiting protects shared resources.',
                    },
                    {
                      title: 'Service Layer (Embedding Service)',
                      desc: 'The core service contains four sub-components: Preprocessor (tokenization, image resizing), Batch Processor (accumulates requests into optimal batch sizes), GPU Inference Engine (runs the forward pass), and Quality Monitor (samples outputs for drift). These are co-located in the same Kubernetes pod to minimize inter-process latency.',
                    },
                    {
                      title: 'Cache Layer (Redis Cluster)',
                      desc: 'Two-tier caching: L1 is exact-match (SHA256 hash of normalized input maps to cached embedding). L2 is semantic dedup (locality-sensitive hashing identifies near-duplicate inputs). Cache hits bypass the GPU entirely, returning in under 1ms. At 40% hit rate, this saves 4 GPUs worth of compute.',
                    },
                    {
                      title: 'Async Layer (Kafka)',
                      desc: 'Bulk embedding jobs (re-embed 10M documents after model upgrade) are submitted to Kafka. A separate consumer group processes them using spare GPU capacity during off-peak hours. This prevents batch jobs from impacting real-time latency. Kafka provides durability — if a consumer crashes, the job resumes from the last committed offset.',
                    },
                    {
                      title: 'Observability Layer (Prometheus + Grafana)',
                      desc: 'Metrics include: GPU utilization per node, batch size distribution, p50/p95/p99 latency per model, cache hit rate, embedding quality scores, model version traffic split. Alerting on: GPU utilization below 50% (wasting money) or above 95% (risking latency spikes), embedding drift score above threshold, error rate above 0.1%.',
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

          {/* ============ EMBEDDING MODEL SERVING ============ */}
          <section id="model-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Embedding Model Serving
                </h2>
                <p>
                  Model serving is the heart of the system. The GPU inference pool must maximize throughput
                  (batch large groups of inputs) while minimizing latency (do not make any single request
                  wait too long). These two goals are in direct tension, and the batching strategy is how
                  we resolve it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Batching: The Core Mechanism
                </h3>
                <p>
                  GPUs achieve peak throughput when processing large batches. A single A100 can process
                  1 embedding in 5ms or 32 embeddings in 15ms — that is a 10x improvement in throughput
                  per input. But naive batching (wait until 32 requests accumulate) adds unpredictable
                  latency. The solution is <strong>adaptive dynamic batching</strong>.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class AdaptiveBatchProcessor:
    def __init__(self, max_batch_size=64, max_wait_ms=10):
        self.queue = asyncio.Queue()
        self.max_batch = max_batch_size
        self.max_wait = max_wait_ms  # Never wait longer than this

    async def process_loop(self):
        while True:
            batch = []
            deadline = time.monotonic() + self.max_wait / 1000

            # Collect requests until batch is full or deadline hit
            while len(batch) < self.max_batch:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    break
                try:
                    request = await asyncio.wait_for(
                        self.queue.get(), timeout=remaining
                    )
                    batch.append(request)
                except asyncio.TimeoutError:
                    break

            if batch:
                # Pad to uniform length, run GPU inference
                embeddings = await self.gpu_inference(batch)
                # Fan out results to individual request futures
                for req, emb in zip(batch, embeddings):
                    req.future.set_result(emb)`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  The key parameters are <code>max_batch_size</code> and <code>max_wait_ms</code>. Under
                  high load (10K QPS), the batch fills to 64 in under 6ms — great throughput, minimal added
                  latency. Under low load (100 QPS), the batch timeout triggers after 10ms with whatever
                  requests have arrived — latency stays bounded at 10ms + inference time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  GPU Sharing: Multi-Model on Single GPU
                </h3>
                <p>
                  Different customers use different models. Running each model on dedicated GPUs wastes
                  resources when traffic is uneven. Instead, we load multiple models onto a single GPU
                  using <strong>CUDA Multi-Process Service (MPS)</strong> or time-sliced sharing.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Dimensions</th>
                        <th>Parameters</th>
                        <th>GPU Memory</th>
                        <th>Latency (batch=32)</th>
                        <th>Throughput</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>text-embedding-3-small</td>
                        <td>384</td>
                        <td>33M</td>
                        <td>~70 MB (FP16)</td>
                        <td>~8ms</td>
                        <td>~4,000 req/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>text-embedding-3-medium</td>
                        <td>768</td>
                        <td>110M</td>
                        <td>~220 MB (FP16)</td>
                        <td>~12ms</td>
                        <td>~2,600 req/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>text-embedding-3-large</td>
                        <td>1536</td>
                        <td>335M</td>
                        <td>~670 MB (FP16)</td>
                        <td>~22ms</td>
                        <td>~1,450 req/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>text-embedding-3-xl</td>
                        <td>3072</td>
                        <td>1.2B</td>
                        <td>~2.4 GB (FP16)</td>
                        <td>~45ms</td>
                        <td>~700 req/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>clip-vit-large (image)</td>
                        <td>768</td>
                        <td>428M</td>
                        <td>~860 MB (FP16)</td>
                        <td>~35ms</td>
                        <td>~900 req/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>whisper-embed (audio)</td>
                        <td>1024</td>
                        <td>244M</td>
                        <td>~490 MB (FP16)</td>
                        <td>~60ms</td>
                        <td>~530 req/s</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  With 80GB on an A100, we can fit all six models simultaneously (total ~4.7 GB), leaving
                  75GB for batch buffers and activation memory. GPU memory is not the constraint — <strong>compute
                  bandwidth</strong> is. The scheduler must time-slice between models based on request volume,
                  giving more GPU cycles to higher-traffic models.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Selection Strategy
                </h3>
                <p>
                  Not every use case needs 3072 dimensions. Choosing the right model is a latency-accuracy
                  tradeoff:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Use Case</th>
                        <th>Recommended Model</th>
                        <th>Dims</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Autocomplete / Typeahead</td>
                        <td>text-embedding-3-small</td>
                        <td>384</td>
                        <td>Speed is critical (under 20ms). Slight accuracy loss is acceptable for suggestions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Search</td>
                        <td>text-embedding-3-medium</td>
                        <td>768</td>
                        <td>Good balance of accuracy and speed. Most common production choice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RAG for LLMs</td>
                        <td>text-embedding-3-large</td>
                        <td>1536</td>
                        <td>Retrieval quality directly impacts LLM answer quality. Worth the extra latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Research / Fine-grained Similarity</td>
                        <td>text-embedding-3-xl</td>
                        <td>3072</td>
                        <td>Maximum semantic resolution. Used when distinguishing subtle differences matters.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Matryoshka Representation Learning (MRL)</strong>
                    <br />
                    Modern embedding models like OpenAI's text-embedding-3 use MRL, where the first N
                    dimensions of a larger embedding are themselves a valid lower-dimensional embedding.
                    A 3072-dim model's first 1536 dimensions perform nearly as well as a dedicated 1536-dim
                    model. This means we can serve multiple "virtual" model sizes from a single set of weights,
                    dramatically simplifying GPU memory management. The API accepts a{' '}
                    <code>dimensions</code> parameter that truncates the output without re-inference.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-MODAL EMBEDDING ============ */}
          <section id="multi-modal">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎭</span>
                  Multi-Modal Embedding
                </h2>
                <p>
                  A production embedding service must handle more than text. Images, audio, and increasingly
                  video all need to be embedded into vector spaces for search, recommendation, and classification.
                  The challenge is that each modality has fundamentally different preprocessing pipelines,
                  model architectures, and latency characteristics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Modality-Specific Pipelines
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Modality</th>
                        <th>Preprocessing</th>
                        <th>Model Architecture</th>
                        <th>Input Size</th>
                        <th>Typical Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text</td>
                        <td>Tokenize (BPE/WordPiece), pad/truncate to max_length</td>
                        <td>Transformer encoder (BERT-family)</td>
                        <td>1-8192 tokens (~50 bytes to 32KB)</td>
                        <td>5-45ms (varies by model size)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image</td>
                        <td>Decode, resize to 224x224 or 336x336, normalize pixel values</td>
                        <td>Vision Transformer (ViT) or CNN backbone</td>
                        <td>100KB-20MB (raw), 150KB fixed (preprocessed)</td>
                        <td>15-60ms (ViT-L/14)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio</td>
                        <td>Decode to 16kHz mono, compute mel spectrogram, chunk into 30s segments</td>
                        <td>Whisper encoder or Audio Spectrogram Transformer</td>
                        <td>Up to 25MB audio, 480K mel frames/30s</td>
                        <td>30-120ms per 30s chunk</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Modal (CLIP)</td>
                        <td>Text: tokenize. Image: resize. Both encoded into shared space.</td>
                        <td>Dual-encoder: separate text and vision towers, shared embedding space</td>
                        <td>Text + Image combined</td>
                        <td>20-50ms (both towers)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Modal Search: How It Works
                </h3>
                <p>
                  Cross-modal embedding (e.g., CLIP) maps text and images into the <strong>same vector
                  space</strong>. The text "a golden retriever playing in snow" produces a vector that is
                  close (high cosine similarity) to an image of a golden retriever in snow, even though
                  the inputs are completely different modalities.
                </p>
                <p>
                  This enables "text-to-image search" (type a description, find matching images) and
                  "image-to-text search" (upload a photo, find matching descriptions). The key architectural
                  implication is that <strong>both modalities must use the same model version</strong> to
                  produce compatible vectors. If you upgrade the image encoder but not the text encoder,
                  cross-modal similarity breaks.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class CrossModalEmbedder:
    def __init__(self):
        self.text_encoder = load_model("clip-text-encoder-v2")
        self.image_encoder = load_model("clip-image-encoder-v2")
        # CRITICAL: both encoders must be same version
        assert self.text_encoder.version == self.image_encoder.version

    def embed_text(self, text: str) -> np.ndarray:
        tokens = self.tokenizer(text, max_length=77)
        embedding = self.text_encoder(tokens)
        return normalize(embedding)  # L2 normalize

    def embed_image(self, image: bytes) -> np.ndarray:
        pixels = preprocess_image(image, size=336)
        embedding = self.image_encoder(pixels)
        return normalize(embedding)  # Same vector space as text

    def similarity(self, text: str, image: bytes) -> float:
        text_emb = self.embed_text(text)
        image_emb = self.embed_image(image)
        return cosine_similarity(text_emb, image_emb)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Architecture Decision: Unified vs. Separate Pipelines</strong>
                    <br />
                    We use <strong>separate preprocessing pipelines</strong> (text tokenizer, image resizer,
                    audio spectrogram) feeding into a <strong>unified GPU inference pool</strong>. Why?
                    Because preprocessing is CPU-bound and modality-specific — it makes no sense to run
                    image decoding on a GPU. But inference is GPU-bound for all modalities — sharing the
                    GPU pool across modalities improves utilization because traffic patterns differ (text
                    peaks during business hours; image peaks in evenings).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Modal Routing Architecture
                </h3>
                <p>
                  The load balancer inspects the Content-Type header and routes accordingly:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>application/json with text field:</strong> Routes to text preprocessing then
                    text embedding model.
                  </li>
                  <li>
                    <strong>multipart/form-data with image:</strong> Routes to image preprocessing (decode,
                    resize, normalize) then vision model.
                  </li>
                  <li>
                    <strong>multipart/form-data with audio:</strong> Routes to audio preprocessing (decode,
                    mel spectrogram) then audio model.
                  </li>
                  <li>
                    <strong>Cross-modal request:</strong> Both inputs preprocessed in parallel, then both
                    encoders run on GPU. Results returned together.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Image and Audio Bandwidth Considerations</strong>
                    <br />
                    Text requests are tiny (under 32KB). Image requests are 100KB-20MB. Audio requests are up
                    to 25MB. This 1000x difference in payload size means the API gateway must handle multipart
                    uploads efficiently, with streaming body parsing (do not buffer the entire file in memory).
                    Rate limiting should be token-based (cost proportional to compute), not request-count-based,
                    because one image embedding costs 3-5x more GPU time than one text embedding.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CACHING STRATEGY ============ */}
          <section id="caching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Caching Strategy
                </h2>
                <p>
                  Caching is the single most cost-effective optimization for an embedding service. Every
                  cache hit saves 5-45ms of GPU time and costs nothing. The challenge is that embedding
                  inputs are often semantically similar but not byte-identical, making traditional
                  exact-match caching insufficient.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Three-Tier Cache Architecture
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Tier 1: Exact-Match Hash Cache (Redis)',
                      desc: 'The simplest and fastest cache layer. Normalize input (lowercase, trim whitespace, sort JSON keys), compute SHA-256 hash, look up in Redis. If hit, return cached embedding immediately (under 1ms). Cache key: SHA256(model_version + normalized_input). Cache value: serialized float32 array. TTL: 24 hours. This catches identical repeat requests — common in production (e.g., the same product descriptions re-indexed hourly).',
                    },
                    {
                      title: 'Tier 2: Semantic Deduplication (LSH)',
                      desc: 'Locality-Sensitive Hashing (LSH) maps similar inputs to the same hash bucket with high probability. If two texts differ only by punctuation or minor rewording, their LSH signatures match, and we return the cached embedding from the "close enough" input. This catches near-duplicate requests that exact-match misses. Trade-off: small accuracy loss (cosine similarity between cached and actual embedding is typically 0.998+). Configurable similarity threshold.',
                    },
                    {
                      title: 'Tier 3: Embedding Result Cache (LRU in GPU Memory)',
                      desc: 'The most recent N embedding results are cached directly in GPU memory (pinned memory). This avoids the Redis network round-trip entirely. Limited by GPU memory budget (allocate 1-2GB). LRU eviction. Hit rate is low (5-10%) but latency savings are maximal (eliminates 1-2ms Redis RTT). Most effective for bursty workloads where the same inputs repeat within seconds.',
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
                  Cache Hit Rate Analysis
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cache Tier</th>
                        <th>Hit Rate</th>
                        <th>Latency</th>
                        <th>Memory Cost</th>
                        <th>GPU Compute Saved</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 1: Exact Hash</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>25-35%</td>
                        <td>0.5-1ms (Redis RTT)</td>
                        <td>~500 GB (Redis)</td>
                        <td>2,500-3,500 GPU inferences/sec</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 2: Semantic LSH</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>8-15%</td>
                        <td>1-3ms (LSH lookup + Redis)</td>
                        <td>~200 GB (LSH index + Redis)</td>
                        <td>800-1,500 GPU inferences/sec</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 3: GPU LRU</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>5-10%</td>
                        <td>0.01ms (GPU memory)</td>
                        <td>~2 GB (GPU pinned memory)</td>
                        <td>500-1,000 GPU inferences/sec</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>Combined</td>
                        <td style={{ color: '#10b981', fontWeight: 700 }}>38-55%</td>
                        <td>Weighted avg: ~0.8ms</td>
                        <td>~700 GB total</td>
                        <td>3,800-6,000 GPU inferences/sec</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class EmbeddingCache:
    def __init__(self, redis_client, lsh_index, gpu_lru):
        self.redis = redis_client
        self.lsh = lsh_index
        self.gpu_lru = gpu_lru

    async def get(self, text: str, model_version: str):
        normalized = normalize_text(text)
        cache_key = sha256(f"{model_version}:{normalized}")

        # Tier 3: GPU LRU (fastest)
        result = self.gpu_lru.get(cache_key)
        if result is not None:
            metrics.cache_hit("gpu_lru")
            return result

        # Tier 1: Exact hash match (Redis)
        result = await self.redis.get(f"emb:exact:{cache_key}")
        if result is not None:
            self.gpu_lru.put(cache_key, result)
            metrics.cache_hit("exact_hash")
            return deserialize_embedding(result)

        # Tier 2: Semantic dedup (LSH)
        similar_key = self.lsh.find_nearest(normalized, threshold=0.995)
        if similar_key is not None:
            result = await self.redis.get(f"emb:exact:{similar_key}")
            if result is not None:
                metrics.cache_hit("semantic_lsh")
                return deserialize_embedding(result)

        metrics.cache_miss()
        return None  # Must compute via GPU

    async def put(self, text: str, model_version: str, embedding):
        normalized = normalize_text(text)
        cache_key = sha256(f"{model_version}:{normalized}")
        serialized = serialize_embedding(embedding)

        await self.redis.setex(f"emb:exact:{cache_key}", 86400, serialized)
        self.lsh.insert(normalized, cache_key)
        self.gpu_lru.put(cache_key, embedding)`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cache Invalidation Strategy</strong>
                    <br />
                    Embedding caches are invalidated on two events: (1) TTL expiry (24 hours), which handles
                    natural cache refresh, and (2) model version change, which requires <strong>full cache
                    flush</strong> for that model version. When a new model version is deployed, all cached
                    embeddings for the old version become stale because the vector space has changed. The
                    cache key includes the model version, so old and new caches coexist during the migration
                    period.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN & RATE LIMITING ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  API Design and Rate Limiting
                </h2>
                <p>
                  The API is the contract between the embedding service and every downstream application.
                  Design decisions here affect developer experience, cost efficiency, and system stability.
                  We provide three endpoint types: single, batch, and streaming.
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
                        <td><code>/v1/embeddings</code></td>
                        <td>Generate embedding for single or batch input</td>
                        <td>Accepts input (string or array of strings). Batch mode (array) is 10-30x cheaper per embedding due to GPU batching efficiency. Max batch size: 2048 inputs.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/embeddings/stream</code></td>
                        <td>Server-Sent Events stream for large batches</td>
                        <td>For batches of 100+ inputs, returns embeddings as they complete (not waiting for all). Client receives partial results immediately. Useful for RAG pipelines processing large document sets.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/embeddings/async</code></td>
                        <td>Submit async batch job, get job ID</td>
                        <td>For bulk re-embedding (10K+ inputs). Returns immediately with job_id. Client polls /v1/jobs/job_id or receives webhook callback. Processed via Kafka at lower priority.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/models</code></td>
                        <td>List available embedding models</td>
                        <td>Returns model names, dimensions, supported modalities, pricing tier, and current version. Helps clients discover available models programmatically.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/jobs/:id</code></td>
                        <td>Check async job status</td>
                        <td>Returns progress percentage, completed count, estimated time remaining. Embeddings are stored in a presigned S3 URL for download when complete.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/usage</code></td>
                        <td>Current quota and usage stats</td>
                        <td>Returns tokens consumed, requests made, remaining quota. Helps clients implement client-side rate limiting to avoid 429 errors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Request and Response Examples
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Single Embedding Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// POST /v1/embeddings
{
  "model": "text-embedding-3-large",
  "input": "The quick brown fox jumps over the lazy dog",
  "dimensions": 1536,
  "encoding_format": "float"
}

// Response (200 OK)
{
  "object": "list",
  "model": "text-embedding-3-large",
  "model_version": "2026-01-15",
  "data": [
    {
      "object": "embedding",
      "index": 0,
      "embedding": [0.0023064255, -0.009327292, ...],  // 1536 floats
      "dimensions": 1536
    }
  ],
  "usage": {
    "prompt_tokens": 9,
    "total_tokens": 9
  }
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Batch Embedding Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// POST /v1/embeddings
{
  "model": "text-embedding-3-small",
  "input": [
    "First document to embed",
    "Second document to embed",
    "Third document to embed"
  ],
  "dimensions": 384,
  "encoding_format": "base64"  // 33% smaller than float JSON
}

// Response includes data[0], data[1], data[2] with matching indices`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rate Limiting Design
                </h3>
                <p>
                  Rate limiting for an embedding service must be <strong>token-based, not request-based</strong>.
                  A single request embedding 2048 texts consumes 1000x more GPU resources than a single
                  text request. Treating them equally would allow a single batch request to monopolize
                  the GPU fleet.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Tokens/min</th>
                        <th>Requests/min</th>
                        <th>Batch Size Limit</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Free</td>
                        <td>60,000</td>
                        <td>60</td>
                        <td>32</td>
                        <td>Prototyping, evaluation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standard</td>
                        <td>1,000,000</td>
                        <td>500</td>
                        <td>256</td>
                        <td>Production applications</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Enterprise</td>
                        <td>10,000,000</td>
                        <td>3,000</td>
                        <td>2,048</td>
                        <td>High-volume pipelines</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Token Bucket with Two Dimensions</strong>
                    <br />
                    We enforce <strong>both</strong> tokens/min and requests/min limits. Why two? Because a
                    client sending 3,000 requests/min of 1 token each creates 3,000 request-handling overhead
                    (connection setup, auth, serialization) even though total compute is low. Conversely,
                    1 request with 10M tokens would monopolize GPUs. Both dimensions protect different
                    resources: request limits protect the API layer; token limits protect the GPU pool.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Rate Limit Headers</strong>
                    <br />
                    Every response includes headers: <code>X-RateLimit-Limit-Tokens</code>,{' '}
                    <code>X-RateLimit-Remaining-Tokens</code>, <code>X-RateLimit-Reset-Tokens</code>.
                    When limit is exceeded, return <code>429 Too Many Requests</code> with a{' '}
                    <code>Retry-After</code> header in seconds. Good rate limit design is the difference
                    between a service that gracefully degrades and one that collapses under load.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL VERSIONING & MIGRATION ============ */}
          <section id="versioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Model Versioning and Migration
                </h2>
                <p>
                  Model versioning is the most operationally challenging aspect of an embedding service.
                  Unlike a web API where you can version endpoints independently, changing an embedding
                  model <strong>changes the entire vector space</strong>. All stored embeddings become
                  incompatible. This is the equivalent of changing the primary key format of every row
                  in your database.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Version Compatibility Problem
                </h3>
                <p>
                  Embeddings from model v1 and model v2 live in different vector spaces. Comparing them
                  (cosine similarity) is meaningless — like comparing Fahrenheit and Celsius temperatures.
                  When a customer upgrades from v1 to v2, every stored embedding in their{' '}
                  <TechTooltip techId="pinecone">Pinecone</TechTooltip> or{' '}
                  <TechTooltip techId="weaviate">Weaviate</TechTooltip> vector database must be re-computed.
                  For a customer with 100M stored documents, this is a multi-day operation.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Canary Deployment (Day 1-3)',
                      desc: 'Deploy new model version alongside old version on a subset of GPU nodes (e.g., 5% of traffic). Both versions run simultaneously. Monitor quality metrics: if the new model produces embeddings with significantly different distribution characteristics, catch it before full rollout. Canary traffic is from internal test accounts, not production customers.',
                    },
                    {
                      title: 'Phase 2: Shadow Mode (Day 3-7)',
                      desc: 'Route 100% of production traffic to both old and new models simultaneously. Return old model results to clients. Log new model results for offline comparison. Compute quality metrics: average cosine similarity between old and new embeddings for same inputs, NDCG@10 on benchmark retrieval tasks. If new model shows regression, abort migration.',
                    },
                    {
                      title: 'Phase 3: Gradual Migration (Day 7-30)',
                      desc: 'New API calls default to new model version. Old version remains available via explicit version parameter. Send Kafka events to re-embedding pipeline: for each customer who opts in, re-embed their stored documents using spare GPU capacity during off-peak hours. Target: re-embed 10M documents/day per customer.',
                    },
                    {
                      title: 'Phase 4: Deprecation (Day 30-90)',
                      desc: 'Announce deprecation of old model version with 60-day notice. Clients specify version explicitly to continue using old model. After deprecation date, old model weights are unloaded from GPU memory, freeing resources. Legacy embeddings remain valid in customer vector stores — they just cannot generate new ones with the old model.',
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
                  Re-Embedding Pipeline
                </h3>
                <p>
                  Bulk re-embedding is a massive batch job. Here is the architecture:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Pipeline Configuration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Re-embedding job configuration
job:
  name: "re-embed-customer-acme-v3"
  source:
    type: "s3"
    bucket: "customer-documents"
    prefix: "acme/"
    format: "jsonl"  # One document per line
  target_model: "text-embedding-3-large-v3"
  dimensions: 1536
  batch_size: 256
  priority: "low"  # Yields to real-time traffic
  gpu_quota: "30%"  # Max 30% of GPU fleet for this job
  output:
    type: "vector_store"
    provider: "pinecone"
    index: "acme-documents-v3"
  estimated_documents: 50_000_000
  estimated_duration: "5 days"
  checkpoint_interval: 10_000  # Resume from last checkpoint on failure`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Re-Embedding Scale</th>
                        <th>Documents</th>
                        <th>GPU Hours</th>
                        <th>Estimated Time (30% fleet)</th>
                        <th>Estimated Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small Customer</td>
                        <td>100K</td>
                        <td>~0.5 hrs</td>
                        <td>~2 hours</td>
                        <td>~$1.25</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium Customer</td>
                        <td>10M</td>
                        <td>~50 hrs</td>
                        <td>~7 days</td>
                        <td>~$125</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large Customer</td>
                        <td>1B</td>
                        <td>~5,000 hrs</td>
                        <td>~30 days</td>
                        <td>~$12,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Backward Compatibility with Matryoshka Embeddings</strong>
                    <br />
                    If both the old and new model use Matryoshka Representation Learning (MRL), and only
                    the later dimensions changed (e.g., dimensions 1-768 are stable, 769-1536 improved),
                    customers using only 768 dimensions do not need to re-embed at all. The model registry
                    tracks which dimension ranges are compatible across versions, enabling surgical migration
                    that only re-embeds when necessary.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUALITY MONITORING & DRIFT DETECTION ============ */}
          <section id="quality">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Quality Monitoring and Drift Detection
                </h2>
                <p>
                  Embedding quality degradation is the silent killer of AI applications. Unlike a server
                  crash (immediate alerts) or a latency spike (SLA breach), subtly worse embeddings
                  produce subtly worse search results, subtly worse recommendations, and subtly worse
                  RAG answers. By the time a customer notices, trust has eroded. Proactive monitoring is
                  the only defense.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  What Can Go Wrong
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Failure Mode</th>
                        <th>Cause</th>
                        <th>Symptom</th>
                        <th>Detection Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Corruption</td>
                        <td>Bit flip in GPU memory, incomplete model load</td>
                        <td>All embeddings collapse to near-identical vectors</td>
                        <td>Monitor embedding variance. If variance drops below threshold, alert.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Input Distribution Shift</td>
                        <td>Customers send input types the model was not trained on (e.g., code instead of prose)</td>
                        <td>Embeddings cluster in small region of vector space, losing discriminative power</td>
                        <td>Track embedding space coverage (mean pairwise cosine distance in sample window)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Numerical Instability</td>
                        <td>FP16 underflow/overflow, non-deterministic CUDA operations</td>
                        <td>Same input produces slightly different embeddings on different runs</td>
                        <td>Periodically re-embed a fixed reference set and measure max absolute deviation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preprocessing Bug</td>
                        <td>Tokenizer update, image resizing change, normalization error</td>
                        <td>Embeddings are numerically valid but semantically wrong</td>
                        <td>Compute retrieval NDCG@10 on a benchmark query set. Drop in NDCG = regression.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Hardware Degradation</td>
                        <td>Thermal throttling, memory errors, aging GPU</td>
                        <td>Gradual increase in inference latency; occasional incorrect outputs</td>
                        <td>Per-GPU latency tracking. If one GPU consistently slower, drain and replace.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Monitoring Pipeline Architecture
                </h3>
                <p>
                  The quality monitor runs as a sidecar process alongside the inference engine. It samples
                  1% of all embedding outputs (at 10K QPS, this is 100 embeddings/second — a manageable
                  volume) and computes the following metrics continuously:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📐',
                      title: 'Embedding Norm Distribution',
                      desc: 'Track L2 norm of output embeddings. For normalized models, norms should be exactly 1.0. Deviation beyond 0.001 indicates normalization bug or numerical instability. Published to Prometheus as a histogram.',
                    },
                    {
                      icon: '📊',
                      title: 'Dimensional Variance',
                      desc: 'Track per-dimension variance across the sample window (5 min). If any dimension collapses to near-zero variance, the model may have a dead neuron or corruption. Alert if more than 5% of dimensions have variance below threshold.',
                    },
                    {
                      icon: '🎯',
                      title: 'Reference Set Consistency',
                      desc: 'Every 5 minutes, re-embed a fixed set of 100 reference texts. Compare to known-good reference embeddings. Max cosine distance should be under 0.001 for deterministic models. Alert on deviation.',
                    },
                    {
                      icon: '📈',
                      title: 'Retrieval Quality (NDCG)',
                      desc: 'Every 15 minutes, run 50 benchmark queries against a reference corpus. Measure NDCG@10. This is the ground-truth quality metric — it measures whether the embeddings actually retrieve the right documents. Alert if NDCG drops more than 2% from baseline.',
                    },
                    {
                      icon: '🔄',
                      title: 'Cosine Similarity Distribution',
                      desc: 'Track pairwise cosine similarity of random embedding pairs in the sample window. The distribution should be roughly Gaussian centered near 0 for diverse inputs. A shift toward 1.0 means embeddings are collapsing (all vectors becoming similar).',
                    },
                    {
                      icon: '⏱️',
                      title: 'Per-GPU Latency Tracking',
                      desc: 'Track inference latency per individual GPU. If one GPU is consistently 2x slower than peers, it may be thermally throttling or experiencing hardware degradation. Drain traffic and investigate before it fails completely.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class QualityMonitor:
    def __init__(self, reference_set, prometheus_client):
        self.reference_embeddings = load_reference_embeddings()
        self.reference_texts = load_reference_texts()
        self.prom = prometheus_client
        self.sample_rate = 0.01  # Sample 1% of traffic

    async def on_embedding_produced(self, input_text, embedding, gpu_id):
        if random.random() > self.sample_rate:
            return  # Skip non-sampled requests

        # Track embedding norm
        norm = np.linalg.norm(embedding)
        self.prom.histogram("embedding_norm", norm, labels={"gpu": gpu_id})

        # Track per-dimension variance (windowed)
        self.variance_tracker.update(embedding)

        # Track pairwise cosine similarity
        if self.recent_embeddings:
            sim = cosine_similarity(embedding, self.recent_embeddings[-1])
            self.prom.histogram("pairwise_cosine_sim", sim)

    async def run_reference_check(self):
        """Run every 5 minutes"""
        for text, ref_emb in zip(self.reference_texts, self.reference_embeddings):
            current_emb = await self.embed(text)
            distance = 1 - cosine_similarity(current_emb, ref_emb)
            self.prom.gauge("reference_drift", distance)
            if distance > 0.001:
                alert("Embedding drift detected", severity="critical")`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Monitoring Dashboard (<TechTooltip techId="grafana">Grafana</TechTooltip>)</strong>
                    <br />
                    The <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics feed into a Grafana
                    dashboard with four panels: (1) Real-time embedding quality score (composite of all
                    metrics), (2) GPU utilization heat map across the fleet, (3) Cache hit rate over time,
                    (4) Latency percentiles by model. The team reviews this dashboard at the start of every
                    on-call shift.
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
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion (OOM)</td>
                        <td>Large batch of long inputs (2048 inputs x 8192 tokens each) exceeds GPU memory for activation tensors</td>
                        <td>Enforce max total tokens per batch (e.g., 65536). Split oversized batches. Monitor GPU memory utilization per process.</td>
                        <td>CUDA OOM error kills the inference process. All requests in that batch fail. Process restart takes 10-30s (model reload).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Head-of-Line Blocking</td>
                        <td>One batch contains a mix of short (10 token) and long (8192 token) inputs. All inputs padded to max length, wasting GPU cycles on padding tokens.</td>
                        <td>Length-aware batching: sort incoming requests by length and group similar lengths together. Reduces padding waste by 60-80%.</td>
                        <td>GPU spends 80% of compute on padding tokens. Effective throughput drops by 5x. Short requests get 10x worse latency than necessary.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Stampede</td>
                        <td>Cache TTL expires for a popular input. 1000 simultaneous requests all miss cache and all hit GPU.</td>
                        <td>Probabilistic early expiration (jitter TTL by +/- 10%). Request coalescing: first cache miss triggers GPU inference, subsequent misses wait for the result.</td>
                        <td>GPU queue depth spikes, latency increases 10x for all users. Cascading timeouts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Loading Thundering Herd</td>
                        <td>Model version update triggers all GPU nodes to download new weights simultaneously from S3</td>
                        <td>Rolling deployment: update 10% of nodes at a time. Pre-warm new model before routing traffic. Use shared NFS cache for model weights.</td>
                        <td>S3 bandwidth limit hit. Model download takes 10 minutes instead of 30 seconds. New nodes stuck in "loading" state.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cluster Split</td>
                        <td>Network partition in Redis cluster causes read failures for cached embeddings</td>
                        <td>Cache is a performance optimization, not a correctness requirement. On Redis failure, bypass cache and route directly to GPU. Accept higher latency during partition.</td>
                        <td>If cache is treated as required (not optional), a Redis failure causes 100% of requests to fail even though GPUs are healthy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Job Starving Real-Time</td>
                        <td>Async re-embedding job consumes too much GPU capacity, leaving insufficient resources for real-time requests</td>
                        <td>Strict priority queuing: real-time requests always preempt batch. Batch jobs have a hard GPU quota cap (e.g., max 30% of fleet). Batch throughput automatically throttles when real-time latency exceeds SLA.</td>
                        <td>Real-time p99 latency spikes from 90ms to 500ms. Customers experience degraded search quality.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real ML systems. Say: "The
                    biggest risk in this design is head-of-line blocking from variable-length inputs. Here is
                    how I would mitigate it with length-aware batching..." This instantly signals
                    senior-level thinking that goes beyond textbook architecture.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic batching (max 10ms wait)</td>
                        <td>3-10x better GPU throughput, 60-80% lower cost per embedding</td>
                        <td>Added 5-10ms latency to every request (batch wait time)</td>
                        <td>At sub-100ms SLA, 10ms of added latency is acceptable. The cost savings fund 2x more GPU capacity, which actually reduces p99 latency under load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16 inference instead of FP32</td>
                        <td>2x faster inference, 2x more models fit in GPU memory</td>
                        <td>Marginal precision loss (cosine similarity difference under 0.0001)</td>
                        <td>No downstream application can detect the difference. Benchmarks show identical retrieval quality. The 2x throughput gain is too large to ignore.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic dedup cache (LSH)</td>
                        <td>8-15% additional cache hit rate, saving 800-1500 GPU inferences/sec</td>
                        <td>0.2% risk of returning an embedding that is 99.8% similar (not identical) to the exact answer</td>
                        <td>For most use cases (search, RAG), 99.8% similarity is indistinguishable from 100%. Customers who need exact results can disable LSH cache via API parameter.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC for internal communication</td>
                        <td>3-4x smaller payloads, 2x faster serialization, HTTP/2 multiplexing</td>
                        <td>Harder to debug (binary protocol), requires protobuf schema management</td>
                        <td>Embedding vectors are float arrays — JSON serialization adds 3x overhead. At 10K QPS, this means 180 MB/s wasted bandwidth. gRPC eliminates this entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-model on single GPU</td>
                        <td>Higher GPU utilization when traffic is unevenly distributed across models</td>
                        <td>Context switching overhead (1-2ms per model swap), more complex scheduling</td>
                        <td>Without multi-model, a GPU dedicated to a low-traffic model sits at 10% utilization while a popular model queue grows. The 1-2ms context switch cost is negligible compared to the utilization gain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deterministic CUDA operations</td>
                        <td>Same input always produces identical embedding (required for cache correctness)</td>
                        <td>5-10% reduction in GPU throughput (deterministic kernels are slower)</td>
                        <td>Without determinism, the exact-match cache becomes unreliable (same input produces different hash on different runs). Cache correctness is worth the throughput penalty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate real-time and batch GPU pools</td>
                        <td>Real-time latency SLA is never violated by batch jobs</td>
                        <td>Lower overall GPU utilization (batch pool idle during off-peak real-time hours)</td>
                        <td>SLA violations cost customer trust. We mitigate idle waste with auto-scaling: batch pool scales down during peak real-time hours and scales up during off-peak. Kubernetes handles this natively.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Latency-Throughput Fundamental Tradeoff</strong>
                    <br />
                    This is the defining tension of embedding service design. <strong>Larger batches improve
                    throughput</strong> (GPU processes more inputs per second) but <strong>increase latency</strong>
                    (each individual request waits longer). Smaller batches reduce latency but waste GPU cycles.
                    <br /><br />
                    The optimal batch size is not fixed — it depends on current load. Under high load (queue
                    depth above 100), increase max batch size to 128 (maximize throughput, latency is already high).
                    Under low load (queue depth under 10), reduce max batch to 8 (minimize latency, throughput
                    is sufficient). This adaptive strategy is why the batch processor is the most important
                    component in the system.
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
                  <li><span>1.</span>"Efficient Transformers: A Survey" - Tay et al. (Google Research) — Comprehensive survey of transformer optimization techniques</li>
                  <li><span>2.</span>"Matryoshka Representation Learning" - Kusupati et al. (UW/Google) — The technique behind flexible-dimension embeddings</li>
                  <li><span>3.</span>"NVIDIA Triton Inference Server Documentation" — Production-grade model serving with dynamic batching</li>
                  <li><span>4.</span>"Scaling Retrieval-Augmented Generation to Production" - Pinecone Engineering Blog</li>
                  <li><span>5.</span>"Text Embeddings by Weakly-Supervised Contrastive Pre-training" - OpenAI (text-embedding-3 technical report)</li>
                  <li><span>6.</span>"Learning Transferable Visual Models From Natural Language Supervision" - Radford et al. (CLIP paper)</li>
                  <li><span>7.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Chapters on model serving and monitoring</li>
                  <li><span>8.</span>"Serving Deep Learning Models at Scale" - MLSys Conference Proceedings</li>
                  <li><span>9.</span>"Efficient Inference on a Single GPU" - Hugging Face Documentation — Practical guide to GPU optimization</li>
                  <li><span>10.</span>"Vector Databases: A Survey" — Comparison of Pinecone, Weaviate, Milvus, Qdrant architectures</li>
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
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'pinecone', name: 'Pinecone', icon: '🌲' },
                    { id: 'weaviate', name: 'Weaviate', icon: '🔷' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📊' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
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

export default RealTimeEmbeddingService;
