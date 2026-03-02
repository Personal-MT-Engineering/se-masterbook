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
  { id: 'encoding-architecture', label: 'Multi-Modal Encoding' },
  { id: 'cross-modal-attention', label: 'Cross-Modal Attention' },
  { id: 'unified-embedding', label: 'Unified Embedding Space' },
  { id: 'input-pipeline', label: 'Input Processing Pipeline' },
  { id: 'model-serving', label: 'Model Serving Infrastructure' },
  { id: 'training-infrastructure', label: 'Training Infrastructure' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MultimodalAISystem() {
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
            <h1 className="problem-detail__title">Design a Multi-Modal AI System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Google, Anthropic, Meta, Microsoft</span>
              <span className="problem-detail__meta-item">🏗️ Problem #17</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">AI Architecture</span>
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
                    <span className="summary-box__item-value">Design a production multi-modal AI system that processes text, images, audio, and video through unified reasoning</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ daily inference requests, 1T+ parameter models, sub-second latency per modality</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Cross-modal fusion, GPU memory management, heterogeneous input preprocessing, training at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Vision Transformers, Whisper encoders, cross-attention fusion, tensor parallelism, NVIDIA Triton, Kubernetes</span>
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
                  A multi-modal AI system is one that can perceive, reason about, and generate content across
                  multiple input modalities — text, images, audio, and video — within a single unified architecture.
                  Unlike single-modality models that handle text or images in isolation, multi-modal systems can
                  answer questions about images, transcribe and reason about audio, generate captions for videos,
                  and perform cross-modal retrieval where a text query finds the most relevant image or video clip.
                </p>
                <p>
                  The state of the art in multi-modal AI has advanced dramatically. Models like GPT-4V, Gemini,
                  and Claude process images alongside text natively. Meta's ImageBind unifies six modalities
                  into a single embedding space. These systems power visual question answering (VQA), content
                  moderation, autonomous driving perception, and medical imaging — domains where understanding
                  requires <strong>jointly reasoning across modalities</strong>, not processing them independently.
                </p>
                <p>
                  Designing such a system at production scale is one of the most challenging system design
                  problems at top AI companies. It tests your understanding of <TechTooltip techId="transformer">transformer architectures</TechTooltip>,
                  GPU infrastructure, distributed training, model serving under latency constraints, and the
                  fundamental trade-offs between model capability, inference cost, and serving latency.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Multi-modal AI design interviews at OpenAI, Google, and Anthropic are unique because they
                    blend traditional system design (scalability, availability, latency) with ML engineering
                    (model architecture, training infrastructure, GPU utilization). You must demonstrate
                    fluency in both domains. Start by clarifying which modalities and tasks are in scope.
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
                  Thought Process: Deriving the Multi-Modal Architecture
                </h2>
                <p>
                  System design for AI infrastructure is not about memorizing model architectures. It is about
                  <strong> reasoning from first principles</strong> — understanding why each component exists,
                  what constraint it addresses, and what happens if you remove it. Here is the step-by-step
                  mental model that a principal ML engineer would follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Capabilities
                </h3>
                <p>
                  Before thinking about GPUs, model sizes, or serving infrastructure, ask: <strong>what must
                  this system fundamentally do?</strong> A multi-modal AI system performs four core operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Encode:</strong> Convert raw inputs (pixels, waveforms, tokens) from each modality into dense vector representations that a neural network can reason about.</li>
                  <li><strong>Fuse:</strong> Combine representations from different modalities so that information from an image can inform text understanding and vice versa. This is the cross-modal reasoning step.</li>
                  <li><strong>Reason:</strong> Apply transformer layers to the fused representation to perform higher-order reasoning — understanding spatial relationships in images, temporal patterns in audio, semantic meaning in text.</li>
                  <li><strong>Decode:</strong> Produce task-specific outputs — text answers for VQA, bounding boxes for detection, captions for images, or unified embeddings for retrieval.</li>
                </ul>
                <p>
                  This decomposition reveals the central architectural tension: <strong>early fusion vs. late fusion</strong>.
                  Do we merge modalities immediately after encoding (early fusion — richer cross-modal interaction
                  but more expensive) or process them independently and combine only at the end (late fusion — cheaper
                  but weaker cross-modal reasoning)? This single decision shapes the entire system.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Signal</strong>
                    When an interviewer hears you frame the problem as "encode, fuse, reason, decode" and
                    immediately identify the early-vs-late fusion trade-off, they know you understand the
                    fundamental ML architecture decisions, not just the infrastructure wrapper around them.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of a multi-modal system are equally difficult. We rank them by complexity
                  to know where to invest design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Modal Fusion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must align representations from fundamentally different data types (spatial pixels vs. sequential tokens vs. temporal waveforms). Attention complexity scales quadratically with sequence length across modalities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A 1T-parameter model requires 2TB in FP16. No single GPU has this. Must shard model across 64-256 GPUs with tensor parallelism, pipeline parallelism, and activation checkpointing — all while maintaining throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Modal Serving Latency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Each modality has different preprocessing costs. An image requires resize + normalization (5ms). Audio requires spectrogram extraction (20ms). Video requires frame sampling + per-frame encoding (100ms+). All must complete before fusion begins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Infrastructure</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Multi-modal training requires heterogeneous data pipelines (different loaders for images, audio, text), contrastive losses across modalities, and gradient synchronization across a large GPU cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Input Preprocessing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Each modality requires a different preprocessing pipeline (tokenization, image augmentation, audio resampling). Must handle variable-length inputs and batch efficiently across modalities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Space Alignment</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Ensuring that semantically similar concepts across modalities map to nearby points in embedding space requires careful contrastive training and calibration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the architecture. We calculate requirements and let them force
                  technology decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>1T parameters at FP16 = 2TB model weight</strong> — A single A100 (80GB) can hold
                    at most 40B parameters. We need at minimum 25 A100s just for model weights, plus memory for
                    activations and KV cache. This forces tensor parallelism and model sharding.
                  </li>
                  <li>
                    <strong>10B daily inference requests = ~115K QPS</strong> — Each request requires 1-8 GPU-seconds
                    depending on modality. At peak (3x average), we need ~350K GPU-seconds per second. This translates
                    to ~2,800 A100 GPUs for inference alone. Batching is not optional.
                  </li>
                  <li>
                    <strong>Sub-second latency for text+image</strong> — Image encoding (ViT-L) takes ~30ms on A100.
                    Cross-attention fusion across 4096 text tokens and 576 image patches takes ~80ms. Autoregressive
                    text generation at 50 tokens takes ~200ms. Total: ~310ms. We have ~700ms budget remaining for
                    preprocessing, network, and queueing.
                  </li>
                  <li>
                    <strong>Video inputs at 30fps for 60 seconds = 1800 frames</strong> — Encoding every frame is
                    impossible (54 seconds of compute for one request). We must subsample to 1-4fps and use temporal
                    pooling. This is a fundamental accuracy-latency trade-off.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Design Principle</strong>
                    Every GPU count, every batching strategy, every model parallelism decision emerges from
                    these numbers. We do not choose tensor parallelism because it is sophisticated — we choose
                    it because a 1T-parameter model physically cannot fit on any single device. The constraint
                    forced the decision.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Modal Encoder Architecture',
                      desc: 'Design the per-modality encoders (ViT for images, Whisper for audio, tokenizer + embedding for text, temporal CNN for video). Each encoder must output a fixed-dimensional representation regardless of input size.',
                    },
                    {
                      title: 'Cross-Modal Fusion Strategy',
                      desc: 'Design how modality representations interact. Choose between cross-attention, concatenation, or gated fusion. This is where multi-modal reasoning happens — the hardest architectural decision.',
                    },
                    {
                      title: 'Unified Embedding Space',
                      desc: 'Define the shared vector space where all modalities are aligned. Design the contrastive learning objective (CLIP-style) that pulls matching pairs together and pushes non-matching pairs apart.',
                    },
                    {
                      title: 'Serving Infrastructure',
                      desc: 'Design the model serving pipeline: request routing, GPU scheduling, batching strategy, model parallelism, KV cache management. This determines the latency and cost users experience.',
                    },
                    {
                      title: 'Validate with GPU Math',
                      desc: 'Go back to the numbers. Can your GPU cluster handle the QPS? Does your batching strategy meet latency SLAs? Does your model fit in GPU memory with activations and KV cache? Numbers catch architectural wishful thinking.',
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
                    Many candidates jump straight to "we use GPT-4V" without understanding the engineering
                    behind it. An interviewer at OpenAI or Google wants to see that you understand <em>how</em>
                    multi-modal models work internally — how vision tokens are created, how cross-attention
                    fuses modalities, and how the serving infrastructure manages GPU memory across a cluster.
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
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Accept text, image, audio, and video inputs in any combination</li>
                      <li>Visual Question Answering (VQA): answer natural language questions about images</li>
                      <li>Image/video captioning: generate descriptive text from visual input</li>
                      <li>Cross-modal retrieval: find images/videos matching a text query</li>
                      <li>Audio understanding: transcribe, summarize, and reason about audio content</li>
                      <li>Multi-modal reasoning: draw conclusions that require understanding across modalities</li>
                      <li>Support streaming responses for text generation tasks</li>
                      <li>Expose a unified API regardless of input modality combination</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Latency: text-only under 500ms p99, text+image under 1s p99, video under 3s p99</li>
                      <li>Throughput: 10B+ daily inference requests (115K QPS sustained)</li>
                      <li>Availability: 99.9% uptime (8.7 hours downtime per year max)</li>
                      <li>Support models up to 1T+ parameters with multi-GPU serving</li>
                      <li>Horizontally scalable GPU clusters across regions</li>
                      <li>Graceful degradation: if one modality encoder fails, other modalities still work</li>
                      <li>Model versioning: support A/B testing and safe rollbacks</li>
                      <li>Cost efficiency: maximize GPU utilization above 70%</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>"Sub-second latency for text+image"</strong> — This rules out naive sequential processing
                    where we encode the image, then encode the text, then fuse. We must pipeline and parallelize
                    encoding across modalities. It also constrains model size: a 1T-parameter model with no
                    optimization takes 5+ seconds per request. We need quantization, speculative decoding, and
                    aggressive batching.
                    <br /><br />
                    <strong>"Graceful degradation per modality"</strong> — This forces a modular encoder architecture
                    where each modality encoder is an independent service. If the audio encoder is down, image+text
                    requests still succeed. A monolithic model where all modalities share parameters would fail entirely.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on inference-time architecture, multi-modal encoding, cross-modal
                    fusion, and serving infrastructure. We will cover training infrastructure at a high level
                    but will not design the full distributed training system in detail.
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
                  Back-of-the-envelope calculations are the mechanism by which we eliminate technology
                  options and force GPU cluster sizing. Each number below directly constrains the architecture.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Daily Requests</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">115K</div>
                    <div className="estimation-card__label">QPS (avg)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1T+</div>
                    <div className="estimation-card__label">Model Parameters</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~3,000</div>
                    <div className="estimation-card__label">A100 GPUs (Inference)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average QPS</td>
                        <td>10B / 86,400s</td>
                        <td><code>~115,740</code></td>
                        <td>Far beyond what a single model replica can serve. Need 100s of replicas with load balancing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>115K x 3 (peak factor)</td>
                        <td><code>~345K</code></td>
                        <td>Auto-scaling GPU pods must handle 3x traffic bursts. Pre-warm GPU instances to avoid cold-start latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Memory (FP16)</td>
                        <td>1T params x 2 bytes</td>
                        <td><code>2 TB</code></td>
                        <td>Requires 25+ A100-80GB GPUs per model replica. Tensor parallelism is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV Cache per Request</td>
                        <td>128 layers x 128 heads x 128 dim x 4K tokens x 2 bytes</td>
                        <td><code>~16 GB</code></td>
                        <td>KV cache dominates GPU memory during inference. PagedAttention (vLLM) reduces waste by 60-80%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image Encoding Latency</td>
                        <td>ViT-L/14: 576 patches x attention</td>
                        <td><code>~30ms (A100)</code></td>
                        <td>Fits within latency budget. Can batch 8 images together for ~35ms total (near-linear throughput scaling).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio Encoding Latency</td>
                        <td>Whisper-Large: 30s audio chunk</td>
                        <td><code>~200ms (A100)</code></td>
                        <td>Most expensive modality encoder. Must be parallelized for long audio. Streaming chunked processing for real-time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Throughput per Replica</td>
                        <td>Batch size 32, ~400ms/batch</td>
                        <td><code>~80 req/s</code></td>
                        <td>Need 115K / 80 = ~1,440 replicas at average load. Each replica uses 25+ GPUs = ~36,000 GPUs. INT8 quantization halves this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Bandwidth (Inputs)</td>
                        <td>3B image requests x 1MB avg</td>
                        <td><code>~3 PB/day</code></td>
                        <td>Input media must be cached and preprocessed at the edge. Raw uploads to GPU cluster would saturate network.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Memory is the Bottleneck, Not Compute</strong>
                    The primary constraint in multi-modal inference is GPU memory, not FLOPS. A 1T-parameter
                    model uses 2TB for weights alone. The KV cache for a batch of 32 requests adds another
                    ~512GB. Activations add more. The total memory footprint determines the minimum number of
                    GPUs per replica, and that number determines your infrastructure cost. Every optimization
                    in this design (INT8 quantization, PagedAttention, activation checkpointing) exists to
                    reduce memory, not compute.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-MODAL ENCODING ARCHITECTURE ============ */}
          <section id="encoding-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Multi-Modal Encoding Architecture
                </h2>
                <p>
                  The encoding layer is where raw, heterogeneous inputs — pixels, waveforms, text tokens — are
                  transformed into dense vector representations that the fusion layer can reason about. Each
                  modality has a fundamentally different data structure, and the encoder must normalize them
                  into a common representational format while preserving modality-specific information.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Vision Encoder: Vision Transformer (ViT)
                </h3>
                <p>
                  The vision encoder converts images into a sequence of patch embeddings using a{' '}
                  <TechTooltip techId="transformer">Vision Transformer</TechTooltip> architecture. An image
                  of 224x224 pixels is divided into 14x14 patches of 16x16 pixels each, producing 196 patch
                  tokens. For higher-resolution inputs (448x448), we get 784 patches. Each patch is linearly
                  projected into the model's hidden dimension (e.g., 1024 for ViT-Large).
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Vision Encoder</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class VisionEncoder(nn.Module):
    """ViT-L/14 encoder producing patch embeddings for cross-modal fusion."""

    def __init__(self, image_size=224, patch_size=14, hidden_dim=1024,
                 num_layers=24, num_heads=16):
        super().__init__()
        self.num_patches = (image_size // patch_size) ** 2  # 256 patches

        # Linear projection: (3, 14, 14) -> (1024,) per patch
        self.patch_embed = nn.Conv2d(3, hidden_dim,
                                      kernel_size=patch_size, stride=patch_size)

        # Learnable position embeddings (critical for spatial awareness)
        self.pos_embed = nn.Parameter(torch.randn(1, self.num_patches + 1, hidden_dim))
        self.cls_token = nn.Parameter(torch.randn(1, 1, hidden_dim))

        # Transformer encoder layers
        self.layers = nn.ModuleList([
            TransformerBlock(hidden_dim, num_heads) for _ in range(num_layers)
        ])

        # Projection to shared embedding dimension
        self.proj = nn.Linear(hidden_dim, 768)  # Project to shared dim

    def forward(self, images):
        # images: (B, 3, 224, 224) -> patches: (B, 256, 1024)
        patches = self.patch_embed(images).flatten(2).transpose(1, 2)

        # Prepend [CLS] token, add positional embeddings
        cls = self.cls_token.expand(images.shape[0], -1, -1)
        x = torch.cat([cls, patches], dim=1) + self.pos_embed

        for layer in self.layers:
            x = layer(x)  # Self-attention across all patches

        return self.proj(x)  # (B, 257, 768) - sequence of patch embeddings`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Vision Encoder Variant</th>
                        <th>Parameters</th>
                        <th>Patches (224px)</th>
                        <th>Latency (A100)</th>
                        <th>GPU Memory</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-B/16</td>
                        <td>86M</td>
                        <td>196</td>
                        <td>~8ms</td>
                        <td>~0.3 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-L/14</td>
                        <td>304M</td>
                        <td>256</td>
                        <td>~30ms</td>
                        <td>~1.2 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-H/14</td>
                        <td>632M</td>
                        <td>256</td>
                        <td>~55ms</td>
                        <td>~2.5 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ViT-G/14 (SigLIP)</td>
                        <td>1.8B</td>
                        <td>256</td>
                        <td>~120ms</td>
                        <td>~7.2 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Audio Encoder: Whisper-Style Architecture
                </h3>
                <p>
                  The audio encoder converts raw waveforms into a sequence of audio frame embeddings. The input
                  audio is first converted to a log-Mel spectrogram (80 frequency bins sampled at 100Hz),
                  then processed through a convolutional frontend followed by transformer layers. A 30-second
                  audio clip produces a spectrogram of shape (80, 3000), which is processed into ~1500 frame
                  embeddings after the convolutional downsampling.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Audio Encoder</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class AudioEncoder(nn.Module):
    """Whisper-style encoder: waveform -> log-Mel spectrogram -> embeddings."""

    def __init__(self, n_mels=80, hidden_dim=1024, num_layers=24, num_heads=16):
        super().__init__()
        # Convolutional frontend: downsample spectrogram by 2x
        self.conv1 = nn.Conv1d(n_mels, hidden_dim, kernel_size=3, padding=1)
        self.conv2 = nn.Conv1d(hidden_dim, hidden_dim, kernel_size=3,
                               stride=2, padding=1)

        self.positional_encoding = SinusoidalPositionalEncoding(hidden_dim)
        self.layers = nn.ModuleList([
            TransformerBlock(hidden_dim, num_heads) for _ in range(num_layers)
        ])
        self.proj = nn.Linear(hidden_dim, 768)  # Project to shared dim

    def forward(self, mel_spectrogram):
        # mel_spectrogram: (B, 80, T) where T = sample_rate * duration / hop
        x = F.gelu(self.conv1(mel_spectrogram))  # (B, 1024, T)
        x = F.gelu(self.conv2(x))                # (B, 1024, T/2)
        x = x.transpose(1, 2)                     # (B, T/2, 1024)
        x = x + self.positional_encoding(x)

        for layer in self.layers:
            x = layer(x)

        return self.proj(x)  # (B, T/2, 768) - sequence of audio embeddings`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Text Encoder: Tokenizer + Embedding + Transformer
                </h3>
                <p>
                  The text encoder is the most straightforward: a BPE tokenizer converts text to token IDs,
                  an embedding layer maps IDs to vectors, and transformer layers produce contextualized
                  representations. For a 1T-parameter model, the text encoder shares parameters with
                  the decoder (the language model backbone), so it is not a separate module — it is
                  the first N layers of the <TechTooltip techId="transformer">transformer</TechTooltip> backbone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Video Encoder: Temporal Sampling + Per-Frame ViT
                </h3>
                <p>
                  Video is the most expensive modality. A naive approach of encoding every frame at 30fps
                  for a 60-second video would produce 1800 frame encodings — computationally infeasible.
                  Instead, we use temporal subsampling: extract 1-4 frames per second (60-240 frames total),
                  encode each with the shared ViT encoder, and apply temporal attention to capture motion
                  and temporal relationships across frames.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Video Encoder</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class VideoEncoder(nn.Module):
    """Encode video: subsample frames -> per-frame ViT -> temporal attention."""

    def __init__(self, vision_encoder, max_frames=64, hidden_dim=768):
        super().__init__()
        self.vision_encoder = vision_encoder  # Shared ViT weights
        self.max_frames = max_frames
        self.temporal_pos_embed = nn.Parameter(
            torch.randn(1, max_frames, hidden_dim)
        )
        # Temporal transformer: attends across frames
        self.temporal_layers = nn.ModuleList([
            TransformerBlock(hidden_dim, num_heads=12) for _ in range(4)
        ])
        self.temporal_pool = nn.AdaptiveAvgPool1d(1)

    def forward(self, frames):
        # frames: (B, num_frames, 3, 224, 224)
        B, T = frames.shape[:2]

        # Encode each frame independently (batched for efficiency)
        frames_flat = frames.reshape(B * T, 3, 224, 224)
        frame_embeds = self.vision_encoder(frames_flat)  # (B*T, 257, 768)

        # Use [CLS] token from each frame as frame-level representation
        frame_cls = frame_embeds[:, 0]  # (B*T, 768)
        frame_cls = frame_cls.reshape(B, T, -1)  # (B, T, 768)

        # Add temporal position embeddings
        frame_cls = frame_cls + self.temporal_pos_embed[:, :T]

        # Temporal self-attention across frames
        for layer in self.temporal_layers:
            frame_cls = layer(frame_cls)

        return frame_cls  # (B, T, 768) - temporally-aware frame embeddings`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Share the Vision Encoder for Video?</strong>
                    <br />
                    The video encoder reuses the same ViT weights as the image encoder. This is not just an
                    engineering convenience — it means the video encoder benefits from the image encoder's
                    training on billions of image-text pairs. Training a separate video encoder from scratch
                    would require orders of magnitude more video data, which is scarcer and more expensive
                    to annotate. Weight sharing is a form of transfer learning across modalities.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CROSS-MODAL ATTENTION & FUSION ============ */}
          <section id="cross-modal-attention">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Cross-Modal Attention and Fusion Strategies
                </h2>
                <p>
                  The fusion layer is the architectural heart of a multi-modal system. It is where information
                  from different modalities interacts, enabling the model to answer "What color is the car in
                  this image?" — a question that requires the text encoder to understand the question and the
                  vision encoder to locate the car and identify its color. Neither encoder alone can answer this.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Fusion Strategy Comparison
                </h3>
                <p>
                  There are three fundamental approaches to multi-modal fusion. We evaluate each and derive
                  the optimal strategy through elimination:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Strategy A: Early Fusion (Concatenation)',
                      desc: 'Concatenate all modality tokens into a single sequence and process through a standard transformer. Image patches (256) + text tokens (2048) + audio frames (1500) = 3804 tokens. Pros: Maximum cross-modal interaction from layer 1. Cons: Attention is O(n^2) — 3804^2 = 14.5M attention computations per layer. With 128 layers, this is computationally devastating. Also, different modalities operate at different semantic levels in early layers, so early interaction is noisy.',
                    },
                    {
                      title: 'Strategy B: Late Fusion (Independent Processing)',
                      desc: 'Process each modality through its own full transformer stack independently, then combine only the final [CLS] representations. Pros: Efficient — each modality uses its own optimized architecture. Cons: No cross-modal interaction during processing. The model cannot use text to guide attention over image regions, so it cannot answer "What is the person in the red shirt doing?" because the vision encoder does not know to focus on the red shirt.',
                    },
                    {
                      title: 'Strategy C: Cross-Attention Fusion (What We Use)',
                      desc: 'Each modality has its own encoder, but intermediate representations are exchanged via cross-attention layers. Text tokens attend to image patches (text queries, image keys/values) and vice versa. This allows targeted cross-modal reasoning without the full O(n^2) cost of concatenation. Cross-attention layers are inserted every 4-6 layers, not every layer, balancing interaction depth with compute cost.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 2 ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: i === 2 ? '0.7rem' : '0.85rem',
                        }}>
                          {i === 2 ? '✓' : '✗'}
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Cross-Attention Mechanism in Detail
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Cross-Modal Attention</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class CrossModalAttention(nn.Module):
    """Text-to-Image cross-attention: text tokens attend to image patches.

    Complexity: O(T_text * T_image) vs O((T_text + T_image)^2) for concat.
    For T_text=2048, T_image=256: 524K vs 5.3M = 10x reduction.
    """

    def __init__(self, hidden_dim=1024, num_heads=16):
        super().__init__()
        self.num_heads = num_heads
        self.head_dim = hidden_dim // num_heads

        # Text provides queries, image provides keys and values
        self.q_proj = nn.Linear(hidden_dim, hidden_dim)  # Text -> queries
        self.k_proj = nn.Linear(hidden_dim, hidden_dim)  # Image -> keys
        self.v_proj = nn.Linear(hidden_dim, hidden_dim)  # Image -> values
        self.out_proj = nn.Linear(hidden_dim, hidden_dim)

        # Gating: learned scalar controlling how much cross-modal info flows
        self.gate = nn.Parameter(torch.zeros(1))  # Starts at 0 (no effect)

    def forward(self, text_hidden, image_hidden):
        B, T_text, D = text_hidden.shape
        T_image = image_hidden.shape[1]

        Q = self.q_proj(text_hidden).reshape(B, T_text, self.num_heads, self.head_dim)
        K = self.k_proj(image_hidden).reshape(B, T_image, self.num_heads, self.head_dim)
        V = self.v_proj(image_hidden).reshape(B, T_image, self.num_heads, self.head_dim)

        # Scaled dot-product attention: text attends to image
        attn = torch.einsum('bthd,bshd->bhts', Q, K) / (self.head_dim ** 0.5)
        attn = F.softmax(attn, dim=-1)

        out = torch.einsum('bhts,bshd->bthd', attn, V)
        out = out.reshape(B, T_text, D)
        out = self.out_proj(out)

        # Gated residual: gradually introduces cross-modal information
        return text_hidden + torch.tanh(self.gate) * out`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Gated Cross-Attention?</strong>
                    <br />
                    The <code>self.gate</code> parameter initializes at zero, meaning cross-modal attention
                    has no effect at the start of training. This is critical for stability: it allows the
                    model to first learn good unimodal representations, then gradually learn to use
                    cross-modal information. Without gating, the randomly initialized cross-attention
                    would inject noise into the text representations from day one, destabilizing training.
                    This technique, introduced in Flamingo (DeepMind), is standard in modern multi-modal models.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Fusion Complexity Comparison
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Attention Complexity</th>
                        <th>Cross-Modal Depth</th>
                        <th>Latency Impact</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Early Fusion</td>
                        <td>O((T_text + T_img)^2)</td>
                        <td>Maximum (all layers)</td>
                        <td>+300-500% vs text-only</td>
                        <td>Small models, short sequences</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Late Fusion</td>
                        <td>O(T_text^2 + T_img^2)</td>
                        <td>Minimal (final layer only)</td>
                        <td>+10-20% vs text-only</td>
                        <td>Retrieval, similarity search</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Attention</td>
                        <td>O(T_text^2 + T_text * T_img)</td>
                        <td>Deep (every 4-6 layers)</td>
                        <td>+80-150% vs text-only</td>
                        <td>VQA, captioning, reasoning</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Perceiver (Bottleneck)</td>
                        <td>O(T_text^2 + L * T_img)</td>
                        <td>Deep via latent bottleneck</td>
                        <td>+40-80% vs text-only</td>
                        <td>Many modalities, long sequences</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ UNIFIED EMBEDDING SPACE ============ */}
          <section id="unified-embedding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Unified Embedding Space Design
                </h2>
                <p>
                  A unified embedding space is a shared vector space where representations from all modalities
                  are aligned such that semantically similar concepts (regardless of modality) map to nearby
                  points. An image of a dog, the text "a golden retriever", and an audio clip of barking should
                  all map to the same neighborhood in this space. This enables cross-modal retrieval, zero-shot
                  classification, and multi-modal reasoning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Contrastive Learning: CLIP-Style Alignment
                </h3>
                <p>
                  The dominant approach for building unified embedding spaces is contrastive learning, pioneered
                  by CLIP (OpenAI). Given a batch of N (image, text) pairs, the model learns to maximize the
                  cosine similarity of the N matching pairs while minimizing the similarity of the N^2 - N
                  non-matching pairs. This creates an embedding space where cross-modal similarity is meaningful.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Contrastive Loss (CLIP-Style)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def contrastive_loss(image_embeds, text_embeds, temperature=0.07):
    """InfoNCE contrastive loss for embedding alignment.

    Args:
        image_embeds: (B, D) normalized image embeddings
        text_embeds: (B, D) normalized text embeddings
        temperature: learnable temperature scaling factor

    The temperature parameter controls the sharpness of the softmax:
    - Low temp (0.01): very peaked, hard negatives dominate gradient
    - High temp (1.0): uniform, all negatives contribute equally
    - Learned temp (init 0.07): lets the model find the sweet spot
    """
    # Compute similarity matrix: (B, B)
    logits = torch.matmul(image_embeds, text_embeds.T) / temperature

    # Labels: diagonal elements are positive pairs
    labels = torch.arange(logits.shape[0], device=logits.device)

    # Symmetric loss: image-to-text + text-to-image
    loss_i2t = F.cross_entropy(logits, labels)      # Image finds its text
    loss_t2i = F.cross_entropy(logits.T, labels)     # Text finds its image

    return (loss_i2t + loss_t2i) / 2

# Multi-modal extension: pairwise contrastive across all modalities
def multi_modal_contrastive_loss(embeddings_dict, temperature=0.07):
    """Extend CLIP to N modalities with pairwise contrastive losses."""
    modalities = list(embeddings_dict.keys())  # ['text', 'image', 'audio']
    total_loss = 0
    num_pairs = 0

    for i, mod_a in enumerate(modalities):
        for j, mod_b in enumerate(modalities):
            if i < j:
                total_loss += contrastive_loss(
                    embeddings_dict[mod_a],
                    embeddings_dict[mod_b],
                    temperature
                )
                num_pairs += 1

    return total_loss / num_pairs`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Embedding Space Properties and Dimensionality
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Design Choice</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dimensionality</td>
                        <td>768 (base) / 1024 (large)</td>
                        <td>768 dimensions provide sufficient expressiveness for distinguishing billions of concepts. Higher dims give diminishing returns while increasing storage and compute for similarity search.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Normalization</td>
                        <td>L2-normalized (unit hypersphere)</td>
                        <td>Normalization makes cosine similarity equal to dot product, simplifying and accelerating similarity computation. It also prevents embedding collapse where all embeddings converge to the same region.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distance Metric</td>
                        <td>Cosine similarity</td>
                        <td>Direction matters more than magnitude for semantic similarity. "Dog" and "puppy" should be close regardless of the embedding norm. Cosine similarity captures this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Structure</td>
                        <td>HNSW (approximate nearest neighbor)</td>
                        <td>Exact nearest neighbor search over billions of embeddings is O(N). HNSW provides 95%+ recall with O(log N) query time. Stored in a <TechTooltip techId="vector-database">vector database</TechTooltip> like Pinecone or Milvus.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>ImageBind Insight: Anchor Modality</strong>
                    <br />
                    Meta's ImageBind aligns 6 modalities (image, text, audio, depth, thermal, IMU) into one
                    embedding space, but does not train all 15 pairwise combinations. Instead, it uses
                    images as the <strong>anchor modality</strong> — every other modality is aligned to images.
                    Since images are already aligned to text (via CLIP), the transitive property creates
                    alignment across all modalities. This reduces training data requirements from 15 paired
                    datasets to just 5 (each paired with images).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INPUT PROCESSING PIPELINE ============ */}
          <section id="input-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Input Processing Pipeline
                </h2>
                <p>
                  Before any input reaches a modal encoder, it must be preprocessed: images resized and
                  normalized, audio resampled and converted to spectrograms, video frames extracted and
                  subsampled, text tokenized. This preprocessing pipeline runs on CPU (not GPU) and must
                  be fast enough to keep GPU encoders saturated — if preprocessing is slower than encoding,
                  GPUs sit idle and utilization drops below 70%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Per-Modality Preprocessing
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Modality</th>
                        <th>Input Format</th>
                        <th>Preprocessing Steps</th>
                        <th>Output Shape</th>
                        <th>CPU Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text</td>
                        <td>UTF-8 string</td>
                        <td>BPE tokenization, truncation/padding to max_len, attention mask creation</td>
                        <td>(max_len,) int32</td>
                        <td>~0.5ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image</td>
                        <td>JPEG/PNG/WebP</td>
                        <td>Decode, resize to 224x224 (bicubic), normalize to [-1, 1] per channel (ImageNet stats), convert to float16</td>
                        <td>(3, 224, 224) fp16</td>
                        <td>~5ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio</td>
                        <td>WAV/MP3/FLAC</td>
                        <td>Decode, resample to 16kHz mono, compute 80-bin log-Mel spectrogram with 25ms windows and 10ms hops, normalize</td>
                        <td>(80, T/160) fp16</td>
                        <td>~20ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video</td>
                        <td>MP4/WebM</td>
                        <td>Decode, subsample to 2fps, extract max 64 frames, resize each to 224x224, normalize per frame</td>
                        <td>(64, 3, 224, 224) fp16</td>
                        <td>~100-500ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Pipeline Architecture
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Input Validation and Format Detection',
                      desc: 'The API gateway receives the raw request. A lightweight validation service checks file format (magic bytes, not extension), file size limits (images < 20MB, audio < 100MB, video < 500MB), and content type. Malformed or oversized inputs are rejected with 400 errors before consuming GPU resources.',
                    },
                    {
                      title: 'Media Decoding (CPU Pool)',
                      desc: 'A pool of CPU workers decodes media files in parallel. Image decoding uses libjpeg-turbo (3x faster than PIL). Audio decoding uses FFmpeg. Video decoding uses hardware-accelerated decoders (NVDEC if available). This pool auto-scales independently of GPU workers.',
                    },
                    {
                      title: 'Normalization and Transformation',
                      desc: 'Decoded media is transformed to model-expected format. Images are resized using bicubic interpolation and normalized with ImageNet mean/std. Audio is resampled to 16kHz and converted to log-Mel spectrograms. These are deterministic transforms (no augmentation at inference time).',
                    },
                    {
                      title: 'Batching and Transfer to GPU',
                      desc: 'Preprocessed tensors are accumulated into batches. Continuous batching (not static batching) allows new requests to join a batch without waiting for an entire batch to form. Tensors are pinned to host memory for async DMA transfer to GPU. Transfer latency: ~0.5ms for a batch of images.',
                    },
                    {
                      title: 'Multi-Modal Input Assembly',
                      desc: 'For requests with multiple modalities, preprocessed tensors are grouped by request ID. The serving framework constructs the multi-modal input tensor (text tokens + image patches + audio frames) and forwards to the model. Padding handles variable-length inputs within a batch.',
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
                    <strong>Common Pitfall: GPU Starvation from Slow Preprocessing</strong>
                    <br />
                    If your CPU preprocessing pipeline processes 50 requests/second but your GPU can handle
                    80 requests/second, GPU utilization drops to 62.5%. At $2/hour per A100, this wastes
                    $0.75/hour per GPU. With 3,000 GPUs, that is $2,250/hour or $19.7M/year wasted. The
                    preprocessing pipeline must be over-provisioned relative to GPU capacity. The rule of
                    thumb: provision 2x the CPU preprocessing throughput relative to GPU throughput to
                    handle variance.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL SERVING ============ */}
          <section id="model-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Model Serving for Multi-Modal Inference
                </h2>
                <p>
                  Serving a 1T-parameter multi-modal model at 115K QPS with sub-second latency is one of the
                  hardest infrastructure problems in AI. It requires distributing the model across dozens of
                  GPUs, managing GPU memory with surgical precision, and batching requests intelligently to
                  maximize throughput without violating latency SLAs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Parallelism Strategy
                </h3>
                <p>
                  A 1T-parameter model at FP16 requires 2TB of GPU memory. With 80GB A100 GPUs, we need
                  at minimum 25 GPUs per model replica. In practice, we need 32 GPUs to accommodate
                  KV cache and activations. The parallelism strategy determines how the model is distributed:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parallelism Type</th>
                        <th>How It Works</th>
                        <th>GPUs per Replica</th>
                        <th>Communication Cost</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tensor Parallelism (TP)</td>
                        <td>Split individual weight matrices across GPUs. Each GPU holds a slice of every layer.</td>
                        <td>8 (within a node)</td>
                        <td>High (AllReduce every layer)</td>
                        <td>Within a single 8-GPU node with NVLink</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Parallelism (PP)</td>
                        <td>Split layers across GPUs. GPU 0 has layers 0-15, GPU 1 has layers 16-31, etc.</td>
                        <td>4 (across nodes)</td>
                        <td>Low (forward activations between stages)</td>
                        <td>Across nodes connected via InfiniBand</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid TP+PP</td>
                        <td>TP within each node (8 GPUs), PP across 4 nodes. Total: 8 x 4 = 32 GPUs per replica.</td>
                        <td>32</td>
                        <td>TP within node (fast NVLink), PP across nodes (slower InfiniBand)</td>
                        <td>Large models (500B+)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Continuous Batching with vLLM
                </h3>
                <p>
                  Traditional static batching waits until a full batch of B requests arrives, processes them
                  together, then waits for the next batch. This wastes GPU cycles because short requests
                  finish early and the GPU is idle until the longest request completes. Continuous batching
                  (iteration-level scheduling) solves this: after each transformer layer forward pass,
                  completed requests are evicted and new requests are inserted.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Continuous Batching Scheduler</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class ContinuousBatchScheduler:
    """Iteration-level batching for multi-modal model serving.

    Key insight: different modalities have different sequence lengths,
    so requests finish at different times. Continuous batching ensures
    GPU is never idle waiting for the slowest request in a static batch.
    """

    def __init__(self, max_batch_size=64, max_waiting_time_ms=50):
        self.running_batch = []      # Requests currently on GPU
        self.waiting_queue = []      # Requests waiting to be scheduled
        self.max_batch_size = max_batch_size
        self.max_waiting_time_ms = max_waiting_time_ms

    def schedule_iteration(self):
        # 1. Evict completed requests (finished generating all tokens)
        completed = [r for r in self.running_batch if r.is_complete()]
        self.running_batch = [r for r in self.running_batch if not r.is_complete()]

        # 2. Admit new requests from waiting queue
        available_slots = self.max_batch_size - len(self.running_batch)
        available_memory = self.get_free_gpu_memory()

        newly_admitted = []
        for req in self.waiting_queue[:available_slots]:
            kv_cache_needed = req.estimate_kv_cache_size()
            if kv_cache_needed <= available_memory:
                newly_admitted.append(req)
                available_memory -= kv_cache_needed

        self.running_batch.extend(newly_admitted)
        self.waiting_queue = [r for r in self.waiting_queue
                              if r not in newly_admitted]

        return self.running_batch, completed`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  GPU Memory Budget (32 A100-80GB per Replica)
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Size (FP16)</th>
                        <th>Size (INT8)</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Weights</td>
                        <td>2,000 GB</td>
                        <td>1,000 GB</td>
                        <td>1T params. INT8 quantization halves weight memory with minimal quality loss (less than 1% on benchmarks).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV Cache (batch of 32)</td>
                        <td>512 GB</td>
                        <td>256 GB</td>
                        <td>128 layers x 128 heads x 128 dim x 4096 tokens x 2B x 32 batch. PagedAttention reduces this by 60-80% via non-contiguous memory blocks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Activations</td>
                        <td>~40 GB</td>
                        <td>~20 GB</td>
                        <td>Intermediate activations for forward pass. Activation checkpointing trades compute for memory (recompute instead of store).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CUDA Overhead</td>
                        <td>~8 GB</td>
                        <td>~8 GB</td>
                        <td>CUDA context, kernel launch buffers, cuBLAS workspace. Fixed cost per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Total per Replica</td>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>~2,560 GB</td>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>~1,284 GB</td>
                        <td>FP16 requires 32 A100s (80GB each = 2,560GB). INT8 requires 16 A100s. INT8 is the production choice.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>PagedAttention: The Key Memory Optimization</strong>
                    <br />
                    Traditional KV cache pre-allocates a contiguous memory block for the maximum possible
                    sequence length. If max_len is 4096 but the average sequence is 512, 87.5% of KV cache
                    memory is wasted. PagedAttention (from vLLM) manages KV cache like OS virtual memory —
                    allocating non-contiguous 16-token "pages" on demand. This eliminates internal fragmentation
                    and increases effective batch size by 2-4x, directly translating to higher throughput.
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
                  <span className="content-section__title-icon">🏋️</span>
                  Training Infrastructure
                </h2>
                <p>
                  Training a 1T-parameter multi-modal model requires thousands of GPUs running for weeks
                  to months. The training infrastructure must handle heterogeneous data loading (different
                  pipelines for each modality), multi-objective losses (contrastive + generative + task-specific),
                  and distributed gradient synchronization across a massive <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Training Strategy: Multi-Stage Curriculum
                </h3>
                <p>
                  Training a multi-modal model from scratch in a single stage is unstable. The standard approach
                  is a multi-stage curriculum that gradually introduces complexity:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage 1: Unimodal Pre-training (2-4 weeks)',
                      desc: 'Train each encoder independently on modality-specific data. The text backbone is trained on trillions of text tokens (standard LLM pre-training). The vision encoder is pre-trained on billions of image-text pairs (CLIP-style). The audio encoder is pre-trained on speech and audio data. This stage produces strong unimodal representations.',
                    },
                    {
                      title: 'Stage 2: Alignment Pre-training (1-2 weeks)',
                      desc: 'Freeze the unimodal encoders and train only the cross-attention layers and projection heads on paired multi-modal data (image-text pairs, audio-text pairs, video-text pairs). This aligns the embedding spaces without destroying the pre-trained unimodal features. Uses contrastive loss + captioning loss.',
                    },
                    {
                      title: 'Stage 3: Joint Fine-tuning (1-2 weeks)',
                      desc: 'Unfreeze all parameters and train end-to-end on high-quality multi-modal datasets with task-specific objectives: VQA accuracy, captioning quality (CIDEr score), retrieval recall. Lower learning rate (10x less than Stage 1) to preserve pre-trained knowledge. This is where the model learns deep cross-modal reasoning.',
                    },
                    {
                      title: 'Stage 4: Instruction Tuning and RLHF (3-5 days)',
                      desc: 'Fine-tune on human-annotated instruction-following data across modalities. Apply RLHF/DPO to align the model with human preferences for response quality, helpfulness, and safety. This stage dramatically improves the model\'s ability to follow complex multi-modal instructions.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Training Infrastructure Sizing
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Specification</th>
                        <th>Quantity</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster</td>
                        <td>NVIDIA A100 80GB or H100 80GB</td>
                        <td>2,048 - 4,096 GPUs</td>
                        <td>1T-parameter model with 3D parallelism (TP=8, PP=16, DP=16-32). Each DP replica processes a micro-batch independently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Interconnect</td>
                        <td>InfiniBand HDR (200 Gbps)</td>
                        <td>Full bisection bandwidth</td>
                        <td>Gradient synchronization across 32 DP replicas requires all-reduce of 2TB of gradients. At 200 Gbps, this takes ~80 seconds. NVLink within nodes, InfiniBand across nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data</td>
                        <td>5T text tokens + 5B image-text pairs + 100M video clips + 500M audio segments</td>
                        <td>~50 PB raw storage</td>
                        <td>Stored on high-throughput distributed filesystem (Lustre or GPFS). Data loading must sustain 100+ GB/s aggregate read throughput to keep GPUs fed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Time</td>
                        <td>Full pipeline (4 stages)</td>
                        <td>6-10 weeks</td>
                        <td>At ~3,000 A100s, this costs approximately $15-30M in compute. A single training run failure (hardware fault, divergence) can cost $1M+ in wasted compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpointing</td>
                        <td>Full model state every 500 steps</td>
                        <td>~4TB per checkpoint</td>
                        <td>Model weights (2TB) + optimizer state (2TB, Adam has 2 state tensors per parameter). Stored on fast parallel filesystem. Enables recovery from hardware failures without restarting training.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Multi-Stage Training?</strong>
                    <br />
                    Training all modalities jointly from random initialization leads to modality collapse — the
                    model learns to ignore one or more modalities because the gradient signals from different
                    modalities have different magnitudes and learning dynamics. Text gradients dominate early
                    training because language models converge faster than vision models. By pre-training each
                    modality separately (Stage 1), then aligning them (Stage 2), we ensure each modality
                    develops strong representations before they compete for model capacity.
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
                  Now that we have justified every component, let us see how they connect in a production
                  multi-modal AI system. The architecture follows a layered design where each layer has a
                  specific responsibility. Data flows left-to-right for inference: raw inputs enter the
                  preprocessing layer, flow through modal encoders, fuse via cross-attention, and produce
                  task-specific outputs.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="700">Multi-Modal AI System Architecture</text>

                    {/* Input Modalities */}
                    <g>
                      <text x="75" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">INPUT MODALITIES</text>
                      <rect x="20" y="85" width="110" height="44" rx="8" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="75" y="103" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Text</text>
                      <text x="75" y="118" textAnchor="middle" fill="#64748b" fontSize="9">BPE Tokens</text>

                      <rect x="20" y="140" width="110" height="44" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                      <text x="75" y="158" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Image</text>
                      <text x="75" y="173" textAnchor="middle" fill="#64748b" fontSize="9">224x224 RGB</text>

                      <rect x="20" y="195" width="110" height="44" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="75" y="213" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Audio</text>
                      <text x="75" y="228" textAnchor="middle" fill="#64748b" fontSize="9">Mel Spectrogram</text>

                      <rect x="20" y="250" width="110" height="44" rx="8" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.5" />
                      <text x="75" y="268" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Video</text>
                      <text x="75" y="283" textAnchor="middle" fill="#64748b" fontSize="9">Subsampled Frames</text>
                    </g>

                    {/* Arrows from inputs to encoders */}
                    <line x1="130" y1="107" x2="185" y2="107" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="130" y1="162" x2="185" y2="162" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="130" y1="217" x2="185" y2="217" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />
                    <line x1="130" y1="272" x2="185" y2="272" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />

                    {/* Modal Encoders */}
                    <g>
                      <text x="250" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">MODAL ENCODERS</text>
                      <rect x="185" y="85" width="130" height="44" rx="8" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="250" y="103" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Text Encoder</text>
                      <text x="250" y="118" textAnchor="middle" fill="#64748b" fontSize="9">LLM Backbone</text>

                      <rect x="185" y="140" width="130" height="44" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1.5" />
                      <text x="250" y="158" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Vision Encoder</text>
                      <text x="250" y="173" textAnchor="middle" fill="#64748b" fontSize="9">ViT-L/14 (304M)</text>

                      <rect x="185" y="195" width="130" height="44" rx="8" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="250" y="213" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Audio Encoder</text>
                      <text x="250" y="228" textAnchor="middle" fill="#64748b" fontSize="9">Whisper-Large (550M)</text>

                      <rect x="185" y="250" width="130" height="44" rx="8" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="1.5" />
                      <text x="250" y="268" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Video Encoder</text>
                      <text x="250" y="283" textAnchor="middle" fill="#64748b" fontSize="9">ViT + Temporal Attn</text>
                    </g>

                    {/* Arrows from encoders to fusion */}
                    <line x1="315" y1="107" x2="390" y2="170" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="315" y1="162" x2="390" y2="175" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="315" y1="217" x2="390" y2="195" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="315" y1="272" x2="390" y2="210" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Cross-Attention Fusion */}
                    <g>
                      <text x="460" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">CROSS-ATTENTION FUSION</text>
                      <rect x="390" y="85" width="140" height="200" rx="12" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="2" strokeDasharray="6,3" />
                      <rect x="405" y="100" width="110" height="36" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                      <text x="460" y="122" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Cross-Attention L1</text>

                      <rect x="405" y="145" width="110" height="36" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                      <text x="460" y="167" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Cross-Attention L2</text>

                      <rect x="405" y="190" width="110" height="36" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                      <text x="460" y="212" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Cross-Attention LN</text>

                      <text x="460" y="260" textAnchor="middle" fill="#64748b" fontSize="9">Gated residual connections</text>
                    </g>

                    {/* Arrow from fusion to unified representation */}
                    <line x1="530" y1="185" x2="590" y2="185" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrowIndigo)" />

                    {/* Unified Representation */}
                    <g>
                      <text x="665" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">UNIFIED REPRESENTATION</text>
                      <rect x="590" y="110" width="150" height="150" rx="12" fill="rgba(236, 72, 153, 0.1)" stroke="#ec4899" strokeWidth="2" />
                      <text x="665" y="145" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Fused</text>
                      <text x="665" y="163" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Embedding</text>
                      <text x="665" y="183" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Space</text>
                      <text x="665" y="210" textAnchor="middle" fill="#64748b" fontSize="9">768-dim L2-normalized</text>
                      <text x="665" y="225" textAnchor="middle" fill="#64748b" fontSize="9">vectors</text>
                      <text x="665" y="245" textAnchor="middle" fill="#64748b" fontSize="9">CLIP-aligned</text>
                    </g>

                    {/* Arrows from unified to task heads */}
                    <line x1="740" y1="150" x2="810" y2="107" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />
                    <line x1="740" y1="175" x2="810" y2="162" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />
                    <line x1="740" y1="200" x2="810" y2="217" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />
                    <line x1="740" y1="225" x2="810" y2="272" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />

                    {/* Task Heads */}
                    <g>
                      <text x="880" y="70" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">TASK HEADS</text>
                      <rect x="810" y="85" width="120" height="44" rx="8" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                      <text x="870" y="103" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">VQA Head</text>
                      <text x="870" y="118" textAnchor="middle" fill="#64748b" fontSize="9">Text Generation</text>

                      <rect x="810" y="140" width="120" height="44" rx="8" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                      <text x="870" y="158" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Caption Head</text>
                      <text x="870" y="173" textAnchor="middle" fill="#64748b" fontSize="9">Autoregressive Decode</text>

                      <rect x="810" y="195" width="120" height="44" rx="8" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                      <text x="870" y="213" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Search Head</text>
                      <text x="870" y="228" textAnchor="middle" fill="#64748b" fontSize="9">Similarity Ranking</text>

                      <rect x="810" y="250" width="120" height="44" rx="8" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                      <text x="870" y="268" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Classification</text>
                      <text x="870" y="283" textAnchor="middle" fill="#64748b" fontSize="9">Content Moderation</text>
                    </g>

                    {/* Arrows to Output */}
                    <line x1="930" y1="107" x2="980" y2="170" stroke="#22c55e" strokeWidth="1.5" />
                    <line x1="930" y1="162" x2="980" y2="175" stroke="#22c55e" strokeWidth="1.5" />
                    <line x1="930" y1="217" x2="980" y2="195" stroke="#22c55e" strokeWidth="1.5" />
                    <line x1="930" y1="272" x2="980" y2="210" stroke="#22c55e" strokeWidth="1.5" />

                    {/* Output */}
                    <rect x="980" y="140" width="100" height="100" rx="12" fill="rgba(34, 197, 94, 0.2)" stroke="#22c55e" strokeWidth="2" />
                    <text x="1030" y="175" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="700">OUTPUT</text>
                    <text x="1030" y="195" textAnchor="middle" fill="#64748b" fontSize="9">Streaming text,</text>
                    <text x="1030" y="208" textAnchor="middle" fill="#64748b" fontSize="9">embeddings,</text>
                    <text x="1030" y="221" textAnchor="middle" fill="#64748b" fontSize="9">classifications</text>

                    {/* Infrastructure Layer - Bottom */}
                    <g>
                      <text x="550" y="350" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">INFRASTRUCTURE LAYER</text>

                      {/* GPU Cluster */}
                      <rect x="40" y="370" width="200" height="120" rx="12" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="140" y="395" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">GPU Cluster</text>
                      <text x="140" y="415" textAnchor="middle" fill="#94a3b8" fontSize="10">3,000+ A100/H100 GPUs</text>
                      <text x="140" y="433" textAnchor="middle" fill="#94a3b8" fontSize="10">Tensor Parallelism (8-way)</text>
                      <text x="140" y="451" textAnchor="middle" fill="#94a3b8" fontSize="10">Pipeline Parallelism (4-way)</text>
                      <text x="140" y="469" textAnchor="middle" fill="#94a3b8" fontSize="10">InfiniBand HDR 200Gbps</text>

                      {/* Model Registry */}
                      <rect x="280" y="370" width="200" height="120" rx="12" fill="rgba(99, 102, 241, 0.08)" stroke="#6366f1" strokeWidth="1.5" />
                      <text x="380" y="395" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">Model Registry</text>
                      <text x="380" y="415" textAnchor="middle" fill="#94a3b8" fontSize="10">Versioned model artifacts</text>
                      <text x="380" y="433" textAnchor="middle" fill="#94a3b8" fontSize="10">A/B test configuration</text>
                      <text x="380" y="451" textAnchor="middle" fill="#94a3b8" fontSize="10">Rollback snapshots</text>
                      <text x="380" y="469" textAnchor="middle" fill="#94a3b8" fontSize="10">S3 + metadata store</text>

                      {/* Feature Cache */}
                      <rect x="520" y="370" width="200" height="120" rx="12" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" strokeWidth="1.5" />
                      <text x="620" y="395" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Feature Cache</text>
                      <text x="620" y="415" textAnchor="middle" fill="#94a3b8" fontSize="10">Redis Cluster (2TB)</text>
                      <text x="620" y="433" textAnchor="middle" fill="#94a3b8" fontSize="10">Cached image embeddings</text>
                      <text x="620" y="451" textAnchor="middle" fill="#94a3b8" fontSize="10">KV cache for long contexts</text>
                      <text x="620" y="469" textAnchor="middle" fill="#94a3b8" fontSize="10">TTL: 1h for embeddings</text>

                      {/* Monitoring */}
                      <rect x="760" y="370" width="200" height="120" rx="12" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1.5" />
                      <text x="860" y="395" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Monitoring Stack</text>
                      <text x="860" y="415" textAnchor="middle" fill="#94a3b8" fontSize="10">Prometheus + Grafana</text>
                      <text x="860" y="433" textAnchor="middle" fill="#94a3b8" fontSize="10">GPU utilization tracking</text>
                      <text x="860" y="451" textAnchor="middle" fill="#94a3b8" fontSize="10">Latency P50/P95/P99</text>
                      <text x="860" y="469" textAnchor="middle" fill="#94a3b8" fontSize="10">Model quality metrics</text>
                    </g>

                    {/* Data Pipeline - Bottom Row */}
                    <g>
                      <text x="550" y="530" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">DATA AND SERVING PIPELINE</text>

                      <rect x="40" y="550" width="230" height="80" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="1.5" />
                      <text x="155" y="575" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">Request Router / LB</text>
                      <text x="155" y="595" textAnchor="middle" fill="#94a3b8" fontSize="10">Modality-aware routing</text>
                      <text x="155" y="612" textAnchor="middle" fill="#94a3b8" fontSize="10">Rate limiting, auth, queueing</text>

                      <rect x="310" y="550" width="230" height="80" rx="10" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" strokeWidth="1.5" />
                      <text x="425" y="575" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Preprocessing Workers</text>
                      <text x="425" y="595" textAnchor="middle" fill="#94a3b8" fontSize="10">CPU pool: decode, resize, normalize</text>
                      <text x="425" y="612" textAnchor="middle" fill="#94a3b8" fontSize="10">Auto-scaled independently of GPUs</text>

                      <rect x="580" y="550" width="230" height="80" rx="10" fill="rgba(236, 72, 153, 0.08)" stroke="#ec4899" strokeWidth="1.5" />
                      <text x="695" y="575" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Triton Inference Server</text>
                      <text x="695" y="595" textAnchor="middle" fill="#94a3b8" fontSize="10">Continuous batching, PagedAttn</text>
                      <text x="695" y="612" textAnchor="middle" fill="#94a3b8" fontSize="10">Multi-model ensemble serving</text>

                      <rect x="850" y="550" width="210" height="80" rx="10" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" strokeWidth="1.5" />
                      <text x="955" y="575" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">Vector DB + Search</text>
                      <text x="955" y="595" textAnchor="middle" fill="#94a3b8" fontSize="10">Embedding index (HNSW)</text>
                      <text x="955" y="612" textAnchor="middle" fill="#94a3b8" fontSize="10">Cross-modal retrieval</text>
                    </g>

                    {/* Connecting lines from infra to pipeline */}
                    <line x1="140" y1="490" x2="155" y2="550" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="620" y1="490" x2="695" y2="550" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="860" y1="490" x2="860" y2="550" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />

                    {/* Pipeline flow arrows */}
                    <line x1="270" y1="590" x2="310" y2="590" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
                    <line x1="540" y1="590" x2="580" y2="590" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
                    <line x1="810" y1="590" x2="850" y2="590" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowGray)" />

                    {/* Latency annotations */}
                    <g>
                      <text x="550" y="670" textAnchor="middle" fill="#64748b" fontSize="11" fontStyle="italic">
                        End-to-end latency: Text-only ~300ms | Text+Image ~600ms | Text+Video ~2.5s | Audio ~1.2s
                      </text>
                      <text x="550" y="690" textAnchor="middle" fill="#64748b" fontSize="11" fontStyle="italic">
                        Throughput: ~115K QPS (avg) | ~345K QPS (peak) | GPU utilization target: 75%+
                      </text>
                    </g>

                    {/* Arrow marker definitions */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#3b82f6" strokeWidth="1.5" /></marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#10b981" strokeWidth="1.5" /></marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#f59e0b" strokeWidth="1.5" /></marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#a855f7" strokeWidth="1.5" /></marker>
                      <marker id="arrowIndigo" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#6366f1" strokeWidth="1.5" /></marker>
                      <marker id="arrowPink" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#ec4899" strokeWidth="1.5" /></marker>
                      <marker id="arrowGray" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="#94a3b8" strokeWidth="1.5" /></marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Input Layer: Modality-Specific Preprocessing',
                      desc: 'Each modality enters through its own preprocessing pipeline running on CPU. Text is tokenized (BPE, ~0.5ms). Images are decoded, resized, and normalized (~5ms). Audio is converted to log-Mel spectrograms (~20ms). Video frames are subsampled and batch-encoded (~100-500ms). Why separate pipelines? Because the preprocessing for each modality is fundamentally different and scales independently. Image traffic may spike 10x during a visual search event while audio stays flat.',
                    },
                    {
                      title: 'Encoder Layer: Per-Modality Feature Extraction',
                      desc: 'Each modality has a dedicated encoder: ViT-L/14 for images (304M params, ~30ms), Whisper-Large for audio (550M params, ~200ms), LLM backbone for text (shared with fusion layer), and ViT + temporal attention for video. These encoders run on dedicated GPU pools and can be scaled independently. Why not a single unified encoder? Because each modality has unique inductive biases — convolutions for local spatial patterns in images, recurrence for temporal patterns in audio.',
                    },
                    {
                      title: 'Fusion Layer: Cross-Modal Attention',
                      desc: 'Cross-attention layers inserted every 4-6 transformer layers allow text tokens to attend to image patches and vice versa. Gated residual connections ensure training stability. This runs on the main GPU cluster as part of the transformer forward pass. Why cross-attention over concatenation? 10x compute reduction while maintaining deep cross-modal interaction.',
                    },
                    {
                      title: 'Representation Layer: Unified Embedding Space',
                      desc: 'The fused representations are projected into a 768-dimensional L2-normalized embedding space. This enables cross-modal retrieval (text query finds images), zero-shot classification, and serves as input to task-specific heads. The space is trained with contrastive learning (CLIP-style loss).',
                    },
                    {
                      title: 'Task Layer: Specialized Output Heads',
                      desc: 'Lightweight task-specific heads sit atop the unified representation: autoregressive decoder for VQA/captioning, similarity scorer for retrieval, classifier for moderation. These heads share the backbone but have independent weights, allowing task-specific fine-tuning without affecting other tasks.',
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

          {/* ============ API DESIGN ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  API Design
                </h2>
                <p>
                  The API must support heterogeneous inputs (any combination of modalities), streaming
                  outputs for text generation, and efficient binary transfer for media. We use a combination
                  of REST for simple requests and <TechTooltip techId="grpc">gRPC</TechTooltip> for
                  high-throughput internal communication between preprocessing workers and GPU serving nodes.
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
                        <td><code>/v1/chat/completions</code></td>
                        <td>Multi-modal chat completion</td>
                        <td>OpenAI-compatible API format. Accepts messages array with text and image_url content blocks. Supports streaming via SSE (Server-Sent Events) for token-by-token response delivery.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/embeddings</code></td>
                        <td>Generate multi-modal embeddings</td>
                        <td>Returns 768-dim L2-normalized vectors for any input modality. Used for retrieval, similarity search, and clustering. Batch support for up to 100 inputs per request.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/audio/transcriptions</code></td>
                        <td>Audio transcription and understanding</td>
                        <td>Accepts audio files up to 25MB. Returns transcription with timestamps. Can also answer questions about audio content when combined with a text prompt.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/vision/analyze</code></td>
                        <td>Image/video analysis</td>
                        <td>Specialized endpoint for vision tasks: object detection, OCR, visual grounding. Returns structured JSON with bounding boxes, labels, and confidence scores.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/models</code></td>
                        <td>List available models</td>
                        <td>Returns model IDs, supported modalities, context window sizes, and pricing. Enables clients to discover capabilities without hardcoding model names.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Multi-Modal Chat Request Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Multi-Modal Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "model": "multimodal-v1-large",
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "What breed of dog is in this image, and does it sound happy?"
        },
        {
          "type": "image_url",
          "image_url": {
            "url": "https://cdn.example.com/images/dog.jpg",
            "detail": "high"
          }
        },
        {
          "type": "audio_url",
          "audio_url": {
            "url": "https://cdn.example.com/audio/bark.wav",
            "format": "wav"
          }
        }
      ]
    }
  ],
  "max_tokens": 256,
  "temperature": 0.7,
  "stream": true
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Streaming Response (SSE)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`data: {"id":"cmpl-abc123","object":"chat.completion.chunk","choices":[{"delta":{"content":"The"},"index":0}]}

