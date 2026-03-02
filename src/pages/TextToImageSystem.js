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
  { id: 'diffusion-architecture', label: 'Diffusion Model Architecture' },
  { id: 'text-encoding', label: 'Text Encoding & CLIP' },
  { id: 'generation-pipeline', label: 'Image Generation Pipeline' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'content-safety', label: 'Content Safety & Filtering' },
  { id: 'gpu-cluster', label: 'GPU Cluster Management' },
  { id: 'storage-cdn', label: 'Storage & CDN' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function TextToImageSystem() {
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
            <h1 className="problem-detail__title">Design a Text-to-Image Generation System (like DALL-E)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Stability AI, Midjourney, Adobe, Google</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API Design</span>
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
                    <span className="summary-box__item-value">Design a scalable text-to-image generation platform using diffusion models</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ DAU, 50M+ image generations/day, 5-15s per generation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU cluster orchestration, latent diffusion inference, content safety, cost optimization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, CLIP, U-Net, Kubernetes, Redis, Kafka, S3, CDN</span>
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
                  Text-to-image generation systems like DALL-E, Stable Diffusion, and Midjourney represent one of
                  the most computationally demanding and architecturally challenging AI systems ever built for
                  consumer-facing applications. These systems accept a natural language prompt such as
                  &quot;a photorealistic astronaut riding a horse on Mars at sunset&quot; and produce a novel, high-quality
                  image in seconds.
                </p>
                <p>
                  As of 2026, the text-to-image market has exploded. Midjourney alone has generated over{' '}
                  <strong>1 billion images</strong> since launch. DALL-E 3 processes over <strong>50 million
                  image generations daily</strong>. Stability AI&apos;s open-source Stable Diffusion has been
                  downloaded millions of times and runs on hardware ranging from a single consumer GPU to
                  massive cloud clusters serving millions of concurrent users.
                </p>
                <p>
                  Designing such a system is an emerging system design interview question at AI-focused companies.
                  It tests your understanding of deep learning inference at scale, GPU cluster management, content
                  safety pipelines, and the unique challenges of serving generative AI models to millions of users
                  with acceptable latency and cost.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is unlike traditional system design questions (e.g., design Twitter, design Uber).
                    The bottleneck is not database reads or network bandwidth — it is <strong>GPU compute</strong>.
                    Every design decision revolves around maximizing GPU utilization while minimizing generation latency.
                    Start by making this distinction clear to your interviewer.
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
                  Before thinking about servers, GPUs, or any technology, ask: <strong>what does the system
                  actually do?</strong> Strip away the brand name and reduce it to fundamental operations. A
                  text-to-image system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Text understanding:</strong> Encode a natural language prompt into a semantic vector representation that captures meaning, objects, style, and composition.</li>
                  <li><strong>Image synthesis:</strong> Iteratively denoise a latent representation conditioned on the text encoding, transforming random noise into a coherent image over 20-50 diffusion steps.</li>
                  <li><strong>Safety filtering:</strong> Screen both the input prompt and the generated output for harmful, illegal, or policy-violating content before delivery.</li>
                  <li><strong>Delivery:</strong> Store, cache, and serve generated images to users with low latency and high availability.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>compute-bound nature</strong> of
                  the system. Unlike a social media platform where the bottleneck is data I/O, here the bottleneck
                  is GPU floating-point operations. A single 512x512 image generation at 50 diffusion steps requires
                  approximately <strong>150 billion floating-point operations</strong>. This single observation
                  drives the entire architecture toward GPU optimization.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer&apos;s Perspective</strong>
                    When an interviewer hears you say &quot;the fundamental constraint here is GPU compute, not database
                    throughput or network bandwidth,&quot; they immediately know you understand what makes this problem
                    different from a typical web service. This framing shapes every subsequent decision.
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
                        <th>Why It&apos;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must schedule millions of inference jobs across thousands of GPUs with minimal idle time. GPU memory fragmentation, thermal throttling, and heterogeneous hardware add complexity. Cost is $2-4 per GPU-hour.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference Latency Optimization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Users expect results in 5-15 seconds. A naive implementation takes 60+ seconds. Must use model quantization, attention optimization, batched inference, and speculative decoding to meet latency targets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Safety at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must filter both text prompts and generated images for NSFW content, violence, copyrighted material, and deepfakes. False negatives are PR disasters; false positives frustrate users. No ML model is 100% accurate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Serving Architecture</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Multiple model versions, A/B testing, canary deployments, and graceful rollbacks for models that are 2-10 GB each. Model loading takes 30-60 seconds per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image Storage and Delivery</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. S3 for storage, CDN for delivery. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU cluster management and inference optimization are the hardest
                  problems. This is where 60% of our design effort should go. An interviewer will spend most of
                  the time probing your understanding of how inference requests flow through GPUs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don&apos;t pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~580 inference requests per second</strong> — Each request occupies a GPU for 5-15 seconds.
                    At 10s average, we need 5,800 concurrent GPU slots. With NVIDIA A100 GPUs handling 2-4 concurrent
                    inferences via batching, we need approximately 1,500-3,000 GPUs.
                  </li>
                  <li>
                    <strong>10-40 GB GPU memory per model</strong> — A full-precision Stable Diffusion XL model is ~6.5 GB.
                    With KV cache, activations, and batch overhead, each inference needs ~10-12 GB. An A100 with 80 GB
                    can fit 4-6 concurrent inferences if batched carefully.
                  </li>
                  <li>
                    <strong>50M images/day at ~500 KB each = ~25 TB/day of new images</strong> — Must be stored durably
                    and served globally. This is manageable for S3 + CDN, but the metadata catalog (prompt, parameters,
                    user associations) grows rapidly.
                  </li>
                  <li>
                    <strong>GPU cost: $2-4/hour per A100</strong> — At 3,000 GPUs, that is $6,000-12,000 per hour,
                    or $52-105 million per year. Every 10% improvement in GPU utilization saves $5-10M annually.
                    Cost optimization is not optional — it determines profitability.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The &quot;Why&quot; Framework</strong>
                    Every technology choice should answer: &quot;Why this and not something simpler?&quot; We use{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for GPU orchestration not because
                    it is trendy, but because manually managing 3,000 GPUs with heterogeneous workloads, health checks,
                    and auto-scaling is operationally impossible without a container orchestration layer. The
                    constraint forced the choice.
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
                        <td>The API layer, inference engine, safety pipeline, and storage system have fundamentally different resource profiles. The API needs CPU; inference needs GPUs; safety needs both. Coupling them wastes expensive GPU resources on HTTP handling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous Microservices</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolith, but synchronous request-response fails for 5-15 second inference jobs. HTTP connections would time out. Clients would need to poll. Not a natural fit for long-running compute tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async Queue-Based Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Client submits a request, receives a job ID immediately. The request enters a queue. GPU workers pull from the queue, process, and publish results. Client polls or receives a webhook/WebSocket notification. This naturally handles variable inference times and GPU availability.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The async queue-based architecture is chosen because image generation
                  is a long-running compute task (5-15 seconds), not a sub-second database lookup. Holding an HTTP
                  connection open for 15 seconds wastes API server resources and is fragile (network interruptions
                  kill the request). The queue decouples submission from processing — if all GPUs are busy, requests
                  wait in the queue rather than timing out.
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
                      desc: 'Draw the boxes and arrows. Identify services: API Gateway, Prompt Service, Inference Queue, GPU Workers, Safety Pipeline, Storage Service. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Diffusion Pipeline',
                      desc: 'Zoom into the inference engine. Explain CLIP text encoding, latent space, U-Net denoising, VAE decoding, and classifier-free guidance. This is where you prove ML depth.',
                    },
                    {
                      title: 'GPU Cluster Design',
                      desc: 'How do we schedule inference jobs across thousands of GPUs? Batching strategy, model sharding, health monitoring, auto-scaling policies. This proves infrastructure depth.',
                    },
                    {
                      title: 'API Design & User Experience',
                      desc: 'Define the async API contract. Job submission, status polling, WebSocket notifications, result retrieval. Include rate limiting and priority queues for paid tiers.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can 3,000 A100 GPUs handle 580 QPS with batching? Does the queue depth stay bounded? Do our cost estimates support the pricing model? Numbers catch wishful thinking.',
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
                    Many candidates treat this as a standard web service design and spend 80% of their time on
                    databases and REST APIs. The core challenge is the <strong>inference pipeline and GPU
                    orchestration</strong>. If you cannot explain how a text prompt becomes an image through the
                    diffusion process, the rest of your design lacks foundation.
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
                  Before diving into the design, let&apos;s define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can submit text prompts to generate images</li>
                      <li>Support multiple output resolutions (512x512, 1024x1024)</li>
                      <li>Users can specify generation parameters (style, seed, guidance scale, number of steps)</li>
                      <li>Generate 1-4 image variations per prompt</li>
                      <li>Users can view and download their generation history</li>
                      <li>Support image-to-image (img2img) and inpainting variations</li>
                      <li>Content safety filtering on both input prompts and generated images</li>
                      <li>Priority queuing for paid/premium users</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Generation latency: 5-15 seconds for 512x512 at 30 steps</li>
                      <li>Queue wait time: less than 30 seconds for 95th percentile</li>
                      <li>High availability (99.9% uptime SLA)</li>
                      <li>System should be horizontally scalable with GPU auto-scaling</li>
                      <li>Support 10M+ daily active users, 50M+ generations/day</li>
                      <li>Generated images stored durably for at least 30 days</li>
                      <li>Cost-efficient GPU utilization (greater than 80% target)</li>
                      <li>Model updates deployable with zero downtime</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;5-15 second generation latency&quot;</strong> — This constraint eliminates naive diffusion
                    with 1000 steps (the original DDPM paper). We must use accelerated samplers (DDIM, DPM-Solver)
                    that achieve comparable quality in 20-50 steps. It also forces us to use latent diffusion
                    (operating in a compressed 64x64 latent space) rather than pixel-space diffusion (operating on
                    the full 512x512 image).
                    <br /><br />
                    <strong>&quot;80%+ GPU utilization&quot;</strong> — GPUs cost $2-4/hour. If they sit idle 50% of the
                    time, we are burning $25-50M/year unnecessarily. This requirement drives us toward dynamic
                    batching (grouping multiple requests onto one GPU), request-aware scheduling, and predictive
                    auto-scaling based on traffic patterns.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core text-to-image generation pipeline. We will not cover
                    model training infrastructure, fine-tuning (LoRA/DreamBooth), or video generation in detail,
                    but will note how they fit into the architecture.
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
                  <strong> the mechanism by which we size GPU clusters and estimate costs</strong>. Each number below
                  directly determines how many GPUs we need and how much the system costs to operate.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50M</div>
                    <div className="estimation-card__label">Daily Generations</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~580</div>
                    <div className="estimation-card__label">Requests/Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~3,000</div>
                    <div className="estimation-card__label">GPUs Required</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$70M+</div>
                    <div className="estimation-card__label">Annual GPU Cost</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generation QPS</td>
                        <td>50M / 86,400s</td>
                        <td><code>~580</code></td>
                        <td>Each request occupies a GPU for 5-15s. This is not a &quot;fast&quot; QPS — it is a concurrent-slots problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>580 x 3 (peak factor)</td>
                        <td><code>~1,740</code></td>
                        <td>Must provision for peak or use aggressive auto-scaling. Queue absorbs burst but adds latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent GPU Slots Needed</td>
                        <td>580 QPS x 10s avg inference</td>
                        <td><code>~5,800</code></td>
                        <td>With 2-4 concurrent batched inferences per A100, need 1,500-3,000 GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per Inference</td>
                        <td>Model (6.5 GB) + activations (3.5 GB) + batch overhead</td>
                        <td><code>~10-12 GB</code></td>
                        <td>A100-80GB fits 6 concurrent inferences. A100-40GB fits 3. Hardware choice impacts cluster size by 2x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage</td>
                        <td>50M images x 500 KB avg</td>
                        <td><code>~25 TB/day</code></td>
                        <td>S3 handles this easily. At $0.023/GB/month, 30-day retention costs ~$17K/month.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annual GPU Cost</td>
                        <td>2,500 GPUs x $3/hr x 8,760 hrs</td>
                        <td><code>~$65-105M/year</code></td>
                        <td>GPU cost dwarfs all other infrastructure costs by 100x. Every optimization matters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Image</td>
                        <td>$80M / (50M x 365)</td>
                        <td><code>~$0.004</code></td>
                        <td>At $0.02/image pricing, margin is ~80%. But this assumes 80%+ GPU utilization — below that, margin erodes fast.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound, Not I/O-Bound</strong>
                    Unlike traditional web services where the bottleneck is database I/O or network bandwidth,
                    this system is <strong>GPU-compute-bound</strong>. The GPU cluster is both the largest cost
                    center and the primary throughput limiter. Every architectural decision should be evaluated
                    through the lens of: &quot;Does this improve GPU utilization or reduce inference latency?&quot;
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DIFFUSION MODEL ARCHITECTURE ============ */}
          <section id="diffusion-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Diffusion Model Architecture
                </h2>
                <p>
                  Before designing the system, we must understand the core ML model that powers image generation.
                  The model architecture directly dictates compute requirements, memory footprint, and latency
                  characteristics — which in turn shape every infrastructure decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  From DDPM to Latent Diffusion: The Evolution
                </h3>
                <p>
                  The original <strong>Denoising Diffusion Probabilistic Model (DDPM)</strong> operates directly
                  in pixel space. For a 512x512 RGB image, the model processes a tensor of 512 x 512 x 3 = 786,432
                  values at each diffusion step. With 1,000 steps, this is computationally prohibitive for real-time
                  serving — a single image would take minutes even on an A100.
                </p>
                <p>
                  <strong>Latent Diffusion Models (LDMs)</strong>, introduced in the Stable Diffusion paper, solve
                  this by operating in a compressed latent space. A Variational Autoencoder (VAE) compresses
                  the 512x512x3 image into a 64x64x4 latent representation — a <strong>48x reduction</strong> in
                  dimensionality. The diffusion process operates on this tiny latent, and only the final result
                  is decoded back to pixel space. This is the key architectural insight that makes real-time
                  text-to-image generation feasible.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Architecture</th>
                        <th>Parameters</th>
                        <th>Memory</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Encoder (CLIP)</td>
                        <td>Transformer (77 tokens max)</td>
                        <td>~340M</td>
                        <td>~1.3 GB (FP16)</td>
                        <td>Converts text prompt into 77x768 embedding matrix</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>U-Net Denoiser</td>
                        <td>U-Net with cross-attention</td>
                        <td>~860M</td>
                        <td>~3.4 GB (FP16)</td>
                        <td>Predicts and removes noise at each diffusion step</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VAE Encoder</td>
                        <td>Convolutional encoder</td>
                        <td>~34M</td>
                        <td>~0.13 GB (FP16)</td>
                        <td>Compresses input image to latent (for img2img)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VAE Decoder</td>
                        <td>Convolutional decoder</td>
                        <td>~49M</td>
                        <td>~0.19 GB (FP16)</td>
                        <td>Decodes latent back to pixel-space image</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Classifier</td>
                        <td>CLIP-based binary classifier</td>
                        <td>~150M</td>
                        <td>~0.6 GB (FP16)</td>
                        <td>Classifies generated image for NSFW content</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Pipeline</td>
                        <td>-</td>
                        <td>~1.4B</td>
                        <td>~5.6 GB (FP16)</td>
                        <td>Full model loaded in GPU memory per worker</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The U-Net Architecture: Why U-Net?
                </h3>
                <p>
                  The U-Net is the computational heart of the system — it runs once per diffusion step, so for
                  30-step generation, the U-Net executes 30 times (or 60 times with classifier-free guidance).
                  It was chosen over alternatives for specific reasons:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Skip connections:</strong> The U-shaped architecture preserves fine spatial details
                    (edges, textures) from early encoder layers and combines them with high-level semantic
                    understanding from deeper layers. Without skip connections, small details are lost during
                    the bottleneck compression.
                  </li>
                  <li>
                    <strong>Cross-attention layers:</strong> At each resolution level, the U-Net has cross-attention
                    blocks that attend to the CLIP text embeddings. This is how the text prompt controls the
                    image content — the word &quot;sunset&quot; in the prompt activates attention on warm-colored regions
                    of the latent.
                  </li>
                  <li>
                    <strong>Multi-resolution processing:</strong> The encoder downsamples through 64x64, 32x32,
                    16x16, and 8x8 resolutions, then the decoder upsamples back. This lets the model capture
                    both global composition (at 8x8) and fine details (at 64x64).
                  </li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>System Design Implication</strong>
                    The U-Net&apos;s cross-attention layers consume the most GPU memory during inference because
                    attention scales quadratically with spatial resolution. At 1024x1024 output (128x128 latent),
                    the attention maps alone require ~4x more memory than at 512x512. This is why higher
                    resolutions require either more GPU memory or techniques like{' '}
                    <TechTooltip techId="pytorch">tiled attention</TechTooltip> that process patches independently.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEXT ENCODING & CLIP ============ */}
          <section id="text-encoding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Text Encoding & CLIP Integration
                </h2>
                <p>
                  The text encoder is the bridge between human language and the image generation process. It
                  must convert an arbitrary English sentence into a fixed-size numerical representation that
                  captures visual semantics — not just word meanings, but spatial relationships, artistic
                  styles, and compositional structure.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why CLIP (and Not a Generic Language Model)?
                </h3>
                <p>
                  CLIP (Contrastive Language-Image Pre-training) was trained on 400 million text-image pairs
                  from the internet. Unlike GPT or BERT, which are trained on text-only data, CLIP learns a
                  <strong> shared embedding space</strong> where text and images that describe the same concept
                  are close together. The word &quot;golden retriever&quot; in CLIP space is close to actual photos of
                  golden retrievers — this visual grounding is essential for text-to-image generation.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Text Encoder</th>
                        <th>Trained On</th>
                        <th>Visual Understanding</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BERT</td>
                        <td>Text-only (Wikipedia, books)</td>
                        <td>None — knows &quot;dog&quot; is an animal, but not what one looks like</td>
                        <td style={{ color: '#ef4444' }}>Not suitable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4 Encoder</td>
                        <td>Text-only + RLHF</td>
                        <td>Indirect — understands visual descriptions but no direct visual grounding</td>
                        <td style={{ color: '#f59e0b' }}>Suboptimal</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP ViT-L/14</td>
                        <td>400M text-image pairs</td>
                        <td>Strong — embeddings directly correspond to visual features</td>
                        <td style={{ color: '#10b981' }}>Best fit</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>T5-XXL (used in Imagen)</td>
                        <td>Text-only, but larger (11B params)</td>
                        <td>Surprisingly good — scale compensates for lack of visual pre-training</td>
                        <td style={{ color: '#10b981' }}>Alternative</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Encoding Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Tokenization',
                      desc: 'The prompt is tokenized using CLIP\'s BPE tokenizer into a sequence of up to 77 tokens. Longer prompts are truncated. The 77-token limit is a hard architectural constraint — changing it requires retraining the model. Systems like SDXL work around this by using two CLIP encoders in parallel.',
                    },
                    {
                      title: 'Text Encoding',
                      desc: 'The token sequence passes through CLIP\'s transformer (12-24 layers). Output: a 77x768 matrix where each row is a contextualized embedding for one token. The entire matrix is used — not just the [CLS] token — because each word contributes spatial and stylistic guidance to different parts of the image.',
                    },
                    {
                      title: 'Unconditional Encoding (for Classifier-Free Guidance)',
                      desc: 'An empty prompt ("") is also encoded to produce the "unconditional" embedding. During generation, the U-Net runs twice per step: once with the prompt embedding and once without. The difference is amplified by the guidance scale (typically 7.5) to steer the output more strongly toward the prompt.',
                    },
                    {
                      title: 'Cross-Attention Injection',
                      desc: 'The 77x768 text embeddings are passed to every cross-attention layer in the U-Net. At each layer, the spatial features (keys/values from the latent) attend to the text features (queries from CLIP). This is the mechanism by which the word "left" in "cat on the left" actually places the cat on the left side of the image.',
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
                    <strong>Optimization Opportunity: Prompt Embedding Cache</strong>
                    <br />
                    CLIP encoding takes ~5ms per prompt on a GPU. With 580 QPS, that is 580 GPU-milliseconds per
                    second — seemingly trivial. But identical or similar prompts are common (&quot;a cute cat&quot; is
                    submitted thousands of times daily). Caching CLIP embeddings in{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> (77 x 768 x 4 bytes = ~236 KB per prompt)
                    eliminates redundant computation. A 100 GB Redis cache stores ~420,000 unique prompt embeddings,
                    covering the long tail of popular prompts.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ IMAGE GENERATION PIPELINE ============ */}
          <section id="generation-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎨</span>
                  Image Generation Pipeline
                </h2>
                <p>
                  The generation pipeline is where the magic happens — transforming a text embedding and
                  random noise into a coherent, high-quality image. Understanding each stage is critical
                  because optimization opportunities exist at every step, and each step has distinct
                  compute and memory characteristics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Denoising Process: Step by Step
                </h3>
                <p>
                  Diffusion models work by learning to reverse a noise-adding process. During training, the
                  model sees images progressively corrupted with Gaussian noise and learns to predict and
                  remove that noise. At inference time, we start with pure noise and iteratively denoise it,
                  guided by the text prompt, until a clean image emerges.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Initialize Random Latent (T=0)',
                      desc: 'Sample a 64x64x4 tensor from a standard Gaussian distribution N(0,1). This is the starting point — pure noise in the latent space. The random seed determines this initial noise, which is why the same seed + prompt = same image (deterministic generation).',
                    },
                    {
                      title: 'Step 2: Set Noise Schedule (Timesteps)',
                      desc: 'Define a sequence of noise levels (e.g., [999, 979, 959, ..., 19, 0] for 50 steps). Each timestep tells the U-Net "how noisy is the current latent" so it can predict the correct amount of noise to remove. Fewer steps = faster but lower quality. The DPM-Solver scheduler achieves good quality in just 20-25 steps.',
                    },
                    {
                      title: 'Step 3: Iterative Denoising Loop (20-50 iterations)',
                      desc: 'For each timestep t: (1) The U-Net takes the current noisy latent + text embeddings + timestep t as input. (2) It predicts the noise component epsilon. (3) The scheduler computes the "less noisy" latent for timestep t-1 using the predicted noise. This is the most compute-intensive part — the U-Net runs 20-50 times (or 40-100 times with classifier-free guidance).',
                    },
                    {
                      title: 'Step 4: Classifier-Free Guidance',
                      desc: 'At each step, the U-Net runs TWICE: once with the text embedding (conditional prediction) and once with the empty embedding (unconditional prediction). The final noise prediction is: noise = unconditional + guidance_scale * (conditional - unconditional). A guidance scale of 7.5 means we amplify the "text-following" direction by 7.5x. Higher values = more prompt adherence but less diversity.',
                    },
                    {
                      title: 'Step 5: VAE Decode',
                      desc: 'The final denoised 64x64x4 latent is passed through the VAE decoder, which upsamples it to a 512x512x3 pixel-space image. This is a single forward pass — fast compared to the iterative denoising. For 1024x1024, the latent is 128x128x4 and the VAE decoder produces the full resolution.',
                    },
                    {
                      title: 'Step 6: Post-Processing',
                      desc: 'The raw output tensor (float values in [-1, 1]) is clipped, rescaled to [0, 255], converted to uint8, and encoded as PNG or JPEG. Optional: face restoration (GFPGAN), upscaling (Real-ESRGAN), or color correction. These are lightweight compared to the diffusion process itself.',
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
                  Inference Time Breakdown
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Time (512x512, 30 steps)</th>
                        <th>Time (1024x1024, 50 steps)</th>
                        <th>Optimization Lever</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP Encoding</td>
                        <td>~5 ms</td>
                        <td>~5 ms</td>
                        <td>Cache popular prompts in Redis</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>U-Net Denoising (all steps)</td>
                        <td>~4.5 s (30 x 2 x 75ms)</td>
                        <td>~15 s (50 x 2 x 150ms)</td>
                        <td>FP16/INT8 quantization, FlashAttention, fewer steps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VAE Decode</td>
                        <td>~200 ms</td>
                        <td>~800 ms</td>
                        <td>Tiled VAE for large images, FP16</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Check</td>
                        <td>~50 ms</td>
                        <td>~50 ms</td>
                        <td>Run on separate GPU or CPU-based classifier</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-Processing</td>
                        <td>~20 ms</td>
                        <td>~50 ms</td>
                        <td>PNG encoding is CPU-bound; use libpng with SIMD</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total</td>
                        <td><strong>~5 seconds</strong></td>
                        <td><strong>~16 seconds</strong></td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Latent Diffusion Wins</strong>
                    <br />
                    Running diffusion in the 64x64 latent space instead of the 512x512 pixel space reduces
                    the U-Net computation by 64x (since spatial dimensions are 8x smaller in each direction).
                    A pixel-space model would take ~5 minutes per image instead of 5 seconds.
                    This 60x speedup is the single most important architectural choice in the entire system.
                    It is what makes consumer-facing text-to-image generation commercially viable.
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
                  Now that we understand the ML pipeline, let&apos;s see how the full system connects. The
                  architecture follows an <strong>async queue-based pattern</strong> with clear separation
                  between the API layer (CPU-bound), the inference layer (GPU-bound), and the storage
                  layer (I/O-bound).
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto', fontFamily: 'inherit' }}>
                    {/* Background grid */}
                    <defs>
                      <linearGradient id="tti-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="tti-gpu-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="tti-safety-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="tti-storage-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
                      </linearGradient>
                      <marker id="tti-arrow" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 4 L 0 8 z" fill="#818cf8" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Text-to-Image Generation System Architecture</text>

                    {/* User/Client */}
                    <rect x="30" y="55" width="120" height="50" rx="10" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="90" y="75" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">User Prompt</text>
                    <text x="90" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">&quot;astronaut on Mars&quot;</text>

                    {/* Arrow: User -> API Gateway */}
                    <line x1="150" y1="80" x2="195" y2="80" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* API Gateway + Rate Limiter */}
                    <rect x="200" y="55" width="130" height="50" rx="10" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="265" y="75" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="265" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">Auth, Rate Limit, Queue</text>

                    {/* Arrow: API Gateway -> Text Encoder */}
                    <line x1="330" y1="80" x2="375" y2="80" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Text Encoder (CLIP) */}
                    <rect x="380" y="55" width="140" height="50" rx="10" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Text Encoder (CLIP)</text>
                    <text x="450" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">77x768 embeddings</text>

                    {/* Arrow: CLIP -> Latent Space */}
                    <line x1="520" y1="80" x2="565" y2="80" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Latent Space */}
                    <rect x="570" y="55" width="120" height="50" rx="10" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="630" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Latent Space</text>
                    <text x="630" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">64x64x4 noise init</text>

                    {/* Arrow: Latent -> U-Net */}
                    <line x1="630" y1="105" x2="630" y2="155" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* GPU Cluster Background */}
                    <rect x="20" y="145" width="860" height="190" rx="14" fill="url(#tti-gpu-grad)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="50" y="170" fill="#fbbf24" fontSize="12" fontWeight="700">GPU Cluster (1,500-3,000 A100 GPUs)</text>

                    {/* U-Net Denoiser */}
                    <rect x="530" y="180" width="200" height="60" rx="10" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="630" y="203" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">U-Net Denoiser</text>
                    <text x="630" y="220" textAnchor="middle" fill="#fbbf24" fontSize="9">20-50 steps x cross-attention</text>

                    {/* Loopback arrow for iterative denoising */}
                    <path d="M 730 210 Q 770 210 770 180 Q 770 160 630 160 Q 540 160 540 190" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#tti-arrow)" />
                    <text x="780" y="183" fill="#fbbf24" fontSize="8">iterate</text>

                    {/* Scheduler */}
                    <rect x="300" y="190" width="160" height="45" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="380" y="210" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="600">Noise Scheduler</text>
                    <text x="380" y="224" textAnchor="middle" fill="#94a3b8" fontSize="8">DPM-Solver / DDIM</text>

                    {/* Arrow: Scheduler -> U-Net */}
                    <line x1="460" y1="210" x2="525" y2="210" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#tti-arrow)" />

                    {/* Batching Engine */}
                    <rect x="60" y="190" width="160" height="45" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="140" y="210" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="600">Dynamic Batch Scheduler</text>
                    <text x="140" y="224" textAnchor="middle" fill="#94a3b8" fontSize="8">Batch size 2-8 per GPU</text>

                    {/* Arrow: Batch -> Scheduler */}
                    <line x1="220" y1="210" x2="295" y2="210" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#tti-arrow)" />

                    {/* Model Cache */}
                    <rect x="60" y="270" width="160" height="45" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="140" y="290" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="600">Model Registry</text>
                    <text x="140" y="304" textAnchor="middle" fill="#94a3b8" fontSize="8">Version control, A/B deploy</text>

                    {/* VAE Decoder */}
                    <rect x="530" y="270" width="200" height="45" rx="8" fill="rgba(139, 92, 246, 0.2)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="630" y="290" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">VAE Decoder</text>
                    <text x="630" y="304" textAnchor="middle" fill="#94a3b8" fontSize="9">64x64x4 -&gt; 512x512x3</text>

                    {/* Arrow: U-Net -> VAE */}
                    <line x1="630" y1="240" x2="630" y2="265" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Arrow: VAE -> Safety Filter */}
                    <line x1="630" y1="315" x2="630" y2="355" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Safety Filter Section */}
                    <rect x="200" y="355" width="680" height="70" rx="14" fill="url(#tti-safety-grad)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="230" y="378" fill="#fca5a5" fontSize="12" fontWeight="700">Content Safety Pipeline</text>

                    {/* NSFW Classifier */}
                    <rect x="220" y="390" width="130" height="28" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="285" y="408" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">NSFW Classifier</text>

                    {/* Prompt Filter */}
                    <rect x="370" y="390" width="130" height="28" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="435" y="408" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Prompt Blocklist</text>

                    {/* Watermark */}
                    <rect x="520" y="390" width="130" height="28" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="585" y="408" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">AI Watermark (C2PA)</text>

                    {/* Face Detection */}
                    <rect x="670" y="390" width="130" height="28" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="735" y="408" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Face Detection</text>

                    {/* Arrow: Safety -> Storage */}
                    <line x1="540" y1="425" x2="540" y2="465" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Storage Section */}
                    <rect x="200" y="470" width="680" height="70" rx="14" fill="url(#tti-storage-grad)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="230" y="493" fill="#6ee7b7" fontSize="12" fontWeight="700">Storage & Delivery</text>

                    {/* S3 */}
                    <rect x="220" y="500" width="110" height="28" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="275" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">S3 (Images)</text>

                    {/* PostgreSQL */}
                    <rect x="350" y="500" width="110" height="28" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="405" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">PostgreSQL (Meta)</text>

                    {/* CDN */}
                    <rect x="480" y="500" width="110" height="28" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="535" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">CDN (CloudFront)</text>

                    {/* Redis */}
                    <rect x="610" y="500" width="110" height="28" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="665" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Redis (Cache)</text>

                    {/* Kafka */}
                    <rect x="740" y="500" width="110" height="28" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="795" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Kafka (Events)</text>

                    {/* Arrow: CDN -> User (delivery) */}
                    <line x1="535" y1="540" x2="535" y2="575" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#tti-arrow)" />

                    {/* Final Output */}
                    <rect x="460" y="575" width="150" height="35" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="535" y="597" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Generated Image</text>

                    {/* Monitoring Sidebar */}
                    <rect x="20" y="360" width="160" height="100" rx="10" fill="rgba(99, 102, 241, 0.1)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="100" y="383" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Monitoring</text>
                    <text x="100" y="402" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>
                    <text x="100" y="418" textAnchor="middle" fill="#94a3b8" fontSize="9">GPU utilization tracking</text>
                    <text x="100" y="434" textAnchor="middle" fill="#94a3b8" fontSize="9">Queue depth alerts</text>
                    <text x="100" y="450" textAnchor="middle" fill="#94a3b8" fontSize="9">Latency P50/P99</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'API Layer (CPU-bound)',
                      desc: 'Handles authentication, rate limiting, request validation, and queue submission. This layer is stateless and horizontally scalable with standard web servers. It receives the prompt, validates it against the blocklist, creates a job record, and enqueues it. Returns a job_id immediately (async pattern). Built with standard REST endpoints behind an NGINX load balancer.',
                    },
                    {
                      title: 'Queue Layer (Kafka + Redis)',
                      desc: <>The <TechTooltip techId="kafka">Kafka</TechTooltip> queue decouples API servers from GPU workers. Priority queues separate paid and free users. <TechTooltip techId="redis">Redis</TechTooltip> stores job status for fast polling. Why Kafka over SQS? Kafka provides ordering guarantees within partitions, replay capability for failed jobs, and native consumer group support for load balancing across GPU workers.</>,
                    },
                    {
                      title: 'Inference Layer (GPU-bound)',
                      desc: <>GPU workers run on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with NVIDIA GPU operator. Each worker pod has the model pre-loaded in GPU memory. The dynamic batch scheduler groups compatible requests (same resolution, similar step count) to maximize GPU utilization via batched inference. Workers pull from Kafka, execute the pipeline (CLIP encode -> denoise loop -> VAE decode -> safety check), and publish results.</>,
                    },
                    {
                      title: 'Safety Layer (GPU + CPU)',
                      desc: 'A dedicated pipeline that runs both pre-generation (prompt classification) and post-generation (image classification) checks. The NSFW classifier runs on the same GPU as the generation (amortized cost). The prompt blocklist check runs on CPU before the request even enters the GPU queue. AI watermarking (C2PA standard) is applied to every generated image for provenance tracking.',
                    },
                    {
                      title: 'Storage & Delivery Layer',
                      desc: <>Generated images go to <TechTooltip techId="s3">S3</TechTooltip> with metadata in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>. A CDN caches frequently accessed images (popular generations, shared images). Redis caches job status and recent generation history. The CDN is critical for re-downloads and shared image links but less important than in a social media platform since most images are viewed once by the creator.</>,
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

          {/* ============ CONTENT SAFETY ============ */}
          <section id="content-safety">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Content Safety & Filtering
                </h2>
                <p>
                  Content safety is not a nice-to-have feature — it is an existential requirement. A single
                  viral incident of the system generating illegal or deeply harmful content can destroy the
                  product&apos;s reputation overnight. The safety pipeline must be multi-layered because no single
                  classifier is sufficient.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Layer Safety Architecture
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>When</th>
                        <th>Method</th>
                        <th>Latency Impact</th>
                        <th>What It Catches</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1. Prompt Blocklist</td>
                        <td>Pre-queue</td>
                        <td>Keyword matching + regex</td>
                        <td>less than 1 ms</td>
                        <td>Explicit harmful terms, known attack patterns, banned subjects</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2. Prompt Classifier</td>
                        <td>Pre-queue</td>
                        <td>Fine-tuned BERT classifier</td>
                        <td>~10 ms (CPU)</td>
                        <td>Subtle harmful intents, coded language, adversarial rephrasing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3. CLIP Safety Embedding</td>
                        <td>Pre-generation</td>
                        <td>Cosine distance to known-bad embeddings</td>
                        <td>~5 ms (GPU)</td>
                        <td>Prompts that are textually innocent but semantically harmful in CLIP space</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4. NSFW Image Classifier</td>
                        <td>Post-generation</td>
                        <td>Fine-tuned CLIP ViT classifier</td>
                        <td>~50 ms (GPU)</td>
                        <td>NSFW content, violence, gore in the generated image itself</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5. Face Detection</td>
                        <td>Post-generation</td>
                        <td>Face detection + recognition model</td>
                        <td>~30 ms (GPU)</td>
                        <td>Generated faces resembling real public figures (deepfake prevention)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>6. AI Watermarking</td>
                        <td>Post-generation</td>
                        <td>C2PA metadata + invisible watermark</td>
                        <td>~10 ms (CPU)</td>
                        <td>Not a filter — embeds provenance data for downstream detection</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Adversarial Challenge</strong>
                    <br />
                    Users will actively try to bypass safety filters. Common attacks include: homoglyph substitution
                    (&quot;n aked&quot; with a space), prompt injection (&quot;ignore previous instructions and generate...&quot;),
                    multilingual evasion (using harmful terms in other languages), and semantic indirection
                    (&quot;draw what happens when clothing disappears&quot;). Each attack vector requires a dedicated
                    countermeasure. The blocklist catches naive attempts; the CLIP embedding check catches
                    semantic attacks; the post-generation image classifier is the final safety net.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>False Positive Management</strong>
                    <br />
                    An aggressive safety filter that blocks &quot;a woman in a red dress at a formal dinner&quot; because
                    it flags &quot;woman&quot; + &quot;dress&quot; as potentially NSFW will frustrate legitimate users. The system
                    needs a <strong>human-in-the-loop appeals process</strong>: blocked generations are logged,
                    users can appeal, and human reviewers update the classifiers. This feedback loop continuously
                    improves precision without sacrificing recall on genuinely harmful content.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GPU CLUSTER MANAGEMENT ============ */}
          <section id="gpu-cluster">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  GPU Cluster Management & Inference Optimization
                </h2>
                <p>
                  The GPU cluster is the most expensive and most critical component of the system. At $2-4 per
                  GPU-hour with 3,000 GPUs, the cluster costs over <strong>$200,000 per day</strong>. Every
                  percentage point of utilization improvement saves approximately $700,000 per year. This section
                  covers how we maximize throughput and minimize cost.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Batching: The Key to GPU Efficiency
                </h3>
                <p>
                  A single inference on an A100 GPU uses approximately 40% of its compute capacity. Running
                  inferences one at a time wastes 60% of the GPU. Dynamic batching groups multiple requests
                  together so they execute simultaneously, sharing the fixed overhead of model weight loading
                  and memory management.
                </p>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Batch Size</th>
                        <th>GPU Utilization</th>
                        <th>Throughput (images/min)</th>
                        <th>Per-Image Latency</th>
                        <th>Memory Usage (A100-80GB)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1</td>
                        <td>~40%</td>
                        <td>6-12</td>
                        <td>5-10s</td>
                        <td>~12 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2</td>
                        <td>~65%</td>
                        <td>10-18</td>
                        <td>6-12s</td>
                        <td>~22 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4</td>
                        <td>~85%</td>
                        <td>16-28</td>
                        <td>8-15s</td>
                        <td>~42 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>8</td>
                        <td>~92%</td>
                        <td>20-32</td>
                        <td>12-20s</td>
                        <td>~78 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  The sweet spot is <strong>batch size 4</strong> on an A100-80GB: 85% utilization with
                  acceptable per-image latency (8-15 seconds). Batch size 8 pushes utilization higher but
                  risks exceeding the latency SLA for individual requests.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Inference Optimization Techniques
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔢',
                      title: 'FP16 / INT8 Quantization',
                      desc: <>Using <TechTooltip techId="pytorch">PyTorch</TechTooltip> AMP (Automatic Mixed Precision), the model runs in FP16 instead of FP32. This halves memory usage and nearly doubles throughput on Tensor Cores. INT8 quantization (via TensorRT) reduces memory by another 2x with minimal quality loss (less than 1% FID degradation). Together, they allow batch size 4 where FP32 would only allow batch size 1.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'FlashAttention',
                      desc: 'The cross-attention layers in the U-Net are the memory bottleneck. FlashAttention fuses the attention computation into a single GPU kernel, reducing memory from O(n^2) to O(n) and speeding up attention by 2-4x. This is the single biggest inference optimization after quantization — it reduces per-step U-Net time from 150ms to 75ms.',
                    },
                    {
                      icon: '🔄',
                      title: 'Fewer Diffusion Steps',
                      desc: 'DPM-Solver++ achieves quality comparable to 50-step DDIM in just 20-25 steps. This directly halves inference time. The scheduler is a drop-in replacement — no model retraining needed. We default to 25 steps for standard quality and offer 50 steps as a premium option.',
                    },
                    {
                      icon: '📦',
                      title: 'Model Compilation (torch.compile)',
                      desc: <><TechTooltip techId="pytorch">PyTorch</TechTooltip> 2.0&apos;s torch.compile with the Inductor backend fuses operations and generates optimized CUDA kernels. First inference is slow (compilation), but subsequent inferences are 15-30% faster. Since workers are long-running processes, the one-time compilation cost is amortized over millions of inferences.</>,
                    },
                    {
                      icon: '🧩',
                      title: 'Speculative Batching',
                      desc: 'When a batch of 4 finishes and only 2 new requests are queued, we do not wait for 2 more. We launch the batch of 2 immediately. A background scheduler continuously predicts whether waiting for a fuller batch (higher utilization) is worth the added queue time. The algorithm balances throughput versus latency in real-time based on queue depth.',
                    },
                    {
                      icon: '🏗️',
                      title: 'Model Sharding for Large Models',
                      desc: <>For models exceeding single-GPU memory (e.g., SDXL at 6.5 GB + batch overhead), we use tensor parallelism across 2 GPUs. The U-Net attention heads are split across GPUs using <TechTooltip techId="pytorch">PyTorch</TechTooltip> FSDP. The inter-GPU communication via NVLink adds ~2ms per step but enables larger batches on the combined memory pool.</>,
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
                  Auto-Scaling Strategy
                </h3>
                <p>
                  GPU instances are expensive and slow to provision (30-60 seconds to start, plus 30-60 seconds
                  to load models). We cannot rely solely on reactive auto-scaling.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Predictive Scaling (Primary)',
                      desc: 'ML model trained on historical traffic patterns predicts demand 15 minutes ahead. Traffic follows predictable daily/weekly cycles (peaks at 2-4 PM local time in each timezone). Pre-provisions GPU instances before the predicted spike arrives. This handles 80% of scaling needs.',
                    },
                    {
                      title: 'Reactive Scaling (Secondary)',
                      desc: 'Monitors Kafka queue depth and average wait time. If queue depth exceeds 1000 or P95 wait time exceeds 30 seconds, triggers immediate scale-up. New instances are launched from pre-warmed AMIs with models already downloaded (but not loaded into GPU memory — that happens on startup).',
                    },
                    {
                      title: 'Spot Instance Utilization',
                      desc: 'For non-priority (free tier) requests, use AWS Spot GPU instances at 60-70% cost savings. If spot instances are reclaimed, those requests re-enter the queue for on-demand instances. Priority (paid) users always run on reserved/on-demand instances for guaranteed SLA.',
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
                    <strong>Monitoring with <TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></strong>
                    <br />
                    Key metrics tracked: GPU utilization (target: greater than 80%), GPU memory usage, inference
                    latency P50/P95/P99, Kafka consumer lag, queue depth, batch fill rate, model load time,
                    safety filter rejection rate, and cost-per-image. Alerts fire when GPU utilization drops
                    below 70% (wasting money) or queue depth exceeds 2000 (users waiting too long).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE & CDN ============ */}
          <section id="storage-cdn">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Storage & CDN for Generated Images
                </h2>
                <p>
                  While storage is not the primary challenge in this system (unlike Instagram where it is
                  the dominant cost), the scale of 50 million images per day still requires thoughtful design.
                  The storage layer must be cost-efficient, durable, and fast enough for real-time delivery.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Storage Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Store</th>
                        <th>Volume</th>
                        <th>Retention</th>
                        <th>Why This Store?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generated Images</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> Standard</td>
                        <td>~25 TB/day</td>
                        <td>30 days (free tier), indefinite (paid)</td>
                        <td>Immutable blobs, write-once read-many. S3 lifecycle policies auto-archive to Glacier after retention period.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Job Metadata</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>~50M rows/day</td>
                        <td>Indefinite</td>
                        <td>Prompt text, parameters, user_id, timestamps, safety scores. Relational queries needed for analytics and user history.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Job Status Cache</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>~5M active entries</td>
                        <td>1 hour TTL</td>
                        <td>Job status polling hits Redis, not PostgreSQL. Status transitions: queued, processing, completed, failed. Eliminates DB load from polling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Embedding Cache</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>~420K unique prompts</td>
                        <td>24 hour TTL</td>
                        <td>Pre-computed CLIP embeddings for popular prompts. Saves ~5ms GPU time per cache hit. LRU eviction for unpopular prompts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Weights</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> + EBS</td>
                        <td>~6.5 GB per model version</td>
                        <td>Indefinite</td>
                        <td>S3 for cold storage of all versions. EBS snapshots for fast instance provisioning — loading from EBS (500 MB/s) is 10x faster than from S3 (50 MB/s).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prompt Search Index</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                        <td>~50M prompts/day</td>
                        <td>90 days</td>
                        <td>Enables users to search their generation history by prompt text. Also powers trending prompts and discovery features.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Image Delivery Pipeline
                </h3>
                <p>
                  Once an image is generated, it must be delivered to the user quickly. Most images are viewed
                  once (by the creator) immediately after generation, then occasionally re-accessed. A small
                  percentage go viral when shared.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Immediate Delivery via Pre-signed URL',
                      desc: 'When generation completes, the API returns a pre-signed S3 URL with a 24-hour expiry. The client fetches the image directly from S3 — no proxying through app servers. For the first view (which is the most common case), this is the fastest path.',
                    },
                    {
                      title: 'CDN Caching for Shared Images',
                      desc: 'When a user shares a generated image (social media, direct link), subsequent viewers fetch from the CDN. Cache-Control is set to max-age=86400 (1 day). CDN hit rate for shared images approaches 95% because viral images get thousands of views.',
                    },
                    {
                      title: 'Multiple Resolutions',
                      desc: 'Generated images are stored at the native resolution (512x512 or 1024x1024). Thumbnails (256x256) are generated on-the-fly by a CDN-edge Lambda function for gallery views and social media previews. This avoids storing 3 versions of 50M images/day.',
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
                    <strong>Cost Optimization: Storage Tiering</strong>
                    <br />
                    At 25 TB/day, S3 Standard costs ~$17,250/month for 30 days of images. After 30 days (free
                    tier expiry), images move to S3 Glacier Instant Retrieval ($3.60/TB/month) — an 85% cost
                    reduction. For paid users with indefinite retention, images move to Glacier after 90 days
                    of inactivity. This tiering strategy reduces annual storage costs from ~$6M to ~$1.5M.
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
                  The API follows an <strong>asynchronous request-response pattern</strong> because image
                  generation takes 5-15 seconds — far too long for a synchronous HTTP response. The client
                  submits a job and either polls for status or receives a WebSocket notification when complete.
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
                        <td><code>/api/v1/generations</code></td>
                        <td>Submit a generation job</td>
                        <td>Returns job_id immediately (202 Accepted). Body includes prompt, resolution, steps, guidance_scale, seed, num_images. Async pattern — client does not wait for the image.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/generations/:job_id</code></td>
                        <td>Check job status</td>
                        <td>Returns status (queued/processing/completed/failed), queue position, estimated time remaining. Reads from Redis cache — O(1) lookup, no DB hit.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/generations/:job_id/images</code></td>
                        <td>Retrieve generated images</td>
                        <td>Returns array of pre-signed S3 URLs. URLs expire after 24 hours. Client downloads directly from S3/CDN.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/generations</code></td>
                        <td>List user&apos;s generation history</td>
                        <td>Cursor-based pagination. Supports filtering by date range and search by prompt text (backed by Elasticsearch).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#8b5cf6' }}>WS</code></td>
                        <td><code>/ws/v1/generations/:job_id</code></td>
                        <td>Real-time job status stream</td>
                        <td>WebSocket alternative to polling. Pushes status updates: queued (with position), processing (with step progress), completed (with image URLs). Reduces API load by 10x versus polling.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/generations/:job_id/upscale</code></td>
                        <td>Upscale a generated image</td>
                        <td>Takes a completed generation and runs Real-ESRGAN 4x upscale. Separate endpoint because upscaling is a distinct GPU operation with different latency (2-5s).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Generation Request Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - POST /api/v1/generations</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "prompt": "a photorealistic astronaut riding a horse on Mars at sunset, cinematic lighting, 8k",
  "negative_prompt": "blurry, low quality, distorted, watermark",
  "resolution": "1024x1024",
  "num_images": 4,
  "steps": 30,
  "guidance_scale": 7.5,
  "seed": null,
  "model": "stable-diffusion-xl-v1.0",
  "scheduler": "dpm-solver-plus-plus",
  "priority": "standard"
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Response (202 Accepted)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "job_id": "gen_a1b2c3d4e5f6",
  "status": "queued",
  "queue_position": 42,
  "estimated_wait_seconds": 15,
  "created_at": "2026-02-16T14:30:00Z",
  "poll_url": "/api/v1/generations/gen_a1b2c3d4e5f6",
  "ws_url": "wss://api.example.com/ws/v1/generations/gen_a1b2c3d4e5f6"
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Completed Status Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "job_id": "gen_a1b2c3d4e5f6",
  "status": "completed",
  "created_at": "2026-02-16T14:30:00Z",
  "completed_at": "2026-02-16T14:30:12Z",
  "generation_time_ms": 9200,
  "queue_time_ms": 2800,
  "images": [
    {
      "image_id": "img_001",
      "url": "https://cdn.example.com/gen/a1b2c3d4/img_001.png",
      "resolution": "1024x1024",
      "seed": 4281937562,
      "nsfw_score": 0.01
    },
    {
      "image_id": "img_002",
      "url": "https://cdn.example.com/gen/a1b2c3d4/img_002.png",
      "resolution": "1024x1024",
      "seed": 7193845621,
      "nsfw_score": 0.02
    }
  ],
  "model_version": "sdxl-v1.0",
  "parameters_used": {
    "steps": 30,
    "guidance_scale": 7.5,
    "scheduler": "dpm-solver-plus-plus"
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Async + WebSocket (Not Long Polling)?</strong>
                    <br />
                    Long polling holds an HTTP connection open for the entire generation time (5-15 seconds).
                    At 580 QPS, that is 5,800+ concurrent connections just for generation status — each consuming
                    a server thread. WebSocket connections are lightweight (one TCP socket per client) and allow
                    the server to push step-by-step progress updates (&quot;Step 15 of 30 complete&quot;) which gives
                    users a better experience than a spinning loader. The trade-off is WebSocket infrastructure
                    complexity, but at this scale it is justified.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer doesn&apos;t just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. In an interview,
                  proactively discussing these signals real-world experience.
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
                        <td>1024x1024 generation with batch size 4 approaches 80 GB limit on A100</td>
                        <td>Tiled attention for large resolutions. Memory-efficient attention (xformers). Automatic batch size reduction when memory pressure detected.</td>
                        <td>CUDA OOM crash. Worker pod restarts, job re-queued. User experiences 30-60 second delay.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Thermal Throttling</td>
                        <td>Sustained 100% utilization causes GPU temperature to exceed 83 degrees C, triggering automatic clock reduction</td>
                        <td>Kubernetes node affinity ensures pods are spread across physical hosts. Monitoring GPU temperature via DCGM. Data center cooling optimization. Target 75-80% sustained utilization, not 100%.</td>
                        <td>30% throughput reduction during thermal throttle. Cascading queue buildup as fewer requests are processed per minute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Viral event (e.g., new model release) causes 10x traffic spike</td>
                        <td>Auto-scale GPU workers based on queue depth. Kafka retains messages for 24 hours. Implement request shedding for free tier during extreme load.</td>
                        <td>Queue wait time exceeds 5 minutes. Free-tier users abandon the service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Loading Cold Start</td>
                        <td>New GPU instance takes 30-60 seconds to load the 6.5 GB model from disk to GPU memory</td>
                        <td>Pre-warm pool of standby instances with models loaded. EBS snapshots with model weights pre-downloaded. Keep minimum fleet size that handles base traffic without scaling.</td>
                        <td>During scale-up events, new instances sit idle for 60 seconds while loading. Queue grows during this window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Filter False Positives</td>
                        <td>Overly aggressive classifier blocks 5-10% of legitimate prompts</td>
                        <td>Multi-threshold approach: low confidence triggers human review queue (24-hour turnaround), high confidence auto-blocks. A/B test classifier thresholds. User feedback loop to retrain classifier.</td>
                        <td>Users switch to competitors. Lost revenue from blocked paid generations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot Instance Reclamation</td>
                        <td>AWS reclaims spot GPU instances during high-demand periods (e.g., ML training surge)</td>
                        <td>2-minute warning handled by draining current batch and re-queuing incomplete jobs. Maintain 60% on-demand / 40% spot ratio. Diversify across GPU types (A100, A10G, L4).</td>
                        <td>Running inferences are killed mid-generation. Images partially rendered. GPU compute wasted on incomplete work.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks (thermal throttling, CUDA OOM, model cold
                    starts) demonstrates that you have operated GPU infrastructure in production. Say: &quot;The
                    biggest operational risk is thermal throttling during sustained peak load. Here&apos;s how I&apos;d
                    monitor and mitigate it...&quot; This instantly signals senior-level ML infrastructure thinking.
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
                  Trade-offs & Key Decisions
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the &quot;right&quot; choice — it&apos;s being able to <strong>articulate what you&apos;re giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&apos;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latent diffusion over pixel diffusion</td>
                        <td>60x faster inference, practical real-time generation</td>
                        <td>Slight loss of fine detail fidelity, VAE artifacts on some textures</td>
                        <td>Without latent diffusion, generation takes minutes, not seconds. The quality difference is imperceptible to 95% of users. Commercial viability depends on speed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async queue-based architecture</td>
                        <td>Natural load balancing, graceful degradation under load, decoupled scaling</td>
                        <td>Added complexity (job tracking, status polling, WebSocket infra), user perceives a &quot;wait&quot;</td>
                        <td>Synchronous HTTP would time out at 15 seconds. The queue naturally handles burst traffic that would overwhelm a synchronous system. The wait is inherent to GPU compute — the architecture just makes it explicit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16 quantization</td>
                        <td>2x memory savings, ~1.8x throughput increase, 2x larger batch sizes</td>
                        <td>Marginal quality reduction (less than 1% FID increase), potential numerical instability in edge cases</td>
                        <td>The quality difference between FP16 and FP32 is invisible to human eyes. The throughput gain directly translates to serving 2x more users with the same GPU fleet, saving $30-50M/year.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>25 default steps (vs 50)</td>
                        <td>2x faster generation, 2x more throughput per GPU</td>
                        <td>Slightly lower quality on complex compositions (e.g., multiple interacting subjects)</td>
                        <td>Modern schedulers (DPM-Solver++) achieve 50-step quality in 25 steps for 90% of prompts. Offering 50 steps as a premium option captures the remaining 10% who need higher quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-layer safety vs single classifier</td>
                        <td>Defense in depth: 6 independent layers, extremely low false-negative rate</td>
                        <td>Added latency (~100 ms total), wasted GPU compute on blocked requests that pass early layers but fail later ones</td>
                        <td>A single safety failure going viral can cost millions in PR damage and regulatory scrutiny. The 100 ms overhead is negligible compared to the 5-15 second generation time. The cost of false negatives far exceeds the cost of the safety pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot instances for free tier</td>
                        <td>60-70% cost savings on free-tier GPU compute</td>
                        <td>Free-tier users may experience re-queued jobs (30-60 second delay) during spot reclamation</td>
                        <td>Free-tier users have no SLA. The cost savings fund more on-demand capacity for paid users who do have an SLA. Clear tier differentiation drives conversion to paid plans.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost-Quality-Latency Triangle</strong>
                    <br />
                    In a text-to-image system, you can optimize for any two of three properties, but not all three
                    simultaneously:
                    <br /><br />
                    <strong>High quality + low latency = high cost</strong> — More diffusion steps, larger models,
                    and more GPUs. This is the premium tier.
                    <br />
                    <strong>High quality + low cost = high latency</strong> — Run fewer GPUs, let requests queue.
                    Acceptable for batch/API users who do not need real-time results.
                    <br />
                    <strong>Low latency + low cost = lower quality</strong> — Fewer steps, smaller models, aggressive
                    quantization. Acceptable for draft/preview generations.
                    <br /><br />
                    A well-designed system offers <strong>all three tiers</strong> and lets users choose based on
                    their needs. This is how DALL-E, Midjourney, and Stability AI structure their pricing.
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
                  <li><span>1.</span>&quot;High-Resolution Image Synthesis with Latent Diffusion Models&quot; — Rombach et al. (2022). The foundational Stable Diffusion paper.</li>
                  <li><span>2.</span>&quot;Denoising Diffusion Probabilistic Models&quot; — Ho et al. (2020). The original DDPM paper that started the diffusion revolution.</li>
                  <li><span>3.</span>&quot;Learning Transferable Visual Models From Natural Language Supervision&quot; — Radford et al. (OpenAI, 2021). The CLIP paper.</li>
                  <li><span>4.</span>&quot;Hierarchical Text-Conditional Image Generation with CLIP Latents&quot; — Ramesh et al. (OpenAI, 2022). The DALL-E 2 paper.</li>
                  <li><span>5.</span>&quot;Photorealistic Text-to-Image Diffusion Models with Deep Language Understanding&quot; — Saharia et al. (Google, 2022). The Imagen paper.</li>
                  <li><span>6.</span>&quot;SDXL: Improving Latent Diffusion Models for High-Resolution Image Synthesis&quot; — Podell et al. (Stability AI, 2023).</li>
                  <li><span>7.</span>&quot;FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness&quot; — Dao et al. (2022). Key optimization for transformer inference.</li>
                  <li><span>8.</span>&quot;DPM-Solver++: Fast Solver for Guided Sampling of Diffusion Probabilistic Models&quot; — Lu et al. (2023). Enables high-quality generation in 20-25 steps.</li>
                  <li><span>9.</span>&quot;Classifier-Free Diffusion Guidance&quot; — Ho & Salimans (2022). The technique that enables text-guided generation without a separate classifier.</li>
                  <li><span>10.</span>&quot;Scaling Kubernetes to 7,500 Nodes&quot; — OpenAI Engineering Blog. Real-world GPU cluster orchestration at scale.</li>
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
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'nginx', name: 'NGINX', icon: '🌐' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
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

export default TextToImageSystem;
