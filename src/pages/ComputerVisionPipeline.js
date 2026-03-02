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
  { id: 'preprocessing', label: 'Image Preprocessing & Augmentation' },
  { id: 'model-zoo', label: 'Model Architecture Zoo' },
  { id: 'gpu-inference', label: 'GPU-Optimized Inference' },
  { id: 'orchestration', label: 'Multi-Model Orchestration' },
  { id: 'training-data', label: 'Training Data Management' },
  { id: 'edge-deployment', label: 'Edge Deployment & Optimization' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ComputerVisionPipeline() {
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
            <h1 className="problem-detail__title">Design a Computer Vision Pipeline at Scale</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Tesla, Meta, Google, Amazon, Apple</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--ai">AI Architecture</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">Cloud</span>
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
                    <span className="summary-box__item-value">Design a production computer vision pipeline that processes millions of images and video frames daily with sub-100ms inference latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">50M+ images/day, 10K+ video streams, 500+ GPU cluster, sub-50ms p99 inference</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU utilization, model serving at scale, multi-model orchestration, edge deployment</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, TensorRT, ONNX, Kubernetes, Kafka, S3, Redis, gRPC, Triton Inference Server</span>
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
                  Computer vision pipelines are the backbone of modern AI applications. From Tesla Autopilot
                  processing 36 frames per second across 8 cameras, to Meta moderating 3.2 billion images
                  daily, to Amazon Go stores tracking every product pickup in real time, these pipelines
                  represent some of the most demanding systems in production engineering.
                </p>
                <p>
                  A production CV pipeline is far more than a trained model. It encompasses the entire
                  lifecycle: <strong>ingesting raw visual data</strong>, <strong>preprocessing at scale</strong>,{' '}
                  <strong>routing to specialized models</strong>, <strong>executing GPU inference with maximal
                  throughput</strong>, <strong>post-processing results</strong>, and <strong>serving predictions
                  with strict latency guarantees</strong>. Each stage introduces unique engineering challenges
                  that compound at scale.
                </p>
                <p>
                  This system design problem tests your understanding of ML infrastructure, GPU computing,
                  distributed systems, and real-time processing. It is increasingly common at companies
                  building autonomous vehicles, content moderation systems, augmented reality experiences,
                  and robotics platforms.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Unlike traditional system design problems where the bottleneck is typically I/O or database
                    throughput, CV pipeline design is GPU-bound. Your interviewer expects you to reason about
                    GPU memory, batch sizes, model quantization, and compute-to-memory bandwidth ratios.
                    These concepts separate ML systems engineers from general backend engineers.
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
                  Designing a CV pipeline requires a different mental model than designing a web application.
                  The fundamental constraint is not disk I/O or network bandwidth — it is{' '}
                  <strong>GPU compute throughput</strong>. Every design decision flows from maximizing how
                  efficiently we use the most expensive resource in the system: GPU time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Pipeline into Stages
                </h3>
                <p>
                  A CV pipeline is a <strong>data processing DAG</strong> (directed acyclic graph), not a
                  simple request-response flow. Every image passes through a sequence of transformations,
                  each with different compute characteristics:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingestion:</strong> Receive raw images and video streams from diverse sources (cameras, uploads, APIs).</li>
                  <li><strong>Preprocessing:</strong> Decode, resize, normalize, and augment images for model consumption. This is CPU-bound.</li>
                  <li><strong>Model routing:</strong> Determine which model(s) should process each image based on task type, quality, and priority.</li>
                  <li><strong>GPU inference:</strong> Execute neural network forward passes on batched tensors. This is GPU-bound and the primary bottleneck.</li>
                  <li><strong>Post-processing:</strong> Convert raw model outputs into actionable results (bounding boxes, labels, confidence scores). CPU-bound.</li>
                  <li><strong>Output delivery:</strong> Serve results via API, write to storage, or trigger downstream actions.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: <strong>the pipeline is heterogeneous</strong>.
                  Preprocessing is CPU-bound, inference is GPU-bound, and post-processing is CPU-bound again.
                  Coupling them in a single process wastes either CPU or GPU — whichever finishes first idles
                  while waiting for the other. This observation drives us toward a decoupled, queue-based architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Signal</strong>
                    When you identify the CPU/GPU heterogeneity and propose decoupling stages via message queues,
                    you demonstrate understanding of the fundamental constraint. Most candidates treat inference
                    as a black box — you should treat it as the bottleneck to optimize around.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all stages are equally difficult to design. We rank them by engineering complexity:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must maximize GPU utilization (target: greater than 80%) while maintaining latency SLAs. Requires dynamic batching, model parallelism, and memory management across 500+ GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Model Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Different images need different model combinations (detection then classification, or segmentation then tracking). Routing logic must minimize latency while maximizing throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge Deployment</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Models must run on constrained hardware (Jetson, mobile NPUs) with limited memory and compute. Requires quantization, pruning, and architecture-specific optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Pipeline</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Petabytes of labeled data must be versioned, validated, and served to training jobs without corrupting production models. Data quality directly determines model quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preprocessing at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>50M images/day must be decoded, resized, and normalized. CPU-intensive but parallelizable. The challenge is keeping up with GPU throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring and Observability</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Model drift, GPU failures, and latency degradation must be detected in real time. Traditional APM tools do not understand GPU metrics or model accuracy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU inference optimization is the hardest problem and where 60%
                  of our design effort should go. A single percentage point of GPU utilization improvement across
                  a 500-GPU cluster saves hundreds of thousands of dollars annually.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate the requirements and let them force our
                  architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~580 images/second sustained throughput</strong> — 50M images/day divided by 86,400
                    seconds. At peak (3x factor), that is 1,740 images/second. Each image requires 5-50ms of
                    GPU time depending on the model. This drives our GPU cluster sizing.
                  </li>
                  <li>
                    <strong>500+ GPUs (A100/H100)</strong> — A single A100 processes approximately 300 images/second
                    for ResNet-50 inference. For heavier models like ViT-Large, that drops to 80/second. We need
                    a large GPU pool with heterogeneous allocation.
                  </li>
                  <li>
                    <strong>80GB GPU memory per A100</strong> — A single model like YOLO v8-XL occupies 130MB. We can
                    fit multiple models per GPU, but batch size is constrained by remaining memory. Memory management
                    is critical.
                  </li>
                  <li>
                    <strong>10TB+ raw image data ingested daily</strong> — At an average of 200KB per image, 50M
                    images produce 10TB/day. This must flow through preprocessing, inference, and into storage
                    without creating backpressure.
                  </li>
                  <li>
                    <strong>Sub-50ms p99 latency for real-time use cases</strong> — Autonomous driving and
                    content moderation require predictions within a single frame interval (33ms at 30fps).
                    This rules out cross-region inference for latency-sensitive workloads.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The GPU-First Design Principle</strong>
                    In web systems, we optimize for I/O. In CV pipelines, we optimize for GPU utilization.
                    Every architectural decision should answer: "Does this help or hurt GPU utilization?" If
                    preprocessing is too slow, GPUs sit idle waiting for data. If batching is too aggressive,
                    latency increases. The entire system exists to feed GPUs efficiently.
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
                      desc: 'Draw the pipeline stages, GPU cluster, model registry, and monitoring layer. Identify the data flow from ingestion to output.',
                    },
                    {
                      title: 'Deep-Dive GPU Inference',
                      desc: 'Design the batching strategy, model serving framework, memory allocation, and auto-scaling. This is where you prove depth in ML systems.',
                    },
                    {
                      title: 'Model Orchestration Layer',
                      desc: 'Define how multiple models are composed (ensemble, cascade, router). This determines accuracy and throughput trade-offs.',
                    },
                    {
                      title: 'Data Pipeline Design',
                      desc: 'Design the training data lifecycle: collection, annotation, versioning, validation, and feedback loops from production predictions.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Verify GPU cluster sizing, storage costs, network bandwidth, and latency budgets. Numbers catch wishful thinking about throughput.',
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
                    Many candidates focus on model accuracy and forget about the system around it. In production,
                    a model that achieves 95% accuracy but cannot serve predictions within the latency budget is
                    useless. The system design must guarantee that inference happens fast enough, at scale, with
                    high availability. Model accuracy is a data science concern; making it work at scale is an
                    engineering concern.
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
                  <strong> Requirements gathering is especially critical here because CV pipelines serve
                  vastly different use cases</strong> — real-time autonomous driving vs. batch content
                  moderation have fundamentally different constraints.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest images and video streams from multiple sources (APIs, cameras, uploads)</li>
                      <li>Preprocess images (decode, resize, normalize, augment) before inference</li>
                      <li>Route images to appropriate models based on task (detection, classification, segmentation)</li>
                      <li>Execute GPU inference with dynamic batching for maximum throughput</li>
                      <li>Support multi-model pipelines (cascade, ensemble, A/B testing)</li>
                      <li>Serve predictions via low-latency API and async batch processing</li>
                      <li>Manage model lifecycle (versioning, deployment, rollback, canary releases)</li>
                      <li>Store and version training data with annotation integration</li>
                      <li>Deploy optimized models to edge devices (mobile, embedded, IoT)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-50ms p99 inference latency for real-time tasks</li>
                      <li>Process 50M+ images per day (580+ images/second sustained)</li>
                      <li>GPU utilization above 80% across the cluster</li>
                      <li>99.95% availability for the inference API</li>
                      <li>Horizontal scalability — add GPUs linearly</li>
                      <li>Support model hot-swapping without downtime</li>
                      <li>Graceful degradation under load (shed low-priority work first)</li>
                      <li>Comprehensive monitoring of model accuracy, drift, and system health</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>"Sub-50ms p99 inference latency"</strong> — This eliminates any design that routes
                    inference through a message queue with variable consumer lag. Real-time inference must be
                    synchronous: the client sends an image and blocks until the prediction is returned. Batch
                    processing uses the async path. Having two paths (sync and async) is a fundamental
                    architectural decision.
                    <br /><br />
                    <strong>"GPU utilization above 80%"</strong> — GPUs cost $2-3/hour each. A 500-GPU cluster
                    at 50% utilization wastes $2.2M/year. Dynamic batching, model co-location, and intelligent
                    scheduling are not optimizations — they are requirements driven by economics.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the inference pipeline and its supporting infrastructure.
                    We cover training data management at a high level but do not design the full training
                    infrastructure (distributed training, hyperparameter tuning). Those are separate system
                    design problems.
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
                  Back-of-the-envelope calculations are essential for GPU-bound systems because GPUs are
                  the most expensive component. Every number below directly determines how many GPUs we
                  need and how we configure them.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50M</div>
                    <div className="estimation-card__label">Images / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">580/s</div>
                    <div className="estimation-card__label">Sustained QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">GPUs (A100)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">P99 Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sustained Image QPS</td>
                        <td>50M / 86,400s</td>
                        <td><code>~580/s</code></td>
                        <td>Manageable per-stage, but GPU inference is the bottleneck. Must batch efficiently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Image QPS</td>
                        <td>580 x 3 (peak factor)</td>
                        <td><code>~1,740/s</code></td>
                        <td>Auto-scaling GPU pods must react within 60 seconds. Pre-warmed instances needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Count (ResNet-50)</td>
                        <td>1,740 / 300 imgs/s/GPU</td>
                        <td><code>~6 GPUs</code></td>
                        <td>Lightweight models need few GPUs. The cluster is sized for heavier models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Count (ViT-Large)</td>
                        <td>1,740 / 80 imgs/s/GPU</td>
                        <td><code>~22 GPUs</code></td>
                        <td>Transformer-based models need 3-4x more GPUs. Model selection is a cost decision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Count (Multi-Model)</td>
                        <td>Detection + Classification + Segmentation</td>
                        <td><code>~80-120 GPUs</code></td>
                        <td>Multiple models per image drastically increases GPU requirements. Cascade design is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage (Raw)</td>
                        <td>50M x 200KB avg</td>
                        <td><code>~10 TB/day</code></td>
                        <td>Object storage with lifecycle policies. Hot data for 7 days, then archive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per Model</td>
                        <td>Varies by architecture</td>
                        <td><code>100MB - 4GB</code></td>
                        <td>A100 has 80GB. Can co-locate 5-20 models per GPU depending on size.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annual GPU Cost</td>
                        <td>500 GPUs x $2.50/hr x 8,760 hrs</td>
                        <td><code>~$10.95M/yr</code></td>
                        <td>GPU cost dominates. Every 1% utilization improvement saves $109K/year.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Utilization is King</strong>
                    At $10.95M/year in GPU costs, even small efficiency gains have massive impact.
                    Dynamic batching (grouping individual requests into batches) can increase throughput
                    by 3-5x on the same hardware. Model quantization (FP32 to INT8) can double throughput
                    with minimal accuracy loss. These optimizations are not premature — they are
                    table stakes for a production CV pipeline.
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
                  Every component in the architecture exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Message Queue (Kafka) Between Stages?',
                      desc: 'Constraint: Preprocessing is CPU-bound (5ms/image), inference is GPU-bound (10-50ms/image), post-processing is CPU-bound (2ms/image). Without decoupling, the slowest stage dictates the throughput of the entire pipeline. With Kafka between stages, each stage scales independently. If inference is slow, we add GPUs. If preprocessing is slow, we add CPU workers. The queue absorbs bursts and prevents backpressure from propagating.',
                    },
                    {
                      title: 'Why a Model Registry?',
                      desc: 'Constraint: In production, we run 20+ model versions simultaneously (A/B tests, canary deployments, rollback versions). Without a registry, model binaries are scattered across file systems with no versioning, no metadata, and no audit trail. The model registry (think "Docker Hub for ML models") stores model artifacts, tracks versions, records accuracy metrics, and manages deployment state. When a model degrades, we roll back in seconds, not hours.',
                    },
                    {
                      title: 'Why Triton Inference Server (not a Custom Solution)?',
                      desc: 'Constraint: We need dynamic batching, multi-model serving, GPU memory management, and support for PyTorch, TensorFlow, TensorRT, and ONNX — all with production-grade reliability. Building this from scratch would take 2+ engineering years. NVIDIA Triton provides all of this, is battle-tested at scale, and integrates natively with Kubernetes. The trade-off: vendor lock-in to NVIDIA GPUs. But NVIDIA dominates the inference GPU market (90%+ share), so this is an acceptable dependency.',
                    },
                    {
                      title: 'Why Dynamic Batching?',
                      desc: 'Constraint: Individual image inference on an A100 takes 5ms for ResNet-50, but the GPU is only 10% utilized because the computation is too small to fill all 6,912 CUDA cores. Batching 32 images together takes 15ms total (0.47ms/image), achieving 85% GPU utilization. Dynamic batching collects incoming requests for up to N milliseconds (configurable), forms a batch, and processes them together. The trade-off: individual latency increases (waiting for batch to fill), but throughput increases 3-5x.',
                    },
                    {
                      title: 'Why gRPC (not REST)?',
                      desc: 'Constraint: Image tensors are large (224x224x3 = 150KB in float32). REST with JSON would base64-encode this, adding 33% overhead and parsing latency. gRPC uses Protocol Buffers for efficient binary serialization and supports streaming. A single gRPC call transmits raw tensor bytes with zero encoding overhead. At 1,740 images/second, the bandwidth savings are significant: 50MB/s with gRPC vs. 67MB/s with REST.',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: We need to schedule GPU workloads across 500+ GPUs, auto-scale based on queue depth, perform rolling deployments of model versions, and handle GPU node failures. Kubernetes with the NVIDIA GPU operator provides GPU-aware scheduling (assign specific GPU types to specific models), pod auto-scaling based on custom metrics (GPU utilization, queue depth), and self-healing (restart failed inference pods). No other orchestration system has this GPU ecosystem.',
                    },
                    {
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: Models often need contextual features beyond the image itself (user history, geolocation, timestamp, device type). Computing these features at inference time would add latency and duplicate logic between training and serving. A feature store pre-computes and caches these features, ensuring training-serving consistency (the same feature values seen in training are served in production). Redis serves as the online feature store for sub-millisecond lookups.',
                    },
                    {
                      title: 'Why Separate Training and Inference Clusters?',
                      desc: 'Constraint: Training jobs are long-running (hours to days), consume entire GPUs, and are fault-tolerant (can checkpoint and resume). Inference jobs are short-lived (milliseconds), share GPUs, and are latency-sensitive (cannot tolerate interruption). Mixing them on the same cluster means a training job could starve an inference workload of GPU memory, causing latency spikes. Dedicated clusters with different scheduling policies solve this.',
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
                    We did not start with "let us use Triton and Kafka." We started with constraints (GPU
                    utilization, latency, throughput, cost) and derived each technology choice. In an
                    interview, the reasoning is the answer. Saying "I would use Triton because it handles
                    dynamic batching and multi-model serving, which our utilization constraint requires" is
                    vastly stronger than "I would use Triton because it is popular."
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
                  The system follows a <strong>staged pipeline architecture</strong> with decoupled components
                  connected by message queues. Data flows left-to-right through processing stages, while
                  supporting infrastructure (model registry, feature store, monitoring) provides cross-cutting
                  capabilities to all stages.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 680" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 16, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="550" y="32" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Computer Vision Pipeline Architecture</text>

                    {/* === Row 1: Main Pipeline Flow === */}
                    {/* Image/Video Input */}
                    <rect x="20" y="60" width="130" height="60" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="85" y="85" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Image / Video</text>
                    <text x="85" y="100" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Input</text>

                    {/* Arrow 1 */}
                    <line x1="150" y1="90" x2="180" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Preprocessing */}
                    <rect x="180" y="60" width="130" height="60" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
                    <text x="245" y="85" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Preprocessing</text>
                    <text x="245" y="100" textAnchor="middle" fill="#6ee7b7" fontSize="10">Decode / Resize / Norm</text>

                    {/* Arrow 2 */}
                    <line x1="310" y1="90" x2="340" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Model Router */}
                    <rect x="340" y="60" width="130" height="60" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                    <text x="405" y="85" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Model Router</text>
                    <text x="405" y="100" textAnchor="middle" fill="#fcd34d" fontSize="10">Task / Priority</text>

                    {/* Arrow 3 */}
                    <line x1="470" y1="90" x2="500" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* GPU Inference Cluster */}
                    <rect x="500" y="50" width="180" height="80" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="2.5" />
                    <text x="590" y="75" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">GPU Inference Cluster</text>
                    <text x="590" y="93" textAnchor="middle" fill="#fca5a5" fontSize="10">Triton / TensorRT / ONNX</text>
                    <text x="590" y="108" textAnchor="middle" fill="#fca5a5" fontSize="10">Dynamic Batching</text>

                    {/* Arrow 4 */}
                    <line x1="680" y1="90" x2="710" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Post-Processing */}
                    <rect x="710" y="60" width="130" height="60" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="775" y="85" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Post-Processing</text>
                    <text x="775" y="100" textAnchor="middle" fill="#c4b5fd" fontSize="10">NMS / Filter / Format</text>

                    {/* Arrow 5 */}
                    <line x1="840" y1="90" x2="870" y2="90" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Output API */}
                    <rect x="870" y="60" width="130" height="60" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
                    <text x="935" y="85" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Output API</text>
                    <text x="935" y="100" textAnchor="middle" fill="#67e8f9" fontSize="10">gRPC / REST / Stream</text>

                    {/* === Row 2: Kafka Message Bus === */}
                    <rect x="100" y="160" width="800" height="40" rx="8" fill="#1a1a2e" stroke="#f97316" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="500" y="184" textAnchor="middle" fill="#fb923c" fontSize="12" fontWeight="600">Kafka Message Bus — Async Pipeline (Batch Processing Path)</text>

                    {/* Vertical connectors from main pipeline to Kafka */}
                    <line x1="245" y1="120" x2="245" y2="160" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="590" y1="130" x2="590" y2="160" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="775" y1="120" x2="775" y2="160" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* === Row 3: Supporting Infrastructure === */}
                    {/* Model Registry */}
                    <rect x="40" y="240" width="160" height="70" rx="10" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="120" y="265" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Model Registry</text>
                    <text x="120" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9">Versioning / Metadata</text>
                    <text x="120" y="293" textAnchor="middle" fill="#94a3b8" fontSize="9">A/B Tests / Rollback</text>

                    {/* Feature Store */}
                    <rect x="230" y="240" width="160" height="70" rx="10" fill="#1e293b" stroke="#f472b6" strokeWidth="1.5" />
                    <text x="310" y="265" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Feature Store (Redis)</text>
                    <text x="310" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9">Context Features</text>
                    <text x="310" y="293" textAnchor="middle" fill="#94a3b8" fontSize="9">User / Geo / Device</text>

                    {/* Monitoring */}
                    <rect x="420" y="240" width="160" height="70" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
                    <text x="500" y="265" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="500" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>
                    <text x="500" y="293" textAnchor="middle" fill="#94a3b8" fontSize="9">GPU / Latency / Drift</text>

                    {/* Training Pipeline */}
                    <rect x="610" y="240" width="160" height="70" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="690" y="265" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Training Pipeline</text>
                    <text x="690" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9">PyTorch / Distributed</text>
                    <text x="690" y="293" textAnchor="middle" fill="#94a3b8" fontSize="9">Data Loader / Augment</text>

                    {/* Data Lake */}
                    <rect x="800" y="240" width="160" height="70" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="880" y="265" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="600">Data Lake (S3)</text>
                    <text x="880" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9">Images / Annotations</text>
                    <text x="880" y="293" textAnchor="middle" fill="#94a3b8" fontSize="9">Versioned Datasets</text>

                    {/* Connectors from supporting infra to GPU cluster */}
                    <line x1="120" y1="240" x2="550" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="310" y1="240" x2="570" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="500" y1="240" x2="590" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="690" y1="240" x2="120" y2="310" stroke="none" />

                    {/* === Row 4: GPU Detail Boxes === */}
                    <text x="550" y="355" textAnchor="middle" fill="#f1f5f9" fontSize="14" fontWeight="700">GPU Inference Cluster Detail</text>

                    {/* GPU Pool boxes */}
                    <rect x="40" y="375" width="200" height="90" rx="8" fill="#1a1a2e" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="140" y="398" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Detection Pool</text>
                    <text x="140" y="415" textAnchor="middle" fill="#94a3b8" fontSize="9">YOLO v8 / RT-DETR</text>
                    <text x="140" y="430" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch: 32 | Latency: 8ms</text>
                    <text x="140" y="448" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">120 GPUs | 87% Util</text>

                    <rect x="270" y="375" width="200" height="90" rx="8" fill="#1a1a2e" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="370" y="398" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Classification Pool</text>
                    <text x="370" y="415" textAnchor="middle" fill="#94a3b8" fontSize="9">EfficientNet / ViT</text>
                    <text x="370" y="430" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch: 64 | Latency: 5ms</text>
                    <text x="370" y="448" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">80 GPUs | 82% Util</text>

                    <rect x="500" y="375" width="200" height="90" rx="8" fill="#1a1a2e" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="600" y="398" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Segmentation Pool</text>
                    <text x="600" y="415" textAnchor="middle" fill="#94a3b8" fontSize="9">SAM / Mask R-CNN</text>
                    <text x="600" y="430" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch: 16 | Latency: 25ms</text>
                    <text x="600" y="448" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">60 GPUs | 78% Util</text>

                    <rect x="730" y="375" width="200" height="90" rx="8" fill="#1a1a2e" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="830" y="398" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Embedding Pool</text>
                    <text x="830" y="415" textAnchor="middle" fill="#94a3b8" fontSize="9">CLIP / DINOv2</text>
                    <text x="830" y="430" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch: 128 | Latency: 12ms</text>
                    <text x="830" y="448" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">40 GPUs | 91% Util</text>

                    {/* === Row 5: Edge + Storage === */}
                    <text x="550" y="510" textAnchor="middle" fill="#f1f5f9" fontSize="14" fontWeight="700">Edge Deployment and Storage Layer</text>

                    <rect x="40" y="530" width="200" height="70" rx="8" fill="#1a1a2e" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="140" y="555" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Edge Devices</text>
                    <text x="140" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Jetson / Mobile NPU</text>
                    <text x="140" y="585" textAnchor="middle" fill="#94a3b8" fontSize="9">INT8 / TensorRT-Lite</text>

                    <rect x="270" y="530" width="200" height="70" rx="8" fill="#1a1a2e" stroke="#f472b6" strokeWidth="1.5" />
                    <text x="370" y="555" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Model Optimizer</text>
                    <text x="370" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Quantization / Pruning</text>
                    <text x="370" y="585" textAnchor="middle" fill="#94a3b8" fontSize="9">Distillation / NAS</text>

                    <rect x="500" y="530" width="200" height="70" rx="8" fill="#1a1a2e" stroke="#34d399" strokeWidth="1.5" />
                    <text x="600" y="555" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Result Store (PostgreSQL)</text>
                    <text x="600" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Predictions / Metadata</text>
                    <text x="600" y="585" textAnchor="middle" fill="#94a3b8" fontSize="9">Audit Trail / Analytics</text>

                    <rect x="730" y="530" width="200" height="70" rx="8" fill="#1a1a2e" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="830" y="555" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Annotation Platform</text>
                    <text x="830" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Label Studio / Scale AI</text>
                    <text x="830" y="585" textAnchor="middle" fill="#94a3b8" fontSize="9">Active Learning Loop</text>

                    {/* Feedback loop arrow from Result Store back to Training Pipeline */}
                    <path d="M 600 600 L 600 640 L 690 640 L 690 310" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowheadGold)" />
                    <text x="700" y="655" fill="#fcd34d" fontSize="9" fontWeight="600">Feedback Loop</text>

                    {/* Feedback loop from Annotation back to Data Lake */}
                    <path d="M 880 600 L 880 640 L 960 640 L 960 310" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowheadBlue)" />
                    <text x="935" y="655" fill="#7dd3fc" fontSize="9" fontWeight="600">New Labels</text>

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="arrowheadGold" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#fbbf24" />
                      </marker>
                      <marker id="arrowheadBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#38bdf8" />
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
                      title: 'Ingestion Layer',
                      desc: 'Accepts images via REST/gRPC API (synchronous, real-time) and via Kafka topics (asynchronous, batch). Video streams are decoded into individual frames by a dedicated frame extraction service. Why two paths? Real-time use cases (autonomous driving, live moderation) cannot tolerate queue latency. Batch use cases (catalog tagging, nightly reprocessing) benefit from queue-based load leveling and retry semantics.',
                    },
                    {
                      title: 'Preprocessing Layer',
                      desc: 'CPU worker pools decode image formats (JPEG, PNG, WebP, HEIC), resize to model input dimensions, normalize pixel values, and apply any required augmentations. Runs on CPU-only nodes — GPUs are too expensive for this work. The preprocessing service is stateless and horizontally scalable. Output: normalized tensors in a standardized format, written to shared memory or transmitted via gRPC.',
                    },
                    {
                      title: 'Model Router',
                      desc: 'A lightweight decision engine that examines image metadata (source, task type, priority, image characteristics) and routes to the appropriate model pool. For cascade pipelines, the router also receives intermediate results and decides whether to invoke the next model. Why a dedicated router instead of hardcoded logic? Because routing rules change frequently (new model versions, A/B tests, load shedding) and must be updated without redeploying the pipeline.',
                    },
                    {
                      title: 'GPU Inference Cluster',
                      desc: 'The core of the system. Multiple GPU pools, each dedicated to a model family (detection, classification, segmentation, embedding). Each pool runs Triton Inference Server with dynamic batching enabled. Models are loaded from the model registry and can be hot-swapped. Kubernetes manages scheduling, auto-scaling, and health checks. This is where 80%+ of the system cost lies.',
                    },
                    {
                      title: 'Post-Processing Layer',
                      desc: 'Converts raw model outputs into actionable results. For detection: non-maximum suppression (NMS) to filter overlapping bounding boxes. For classification: top-K labels with confidence scores. For segmentation: polygon extraction and area computation. Runs on CPU. Results are written to the result store and optionally pushed to downstream consumers.',
                    },
                    {
                      title: 'Supporting Infrastructure',
                      desc: 'Model Registry stores and versions all model artifacts. Feature Store (Redis) provides sub-millisecond lookups for contextual features. Monitoring (Prometheus + Grafana) tracks GPU utilization, inference latency, model accuracy, and data drift. Training Pipeline retrains models on new labeled data and pushes to the registry. Data Lake (S3) stores raw images, annotations, and versioned datasets.',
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

          {/* ============ IMAGE PREPROCESSING & AUGMENTATION ============ */}
          <section id="preprocessing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖼️</span>
                  Image Preprocessing and Augmentation Pipeline
                </h2>
                <p>
                  Preprocessing is the unsung hero of CV pipelines. If preprocessing is too slow, GPUs
                  starve for data and utilization drops. If preprocessing produces inconsistent results
                  between training and inference, model accuracy degrades silently. This stage must be
                  both <strong>fast</strong> and <strong>deterministic</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Inference Preprocessing Pipeline
                </h3>
                <p>
                  Every image must pass through a standardized transformation before it reaches a model.
                  The order of operations matters — applying normalization before resizing produces different
                  results than the reverse.
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Decode (1-3ms)',
                      desc: 'Convert raw bytes (JPEG, PNG, WebP, HEIC) into a pixel array. Use libjpeg-turbo for JPEG (2-4x faster than standard libjpeg) and hardware-accelerated NVJPEG on GPU nodes. At 1,740 images/second, decoding alone requires 8-12 CPU cores.',
                    },
                    {
                      title: 'Resize (0.5-1ms)',
                      desc: 'Scale to model input dimensions (e.g., 224x224 for classification, 640x640 for YOLO). Use bilinear interpolation — it matches what was used during training. Using a different interpolation method (nearest-neighbor, bicubic) causes a subtle accuracy drop because the model sees pixel distributions it was not trained on.',
                    },
                    {
                      title: 'Color Space Conversion (0.2ms)',
                      desc: 'Convert from BGR (OpenCV default) to RGB (PyTorch/TensorFlow default). A trivial step, but getting this wrong silently degrades accuracy by 2-5%. This is one of the most common production bugs in CV pipelines.',
                    },
                    {
                      title: 'Normalization (0.1ms)',
                      desc: 'Subtract dataset mean and divide by standard deviation. For ImageNet-pretrained models: mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]. These values MUST match training exactly. Using [0, 1] normalization on a model trained with ImageNet normalization silently reduces accuracy.',
                    },
                    {
                      title: 'Tensor Conversion (0.3ms)',
                      desc: 'Convert from HWC (height, width, channels) numpy array to CHW (channels, height, width) tensor in the target framework format. Copy to GPU memory if performing GPU preprocessing. Use pinned memory for faster CPU-to-GPU transfer.',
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
                  Training Augmentation Pipeline
                </h3>
                <p>
                  Data augmentation artificially increases training data diversity, improving model
                  generalization. The augmentation pipeline must be reproducible (seeded random) and
                  efficient (GPU-accelerated for large-scale training).
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Augmentation</th>
                        <th>Effect</th>
                        <th>Probability</th>
                        <th>Why It Helps</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Random Horizontal Flip</td>
                        <td>Mirror image left-right</td>
                        <td><code>0.5</code></td>
                        <td>Objects appear from both directions in real scenes. Doubles effective dataset size.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Random Crop + Resize</td>
                        <td>Crop 80-100% of image, resize back</td>
                        <td><code>1.0</code></td>
                        <td>Forces model to recognize objects at different scales and positions. Prevents overfitting to centered objects.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Color Jitter</td>
                        <td>Adjust brightness, contrast, saturation, hue</td>
                        <td><code>0.8</code></td>
                        <td>Real images have varying lighting conditions. Model must be invariant to color shifts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mixup / CutMix</td>
                        <td>Blend two images and their labels</td>
                        <td><code>0.3</code></td>
                        <td>Regularization technique. Reduces overconfident predictions and improves calibration by 5-10%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mosaic (YOLO)</td>
                        <td>Combine 4 images into one grid</td>
                        <td><code>1.0</code></td>
                        <td>Specific to detection. Forces model to detect small objects and multiple objects simultaneously. Improves mAP by 3-5%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Production preprocessing pipeline — must match training exactly
import torchvision.transforms as T

inference_transform = T.Compose([
    T.Resize(256),                           # Resize shortest edge to 256
    T.CenterCrop(224),                       # Crop center 224x224
    T.ToTensor(),                            # Convert to [0, 1] float tensor
    T.Normalize(                             # ImageNet normalization
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    ),
])

training_transform = T.Compose([
    T.RandomResizedCrop(224, scale=(0.8, 1.0)),
    T.RandomHorizontalFlip(p=0.5),
    T.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2, hue=0.1),
    T.ToTensor(),
    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Training-Serving Skew</strong>
                    The number one silent failure in production CV pipelines is training-serving skew: the
                    preprocessing applied during training differs from inference. Common causes include
                    different resize interpolation methods, different normalization values, BGR vs. RGB
                    mismatch, and different JPEG decoding libraries. Always store the preprocessing
                    configuration alongside the model artifact in the model registry.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL ARCHITECTURE ZOO ============ */}
          <section id="model-zoo">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏛️</span>
                  Model Architecture Zoo
                </h2>
                <p>
                  A production CV pipeline does not use a single model. It deploys a{' '}
                  <strong>zoo of specialized architectures</strong>, each optimized for a specific task.
                  Understanding the trade-offs between architectures is critical for system design because
                  model choice directly determines GPU requirements, latency budgets, and accuracy.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>Task</th>
                        <th>Params</th>
                        <th>Latency (A100)</th>
                        <th>Throughput</th>
                        <th>Accuracy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ResNet-50</td>
                        <td>Classification</td>
                        <td>25M</td>
                        <td><code>3.2ms</code></td>
                        <td><code>~300 img/s</code></td>
                        <td>76.1% Top-1 (ImageNet)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EfficientNet-B4</td>
                        <td>Classification</td>
                        <td>19M</td>
                        <td><code>5.8ms</code></td>
                        <td><code>~170 img/s</code></td>
                        <td>82.9% Top-1 (ImageNet)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-Large/16</td>
                        <td>Classification</td>
                        <td>304M</td>
                        <td><code>12.5ms</code></td>
                        <td><code>~80 img/s</code></td>
                        <td>87.8% Top-1 (ImageNet)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLO v8-Large</td>
                        <td>Detection</td>
                        <td>43M</td>
                        <td><code>8.1ms</code></td>
                        <td><code>~120 img/s</code></td>
                        <td>52.9% mAP (COCO)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RT-DETR-L</td>
                        <td>Detection</td>
                        <td>32M</td>
                        <td><code>9.3ms</code></td>
                        <td><code>~105 img/s</code></td>
                        <td>53.0% mAP (COCO)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SAM (ViT-H)</td>
                        <td>Segmentation</td>
                        <td>636M</td>
                        <td><code>25ms</code></td>
                        <td><code>~40 img/s</code></td>
                        <td>High (zero-shot)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP ViT-L/14</td>
                        <td>Embedding</td>
                        <td>427M</td>
                        <td><code>7.8ms</code></td>
                        <td><code>~128 img/s</code></td>
                        <td>75.5% Zero-shot (ImageNet)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Architecture Deep Dives
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔲',
                      title: 'ResNet (Residual Networks)',
                      desc: 'Introduced skip connections that solved the vanishing gradient problem, enabling training of 100+ layer networks. ResNet-50 remains the industry workhorse for classification due to its excellent speed/accuracy trade-off. In production, often used as the backbone for larger detection and segmentation models. TensorRT optimized ResNet-50 achieves 0.8ms latency on A100.',
                    },
                    {
                      icon: '⚡',
                      title: 'EfficientNet (Compound Scaling)',
                      desc: 'Uses neural architecture search (NAS) to find optimal width, depth, and resolution scaling ratios. EfficientNet-B4 achieves higher accuracy than ResNet-152 with 8x fewer parameters. Ideal for edge deployment where model size is constrained. The inverted residual blocks are highly optimizable by TensorRT.',
                    },
                    {
                      icon: '🎯',
                      title: 'YOLO (You Only Look Once)',
                      desc: 'Single-shot detector that processes the entire image in one forward pass. YOLO v8 represents the latest evolution with decoupled head design and anchor-free detection. Production choice for real-time detection because it achieves the best latency/accuracy balance. Tesla uses a YOLO-variant for real-time obstacle detection.',
                    },
                    {
                      icon: '✂️',
                      title: 'SAM (Segment Anything Model)',
                      desc: 'Meta\'s foundation model for segmentation. Uses a ViT encoder with a prompt decoder. Can segment any object with zero-shot capability (no fine-tuning needed). In production, the image encoder runs once and the lightweight mask decoder runs per prompt. Amortized cost: 25ms encoder + 5ms per mask.',
                    },
                    {
                      icon: '🔮',
                      title: 'ViT (Vision Transformer)',
                      desc: 'Applies the transformer architecture from NLP to images by splitting images into 16x16 patches and treating them as tokens. ViT-Large achieves state-of-the-art accuracy but requires more compute than CNNs for the same throughput. Best suited for tasks where accuracy is paramount and latency budget is generous (content understanding, search indexing).',
                    },
                    {
                      icon: '🔗',
                      title: 'CLIP (Contrastive Language-Image Pre-training)',
                      desc: 'Joint vision-language model trained on 400M image-text pairs. Generates image embeddings that live in the same space as text embeddings. Enables zero-shot classification, image search, and content understanding without task-specific fine-tuning. Production use: generate embeddings for every uploaded image, store in a vector database, enable semantic search.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Model Selection Framework</strong>
                    <br />
                    When choosing a model for production, evaluate along three axes:
                    (1) <strong>Accuracy</strong> — Does it meet the minimum quality bar for the use case?
                    (2) <strong>Latency</strong> — Does it fit within the p99 latency budget after TensorRT optimization?
                    (3) <strong>Cost</strong> — How many GPUs are needed for the target throughput?
                    The optimal model is the one that meets the accuracy threshold with the lowest cost.
                    Accuracy beyond the threshold is wasted GPU cycles.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GPU-OPTIMIZED INFERENCE ============ */}
          <section id="gpu-inference">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  GPU-Optimized Inference
                </h2>
                <p>
                  GPU inference optimization is where the system design becomes ML-specific. The difference
                  between a naive deployment and an optimized one is 3-10x in throughput — equivalent to
                  millions of dollars in annual GPU costs. This section covers the key optimization techniques
                  that every production CV pipeline must implement.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  TensorRT Optimization Pipeline
                </h3>
                <p>
                  NVIDIA TensorRT is the industry standard for inference optimization on NVIDIA GPUs. It
                  transforms a trained model into a highly optimized inference engine through a series of
                  graph-level and kernel-level optimizations.
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Layer Fusion',
                      desc: 'TensorRT identifies sequences of operations (Conv + BatchNorm + ReLU) that can be fused into a single CUDA kernel. This eliminates intermediate memory reads/writes and kernel launch overhead. A typical ResNet-50 goes from 100+ individual operations to 30-40 fused kernels. Speedup: 1.3-1.5x.',
                    },
                    {
                      title: 'Precision Calibration (FP32 to FP16/INT8)',
                      desc: 'FP32 models use 4 bytes per weight. FP16 uses 2 bytes (2x throughput), INT8 uses 1 byte (4x throughput). INT8 requires calibration: run a representative dataset through the model to determine per-layer scaling factors that minimize quantization error. Typical accuracy loss: FP16 is lossless, INT8 loses 0.5-1% accuracy. Speedup: FP16 is 2x, INT8 is 3-4x.',
                    },
                    {
                      title: 'Kernel Auto-Tuning',
                      desc: 'TensorRT benchmarks multiple CUDA kernel implementations for each operation on the target GPU. A convolution can be implemented as direct convolution, FFT, or Winograd — the fastest for the specific tensor dimensions is selected. This is GPU-architecture-specific: the optimal kernel for A100 differs from V100.',
                    },
                    {
                      title: 'Dynamic Shape Optimization',
                      desc: 'Models are compiled with optimization profiles that define min/max/optimal input dimensions. TensorRT generates kernels optimized for the optimal dimension but capable of handling the full range. This enables dynamic batching: the engine accepts batches of 1 to 64 without recompilation.',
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
                  ONNX as the Universal Model Format
                </h3>
                <p>
                  Models are trained in different frameworks (<TechTooltip techId="pytorch">PyTorch</TechTooltip>,{' '}
                  <TechTooltip techId="tensorflow">TensorFlow</TechTooltip>, JAX) but must be served by a
                  single inference runtime. ONNX (Open Neural Network Exchange) provides a framework-agnostic
                  intermediate representation. The deployment flow is:{' '}
                  <code>PyTorch model → ONNX export → TensorRT engine</code>.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Export PyTorch model to ONNX, then optimize with TensorRT
import torch
import tensorrt as trt

# Step 1: Export to ONNX
model = load_trained_model("resnet50_v2.3")
dummy_input = torch.randn(1, 3, 224, 224, device="cuda")
torch.onnx.export(
    model, dummy_input, "resnet50.onnx",
    input_names=["input"],
    output_names=["output"],
    dynamic_axes={"input": {0: "batch_size"}, "output": {0: "batch_size"}},
    opset_version=17,
)

# Step 2: Build TensorRT engine with INT8 calibration
builder = trt.Builder(TRT_LOGGER)
config = builder.create_builder_config()
config.set_flag(trt.BuilderFlag.INT8)
config.int8_calibrator = ImageNetCalibrator(calibration_dataset)
config.set_memory_pool_limit(trt.MemoryPoolType.WORKSPACE, 4 << 30)  # 4GB

# Optimization profiles for dynamic batching
profile = builder.create_optimization_profile()
profile.set_shape("input", min=(1, 3, 224, 224), opt=(32, 3, 224, 224), max=(64, 3, 224, 224))
config.add_optimization_profile(profile)

engine = builder.build_serialized_network(network, config)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Batching Strategy
                </h3>
                <p>
                  Dynamic batching is the single most impactful optimization for inference throughput. Instead
                  of processing one image at a time, the inference server collects multiple requests and
                  processes them as a single GPU batch.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Batch Size</th>
                        <th>Latency (ResNet-50)</th>
                        <th>Throughput</th>
                        <th>GPU Utilization</th>
                        <th>Latency per Image</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1</td>
                        <td><code>3.2ms</code></td>
                        <td><code>312 img/s</code></td>
                        <td style={{ color: '#ef4444' }}>12%</td>
                        <td><code>3.2ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>8</td>
                        <td><code>5.1ms</code></td>
                        <td><code>1,568 img/s</code></td>
                        <td style={{ color: '#f59e0b' }}>48%</td>
                        <td><code>0.64ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>32</td>
                        <td><code>10.5ms</code></td>
                        <td><code>3,047 img/s</code></td>
                        <td style={{ color: '#10b981' }}>82%</td>
                        <td><code>0.33ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>64</td>
                        <td><code>18.2ms</code></td>
                        <td><code>3,516 img/s</code></td>
                        <td style={{ color: '#10b981' }}>91%</td>
                        <td><code>0.28ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>128</td>
                        <td><code>34ms</code></td>
                        <td><code>3,764 img/s</code></td>
                        <td style={{ color: '#10b981' }}>95%</td>
                        <td><code>0.27ms</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>The trade-off is clear:</strong> larger batches increase throughput but also
                  increase individual request latency (because each request waits for the batch to fill).
                  The optimal batch size depends on the latency SLA. For a 50ms p99 budget with 10ms of
                  network overhead, the inference budget is 40ms, which allows a batch size of 64 for ResNet-50.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Triton Dynamic Batching Configuration</strong>
                    <br />
                    Triton Inference Server implements dynamic batching natively. Configure{' '}
                    <code>max_batch_size</code> and <code>max_queue_delay_microseconds</code>. For example:
                    max_batch_size=64, max_queue_delay=5000us (5ms). Triton will collect requests for up to
                    5ms, form the largest possible batch (up to 64), and execute. If the queue fills to 64
                    before 5ms, it fires immediately. This balances throughput and latency automatically.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  GPU Memory Management
                </h3>
                <p>
                  An NVIDIA A100 has 80GB of HBM2e memory. This memory must hold model weights, input
                  tensors, intermediate activations, and output tensors. Poor memory management leads to
                  out-of-memory (OOM) errors or underutilization.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Weights (FP16)</th>
                        <th>Activations (Batch 32)</th>
                        <th>Total per GPU</th>
                        <th>Models per A100</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ResNet-50</td>
                        <td>50 MB</td>
                        <td>200 MB</td>
                        <td>250 MB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~20 instances</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLO v8-L</td>
                        <td>86 MB</td>
                        <td>800 MB</td>
                        <td>886 MB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~8 instances</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-Large</td>
                        <td>608 MB</td>
                        <td>1.2 GB</td>
                        <td>1.8 GB</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>~4 instances</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SAM (ViT-H)</td>
                        <td>1.27 GB</td>
                        <td>3.5 GB</td>
                        <td>4.77 GB</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>~2 instances</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Multi-Model Co-location</strong>
                    <br />
                    Triton supports loading multiple models on the same GPU. A single A100 can simultaneously
                    serve ResNet-50 (250MB), YOLO v8-L (886MB), and a CLIP encoder (850MB) — totaling under
                    2GB, leaving 78GB free for batching. This is far more cost-efficient than dedicating one
                    GPU per model. The trade-off: models share GPU compute, so peak throughput per model decreases.
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> GPU scheduling handles the allocation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-MODEL ORCHESTRATION ============ */}
          <section id="orchestration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Multi-Model Orchestration
                </h2>
                <p>
                  Production CV systems rarely use a single model. Instead, they compose multiple models
                  into pipelines that balance accuracy, latency, and cost. The orchestration strategy
                  determines how models interact and is a critical design decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Orchestration Patterns
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔗',
                      title: 'Cascade (Sequential)',
                      desc: 'Models run in sequence: Model A output feeds Model B input. Example: YOLO detects objects, then a classifier identifies each crop. Only crops above a confidence threshold reach the classifier. Benefit: 80% of images may not need the expensive second model. Cost: adds latency (sum of both models). Use when accuracy requires specialization and early-exit is possible.',
                    },
                    {
                      icon: '🗳️',
                      title: 'Ensemble (Parallel)',
                      desc: 'Multiple models process the same input simultaneously, and their outputs are combined (averaging, voting, or weighted fusion). Example: three different detection models vote on bounding boxes. Benefit: reduces variance and improves accuracy by 2-5%. Cost: 3x GPU compute. Use only when accuracy improvement justifies the cost (medical imaging, safety-critical systems).',
                    },
                    {
                      icon: '🚦',
                      title: 'Router (Conditional)',
                      desc: 'A lightweight router model (or rule engine) examines the input and selects which model to invoke. Example: blurry images go to an enhancement model first; clear images go directly to detection. Benefit: avoids wasting GPU on unnecessary processing. Cost: router adds 1-2ms of overhead. Use when inputs have heterogeneous characteristics.',
                    },
                    {
                      icon: '🧪',
                      title: 'A/B Testing',
                      desc: 'Traffic is split between model versions (e.g., 90% to production model, 10% to candidate). Both versions process the same inputs, but only the production model\'s output is served. The candidate\'s output is logged for offline comparison. Benefit: safe model updates with statistical validation. Cost: additional GPU for shadow traffic.',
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
                  Cascade Pipeline: Detailed Example
                </h3>
                <p>
                  A content moderation pipeline at Meta illustrates the cascade pattern. The goal: classify
                  every uploaded image as safe, unsafe, or borderline.
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Stage 1: Lightweight Classifier (EfficientNet-B0, 2ms)',
                      desc: 'A small, fast model classifies images into "clearly safe" (85% of traffic), "clearly unsafe" (3%), or "needs review" (12%). Clearly safe images exit the pipeline immediately — no further GPU cost. Clearly unsafe images are flagged and removed. Only 12% of images proceed to Stage 2.',
                    },
                    {
                      title: 'Stage 2: Heavy Classifier (ViT-Large, 12ms)',
                      desc: 'A large, accurate model analyzes the borderline images. It classifies into fine-grained categories (violence, nudity, hate symbols, self-harm). This model has 99.2% accuracy on borderline cases. 90% of borderline images are resolved here.',
                    },
                    {
                      title: 'Stage 3: Object Detection (YOLO v8, 8ms)',
                      desc: 'For the remaining 1.2% of images that are still ambiguous, a detection model localizes specific problematic regions. The detected regions are cropped and sent to a specialized classifier for the detected category.',
                    },
                    {
                      title: 'Stage 4: Human Review Queue',
                      desc: 'The 0.1% of images that cannot be confidently classified by any model are queued for human review. The pipeline provides the model\'s best guess, confidence scores, and flagged regions to assist human reviewers.',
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
                    <strong>Cascade Efficiency Calculation</strong>
                    <br />
                    Without cascade: Every image goes through ViT-Large at 12ms. Total GPU cost: 50M x 12ms = 600K GPU-seconds/day.
                    <br />
                    With cascade: 85% exit at Stage 1 (2ms), 12% hit Stage 2 (14ms total), 2.9% hit Stage 3 (22ms total), 0.1% hit Stage 4.
                    Weighted average: (0.85 x 2) + (0.12 x 14) + (0.029 x 22) + (0.001 x 22) = 3.98ms.
                    <br />
                    Total GPU cost: 50M x 3.98ms = 199K GPU-seconds/day. That is a <strong>3x cost reduction</strong> with
                    the same end accuracy.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Orchestration Configuration
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Pipeline orchestration config (model_pipeline.yaml)
pipeline:
  name: content_moderation_v3
  strategy: cascade
  timeout_ms: 100
  stages:
    - name: fast_filter
      model: efficientnet_b0_moderation
      version: "2.1.4"
      exit_conditions:
        - confidence >= 0.95 AND label == "safe"    # Early exit
        - confidence >= 0.99 AND label == "unsafe"   # Early flag
      batch_size: 64
      max_latency_ms: 5

    - name: deep_analysis
      model: vit_large_moderation
      version: "1.8.2"
      exit_conditions:
        - confidence >= 0.90
      batch_size: 32
      max_latency_ms: 20

    - name: region_detection
      model: yolo_v8_moderation
      version: "3.0.1"
      batch_size: 16
      max_latency_ms: 15

  fallback:
    action: queue_for_human_review
    priority: high`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING DATA MANAGEMENT ============ */}
          <section id="training-data">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Training Data Management
                </h2>
                <p>
                  The quality of a CV model is bounded by the quality of its training data. At scale,
                  managing petabytes of images with billions of annotations is itself a distributed systems
                  problem. The training data pipeline must support versioning, quality validation, and
                  continuous improvement through active learning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Data Versioning and Lineage
                </h3>
                <p>
                  Every model in production is trained on a specific dataset version. When a model degrades,
                  the first question is: "What data was it trained on?" Without versioning, this question
                  is unanswerable.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Tool</th>
                        <th>Purpose</th>
                        <th>Why This Tool</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image Storage</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Store raw images and processed variants</td>
                        <td>Unlimited capacity, 11 nines durability, lifecycle tiering for cost optimization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dataset Versioning</td>
                        <td><code>DVC + Git</code></td>
                        <td>Version datasets like code</td>
                        <td>Tracks which images are in each dataset version. Git-like branching for dataset experiments. Lightweight metadata in Git, heavy data in S3.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annotation Store</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Store labels, bounding boxes, segmentation masks</td>
                        <td>Relational queries for filtering ("all images with 'pedestrian' label annotated after Jan 2026"). ACID for annotation correctness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Validation</td>
                        <td><code>Great Expectations</code></td>
                        <td>Validate data quality before training</td>
                        <td>Catches corrupted images, label distribution shifts, and missing annotations before they poison a training run.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Computation</td>
                        <td><code><TechTooltip techId="spark">Spark</TechTooltip></code></td>
                        <td>Batch compute features over large datasets</td>
                        <td>Distributed processing of 50M+ images for feature extraction, deduplication, and statistics.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Active Learning Loop
                </h3>
                <p>
                  Active learning is the process of using production model predictions to identify which
                  new images would be most valuable to label. Instead of labeling random images (expensive
                  and wasteful), we prioritize images where the model is least confident.
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Production Inference with Confidence Logging',
                      desc: 'Every prediction includes a confidence score. Images with confidence between 0.4-0.6 (the model is uncertain) are flagged. These are the images that would most improve the model if labeled correctly.',
                    },
                    {
                      title: 'Sampling and Prioritization',
                      desc: 'From flagged images, a sampling strategy selects a diverse subset (avoiding redundant similar images). Diversity sampling ensures we cover different failure modes rather than over-representing one type.',
                    },
                    {
                      title: 'Annotation Pipeline',
                      desc: 'Selected images are sent to an annotation platform (Label Studio or Scale AI). For detection tasks, annotators draw bounding boxes. For classification, they assign labels. Quality control: each image is labeled by 3 annotators; majority vote determines the label.',
                    },
                    {
                      title: 'Dataset Integration and Retraining',
                      desc: 'New annotations are merged into the training dataset (new DVC version). A retraining job is triggered. The new model is evaluated against a held-out test set. If accuracy improves, it enters the A/B testing pipeline for gradual rollout.',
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
                    <strong>Data Flywheel Effect</strong>
                    <br />
                    The active learning loop creates a virtuous cycle: better models produce better uncertainty
                    estimates, which select more informative training examples, which train better models.
                    Tesla leverages this at massive scale — every Tesla on the road generates training data
                    that improves Autopilot, which makes every Tesla better, which generates more data.
                    This data flywheel is a durable competitive advantage.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Data Quality Metrics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Target</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Accuracy</td>
                        <td><code>greater than 98%</code></td>
                        <td>Noisy labels directly degrade model accuracy. At 1% label noise, model accuracy drops ~0.5%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inter-Annotator Agreement</td>
                        <td><code>Cohen kappa greater than 0.85</code></td>
                        <td>If annotators disagree, the task definition is ambiguous. Fix the annotation guidelines, not the model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Class Balance Ratio</td>
                        <td><code>No class below 5% representation</code></td>
                        <td>Severe class imbalance causes the model to ignore rare classes. Over-sample minority classes or use focal loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Duplicate Rate</td>
                        <td><code>less than 1%</code></td>
                        <td>Duplicate images in train and test sets cause artificially inflated accuracy. Use perceptual hashing for deduplication.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EDGE DEPLOYMENT ============ */}
          <section id="edge-deployment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📱</span>
                  Edge Deployment and Model Optimization
                </h2>
                <p>
                  Not all inference can happen in the cloud. Autonomous vehicles, mobile cameras, and IoT
                  devices require on-device inference with strict latency, power, and connectivity constraints.
                  Edge deployment transforms a cloud-optimized model into one that runs on hardware with
                  1/100th the compute power.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Optimization Techniques
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Size Reduction</th>
                        <th>Speed Improvement</th>
                        <th>Accuracy Impact</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quantization (INT8)</td>
                        <td>4x smaller</td>
                        <td>2-4x faster</td>
                        <td>-0.5 to -1%</td>
                        <td>Always. Best effort-to-impact ratio. Every production model should be quantized.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Structured Pruning</td>
                        <td>2-5x smaller</td>
                        <td>1.5-3x faster</td>
                        <td>-1 to -3%</td>
                        <td>When quantization alone is not enough. Prune then quantize for compound speedup.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge Distillation</td>
                        <td>10-50x smaller</td>
                        <td>5-20x faster</td>
                        <td>-2 to -5%</td>
                        <td>When target hardware is severely constrained (mobile, microcontrollers). Train a small student to mimic a large teacher.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Neural Architecture Search</td>
                        <td>Optimal for target</td>
                        <td>Optimal for target</td>
                        <td>Matches or beats hand-designed</td>
                        <td>When deploying to a specific hardware platform at massive scale (Apple Neural Engine, Qualcomm Hexagon DSP).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ONNX Runtime Mobile</td>
                        <td>Varies</td>
                        <td>1.5-2x vs. framework</td>
                        <td>None (lossless)</td>
                        <td>Always for mobile deployment. Eliminates framework overhead (PyTorch Mobile, TFLite are alternatives).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Edge Hardware Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Device</th>
                        <th>Compute (TOPS)</th>
                        <th>Memory</th>
                        <th>Power</th>
                        <th>ResNet-50 Latency</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVIDIA Jetson AGX Orin</td>
                        <td>275 TOPS</td>
                        <td>64 GB</td>
                        <td>60W</td>
                        <td><code>1.2ms</code></td>
                        <td>Autonomous vehicles, robotics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Apple M2 Neural Engine</td>
                        <td>15.8 TOPS</td>
                        <td>Shared</td>
                        <td>8W</td>
                        <td><code>4ms</code></td>
                        <td>iPhone/iPad on-device inference</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Google Coral Edge TPU</td>
                        <td>4 TOPS</td>
                        <td>8 MB</td>
                        <td>2W</td>
                        <td><code>12ms</code></td>
                        <td>IoT, smart cameras, retail</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Qualcomm Snapdragon 8 Gen 3</td>
                        <td>73 TOPS</td>
                        <td>Shared</td>
                        <td>5W</td>
                        <td><code>3ms</code></td>
                        <td>Android smartphones, AR glasses</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cloud-Edge Hybrid Architecture
                </h3>
                <p>
                  The optimal deployment often splits inference between edge and cloud. The edge handles
                  latency-critical, privacy-sensitive, or connectivity-challenged workloads. The cloud
                  handles complex multi-model pipelines and batch processing.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📱',
                      title: 'Edge (On-Device)',
                      desc: 'Fast, lightweight models for immediate decisions. Example: Tesla runs object detection on-vehicle for real-time steering. Latency: 5-20ms. Models: quantized YOLO, MobileNet. Advantages: zero network latency, works offline, privacy-preserving (data never leaves device).',
                    },
                    {
                      icon: '☁️',
                      title: 'Cloud (Server-Side)',
                      desc: 'Heavy, accurate models for complex analysis. Example: Tesla uploads "interesting" frames to the cloud for detailed scene understanding and training data collection. Latency: 100-500ms. Models: ViT-Large, SAM, ensemble pipelines. Advantages: unlimited compute, latest model versions, multi-model orchestration.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Edge Model Update Strategy</strong>
                    <br />
                    Edge models cannot be updated instantly like cloud models. Tesla pushes model updates
                    via over-the-air (OTA) firmware updates, typically monthly. The challenge: validating
                    that the new model performs well across all hardware variants in the fleet. Solution:
                    staged rollout — push to 1% of fleet, monitor for 48 hours, expand to 10%, then 100%.
                    This mirrors canary deployments in cloud infrastructure but on a hardware fleet.
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Edge model optimization pipeline
import torch
from torch.quantization import quantize_dynamic, quantize_fx
import onnxruntime as ort

# Step 1: Knowledge Distillation (train small student from large teacher)
teacher = load_model("vit_large_detection")       # 304M params, 12ms
student = create_model("mobilenetv3_detection")    # 5.4M params
student = distill(teacher, student, train_loader)  # Student learns teacher's outputs

# Step 2: Quantization-Aware Training (QAT)
student.qconfig = torch.quantization.get_default_qat_qconfig("fbgemm")
student_prepared = quantize_fx.prepare_qat(student)
train(student_prepared, train_loader, epochs=10)   # Fine-tune with fake quantization
student_int8 = quantize_fx.convert(student_prepared)  # Convert to INT8

# Step 3: Export for target hardware
torch.onnx.export(student_int8, dummy_input, "student_int8.onnx")

# Step 4: Optimize for specific edge runtime
session = ort.InferenceSession(
    "student_int8.onnx",
    providers=["TensorrtExecutionProvider", "CUDAExecutionProvider"],
)
# Final model: 5.4M params, INT8, 1.5ms on Jetson Orin`}</pre>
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
                  A senior engineer anticipates where the system will break. CV pipelines have unique
                  failure modes that do not exist in traditional web systems — GPU memory leaks, model drift,
                  and preprocessing skew can silently degrade the system without triggering standard alerts.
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
                        <td>Batch size too large for model + input size combination. Or memory fragmentation from model loading/unloading.</td>
                        <td>Set conservative memory limits per model. Use CUDA memory pool allocator. Monitor GPU memory via <TechTooltip techId="prometheus">Prometheus</TechTooltip> DCGM exporter.</td>
                        <td>Inference pod crashes, requests fail. Kubernetes restarts pod, but cold start (model loading) takes 30-60s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preprocessing Bottleneck</td>
                        <td>CPU preprocessing cannot keep up with GPU throughput. GPUs idle at 50% waiting for batches to form.</td>
                        <td>Use NVIDIA DALI for GPU-accelerated preprocessing. Add CPU preprocessing workers. Use NVJPEG for hardware decode.</td>
                        <td>GPU utilization drops to 30-40%. Latency increases because batches take longer to fill. Throughput drops proportionally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Drift</td>
                        <td>Production data distribution shifts away from training data distribution (seasonal changes, new camera types, different geographies).</td>
                        <td>Monitor prediction confidence distributions with <TechTooltip techId="grafana">Grafana</TechTooltip>. Set alerts on accuracy drops. Active learning pipeline for continuous improvement.</td>
                        <td>Model accuracy silently degrades over weeks. No alerts fire because the model is still running — it is just wrong more often.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Batch processing consumers cannot keep up during traffic spikes (e.g., a viral event generates 10x normal image uploads).</td>
                        <td>Auto-scale consumer pods based on <TechTooltip techId="kafka">Kafka</TechTooltip> consumer group lag metric. Set retention to 72 hours — no data loss even during extended lag.</td>
                        <td>Batch processing results are delayed by hours instead of minutes. Acceptable for batch but must not affect real-time path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training-Serving Skew</td>
                        <td>Preprocessing code differs between training pipeline and inference service. Different resize method, different normalization, different JPEG decoder.</td>
                        <td>Package preprocessing config with the model artifact in the model registry. Run automated skew detection tests in CI/CD.</td>
                        <td>Model accuracy drops 2-5% in production compared to offline evaluation. Extremely hard to debug because the model itself is correct — the inputs are wrong.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Node Failure</td>
                        <td>Hardware failure (GPU dies, power supply fails, network partition). At 500 GPUs, expect 1-2 failures per week.</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> detects unhealthy pods via liveness probes. Replacement pods schedule on healthy nodes within 60s. Model is pre-cached in <TechTooltip techId="redis">Redis</TechTooltip> for fast cold start.</td>
                        <td>Requests routed to dead node fail. Load balancer drains the node, but during the drain window (30-60s), some requests fail.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency</td>
                        <td>Loading a large model (ViT-Large: 600MB) from disk to GPU memory takes 15-30 seconds. During this time, the pod cannot serve traffic.</td>
                        <td>Keep warm spare pods for each model. Pre-load models on pod startup. Use model caching on local NVMe SSD instead of network storage.</td>
                        <td>Auto-scaling adds capacity too slowly during traffic spikes. New pods are not ready for 30s while existing pods are overloaded.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing model drift demonstrates ML systems maturity. Say: "The biggest
                    hidden risk in this design is model drift. I would monitor prediction confidence
                    distributions hourly and alert when the mean confidence drops below a threshold. This
                    catches degradation before users notice." This instantly signals ML infrastructure experience.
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
                  Every architectural decision is a trade-off. In CV pipelines, the primary trade-off
                  axis is <strong>accuracy vs. latency vs. cost</strong>. A senior engineer articulates
                  what is gained and what is sacrificed with each choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 Quantization</td>
                        <td>3-4x throughput improvement, 4x smaller model size</td>
                        <td>0.5-1% accuracy loss, requires calibration dataset, per-GPU compilation</td>
                        <td>At $10M/year GPU cost, a 3x throughput improvement saves $6.6M. The 0.5% accuracy loss is imperceptible in production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Batching</td>
                        <td>3-5x GPU utilization improvement</td>
                        <td>Added latency (batch fill time: 1-10ms), complexity in request queuing</td>
                        <td>Without batching, GPU utilization is 10-15%. With it, 80-95%. The 5ms added latency is within our 50ms budget. No other single optimization has this impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascade over Ensemble</td>
                        <td>3x cost reduction via early exit, most images processed by cheap model</td>
                        <td>Slightly lower accuracy on borderline cases compared to ensemble, more complex routing logic</td>
                        <td>Ensemble gives 2% accuracy boost at 3x cost. Cascade achieves 95% of that accuracy gain at 1/3 the cost. The economics are clear at 50M images/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC over REST</td>
                        <td>30% bandwidth reduction, streaming support, strict typing with protobuf</td>
                        <td>Harder to debug (binary protocol), limited browser support, steeper learning curve</td>
                        <td>Internal service-to-service communication does not need browser support. At 1,740 images/second, the bandwidth saving is significant. Protobuf prevents schema drift between services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate Training and Inference Clusters</td>
                        <td>No resource contention, different scheduling policies, independent scaling</td>
                        <td>Higher total GPU cost (cannot share idle capacity), two clusters to manage</td>
                        <td>A training job accidentally consuming inference GPU memory would cause customer-facing latency spikes. The isolation is worth the cost overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge + Cloud Hybrid</td>
                        <td>Latency-sensitive tasks handled locally, complex tasks handled in cloud</td>
                        <td>Two deployment targets to maintain, model version fragmentation, OTA update complexity</td>
                        <td>Autonomous driving cannot depend on network connectivity. Real-time detection MUST run on-device. Cloud handles non-critical tasks like scene logging and retraining data collection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Triton over Custom Server</td>
                        <td>Dynamic batching, multi-framework, GPU memory management, production-tested</td>
                        <td>NVIDIA vendor lock-in, limited customization, learning curve</td>
                        <td>Building equivalent functionality from scratch would take 2+ engineering years. NVIDIA GPUs dominate inference (90%+ market share), so the lock-in risk is low.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Accuracy-Latency-Cost Triangle</strong>
                    <br />
                    In CV systems, you can optimize for any two of three: accuracy, latency, and cost. You
                    cannot have all three.
                    <br /><br />
                    <strong>High accuracy + low latency</strong> = expensive (large model on many GPUs).
                    <br />
                    <strong>High accuracy + low cost</strong> = slow (large model, small batch, few GPUs).
                    <br />
                    <strong>Low latency + low cost</strong> = less accurate (small model, aggressive quantization).
                    <br /><br />
                    The system design must choose a position on this triangle based on the use case. Tesla
                    Autopilot optimizes for accuracy + latency (safety-critical, cost is secondary). Meta
                    content moderation optimizes for accuracy + cost (batch processing, latency is secondary).
                    A mobile AR app optimizes for latency + cost (must run on-device, good-enough accuracy).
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
                  <li><span>1.</span>"Tesla AI Day 2022" - Tesla (Full Stack Autopilot CV Pipeline Architecture)</li>
                  <li><span>2.</span>"Scaling Computer Vision at Meta" - Meta Engineering Blog (Content Moderation Pipeline)</li>
                  <li><span>3.</span>"NVIDIA Triton Inference Server Documentation" - NVIDIA (Production Model Serving)</li>
                  <li><span>4.</span>"Efficient Deep Learning: A Survey on Making Deep Learning Models Smaller, Faster, and Better" - Gaurav Menghani (Google)</li>
                  <li><span>5.</span>"MLOps: Machine Learning in Production" - Andrew Ng (DeepLearning.AI Specialization)</li>
                  <li><span>6.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) - Chapters on serving infrastructure and data management</li>
                  <li><span>7.</span>"TensorRT Developer Guide" - NVIDIA (Optimization techniques, quantization, layer fusion)</li>
                  <li><span>8.</span>"Segment Anything" - Kirillov et al., Meta AI (SAM architecture and zero-shot segmentation)</li>
                  <li><span>9.</span>"An Image is Worth 16x16 Words" - Dosovitskiy et al., Google (Vision Transformer / ViT)</li>
                  <li><span>10.</span>"YOLOv8: Ultralytics" - Production object detection and the evolution of single-shot detectors</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'spark', name: 'Spark', icon: '✨' },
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

export default ComputerVisionPipeline;
