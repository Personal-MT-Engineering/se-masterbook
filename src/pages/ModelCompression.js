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
  { id: 'quantization', label: 'Quantization Techniques' },
  { id: 'pruning', label: 'Pruning Strategies' },
  { id: 'distillation', label: 'Knowledge Distillation' },
  { id: 'compilation', label: 'Model Compilation & Hardware' },
  { id: 'benchmarking', label: 'Benchmarking & Quality Validation' },
  { id: 'automated-pipeline', label: 'Automated Optimization Pipeline' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ModelCompression() {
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
            <h1 className="problem-detail__title">Design a Model Compression & Optimization Pipeline</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 NVIDIA, Google, Apple, Qualcomm, Meta</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--architecture">Architecture</span>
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
                    <span className="summary-box__item-value">Design an end-to-end pipeline that compresses large ML models for efficient deployment on diverse hardware targets</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100+ models per day, 10B+ parameter models, targets from cloud GPUs to mobile NPUs</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Accuracy preservation during compression, hardware-specific optimization, automated Pareto-optimal search</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PyTorch, TensorRT, ONNX Runtime, Kubernetes, S3, Kafka, Prometheus</span>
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
                  Modern deep learning models have grown to extraordinary sizes. GPT-4 class models exceed
                  1 trillion parameters. Vision transformers routinely surpass 600 million parameters.
                  Diffusion models for image generation demand 10+ GB of GPU memory. While these models
                  achieve remarkable accuracy, deploying them in production environments — especially at
                  the edge — presents severe challenges in latency, memory footprint, power consumption,
                  and cost.
                </p>
                <p>
                  A <strong>Model Compression and Optimization Pipeline</strong> is the system that takes a
                  trained model and produces a smaller, faster version that meets deployment constraints
                  while preserving as much accuracy as possible. This is not a single technique but an
                  orchestrated pipeline combining quantization, pruning, knowledge distillation, and
                  hardware-specific compilation into a coherent, automated workflow.
                </p>
                <p>
                  Companies like NVIDIA, Google, Apple, and Qualcomm invest heavily in these pipelines.
                  NVIDIA's TensorRT can achieve <strong>2-6x inference speedups</strong> through INT8 quantization.
                  Apple's Core ML tools compress models to run on the Neural Engine in iPhones.
                  Google's TFLite pipeline compresses models for billions of Android devices. The
                  difference between a well-compressed model and a naive deployment can mean the
                  difference between 5ms and 50ms inference latency — a 10x factor that directly
                  impacts user experience and infrastructure cost.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests your understanding of the intersection between ML theory and
                    systems engineering. Interviewers want to see that you understand not just what
                    quantization does to weights, but how to build a production pipeline that applies
                    it reliably across hundreds of models with quality guarantees.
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
                  mental model a senior engineer or interviewer expects you to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Operations
                </h3>
                <p>
                  Before thinking about tools or infrastructure, ask: <strong>what does this pipeline
                  actually do?</strong> Strip away the buzzwords and reduce it to fundamental operations.
                  A model compression pipeline, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Analyze:</strong> Profile the input model to understand its architecture, parameter distribution, layer sensitivity, and current performance characteristics.</li>
                  <li><strong>Compress:</strong> Apply one or more compression techniques (quantization, pruning, distillation) to reduce model size and computational cost.</li>
                  <li><strong>Compile:</strong> Transform the compressed model into a hardware-optimized binary (TensorRT engine, Core ML model, TFLite flatbuffer) for the target deployment environment.</li>
                  <li><strong>Validate:</strong> Measure the compressed model against the original on accuracy, latency, throughput, and memory, ensuring it meets deployment requirements.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: the pipeline is <strong>inherently sequential
                  with feedback loops</strong>. Compression depends on analysis. Compilation depends on
                  compression. Validation feeds back into compression parameter tuning. This is not a
                  simple ETL pipeline — it is an iterative optimization loop.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you frame this as "an iterative optimization loop with
                    feedback, not a linear pipeline," they know you understand the real complexity.
                    Most candidates draw a simple left-to-right flow and miss the iterative nature entirely.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of this pipeline are equally difficult. Ranking by complexity tells us
                  where to invest design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy-Preserving Quantization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Reducing from FP32 to INT8 loses 24 bits of precision per weight. Naive quantization of a 7B LLM can drop accuracy by 5-15%. Techniques like GPTQ and AWQ exist but require per-model calibration and careful layer sensitivity analysis.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Automated Optimization Search</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>The search space is combinatorial: each layer can have different bit widths, pruning ratios, and distillation targets. A 100-layer model has 100^3 possible configurations. Finding the Pareto-optimal point requires intelligent search, not brute force.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hardware-Specific Compilation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Different hardware has different compute primitives. NVIDIA GPUs excel at INT8 tensor cores. Apple Neural Engine prefers 8-bit symmetric quantization. Qualcomm Hexagon DSPs have unique tiling constraints. One size does not fit all.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Validation at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Running full evaluation benchmarks on every compressed variant is expensive. A single LLM evaluation on MMLU takes hours. Need smart sampling and early stopping to make validation tractable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Managing GPU resources, handling failures, retrying, and tracking lineage across compression stages. Solved by existing orchestration tools but requires careful design.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage and Versioning</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Large files but well-understood problem. S3 with metadata in a database. DVC or MLflow handles versioning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Accuracy-preserving quantization and automated search are
                  the hardest problems. A pipeline that naively quantizes everything to INT8 is easy
                  to build but will produce unusable models. The intelligence of the pipeline is in
                  knowing <em>how much</em> to compress <em>which layers</em> for <em>which hardware</em>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology choices. We calculate requirements and let them
                  force our decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>100+ model compression jobs per day</strong> — Each job involves loading a
                    multi-GB model, running calibration data, and executing compression. A single GPU
                    server cannot handle this concurrently. We need a distributed job scheduler.
                  </li>
                  <li>
                    <strong>Models up to 70B parameters (140 GB in FP16)</strong> — A single A100 GPU has
                    80 GB VRAM. Loading, compressing, and validating a 70B model requires multi-GPU
                    or model-parallel strategies even for the compression step itself.
                  </li>
                  <li>
                    <strong>5+ target hardware platforms</strong> — Each model must be compiled for NVIDIA
                    GPU (TensorRT), CPU (ONNX Runtime), Apple Neural Engine (Core ML), Qualcomm NPU
                    (QNN), and Edge TPU (TFLite). That is 5x the compilation and validation work.
                  </li>
                  <li>
                    <strong>Sub-1% accuracy degradation requirement</strong> — Business-critical models
                    cannot sacrifice accuracy. This rules out aggressive one-shot quantization and
                    mandates calibration-based approaches with validation gates.
                  </li>
                  <li>
                    <strong>Compressed model artifacts: 500 GB to 5 TB per day</strong> — Multiple
                    variants per model, multiple hardware targets. Need scalable object storage with
                    lifecycle management.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We
                    use <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for job orchestration
                    not because it is trendy, but because we need to schedule GPU jobs across a
                    heterogeneous cluster with auto-scaling — something a simple cron job cannot do.
                    The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the Pipeline Architecture
                </h3>
                <p>
                  Now we can reason about the overall architecture. We have three broad approaches:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Script-Based (Manual)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Running compression scripts manually does not scale to 100+ models/day. No reproducibility, no lineage tracking, no automated quality gates. Fine for research, not for production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic Pipeline</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>A single service that handles all stages. Simpler to build but cannot scale stages independently. Quantization needs GPU; validation needs GPU; compilation needs specific hardware SDKs. Coupling them wastes resources.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservice Pipeline with DAG Orchestration</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each stage (analysis, quantization, pruning, distillation, compilation, validation) is an independent service. A DAG orchestrator manages dependencies and retries. Each stage scales independently with appropriate hardware.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The microservice pipeline with DAG orchestration is chosen
                  because different stages have fundamentally different resource profiles. Quantization
                  calibration needs GPUs with large VRAM. Pruning fine-tuning needs multi-GPU training
                  setups. Compilation needs specific SDKs installed (TensorRT, Core ML tools). Validation
                  needs both GPU and CPU resources plus benchmark datasets. Running all of these on the
                  same node would waste expensive GPU time on CPU-bound compilation steps.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <p>
                  The design process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the pipeline stages, data stores, and orchestration layer. Identify the flow from input model to deployed artifact. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive Quantization (Hardest Component)',
                      desc: 'Zoom into quantization techniques: PTQ vs QAT, symmetric vs asymmetric, per-tensor vs per-channel, GPTQ, AWQ, and mixed-precision search. This is where you demonstrate depth.',
                    },
                    {
                      title: 'Design the Automated Search',
                      desc: 'Define how the system explores the compression configuration space. Bayesian optimization, evolutionary search, or reinforcement learning for finding Pareto-optimal accuracy-latency points.',
                    },
                    {
                      title: 'Hardware Compilation Deep-Dive',
                      desc: 'Define how compressed models are transformed into hardware-specific binaries. TensorRT for NVIDIA, XLA for TPU, ONNX Runtime for CPU, Core ML for Apple silicon.',
                    },
                    {
                      title: 'Validate with Concrete Numbers',
                      desc: 'Go back to the numbers. How much GPU time does quantization calibration take? How large are the model artifacts? Do our storage and compute estimates hold up? Numbers catch wishful thinking.',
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
                    Many candidates describe quantization or pruning in isolation without explaining
                    how they fit into a production system. The interviewer is not testing your knowledge
                    of INT8 arithmetic — they are testing whether you can build a reliable, scalable
                    pipeline that applies these techniques with quality guarantees at scale.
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
                      <li>Accept trained models in common formats (PyTorch, TensorFlow SavedModel, ONNX)</li>
                      <li>Apply quantization (INT8, INT4, FP16, mixed precision) with calibration</li>
                      <li>Apply structured and unstructured pruning with fine-tuning</li>
                      <li>Perform knowledge distillation from teacher to student models</li>
                      <li>Compile optimized models for target hardware (GPU, CPU, NPU, Edge TPU)</li>
                      <li>Run automated quality validation against accuracy thresholds</li>
                      <li>Support automated search for optimal compression configurations</li>
                      <li>Track lineage from original model to every compressed variant</li>
                      <li>Provide Pareto frontier visualization of accuracy vs. latency vs. model size</li>
                      <li>Support rollback to any previous model version</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Process 100+ compression jobs per day</li>
                      <li>Handle models up to 70B parameters (140 GB in FP16)</li>
                      <li>End-to-end pipeline completion within 4 hours for typical models</li>
                      <li>Accuracy degradation must not exceed configurable threshold (default: 1%)</li>
                      <li>Support 5+ hardware compilation targets</li>
                      <li>Pipeline must be reproducible (same input yields same output)</li>
                      <li>99.9% pipeline reliability (failed jobs auto-retry with checkpointing)</li>
                      <li>Full audit trail for model governance and compliance</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Accuracy degradation must not exceed 1%"</strong> — This single constraint
                    eliminates naive approaches. You cannot simply quantize every layer to INT4 and hope
                    for the best. The pipeline must include calibration, per-layer sensitivity analysis,
                    and automated quality gates that reject compressed models failing the threshold.
                    <br /><br />
                    <strong>"Handle models up to 70B parameters"</strong> — A 70B model in FP16 is 140 GB.
                    No single GPU holds this. The compression pipeline itself must support model
                    parallelism or offloading strategies just to load the model for quantization.
                    This rules out naive single-GPU tooling.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the compression pipeline itself: quantization, pruning,
                    distillation, compilation, and validation. We do not cover model training, data
                    preparation, or serving infrastructure in detail, though we note how the pipeline
                    integrates with these systems.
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
                    <div className="estimation-card__value">100+</div>
                    <div className="estimation-card__label">Jobs / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">70B</div>
                    <div className="estimation-card__label">Max Parameters</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5+</div>
                    <div className="estimation-card__label">Hardware Targets</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2-6x</div>
                    <div className="estimation-card__label">Inference Speedup</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Hours / Day</td>
                        <td>100 jobs x 2-8 hrs avg</td>
                        <td><code>200-800 GPU-hrs</code></td>
                        <td>Need a GPU cluster with 30-100 GPUs minimum. Cannot run on a single machine.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage / Day</td>
                        <td>100 models x 5 variants x 1-10 GB</td>
                        <td><code>500 GB - 5 TB/day</code></td>
                        <td>Object storage required. Local disk is insufficient. Need lifecycle policies for old artifacts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Calibration Data</td>
                        <td>128-1024 samples x 100 models</td>
                        <td><code>12,800-102,400 samples</code></td>
                        <td>Calibration datasets must be pre-staged and cached. Network I/O to fetch them per job is too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak VRAM per Job</td>
                        <td>70B params x 2 bytes (FP16) + activations</td>
                        <td><code>140-200 GB VRAM</code></td>
                        <td>Exceeds single GPU capacity. Multi-GPU or CPU offloading is mandatory for large models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compression Ratio (INT8)</td>
                        <td>FP32 (4 bytes) to INT8 (1 byte)</td>
                        <td><code>4x size reduction</code></td>
                        <td>A 28 GB FP32 model becomes 7 GB in INT8. Fits on a single consumer GPU for inference.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compression Ratio (INT4)</td>
                        <td>FP16 (2 bytes) to INT4 (0.5 bytes)</td>
                        <td><code>4x size reduction from FP16</code></td>
                        <td>A 140 GB LLM in FP16 becomes 35 GB in INT4. Fits on 1x A100 80GB for inference. Enables single-GPU serving.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation Benchmark Time</td>
                        <td>Full eval suite per model variant</td>
                        <td><code>30 min - 4 hrs</code></td>
                        <td>Cannot run full benchmarks on every candidate. Need fast proxy metrics and early stopping.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Compression-Accuracy Trade-off is Non-Linear</strong>
                    <br />
                    Going from FP32 to FP16 typically loses less than 0.1% accuracy — it is nearly free.
                    Going from FP16 to INT8 with calibration loses 0.3-0.8% accuracy — usually acceptable.
                    Going from INT8 to INT4 loses 1-5% accuracy — often requires distillation or
                    mixed-precision to recover. The marginal accuracy cost per bit removed increases
                    exponentially. This non-linearity is why automated search for the optimal
                    configuration is so valuable.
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
                      title: 'Why a DAG Orchestrator (not simple queues)?',
                      desc: 'Constraint: Compression stages have complex dependencies — pruning may require quantization results, distillation needs the teacher model loaded alongside the student. A simple task queue (Celery) processes tasks independently with no dependency awareness. A DAG orchestrator (Airflow, Argo Workflows) understands that "compile" cannot start before "quantize" finishes. It handles retries, checkpointing, and conditional branching (skip pruning if the model is already small enough).',
                    },
                    {
                      title: 'Why Kubernetes for Compute (not bare-metal scripts)?',
                      desc: 'Constraint: 100+ concurrent jobs competing for GPU resources. Some need 1 GPU, others need 8. Some need TensorRT installed, others need Core ML tools. Kubernetes with GPU scheduling (NVIDIA device plugin) allocates GPUs to jobs on demand, scales node pools automatically, and provides resource isolation via containers. Bare-metal scripts cannot multiplex GPU resources safely across concurrent jobs.',
                    },
                    {
                      title: 'Why S3 for Model Artifacts (not NFS)?',
                      desc: 'Constraint: 500 GB - 5 TB of new artifacts per day, need versioning and lifecycle management. NFS has limited throughput (typically 1 GB/s shared) and no built-in versioning. S3 provides unlimited storage, object versioning, lifecycle policies (move old artifacts to Glacier after 90 days), and parallel upload/download for large model files. Cost: $0.023/GB/month vs. $0.10+/GB for NFS.',
                    },
                    {
                      title: 'Why a Model Registry (not just S3)?',
                      desc: 'Constraint: Need to track lineage — which original model produced which compressed variant, with what configuration, achieving what accuracy. S3 stores bytes; a registry stores metadata. The registry records: original model hash, compression config, calibration dataset, accuracy metrics, target hardware, and deployment status. This enables reproducibility and audit compliance.',
                    },
                    {
                      title: 'Why Kafka for Pipeline Events (not synchronous calls)?',
                      desc: 'Constraint: Multiple downstream systems care about pipeline events — the deployment system, the monitoring dashboard, the alerting system, the A/B testing platform. If the compression service directly calls each downstream system, a failure in any one blocks the pipeline. Kafka decouples event producers from consumers. When a model passes validation, a "ModelCompressed" event is published, and each consumer processes it independently.',
                    },
                    {
                      title: 'Why a Calibration Data Store (not on-the-fly loading)?',
                      desc: 'Constraint: Quantization calibration requires running 128-1024 representative samples through the model to determine optimal quantization parameters (scale and zero-point per layer). Loading this data from remote storage for each job adds 5-30 minutes of I/O time. A pre-staged calibration data store on fast NVMe storage co-located with GPU nodes reduces this to seconds.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for Monitoring?',
                      desc: 'Constraint: Need real-time visibility into pipeline health — GPU utilization, job queue depth, compression ratios achieved, accuracy degradation trends. Prometheus scrapes metrics from every pipeline stage. Grafana visualizes Pareto frontiers (accuracy vs. latency) and alerts when compression jobs produce models below accuracy thresholds. Without monitoring, a silent accuracy regression can ship a degraded model to production.',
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
                    Notice that we did not start with "let us use Kubernetes" or "let us use Kafka." We
                    started with constraints (GPU scheduling, event decoupling, artifact versioning)
                    and derived the technology choices. This is the difference between a junior engineer
                    who lists technologies and a senior engineer who justifies them.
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
                  follows a <strong>DAG-orchestrated microservice pipeline</strong> where each stage
                  operates independently with well-defined inputs and outputs, coordinated by a
                  central workflow engine.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)' }}>
                    <defs>
                      <marker id="arrow-mc" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrow-green-mc" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrow-amber-mc" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="grad-input-mc" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-compress-mc" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-compile-mc" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-validate-mc" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Model Compression & Optimization Pipeline — End-to-End Architecture</text>

                    {/* Row 1: Input Model */}
                    <rect x="420" y="50" width="260" height="52" rx="10" fill="url(#grad-input-mc)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="550" y="72" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">INPUT MODEL</text>
                    <text x="550" y="90" textAnchor="middle" fill="#94a3b8" fontSize="10">PyTorch / TensorFlow / ONNX</text>

                    {/* Arrow down from Input */}
                    <line x1="550" y1="102" x2="550" y2="130" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-mc)" />

                    {/* Row 2: Model Analyzer */}
                    <rect x="400" y="132" width="300" height="52" rx="10" fill="url(#grad-compress-mc)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="550" y="154" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">MODEL ANALYZER</text>
                    <text x="550" y="172" textAnchor="middle" fill="#94a3b8" fontSize="10">Profile layers, sensitivity analysis, param distribution</text>

                    {/* Arrow down from Analyzer - splits to 3 */}
                    <line x1="550" y1="184" x2="550" y2="210" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="550" y1="210" x2="180" y2="210" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="550" y1="210" x2="920" y2="210" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="180" y1="210" x2="180" y2="240" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-mc)" />
                    <line x1="550" y1="210" x2="550" y2="240" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-mc)" />
                    <line x1="920" y1="210" x2="920" y2="240" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-mc)" />

                    {/* Row 3: Three parallel compression stages */}
                    {/* Quantization */}
                    <rect x="60" y="242" width="240" height="72" rx="10" fill="url(#grad-compress-mc)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="180" y="264" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">QUANTIZATION</text>
                    <text x="180" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9.5">INT8 / INT4 / FP16 / Mixed</text>
                    <text x="180" y="295" textAnchor="middle" fill="#94a3b8" fontSize="9.5">GPTQ, AWQ, Calibration</text>
                    <text x="180" y="308" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">4x size reduction</text>

                    {/* Pruning */}
                    <rect x="430" y="242" width="240" height="72" rx="10" fill="url(#grad-compress-mc)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="550" y="264" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PRUNING</text>
                    <text x="550" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Structured / Unstructured</text>
                    <text x="550" y="295" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Magnitude, Movement, L1</text>
                    <text x="550" y="308" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">50-90% sparsity</text>

                    {/* Distillation */}
                    <rect x="800" y="242" width="240" height="72" rx="10" fill="url(#grad-compress-mc)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="920" y="264" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">KNOWLEDGE DISTILLATION</text>
                    <text x="920" y="280" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Teacher-Student Training</text>
                    <text x="920" y="295" textAnchor="middle" fill="#94a3b8" fontSize="9.5">Task-Specific, Progressive</text>
                    <text x="920" y="308" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">10-100x param reduction</text>

                    {/* Arrows converging down */}
                    <line x1="180" y1="314" x2="180" y2="350" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="550" y1="314" x2="550" y2="350" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="920" y1="314" x2="920" y2="350" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="180" y1="350" x2="920" y2="350" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="550" y1="350" x2="550" y2="378" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-mc)" />

                    {/* Row 4: Quality Validator (feedback loop) */}
                    <rect x="370" y="380" width="360" height="52" rx="10" fill="url(#grad-validate-mc)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="550" y="402" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">QUALITY VALIDATOR</text>
                    <text x="550" y="420" textAnchor="middle" fill="#94a3b8" fontSize="10">Accuracy check, latency profiling, memory audit, threshold gates</text>

                    {/* Feedback loop arrow (reject) */}
                    <line x1="370" y1="406" x2="310" y2="406" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4,3" />
                    <line x1="310" y1="406" x2="310" y2="280" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4,3" />
                    <line x1="310" y1="280" x2="425" y2="280" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrow-mc)" />
                    <text x="290" y="345" textAnchor="middle" fill="#ef4444" fontSize="9" transform="rotate(-90, 290, 345)">REJECT: re-tune</text>

                    {/* Arrow down from Validator (pass) */}
                    <line x1="550" y1="432" x2="550" y2="460" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow-green-mc)" />
                    <text x="570" y="452" fill="#10b981" fontSize="9" fontWeight="600">PASS</text>

                    {/* Row 5: Compilation - multiple targets */}
                    <rect x="200" y="462" width="700" height="60" rx="10" fill="url(#grad-compile-mc)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="550" y="482" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">MODEL COMPILATION & HARDWARE OPTIMIZATION</text>

                    {/* Hardware target boxes inside */}
                    <rect x="220" y="492" width="110" height="22" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="275" y="507" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">TensorRT (GPU)</text>

                    <rect x="345" y="492" width="110" height="22" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="400" y="507" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">ONNX Runtime (CPU)</text>

                    <rect x="470" y="492" width="110" height="22" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="525" y="507" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">XLA (TPU)</text>

                    <rect x="595" y="492" width="110" height="22" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="650" y="507" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">Core ML (Apple)</text>

                    <rect x="720" y="492" width="160" height="22" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="800" y="507" textAnchor="middle" fill="#a7f3d0" fontSize="8.5">QNN (Qualcomm NPU)</text>

                    {/* Arrow down from Compilation */}
                    <line x1="550" y1="522" x2="550" y2="552" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow-green-mc)" />

                    {/* Row 6: Benchmark Suite */}
                    <rect x="330" y="554" width="440" height="52" rx="10" fill="url(#grad-validate-mc)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="550" y="576" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">BENCHMARK SUITE & PARETO ANALYZER</text>
                    <text x="550" y="594" textAnchor="middle" fill="#94a3b8" fontSize="10">Accuracy-Latency-Memory Pareto frontier, hardware-specific profiling</text>

                    {/* Arrow down from Benchmark */}
                    <line x1="550" y1="606" x2="550" y2="636" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrow-amber-mc)" />

                    {/* Row 7: Deployment */}
                    <rect x="370" y="638" width="360" height="52" rx="10" fill="url(#grad-input-mc)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="550" y="660" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">DEPLOYMENT</text>
                    <text x="550" y="678" textAnchor="middle" fill="#94a3b8" fontSize="10">Model Registry, Artifact Store, Serving Infrastructure</text>

                    {/* Side components */}
                    {/* Left side: Orchestrator */}
                    <rect x="20" y="370" width="140" height="76" rx="8" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="90" y="395" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">DAG Orchestrator</text>
                    <text x="90" y="410" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Argo Workflows</text>
                    <text x="90" y="425" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Retry + Checkpoint</text>
                    <text x="90" y="440" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Conditional Branch</text>

                    {/* Right side: Storage & Monitoring */}
                    <rect x="940" y="370" width="140" height="76" rx="8" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="1010" y="395" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Infrastructure</text>
                    <text x="1010" y="410" textAnchor="middle" fill="#94a3b8" fontSize="8.5">S3 Artifact Store</text>
                    <text x="1010" y="425" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Prometheus Metrics</text>
                    <text x="1010" y="440" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Grafana Dashboards</text>

                    {/* Left side: Calibration Store */}
                    <rect x="20" y="470" width="140" height="56" rx="8" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="90" y="493" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Calibration Store</text>
                    <text x="90" y="508" textAnchor="middle" fill="#94a3b8" fontSize="8.5">NVMe Cache</text>
                    <text x="90" y="521" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Representative Data</text>

                    {/* Right side: Kafka */}
                    <rect x="940" y="470" width="140" height="56" rx="8" fill="rgba(99,102,241,0.1)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="1010" y="493" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Event Bus</text>
                    <text x="1010" y="508" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Kafka</text>
                    <text x="1010" y="521" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Pipeline Events</text>

                    {/* Dashed connections from side components */}
                    <line x1="160" y1="408" x2="370" y2="406" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="940" y1="408" x2="730" y2="406" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="160" y1="498" x2="200" y2="492" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3,3" />
                    <line x1="940" y1="498" x2="900" y2="492" stroke="#6366f1" strokeWidth="0.8" strokeDasharray="3,3" />

                    {/* Performance annotations */}
                    <rect x="60" y="560" width="200" height="70" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="160" y="578" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">Typical Compression Results</text>
                    <text x="160" y="594" textAnchor="middle" fill="#94a3b8" fontSize="8.5">FP32 → INT8: 4x smaller, 2-3x faster</text>
                    <text x="160" y="607" textAnchor="middle" fill="#94a3b8" fontSize="8.5">FP16 → INT4: 4x smaller, 1.5-2x faster</text>
                    <text x="160" y="620" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Pruning 80%: 5x smaller, 2-4x faster</text>

                    <rect x="840" y="560" width="200" height="70" rx="6" fill="rgba(239,68,68,0.08)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="940" y="578" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">Accuracy Degradation</text>
                    <text x="940" y="594" textAnchor="middle" fill="#94a3b8" fontSize="8.5">FP32 → FP16: &lt; 0.1% loss</text>
                    <text x="940" y="607" textAnchor="middle" fill="#94a3b8" fontSize="8.5">FP16 → INT8 (calib): 0.3-0.8% loss</text>
                    <text x="940" y="620" textAnchor="middle" fill="#94a3b8" fontSize="8.5">INT8 → INT4 (GPTQ): 1-3% loss</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Input Layer',
                      desc: 'Accepts trained models in PyTorch, TensorFlow, or ONNX format via API or CI/CD trigger. The model is registered in the Model Registry with its original accuracy metrics, architecture details, and target deployment constraints (max latency, max memory, target hardware). Why support multiple formats? Because ML teams use different frameworks. Forcing everyone to export to ONNX first creates friction. The pipeline handles format conversion internally.',
                    },
                    {
                      title: 'Analysis Layer',
                      desc: 'Profiles the model to determine the optimal compression strategy. Measures per-layer parameter counts, activation distributions, weight magnitude statistics, and layer sensitivity (how much accuracy drops if each layer is individually compressed). This analysis data feeds directly into the automated search algorithm. Why analyze first? Because blindly applying the same quantization to every layer wastes accuracy on insensitive layers and under-compresses sensitive ones.',
                    },
                    {
                      title: 'Compression Layer (Quantization + Pruning + Distillation)',
                      desc: 'Three parallel compression techniques that can be applied independently or in combination. The DAG orchestrator determines the order based on the compression strategy: typically quantization first (cheapest), then pruning (medium cost), then distillation (most expensive). Why parallel? Because for different models, different techniques are optimal. A CNN may benefit most from pruning; an LLM from quantization; a small model from distillation.',
                    },
                    {
                      title: 'Quality Validation Layer',
                      desc: 'The critical quality gate. Runs the compressed model through a benchmark suite measuring accuracy on held-out test data, inference latency on target hardware (or emulator), peak memory usage, and throughput. If accuracy drops below the threshold, the job is rejected and fed back to the compression layer with adjusted parameters. Why a hard gate? Because shipping a model with 5% accuracy regression can cost millions in user experience.',
                    },
                    {
                      title: 'Compilation Layer',
                      desc: 'Transforms the validated compressed model into hardware-specific optimized binaries. TensorRT for NVIDIA GPUs, ONNX Runtime for CPU deployment, XLA for Google TPUs, Core ML for Apple devices, QNN for Qualcomm NPUs. Each compiler applies hardware-specific optimizations: operator fusion, memory planning, tiling strategies. Why per-hardware compilation? Because a model optimized for A100 tensor cores will not perform well on a mobile NPU — the compute primitives are fundamentally different.',
                    },
                    {
                      title: 'Benchmark and Pareto Analysis Layer',
                      desc: 'Runs compiled binaries on actual target hardware (or representative emulators) and measures real-world performance. Plots results on a Pareto frontier: accuracy vs. latency vs. model size. The Pareto analyzer identifies which compressed variant is optimal for each deployment scenario. Why Pareto analysis? Because there is no single "best" compressed model — the best model for a cloud GPU (optimize for throughput) is different from the best for a mobile phone (optimize for memory).',
                    },
                    {
                      title: 'Deployment Layer',
                      desc: 'Publishes the Pareto-optimal model variants to the artifact store and model registry. Triggers downstream deployment pipelines for A/B testing or canary rollout. Emits Kafka events consumed by monitoring, alerting, and analytics systems. Why decouple from serving? Because the compression pipeline produces artifacts; the serving infrastructure consumes them. Tight coupling would mean redeploying the compression system every time serving changes.',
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

          {/* ============ QUANTIZATION TECHNIQUES ============ */}
          <section id="quantization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔢</span>
                  Quantization Techniques
                </h2>
                <p>
                  Quantization is the most impactful single compression technique. It reduces the
                  numerical precision of model weights and activations from floating-point to lower-bit
                  representations. The key challenge: doing this without destroying accuracy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Precision Formats and Their Trade-offs
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Format</th>
                        <th>Bits</th>
                        <th>Size Reduction</th>
                        <th>Typical Accuracy Loss</th>
                        <th>Inference Speedup</th>
                        <th>Best Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP32 (baseline)</td>
                        <td>32</td>
                        <td>1x (no reduction)</td>
                        <td>0% (baseline)</td>
                        <td>1x (baseline)</td>
                        <td>Training, reference evaluation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16 / BF16</td>
                        <td>16</td>
                        <td>2x</td>
                        <td style={{ color: '#10b981' }}>&lt; 0.1%</td>
                        <td>1.5-2x</td>
                        <td>Default production deployment, nearly lossless</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8</td>
                        <td>8</td>
                        <td>4x from FP32</td>
                        <td style={{ color: '#f59e0b' }}>0.3-0.8%</td>
                        <td>2-3x</td>
                        <td>Cloud serving, NVIDIA Tensor Cores, server CPUs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT4 (GPTQ/AWQ)</td>
                        <td>4</td>
                        <td>8x from FP32</td>
                        <td style={{ color: '#ef4444' }}>1-3%</td>
                        <td>1.5-2x from FP16</td>
                        <td>LLM deployment, single-GPU serving of large models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mixed Precision</td>
                        <td>4-16</td>
                        <td>2-6x</td>
                        <td style={{ color: '#10b981' }}>0.1-0.5%</td>
                        <td>1.5-3x</td>
                        <td>Accuracy-critical models where uniform quantization fails</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Post-Training Quantization (PTQ) vs. Quantization-Aware Training (QAT)
                </h3>
                <p>
                  These are two fundamentally different approaches to quantization, each with distinct
                  cost-benefit profiles:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '⚡',
                      title: 'Post-Training Quantization (PTQ)',
                      desc: 'Quantize after training using a small calibration dataset (128-1024 samples). No retraining required. Takes minutes to hours. Calibration data is passed through the model to determine optimal quantization parameters (scale and zero-point) per layer or per channel. Best for: models where 0.3-0.8% accuracy loss is acceptable. GPTQ and AWQ are advanced PTQ methods that use second-order information to minimize quantization error.',
                    },
                    {
                      icon: '🎯',
                      title: 'Quantization-Aware Training (QAT)',
                      desc: 'Insert fake quantization nodes into the training graph. The model learns to compensate for quantization noise during fine-tuning. Takes hours to days (requires training data and GPU compute). Produces better accuracy at the same bit width — typically 0.1-0.3% loss vs. 0.3-0.8% for PTQ. Best for: accuracy-critical models (medical, financial) where every 0.1% matters. The cost is 10-100x longer processing time.',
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
                  Advanced Quantization: GPTQ and AWQ for LLMs
                </h3>
                <p>
                  Standard PTQ struggles with large language models because LLMs have highly non-uniform
                  weight distributions with outlier channels that dominate accuracy. Two specialized
                  algorithms address this:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'GPTQ (Generalized Post-Training Quantization)',
                      desc: 'Uses second-order Hessian information to quantize weights one column at a time, adjusting remaining weights to compensate for each quantized column\'s error. Processes a 7B model in about 4 GPU-hours on a single A100. Achieves INT4 with only 1-2% accuracy degradation on benchmarks like MMLU. The key insight: not all weights are equally important — GPTQ quantizes unimportant weights aggressively while preserving important ones.',
                    },
                    {
                      title: 'AWQ (Activation-Aware Weight Quantization)',
                      desc: 'Observes that a small fraction of weights (1-3%) are disproportionately important because they process high-magnitude activations. AWQ identifies these "salient" weights by analyzing activation distributions and protects them during quantization (keeping them at higher precision or scaling them before quantization). Faster than GPTQ (no Hessian computation) with comparable accuracy. Processing time: 1-2 GPU-hours for a 7B model.',
                    },
                    {
                      title: 'Mixed-Precision Quantization',
                      desc: 'Different layers have different sensitivity to quantization. Attention layers in transformers are typically more sensitive than feed-forward layers. Mixed precision assigns higher bit widths (INT8) to sensitive layers and lower bit widths (INT4) to insensitive layers. The pipeline\'s sensitivity analysis determines the optimal per-layer bit width assignment that minimizes total accuracy loss for a given model size budget.',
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
                  Quantization in the Pipeline: Implementation
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Pipeline Quantization Service
class QuantizationService:
    def quantize(self, model, config):
        # Step 1: Load model and calibration data
        model = load_model(config.model_path)
        calib_data = self.calib_store.get(config.calib_dataset_id)

        # Step 2: Run sensitivity analysis per layer
        sensitivity = analyze_layer_sensitivity(model, calib_data)

        # Step 3: Determine per-layer bit widths
        if config.strategy == "mixed_precision":
            bit_widths = optimize_bit_allocation(
                sensitivity, target_size=config.target_size_mb
            )
        else:
            bit_widths = {layer: config.target_bits for layer in model.layers}

        # Step 4: Apply quantization
        if config.method == "gptq":
            quantized = apply_gptq(model, calib_data, bit_widths)
        elif config.method == "awq":
            quantized = apply_awq(model, calib_data, bit_widths)
        else:
            quantized = apply_ptq(model, calib_data, bit_widths)

        # Step 5: Save artifact and metrics
        artifact_path = self.artifact_store.save(quantized)
        metrics = {
            "original_size_mb": model.size_mb,
            "compressed_size_mb": quantized.size_mb,
            "compression_ratio": model.size_mb / quantized.size_mb,
            "bit_widths": bit_widths,
        }
        return artifact_path, metrics`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Hardware-Aware Quantization</strong>
                    <br />
                    Not all hardware supports all precisions. NVIDIA A100 tensor cores support INT8 and
                    FP16 natively but not INT4 (INT4 is emulated via software, reducing speedup).
                    Apple Neural Engine supports INT8 symmetric quantization but not asymmetric.
                    Qualcomm Hexagon DSP supports INT8 with specific tiling constraints. The
                    quantization service must know the target hardware to choose compatible formats.
                    Quantizing to INT4 for hardware that only supports INT8 would require
                    dequantization at runtime, negating the speedup.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRUNING STRATEGIES ============ */}
          <section id="pruning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✂️</span>
                  Pruning Strategies
                </h2>
                <p>
                  Pruning removes redundant parameters from a neural network. The key insight behind
                  pruning is that most neural networks are massively over-parameterized — you can remove
                  50-90% of weights with minimal accuracy loss, if you remove the right ones.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Structured vs. Unstructured Pruning
                </h3>
                <p>
                  This is the most fundamental decision in pruning, and it has direct hardware implications:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Unstructured Pruning</th>
                        <th>Structured Pruning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>What is Removed</td>
                        <td>Individual weights (set to zero)</td>
                        <td>Entire filters, channels, attention heads, or layers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Granularity</td>
                        <td>Fine-grained (any weight can be pruned)</td>
                        <td>Coarse-grained (entire structural units)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy at 90% Sparsity</td>
                        <td style={{ color: '#10b981' }}>Higher (more pruning choices)</td>
                        <td style={{ color: '#f59e0b' }}>Lower (constrained choices)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hardware Speedup</td>
                        <td style={{ color: '#ef4444' }}>Requires sparse compute (limited support)</td>
                        <td style={{ color: '#10b981' }}>Works with standard dense compute</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-World Speedup</td>
                        <td>1-2x (often no speedup on dense hardware)</td>
                        <td>2-4x (actual dimension reduction)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best Hardware</td>
                        <td>NVIDIA A100 with sparsity support, Cerebras</td>
                        <td>Any hardware (CPU, GPU, NPU, Edge TPU)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Unstructured Pruning Trap</strong>
                    <br />
                    A common mistake: achieving 95% sparsity with unstructured pruning and claiming "5x
                    compression." While the model file is 5x smaller (zeros compress well), inference is
                    NOT 5x faster on standard hardware. Dense matrix multiplication on GPUs processes
                    zeros at the same speed as non-zeros. Only specialized sparse hardware (NVIDIA A100's
                    2:4 structured sparsity, Cerebras wafer-scale engine) can exploit unstructured
                    sparsity. For most deployment targets, structured pruning delivers actual speedups.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pruning Criteria: Which Weights to Remove
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Magnitude Pruning',
                      desc: 'Remove weights with the smallest absolute values. The hypothesis: small weights contribute little to the output. This is the simplest and most widely used criterion. For structured pruning, compute the L1 or L2 norm of each filter and remove the lowest-norm filters. Advantage: fast, no additional computation. Disadvantage: magnitude does not always correlate with importance — a small weight in a critical path matters more than a large weight in a redundant path.',
                    },
                    {
                      title: 'Movement Pruning',
                      desc: 'Remove weights that move toward zero during fine-tuning. Instead of looking at the current magnitude, movement pruning tracks the gradient-weight product: if a weight is being pushed toward zero by the optimizer, it is pruned. This is more principled than magnitude pruning because it considers the training dynamics. Requires a fine-tuning phase, making it more expensive, but produces better accuracy at high sparsity levels (80%+).',
                    },
                    {
                      title: 'Sensitivity-Based Pruning',
                      desc: 'Prune layers in proportion to their sensitivity. Compute each layer\'s sensitivity by temporarily pruning it and measuring accuracy drop. Layers with low sensitivity are pruned aggressively (90% sparsity); layers with high sensitivity are pruned conservatively (20% sparsity). This non-uniform approach typically achieves 1-2% higher accuracy than uniform pruning at the same overall sparsity level.',
                    },
                    {
                      title: 'Lottery Ticket Hypothesis Pruning',
                      desc: 'The Lottery Ticket Hypothesis (Frankle & Carlin, 2019) states that dense networks contain sparse subnetworks ("winning tickets") that can train to the same accuracy as the full network. The process: train the full network, prune by magnitude, reset remaining weights to their initial values, retrain. The resulting sparse network matches or exceeds the dense network\'s accuracy. The downside: requires multiple train-prune-reset cycles, making it 3-10x more expensive.',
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
                  Iterative Pruning Schedule
                </h3>
                <p>
                  Pruning 90% of weights in one shot typically destroys accuracy. Instead, the pipeline
                  uses an <strong>iterative pruning schedule</strong>:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Iterative Pruning with Fine-tuning
def iterative_prune(model, target_sparsity, steps=5):
    current_sparsity = 0.0
    sparsity_per_step = target_sparsity / steps

    for step in range(steps):
        current_sparsity += sparsity_per_step

        # Prune to current sparsity level
        mask = compute_pruning_mask(model, current_sparsity)
        apply_mask(model, mask)

        # Fine-tune to recover accuracy
        fine_tune(model, epochs=2, lr=1e-5)

        # Validate
        accuracy = evaluate(model, val_dataset)
        log_metric("accuracy_at_sparsity", accuracy, current_sparsity)

        if accuracy < min_accuracy_threshold:
            # Roll back to previous step
            revert_to_checkpoint(step - 1)
            break

    return model, current_sparsity`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Combining Pruning with Quantization</strong>
                    <br />
                    Pruning and quantization are complementary. Pruning reduces the number of operations;
                    quantization reduces the cost per operation. A model that is 80% pruned (5x fewer ops)
                    and INT8 quantized (2x faster per op) achieves a combined 10x speedup. The pipeline
                    typically applies pruning first (since it changes the architecture), then quantization
                    (since it changes the precision of remaining weights).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ KNOWLEDGE DISTILLATION ============ */}
          <section id="distillation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎓</span>
                  Knowledge Distillation
                </h2>
                <p>
                  Knowledge distillation transfers the learned behavior of a large "teacher" model into
                  a smaller "student" model. Unlike quantization and pruning which compress an existing
                  model, distillation trains a new, architecturally smaller model from scratch (or from
                  a pre-trained checkpoint) to mimic the teacher.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Distillation Works
                </h3>
                <p>
                  The teacher model's output probabilities (soft labels) contain richer information than
                  the hard labels in the training dataset. When a teacher classifies an image as "cat"
                  with 90% probability and "tiger" with 8%, the student learns that cats look somewhat
                  like tigers — information not present in the hard label "cat." This "dark knowledge"
                  enables the student to achieve higher accuracy than training on hard labels alone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Distillation Approaches
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Standard Knowledge Distillation (Hinton et al.)',
                      desc: 'The student is trained to match the teacher\'s softened output probabilities. The loss is a weighted combination of (1) cross-entropy with the true labels and (2) KL divergence between teacher and student softmax outputs at a temperature T > 1. Higher temperature produces softer distributions, transferring more "dark knowledge." Typical temperature: T=4-20. Compression ratio: 10-100x parameter reduction with 1-3% accuracy loss.',
                    },
                    {
                      title: 'Task-Specific Distillation',
                      desc: 'For task-specific models (classification, NER, summarization), the student is trained only on the target task using the teacher\'s outputs. This is simpler and more efficient than general-purpose distillation. For LLMs, task-specific distillation can compress a 70B model into a 7B model for a specific domain (e.g., medical question answering) with minimal accuracy loss on that domain. Trade-off: the student loses generality — it excels at the target task but degrades on others.',
                    },
                    {
                      title: 'Progressive Distillation',
                      desc: 'Instead of distilling directly from a 70B teacher to a 1B student (large capacity gap), progressive distillation uses intermediate-sized models: 70B → 30B → 13B → 7B → 1B. Each stage has a smaller capacity gap, making the knowledge transfer more effective. This approach was used to create the Gemma 2 model family. Accuracy at the final stage is 1-3% higher than single-stage distillation, but the total compute cost is 3-5x higher.',
                    },
                    {
                      title: 'Feature-Based Distillation',
                      desc: 'Instead of (or in addition to) matching output probabilities, the student matches the teacher\'s intermediate representations (hidden states, attention maps). This provides richer supervision — the student learns not just what to output but how to process information internally. Requires architectural compatibility between teacher and student (same number of layers to align, or projection layers to bridge dimensional differences). Used by DistilBERT (6 layers distilled from BERT\'s 12 layers, 40% smaller, 97% accuracy retention).',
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
                  Distillation Configuration
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Typical Range</th>
                        <th>Impact</th>
                        <th>Pipeline Default</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temperature (T)</td>
                        <td>1-20</td>
                        <td>Higher T = softer probabilities = more dark knowledge. Too high = noise.</td>
                        <td><code>T=4</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alpha (loss weight)</td>
                        <td>0.1-0.9</td>
                        <td>Balance between hard label loss and distillation loss. Higher alpha = more reliance on teacher.</td>
                        <td><code>alpha=0.5</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Student Size Ratio</td>
                        <td>0.1-0.5x teacher</td>
                        <td>Smaller student = higher compression but more accuracy loss. Below 0.1x, distillation struggles.</td>
                        <td><code>0.2x teacher</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Epochs</td>
                        <td>5-50</td>
                        <td>More epochs = better student accuracy but longer pipeline time.</td>
                        <td><code>10 epochs</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Augmentation</td>
                        <td>1-5x original data</td>
                        <td>Generating additional training data from the teacher improves student generalization.</td>
                        <td><code>2x augmented</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>When to Use Distillation vs. Quantization</strong>
                    <br />
                    <strong>Quantization</strong> is the right choice when you want to compress an existing model
                    quickly (minutes-hours) with minimal accuracy loss. It preserves the exact architecture.
                    <br /><br />
                    <strong>Distillation</strong> is the right choice when you need a fundamentally smaller architecture
                    (e.g., 70B to 7B) for deployment on resource-constrained hardware, or when the target
                    deployment does not support quantized inference efficiently. Distillation takes days but
                    produces a dense model that runs efficiently on any hardware.
                    <br /><br />
                    The pipeline supports <strong>combining both</strong>: distill a 70B teacher into a 7B student,
                    then quantize the student to INT8. This achieves a combined 40x parameter reduction with
                    2-4% accuracy loss — enabling a model that required 4x A100 GPUs to run on a single
                    consumer GPU.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL COMPILATION & HARDWARE OPTIMIZATION ============ */}
          <section id="compilation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Model Compilation & Hardware Optimization
                </h2>
                <p>
                  Model compilation transforms a framework-level model (e.g.,{' '}
                  <TechTooltip techId="pytorch">PyTorch</TechTooltip> graph) into a hardware-optimized
                  executable binary. This stage applies graph-level optimizations, operator fusion,
                  memory planning, and hardware-specific instruction selection to maximize inference
                  performance on the target platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Compilation Backends and Their Strengths
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Compiler</th>
                        <th>Target Hardware</th>
                        <th>Key Optimizations</th>
                        <th>Typical Speedup</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TensorRT (NVIDIA)</td>
                        <td>NVIDIA GPUs (T4, A10, A100, H100)</td>
                        <td>Layer fusion, INT8 calibration, kernel auto-tuning, multi-stream</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>2-6x over PyTorch</td>
                        <td>NVIDIA-only, long compilation (10-60 min), not all ops supported</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ONNX Runtime</td>
                        <td>CPU (x86, ARM), GPU (via CUDA/DirectML)</td>
                        <td>Graph optimization, operator fusion, quantization support</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>1.5-3x over PyTorch</td>
                        <td>Less aggressive optimization than TensorRT on GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>XLA (Google)</td>
                        <td>TPU, GPU, CPU</td>
                        <td>Whole-program optimization, algebraic simplification, memory scheduling</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>2-4x on TPU</td>
                        <td>Requires static shapes, compilation overhead, TPU-centric</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Core ML (Apple)</td>
                        <td>Apple Neural Engine, GPU, CPU</td>
                        <td>Neural Engine scheduling, GPU compute shaders, memory-mapped weights</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>3-10x on Neural Engine</td>
                        <td>Apple-only, INT8 symmetric only, limited operator coverage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>QNN (Qualcomm)</td>
                        <td>Snapdragon NPU (Hexagon DSP)</td>
                        <td>NPU-specific tiling, INT8 optimization, on-device caching</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>5-15x over CPU</td>
                        <td>Qualcomm-only, limited model size, specific quantization requirements</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TFLite (Google)</td>
                        <td>Android (CPU, GPU, NNAPI), Edge TPU</td>
                        <td>Flatbuffer format, delegate system, INT8 optimized kernels</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>2-5x on Edge TPU</td>
                        <td>Limited to TensorFlow models, smaller model support</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Compiler Optimizations Explained
                </h3>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔗',
                      title: 'Operator Fusion',
                      desc: 'Merges sequential operations (Conv → BatchNorm → ReLU) into a single fused kernel. Without fusion, each operation reads from and writes to GPU global memory. Fused kernels keep intermediate results in fast registers/shared memory. Impact: 1.5-3x speedup on memory-bandwidth-bound models. TensorRT fuses up to 20+ operations into single kernels.',
                    },
                    {
                      icon: '📦',
                      title: 'Memory Planning',
                      desc: 'Optimizes the allocation and reuse of intermediate tensor buffers. Instead of allocating new memory for every layer output, the compiler identifies tensors with non-overlapping lifetimes and assigns them to the same memory buffer. Impact: 30-60% reduction in peak memory usage, enabling larger batch sizes or larger models on the same hardware.',
                    },
                    {
                      icon: '🎛️',
                      title: 'Kernel Auto-Tuning',
                      desc: 'For each operation (e.g., 3x3 convolution with 256 channels), there are multiple implementation strategies (direct convolution, Winograd, FFT, im2col + GEMM). The compiler benchmarks each strategy on the target hardware and selects the fastest. TensorRT\'s auto-tuner tests hundreds of kernel configurations per layer. This is why TensorRT compilation takes 10-60 minutes — it is empirically optimizing.',
                    },
                    {
                      icon: '🔄',
                      title: 'Graph Rewriting',
                      desc: 'Algebraic simplifications and constant folding at the graph level. Examples: removing redundant transposes, folding batch normalization into convolution weights, eliminating dead code branches. These optimizations are independent of hardware and reduce the number of operations before hardware-specific optimization begins. Impact: 10-20% reduction in operation count.',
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
                  Compilation in the Pipeline
                </h3>
                <p>
                  The compilation service is implemented as a set of{' '}
                  <TechTooltip techId="docker">Docker</TechTooltip> containers, each containing the
                  SDK for a specific hardware target. When a compilation job is submitted, the
                  orchestrator selects the appropriate container and schedules it on a node with the
                  matching hardware (or emulator) installed.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Compilation Job Spec)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Argo Workflow - Compilation Stage
