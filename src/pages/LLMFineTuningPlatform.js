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
  { id: 'fine-tuning-methods', label: 'Fine-Tuning Methods' },
  { id: 'dataset-management', label: 'Dataset Management' },
  { id: 'distributed-training', label: 'Distributed Training' },
  { id: 'hyperparameter-search', label: 'Hyperparameter Search & Monitoring' },
  { id: 'evaluation', label: 'Evaluation & Model Selection' },
  { id: 'deployment', label: 'Deployment & Serving' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function LLMFineTuningPlatform() {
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
            <h1 className="problem-detail__title">Design an LLM Fine-Tuning Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Google, Hugging Face, Anyscale, Together AI</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--distributed">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a platform that enables users to fine-tune large language models on custom datasets with multiple adaptation methods</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1000+ concurrent training jobs, models from 7B to 405B parameters, petabytes of training data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU cluster orchestration, distributed training across nodes, efficient adapter management, cost optimization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, DeepSpeed, Kubernetes, S3, Kafka, PostgreSQL, MLflow, Prometheus</span>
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
                  An LLM fine-tuning platform allows organizations to customize pre-trained large language models
                  for specific tasks, domains, or behaviors. Rather than training models from scratch (which costs
                  millions of dollars and months of compute), fine-tuning adapts an existing foundation model
                  using a much smaller, task-specific dataset. Platforms like OpenAI's Fine-Tuning API,{' '}
                  <TechTooltip techId="huggingface">Hugging Face</TechTooltip> AutoTrain, Anyscale Endpoints,
                  and Together AI provide managed infrastructure for this process.
                </p>
                <p>
                  The market for LLM customization has exploded. Enterprises need models that understand their
                  proprietary terminology, follow their brand voice, handle domain-specific reasoning (legal, medical,
                  financial), or conform to specific output formats. A fine-tuned 7B parameter model often
                  outperforms a general-purpose 70B model on narrow tasks while costing <strong>10x less to
                  serve</strong>.
                </p>
                <p>
                  Designing this system is an increasingly common interview question at AI-native companies. It
                  tests your understanding of GPU infrastructure, distributed systems, ML training pipelines,
                  and cost-performance trade-offs that are unique to the AI/ML domain.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying what kinds of models your platform supports (decoder-only LLMs vs.
                    encoder-decoder, model sizes), what fine-tuning methods are expected (full fine-tuning vs.
                    parameter-efficient methods like LoRA), and whether multi-tenant GPU sharing is in scope.
                    These scoping decisions dramatically change the architecture.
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
                  System design for ML platforms differs fundamentally from web application design. The
                  bottleneck is not CPU or network I/O — it is <strong>GPU memory, GPU compute, and the
                  physics of data movement between host RAM and GPU VRAM</strong>. Every architectural decision
                  must be traced back to these hardware constraints.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Workflows
                </h3>
                <p>
                  An LLM fine-tuning platform has four distinct workflows, each with different resource
                  profiles and scaling characteristics:
                </p>
                <ul className="inline-list">
                  <li><strong>Data ingestion path:</strong> User uploads a dataset, the system validates format, tokenizes text, decontaminates against benchmarks, and stores processed data.</li>
                  <li><strong>Training path:</strong> The platform allocates GPUs, loads the base model, applies the chosen fine-tuning method, runs gradient updates for N epochs, and saves checkpoints.</li>
                  <li><strong>Evaluation path:</strong> After training, the system runs the fine-tuned model against validation sets and downstream benchmarks to measure quality.</li>
                  <li><strong>Serving path:</strong> The fine-tuned model or adapter is deployed for inference, either merged into the base model or served as a hot-swappable adapter.</li>
                </ul>
                <p>
                  The critical observation is the <strong>resource asymmetry</strong>: data ingestion is CPU-bound
                  and cheap, training is GPU-bound and expensive (dollars per minute), evaluation requires
                  GPU but is short-lived, and serving requires GPU but at much lower utilization than training.
                  This asymmetry means we cannot treat all workflows identically.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you articulate the resource asymmetry (CPU-bound ingestion vs. GPU-bound training),
                    the interviewer knows you understand the fundamental economics of ML systems. This is what
                    separates ML system designers from generic backend engineers.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank by complexity to allocate design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must schedule 1000+ jobs across heterogeneous GPU types (A100, H100, H200), handle multi-node training, preemption, fault recovery, and maximize utilization of $2-5/hr GPUs that sit idle during scheduling gaps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Training</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A 70B model does not fit on a single GPU (140GB at fp16 vs. 80GB A100 VRAM). Must shard model, optimizer states, and gradients across multiple GPUs/nodes with minimal communication overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Hard</td>
                        <td>A single checkpoint of a 70B model is 140GB. Training produces checkpoints every N steps. Must handle async saving without blocking training, and manage 10s of TB of checkpoint data per day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dataset Validation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must validate formats (JSONL, Alpaca, ShareGPT), check for data leakage against eval benchmarks, handle multi-turn conversations, and tokenize efficiently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-LoRA Serving</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Serving 100s of LoRA adapters on a single base model without loading/unloading full models. Requires adapter routing and efficient memory management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User API and Job Management</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard REST API with job queuing. Well-understood patterns from any task processing system.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU orchestration and distributed training are the hardest
                  problems. This is where 70% of your design effort should go. An interviewer will probe
                  your understanding of GPU memory, parallelism strategies, and fault tolerance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from GPU Hardware
                </h3>
                <p>
                  Unlike web systems where the constraint is network I/O, ML systems are constrained by
                  GPU memory and compute. The hardware dictates the architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>80GB per A100 GPU</strong> — A 7B model in fp16 needs ~14GB just for parameters.
                    Add optimizer states (Adam: 2x model size = 28GB) and gradients (14GB), and a single 7B
                    full fine-tune needs ~56GB minimum. A 70B model needs ~560GB — 7 A100s minimum.
                  </li>
                  <li>
                    <strong>Inter-GPU bandwidth matters</strong> — NVLink provides 600 GB/s between GPUs on
                    the same node. Cross-node InfiniBand provides 400 Gb/s (50 GB/s). The 12x bandwidth gap
                    means we must minimize cross-node communication. This forces specific parallelism strategies.
                  </li>
                  <li>
                    <strong>GPU cost: $2-5/GPU-hour</strong> — A training run on 8 A100s for 4 hours costs
                    $64-160. At 1000 concurrent jobs, the platform burns $2K-5K/hour in GPU costs alone.
                    Utilization optimization is not a nice-to-have — it is the business model.
                  </li>
                  <li>
                    <strong>Checkpoints are massive</strong> — Saving a 70B checkpoint takes 140GB of storage
                    and 30+ seconds of I/O. During this time, GPUs are idle. Async checkpointing is mandatory
                    to avoid wasting GPU-hours.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The GPU Memory Rule</strong>
                    Every architecture decision in an ML platform traces back to one question: "Does this fit
                    in GPU memory?" If not, you must shard, quantize, offload, or use parameter-efficient methods.
                    This single constraint explains why LoRA exists, why DeepSpeed was created, and why
                    checkpoint management is a first-class concern.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate with GPU Math
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Identify the major services: API Gateway, Job Scheduler, Dataset Service, Training Orchestrator, Evaluation Service, Model Registry, Serving Infrastructure. Draw the data flow between them.',
                    },
                    {
                      title: 'Deep-Dive: Fine-Tuning Methods',
                      desc: 'Explain full fine-tuning, LoRA, QLoRA, prefix tuning, and adapters. For each, compute GPU memory requirements and training time. This is where you demonstrate ML depth.',
                    },
                    {
                      title: 'Deep-Dive: Distributed Training',
                      desc: 'Explain FSDP, DeepSpeed ZeRO stages, tensor parallelism, and pipeline parallelism. Show how a 70B model is sharded across 8 GPUs. This proves you understand the hardware.',
                    },
                    {
                      title: 'Validate with GPU Math',
                      desc: 'Go back to numbers. Does your design actually fit the model in memory? Can checkpoint I/O keep up with training throughput? Numbers expose wishful thinking in ML system design.',
                    },
                    {
                      title: 'Deployment and Serving',
                      desc: 'Design multi-LoRA serving, adapter merging, and A/B testing. Show how 100 customers can share a single base model with different adapters.',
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
                    Many candidates treat an ML platform design like a generic web service. They draw boxes
                    labeled "Training Service" without explaining what happens inside. The interviewer wants to
                    hear about GPU memory layouts, parallelism strategies, and why LoRA rank 16 uses 33M
                    parameters while rank 64 uses 131M. The ML depth IS the design.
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
                  In an interview, these scoping decisions shape every component you will build.
                  <strong> Requirements gathering is especially critical for ML systems because GPU costs
                  make over-engineering extremely expensive.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can upload datasets in standard formats (JSONL, CSV, Alpaca, ShareGPT)</li>
                      <li>Users can select a base model (7B, 13B, 70B, 405B parameter sizes)</li>
                      <li>Users can choose fine-tuning method (full, LoRA, QLoRA, prefix tuning)</li>
                      <li>Users can configure hyperparameters (learning rate, epochs, batch size, LoRA rank)</li>
                      <li>Platform validates datasets and reports issues before training starts</li>
                      <li>Training progress is visible in real-time (loss curves, GPU utilization, ETA)</li>
                      <li>System saves checkpoints and supports resuming interrupted training</li>
                      <li>Automated evaluation against standard and custom benchmarks</li>
                      <li>Model registry stores versioned fine-tuned models and adapters</li>
                      <li>One-click deployment of fine-tuned models to inference endpoints</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>GPU utilization above 85% across the cluster</li>
                      <li>Training job start time under 5 minutes from submission</li>
                      <li>Fault tolerance: auto-resume on GPU failure without data loss</li>
                      <li>Multi-tenancy: jobs from different users are isolated (data, compute, network)</li>
                      <li>Support 1000+ concurrent training jobs across the cluster</li>
                      <li>Checkpoint saving must not block training for more than 5% of wall time</li>
                      <li>Cost transparency: per-job GPU-hour tracking and billing</li>
                      <li>Horizontal scaling of the control plane (API, scheduler) independently of GPU nodes</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"GPU utilization above 85%"</strong> — This is the most important non-functional
                    requirement. GPUs cost $2-5/hour each. A 1000-GPU cluster at 60% utilization wastes
                    $800-2000/hour in idle compute. This requirement forces us to build sophisticated job
                    scheduling, gang scheduling (all GPUs for a multi-GPU job must be available simultaneously),
                    and job packing (fitting small jobs into gaps left by large ones).
                    <br /><br />
                    <strong>"Auto-resume on GPU failure"</strong> — GPU hardware failures happen at scale.
                    With 1000 GPUs running 24/7, expect 1-3 failures per day. A 4-hour training job that fails
                    at hour 3 without checkpointing wastes $48-120 in GPU cost. This requirement makes
                    checkpoint management a first-class architectural concern.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on supervised fine-tuning (SFT) and parameter-efficient methods.
                    We will not cover reinforcement learning from human feedback (RLHF) or direct preference
                    optimization (DPO) in detail, but will note how they extend the architecture. Pre-training
                    from scratch is also out of scope.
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
                  Capacity estimation for ML platforms is fundamentally different from web systems. Instead
                  of QPS and bandwidth, we estimate <strong>GPU memory, GPU-hours, storage for checkpoints,
                  and inter-node bandwidth</strong>. These numbers directly determine cluster size and cost.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1000+</div>
                    <div className="estimation-card__label">Concurrent Jobs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">4000+</div>
                    <div className="estimation-card__label">GPUs in Cluster</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~50 TB</div>
                    <div className="estimation-card__label">Daily Checkpoints</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$10-20K</div>
                    <div className="estimation-card__label">Hourly GPU Cost</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per 7B Full FT</td>
                        <td>Params(14GB) + Optimizer(28GB) + Gradients(14GB) + Activations(~8GB)</td>
                        <td><code>~64 GB</code></td>
                        <td>Fits on a single 80GB A100. No distributed training needed for 7B full fine-tune.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per 70B Full FT</td>
                        <td>Params(140GB) + Optimizer(280GB) + Gradients(140GB) + Act(~80GB)</td>
                        <td><code>~640 GB</code></td>
                        <td>Requires 8x A100 80GB minimum. Must use FSDP or DeepSpeed ZeRO-3 to shard across GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per 7B LoRA (r=16)</td>
                        <td>Base model(14GB) + LoRA params(~33MB) + Optimizer(~66MB) + Grad(~33MB)</td>
                        <td><code>~15 GB</code></td>
                        <td>Fits on a single 24GB consumer GPU or easily on A100. LoRA reduces memory by 4x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per 70B QLoRA</td>
                        <td>Base model 4-bit(~35GB) + LoRA params(~160MB) + Optimizer(~320MB)</td>
                        <td><code>~40 GB</code></td>
                        <td>Fits on a single 80GB A100. QLoRA enables 70B fine-tuning on one GPU — a 16x reduction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Checkpoint Storage</td>
                        <td>500 jobs x 5 checkpoints x avg 20GB each</td>
                        <td><code>~50 TB/day</code></td>
                        <td>Must use object storage (S3). Local NVMe cannot hold this. Need lifecycle policies to expire old checkpoints.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Throughput (7B, 8x A100)</td>
                        <td>~3000 tokens/sec/GPU x 8 GPUs</td>
                        <td><code>~24K tok/sec</code></td>
                        <td>1M token dataset takes ~42 seconds per epoch. 3 epochs = ~2 minutes. Fast enough for interactive use.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster GPU Cost</td>
                        <td>4000 A100s x $2.50/GPU-hour</td>
                        <td><code>$10K/hour</code></td>
                        <td>Every 1% improvement in utilization saves $100/hour or $876K/year. Scheduling efficiency is critical.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: LoRA Changes Everything</strong>
                    Full fine-tuning a 70B model requires 8 A100s ($20/hr) and produces a 140GB checkpoint.
                    QLoRA fine-tuning the same 70B model requires 1 A100 ($2.50/hr) and produces a ~160MB
                    adapter. That is an <strong>8x cost reduction and 875x storage reduction</strong>. This
                    economic reality is why parameter-efficient methods are the default offering on every
                    major fine-tuning platform.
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
                  Every component in the architecture exists because a specific constraint demands it. Here we
                  trace the logical chain from problem to solution for each major piece.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Job Scheduler (not direct GPU allocation)?',
                      desc: 'Constraint: 1000+ concurrent jobs competing for 4000 GPUs, with varying GPU requirements (1 GPU for LoRA, 8-64 GPUs for full fine-tune). Without a scheduler, users would need to manually specify GPU IDs, leading to fragmentation (8 free GPUs scattered across 8 nodes, but a job needing 8 co-located GPUs cannot run). The scheduler implements bin-packing, gang scheduling (allocate all 8 GPUs atomically or none), and priority-based preemption. It maximizes utilization from ~60% (manual) to ~85% (scheduled).',
                    },
                    {
                      title: 'Why Kubernetes for orchestration?',
                      desc: 'Constraint: Training jobs need isolated environments (different PyTorch versions, CUDA versions, custom libraries), must survive node failures, and need network policies for multi-tenant isolation. Kubernetes provides container orchestration with GPU device plugins (nvidia-device-plugin), pod scheduling with topology awareness (place multi-GPU pods on nodes with NVLink), and automatic pod rescheduling on node failure. No other orchestration system has this level of GPU-aware scheduling maturity.',
                    },
                    {
                      title: 'Why S3 for checkpoints (not local NVMe)?',
                      desc: 'Constraint: 50TB/day of checkpoints, must survive node failures, must be accessible from any node for job resumption. Local NVMe is 10x faster (3 GB/s vs. 300 MB/s to S3), but if a node dies, the checkpoint is lost. S3 provides durability (11 nines), unlimited capacity, and cross-node accessibility. The performance gap is bridged by async checkpoint saving — the training loop continues while checkpoints upload to S3 in the background.',
                    },
                    {
                      title: 'Why Kafka for event streaming?',
                      desc: 'Constraint: Training jobs emit metrics every N steps (loss, learning rate, GPU utilization). 1000 jobs x 1 event/second = 1000 events/sec. These events drive real-time dashboards, alerting (divergent loss detection), auto-scaling decisions, and billing. Kafka decouples producers (training jobs) from consumers (monitoring, billing, alerting) and provides durable, ordered event streams. If the monitoring dashboard is down, events are retained in Kafka until it recovers.',
                    },
                    {
                      title: 'Why PostgreSQL for metadata (not a NoSQL store)?',
                      desc: 'Constraint: Job metadata requires complex queries — "show me all LoRA jobs on Llama-70B that achieved loss < 0.5, sorted by cost." This is a relational query. We also need ACID transactions for job state transitions (PENDING → RUNNING → COMPLETED) to prevent double-scheduling. The metadata volume is small (millions of rows, not billions), so PostgreSQL handles it easily. Cassandra would make these queries impossible without secondary indexes.',
                    },
                    {
                      title: 'Why a Model Registry (not just S3)?',
                      desc: 'Constraint: Users need to track model lineage (which base model, which dataset, which hyperparameters produced this adapter), compare model versions, promote models from staging to production, and roll back to previous versions. A raw S3 bucket provides blob storage but no metadata, versioning semantics, or lineage tracking. MLflow or a custom registry adds this layer on top of S3, providing a searchable catalog of all fine-tuned models.',
                    },
                    {
                      title: 'Why a separate Evaluation Service?',
                      desc: 'Constraint: Evaluation requires GPU (to run inference) but at much lower utilization than training (single forward passes, no gradient computation). If evaluation runs on the same GPUs as training, it blocks training from using those GPUs during evaluation. A separate evaluation pool uses smaller/cheaper GPUs (or spot instances) and runs evaluations in parallel with ongoing training jobs.',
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
                    We did not start with "let's use Kubernetes and Kafka." We started with constraints
                    (GPU memory limits, checkpoint durability, multi-tenant isolation) and derived the
                    technology choices. In an interview, the justification IS the answer. Naming technologies
                    without explaining why earns zero points.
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
                  <strong>layered architecture</strong> with clear separation between the control plane (API,
                  scheduling, metadata) and the data plane (GPU training, model storage, serving).
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>
                    <rect width="1000" height="720" fill="url(#grid)" />

                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">LLM Fine-Tuning Platform Architecture</text>

                    {/* Row 1: Dataset Upload */}
                    <rect x="30" y="50" width="130" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="95" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Dataset Upload</text>
                    <text x="95" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">(JSONL / CSV)</text>

                    {/* Arrow */}
                    <line x1="160" y1="75" x2="190" y2="75" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Validation */}
                    <rect x="195" y="50" width="120" height="50" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="255" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Validation</text>
                    <text x="255" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Format + Decontam</text>

                    {/* Arrow */}
                    <line x1="315" y1="75" x2="345" y2="75" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Tokenizer */}
                    <rect x="350" y="50" width="120" height="50" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="410" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Tokenizer</text>
                    <text x="410" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Model-specific</text>

                    {/* Arrow down to Training */}
                    <line x1="410" y1="100" x2="410" y2="140" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 2: Training Cluster */}
                    <rect x="200" y="145" width="420" height="100" rx="12" fill="url(#purpleGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="410" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Training Cluster</text>

                    {/* GPU boxes inside training cluster */}
                    <rect x="220" y="180" width="80" height="50" rx="6" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="260" y="200" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">GPU Node 1</text>
                    <text x="260" y="216" textAnchor="middle" fill="#94a3b8" fontSize="8">8x A100 80GB</text>

                    <rect x="320" y="180" width="80" height="50" rx="6" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="360" y="200" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">GPU Node 2</text>
                    <text x="360" y="216" textAnchor="middle" fill="#94a3b8" fontSize="8">8x A100 80GB</text>

                    <rect x="420" y="180" width="80" height="50" rx="6" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="460" y="200" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">GPU Node N</text>
                    <text x="460" y="216" textAnchor="middle" fill="#94a3b8" fontSize="8">8x H100 80GB</text>

                    <text x="540" y="205" textAnchor="middle" fill="#94a3b8" fontSize="22">...</text>

                    {/* DeepSpeed / FSDP label */}
                    <rect x="560" y="185" width="45" height="40" rx="4" fill="rgba(99,102,241,0.2)" stroke="#6366f1" strokeWidth="1" />
                    <text x="583" y="202" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontWeight="600">FSDP /</text>
                    <text x="583" y="216" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontWeight="600">DeepSpeed</text>

                    {/* Arrow down to Checkpoint Manager */}
                    <line x1="410" y1="245" x2="410" y2="280" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 3: Checkpoint Manager */}
                    <rect x="310" y="285" width="200" height="50" rx="8" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="410" y="307" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Checkpoint Manager</text>
                    <text x="410" y="323" textAnchor="middle" fill="#94a3b8" fontSize="9">Async save to S3</text>

                    {/* Arrow down to Evaluation */}
                    <line x1="410" y1="335" x2="410" y2="370" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 4: Evaluation */}
                    <rect x="310" y="375" width="200" height="50" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="410" y="397" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Evaluation Service</text>
                    <text x="410" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Benchmarks + Metrics</text>

                    {/* Arrow down to Model Registry */}
                    <line x1="410" y1="425" x2="410" y2="460" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 5: Model Registry */}
                    <rect x="310" y="465" width="200" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="410" y="487" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Model Registry</text>
                    <text x="410" y="503" textAnchor="middle" fill="#94a3b8" fontSize="9">MLflow + S3</text>

                    {/* Arrow down to Serving */}
                    <line x1="410" y1="515" x2="410" y2="550" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 6: Serving */}
                    <rect x="280" y="555" width="260" height="50" rx="8" fill="url(#purpleGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="410" y="577" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Inference Serving (vLLM)</text>
                    <text x="410" y="593" textAnchor="middle" fill="#94a3b8" fontSize="9">Multi-LoRA / Merged Models</text>

                    {/* Side components - LoRA Adapter Store */}
                    <rect x="700" y="145" width="160" height="50" rx="8" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="780" y="167" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">LoRA Adapter Store</text>
                    <text x="780" y="183" textAnchor="middle" fill="#94a3b8" fontSize="9">S3 (10-200MB each)</text>

                    {/* Arrow from Training to LoRA Store */}
                    <line x1="620" y1="195" x2="695" y2="175" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead)" strokeDasharray="5,3" />

                    {/* Arrow from LoRA Store to Serving */}
                    <line x1="780" y1="195" x2="780" y2="570" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="5,3" />
                    <line x1="780" y1="570" x2="545" y2="570" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead)" strokeDasharray="5,3" />

                    {/* Side components - Experiment Tracker */}
                    <rect x="700" y="285" width="160" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="780" y="307" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Experiment Tracker</text>
                    <text x="780" y="323" textAnchor="middle" fill="#94a3b8" fontSize="9">MLflow + Prometheus</text>

                    {/* Arrow from Training to Experiment Tracker */}
                    <line x1="620" y1="220" x2="720" y2="290" stroke="#3b82f6" strokeWidth="1.2" markerEnd="url(#arrowhead)" strokeDasharray="5,3" />

                    {/* Side components - Kafka Event Bus */}
                    <rect x="700" y="375" width="160" height="50" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="780" y="397" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Kafka Event Bus</text>
                    <text x="780" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Metrics + Events</text>

                    {/* Arrow from Experiment Tracker to Kafka */}
                    <line x1="780" y1="335" x2="780" y2="370" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Left side - Job Scheduler */}
                    <rect x="30" y="145" width="140" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="100" y="167" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Job Scheduler</text>
                    <text x="100" y="183" textAnchor="middle" fill="#94a3b8" fontSize="9">K8s + Gang Sched</text>

                    {/* Arrow from Scheduler to Training */}
                    <line x1="170" y1="170" x2="195" y2="180" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Left side - API Gateway */}
                    <rect x="30" y="285" width="140" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="100" y="307" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="100" y="323" textAnchor="middle" fill="#94a3b8" fontSize="9">REST + gRPC</text>

                    {/* Arrow from API Gateway to Scheduler */}
                    <line x1="100" y1="285" x2="100" y2="200" stroke="#60a5fa" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Left side - PostgreSQL */}
                    <rect x="30" y="375" width="140" height="50" rx="8" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="100" y="397" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="100" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Jobs + Users + Metadata</text>

                    {/* Arrow from API to PostgreSQL */}
                    <line x1="100" y1="335" x2="100" y2="370" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Left side - Redis */}
                    <rect x="30" y="465" width="140" height="50" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="100" y="487" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Redis Cache</text>
                    <text x="100" y="503" textAnchor="middle" fill="#94a3b8" fontSize="9">Job Status + Queues</text>

                    {/* Arrow from PostgreSQL to Redis */}
                    <line x1="100" y1="425" x2="100" y2="460" stroke="#10b981" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Bottom labels */}
                    <rect x="100" y="640" width="250" height="40" rx="6" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="225" y="665" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Control Plane (API, Scheduler, Metadata)</text>

                    <rect x="400" y="640" width="250" height="40" rx="6" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="525" y="665" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Data Plane (GPUs, Training, Serving)</text>

                    <rect x="700" y="640" width="170" height="40" rx="6" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="785" y="665" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Storage + Observability</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Control Plane (API Gateway, Job Scheduler, PostgreSQL, Redis)',
                      desc: 'The control plane is CPU-only and stateless (except the database). It handles user requests, validates inputs, schedules jobs to GPU nodes, and tracks job state. It scales independently of the GPU cluster — adding more users does not require more GPUs if jobs are queued. PostgreSQL stores job metadata; Redis caches job status for sub-millisecond polling by the frontend. The control plane runs on standard compute instances (c5.xlarge or equivalent), not GPU instances.',
                    },
                    {
                      title: 'Data Plane (Training Cluster, Evaluation Service, Serving)',
                      desc: 'The data plane is GPU-heavy. Training nodes have 8x A100/H100 GPUs each with NVLink interconnect. Evaluation runs on a separate, smaller GPU pool (can use older/cheaper GPUs since it only does inference). Serving uses GPU instances optimized for inference throughput (fewer, more memory-efficient). The separation ensures training jobs do not compete with serving latency requirements.',
                    },
                    {
                      title: 'Storage Layer (S3, LoRA Adapter Store, Model Registry)',
                      desc: 'All persistent artifacts — datasets, checkpoints, adapters, full models — live in S3. The LoRA Adapter Store is a logical partition within S3 with a metadata index in PostgreSQL. MLflow provides the model registry abstraction: versioning, stage promotion (dev → staging → prod), and lineage tracking. S3 is chosen because no local filesystem can handle 50TB/day of checkpoints with durability guarantees.',
                    },
                    {
                      title: 'Observability Layer (Kafka, Prometheus, Grafana, MLflow)',
                      desc: 'Training jobs emit metrics (loss, gradient norm, learning rate, GPU utilization, memory usage) to Kafka. Prometheus scrapes GPU metrics from DCGM exporters on each node. Grafana dashboards visualize training progress and cluster health. MLflow tracks experiment hyperparameters and results. This layer is critical because a diverging training run on 8 A100s wastes $20/hour — early detection saves money.',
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

          {/* ============ FINE-TUNING METHODS ============ */}
          <section id="fine-tuning-methods">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Fine-Tuning Methods Deep Dive
                </h2>
                <p>
                  The platform must support multiple fine-tuning methods because no single method is optimal
                  for all use cases. The choice depends on budget, dataset size, model size, and quality
                  requirements. Understanding the trade-offs is core to this system design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Method Comparison
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Trainable Params</th>
                        <th>GPU Memory (7B)</th>
                        <th>GPU Memory (70B)</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Fine-Tuning</td>
                        <td>100% (~7B / ~70B)</td>
                        <td><code>~64 GB</code></td>
                        <td><code>~640 GB (8+ GPUs)</code></td>
                        <td>Maximum quality when budget allows. Large datasets (100K+ examples).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA (r=16)</td>
                        <td>~0.5% (~33M / ~160M)</td>
                        <td><code>~15 GB</code></td>
                        <td><code>~145 GB (2 GPUs)</code></td>
                        <td>Best cost-quality trade-off. Most common method. Works well with 1K-50K examples.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>QLoRA</td>
                        <td>~0.5% (quantized base)</td>
                        <td><code>~6 GB</code></td>
                        <td><code>~40 GB (1 GPU)</code></td>
                        <td>Budget-constrained. 70B on a single GPU. Slight quality loss from quantization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prefix Tuning</td>
                        <td>~0.1% (~7M / ~70M)</td>
                        <td><code>~14.5 GB</code></td>
                        <td><code>~141 GB (2 GPUs)</code></td>
                        <td>Very small adapter size. Good for multi-task serving with many adapters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adapter Layers</td>
                        <td>~1-3% (~70M-210M)</td>
                        <td><code>~16 GB</code></td>
                        <td><code>~150 GB (2 GPUs)</code></td>
                        <td>Higher capacity than LoRA. Good when task requires significant behavior change.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LoRA: The Dominant Method (and Why)
                </h3>
                <p>
                  Low-Rank Adaptation (LoRA) works by freezing the pre-trained model weights and injecting
                  trainable rank-decomposition matrices into each transformer layer. Instead of updating a
                  weight matrix W (dimension d x d), LoRA learns two small matrices A (d x r) and B (r x d),
                  where r (the rank) is much smaller than d. The effective update is W + BA.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>LoRA Rank (r)</th>
                        <th>Trainable Params (7B model)</th>
                        <th>Adapter Size on Disk</th>
                        <th>Quality vs. Full FT</th>
                        <th>Training Time (10K examples)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>r = 8</td>
                        <td>~17M</td>
                        <td>~34 MB</td>
                        <td>~90-93% of full FT quality</td>
                        <td>~8 minutes (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>r = 16</td>
                        <td>~33M</td>
                        <td>~67 MB</td>
                        <td>~93-96% of full FT quality</td>
                        <td>~10 minutes (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>r = 32</td>
                        <td>~67M</td>
                        <td>~134 MB</td>
                        <td>~95-98% of full FT quality</td>
                        <td>~14 minutes (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>r = 64</td>
                        <td>~131M</td>
                        <td>~262 MB</td>
                        <td>~97-99% of full FT quality</td>
                        <td>~20 minutes (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>r = 128</td>
                        <td>~262M</td>
                        <td>~524 MB</td>
                        <td>~99%+ of full FT quality</td>
                        <td>~30 minutes (1x A100)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Platform default: r = 16.</strong> This rank provides the best trade-off between quality
                  and efficiency. At r = 16, the adapter is 67MB — small enough to load/unload in milliseconds
                  for multi-LoRA serving, yet expressive enough to capture most task-specific adaptations. The
                  platform allows users to increase rank when tasks require more complex behavioral changes
                  (e.g., learning a new language or domain-specific reasoning).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  QLoRA: Democratizing Large Model Fine-Tuning
                </h3>
                <p>
                  QLoRA combines 4-bit quantization of the base model with LoRA adapters trained in full precision.
                  The base model weights are stored in NF4 (4-bit NormalFloat) format, reducing memory by 4x.
                  Only the LoRA matrices are updated during backpropagation, using double quantization and paged
                  optimizers to further reduce memory.
                </p>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>QLoRA Economics</strong>
                    <br />
                    Fine-tuning Llama-70B with full fine-tuning: 8x A100 for 4 hours = $80.{' '}
                    Fine-tuning Llama-70B with QLoRA: 1x A100 for 2 hours = $5.{' '}
                    That is a <strong>16x cost reduction</strong> with only 2-5% quality degradation on most tasks.
                    This is why QLoRA is the default recommendation for budget-conscious users on the platform.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Full Fine-Tuning: When It Is Worth the Cost
                </h3>
                <p>
                  Full fine-tuning updates every parameter in the model. It produces the highest quality results
                  but at significant cost. The platform supports it for enterprise customers with specific needs:
                </p>
                <ul className="inline-list">
                  <li><strong>Large datasets (100K+ examples):</strong> LoRA's limited parameter budget may underfit when there is abundant training data. Full fine-tuning can absorb more information.</li>
                  <li><strong>Significant domain shift:</strong> Adapting a general model to medical or legal language may require updating the full embedding layer and attention heads, not just low-rank perturbations.</li>
                  <li><strong>Distillation:</strong> Distilling a large teacher model into a smaller student model requires full parameter updates to reshape the student's entire representation space.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Training Cost Comparison (10K examples on Llama-7B)</strong>
                    <br />
                    Full fine-tuning: 1x A100 for ~45 minutes = ~$1.90{' '}|{' '}
                    LoRA (r=16): 1x A100 for ~10 minutes = ~$0.42{' '}|{' '}
                    QLoRA (r=16): 1x A100 for ~12 minutes = ~$0.50{' '}|{' '}
                    Prefix tuning: 1x A100 for ~8 minutes = ~$0.33
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATASET MANAGEMENT ============ */}
          <section id="dataset-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Dataset Management Pipeline
                </h2>
                <p>
                  Dataset quality is the single most important factor in fine-tuning success. A well-designed
                  dataset pipeline prevents users from wasting GPU-hours on malformed data, ensures training
                  stability, and protects evaluation integrity through decontamination.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Validation Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Format Validation',
                      desc: 'Verify the dataset matches the expected schema. For JSONL chat format: each line must have a "messages" array with objects containing "role" (system/user/assistant) and "content" (non-empty string). For instruction format: "instruction" and "output" fields required. Report line-by-line errors with suggested fixes. Reject datasets with >5% invalid rows.',
                    },
                    {
                      title: 'Content Quality Checks',
                      desc: 'Detect empty responses (<10 tokens), excessive duplication (>20% duplicate examples), language inconsistency (mixed languages without explicit intent), and PII patterns (emails, phone numbers, SSNs). Flag but do not reject — users may intentionally include these.',
                    },
                    {
                      title: 'Token Length Analysis',
                      desc: 'Tokenize each example using the target model\'s tokenizer. Compute distribution statistics: mean length, p50, p95, p99, max. Flag examples exceeding the model\'s context window (e.g., 4096 tokens for Llama-2, 8192 for Llama-3). Recommend truncation or filtering strategies. This step prevents training errors from sequences that exceed GPU memory.',
                    },
                    {
                      title: 'Benchmark Decontamination',
                      desc: 'Check for overlap between training data and common evaluation benchmarks (MMLU, HellaSwag, ARC, GSM8K, HumanEval). Use 13-gram overlap detection with fuzzy matching. If contaminated examples are found, flag them and offer to remove or quarantine. This prevents artificially inflated benchmark scores that do not reflect real-world performance.',
                    },
                    {
                      title: 'Tokenization and Packing',
                      desc: 'Pre-tokenize the entire dataset using the model-specific tokenizer (different models use different tokenizers). Optionally pack short examples into single sequences (separated by EOS tokens) to maximize GPU utilization per batch. Store pre-tokenized data as memory-mapped arrays on S3 for fast loading during training.',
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
                  Dataset API Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /api/v1/datasets
{
  "name": "customer-support-v2",
  "format": "chat_jsonl",
  "base_model": "llama-3-70b",
  "file_url": "s3://datasets/customer-support-v2.jsonl",
  "validation_config": {
    "decontaminate": true,
    "max_token_length": 4096,
    "min_response_length": 10,
    "remove_duplicates": true,
    "benchmark_sets": ["mmlu", "hellaswag", "arc"]
  }
}

Response:
{
  "dataset_id": "ds_abc123",
  "status": "validating",
  "stats": {
    "total_examples": 15234,
    "valid_examples": 14891,
    "invalid_examples": 343,
    "mean_tokens": 482,
    "p95_tokens": 1847,
    "max_tokens": 3912,
    "contaminated_examples": 7,
    "duplicate_examples": 89,
    "estimated_training_time": {
      "full_ft_7b_1gpu": "45 min",
      "lora_r16_7b_1gpu": "10 min",
      "qlora_70b_1gpu": "2.5 hours"
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why Decontamination Matters</strong>
                    <br />
                    If training data contains MMLU questions, the model memorizes answers rather than learning
                    reasoning. It will score 90% on MMLU but fail on novel questions in the same domain.
                    Users see "great benchmark scores" and deploy a model that performs poorly in production.
                    Decontamination prevents this false confidence and is a non-negotiable feature.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Storage Architecture
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Storage</th>
                        <th>Format</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Datasets</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>JSONL (original)</td>
                        <td>Immutable. Stored as-is for reproducibility and audit trail.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokenized Data</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Memory-mapped NumPy arrays</td>
                        <td>Pre-tokenized for fast loading. No tokenization overhead during training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dataset Metadata</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Relational rows</td>
                        <td>Searchable metadata: owner, creation date, stats, validation results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation Reports</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>JSON report + HTML</td>
                        <td>Detailed per-example validation results. Too large for PostgreSQL rows.</td>
                      </tr>
                    </tbody>
                  </table>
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
                  Distributed Training Infrastructure
                </h2>
                <p>
                  When a model does not fit on a single GPU, we must distribute it. The choice of
                  distribution strategy directly impacts training speed, memory efficiency, and
                  implementation complexity. This is the most technically demanding part of the platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Parallelism Strategies
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>What It Shards</th>
                        <th>Communication Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Parallelism (DDP)</td>
                        <td>Data (each GPU gets different batch)</td>
                        <td>AllReduce gradients after each step</td>
                        <td>Model fits on 1 GPU. Want to increase throughput by using N GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FSDP (ZeRO-3)</td>
                        <td>Parameters, gradients, and optimizer states across GPUs</td>
                        <td>AllGather params before forward; ReduceScatter grads after backward</td>
                        <td>Model does NOT fit on 1 GPU. The go-to strategy for large models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tensor Parallelism</td>
                        <td>Individual weight matrices split across GPUs</td>
                        <td>AllReduce within each layer (very frequent)</td>
                        <td>Very large models (175B+). Requires NVLink (cannot cross nodes efficiently).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Parallelism</td>
                        <td>Model layers assigned to different GPUs</td>
                        <td>Point-to-point activation transfer between stages</td>
                        <td>Models with many layers. Can cross nodes. Introduces pipeline bubbles.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DeepSpeed ZeRO Stages
                </h3>
                <p>
                  DeepSpeed's ZeRO (Zero Redundancy Optimizer) progressively eliminates memory redundancy
                  across GPUs. Each stage reduces per-GPU memory at the cost of increased communication:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ZeRO Stage</th>
                        <th>What Is Sharded</th>
                        <th>Memory per GPU (70B, 8 GPUs)</th>
                        <th>Communication Overhead</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stage 0 (DDP)</td>
                        <td>Nothing — full model replicated on each GPU</td>
                        <td><code>~640 GB (does not fit)</code></td>
                        <td>1x (baseline AllReduce)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stage 1</td>
                        <td>Optimizer states only</td>
                        <td><code>~215 GB (does not fit)</code></td>
                        <td>1x (same as DDP)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stage 2</td>
                        <td>Optimizer states + gradients</td>
                        <td><code>~180 GB (does not fit)</code></td>
                        <td>1x (same as DDP)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stage 3 (FSDP)</td>
                        <td>Optimizer + gradients + parameters</td>
                        <td><code>~80 GB (fits!)</code></td>
                        <td>1.5x (AllGather before forward + ReduceScatter after backward)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Platform Strategy</strong>
                    <br />
                    The platform auto-selects the parallelism strategy based on model size and available GPUs:
                    <br />
                    - Model fits on 1 GPU → Single GPU (no parallelism)
                    <br />
                    - Model fits on 1 GPU but want faster training → DDP across N GPUs
                    <br />
                    - Model does NOT fit on 1 GPU → FSDP/ZeRO-3 across N GPUs
                    <br />
                    - Model is 175B+ → Tensor parallelism within nodes + FSDP across nodes
                    <br />
                    Users do not need to configure this manually. The scheduler computes the minimum GPU
                    count from the memory formula and selects the optimal strategy.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Node Training Architecture
                </h3>
                <p>
                  For models requiring more than 8 GPUs (one node), training spans multiple physical machines.
                  This introduces <strong>network bandwidth as the new bottleneck</strong>.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Interconnect</th>
                        <th>Bandwidth</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NVLink (intra-node)</td>
                        <td>600 GB/s (bidirectional)</td>
                        <td>GPU-to-GPU within a single 8-GPU node. Used for tensor parallelism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InfiniBand (inter-node)</td>
                        <td>400 Gb/s (~50 GB/s)</td>
                        <td>Node-to-node communication. Used for FSDP gradient sync across nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ethernet (fallback)</td>
                        <td>100 Gb/s (~12.5 GB/s)</td>
                        <td>Cheapest option. 4x slower than InfiniBand. Only viable for small communication volumes (LoRA gradients).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Topology Matters</strong>
                    <br />
                    With FSDP on a 70B model across 2 nodes (16 GPUs), each training step requires syncing
                    ~140GB of gradients. Over InfiniBand (50 GB/s), this takes ~2.8 seconds. Over Ethernet
                    (12.5 GB/s), it takes ~11.2 seconds. If a forward+backward pass takes 5 seconds, Ethernet
                    would make communication take 2x longer than computation — the GPUs spend more time waiting
                    than computing. The{' '}<TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                    scheduler must be topology-aware and place multi-node jobs on nodes connected by InfiniBand.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Fault Recovery in Distributed Training
                </h3>
                <p>
                  With 1000+ GPUs running 24/7, hardware failures are a certainty. The platform implements
                  elastic training with automatic checkpointing:
                </p>
                <ul className="inline-list">
                  <li><strong>Periodic checkpointing:</strong> Save model state, optimizer state, and data loader position every N steps (configurable, default: every 100 steps or 15 minutes).</li>
                  <li><strong>Async checkpoint upload:</strong> Checkpoint saving happens on CPU/host RAM in the background while the next training step runs on GPU. This reduces checkpoint overhead from 30+ seconds to near-zero impact on training throughput.</li>
                  <li><strong>Health monitoring:</strong> DCGM (Data Center GPU Manager) reports GPU health metrics. If a GPU shows ECC errors or thermal throttling, the scheduler proactively migrates the job before failure.</li>
                  <li><strong>Automatic resumption:</strong> On node failure, the scheduler detects the missing heartbeat within 30 seconds, allocates replacement GPUs, loads the latest checkpoint from <TechTooltip techId="s3">S3</TechTooltip>, and resumes training. Maximum lost work: the steps since the last checkpoint.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HYPERPARAMETER SEARCH & MONITORING ============ */}
          <section id="hyperparameter-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Hyperparameter Search and Training Monitoring
                </h2>
                <p>
                  Fine-tuning quality is highly sensitive to hyperparameter choices. The platform provides
                  both intelligent defaults and automated search capabilities to help users find optimal
                  configurations without manual trial-and-error.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Key Hyperparameters and Sensible Defaults
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Hyperparameter</th>
                        <th>Default</th>
                        <th>Search Range</th>
                        <th>Why This Default</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Learning Rate</td>
                        <td><code>2e-5</code> (full FT) / <code>2e-4</code> (LoRA)</td>
                        <td>1e-6 to 1e-3</td>
                        <td>LoRA uses 10x higher LR because only small adapters are updated — larger steps are needed to move the low-rank space meaningfully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Epochs</td>
                        <td><code>3</code></td>
                        <td>1 to 10</td>
                        <td>LLMs overfit quickly on small datasets. 3 epochs is empirically optimal for 1K-50K examples. Larger datasets may need only 1 epoch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Size (effective)</td>
                        <td><code>32</code></td>
                        <td>8 to 128</td>
                        <td>Larger batches improve GPU utilization but may reduce generalization. 32 balances throughput and quality. Uses gradient accumulation if batch does not fit in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA Rank</td>
                        <td><code>16</code></td>
                        <td>4 to 128</td>
                        <td>r=16 captures most task-specific adaptations. Higher ranks increase capacity but also increase risk of overfitting on small datasets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA Alpha</td>
                        <td><code>32</code> (2x rank)</td>
                        <td>rank to 4x rank</td>
                        <td>Alpha controls the scaling of LoRA updates. 2x rank is the empirically stable default from the original LoRA paper.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warmup Ratio</td>
                        <td><code>0.03</code></td>
                        <td>0.0 to 0.1</td>
                        <td>3% of steps use linearly increasing LR. Prevents early gradient explosions when model is far from the fine-tuned optimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weight Decay</td>
                        <td><code>0.01</code></td>
                        <td>0.0 to 0.1</td>
                        <td>Mild L2 regularization prevents overfitting. Applied to all parameters except biases and LayerNorm weights.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Hyperparameter Search
                </h3>
                <p>
                  For users who want optimal performance, the platform offers automated search using
                  Bayesian optimization:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Define Search Space',
                      desc: 'User specifies which hyperparameters to search and their ranges. The platform suggests ranges based on model size and dataset characteristics. Example: for a 7B LoRA job with 5K examples, the platform recommends searching LR in [1e-4, 5e-4] and rank in [8, 16, 32].',
                    },
                    {
                      title: 'Initial Random Trials',
                      desc: 'Run 3-5 trials with randomly sampled hyperparameters. Train for 1 epoch each (enough to observe loss trends). Each trial runs on its own GPU allocation in parallel if resources permit.',
                    },
                    {
                      title: 'Bayesian Optimization',
                      desc: 'Use a Gaussian Process surrogate model to predict which hyperparameter regions are most promising. The acquisition function (Expected Improvement) balances exploration (trying new regions) and exploitation (refining known good regions). Run 10-20 additional trials.',
                    },
                    {
                      title: 'Early Stopping with Median Pruning',
                      desc: 'Trials that perform worse than the median of completed trials at the same training step are terminated early. This saves 40-60% of total search GPU-hours by quickly killing bad configurations.',
                    },
                    {
                      title: 'Best Configuration Selection',
                      desc: 'Select the hyperparameter set that achieved the lowest validation loss. Run a full training with this configuration for the user-specified number of epochs. Report the search results in MLflow for reproducibility.',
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
                  Real-Time Training Monitoring
                </h3>
                <p>
                  Every training job streams metrics to the observability stack. The platform displays
                  real-time dashboards and triggers alerts on anomalous patterns:
                </p>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📉',
                      title: 'Loss Curves',
                      desc: 'Training and validation loss plotted in real-time. The platform detects divergence (loss increasing for 50+ steps), plateaus (loss not decreasing for 200+ steps), and overfitting (training loss decreasing while validation loss increases). Alerts are sent via webhook or email.',
                    },
                    {
                      icon: '📊',
                      title: 'GPU Utilization',
                      desc: <>GPU compute utilization, memory usage, and temperature from <TechTooltip techId="prometheus">Prometheus</TechTooltip> via DCGM exporter. Low utilization (&lt;50%) indicates a data loading bottleneck — the platform recommends increasing DataLoader workers or enabling data pre-fetching.</>,
                    },
                    {
                      icon: '🔢',
                      title: 'Gradient Norms',
                      desc: 'Monitors gradient magnitude to detect exploding gradients (norm > 100) or vanishing gradients (norm < 1e-7). Gradient clipping is applied automatically (default max_norm=1.0), but alerts fire if clipping activates on >50% of steps.',
                    },
                    {
                      icon: '⏱️',
                      title: 'Throughput and ETA',
                      desc: 'Tokens per second, samples per second, and estimated time to completion. Displayed on the job dashboard and updated every 10 steps. Users can decide to abort expensive jobs that will take longer than expected.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Cost-Saving Intelligence</strong>
                    <br />
                    The platform monitors validation loss and automatically suggests early stopping when
                    the model has converged. A 3-epoch job that converges at epoch 1.5 wastes 50% of
                    GPU-hours if allowed to continue. Early stopping saves the user money and frees GPUs
                    for other jobs — a win for both the user and the platform's utilization metrics.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVALUATION & MODEL SELECTION ============ */}
          <section id="evaluation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Evaluation and Model Selection
                </h2>
                <p>
                  Training loss alone does not tell you if the model is good. A model with 0.1 training loss
                  might be catastrophically overfit. The evaluation pipeline provides a comprehensive picture
                  of model quality through multiple lenses.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Evaluation Dimensions
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>What It Measures</th>
                        <th>How It Is Computed</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation Loss</td>
                        <td>Generalization to unseen data from the same distribution</td>
                        <td>Cross-entropy loss on held-out 10% of training data</td>
                        <td>Primary signal for overfitting detection. Should decrease then plateau.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Downstream Benchmarks</td>
                        <td>General capability preservation</td>
                        <td>Run MMLU, HellaSwag, ARC, GSM8K on the fine-tuned model</td>
                        <td>Ensures fine-tuning did not destroy general knowledge (catastrophic forgetting).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task-Specific Metrics</td>
                        <td>Performance on the target task</td>
                        <td>User-defined eval set with custom metrics (accuracy, F1, BLEU, ROUGE)</td>
                        <td>The actual measure of success. A model that scores well here but poorly on benchmarks may still be the right choice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generation Quality</td>
                        <td>Output coherence, format adherence, instruction following</td>
                        <td>Sample generations reviewed by automated judges (LLM-as-judge) or human evaluators</td>
                        <td>Loss and accuracy do not capture fluency, tone, or format compliance. Qualitative review is essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Evaluation</td>
                        <td>Harmful output, bias, refusal behavior</td>
                        <td>Run adversarial prompts (ToxiGen, BBQ) and measure toxicity/bias scores</td>
                        <td>Fine-tuning can inadvertently remove safety guardrails. Must verify the model still refuses harmful requests.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Selection Strategy
                </h3>
                <p>
                  After a training run with multiple checkpoints, the platform helps users select the best
                  model version:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Checkpoint Evaluation',
                      desc: 'Evaluate each saved checkpoint (e.g., steps 100, 200, 300, ..., final) against the validation set. The best checkpoint is often NOT the final one — early stopping identifies the point of maximum generalization before overfitting begins.',
                    },
                    {
                      title: 'Benchmark Regression Check',
                      desc: 'Compare the fine-tuned model against the base model on standard benchmarks. If MMLU drops by more than 5%, flag potential catastrophic forgetting. Recommend reducing learning rate, reducing epochs, or using a higher LoRA rank to preserve more of the base model\'s knowledge.',
                    },
                    {
                      title: 'A/B Comparison',
                      desc: 'Generate side-by-side outputs from the base model and top-3 checkpoint candidates on a curated set of prompts. Present to the user for qualitative comparison. This catches issues that metrics miss: tone, verbosity, format compliance.',
                    },
                    {
                      title: 'Model Card Generation',
                      desc: 'Automatically generate a model card documenting: base model, dataset, hyperparameters, training metrics, benchmark scores, known limitations, and intended use cases. This is stored in the model registry alongside the model artifacts.',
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
                    <strong>Catastrophic Forgetting: The Silent Killer</strong>
                    <br />
                    Fine-tuning on a narrow dataset can cause the model to "forget" general capabilities.
                    A model fine-tuned on legal documents might lose its ability to do basic math or answer
                    general knowledge questions. The platform mitigates this by:
                    (1) defaulting to LoRA (which preserves most base weights),
                    (2) using a low learning rate with warmup,
                    (3) automatically running benchmark regression checks after training.
                    If regression is detected, the platform suggests reducing the learning rate or training
                    for fewer epochs.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Evaluation API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "evaluation_id": "eval_xyz789",
  "model_id": "ft_llama3_70b_lora_abc",
  "checkpoints_evaluated": 5,
  "best_checkpoint": "step_800",
  "metrics": {
    "validation_loss": 0.847,
    "task_accuracy": 0.923,
    "mmlu_score": 0.681,
    "mmlu_delta_vs_base": -0.012,
    "hellaswag_score": 0.798,
    "toxicity_score": 0.003,
    "avg_generation_length": 247
  },
  "recommendation": "DEPLOY",
  "notes": "MMLU regression within acceptable range (-1.2%). Task accuracy 92.3% exceeds threshold. No safety concerns detected.",
  "model_card_url": "s3://registry/ft_llama3_70b_lora_abc/model_card.md"
}`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEPLOYMENT & SERVING ============ */}
          <section id="deployment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Deployment and Serving
                </h2>
                <p>
                  The final step is making fine-tuned models available for inference. The platform supports
                  two deployment modes: <strong>adapter merging</strong> (merge LoRA into base model for
                  maximum inference speed) and <strong>multi-LoRA serving</strong> (serve multiple adapters
                  on a shared base model for maximum efficiency).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Deployment Modes
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>How It Works</th>
                        <th>Inference Overhead</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adapter Merging</td>
                        <td>W_merged = W_base + BA. LoRA matrices are permanently fused into base weights.</td>
                        <td>Zero (same as base model)</td>
                        <td>Single-purpose deployment. Maximum throughput. Model is baked and immutable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-LoRA Serving</td>
                        <td>Base model loaded once. LoRA adapters hot-loaded per request based on routing key.</td>
                        <td>~2-5% (extra matmul per layer)</td>
                        <td>Multi-tenant. 100+ customers sharing one base model instance. Saves 100x GPU cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Model Deployment</td>
                        <td>Entire fine-tuned model (all parameters) loaded on dedicated GPU(s).</td>
                        <td>Zero</td>
                        <td>Full fine-tuned models. Enterprise customers with dedicated capacity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-LoRA Serving Architecture
                </h3>
                <p>
                  Multi-LoRA serving is the platform's most cost-efficient deployment option. A single GPU
                  loads the base model (e.g., Llama-70B across 2 GPUs) and can serve requests for hundreds
                  of different fine-tuned variants simultaneously:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Base Model Loading',
                      desc: 'The base model is loaded once into GPU memory. For a 70B model in fp16, this occupies ~140GB across 2 A100s. This base model is shared across ALL adapter requests.',
                    },
                    {
                      title: 'Adapter Cache',
                      desc: 'A pool of frequently-used LoRA adapters is kept in GPU memory (each is 67-262MB for r=16 to r=64). An LRU cache holds the top-K adapters. A 7B model with r=16 adapters can fit ~100 adapters in the remaining GPU memory alongside the base model.',
                    },
                    {
                      title: 'Request Routing',
                      desc: 'Each inference request includes a model_id that maps to a specific adapter. The serving layer looks up the adapter, loads it if not cached (takes ~50ms from S3 or ~5ms from host RAM), and applies it during the forward pass.',
                    },
                    {
                      title: 'Batched Inference with Mixed Adapters',
                      desc: 'Advanced serving engines (like S-LoRA or Punica) can batch requests using DIFFERENT adapters in the same forward pass. The base model computation is shared; only the LoRA matmul differs per request. This achieves near-native throughput even with mixed adapters.',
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
                  Adapter Size vs. Full Model Size
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Size</th>
                        <th>Full Model (fp16)</th>
                        <th>LoRA r=16 Adapter</th>
                        <th>Size Ratio</th>
                        <th>Cost per Dedicated GPU</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7B</td>
                        <td>14 GB</td>
                        <td>~67 MB</td>
                        <td>0.5%</td>
                        <td>$2.50/hr (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>13B</td>
                        <td>26 GB</td>
                        <td>~100 MB</td>
                        <td>0.4%</td>
                        <td>$2.50/hr (1x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>70B</td>
                        <td>140 GB</td>
                        <td>~262 MB</td>
                        <td>0.2%</td>
                        <td>$5.00/hr (2x A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>405B</td>
                        <td>810 GB</td>
                        <td>~800 MB</td>
                        <td>0.1%</td>
                        <td>$25.00/hr (10x A100)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Multi-LoRA Economics</strong>
                    <br />
                    Without multi-LoRA serving, 100 customers each fine-tuning Llama-70B would need 100
                    separate deployments: 200 A100s at $500/hr total.{' '}
                    With multi-LoRA serving, all 100 customers share 2 A100s at $5/hr total.{' '}
                    That is a <strong>100x cost reduction</strong>. The 2-5% inference overhead from LoRA
                    matmuls is negligible compared to the savings. This is why every major fine-tuning
                    platform uses multi-LoRA serving as the default deployment mode.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Deployment API
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /api/v1/deployments
{
  "model_id": "ft_llama3_70b_lora_abc",
  "deployment_mode": "multi_lora",
  "config": {
    "min_replicas": 1,
    "max_replicas": 4,
    "gpu_type": "a100_80gb",
    "gpus_per_replica": 2,
    "auto_scaling": {
      "metric": "requests_per_second",
      "target": 50,
      "scale_up_cooldown": 120,
      "scale_down_cooldown": 300
    }
  }
}

Response:
{
  "deployment_id": "deploy_456",
  "endpoint_url": "https://api.platform.com/v1/inference/deploy_456",
  "status": "provisioning",
  "estimated_ready_time": "3 minutes",
  "cost_per_hour": 5.00,
  "adapter_id": "lora_abc",
  "base_model": "llama-3-70b"
}`}</pre>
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
                  A senior engineer anticipates where the system will break. GPU-intensive systems have
                  unique failure modes that differ from traditional web services. Here are the most critical
                  bottlenecks and how we address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory OOM</td>
                        <td>Batch size too large, sequence too long, or gradient accumulation overflow</td>
                        <td>Auto-detect max batch size via binary search before training starts. Gradient checkpointing trades compute for memory (2x slower, 4x less memory). Dynamic padding to avoid wasting memory on short sequences.</td>
                        <td>Training crashes with CUDA OOM. User loses progress since last checkpoint. GPU-hours wasted.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Loading Bottleneck</td>
                        <td>CPU cannot feed data to GPU fast enough. GPU sits idle waiting for next batch.</td>
                        <td>Pre-tokenized datasets (no tokenization during training). Multiple DataLoader workers (8-16). Prefetch 2+ batches. Store tokenized data on local NVMe for fastest I/O.</td>
                        <td>GPU utilization drops to 30-50%. Training takes 2x longer. User pays 2x GPU cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint I/O Stall</td>
                        <td>Saving a 140GB checkpoint to S3 takes 30+ seconds. GPUs idle during save.</td>
                        <td>Async checkpointing: copy model state to pinned CPU memory (1-2 seconds), then upload to <TechTooltip techId="s3">S3</TechTooltip> in background thread. Training resumes immediately after CPU copy.</td>
                        <td>5-10% of GPU time wasted on I/O. At $10K/hr cluster cost, that is $500-1000/hr lost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Node Communication</td>
                        <td>FSDP gradient sync across nodes over InfiniBand slower than NVLink</td>
                        <td>Overlap communication with computation (async AllReduce). Use gradient compression (fp16 communication for fp32 training). Topology-aware placement to minimize cross-node traffic.</td>
                        <td>Training throughput scales sub-linearly: 16 GPUs achieve only 10x speedup instead of 16x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Fragmentation</td>
                        <td>Cluster has 100 free GPUs but scattered across 50 nodes. A job needing 8 co-located GPUs cannot run.</td>
                        <td>Gang scheduling (allocate all GPUs atomically). Defragmentation by migrating small jobs. Backfill scheduling (fill gaps with single-GPU LoRA jobs while waiting for large allocations).</td>
                        <td>Overall cluster utilization drops below 70%. 30% of expensive GPUs sit idle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA Adapter Cache Miss</td>
                        <td>Multi-LoRA serving receives request for adapter not in GPU memory cache</td>
                        <td>LRU cache with pre-warming for frequently-used adapters. Host RAM as L2 cache (5ms load) before S3 fallback (50ms). Predictive pre-loading based on request patterns.</td>
                        <td>Cold adapter load adds 50-200ms latency to first request. Violates SLA for latency-sensitive applications.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks demonstrates you have built real ML systems.
                    Say: "The biggest risk in this design is GPU fragmentation in the scheduler. Here is how
                    I would implement gang scheduling with backfill..." This instantly signals senior ML
                    infrastructure experience.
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
                  Every architectural decision is a trade-off. In ML systems, trade-offs often involve
                  three axes: <strong>model quality, training cost, and serving latency</strong>. A senior
                  engineer articulates what is gained and lost with each decision.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LoRA as default (not full FT)</td>
                        <td>4-16x less GPU memory, 4x faster training, 875x smaller artifacts</td>
                        <td>2-10% quality gap vs. full fine-tuning on some tasks</td>
                        <td>For 90% of use cases, the quality gap is imperceptible. The cost savings make fine-tuning accessible to startups, not just enterprises with $100K GPU budgets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>QLoRA for large models</td>
                        <td>Fine-tune 70B on 1 GPU instead of 8 (8x cost reduction)</td>
                        <td>2-5% additional quality loss from 4-bit quantization. Slower training due to quantization/dequantization overhead.</td>
                        <td>Without QLoRA, fine-tuning 70B models requires $20+/hr in GPU cost — prohibitive for experimentation. QLoRA enables rapid iteration at $2.50/hr.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async checkpointing</td>
                        <td>Near-zero training overhead for checkpoint saves</td>
                        <td>Requires 2x host RAM (to hold model copy during async upload). Slight risk of data loss if host crashes during upload.</td>
                        <td>The alternative (synchronous checkpoint) wastes 5-10% of GPU time. On a $10K/hr cluster, async saves $500-1000/hr.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FSDP over Pipeline Parallelism</td>
                        <td>Simpler implementation, no pipeline bubbles, better GPU utilization</td>
                        <td>Higher communication volume (AllGather + ReduceScatter vs. point-to-point)</td>
                        <td>FSDP achieves 90%+ scaling efficiency on InfiniBand. Pipeline parallelism introduces 20-40% bubble overhead that requires complex micro-batching to mitigate. The simplicity win is decisive for a managed platform.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-LoRA serving (shared base)</td>
                        <td>100x GPU cost reduction for multi-tenant inference</td>
                        <td>2-5% inference latency overhead. Adapter cache management complexity. Cannot serve fully fine-tuned models this way.</td>
                        <td>The economics are overwhelming. 100 customers each paying for dedicated 70B inference ($5/hr each = $500/hr) vs. sharing one instance ($5/hr total). The platform margin is 100x better.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kubernetes for GPU scheduling</td>
                        <td>Mature ecosystem, GPU device plugins, pod scheduling, auto-scaling</td>
                        <td>K8s overhead (kubelet, etcd, API server). Not designed for HPC workloads. Limited topology awareness compared to Slurm.</td>
                        <td>Slurm is better for pure HPC but lacks containerization, network policies, and the cloud-native ecosystem. For a multi-tenant SaaS platform, K8s isolation guarantees are non-negotiable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Quality-Cost Frontier</strong>
                    <br />
                    Every model quality improvement has a GPU cost. The platform's job is to help users find
                    the <strong>efficient frontier</strong>: the maximum quality achievable at each cost point.
                    Full fine-tuning of a 405B model costs ~$250/run and produces the highest quality. QLoRA
                    on a 7B model costs ~$0.50/run and produces the lowest quality. Between these extremes,
                    the platform recommends the method and model size that maximizes quality per dollar spent.
                    <br /><br />
                    Rule of thumb: start with QLoRA on the smallest model that meets quality requirements.
                    Scale up model size and method complexity only when evaluation proves it is necessary.
                    Most users are surprised by how well a LoRA-tuned 7B model performs on their specific task.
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
                  <li><span>1.</span>"LoRA: Low-Rank Adaptation of Large Language Models" by Hu et al. (2021) — The foundational paper on parameter-efficient fine-tuning</li>
                  <li><span>2.</span>"QLoRA: Efficient Finetuning of Quantized LLMs" by Dettmers et al. (2023) — 4-bit quantization + LoRA for memory-efficient fine-tuning</li>
                  <li><span>3.</span>"ZeRO: Memory Optimizations Toward Training Trillion Parameter Models" by Rajbhandari et al. (Microsoft DeepSpeed)</li>
                  <li><span>4.</span>"PyTorch FSDP: Experiences on Scaling Fully Sharded Data Parallel" by Zhao et al. (Meta) — Production-grade distributed training</li>
                  <li><span>5.</span>"Efficient Memory Management for Large Language Model Serving with PagedAttention" (vLLM) — KV-cache management for efficient inference</li>
                  <li><span>6.</span>"S-LoRA: Serving Thousands of Concurrent LoRA Adapters" by Sheng et al. — Multi-LoRA serving architecture</li>
                  <li><span>7.</span>"Scaling Data-Constrained Language Models" by Muennighoff et al. — When and how to repeat training data</li>
                  <li><span>8.</span>"The Llama 3 Herd of Models" by Meta AI — Training infrastructure and fine-tuning methodology at scale</li>
                  <li><span>9.</span>"MLflow: A Machine Learning Lifecycle Platform" — Experiment tracking and model registry</li>
                  <li><span>10.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — End-to-end ML system design patterns</li>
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
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'mlflow', name: 'MLflow', icon: '🧪' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default LLMFineTuningPlatform;
