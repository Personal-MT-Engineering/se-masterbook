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
  { id: 'data-parallelism', label: 'Data Parallelism' },
  { id: 'model-parallelism', label: 'Model Parallelism' },
  { id: 'communication', label: 'Communication Strategies' },
  { id: 'gpu-cluster', label: 'GPU Cluster Architecture' },
  { id: 'fault-tolerance', label: 'Fault Tolerance & Checkpointing' },
  { id: 'training-efficiency', label: 'Training Efficiency' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DistributedTrainingInfra() {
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
            <h1 className="problem-detail__title">Design a Distributed Training Infrastructure</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 NVIDIA, Google, Meta, Microsoft, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
              <span className="problem-detail__meta-item">#87</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--distributed">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design infrastructure to train trillion-parameter models across thousands of GPUs</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10,000+ GPUs, petaFLOPS compute, petabytes of training data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Gradient synchronization, fault tolerance, communication bottlenecks, GPU utilization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch FSDP, NCCL, NVLink, InfiniBand, Kubernetes, S3, Prometheus</span>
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
                  Training a modern large language model like GPT-4 or Llama 3 requires distributing computation
                  across thousands of GPUs operating in concert. A single NVIDIA H100 GPU delivers approximately
                  990 teraFLOPS of FP16 compute, yet training a trillion-parameter model demands exaFLOPS-scale
                  sustained throughput over weeks or months. No single machine can do this alone.
                </p>
                <p>
                  Distributed training infrastructure is the backbone that makes modern AI possible. Companies
                  like <strong>NVIDIA</strong>, <strong>Google</strong>, <strong>Meta</strong>,{' '}
                  <strong>Microsoft</strong>, and <strong>Amazon</strong> invest billions of dollars in building
                  GPU clusters with tens of thousands of accelerators connected by high-bandwidth interconnects.
                  Meta reported training Llama 3 405B on <strong>16,384 H100 GPUs</strong> simultaneously, while
                  Google trained Gemini Ultra across thousands of TPU v4 pods.
                </p>
                <p>
                  Designing such a system tests your understanding of parallel computing, GPU hardware topology,
                  network communication, fault tolerance at scale, and the fundamental trade-offs between
                  computation, communication, and memory. This is arguably the most hardware-aware system design
                  problem in modern engineering interviews.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the model scale (billions vs trillions of parameters) and the training
                    objective (pre-training from scratch vs fine-tuning). A 7B parameter fine-tuning job on 8 GPUs
                    is a fundamentally different design problem than pre-training a 1T parameter model on 10,000 GPUs.
                    The parallelism strategy, fault tolerance requirements, and communication patterns differ entirely.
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
                  Distributed training infrastructure is not designed by picking technologies from a catalog.
                  It is <strong>derived from the physics of computation, memory, and communication</strong>.
                  Every design choice is forced by a hardware constraint. Here is the systematic reasoning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Fundamental Bottlenecks
                </h3>
                <p>
                  Training a neural network involves three resources that are in constant tension:
                </p>
                <ul className="inline-list">
                  <li><strong>Compute:</strong> Matrix multiplications dominate training time. A single forward + backward pass through a 175B parameter model requires approximately 1.05e15 FLOPs per token.</li>
                  <li><strong>Memory:</strong> Model parameters, gradients, optimizer states, and activations must all fit in GPU memory. A 175B model in FP32 requires 700GB just for parameters alone - far exceeding a single GPU&#39;s 80GB HBM.</li>
                  <li><strong>Communication:</strong> When training is distributed, GPUs must synchronize gradients. At 10,000 GPUs, synchronizing 700GB of gradients every step would take 780 seconds over 1Gbps Ethernet - longer than the computation itself.</li>
                </ul>
                <p>
                  This three-way tension dictates the entire architecture. Every parallelism strategy is a
                  different way of trading one bottleneck for another.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer&#39;s Perspective</strong>
                    When a candidate starts with &#34;the three bottlenecks are compute, memory, and communication,
                    and every parallelism strategy trades between them,&#34; the interviewer knows this candidate
                    understands distributed training at a fundamental level, not just surface-level tool knowledge.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of distributed training are equally challenging. We rank by difficulty to
                  know where to focus:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It&#39;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gradient Synchronization at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>10,000 GPUs must agree on gradient updates every training step. Communication overhead can dominate compute time. The all-reduce algorithm choice determines scaling efficiency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fault Tolerance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>With 10,000 GPUs running for weeks, hardware failures are guaranteed. Mean time between failures for a 10K GPU cluster is approximately 2-3 hours. Losing a training run costs millions of dollars in wasted compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A 1T parameter model with Adam optimizer needs 16TB of state (parameters + gradients + 2 optimizer states). Must be sharded across GPUs with minimal communication overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Topology Design</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>GPU interconnect bandwidth varies by 1000x depending on topology (NVLink vs InfiniBand vs Ethernet). Placing parallel groups optimally on the physical topology is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Job Scheduling</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Multiple training jobs compete for GPU resources. Priority scheduling, preemption, and resource fragmentation must be handled efficiently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Hardware Physics
                </h3>
                <p>
                  The numbers are non-negotiable - they come from physics and hardware specifications:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>H100 GPU memory: 80GB HBM3</strong> - A 175B FP16 model needs 350GB. Minimum 5 GPUs
                    just to hold parameters, before gradients or optimizer states. This forces model parallelism.
                  </li>
                  <li>
                    <strong>NVLink bandwidth: 900 GB/s</strong> - Intra-node GPU-to-GPU communication.
                    Fast enough for tensor parallelism within a node (8 GPUs share work on every layer).
                  </li>
                  <li>
                    <strong>InfiniBand bandwidth: 400 Gbps (50 GB/s)</strong> - Inter-node communication.
                    18x slower than NVLink. This asymmetry forces us to minimize cross-node communication,
                    placing tensor-parallel groups within nodes and data-parallel groups across nodes.
                  </li>
                  <li>
                    <strong>MTBF at 10K GPUs: 2-3 hours</strong> - A training run lasting weeks will experience
                    hundreds of hardware failures. Without automated recovery, training cannot complete.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Physics-First Principle</strong>
                    Every technology choice in distributed training is dictated by hardware constraints.
                    We use tensor parallelism within a node because NVLink is fast (900 GB/s). We use data
                    parallelism across nodes because it requires less communication bandwidth. We use pipeline
                    parallelism to bridge the gap. The architecture is not designed - it is derived.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Map Parallelism Strategies to Hardware Topology
                </h3>
                <p>
                  The key insight is that different parallelism strategies have different communication
                  patterns, and these must be mapped to the network topology:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parallelism</th>
                        <th>Communication Pattern</th>
                        <th>Bandwidth Needed</th>
                        <th>Best Placement</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tensor Parallel</td>
                        <td>All-reduce every layer (forward + backward)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very High</td>
                        <td>Within node (NVLink, 900 GB/s)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Parallel</td>
                        <td>Point-to-point between adjacent stages</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Across nearby nodes (InfiniBand)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Parallel</td>
                        <td>All-reduce once per training step</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Lower (amortized)</td>
                        <td>Across all nodes (InfiniBand ring)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Expert Parallel (MoE)</td>
                        <td>All-to-all dispatch/combine per MoE layer</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                        <td>Within high-bandwidth domains</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Define the Training Job Abstraction',
                      desc: 'What does a user submit? Model code, dataset location, parallelism config, GPU count, and training hyperparameters. The system must turn this into a distributed execution plan.',
                    },
                    {
                      title: 'Design the Cluster Scheduler',
                      desc: 'How are GPU resources allocated? Gang scheduling ensures all GPUs for a job start simultaneously. Topology-aware placement ensures tensor-parallel groups land on the same node.',
                    },
                    {
                      title: 'Design the Communication Layer',
                      desc: 'How do GPUs exchange data? NCCL handles the collective operations (all-reduce, all-gather, reduce-scatter). The ring all-reduce algorithm provides optimal bandwidth utilization.',
                    },
                    {
                      title: 'Design Fault Tolerance',
                      desc: 'How does the system recover from failures? Periodic checkpointing to distributed storage, elastic training that can resize the GPU pool, and automated health monitoring.',
                    },
                    {
                      title: 'Validate with Performance Math',
                      desc: 'Does the communication overhead allow near-linear scaling? Calculate the computation-to-communication ratio. If communication time exceeds 10% of step time, the design has a bottleneck.',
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
                    Many candidates jump to &#34;just use PyTorch DDP&#34; without understanding why DDP alone
                    fails for large models. DDP replicates the entire model on every GPU. A 175B parameter
                    model in FP16 needs 350GB - it does not fit on a single 80GB GPU. You must combine multiple
                    parallelism strategies, and understanding when and why to use each one is the core of this problem.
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
                  Before diving into the design, we define what the distributed training infrastructure must
                  support. In an interview, clarify these with the interviewer to scope the problem correctly.
                  <strong> Requirements drive every subsequent design choice.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Train models with 1B to 1T+ parameters across multiple GPUs and nodes</li>
                      <li>Support data parallelism, tensor parallelism, pipeline parallelism, and expert parallelism</li>
                      <li>Automatic gradient synchronization across all participating GPUs</li>
                      <li>Periodic checkpointing of model state to durable storage</li>
                      <li>Job submission, scheduling, and resource allocation for multiple concurrent training jobs</li>
                      <li>Real-time monitoring of training metrics (loss, throughput, GPU utilization)</li>
                      <li>Automatic fault detection and recovery without manual intervention</li>
                      <li>Support mixed-precision training (FP16/BF16 with FP32 master weights)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Near-linear scaling efficiency (greater than 90% at 1,000 GPUs, greater than 80% at 10,000 GPUs)</li>
                      <li>Fault recovery within 5 minutes (checkpoint restore + re-initialization)</li>
                      <li>GPU utilization above 55% MFU (Model FLOPS Utilization) sustained</li>
                      <li>Support clusters of 10,000+ GPUs with NVLink and InfiniBand interconnects</li>
                      <li>Checkpoint sizes up to 10TB, stored and restored in under 10 minutes</li>
                      <li>Communication overhead below 10% of total step time</li>
                      <li>99.9% cluster availability (excludes individual GPU failures handled by elastic training)</li>
                      <li>Multi-tenancy: multiple teams share the same GPU cluster safely</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&#34;Greater than 90% scaling efficiency at 1,000 GPUs&#34;</strong> - This means if 1 GPU
                    processes 100 tokens/second, 1,000 GPUs must process at least 90,000 tokens/second (not
                    100,000 due to communication overhead). Achieving this requires overlapping computation
                    with communication, which drives the design toward asynchronous gradient all-reduce
                    pipelined with the backward pass.
                    <br /><br />
                    <strong>&#34;Fault recovery within 5 minutes&#34;</strong> - With MTBF of 2-3 hours on a 10K GPU
                    cluster, training is interrupted hundreds of times per week. If each recovery takes 30
                    minutes, you lose 25%+ of total training time just to restarts. The 5-minute target forces
                    us toward distributed checkpointing (parallel writes to{' '}
                    <TechTooltip techId="s3">S3</TechTooltip>) and elastic training (continue with fewer GPUs
                    while the failed node is replaced).
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    This design focuses on the training infrastructure: the cluster, scheduler, communication
                    layer, parallelism strategies, and fault tolerance. We will not cover the ML framework
                    internals (autograd, operator fusion) or the data preprocessing pipeline in detail, but
                    will note how they integrate with the infrastructure.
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
                  Back-of-the-envelope calculations for distributed training are grounded in hardware
                  specifications and the model&#39;s computational requirements. These numbers are not
                  estimates - they are <strong>derived from physics and determine feasibility</strong>.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10,000+</div>
                    <div className="estimation-card__label">H100 GPUs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">990 TFLOPS</div>
                    <div className="estimation-card__label">Per GPU (FP16)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">900 GB/s</div>
                    <div className="estimation-card__label">NVLink Bandwidth</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">400 Gbps</div>
                    <div className="estimation-card__label">InfiniBand per Port</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Memory (175B, FP16)</td>
                        <td>175B params x 2 bytes</td>
                        <td><code>350 GB</code></td>
                        <td>Does not fit on 1 GPU (80GB). Minimum 5 GPUs for parameters alone. Model parallelism is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimizer State (Adam, FP32)</td>
                        <td>175B x 12 bytes (params + grad + m + v)</td>
                        <td><code>2.1 TB</code></td>
                        <td>FSDP shards optimizer state across all GPUs. With 256 GPUs, each holds approximately 8.2 GB of optimizer state.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Activation Memory (per micro-batch)</td>
                        <td>Approx. 12 x hidden_dim x seq_len x num_layers x 2B</td>
                        <td><code>~60 GB per GPU</code></td>
                        <td>Activation checkpointing trades 33% more compute for 10x less activation memory. Essential at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FLOPs per Token (175B model)</td>
                        <td>6 x 175B (forward + backward)</td>
                        <td><code>1.05e15 FLOPs</code></td>
                        <td>At 10,000 GPUs x 990 TFLOPS each = 9.9 exaFLOPS peak. With 55% MFU, effective is approximately 5.4 exaFLOPS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokens to Train (Chinchilla optimal)</td>
                        <td>20 x 175B params</td>
                        <td><code>3.5T tokens</code></td>
                        <td>Total FLOPs needed: 3.5T x 1.05e15 = 3.675e27 FLOPs. At 5.4 exaFLOPS, this takes approximately 7.9 days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All-Reduce Volume per Step</td>
                        <td>350 GB gradients (FP16)</td>
                        <td><code>350 GB</code></td>
                        <td>Over InfiniBand (50 GB/s effective with ring all-reduce), takes approximately 7 seconds without overlap. Must overlap with backward pass.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Size</td>
                        <td>Params + optimizer + RNG state</td>
                        <td><code>~2.5 TB</code></td>
                        <td>Must be written to <TechTooltip techId="s3">S3</TechTooltip> in under 5 minutes. With 10,000 GPUs writing in parallel at 1 GB/s each, achievable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Communication-Bound at Scale</strong>
                    The computation-to-communication ratio determines scaling efficiency. For a 175B model
                    with 2048-token sequences: compute per step is approximately 2.15e18 FLOPs per GPU, while
                    communication per step (all-reduce of 350GB across nodes) takes approximately 7 seconds
                    over InfiniBand. The backward pass takes approximately 14 seconds on a single GPU. By
                    overlapping the all-reduce with the backward pass (bucket-by-bucket), we hide most of the
                    communication cost. This overlap is the single most important optimization in distributed
                    training.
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
                  Every component in the architecture exists because a specific hardware or algorithmic
                  constraint demands it. Here we trace the logical chain from constraint to solution.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Job Scheduler (not manual GPU allocation)?',
                      desc: 'Constraint: Multiple teams share a 10,000 GPU cluster. Manual allocation leads to fragmentation (team A holds 500 idle GPUs while team B waits). A scheduler like Kubernetes with custom GPU-aware scheduling implements gang scheduling (all GPUs for a job start together), priority queues (pre-training jobs preempt fine-tuning), and topology-aware placement (tensor-parallel groups land on the same NVLink domain). Without it, GPU utilization drops below 40%.',
                    },
                    {
                      title: 'Why NCCL (not custom communication)?',
                      desc: 'Constraint: Collective operations (all-reduce, all-gather, reduce-scatter) must saturate hardware bandwidth. NCCL (NVIDIA Collective Communication Library) is optimized at the CUDA kernel level to maximize NVLink and InfiniBand utilization. It implements ring all-reduce, tree all-reduce, and automatically selects the best algorithm based on message size and topology. Writing a custom collective that matches NCCL performance would require years of CUDA optimization effort.',
                    },
                    {
                      title: 'Why NVLink + NVSwitch within nodes?',
                      desc: 'Constraint: Tensor parallelism requires an all-reduce after every transformer layer (forward and backward). For a model with 96 layers, that is 192 all-reduces per training step. Each all-reduce exchanges data proportional to hidden dimension (e.g., 24,576 elements x 2 bytes = 48KB). At 192 operations per step, low latency is critical. NVLink provides 900 GB/s with microsecond latency, while InfiniBand provides 50 GB/s with tens of microseconds latency. The 18x bandwidth gap makes InfiniBand infeasible for tensor parallelism.',
                    },
                    {
                      title: 'Why InfiniBand (not Ethernet) between nodes?',
                      desc: 'Constraint: Data-parallel all-reduce exchanges hundreds of GB per step across nodes. Standard 25Gbps Ethernet provides approximately 3 GB/s - synchronizing 350GB of gradients would take 117 seconds. InfiniBand NDR at 400Gbps provides approximately 50 GB/s with RDMA (Remote Direct Memory Access), reducing this to approximately 7 seconds. RDMA bypasses the kernel network stack entirely, accessing GPU memory directly via GPUDirect RDMA. This 16x improvement is the difference between feasible and infeasible training times.',
                    },
                    {
                      title: 'Why Distributed Checkpointing (not single-node save)?',
                      desc: 'Constraint: A 2.5TB checkpoint must be saved in under 5 minutes. A single node writing at 1 GB/s would take 42 minutes. With distributed checkpointing, each of the 10,000 GPUs writes its local shard (approximately 250MB) to S3 in parallel. With aggregate bandwidth of 10 TB/s, the checkpoint completes in seconds. The challenge is coordinating all GPUs to reach a consistent state before saving, which requires a global barrier.',
                    },
                    {
                      title: 'Why Elastic Training (not fixed GPU count)?',
                      desc: 'Constraint: With MTBF of 2-3 hours on a 10K GPU cluster, stopping training for every failure wastes enormous compute. Elastic training allows the job to continue with N-1 GPUs while the failed node is replaced. The data-parallel degree decreases by 1, slightly increasing per-GPU batch size. When the replacement node joins, the training reshards and continues. This reduces downtime from 30+ minutes (full restart) to seconds (automatic resharding).',
                    },
                    {
                      title: 'Why Prometheus + Grafana for Monitoring?',
                      desc: 'Constraint: 10,000 GPUs generate massive telemetry - temperature, memory utilization, SM occupancy, NVLink error counts, training loss, gradient norms. Detecting a failing GPU before it crashes (via rising ECC error counts) saves hours of wasted compute. Prometheus collects metrics from GPU exporters, and Grafana provides dashboards and alerting. A custom monitoring solution would take months to build and miss edge cases that Prometheus already handles.',
                    },
                    {
                      title: 'Why S3 for Training Data and Checkpoints?',
                      desc: 'Constraint: Training datasets can be 10-100TB (e.g., The Pile is 825GB, RedPajama is 30TB). This data must be accessible by all 10,000 GPUs simultaneously with high aggregate throughput. S3 provides virtually unlimited storage with thousands of concurrent readers. Each GPU streams its shard of the data independently. The trade-off (higher per-request latency vs local SSD) is mitigated by aggressive prefetching - while the GPU computes on batch N, the data loader prefetches batch N+1 from S3.',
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
                    Notice that every component was justified by a specific constraint: bandwidth, latency,
                    memory capacity, or failure rate. We did not start with &#34;let us use Kubernetes and NCCL.&#34;
                    We started with &#34;10,000 GPUs fail every 2 hours and must synchronize 350GB per step&#34;
                    and derived the required components. In an interview, the justification IS the answer.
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
                  The distributed training infrastructure is organized into layers, each handling a different
                  concern. Data flows from job submission through scheduling, execution on the GPU cluster,
                  gradient synchronization, and periodic checkpointing. Monitoring observes every layer.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="bold">Distributed Training Infrastructure - High-Level Architecture</text>

                    {/* Training Job Submission Layer */}
                    <rect x="340" y="50" width="320" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="500" y="80" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Training Job Submission (CLI / API)</text>

                    {/* Arrow down */}
                    <line x1="500" y1="100" x2="500" y2="130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Scheduler + Job Manager */}
                    <rect x="250" y="130" width="220" height="50" rx="8" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="360" y="160" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Cluster Scheduler</text>
                    <rect x="530" y="130" width="220" height="50" rx="8" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="640" y="155" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Job Manager</text>
                    <text x="640" y="170" textAnchor="middle" fill="#94a3b8" fontSize="10">(Gang Scheduling, Priority)</text>

                    {/* Arrows down from scheduler */}
                    <line x1="360" y1="180" x2="360" y2="220" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="640" y1="180" x2="640" y2="220" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Elastic Scaler */}
                    <rect x="780" y="130" width="180" height="50" rx="8" fill="#1a2e1a" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="870" y="155" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="600">Elastic Scaler</text>
                    <text x="870" y="170" textAnchor="middle" fill="#94a3b8" fontSize="10">(Auto resize on failure)</text>

                    {/* GPU Cluster Box */}
                    <rect x="60" y="220" width="880" height="200" rx="10" fill="#0c1524" stroke="#334155" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="500" y="245" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="600">GPU Cluster (10,000+ H100 GPUs)</text>

                    {/* Node 1 */}
                    <rect x="90" y="260" width="180" height="140" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="180" y="280" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Node 1 (8x H100)</text>
                    <rect x="105" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="137" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 0</text>
                    <rect x="190" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="222" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 1</text>
                    <rect x="105" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="137" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 2</text>
                    <rect x="190" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="222" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 3</text>
                    {/* NVLink label */}
                    <text x="180" y="380" textAnchor="middle" fill="#818cf8" fontSize="9" fontStyle="italic">NVLink 900 GB/s</text>

                    {/* Node 2 */}
                    <rect x="310" y="260" width="180" height="140" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="400" y="280" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Node 2 (8x H100)</text>
                    <rect x="325" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="357" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 0</text>
                    <rect x="410" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="442" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 1</text>
                    <rect x="325" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="357" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 2</text>
                    <rect x="410" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="442" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 3</text>
                    <text x="400" y="380" textAnchor="middle" fill="#818cf8" fontSize="9" fontStyle="italic">NVLink 900 GB/s</text>

                    {/* Node N */}
                    <rect x="530" y="260" width="180" height="140" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="620" y="280" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Node N (8x H100)</text>
                    <rect x="545" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="577" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 0</text>
                    <rect x="630" y="290" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="662" y="309" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 1</text>
                    <rect x="545" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="577" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 2</text>
                    <rect x="630" y="330" width="65" height="30" rx="4" fill="#4338ca" stroke="#6366f1" strokeWidth="1" />
                    <text x="662" y="349" textAnchor="middle" fill="#e0e7ff" fontSize="9">GPU 3</text>
                    <text x="620" y="380" textAnchor="middle" fill="#818cf8" fontSize="9" fontStyle="italic">NVLink 900 GB/s</text>

                    {/* Dots between nodes */}
                    <text x="287" y="340" textAnchor="middle" fill="#64748b" fontSize="18">...</text>
                    <text x="507" y="340" textAnchor="middle" fill="#64748b" fontSize="18">...</text>

                    {/* InfiniBand connections between nodes */}
                    <line x1="270" y1="400" x2="730" y2="400" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,2" />
                    <text x="500" y="415" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">InfiniBand NDR 400Gbps (Ring / Tree All-Reduce)</text>

                    {/* Monitoring */}
                    <rect x="760" y="270" width="160" height="120" rx="8" fill="#1a1a2e" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="840" y="295" textAnchor="middle" fill="#d8b4fe" fontSize="12" fontWeight="600">Monitoring</text>
                    <text x="840" y="315" textAnchor="middle" fill="#94a3b8" fontSize="10">Prometheus</text>
                    <text x="840" y="330" textAnchor="middle" fill="#94a3b8" fontSize="10">Grafana</text>
                    <text x="840" y="345" textAnchor="middle" fill="#94a3b8" fontSize="10">GPU Telemetry</text>
                    <text x="840" y="360" textAnchor="middle" fill="#94a3b8" fontSize="10">Loss Tracking</text>
                    <text x="840" y="375" textAnchor="middle" fill="#94a3b8" fontSize="10">Alert Manager</text>

                    {/* Communication Layer */}
                    <rect x="140" y="440" width="300" height="50" rx="8" fill="#1e3a2e" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="290" y="462" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="600">NCCL Communication Layer</text>
                    <text x="290" y="478" textAnchor="middle" fill="#94a3b8" fontSize="10">(All-Reduce, All-Gather, Reduce-Scatter)</text>

                    {/* Parameter Server / Ring */}
                    <rect x="500" y="440" width="300" height="50" rx="8" fill="#1e3a2e" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="650" y="462" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="600">Gradient Sync Strategy</text>
                    <text x="650" y="478" textAnchor="middle" fill="#94a3b8" fontSize="10">(Ring All-Reduce / Tree All-Reduce)</text>

                    {/* Arrows to storage layer */}
                    <line x1="290" y1="490" x2="290" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="650" y1="490" x2="650" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Storage Layer */}
                    <rect x="60" y="520" width="260" height="55" rx="8" fill="#2a1a1a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="190" y="545" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Checkpoint Store (S3 / GCS)</text>
                    <text x="190" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">Distributed checkpoints, 2.5TB per save</text>

                    <rect x="370" y="520" width="260" height="55" rx="8" fill="#2a1a1a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="500" y="545" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Training Data Store (S3)</text>
                    <text x="500" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">Tokenized datasets, 10-100TB sharded</text>

                    <rect x="680" y="520" width="260" height="55" rx="8" fill="#2a1a1a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="810" y="545" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Metrics Store (PostgreSQL)</text>
                    <text x="810" y="562" textAnchor="middle" fill="#94a3b8" fontSize="10">Training logs, experiment tracking</text>

                    {/* Data Flow Labels */}
                    <rect x="60" y="600" width="880" height="110" rx="10" fill="#0c1524" stroke="#334155" strokeWidth="1" />
                    <text x="500" y="625" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="600">Training Step Data Flow</text>
                    <text x="500" y="650" textAnchor="middle" fill="#94a3b8" fontSize="11">1. DataLoader fetches micro-batch from S3 shard  →  2. Forward pass (tensor parallel within node)</text>
                    <text x="500" y="668" textAnchor="middle" fill="#94a3b8" fontSize="11">3. Loss computation  →  4. Backward pass (gradient computation, overlapped with all-reduce)</text>
                    <text x="500" y="686" textAnchor="middle" fill="#94a3b8" fontSize="11">5. Optimizer step (sharded Adam update via FSDP)  →  6. Periodic checkpoint to S3</text>
                    <text x="500" y="704" textAnchor="middle" fill="#94a3b8" fontSize="11">7. Metrics emitted to Prometheus  →  8. Repeat until convergence or token budget exhausted</text>

                    {/* Arrowhead marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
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
                      title: 'Job Submission Layer',
                      desc: 'Users submit training jobs via CLI or API, specifying model code, dataset path, parallelism configuration (TP=8, PP=4, DP=256), GPU count, and hyperparameters. The system validates the configuration, estimates memory requirements, and queues the job. Why a separate submission layer? Because training jobs are long-running (days to weeks) and must survive the submitter disconnecting. The job definition is persisted in PostgreSQL and managed asynchronously.',
                    },
                    {
                      title: 'Scheduler + Job Manager Layer',
                      desc: 'The scheduler implements gang scheduling - all GPUs for a job must be allocated simultaneously (no partial starts). The job manager handles lifecycle: queued, running, checkpointing, failed, completed. Why gang scheduling? Because distributed training requires all GPUs to participate in every step. If 1 of 1000 GPUs is not ready, the other 999 sit idle. Gang scheduling eliminates this waste by ensuring atomic allocation.',
                    },
                    {
                      title: 'GPU Cluster Layer',
                      desc: 'The physical hardware: DGX H100 nodes with 8 GPUs each connected via NVSwitch (full NVLink mesh within node), and InfiniBand NDR connecting nodes. The topology is a fat-tree or rail-optimized network. Why fat-tree? Because all-reduce communication is all-to-all at the inter-node level. A fat-tree provides full bisection bandwidth, ensuring no congestion regardless of which nodes participate in the all-reduce.',
                    },
                    {
                      title: 'Communication Layer (NCCL)',
                      desc: 'NCCL implements the collective operations that synchronize gradients. It auto-detects the network topology and selects the optimal algorithm: ring all-reduce for large messages (bandwidth-optimal), tree all-reduce for small messages (latency-optimal). Why not custom collectives? NCCL is tuned at the CUDA kernel level with topology-aware routing. It represents years of optimization effort that would be impractical to replicate.',
                    },
                    {
                      title: 'Storage Layer (S3 + PostgreSQL)',
                      desc: 'S3 stores training data (sharded and tokenized) and checkpoints (distributed model state). PostgreSQL stores experiment metadata, training metrics, and job state. Why S3 for checkpoints instead of a distributed filesystem? Because checkpoints are write-once-read-rarely blobs, and S3 provides unlimited capacity with 11 nines durability. A distributed filesystem like Lustre provides lower latency but requires dedicated hardware and management.',
                    },
                    {
                      title: 'Monitoring Layer (Prometheus + Grafana)',
                      desc: 'Every GPU exports metrics: temperature, HBM utilization, SM occupancy, NVLink error rates, and training-specific metrics (loss, gradient norm, throughput). Prometheus scrapes these at 15-second intervals, and Grafana dashboards display real-time cluster health. Alert rules detect anomalies: rising ECC errors predict GPU failure, gradient norm spikes indicate training instability, and throughput drops signal communication bottlenecks.',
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

          {/* ============ DATA PARALLELISM ============ */}
          <section id="data-parallelism">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Data Parallelism
                </h2>
                <p>
                  Data parallelism is the most straightforward distributed training strategy: replicate the
                  model on every GPU, split the training data into shards, and synchronize gradients after
                  each step. However, at scale, the naive approach (DDP) hits memory limits, which led to
                  the development of FSDP (Fully Sharded Data Parallelism).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  DDP (Distributed Data Parallel)
                </h3>
                <p>
                  <TechTooltip techId="pytorch">PyTorch</TechTooltip> DDP is the baseline. Each GPU holds a
                  complete copy of the model. During the forward pass, each GPU processes a different
                  mini-batch. During the backward pass, gradients are synchronized via all-reduce so that
                  every GPU has identical averaged gradients before the optimizer step.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# PyTorch DDP - Basic Setup