compilation-stage:
  parallelism: 5  # Compile for all targets in parallel
  templates:
    - name: compile-tensorrt
      container:
        image: nvcr.io/nvidia/tensorrt:24.01-py3
        resources:
          limits:
            nvidia.com/gpu: 1
      inputs:
        parameters:
          - name: model-path     # S3 path to compressed model
          - name: precision      # fp16, int8, int4
          - name: max-batch-size # 1, 8, 32
          - name: max-workspace  # 4GB default
    - name: compile-onnxrt
      container:
        image: mcr.microsoft.com/onnxruntime:latest
        resources:
          limits:
            cpu: "8"
            memory: "32Gi"
    - name: compile-coreml
      container:
        image: registry.internal/coreml-tools:latest
        resources:
          limits:
            cpu: "4"
            memory: "16Gi"`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Compilation Is Not Optional</strong>
                    <br />
                    Running a <TechTooltip techId="pytorch">PyTorch</TechTooltip> model directly in production
                    uses Python's eager execution — each operation is dispatched individually with Python
                    overhead. TensorRT compilation of a ResNet-50 achieves 7,000+ images/second on an A100
                    vs. 2,000 images/second with PyTorch eager mode — a 3.5x difference. For latency-sensitive
                    applications, this gap is the difference between meeting and missing SLA.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BENCHMARKING & QUALITY VALIDATION ============ */}
          <section id="benchmarking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Benchmarking & Quality Validation
                </h2>
                <p>
                  The benchmarking and validation layer is the quality backbone of the entire pipeline.
                  Without rigorous validation, compressed models with degraded accuracy or unexpected
                  latency regressions would reach production. This section describes how we measure,
                  validate, and visualize compression quality.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Accuracy-Latency Pareto Frontier
                </h3>
                <p>
                  There is no single "best" compressed model. Instead, there is a <strong>Pareto frontier</strong>:
                  the set of models where no model is strictly better than another on all dimensions
                  (accuracy, latency, memory, model size). Each point on the frontier represents an
                  optimal trade-off for a specific deployment scenario.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Variant</th>
                        <th>Accuracy</th>
                        <th>Latency (A100)</th>
                        <th>Memory</th>
                        <th>Model Size</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Original (FP32)</td>
                        <td style={{ color: '#10b981' }}>92.5%</td>
                        <td>45ms</td>
                        <td>28 GB</td>
                        <td>28 GB</td>
                        <td>Reference only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16</td>
                        <td style={{ color: '#10b981' }}>92.4%</td>
                        <td>24ms</td>
                        <td>14 GB</td>
                        <td>14 GB</td>
                        <td>Default cloud serving</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 (PTQ)</td>
                        <td style={{ color: '#f59e0b' }}>91.8%</td>
                        <td>15ms</td>
                        <td>7 GB</td>
                        <td>7 GB</td>
                        <td>High-throughput serving</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 (QAT)</td>
                        <td style={{ color: '#10b981' }}>92.2%</td>
                        <td>15ms</td>
                        <td>7 GB</td>
                        <td>7 GB</td>
                        <td>Accuracy-critical + fast</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT4 (GPTQ)</td>
                        <td style={{ color: '#ef4444' }}>90.1%</td>
                        <td>12ms</td>
                        <td>3.5 GB</td>
                        <td>3.5 GB</td>
                        <td>Edge / single GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pruned 80% + INT8</td>
                        <td style={{ color: '#f59e0b' }}>91.0%</td>
                        <td>8ms</td>
                        <td>1.4 GB</td>
                        <td>1.4 GB</td>
                        <td>Ultra-low latency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distilled (0.2x) + INT8</td>
                        <td style={{ color: '#f59e0b' }}>90.5%</td>
                        <td>5ms</td>
                        <td>1.4 GB</td>
                        <td>1.4 GB</td>
                        <td>Mobile / on-device</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Validation Pipeline Architecture
                </h3>
                <p>
                  The validation service runs a series of checks on every compressed model. Each check
                  acts as a quality gate — if any gate fails, the model is rejected with a diagnostic
                  report explaining what failed and why.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Gate 1: Numerical Correctness',
                      desc: 'Run 100 random inputs through both the original and compressed models. Compare outputs element-wise. Maximum absolute error must be within tolerance (1e-3 for FP16, 1e-2 for INT8, 1e-1 for INT4). This catches catastrophic quantization failures — cases where a quantization bug produces NaN or wildly incorrect outputs. Fast check: completes in seconds.',
                    },
                    {
                      title: 'Gate 2: Proxy Accuracy (Fast)',
                      desc: 'Evaluate on a small held-out validation subset (1000-5000 samples). Compare accuracy against the original model. If accuracy drops more than 2x the configured threshold, reject immediately without running the full benchmark. This fast check saves hours of GPU time on clearly broken models. Completes in 5-15 minutes.',
                    },
                    {
                      title: 'Gate 3: Full Benchmark Suite',
                      desc: 'Run the complete evaluation benchmark (e.g., MMLU for LLMs, ImageNet val for vision, SQuAD for QA). Measure accuracy, perplexity, F1, or domain-specific metrics. Compare against the original model and the configured maximum acceptable degradation. Completes in 30 minutes to 4 hours depending on model size and benchmark complexity.',
                    },
                    {
                      title: 'Gate 4: Latency Profiling',
                      desc: 'Measure inference latency on the target hardware (or representative emulator). Run 1000 warm-up inferences, then 5000 measured inferences. Report p50, p95, p99 latency. Compare against the SLA requirements. A model that meets accuracy but misses latency SLA is still rejected. Completes in 10-30 minutes.',
                    },
                    {
                      title: 'Gate 5: Memory Audit',
                      desc: 'Measure peak GPU memory (or RAM for CPU models) during inference. Verify it fits within the target hardware\'s memory budget. A model that is 7.2 GB but targets a device with 8 GB VRAM passes — but with a warning that batch size is limited to 1. A model that exceeds the memory budget is rejected.',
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
                    <strong>Monitoring with Prometheus and Grafana</strong>
                    <br />
                    Every validation run publishes metrics to{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip>: accuracy delta, compression
                    ratio, latency improvement, memory savings, and gate pass/fail status.{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards visualize the Pareto
                    frontier across all models processed by the pipeline. Alerts fire when the average
                    accuracy degradation across recent jobs exceeds 0.5% — indicating a possible systematic
                    issue with the compression configuration.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTOMATED OPTIMIZATION PIPELINE ============ */}
          <section id="automated-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Automated Optimization Pipeline (AutoML for Compression)
                </h2>
                <p>
                  Manually configuring compression parameters (bit width per layer, pruning ratio per
                  layer, distillation temperature) for every model is impractical at scale. The
                  automated optimization pipeline uses search algorithms to find the best compression
                  configuration for each model-hardware pair, subject to accuracy and latency constraints.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Search Problem
                </h3>
                <p>
                  Consider a transformer model with 32 layers. For each layer, we can choose:
                </p>
                <ul className="inline-list">
                  <li><strong>Bit width:</strong> FP16, INT8, INT4 (3 choices)</li>
                  <li><strong>Pruning ratio:</strong> 0%, 25%, 50%, 75% (4 choices)</li>
                  <li><strong>Distillation:</strong> enabled or disabled (2 choices)</li>
                </ul>
                <p>
                  Total search space: (3 x 4 x 2)^32 = 24^32 configurations. This is approximately
                  1.33 x 10^44 — larger than the number of atoms in the universe. Brute-force search
                  is impossible. We need intelligent search strategies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Search Strategies
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Bayesian Optimization',
                      desc: 'Models the relationship between compression configuration and accuracy/latency using a Gaussian Process surrogate. After each trial (compress → validate), the surrogate model is updated, and an acquisition function (Expected Improvement) selects the next most promising configuration to try. Typically finds near-optimal configurations in 50-200 trials. Cost: 50-200 compression+validation cycles. Best for: expensive-to-evaluate models where each trial takes hours.',
                    },
                    {
                      title: 'Evolutionary Search (NSGA-II)',
                      desc: 'Maintains a population of compression configurations. Each generation: (1) evaluate fitness (accuracy, latency, size) for each configuration, (2) select the best via Pareto dominance, (3) create offspring via crossover and mutation of compression parameters. After 50-100 generations with population 20-50, converges to the Pareto frontier. Advantage over Bayesian: naturally multi-objective, produces the entire Pareto frontier in one run. Cost: 1000-5000 evaluations.',
                    },
                    {
                      title: 'Reinforcement Learning (Hardware-Aware NAS)',
                      desc: 'An RL agent learns a policy for assigning compression parameters to each layer. The state is the layer\'s properties (type, parameter count, sensitivity). The action is the compression configuration. The reward is a weighted combination of accuracy retention and speedup. After training on a dataset of prior compression results, the agent can propose near-optimal configurations in a single forward pass (no iterative search). Cost: high initial training, but amortized across many models.',
                    },
                    {
                      title: 'Sensitivity-Guided Heuristic (Fastest)',
                      desc: 'A simple but effective heuristic: (1) rank layers by sensitivity, (2) assign the most aggressive compression to the least sensitive layers, (3) assign the least aggressive compression to the most sensitive layers, (4) binary search on the overall compression level to meet the accuracy target. No iterative search — runs in a single pass. Accuracy is 90-95% of the optimal found by Bayesian optimization, at 100x lower cost. Best for: when pipeline throughput matters more than finding the absolute optimal.',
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
                  Pipeline Orchestration: End-to-End Automated Flow
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pipeline Orchestration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Automated Compression Pipeline - Orchestrator
class CompressionPipeline:
    def run(self, model_id, targets, constraints):
        # 1. Fetch model and analyze
        model = self.registry.load(model_id)
        analysis = self.analyzer.profile(model)

        # 2. Determine search strategy based on model size
        if analysis.param_count > 10_000_000_000:  # >10B params
            strategy = SensitivityGuidedHeuristic()  # Fast
        elif analysis.param_count > 1_000_000_000:   # >1B params
            strategy = BayesianOptimization(max_trials=100)
        else:
            strategy = EvolutionarySearch(generations=50, pop_size=30)

        # 3. Search for optimal compression configs
        pareto_configs = strategy.search(
            model=model,
            analysis=analysis,
            constraints=constraints,  # max_accuracy_loss, max_latency
            objectives=["accuracy", "latency", "model_size"]
        )

        # 4. For each Pareto-optimal config, compile for all targets
        results = []
        for config in pareto_configs:
            compressed = self.compress(model, config)

            for target in targets:  # gpu, cpu, npu, edge_tpu
                compiled = self.compile(compressed, target)
                benchmark = self.benchmark(compiled, target)

                if self.validator.passes_all_gates(benchmark, constraints):
                    artifact_id = self.artifact_store.save(compiled)
                    results.append({
                        "config": config,
                        "target": target,
                        "metrics": benchmark,
                        "artifact_id": artifact_id
                    })

        # 5. Publish results and emit events
        self.registry.register_variants(model_id, results)
        self.event_bus.emit("ModelCompressionComplete", {
            "model_id": model_id,
            "variants": len(results),
            "pareto_points": len(pareto_configs)
        })

        return results`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Cost Estimation for Automated Search
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Evaluations</th>
                        <th>GPU Hours (7B model)</th>
                        <th>Estimated Cost</th>
                        <th>Quality vs. Optimal</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sensitivity Heuristic</td>
                        <td>1</td>
                        <td>2-4 hrs</td>
                        <td>$6-$12</td>
                        <td>90-95%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bayesian Optimization</td>
                        <td>50-200</td>
                        <td>100-400 hrs</td>
                        <td>$300-$1,200</td>
                        <td>98-100%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evolutionary (NSGA-II)</td>
                        <td>1000-5000</td>
                        <td>2,000-10,000 hrs</td>
                        <td>$6,000-$30,000</td>
                        <td>99-100%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RL-Based (amortized)</td>
                        <td>1 (inference)</td>
                        <td>2-4 hrs (+ 1000 hrs training)</td>
                        <td>$6-$12 marginal</td>
                        <td>95-99%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Practical Recommendation</strong>
                    <br />
                    For most production pipelines, start with the <strong>sensitivity-guided heuristic</strong>.
                    It is 100x cheaper than Bayesian optimization and gets 90-95% of the quality. Invest
                    in Bayesian optimization only for your top 5-10 most critical models where the last
                    0.5% accuracy matters. Use RL-based search when you compress hundreds of similar models
                    (e.g., the same architecture fine-tuned for different customers) — the training cost
                    amortizes across all models.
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
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in a model compression pipeline and how to
                  address each one.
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
                        <td>Large models (70B+) exceed single GPU VRAM during quantization calibration</td>
                        <td>Model parallelism across multiple GPUs, CPU offloading for inactive layers, gradient checkpointing during QAT</td>
                        <td>OOM crashes, job failures, pipeline stalls for large model compression</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Scheduling Contention</td>
                        <td>100+ jobs competing for a finite GPU pool, some jobs hoard GPUs for hours</td>
                        <td>Priority queues with preemption, time limits per job, checkpointing to allow job suspension and resumption</td>
                        <td>Low-priority jobs starve, SLA violations, GPU utilization drops due to fragmentation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation Bottleneck</td>
                        <td>Full benchmark evaluation takes 1-4 hours per model variant, creating a queue</td>
                        <td>Fast proxy metrics for early rejection, parallel validation across multiple GPUs, incremental benchmarks (run easy metrics first, expensive ones only if fast ones pass)</td>
                        <td>Validation becomes the pipeline bottleneck, compressing 100 models but only validating 20 per day</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Artifact Storage Explosion</td>
                        <td>Each model generates 5+ variants x 5 hardware targets = 25+ artifacts, at GB scale each</td>
                        <td>Lifecycle policies (delete failed variants immediately, archive old versions after 30 days), deduplication of shared layers across variants</td>
                        <td>Storage costs grow linearly and unchecked, eventually exceeding budget</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Calibration Data Staleness</td>
                        <td>Calibration data no longer represents production traffic, causing quantization to optimize for the wrong distribution</td>
                        <td>Automated calibration data refresh from production traffic logs, drift detection comparing calibration vs. production activation distributions</td>
                        <td>Quantized models have higher accuracy degradation in production than measured during compression</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compiler Version Skew</td>
                        <td>TensorRT version on compression cluster differs from serving cluster, causing inference failures</td>
                        <td>Pin compiler versions in Docker images, run post-compilation validation on a serving-identical environment, version metadata in model registry</td>
                        <td>Compiled models crash or produce incorrect results when deployed to serving infrastructure</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates production experience. Say: "The biggest
                    operational risk is calibration data staleness — a quantized model optimized on last
                    month's data distribution may degrade on this month's traffic. Here is how I would build
                    automated drift detection..." This signals senior-level thinking.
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
                  making the "right" choice — it is <strong>articulating what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PTQ over QAT (default)</td>
                        <td>10-100x faster processing, no training data needed</td>
                        <td>0.2-0.5% additional accuracy loss vs. QAT</td>
                        <td>At 100+ models/day, QAT would require 100x more GPU time. PTQ is the default; QAT is offered as an opt-in for accuracy-critical models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Structured over unstructured pruning</td>
                        <td>Real speedup on all hardware, no sparse compute dependency</td>
                        <td>Lower maximum sparsity at same accuracy (70% vs. 95%)</td>
                        <td>Most deployment targets (mobile NPUs, edge devices) do not support sparse compute. A model that is "95% sparse" but runs at the same speed is useless in production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sensitivity heuristic as default search</td>
                        <td>100x cheaper, completes in hours not days</td>
                        <td>5-10% suboptimal compression (e.g., 3.8x vs. 4.0x compression at same accuracy)</td>
                        <td>The marginal improvement from Bayesian optimization (0.2x better compression) rarely justifies the 100x cost increase for typical production models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multiple hardware-specific compilers</td>
                        <td>Maximum performance on each target (2-6x speedup)</td>
                        <td>Maintenance burden of 5+ compiler SDKs, version management, hardware-specific bugs</td>
                        <td>A single "universal" compiler (e.g., ONNX Runtime for everything) leaves 2-3x performance on the table on specialized hardware. For latency-sensitive applications, this gap is unacceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hard quality gates (reject on failure)</td>
                        <td>No degraded models reach production, strong quality guarantee</td>
                        <td>Some models may need manual intervention when they fail gates</td>
                        <td>A single degraded model in production can cost millions in user experience or revenue. The cost of a pipeline failure (requiring manual investigation) is much lower than the cost of a production accuracy regression.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized pipeline vs. per-team tooling</td>
                        <td>Consistency, shared expertise, one set of quality gates</td>
                        <td>Less flexibility for individual teams, dependency on central team</td>
                        <td>Without centralization, each team reinvents compression, makes different quality trade-offs, and ships models with inconsistent optimization. A central pipeline with configurable policies balances standardization with flexibility.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Accuracy-Cost-Latency Trilemma</strong>
                    <br />
                    You can have two of three: high accuracy, low cost, and low latency. A 70B model
                    in FP16 has high accuracy and reasonable latency but requires 4x A100 GPUs ($100K+).
                    An INT4 quantized version has low cost (1x A100) and low latency but sacrifices 2-3%
                    accuracy. A distilled 7B student has low cost and low latency but required weeks of
                    distillation compute (high one-time cost). The pipeline's job is to help teams
                    navigate this trilemma by presenting the Pareto frontier and letting them choose the
                    trade-off that fits their specific application.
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
                  <li><span>1.</span>"GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers" - Frantar et al. (ICLR 2023)</li>
                  <li><span>2.</span>"AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration" - Lin et al. (MLSys 2024)</li>
                  <li><span>3.</span>"The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks" - Frankle & Carlin (ICLR 2019)</li>
                  <li><span>4.</span>"Distilling the Knowledge in a Neural Network" - Hinton, Vinyals, Dean (NeurIPS 2015 Workshop)</li>
                  <li><span>5.</span>"TensorRT: Programmable Inference Accelerator" - NVIDIA Developer Documentation</li>
                  <li><span>6.</span>"DistilBERT, a distilled version of BERT" - Sanh et al. (NeurIPS 2019 Workshop)</li>
                  <li><span>7.</span>"A Survey of Quantization Methods for Efficient Neural Network Inference" - Gholami et al. (2021)</li>
                  <li><span>8.</span>"Movement Pruning: Adaptive Sparsity during Fine-Tuning" - Sanh et al. (NeurIPS 2020)</li>
                  <li><span>9.</span>"HAQ: Hardware-Aware Automated Quantization" - Wang et al. (CVPR 2019)</li>
                  <li><span>10.</span>"Once-for-All: Train One Network and Specialize it for Efficient Deployment" - Cai et al. (ICLR 2020)</li>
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
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 's3', name: 'S3 Storage', icon: '🪣' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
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

export default ModelCompression;