data: {"id":"cmpl-abc123","object":"chat.completion.chunk","choices":[{"delta":{"content":" image"},"index":0}]}

data: {"id":"cmpl-abc123","object":"chat.completion.chunk","choices":[{"delta":{"content":" shows"},"index":0}]}

...

data: {"id":"cmpl-abc123","object":"chat.completion.chunk","choices":[{"delta":{},"finish_reason":"stop","index":0}],"usage":{"prompt_tokens":892,"completion_tokens":87,"prompt_tokens_details":{"text_tokens":24,"image_tokens":576,"audio_tokens":292}}}

data: [DONE]`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Token-Level Streaming?</strong>
                    <br />
                    For a response of 200 tokens at 40 tokens/second, non-streaming latency is 5 seconds (the
                    user sees nothing until all tokens are generated). With streaming, the first token arrives
                    in ~300ms (time-to-first-token), and subsequent tokens stream at 25ms intervals. Perceived
                    latency drops from 5 seconds to 300ms — a 16x improvement in user experience. This is why
                    every production LLM API supports streaming.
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
                      icon: '⚡',
                      title: 'INT8 Quantization',
                      desc: 'Quantize model weights from FP16 (2 bytes) to INT8 (1 byte), halving GPU memory per replica from 32 to 16 A100s. Accuracy loss is typically less than 1% on benchmarks. GPTQ or AWQ calibration on a small dataset ensures critical weight distributions are preserved. This single optimization halves infrastructure cost.',
                    },
                    {
                      icon: '📦',
                      title: 'Continuous Batching',
                      desc: 'Replace static batching (wait for N requests, process together) with iteration-level batching. New requests join the batch after each decoder step. Completed requests exit immediately. This increases GPU utilization from ~40% (static) to ~75% (continuous), nearly doubling effective throughput per GPU.',
                    },
                    {
                      icon: '🧠',
                      title: 'PagedAttention (vLLM)',
                      desc: <>KV cache memory managed in non-contiguous "pages" of 16 tokens, like OS virtual memory. Eliminates internal fragmentation where pre-allocated KV blocks are mostly empty. Increases effective batch size by 2-4x. Stored in <TechTooltip techId="redis">Redis</TechTooltip> for cross-request KV cache sharing when users send follow-up messages.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Modality-Aware Request Routing',
                      desc: 'Route text-only requests to smaller, faster model replicas (fewer GPUs needed). Route multi-modal requests to full replicas. Since 60% of requests are text-only, this reduces average GPU usage per request. The router inspects request content types and selects the optimal replica pool.',
                    },
                    {
                      icon: '💾',
                      title: 'Embedding Cache',
                      desc: <>Cache computed image/audio embeddings in <TechTooltip techId="redis">Redis</TechTooltip> keyed by content hash. If the same image appears in multiple requests (common for popular content), the vision encoder is skipped entirely. Cache hit rate of 15-30% for image embeddings saves significant GPU compute. TTL of 1 hour balances freshness with cost.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Deploy GPU clusters in US-East, EU-West, and AP-Southeast. DNS-based routing sends requests to the nearest region. Each region has full inference capability. Model weights are replicated across regions (pulled from S3 on startup). This reduces network latency by 50-150ms for non-US users.',
                    },
                    {
                      icon: '🔄',
                      title: 'Speculative Decoding',
                      desc: 'Use a small "draft" model (7B params) to generate 4-8 candidate tokens, then verify them in parallel with the large model. If the draft tokens match (they do ~70% of the time), we generate 4-8 tokens in the time of one large-model step. This provides 2-3x speedup in tokens/second for text generation.',
                    },
                    {
                      icon: '📊',
                      title: 'Disaggregated Prefill and Decode',
                      desc: 'Separate the "prefill" phase (processing input tokens, compute-bound) from the "decode" phase (generating output tokens, memory-bound) onto different GPU pools. Prefill GPUs are optimized for high FLOPS utilization. Decode GPUs are optimized for high memory bandwidth. This prevents the decode phase from starving prefill and vice versa.',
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior ML engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in a multi-modal AI system and how we address each one.
                  Interviewers at AI companies often ask: "What would degrade first under 3x traffic?"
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
                        <td>KV cache grows with batch size and sequence length. Long multi-modal contexts (image + long text) exhaust available GPU memory.</td>
                        <td>PagedAttention with dynamic memory allocation. Preemption: evict lowest-priority requests when memory pressure exceeds 90%. Evicted requests are re-queued.</td>
                        <td>OOM (Out of Memory) crashes kill the entire model replica. All in-flight requests on that replica fail simultaneously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Processing Latency</td>
                        <td>A 60-second video at 2fps = 120 frames. Each frame passes through ViT encoder (~30ms), totaling 3.6 seconds of sequential encoding.</td>
                        <td>Batch all frames into a single forward pass (128 frames fits in one A100). Temporal pooling reduces 120 frame embeddings to 32 before cross-attention. Budget: ~250ms encoding + 100ms pooling.</td>
                        <td>Video requests timeout (SLA: 3 seconds p99). Users experience failed requests for any video content.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preprocessing CPU Bottleneck</td>
                        <td>Audio spectrogram computation (~20ms) and video decoding (~100ms) are CPU-intensive. If CPU workers cannot keep up, GPUs sit idle.</td>
                        <td>Auto-scale CPU preprocessing pool independently. Use hardware-accelerated decoders (NVDEC for video, AVX-512 for FFT). Over-provision CPU 2x relative to GPU throughput.</td>
                        <td>GPU utilization drops below 50%. Infrastructure cost per request doubles because GPUs are idle waiting for preprocessed inputs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Loading Cold Start</td>
                        <td>Loading a 1TB model from S3 to GPU memory takes 10-15 minutes. New GPU instances cannot serve traffic until model is loaded.</td>
                        <td>Pre-warm standby GPU instances with model already loaded. Use model checkpoint sharding: load shard N on GPU N in parallel (15 minutes with 1 GPU drops to 1 minute with 32 GPUs loading in parallel).</td>
                        <td>During traffic spikes, auto-scaled instances take 15 minutes to become available. Existing instances are overwhelmed. Cascading latency degradation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Attention Memory Explosion</td>
                        <td>Cross-attention between 4096 text tokens and 1800 video frame patches creates an attention matrix of 4096 x 1800 x 128 heads = 940M elements per layer.</td>
                        <td>Use Perceiver-style bottleneck: compress visual tokens through 64 learned latent queries before cross-attention. Reduces attention matrix from 4096x1800 to 4096x64 (28x reduction). Flash Attention for memory-efficient computation.</td>
                        <td>Single video+text request consumes 40+ GB of activation memory, forcing batch size to 1. Throughput drops to 2-3 requests/second per replica.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inter-Node Communication</td>
                        <td>Pipeline parallelism across 4 nodes requires forwarding activations between pipeline stages. With InfiniBand (200 Gbps), transferring 1GB of activations takes 40ms — added to every layer boundary.</td>
                        <td>Overlap communication with computation via asynchronous pipeline scheduling (1F1B schedule). While Stage 2 computes micro-batch K, Stage 1 sends micro-batch K+1's activations. Hides 80% of communication latency.</td>
                        <td>Pipeline bubbles where GPUs wait for activations. Effective GPU utilization drops from 75% to 40%. Must provision 2x more GPUs for the same throughput.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU memory management and pipeline bubble optimization signals deep
                    infrastructure experience. Say: "The biggest risk in this design is KV cache memory
                    exhaustion under mixed-modality workloads. Here is how I would handle it with
                    PagedAttention and preemptive scheduling..." This instantly communicates senior-level
                    thinking to an interviewer at OpenAI or Google.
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
                  Every architectural decision is a trade-off. The mark of a senior ML engineer is not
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-attention over early fusion</td>
                        <td>10x compute reduction, ability to run modality encoders independently and in parallel</td>
                        <td>Slightly weaker cross-modal interaction in early layers, additional architectural complexity</td>
                        <td>Early fusion with 4K text + 256 image tokens makes attention O(18M) per layer. Cross-attention is O(1M). At 128 layers, this saves ~2 seconds per request. The accuracy difference is less than 2% on VQA benchmarks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 quantization</td>
                        <td>50% reduction in GPU memory and cost (16 GPUs per replica instead of 32)</td>
                        <td>Less than 1% accuracy loss on most benchmarks, potential degradation on rare edge cases</td>
                        <td>At 3,000 A100s ($2/hr each), INT8 saves ~$26M/year. The 0.5-1% accuracy loss is imperceptible to users. Critical for making the system economically viable at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Modular encoders (not monolithic)</td>
                        <td>Independent scaling, graceful degradation per modality, easier A/B testing of encoder upgrades</td>
                        <td>Network overhead between encoder and fusion services (~2ms), more complex deployment</td>
                        <td>If the audio encoder needs a hotfix, we deploy it independently without risking the vision encoder. At 115K QPS, any deployment risk to the full system is catastrophic. Modularity is insurance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video subsampling (2fps from 30fps)</td>
                        <td>15x reduction in video encoding cost, fits within 3-second latency SLA</td>
                        <td>Misses fast-moving details between frames, cannot detect rapid events shorter than 500ms</td>
                        <td>For understanding video content (what is happening, who is present, what is the scene), 2fps captures sufficient information. Only fast-action analysis (sports slow-motion, security footage) needs higher frame rates, and those are specialized use cases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Speculative decoding</td>
                        <td>2-3x faster text generation (tokens/second)</td>
                        <td>Requires running a second (draft) model, adds 7B params of GPU memory, ~10% of draft tokens are rejected and wasted</td>
                        <td>The draft model uses only 7GB of the 1284GB total memory budget (0.5%). But it reduces time-to-completion for a 200-token response from 5s to 2s. The user experience improvement justifies the marginal memory cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Disaggregated prefill/decode</td>
                        <td>Higher GPU utilization (prefill GPUs at 90%+ FLOPS, decode GPUs at 80%+ bandwidth)</td>
                        <td>Additional network transfer between prefill and decode GPU pools (~5ms), more complex orchestration</td>
                        <td>Mixed prefill+decode on the same GPU leaves both compute and memory bandwidth underutilized because they have opposite resource profiles. Disaggregation matches workload to hardware, improving cost-efficiency by 30-40%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost-Quality-Latency Triangle</strong>
                    <br />
                    In multi-modal AI systems, you can optimize for any two of these three, but not all three
                    simultaneously:
                    <br /><br />
                    <strong>High quality + low latency = high cost</strong> — Full FP16 model with no
                    quantization, maximum batch size of 1, dedicated GPUs per request. Best quality and
                    fastest response, but costs $0.10+ per request.
                    <br /><br />
                    <strong>High quality + low cost = high latency</strong> — Full FP16 model with aggressive
                    batching (batch size 128). Same quality, 90% cheaper, but requests wait up to 5 seconds
                    in the batch queue.
                    <br /><br />
                    <strong>Low cost + low latency = lower quality</strong> — INT4 quantized model with
                    speculative decoding. Fast and cheap, but 2-3% accuracy degradation on complex
                    multi-modal reasoning tasks.
                    <br /><br />
                    Production systems operate at a carefully chosen point within this triangle, typically
                    favoring <strong>moderate quality (INT8) + moderate latency (continuous batching) +
                    moderate cost</strong>.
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
                  <li><span>1.</span>"Learning Transferable Visual Models From Natural Language Supervision" (CLIP) - Radford et al., OpenAI, 2021</li>
                  <li><span>2.</span>"Flamingo: a Visual Language Model for Few-Shot Learning" - Alayrac et al., DeepMind, 2022</li>
                  <li><span>3.</span>"ImageBind: One Embedding Space To Bind Them All" - Girdhar et al., Meta AI, 2023</li>
                  <li><span>4.</span>"Efficient Memory Management for Large Language Model Serving with PagedAttention" (vLLM) - Kwon et al., UC Berkeley, 2023</li>
                  <li><span>5.</span>"GPT-4 Technical Report" - OpenAI, 2023</li>
                  <li><span>6.</span>"LLaVA: Large Language and Vision Assistant" - Liu et al., Microsoft/UW, 2023</li>
                  <li><span>7.</span>"Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism" - Shoeybi et al., NVIDIA, 2020</li>
                  <li><span>8.</span>"Fast Inference from Transformers via Speculative Decoding" - Leviathan et al., Google, 2023</li>
                  <li><span>9.</span>"An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale" (ViT) - Dosovitskiy et al., Google, 2021</li>
                  <li><span>10.</span>"Robust Speech Recognition via Large-Scale Weak Supervision" (Whisper) - Radford et al., OpenAI, 2022</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'transformer', name: 'Transformers', icon: '🔄' },
                    { id: 'gpu-cluster', name: 'GPU Clusters', icon: '🖥️' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'embedding-model', name: 'Embedding Models', icon: '🧬' },
                    { id: 'vector-database', name: 'Vector Database', icon: '🔢' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'feature-store', name: 'Feature Store', icon: '🏪' },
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

export default MultimodalAISystem;