import torch.distributed as dist
from torch.nn.parallel import DistributedDataParallel as DDP

# Initialize process group (NCCL backend for GPU training)
dist.init_process_group(backend='nccl')

# Wrap model with DDP
model = DDP(model.to(local_rank), device_ids=[local_rank])

# Each GPU gets a different shard of the data
sampler = DistributedSampler(dataset, num_replicas=world_size, rank=rank)
dataloader = DataLoader(dataset, sampler=sampler, batch_size=micro_batch_size)

# Training loop - gradients are automatically all-reduced
for batch in dataloader:
    loss = model(batch)
    loss.backward()        # Gradients all-reduced here (overlapped with backward)
    optimizer.step()
    optimizer.zero_grad()`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>DDP&#39;s limitation:</strong> Every GPU must hold the entire model (parameters +
                  gradients + optimizer states). For a 175B parameter model with Adam optimizer, this
                  requires approximately 2.1TB per GPU. An H100 has 80GB. DDP is physically impossible for
                  large models.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  FSDP (Fully Sharded Data Parallelism)
                </h3>
                <p>
                  FSDP solves DDP&#39;s memory problem by <strong>sharding</strong> the model parameters,
                  gradients, and optimizer states across all GPUs. Each GPU holds only 1/N of the total
                  state. Before a layer&#39;s forward pass, FSDP performs an <strong>all-gather</strong> to
                  reconstruct the full parameters on every GPU. After the backward pass, it performs a{' '}
                  <strong>reduce-scatter</strong> to compute averaged gradient shards.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>DDP</th>
                        <th>FSDP</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory per GPU</td>
                        <td>Full model (params + grads + optimizer)</td>
                        <td>1/N of model state</td>
                        <td>FSDP reduces memory by N times, enabling models that do not fit on a single GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Communication</td>
                        <td>All-reduce (gradients only)</td>
                        <td>All-gather (forward) + reduce-scatter (backward)</td>
                        <td>FSDP has 1.5x more communication volume, but enables larger models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute Overlap</td>
                        <td>Overlaps all-reduce with backward</td>
                        <td>Overlaps all-gather/reduce-scatter with compute</td>
                        <td>Both achieve good overlap; FSDP requires more careful scheduling</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max Model Size</td>
                        <td>Limited by single GPU memory (approximately 30B at FP16)</td>
                        <td>Limited by aggregate GPU memory (trillions of params)</td>
                        <td>FSDP is the only option for models above approximately 30B parameters</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Gradient Synchronization: All-Reduce Deep Dive
                </h3>
                <p>
                  The all-reduce operation is the heartbeat of data parallelism. Every GPU computes local
                  gradients, and the all-reduce produces the globally averaged gradient on every GPU. The
                  choice of all-reduce algorithm determines communication efficiency:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Communication Volume</th>
                        <th>Latency Steps</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ring All-Reduce</td>
                        <td>2 x (N-1)/N x M</td>
                        <td>2 x (N-1)</td>
                        <td>Large messages (millions of params). Bandwidth-optimal - saturates the network.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tree All-Reduce</td>
                        <td>2 x M x log(N)</td>
                        <td>2 x log(N)</td>
                        <td>Small messages (thousands of params). Latency-optimal - fewer synchronization rounds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recursive Halving-Doubling</td>
                        <td>2 x M</td>
                        <td>2 x log(N)</td>
                        <td>Medium messages. Balances bandwidth and latency. Good for power-of-two GPU counts.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Bucketed all-reduce:</strong>{' '}
                  <TechTooltip techId="pytorch">PyTorch</TechTooltip> DDP and FSDP group small gradient
                  tensors into large buckets (default 25MB) before initiating the all-reduce. This amortizes
                  the per-message latency overhead. Crucially, the all-reduce for bucket K is initiated as
                  soon as all gradients in that bucket are computed, <strong>overlapping with the backward
                  pass of layers that feed into bucket K+1</strong>. This overlap is the key to hiding
                  communication latency.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Gradient Accumulation: Simulating Larger Batch Sizes</strong>
                    <br />
                    When the global batch size is too large for the available GPUs, or when we want to reduce
                    communication frequency, we use gradient accumulation. Instead of synchronizing gradients
                    every micro-step, we accumulate gradients over K micro-steps and synchronize once. This
                    reduces all-reduce frequency by K times, at the cost of K times more memory for accumulated
                    gradients. Typical values: K = 4 to 64, giving effective batch sizes of millions of tokens.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL PARALLELISM ============ */}
          <section id="model-parallelism">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Model Parallelism
                </h2>
                <p>
                  When a model is too large to fit on a single GPU even with FSDP, we split the model
                  itself across GPUs. There are three main strategies, each splitting along a different
                  dimension, and modern systems combine all three.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Tensor Parallelism (TP)
                </h3>
                <p>
                  Tensor parallelism splits individual layers across GPUs. For a transformer&#39;s linear
                  layer with weight matrix W of shape [H, 4H], we split W column-wise across 8 GPUs so
                  each GPU holds a [H, H/2] shard. Each GPU computes its portion of the output, then an
                  all-reduce combines the results.
                </p>
                <p>
                  <strong>Why TP requires NVLink:</strong> Every transformer layer (96 layers in a 175B model)
                  requires 2 all-reduces in the forward pass and 2 in the backward pass. That is 4 x 96 = 384
                  all-reduces per training step. Even with small message sizes (hidden_dim x batch_size x 2 bytes),
                  the sheer number of operations demands the lowest possible latency. NVLink&#39;s 900 GB/s
                  and microsecond latency makes this feasible. InfiniBand&#39;s 50 GB/s would make tensor
                  parallelism 18x slower, destroying throughput.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Tensor Parallelism for a Transformer MLP
# Original: y = GeLU(xW1) * W2  where W1: [H, 4H], W2: [4H, H]
# With TP=8: W1 split column-wise, W2 split row-wise

class TensorParallelMLP:
    def __init__(self, hidden_dim, tp_rank, tp_size):
        # Each GPU holds 1/tp_size of the weights
        shard_dim = 4 * hidden_dim // tp_size
        self.w1_shard = Parameter(torch.randn(hidden_dim, shard_dim))  # [H, 4H/8]
        self.w2_shard = Parameter(torch.randn(shard_dim, hidden_dim))  # [4H/8, H]

    def forward(self, x):
        # Local computation (no communication)
        h = F.gelu(x @ self.w1_shard)     # [B, 4H/8]
        y_local = h @ self.w2_shard        # [B, H]

        # All-reduce to sum partial results across TP group
        # This is where NVLink bandwidth is critical
        y = all_reduce(y_local, op=SUM)    # [B, H] - full output
        return y`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Parallelism (PP)
                </h3>
                <p>
                  Pipeline parallelism splits the model layer-wise: GPU group 0 holds layers 0-23, group 1
                  holds layers 24-47, group 2 holds layers 48-71, and group 3 holds layers 72-95. Each
                  group processes a micro-batch and passes activations to the next group.
                </p>
                <p>
                  <strong>The bubble problem:</strong> In naive pipeline parallelism, GPUs sit idle waiting
                  for activations from the previous stage. With P pipeline stages, the pipeline bubble
                  wastes approximately (P-1)/M of total compute time, where M is the number of micro-batches.
                  With P=4 and M=32, the bubble is approximately 9.4% - acceptable. Increasing M reduces
                  the bubble but increases memory for in-flight activations.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Schedule</th>
                        <th>Bubble Fraction</th>
                        <th>Memory</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPipe</td>
                        <td>(P-1) / M</td>
                        <td>High (stores all micro-batch activations)</td>
                        <td>All forward micro-batches first, then all backward. Simple but memory-hungry.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1F1B (PipeDream)</td>
                        <td>(P-1) / M</td>
                        <td>Lower (only P in-flight micro-batches)</td>
                        <td>Interleaves forward and backward. Limits peak memory to P activations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Interleaved 1F1B</td>
                        <td>(P-1) / (M x V)</td>
                        <td>Moderate</td>
                        <td>Each GPU holds V non-contiguous stage chunks. Reduces bubble by factor V.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Zero Bubble PP</td>
                        <td>Approximately 0%</td>
                        <td>Moderate</td>
                        <td>Splits backward into B and W phases, filling bubbles with W computations. State-of-the-art.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Expert Parallelism (EP) for Mixture-of-Experts
                </h3>
                <p>
                  Mixture-of-Experts (MoE) models like Mixtral and Switch Transformer use sparse activation:
                  each token is routed to only K of N experts (typically K=2, N=64). Expert parallelism
                  places different experts on different GPUs. The challenge is the <strong>all-to-all
                  communication</strong> required to dispatch tokens to the correct expert GPU and gather
                  results back.
                </p>
                <p>
                  <strong>Communication pattern:</strong> Unlike data parallelism (all-reduce = symmetric)
                  or pipeline parallelism (point-to-point = simple), expert parallelism requires all-to-all
                  communication where every GPU sends different data to every other GPU. This is the most
                  communication-intensive pattern and requires careful placement on the network topology.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Combining Parallelism Strategies: 3D Parallelism
                </h3>
                <p>
                  Modern large-scale training uses all three strategies simultaneously, forming a 3D
                  parallelism grid. For example, Meta&#39;s Llama 3 405B training configuration:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Llama 3 405B - 3D Parallelism Configuration
Total GPUs: 16,384 H100s
Tensor Parallel (TP): 8 (within a single DGX node, NVLink)
Pipeline Parallel (PP): 16 (across 16 node groups, InfiniBand)
Data Parallel (DP): 128 (FSDP across remaining dimension)

# Verification: TP x PP x DP = 8 x 16 x 128 = 16,384 GPUs ✓

# Memory per GPU:
# - Parameters: 405B x 2B / (TP x PP) = 405B x 2B / 128 ≈ 6.3 GB
# - Optimizer: 405B x 12B / (TP x PP x DP) = 405B x 12B / 16384 ≈ 297 MB
# - Activations: ~30 GB (with activation checkpointing)
# - Total: ~37 GB per GPU (fits in 80GB H100 with headroom)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>The Placement Rule</strong>
                    <br />
                    The golden rule of 3D parallelism placement: <strong>Tensor parallel within a node
                    (NVLink), pipeline parallel across nearby nodes (InfiniBand, low hop count), data
                    parallel across all remaining nodes (InfiniBand ring).</strong> This maps
                    communication-intensity to bandwidth availability: TP has the most communication and
                    gets the fastest interconnect, DP has the least per-step communication and gets the
                    slowest. Violating this mapping can reduce throughput by 2-5x.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMMUNICATION STRATEGIES ============ */}
          <section id="communication">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Communication Strategies
                </h2>
                <p>
                  Communication is the bottleneck that determines scaling efficiency. The choice of
                  communication library, algorithm, and network hardware directly impacts how many GPUs
                  you can use before communication overhead dominates compute time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  NCCL (NVIDIA Collective Communication Library)
                </h3>
                <p>
                  NCCL is the de facto standard for GPU-to-GPU communication. It provides optimized
                  implementations of collective operations that directly use NVLink, NVSwitch, InfiniBand,
                  and GPUDirect RDMA without involving the CPU or host memory in the data path.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Collective Operation</th>
                        <th>Used By</th>
                        <th>Communication Pattern</th>
                        <th>Volume (N GPUs, M bytes)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All-Reduce</td>
                        <td>DDP gradient sync, TP layer outputs</td>
                        <td>Every GPU contributes, every GPU gets result</td>
                        <td>2 x (N-1)/N x M (ring), approximately 2M</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All-Gather</td>
                        <td>FSDP parameter reconstruction</td>
                        <td>Every GPU shares its shard, every GPU gets full tensor</td>
                        <td>(N-1)/N x M (ring), approximately M</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reduce-Scatter</td>
                        <td>FSDP gradient sharding</td>
                        <td>Reduce + scatter: each GPU gets its shard of the sum</td>
                        <td>(N-1)/N x M (ring), approximately M</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All-to-All</td>
                        <td>MoE expert dispatch</td>
                        <td>Every GPU sends different data to every other GPU</td>
                        <td>N x (M/N) = M per GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Point-to-Point (Send/Recv)</td>
                        <td>Pipeline parallel activation transfer</td>
                        <td>One GPU sends to one specific GPU</td>
                        <td>M (activation tensor size)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Ring All-Reduce: The Workhorse Algorithm
                </h3>
                <p>
                  Ring all-reduce arranges N GPUs in a logical ring. The algorithm proceeds in two phases,
                  each with N-1 steps:
                </p>
                <ul className="inline-list">
                  <li><strong>Reduce-Scatter phase:</strong> Each GPU sends 1/N of its gradient tensor to the next GPU in the ring, which adds it to its own shard. After N-1 steps, each GPU holds the fully reduced sum of one shard.</li>
                  <li><strong>All-Gather phase:</strong> Each GPU sends its fully reduced shard around the ring. After N-1 steps, every GPU has the complete reduced tensor.</li>
                </ul>
                <p>
                  <strong>Bandwidth optimality:</strong> Total data transferred per GPU is 2 x (N-1)/N x M,
                  which approaches 2M as N grows. This is <strong>bandwidth-optimal</strong> - no algorithm
                  can do better. Each link in the ring operates at full bandwidth simultaneously, achieving
                  perfect utilization of the network.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tree All-Reduce: Latency-Optimal for Small Messages
                </h3>
                <p>
                  For small tensors (less than 256KB), ring all-reduce is inefficient because the 2(N-1) latency
                  steps dominate transfer time. Tree all-reduce uses a binary tree topology: reduce up to the
                  root in log(N) steps, then broadcast down in log(N) steps. Total latency: 2 log(N) steps.
                  For N=1024 GPUs, this is 20 steps vs 2046 steps for the ring. NCCL automatically selects
                  the optimal algorithm based on message size.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Network Hardware: InfiniBand and GPUDirect RDMA
                </h3>
                <p>
                  InfiniBand NDR provides 400 Gbps per port with RDMA (Remote Direct Memory Access). RDMA
                  is critical because it allows GPU memory to be read/written directly by a remote GPU
                  without involving the CPU, operating system, or host memory in the data path. The data
                  flow is:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Data Path Comparison</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Traditional TCP/IP Path (slow):
GPU Memory → PCIe → Host Memory → CPU (kernel) → NIC → Network
→ NIC → CPU (kernel) → Host Memory → PCIe → GPU Memory
Latency: ~100+ microseconds, Bandwidth: ~3 GB/s

# GPUDirect RDMA Path (fast):
GPU Memory → NIC (direct via PCIe) → Network → NIC → GPU Memory
Latency: ~1-5 microseconds, Bandwidth: ~50 GB/s
(CPU and host memory completely bypassed)`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Network Topology Matters</strong>
                    <br />
                    A fat-tree InfiniBand network provides full bisection bandwidth - any partition of the
                    cluster into two halves has the same aggregate bandwidth between them. This is critical
                    for all-reduce, where communication patterns are symmetric. A cheaper tree topology (with
                    oversubscription at higher levels) would create bottlenecks when all GPUs communicate
                    simultaneously. At Meta and Google scale, the network alone costs hundreds of millions of
                    dollars, but the alternative (GPUs sitting idle waiting for communication) is even more
                    expensive.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GPU CLUSTER ARCHITECTURE ============ */}
          <section id="gpu-cluster">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖥️</span>
                  GPU Cluster Architecture
                </h2>
                <p>
                  The physical hardware topology is not an implementation detail - it is a fundamental
                  constraint that shapes the entire distributed training strategy. Understanding the
                  hierarchy of interconnects is essential for optimal parallelism placement.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Node Architecture: DGX H100
                </h3>
                <p>
                  The standard building block is the NVIDIA DGX H100 node, containing 8 H100 GPUs
                  connected via NVSwitch:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Specification</th>
                        <th>Design Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPUs per Node</td>
                        <td>8x NVIDIA H100 SXM5</td>
                        <td>Tensor parallelism degree of 8 (one per GPU) is the natural unit</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory</td>
                        <td>80 GB HBM3 per GPU (640 GB per node)</td>
                        <td>Aggregate node memory determines maximum model size per pipeline stage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intra-Node Interconnect</td>
                        <td>NVSwitch: full mesh NVLink, 900 GB/s per GPU</td>
                        <td>All 8 GPUs can communicate at full bandwidth simultaneously. No congestion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Compute</td>
                        <td>990 TFLOPS FP16, 1,979 TFLOPS FP8 per GPU</td>
                        <td>8 GPUs per node = 7.9 PFLOPS FP16 per node</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network NICs</td>
                        <td>8x ConnectX-7 (400Gbps InfiniBand each)</td>
                        <td>One NIC per GPU for GPUDirect RDMA. 3.2 Tbps aggregate per node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Host CPU</td>
                        <td>2x Intel Xeon or AMD EPYC</td>
                        <td>Data loading and preprocessing only. Not involved in training compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Storage</td>
                        <td>8x 3.84 TB NVMe SSD</td>
                        <td>Caches training data locally. Prefetching from S3 to local SSD hides I/O latency.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cluster Network Fabric
                </h3>
                <p>
                  The inter-node network is a multi-tier InfiniBand fat-tree. For a 10,000 GPU cluster
                  (1,250 nodes), the network fabric consists of:
                </p>
                <ul className="inline-list">
                  <li><strong>Leaf switches:</strong> Each connects approximately 32 nodes. With 1,250 nodes, approximately 40 leaf switches are needed. Each leaf provides full line-rate bandwidth to its nodes.</li>
                  <li><strong>Spine switches:</strong> Connect all leaf switches with full bisection bandwidth. This means the aggregate bandwidth between any two halves of the cluster equals the aggregate bandwidth within each half.</li>
                  <li><strong>Rail-optimized topology:</strong> An alternative where each GPU index (0-7) across all nodes forms a separate &#34;rail&#34; network. GPU 0 on node 1 connects only to GPU 0 on other nodes via its dedicated network. This simplifies wiring and reduces switch cost by 8x compared to a single monolithic fabric.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Bandwidth Hierarchy
                </h3>
                <p>
                  The bandwidth decreases dramatically as we move from intra-GPU to inter-node communication.
                  This hierarchy dictates parallelism placement:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Interconnect Level</th>
                        <th>Technology</th>
                        <th>Bandwidth</th>
                        <th>Latency</th>
                        <th>Parallelism Placed Here</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intra-GPU (HBM)</td>
                        <td>HBM3</td>
                        <td>3.35 TB/s</td>
                        <td>Nanoseconds</td>
                        <td>Operator-level compute</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intra-Node GPU-to-GPU</td>
                        <td>NVLink via NVSwitch</td>
                        <td>900 GB/s</td>
                        <td>Microseconds</td>
                        <td>Tensor Parallelism (TP)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inter-Node (same rack)</td>
                        <td>InfiniBand NDR</td>
                        <td>50 GB/s per GPU</td>
                        <td>5-10 microseconds</td>
                        <td>Pipeline Parallelism (PP)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inter-Node (cross rack)</td>
                        <td>InfiniBand via spine</td>
                        <td>50 GB/s per GPU</td>
                        <td>10-20 microseconds</td>
                        <td>Data Parallelism (DP/FSDP)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-DC (if applicable)</td>
                        <td>DWDM Optical</td>
                        <td>1-10 GB/s</td>
                        <td>Milliseconds</td>
                        <td>Not used for training (too slow)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The 18x Rule</strong>
                    <br />
                    NVLink is approximately 18x faster than InfiniBand (900 vs 50 GB/s). This single ratio
                    explains why tensor parallelism (high communication per layer) is placed within nodes
                    while data parallelism (lower communication per step, amortized over many layers) is
                    placed across nodes. If NVLink and InfiniBand had the same bandwidth, we would not
                    need this tiered placement strategy at all.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FAULT TOLERANCE & CHECKPOINTING ============ */}
          <section id="fault-tolerance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Fault Tolerance and Checkpointing
                </h2>
                <p>
                  At 10,000 GPU scale, hardware failures are not exceptions - they are the normal operating
                  condition. The mean time between failures (MTBF) for a cluster of N GPUs is approximately
                  (single GPU MTBF) / N. With individual GPU MTBF of approximately 20,000 hours and 10,000
                  GPUs, the cluster MTBF is approximately 2 hours. A training run lasting 2 weeks will
                  experience approximately 168 failures.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Checkpointing Strategy
                </h3>
                <p>
                  Checkpointing saves the complete training state to durable storage at regular intervals.
                  Upon failure, training resumes from the latest checkpoint instead of starting over. The
                  key design decisions:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Design Choice</th>
                        <th>Decision</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Frequency</td>
                        <td>Every 10-30 minutes</td>
                        <td>With 2-hour MTBF, checkpointing every 30 min loses at most 30 min of work per failure. More frequent checkpoints waste training time on I/O. The optimal frequency minimizes total wasted time: checkpoint_time + (0.5 x checkpoint_interval x failure_rate).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Format</td>
                        <td>Distributed sharded (each GPU saves its shard)</td>
                        <td>A 2.5TB checkpoint cannot be gathered to a single node (out of memory). Each GPU writes its local shard (approximately 250MB) to <TechTooltip techId="s3">S3</TechTooltip> in parallel. Aggregate write bandwidth: 10,000 GPUs x 1 GB/s = 10 TB/s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Backend</td>
                        <td>S3 / GCS with parallel multipart uploads</td>
                        <td>Must handle 10,000 concurrent writers. S3 scales to millions of requests/second. Local SSD is faster but not durable across node failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async Checkpointing</td>
                        <td>Copy state to CPU memory, write to S3 in background</td>
                        <td>Synchronous checkpointing blocks training for the duration of the write. Async checkpointing copies GPU state to host memory (fast, approximately 2 seconds for 250MB), then writes to S3 in the background while training continues on the next step.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Elastic Training
                </h3>
                <p>
                  Elastic training allows the job to continue with a different number of GPUs than it
                  started with. When a GPU or node fails:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Failure Detection (seconds)',
                      desc: 'NCCL timeout detects that a GPU is unresponsive. The health monitor (watching GPU heartbeats, ECC error counts, and NVLink status) may detect the failure even before NCCL times out via predictive signals like rising uncorrectable ECC errors.',
                    },
                    {
                      title: 'Graceful Degradation (seconds)',
                      desc: 'The elastic controller removes the failed GPU from the process group. The data-parallel degree decreases by 1 (or more if a full node fails). The remaining GPUs redistribute data shards and adjust the effective batch size proportionally.',
                    },
                    {
                      title: 'State Resharding (seconds to minutes)',
                      desc: 'If using FSDP, the model state must be resharded across the new GPU count. Each GPU\'s shard size increases slightly. If the failed GPU held a pipeline stage, that stage must be reassigned to another GPU, which requires reloading that stage\'s parameters from the latest checkpoint.',
                    },
                    {
                      title: 'Training Resumes (total: 1-5 minutes)',
                      desc: 'Training continues with N-1 GPUs. The replacement node is provisioned and initialized in the background. When ready, it joins the process group, and the cluster returns to full capacity. Total downtime: 1-5 minutes instead of 30+ minutes for a full restart from checkpoint.',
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
                  Preemption Handling
                </h3>
                <p>
                  In multi-tenant clusters, high-priority jobs can preempt lower-priority jobs. The
                  preempted job must save its state quickly and release GPUs. When GPUs become available
                  again, the job resumes from its checkpoint. This requires:
                </p>
                <ul className="inline-list">
                  <li><strong>Fast checkpointing:</strong> When a preemption signal arrives, the job has a grace period (typically 30-60 seconds) to save state. Async checkpointing must complete within this window, or work since the last checkpoint is lost.</li>
                  <li><strong>Priority-aware scheduling:</strong> The scheduler implements priority queues. Pre-training jobs (critical, expensive) preempt fine-tuning jobs (cheaper, faster to restart). Within the same priority, FIFO ordering prevents starvation.</li>
                  <li><strong>Resource quotas:</strong> Each team gets a guaranteed GPU quota that cannot be preempted, plus an opportunistic allocation that can be preempted when higher-priority demand arrives.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Goodput: The True Efficiency Metric</strong>
                    <br />
                    <strong>Goodput</strong> is the fraction of total GPU time spent on useful training
                    computation (as opposed to checkpointing, recovery, pipeline bubbles, or communication
                    overhead). Meta reported approximately 90% goodput on their 16K GPU Llama 3 training run,
                    meaning 10% of GPU-hours were lost to failures, restarts, and overhead. At $2/GPU-hour,
                    a 14-day training run on 16K GPUs costs approximately $5.4M. 10% waste is $540K. Every
                    percentage point of goodput improvement saves approximately $54K per run.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING EFFICIENCY ============ */}
          <section id="training-efficiency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Training Efficiency
                </h2>
                <p>
                  Raw GPU FLOPS are meaningless without high utilization. The gap between theoretical peak
                  performance and actual training throughput is determined by three optimization techniques:
                  mixed precision, gradient accumulation, and activation checkpointing.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Mixed Precision Training (FP16/BF16)
                </h3>
                <p>
                  Mixed precision training stores model weights and computes forward/backward passes in
                  half precision (FP16 or BF16), while maintaining a master copy of weights in FP32 for
                  the optimizer update. This provides three benefits:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Benefit</th>
                        <th>Magnitude</th>
                        <th>Explanation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2x Compute Throughput</td>
                        <td>H100: 990 vs 495 TFLOPS</td>
                        <td>FP16 Tensor Cores process 2x more operations per cycle than FP32 CUDA cores. Same hardware, double the throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2x Memory Savings</td>
                        <td>175B params: 350GB vs 700GB</td>
                        <td>Half the bytes per parameter means the model fits in half the memory, enabling larger batch sizes or fewer GPUs for model parallelism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2x Communication Reduction</td>
                        <td>All-reduce volume halved</td>
                        <td>Gradients are synchronized in FP16, halving the communication volume. For bandwidth-bound all-reduce, this doubles effective throughput.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>BF16 vs FP16:</strong> BF16 (Brain Floating Point) has the same exponent range as
                  FP32 (8 bits) with reduced mantissa (7 bits vs 23). FP16 has a smaller exponent (5 bits),
                  risking overflow/underflow for large gradients. BF16 is preferred for training because it
                  eliminates the need for loss scaling that FP16 requires. H100 supports both at the same
                  throughput.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Gradient Accumulation
                </h3>
                <p>
                  Gradient accumulation simulates a larger effective batch size by accumulating gradients
                  over multiple micro-batches before performing the optimizer step and gradient synchronization.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Gradient Accumulation Example
accumulation_steps = 16
optimizer.zero_grad()

for i, micro_batch in enumerate(dataloader):
    loss = model(micro_batch) / accumulation_steps  # Scale loss
    loss.backward()  # Accumulate gradients locally (no sync)

    if (i + 1) % accumulation_steps == 0:
        # Only synchronize after K micro-batches
        # All-reduce happens here (once every 16 micro-batches)
        optimizer.step()
        optimizer.zero_grad()

# Effective batch size = micro_batch_size x DP_degree x accumulation_steps
# Example: 4 x 256 x 16 = 16,384 sequences per optimizer step`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Why this matters:</strong> Large language models require large batch sizes for
                  stable training (typically 1M-4M tokens per step). With 256 data-parallel GPUs and
                  micro-batch size of 4 sequences (2048 tokens each), the batch size is 256 x 4 x 2048
                  = 2.1M tokens. With gradient accumulation of 2, it becomes 4.2M tokens. Crucially,
                  all-reduce happens once every 2 steps instead of every step, reducing communication
                  overhead by 50%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Activation Checkpointing (Gradient Checkpointing)
                </h3>
                <p>
                  During the forward pass, intermediate activations must be stored for the backward pass.
                  For a transformer with L layers, this requires O(L x B x S x H) memory, which can reach
                  60-100GB per GPU for large models. Activation checkpointing trades compute for memory:
                </p>
                <ul className="inline-list">
                  <li><strong>Without checkpointing:</strong> Store all activations. Memory: O(L). Compute: 1x forward + 1x backward.</li>
                  <li><strong>Full checkpointing:</strong> Store only input activations at each layer boundary. During backward, recompute the forward pass for each layer. Memory: O(1). Compute: 1x forward + 1x recompute + 1x backward = approximately 33% more compute.</li>
                  <li><strong>Selective checkpointing:</strong> Only checkpoint every K-th layer. Memory: O(L/K). Compute: K/(K+1) recompute overhead. K=3 gives 75% memory reduction with 25% compute overhead. This is the sweet spot used in practice.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model FLOPS Utilization (MFU)
                </h3>
                <p>
                  MFU is the gold standard metric for training efficiency. It measures the ratio of actual
                  training throughput to theoretical peak hardware throughput:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`MFU = (Actual Model FLOPS) / (Peak Hardware FLOPS)

Example for Llama 3 405B on 16,384 H100s:
- Peak: 16,384 x 990 TFLOPS = 16.22 exaFLOPS
- Achieved MFU: ~38-43% (reported by Meta)
- Actual throughput: ~6.2-7.0 exaFLOPS
- Tokens/sec: ~7,000-8,000 tokens/sec/GPU

Where does the other 57-62% go?
- Communication overhead: ~15-20%
- Pipeline bubble: ~5-10%
- Activation recomputation: ~10-15%
- Memory bandwidth limitation: ~10-15%
- Kernel launch overhead: ~5%`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>MFU Benchmarks</strong>
                    <br />
                    State-of-the-art MFU varies by model size and GPU count. Typical ranges: 40-55% for
                    large models (100B+) on 1000+ GPUs, and 55-65% for medium models (7-70B) on 64-256
                    GPUs. Higher MFU is achievable at smaller scale because communication overhead is lower.
                    An MFU below 35% at any scale indicates a significant bottleneck that should be
                    investigated - likely suboptimal parallelism placement, network congestion, or
                    unbalanced pipeline stages.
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
                  The training infrastructure exposes APIs for job submission, monitoring, and management.
                  These APIs are consumed by ML engineers, automated pipelines, and the monitoring system.
                  We use <TechTooltip techId="grpc">gRPC</TechTooltip> for internal service communication
                  and REST for external-facing endpoints.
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
                        <td><code>/api/v1/jobs</code></td>
                        <td>Submit a training job</td>
                        <td>Accepts model config, dataset path, parallelism strategy, and GPU count. Returns a job ID immediately. The job is queued for scheduling asynchronously.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/jobs/&#123;id&#125;/status</code></td>
                        <td>Get job status and metrics</td>
                        <td>Returns current state (queued/running/failed/completed), training step, loss, throughput (tokens/sec), GPU utilization, and estimated time remaining.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/jobs/&#123;id&#125;/checkpoint</code></td>
                        <td>Trigger manual checkpoint</td>
                        <td>Forces an immediate checkpoint save. Used before planned maintenance or before manually stopping a job. Async - returns immediately.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/jobs/&#123;id&#125;/scale</code></td>
                        <td>Resize GPU allocation</td>
                        <td>Elastic scaling: increase or decrease GPU count. The job reshards model state and adjusts data-parallel degree without restarting from checkpoint.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/cluster/health</code></td>
                        <td>Get cluster health overview</td>
                        <td>Returns GPU counts (total, healthy, allocated, idle), network health, recent failures, and aggregate utilization. Powers the <TechTooltip techId="grafana">Grafana</TechTooltip> dashboard.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/jobs/&#123;id&#125;/logs</code></td>
                        <td>Stream training logs</td>
                        <td>WebSocket endpoint streaming real-time training logs from all ranks. Supports filtering by rank (e.g., rank 0 only for loss logging).</td>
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
  "job_name": "llama-405b-pretrain-v3",
  "model": {
    "config_path": "s3://models/llama-405b/config.json",
    "code_path": "s3://models/llama-405b/model.py",
    "num_parameters": "405B"
  },
  "dataset": {
    "path": "s3://datasets/redpajama-v2/tokenized/",
    "total_tokens": "15T",
    "sequence_length": 8192
  },
  "parallelism": {
    "tensor_parallel": 8,
    "pipeline_parallel": 16,
    "data_parallel": 128,
    "total_gpus": 16384
  },
  "training": {
    "precision": "bf16",
    "optimizer": "AdamW",
    "learning_rate": 1.5e-4,
    "global_batch_size": 4194304,
    "gradient_accumulation_steps": 4,
    "max_steps": 500000,
    "activation_checkpointing": true
  },
  "fault_tolerance": {
    "checkpoint_interval_minutes": 15,
    "checkpoint_path": "s3://checkpoints/llama-405b-v3/",
    "elastic_training": true,
    "max_restarts": 1000
  },
  "priority": "critical",
  "team": "foundation-models"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Gang Scheduling in the API</strong>
                    <br />
                    The &#34;total_gpus: 16384&#34; in the job spec means the scheduler must allocate all 16,384
                    GPUs simultaneously before the job can start. If only 16,000 are available, the job waits.
                    This is gang scheduling, and it is mandatory for distributed training because all GPUs
                    must participate in every training step. Partial allocation would leave some GPUs idle
                    and others blocked on synchronization barriers. The trade-off is that large jobs may
                    wait in the queue longer, but this is handled by priority and preemption policies.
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
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every distributed training system encounters bottlenecks. The key is to identify them
                  before they occur and design mitigations into the architecture. Here are the most
                  critical bottlenecks and their solutions.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Symptom</th>
                        <th>Mitigation</th>
                        <th>What Happens If Unmitigated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>All-Reduce Straggler</td>
                        <td>One slow GPU causes all 10,000 GPUs to wait at the synchronization barrier</td>
                        <td>Monitor per-GPU step times via <TechTooltip techId="prometheus">Prometheus</TechTooltip>. Replace stragglers proactively. Use async all-reduce with bounded staleness for non-critical gradients.</td>
                        <td>Throughput drops by 50%+ because 9,999 GPUs idle while waiting for 1 slow GPU. Equivalent to wasting $50K/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InfiniBand Congestion</td>
                        <td>All-reduce time spikes during gradient synchronization. Network utilization appears low (adaptive routing underperforming).</td>
                        <td>Use rail-optimized topology. Enable adaptive routing at the switch level. Separate TP traffic (NVLink) from DP traffic (InfiniBand rails).</td>
                        <td>Communication overhead exceeds 30% of step time. Scaling efficiency drops below 70%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Loading Starvation</td>
                        <td>GPUs idle between steps waiting for the next batch. GPU utilization has periodic drops to 0%.</td>
                        <td>Multi-threaded prefetching from <TechTooltip techId="s3">S3</TechTooltip> to local NVMe SSD. Overlap data loading with computation. Use at least 4 DataLoader workers per GPU.</td>
                        <td>GPU idle time of 10-30%, directly reducing MFU and extending training duration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint I/O Blocking</td>
                        <td>Training pauses during checkpoint save. Step time spikes every N minutes.</td>
                        <td>Async checkpointing: copy state to CPU memory (fast), then write to S3 in background thread while GPU continues training.</td>
                        <td>With synchronous 5-minute checkpoints every 15 minutes, 25% of training time is wasted on I/O.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Bubble</td>
                        <td>GPU utilization is consistently below expected MFU. First and last pipeline stages have lower utilization.</td>
                        <td>Use interleaved 1F1B schedule. Increase micro-batch count (M much greater than P). Investigate Zero Bubble PP schedules.</td>
                        <td>With P=16 and M=16, bubble fraction is 48%. Halving effective throughput of 16,384 GPUs wastes $100K+/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Fragmentation</td>
                        <td>Out-of-memory errors despite sufficient aggregate free memory. Allocation failures on large tensor requests.</td>
                        <td>Use <TechTooltip techId="pytorch">PyTorch</TechTooltip> memory pool with expandable segments. Pre-allocate all large tensors during initialization. Avoid dynamic allocation during training loop.</td>
                        <td>Sporadic OOM crashes that corrupt training runs and trigger expensive restarts from checkpoint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thermal Throttling</td>
                        <td>GPU clock speeds drop under sustained load. Throughput degrades gradually over hours.</td>
                        <td>Monitor GPU temperature via NVML. Ensure data center cooling is rated for sustained full-load GPU operation. Set power limits slightly below maximum to prevent throttling.</td>
                        <td>Throughput drops by 10-20% as GPUs throttle from 2.1 GHz to 1.5 GHz. Performance becomes inconsistent.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have worked with real distributed
                    systems. Say: &#34;The biggest risk at 10,000 GPU scale is the straggler problem - a
                    single slow GPU blocks all others at the all-reduce barrier. Here&#39;s how I&#39;d detect
                    and mitigate it...&#34; This instantly signals senior-level thinking and practical
                    experience with distributed training at scale.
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
                  Every architectural decision in distributed training is a trade-off between compute,
                  memory, and communication. The mark of a senior ML infrastructure engineer is being able
                  to <strong>articulate what you gain, what you lose, and why the trade-off is justified</strong>
                  given the specific model and hardware.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&#39;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FSDP over DDP</td>
                        <td>N times memory reduction, enabling models that do not fit on one GPU</td>
                        <td>1.5x communication overhead (all-gather + reduce-scatter vs all-reduce)</td>
                        <td>Without FSDP, models over approximately 30B parameters cannot be trained. The 50% communication increase is hidden by compute/communication overlap in practice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Activation Checkpointing</td>
                        <td>10x activation memory reduction (full checkpointing)</td>
                        <td>33% more compute (recomputing forward pass during backward)</td>
                        <td>Memory is the binding constraint. Without activation checkpointing, batch size shrinks, reducing GPU utilization more than the 33% recompute cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BF16 over FP32</td>
                        <td>2x compute throughput, 2x memory savings, 2x communication reduction</td>
                        <td>Reduced numerical precision (7 vs 23 mantissa bits)</td>
                        <td>Empirically, BF16 training converges to the same final loss as FP32 for transformer models. The 6x combined efficiency gain is too large to ignore.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Parallelism</td>
                        <td>Reduces per-GPU memory for model parameters by PP factor</td>
                        <td>Pipeline bubble wastes (P-1)/M of compute time</td>
                        <td>For trillion-parameter models, even TP=8 within a node is insufficient to fit the model. PP bridges the gap between single-node and full-cluster memory. The bubble cost is reduced to under 5% with interleaved schedules.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous SGD over Async</td>
                        <td>Deterministic convergence, well-understood theory, easier debugging</td>
                        <td>Straggler problem - all GPUs wait for the slowest one</td>
                        <td>Async SGD (e.g., Hogwild) introduces gradient staleness that can destabilize training at scale. The predictability of synchronous training is worth the straggler mitigation cost. Most state-of-the-art models use synchronous training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InfiniBand over Ethernet</td>
                        <td>16x bandwidth (50 vs 3 GB/s), RDMA bypasses kernel stack</td>
                        <td>5-10x higher cost per port, specialized hardware and expertise</td>
                        <td>At 10,000 GPUs, Ethernet makes all-reduce take 117s (communication-bound). InfiniBand reduces this to 7s (compute-bound). The network pays for itself by avoiding GPU idle time: 110s of idle time on 10,000 GPUs at $2/GPU-hr costs $0.61 per step. Over millions of steps, this dwarfs the InfiniBand hardware cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frequent Checkpointing (every 15 min)</td>
                        <td>Maximum 15 min of work lost per failure</td>
                        <td>I/O overhead (2-5% of training time for async checkpointing)</td>
                        <td>With MTBF of 2 hours, rare checkpoints (every 2 hours) risk losing 2 hours of work per failure. The expected waste from infrequent checkpointing (60 min per failure x 12 failures/day = 12 GPU-hours/day per GPU) far exceeds the cost of frequent checkpoint I/O.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elastic Training</td>
                        <td>Continuous training during failures, 1-5 min recovery vs 30+ min</td>
                        <td>Implementation complexity, batch size fluctuations, learning rate adjustments</td>
                        <td>On a 10,000 GPU cluster with 2-hour MTBF, rigid (non-elastic) training loses approximately 25% of GPU-hours to restarts. Elastic training reduces this to under 5%. At $2/GPU-hr, this saves approximately $840K per week.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Scaling Efficiency Cliff</strong>
                    <br />
                    Scaling efficiency does not degrade linearly - it hits a cliff. At some GPU count, adding
                    more GPUs actually decreases total throughput because communication overhead exceeds the
                    additional compute. For a given model size and hardware, there exists an optimal GPU count.
                    For Llama 3 405B, Meta found that 16,384 H100s was near-optimal. Doubling to 32,768 GPUs
                    would roughly halve per-GPU efficiency (since the data-parallel degree doubles and so does
                    all-reduce communication), resulting in only approximately 1.3x total speedup for 2x the
                    hardware cost. Understanding this diminishing return is critical for infrastructure
                    planning and cost optimization.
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
                  <li><span>1.</span>&#34;The Llama 3 Herd of Models&#34; - Meta AI (2024). Details on training 405B on 16,384 H100 GPUs.</li>
                  <li><span>2.</span>&#34;Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism&#34; - NVIDIA (2020). Foundational work on tensor and pipeline parallelism.</li>
                  <li><span>3.</span>&#34;ZeRO: Memory Optimizations Toward Training Trillion Parameter Models&#34; - Microsoft DeepSpeed (2020). The ideas behind FSDP.</li>
                  <li><span>4.</span>&#34;PyTorch FSDP: Experiences on Scaling Fully Sharded Data Parallel&#34; - Meta (2023). Production-grade implementation of ZeRO concepts.</li>
                  <li><span>5.</span>&#34;Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM&#34; - NVIDIA (2021). 3D parallelism at scale.</li>
                  <li><span>6.</span>&#34;PaLM: Scaling Language Modeling with Pathways&#34; - Google (2022). Training at 6144 TPU v4 scale.</li>
                  <li><span>7.</span>&#34;Switch Transformers: Scaling to Trillion Parameter Models&#34; - Google (2022). Expert parallelism for MoE models.</li>
                  <li><span>8.</span>&#34;GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism&#34; - Google (2019). Pipeline parallel scheduling.</li>
                  <li><span>9.</span>&#34;NCCL: Optimized Communication Primitives for NVIDIA GPUs&#34; - NVIDIA. Collective communication algorithms.</li>
                  <li><span>10.</span>&#34;Designing Data-Intensive Applications&#34; by Martin Kleppmann (O&#39;Reilly) - Chapters on replication, partitioning, and distributed systems fundamentals.</li>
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
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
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

export default DistributedTrainingInfra;
