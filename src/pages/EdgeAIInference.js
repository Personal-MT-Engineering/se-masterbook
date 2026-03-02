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
  { id: 'on-device-runtime', label: 'On-Device Model Runtime' },
  { id: 'model-optimization', label: 'Model Optimization for Edge' },
  { id: 'ota-updates', label: 'OTA Model Updates & Versioning' },
  { id: 'hybrid-cloud-edge', label: 'Hybrid Cloud-Edge Architecture' },
  { id: 'telemetry', label: 'Telemetry & Analytics' },
  { id: 'ab-testing', label: 'A/B Testing on Device' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function EdgeAIInference() {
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
            <h1 className="problem-detail__title">Design an Edge AI Inference System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #85</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Apple, Google, Qualcomm, NVIDIA, Amazon</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Architecture</span>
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
                    <span className="summary-box__item-value">Design a system that deploys and runs ML models directly on edge devices (phones, IoT, embedded) with cloud coordination</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1B+ devices, 10K+ inferences/sec per device, models 1-100MB, inference latency 1-50ms</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Model optimization for constrained hardware, OTA updates at scale, hybrid cloud-edge orchestration, battery-aware telemetry</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">CoreML, TFLite, ONNX Runtime, quantization, delta updates, feature flags, Kafka, S3, Prometheus</span>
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
                  Edge AI inference is the practice of running machine learning models directly on end-user devices
                  rather than sending data to a remote cloud server for processing. Every time your phone recognizes
                  a face to unlock, autocorrects your text, identifies a song, or blurs the background on a video call,
                  an on-device ML model is performing inference in real time.
                </p>
                <p>
                  The shift to edge inference is driven by three forces: <strong>latency</strong> (a 200ms round-trip to
                  the cloud is unacceptable for real-time camera effects), <strong>privacy</strong> (users do not want raw
                  audio or photos leaving their device), and <strong>availability</strong> (the model must work on an
                  airplane or in a dead zone). Apple runs over 200 on-device models on the iPhone. Google runs dozens
                  of TFLite models on every Android device. The scale is staggering: billions of devices executing
                  trillions of inferences per day, with no cloud server in the loop.
                </p>
                <p>
                  Designing an edge AI inference system is one of the most challenging system design problems because
                  it spans the full stack: ML model training and optimization in the cloud, over-the-air delivery to
                  heterogeneous devices, runtime execution on constrained hardware with limited memory and battery,
                  and telemetry collection to close the feedback loop. It tests your understanding of ML systems,
                  mobile engineering, distributed systems, and deployment infrastructure simultaneously.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Edge AI inference is becoming a staple question at Apple, Google, Qualcomm, and NVIDIA.
                    Clarify the target device class early: a smartphone with a Neural Engine is vastly different from
                    a microcontroller with 256KB of RAM. The device constraints drive every subsequent design decision.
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
                  System design for edge AI is not about memorizing a reference architecture. It is about
                  <strong> deriving the architecture from the unique constraints of on-device inference</strong>.
                  The constraints here are radically different from cloud systems: instead of unlimited compute,
                  you have a mobile SoC with a thermal envelope; instead of always-on networking, you have
                  intermittent connectivity; instead of homogeneous servers, you have thousands of device variants.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Subsystems
                </h3>
                <p>
                  Strip away the buzzwords and identify what the system actually does. An edge AI inference
                  system has two distinct planes:
                </p>
                <ul className="inline-list">
                  <li><strong>Cloud plane (control):</strong> Train models, optimize them for edge, store versioned artifacts, orchestrate deployments, collect telemetry, run experiments.</li>
                  <li><strong>Device plane (data):</strong> Download models, load them into an accelerator-aware runtime, execute inference on live data, cache results, report metrics back to the cloud.</li>
                </ul>
                <p>
                  This decomposition is critical because the two planes have opposite scaling characteristics.
                  The cloud plane scales by adding servers; the device plane scales by shipping to more users.
                  You control the cloud; you do not control the device. A bug in the cloud is a hotfix away;
                  a bug on the device requires an OTA update that users may not install for weeks.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate immediately distinguishes the cloud control plane from the device data plane,
                    it signals they understand that edge systems are fundamentally different from pure cloud
                    architectures. This framing sets up every subsequent discussion.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of edge AI are equally difficult. Ranking by complexity reveals where to
                  focus your design effort:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Optimization for Edge</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must shrink a 500MB cloud model to 5-50MB while preserving accuracy. Quantization, pruning, and operator fusion interact in complex ways. Different hardware accelerators support different operator sets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OTA Model Deployment at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Delivering a 50MB model update to 1B devices without exhausting CDN bandwidth or draining batteries. Must support staged rollouts, instant rollbacks, and delta updates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-Device Runtime</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must run on CPUs, GPUs, NPUs, and DSPs across thousands of device variants. Memory-mapped model loading, operator scheduling, and thermal throttling add complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid Cloud-Edge Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Deciding at runtime whether to run inference locally or offload to cloud. Depends on model availability, device state, network quality, and latency requirements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Collection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Collecting inference metrics from 1B devices without draining battery or saturating bandwidth. Must be privacy-preserving (differential privacy, on-device aggregation).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Testing on Device</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Running controlled experiments across device cohorts. Must handle assignment consistency, metric collection, and interaction effects between simultaneous experiments.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Model optimization is the hardest problem. A perfectly designed
                  deployment pipeline is useless if the model does not fit on the device or runs too slowly.
                  This is where 40% of your design effort should go.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Device Hardware
                </h3>
                <p>
                  Unlike cloud design where you calculate QPS and storage, edge design starts with the
                  device itself. The hardware imposes hard physical limits:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Model size: 1-100MB</strong> — A modern smartphone has 4-8GB RAM shared across all
                    apps. The OS and foreground app consume 2-3GB. Your ML model gets at most 200-500MB of
                    headroom, but loading a 500MB model causes memory pressure and app kills. Practical limit
                    is 5-50MB per model, with multiple models totaling under 200MB.
                  </li>
                  <li>
                    <strong>Inference latency: 1-50ms</strong> — Real-time camera effects need per-frame
                    inference at 30fps, which means under 33ms per inference. Keyboard prediction must respond
                    within a single keystroke (under 16ms). These are hard deadlines, not aspirational SLOs.
                  </li>
                  <li>
                    <strong>Battery budget: 1-5% per hour</strong> — If your ML feature drains the battery
                    visibly, users will disable it or uninstall the app. Continuous inference (voice detection,
                    activity recognition) must use under 50mW on a dedicated low-power core.
                  </li>
                  <li>
                    <strong>OTA bandwidth: 50-200MB per update cycle</strong> — Users on metered connections
                    will not tolerate a 500MB model download. Delta updates and compression reduce this to
                    5-20MB, but the update must also happen on Wi-Fi during charging to avoid user frustration.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Hardware-First Principle</strong>
                    In cloud system design, you pick technologies and then provision hardware. In edge system
                    design, the hardware is fixed and you must fit your software to it. The iPhone 15 Neural Engine
                    runs at 35 TOPS. The Snapdragon 8 Gen 3 Hexagon NPU runs at 45 TOPS. These numbers are
                    immutable constraints that dictate model complexity, batch size, and inference scheduling.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose the Architecture Pattern
                </h3>
                <p>
                  Given the dual-plane nature (cloud + device), we evaluate architecture approaches:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud-Only Inference</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Violates latency requirements (camera effects need sub-33ms), privacy constraints (raw sensor data leaves device), and offline availability (no inference without connectivity).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device-Only (no cloud)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Works for inference, but how do you update models? How do you collect metrics to improve them? How do you handle tasks too complex for the device? A fully offline system cannot learn or evolve.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid Cloud-Edge</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Cloud handles training, optimization, deployment orchestration, and telemetry analysis. Device handles inference, local caching, and metric buffering. The cloud is the brain; the device is the muscle. Each does what it does best.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <p>
                  Our design process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the cloud-to-edge pipeline: training, optimization, model store, OTA delivery, on-device runtime, telemetry feedback loop. Identify the boundary between cloud and device clearly.',
                    },
                    {
                      title: 'Deep-Dive: On-Device Runtime',
                      desc: 'How does the model actually execute on heterogeneous hardware? CoreML on Apple, TFLite on Android, ONNX Runtime for cross-platform. Operator scheduling, memory management, accelerator delegation.',
                    },
                    {
                      title: 'Deep-Dive: Model Optimization Pipeline',
                      desc: 'How do we shrink a cloud model to fit on a phone? Quantization (FP32 to INT8), pruning (remove redundant weights), operator fusion (merge layers), knowledge distillation (train a small model to mimic a large one).',
                    },
                    {
                      title: 'Deep-Dive: OTA Update System',
                      desc: 'How do we deliver model updates to 1B devices safely? Delta updates, staged rollouts, automatic rollback, bandwidth and battery awareness.',
                    },
                    {
                      title: 'Validate with Device-Level Math',
                      desc: 'Does the quantized model fit in the memory budget? Does inference complete within the frame deadline? Does the telemetry upload fit within the battery budget? Numbers catch wishful thinking.',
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
                    Many candidates treat edge AI as "just deploy a model to a phone." They skip the optimization
                    pipeline, ignore the update mechanism, and forget telemetry entirely. The system design is
                    not the model itself — it is the entire lifecycle from training to production inference
                    to feedback-driven improvement.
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
                  Before diving into the design, we define functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  For edge AI, the non-functional requirements are especially critical because they are
                  dictated by immutable hardware constraints.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Run ML model inference locally on edge devices (smartphones, tablets, IoT)</li>
                      <li>Support multiple model formats (CoreML, TFLite, ONNX) across device families</li>
                      <li>Deliver model updates over-the-air with delta compression</li>
                      <li>Support staged rollouts with automatic rollback on degraded metrics</li>
                      <li>Fall back to cloud inference when on-device model is unavailable or insufficient</li>
                      <li>Collect inference telemetry (latency, accuracy proxies, error rates) from devices</li>
                      <li>Run A/B experiments comparing model versions or inference strategies</li>
                      <li>Manage model versioning with support for multiple concurrent active versions</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Inference latency under 50ms (under 16ms for real-time camera/keyboard)</li>
                      <li>Model size between 1MB and 100MB depending on task complexity</li>
                      <li>Battery impact under 5% per hour for continuous inference tasks</li>
                      <li>OTA updates under 20MB via delta compression (full model under 100MB)</li>
                      <li>Support 1B+ deployed devices with 95%+ device coverage</li>
                      <li>Offline-first: inference must work without network connectivity</li>
                      <li>Privacy-preserving: raw user data never leaves the device</li>
                      <li>Graceful degradation on older or lower-end devices</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;Offline-first inference&quot;</strong> — This single requirement eliminates cloud-only
                    architectures entirely. The model must be resident on the device, which means we need an
                    on-device model store, a runtime that loads from local storage, and an update mechanism
                    that pre-fetches models during connectivity windows.
                    <br /><br />
                    <strong>&quot;Under 50ms inference latency&quot;</strong> — At 50ms, a network round-trip to even the
                    nearest cloud region (typically 20-80ms) consumes the entire budget before any computation
                    begins. This forces local execution on hardware accelerators (GPU, NPU, DSP) rather than
                    CPU-only inference, which is 10-100x slower.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the inference system for smartphones and tablets. We will not
                    cover microcontroller targets (TinyML), autonomous vehicle inference, or model training
                    infrastructure in detail, but we will note how they fit into the broader architecture.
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
                  Capacity estimation for edge AI is different from cloud systems. Instead of calculating
                  server-side QPS and storage, we calculate <strong>per-device resource budgets</strong> and
                  <strong> aggregate network load for the cloud coordination plane</strong>. Each number below
                  directly constrains design choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B+</div>
                    <div className="estimation-card__label">Deployed Devices</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1-50ms</div>
                    <div className="estimation-card__label">Inference Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1-100MB</div>
                    <div className="estimation-card__label">Model Size Range</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50PB</div>
                    <div className="estimation-card__label">OTA Bandwidth / Update</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Device Inferences/Day</td>
                        <td>Keyboard: 5K, camera: 2K, voice: 500</td>
                        <td><code>~7,500</code></td>
                        <td>Model must be memory-resident, not loaded from disk per inference. Disk I/O at 7.5K/day would drain battery.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global Inferences/Second</td>
                        <td>500M active devices x 0.5 inf/sec avg</td>
                        <td><code>~250M inf/sec</code></td>
                        <td>Impossible to serve from cloud. Even 1M GPU servers at 250 inf/sec each barely cover it. Edge inference is the only viable path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Memory Budget</td>
                        <td>Device RAM (6GB) - OS (2GB) - apps (2.5GB)</td>
                        <td><code>~200MB shared</code></td>
                        <td>With 5-10 models loaded, each gets 20-40MB. Quantization from FP32 to INT8 gives 4x reduction, making 80MB cloud models fit in 20MB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OTA Update Bandwidth</td>
                        <td>1B devices x 50MB full model</td>
                        <td><code>~50 PB</code></td>
                        <td>Delta updates reduce this by 80-90%. A 5MB delta across 1B devices is still 5PB. CDN and staged rollouts are mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta Update Size</td>
                        <td>50MB model x 10% changed weights</td>
                        <td><code>~5MB</code></td>
                        <td>Binary diff (bsdiff/zstd) compresses further to 2-3MB. This fits within mobile data budgets for most users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Upload/Device/Day</td>
                        <td>100 metrics x 50 bytes x 24 batches</td>
                        <td><code>~120KB</code></td>
                        <td>Negligible per device. At 1B devices: 120TB/day ingress. Requires Kafka-scale ingestion pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery per Inference</td>
                        <td>NPU: 0.5mW x 10ms = 5uJ per inference</td>
                        <td><code>~5 microjoules</code></td>
                        <td>At 7,500 inferences/day: 37.5mJ. A 15Wh battery has 54,000J. ML inference uses 0.00007% of daily battery. Acceptable, but GPU fallback uses 10-50x more.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Scale Inversion</strong>
                    Traditional systems scale computation centrally. Edge AI inverts this: computation scales
                    with the number of devices, which you do not pay for. The bottleneck shifts from compute
                    (which is free on-device) to <strong>coordination</strong> (model updates, telemetry, experiments).
                    Your cloud infrastructure supports the update and telemetry pipeline, not inference itself.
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
                  Here we trace the logical chain from problem to solution for each major piece.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why On-Device Runtime (not cloud inference)?',
                      desc: 'Constraint: 1-50ms inference latency, offline availability, privacy. A cloud round-trip adds 20-200ms of network latency alone, consuming the entire budget before computation starts. Offline scenarios (airplane mode, poor connectivity) make cloud inference impossible. Running inference locally on a Neural Engine or NPU achieves 1-10ms latency with zero network dependency. The trade-off: you must optimize models to fit constrained hardware.',
                    },
                    {
                      title: 'Why Model Optimization Pipeline?',
                      desc: 'Constraint: Cloud models are 100MB-10GB. Device memory budget is 20-50MB per model. A ResNet-50 in FP32 is 98MB. Quantized to INT8, it is 25MB. With pruning (removing 50% of weights) and operator fusion, it drops to 12MB. Without this pipeline, no meaningful model fits on a phone. The optimization pipeline is not optional — it is the bridge between cloud-scale models and device-scale hardware.',
                    },
                    {
                      title: 'Why an OTA Update System?',
                      desc: 'Constraint: Models improve continuously (new training data, bug fixes, accuracy improvements). Shipping models only with app updates means waiting for App Store review (1-7 days) and user update adoption (30-60% after 2 weeks). OTA model updates decouple model releases from app releases, enabling daily model deployments. Delta updates reduce bandwidth from 50MB to 3-5MB per update.',
                    },
                    {
                      title: 'Why a Model Store (S3 + CDN)?',
                      desc: 'Constraint: 1B devices downloading models. Even a 5MB delta update across 1B devices is 5PB of egress. A single origin server cannot handle this. S3 provides durable storage for model artifacts with 11 nines reliability. A CDN caches models at edge locations, reducing origin load by 95%+ and delivering models from the nearest PoP (5-20ms instead of 100-200ms from origin).',
                    },
                    {
                      title: 'Why Kafka for Telemetry Ingestion?',
                      desc: 'Constraint: 1B devices each sending 120KB/day of telemetry = 120TB/day ingress. Telemetry arrives in bursts (when devices come online, charge, connect to Wi-Fi). A traditional REST API with a database backend would be overwhelmed during burst windows. Kafka absorbs bursts with its append-only log, decouples ingestion from processing, and retains data for reprocessing if a consumer fails.',
                    },
                    {
                      title: 'Why Feature Flags for A/B Testing?',
                      desc: 'Constraint: You need to compare model v2 vs v1 on real user traffic without a full rollout. Feature flags assign devices to experiment cohorts deterministically (hash of device_id + experiment_id). The device evaluates flags locally without a network call, enabling offline experiment assignment. This is simpler and more reliable than server-side assignment, which would fail when the device is offline.',
                    },
                    {
                      title: 'Why Hybrid Cloud-Edge (not pure edge)?',
                      desc: 'Constraint: Some tasks exceed device capabilities. A 7B parameter LLM cannot run on most phones. Complex image generation requires GPU clusters. The hybrid approach routes simple tasks (text classification, face detection) to the device and complex tasks (generative AI, multi-modal reasoning) to the cloud. A lightweight routing layer on the device makes this decision in under 1ms based on model availability, device state, and network quality.',
                    },
                    {
                      title: 'Why Prometheus + Grafana for Monitoring?',
                      desc: 'Constraint: The cloud coordination plane (model store, OTA service, telemetry pipeline) must be monitored like any production system. Prometheus scrapes metrics from each cloud service (OTA delivery success rate, CDN hit ratio, Kafka consumer lag). Grafana dashboards visualize model rollout health in real-time. Alerts fire if rollback criteria are met (error rate spike, latency regression).',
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
                    We did not start with &quot;let us use TFLite&quot; or &quot;let us use CoreML.&quot; We started with
                    constraints (latency, memory, battery, privacy) and derived the need for on-device
                    runtimes. The runtime choice (TFLite vs CoreML vs ONNX) follows from the target platform,
                    not the other way around. In an interview, the justification IS the answer.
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
                  The system follows a <strong>hybrid cloud-edge architecture</strong> with two distinct planes.
                  The cloud plane handles model lifecycle management and telemetry analysis. The device plane handles
                  real-time inference and local model management. Data flows from cloud to device for model delivery,
                  and from device to cloud for telemetry, creating a continuous improvement loop.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
                    {/* Background regions */}
                    <rect x="30" y="20" width="840" height="240" rx="12" fill="rgba(99, 102, 241, 0.08)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" strokeDasharray="6 3" />
                    <text x="60" y="48" fill="#818cf8" fontSize="14" fontWeight="700" fontFamily="monospace">CLOUD PLANE</text>

                    <rect x="30" y="340" width="840" height="260" rx="12" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" strokeDasharray="6 3" />
                    <text x="60" y="368" fill="#34d399" fontSize="14" fontWeight="700" fontFamily="monospace">EDGE DEVICE</text>

                    {/* Cloud components */}
                    {/* Model Training */}
                    <rect x="60" y="70" width="140" height="60" rx="8" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="130" y="96" fill="#c7d2fe" fontSize="12" fontWeight="600" textAnchor="middle">Model Training</text>
                    <text x="130" y="114" fill="#94a3b8" fontSize="10" textAnchor="middle">(PyTorch / TF)</text>

                    {/* Optimization */}
                    <rect x="250" y="70" width="140" height="60" rx="8" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="320" y="96" fill="#c7d2fe" fontSize="12" fontWeight="600" textAnchor="middle">Optimization</text>
                    <text x="320" y="114" fill="#94a3b8" fontSize="10" textAnchor="middle">(Quant / Prune / Fuse)</text>

                    {/* Model Store */}
                    <rect x="440" y="70" width="140" height="60" rx="8" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="1.5" />
                    <text x="510" y="96" fill="#fde68a" fontSize="12" fontWeight="600" textAnchor="middle">Model Store</text>
                    <text x="510" y="114" fill="#94a3b8" fontSize="10" textAnchor="middle">(S3 + Versioning)</text>

                    {/* A/B Controller */}
                    <rect x="630" y="70" width="140" height="60" rx="8" fill="rgba(236, 72, 153, 0.2)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="700" y="96" fill="#f9a8d4" fontSize="12" fontWeight="600" textAnchor="middle">A/B Controller</text>
                    <text x="700" y="114" fill="#94a3b8" fontSize="10" textAnchor="middle">(Experiment Config)</text>

                    {/* Cloud Analytics */}
                    <rect x="250" y="170" width="140" height="60" rx="8" fill="rgba(99, 102, 241, 0.2)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="320" y="196" fill="#c7d2fe" fontSize="12" fontWeight="600" textAnchor="middle">Cloud Analytics</text>
                    <text x="320" y="214" fill="#94a3b8" fontSize="10" textAnchor="middle">(Metrics / Dashboards)</text>

                    {/* Telemetry Ingestion */}
                    <rect x="440" y="170" width="140" height="60" rx="8" fill="rgba(234, 179, 8, 0.2)" stroke="#eab308" strokeWidth="1.5" />
                    <text x="510" y="196" fill="#fde68a" fontSize="12" fontWeight="600" textAnchor="middle">Telemetry Ingestion</text>
                    <text x="510" y="214" fill="#94a3b8" fontSize="10" textAnchor="middle">(Kafka Pipeline)</text>

                    {/* OTA Service */}
                    <rect x="630" y="170" width="140" height="60" rx="8" fill="rgba(236, 72, 153, 0.2)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="700" y="196" fill="#f9a8d4" fontSize="12" fontWeight="600" textAnchor="middle">OTA Service</text>
                    <text x="700" y="214" fill="#94a3b8" fontSize="10" textAnchor="middle">(Staged Rollouts)</text>

                    {/* Cloud arrows */}
                    <line x1="200" y1="100" x2="248" y2="100" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="390" y1="100" x2="438" y2="100" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="580" y1="100" x2="628" y2="100" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />
                    <line x1="510" y1="132" x2="510" y2="168" stroke="#eab308" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />
                    <line x1="388" y1="200" x2="438" y2="200" stroke="#eab308" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />

                    {/* Cloud to Edge arrows (OTA Update) */}
                    <line x1="700" y1="232" x2="700" y2="338" stroke="#34d399" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowGreen)" />
                    <text x="715" y="290" fill="#34d399" fontSize="10" fontWeight="600">OTA Update</text>

                    {/* A/B Controller to Edge */}
                    <line x1="770" y1="132" x2="810" y2="180" stroke="#ec4899" strokeWidth="1" strokeDasharray="4 2" />
                    <line x1="810" y1="180" x2="810" y2="338" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="6 3" markerEnd="url(#arrowPink)" />
                    <text x="815" y="290" fill="#f9a8d4" fontSize="10" fontWeight="600">Flags</text>

                    {/* Edge components */}
                    {/* Model Manager */}
                    <rect x="60" y="390" width="140" height="60" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#34d399" strokeWidth="1.5" />
                    <text x="130" y="416" fill="#a7f3d0" fontSize="12" fontWeight="600" textAnchor="middle">Model Manager</text>
                    <text x="130" y="434" fill="#94a3b8" fontSize="10" textAnchor="middle">(Download / Cache)</text>

                    {/* Runtime Engine */}
                    <rect x="250" y="390" width="160" height="60" rx="8" fill="rgba(16, 185, 129, 0.25)" stroke="#34d399" strokeWidth="2" />
                    <text x="330" y="416" fill="#a7f3d0" fontSize="13" fontWeight="700" textAnchor="middle">Runtime Engine</text>
                    <text x="330" y="434" fill="#94a3b8" fontSize="10" textAnchor="middle">(CoreML / TFLite / ONNX)</text>

                    {/* Optimized Model */}
                    <rect x="460" y="390" width="140" height="60" rx="8" fill="rgba(234, 179, 8, 0.15)" stroke="#eab308" strokeWidth="1.5" />
                    <text x="530" y="416" fill="#fde68a" fontSize="12" fontWeight="600" textAnchor="middle">Optimized Model</text>
                    <text x="530" y="434" fill="#94a3b8" fontSize="10" textAnchor="middle">(INT8 / Pruned)</text>

                    {/* Local Inference */}
                    <rect x="250" y="480" width="160" height="60" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="#34d399" strokeWidth="1.5" />
                    <text x="330" y="506" fill="#a7f3d0" fontSize="12" fontWeight="600" textAnchor="middle">Local Inference</text>
                    <text x="330" y="524" fill="#94a3b8" fontSize="10" textAnchor="middle">(NPU / GPU / CPU)</text>

                    {/* Feature Flags */}
                    <rect x="650" y="390" width="140" height="60" rx="8" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="720" y="416" fill="#f9a8d4" fontSize="12" fontWeight="600" textAnchor="middle">Feature Flags</text>
                    <text x="720" y="434" fill="#94a3b8" fontSize="10" textAnchor="middle">(A/B Assignment)</text>

                    {/* Telemetry Buffer */}
                    <rect x="460" y="480" width="140" height="60" rx="8" fill="rgba(234, 179, 8, 0.15)" stroke="#eab308" strokeWidth="1.5" />
                    <text x="530" y="506" fill="#fde68a" fontSize="12" fontWeight="600" textAnchor="middle">Telemetry Buffer</text>
                    <text x="530" y="524" fill="#94a3b8" fontSize="10" textAnchor="middle">(Battery-Aware)</text>

                    {/* Hybrid Router */}
                    <rect x="60" y="480" width="140" height="60" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="130" y="506" fill="#c7d2fe" fontSize="12" fontWeight="600" textAnchor="middle">Hybrid Router</text>
                    <text x="130" y="524" fill="#94a3b8" fontSize="10" textAnchor="middle">(Edge vs Cloud)</text>

                    {/* Edge arrows */}
                    <line x1="200" y1="420" x2="248" y2="420" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="412" y1="420" x2="458" y2="420" stroke="#eab308" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />
                    <line x1="330" y1="452" x2="330" y2="478" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="412" y1="510" x2="458" y2="510" stroke="#eab308" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />
                    <line x1="130" y1="452" x2="130" y2="478" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="200" y1="510" x2="248" y2="510" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="602" y1="420" x2="648" y2="420" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowPink)" />

                    {/* Telemetry to Cloud arrow */}
                    <line x1="530" y1="480" x2="530" y2="265" stroke="#eab308" strokeWidth="2" strokeDasharray="6 3" />
                    <line x1="530" y1="265" x2="510" y2="232" stroke="#eab308" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowYellow)" />
                    <text x="535" y="310" fill="#eab308" fontSize="10" fontWeight="600">Telemetry</text>

                    {/* Feedback loop arrow */}
                    <path d="M 250 200 Q 130 200 130 165 Q 130 130 130 132" stroke="#818cf8" strokeWidth="1" strokeDasharray="4 2" fill="none" markerEnd="url(#arrowBlue)" />
                    <text x="145" y="165" fill="#818cf8" fontSize="9" fontWeight="600">Retrain</text>

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M 0 0 L 8 4 L 0 8 Z" fill="#818cf8" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M 0 0 L 8 4 L 0 8 Z" fill="#34d399" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M 0 0 L 8 4 L 0 8 Z" fill="#eab308" />
                      </marker>
                      <marker id="arrowPink" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                        <path d="M 0 0 L 8 4 L 0 8 Z" fill="#ec4899" />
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
                      title: 'Cloud Plane: Model Training',
                      desc: 'Models are trained using PyTorch or TensorFlow on GPU clusters. Training produces a full-precision (FP32) model that is too large for edge deployment. This is the starting point of the pipeline, not the end. Why train in the cloud? Training requires massive datasets (terabytes), multi-GPU parallelism, and hours-to-weeks of compute. No edge device can do this.',
                    },
                    {
                      title: 'Cloud Plane: Optimization Pipeline',
                      desc: 'The FP32 model passes through quantization (FP32 to INT8, 4x size reduction), pruning (remove low-magnitude weights, 30-70% sparsity), and operator fusion (merge BatchNorm into Conv, reduce memory bandwidth). Output: a device-ready model artifact in CoreML, TFLite, or ONNX format. This pipeline is the critical bridge between cloud-scale training and device-scale inference.',
                    },
                    {
                      title: 'Cloud Plane: Model Store',
                      desc: 'Versioned model artifacts are stored in S3 with metadata (target devices, experiment assignments, rollout percentage). The model store is the single source of truth for what model version should run on which device. CDN caches artifacts at edge PoPs for fast downloads.',
                    },
                    {
                      title: 'Cloud Plane: A/B Controller + OTA Service',
                      desc: 'The A/B Controller defines experiments (which devices get which model version). The OTA Service manages staged rollouts (1% → 5% → 25% → 100%) with automatic rollback if metrics degrade. Together they ensure safe, measurable model deployments.',
                    },
                    {
                      title: 'Edge Device: Model Manager + Runtime',
                      desc: 'The Model Manager downloads models during favorable conditions (Wi-Fi + charging), verifies integrity (SHA-256), and stores them locally. The Runtime Engine loads the model into the appropriate accelerator (NPU for neural ops, GPU for matrix ops, CPU as fallback) and executes inference. CoreML on iOS, TFLite on Android, ONNX Runtime for cross-platform.',
                    },
                    {
                      title: 'Edge Device: Telemetry Buffer + Hybrid Router',
                      desc: 'The Telemetry Buffer accumulates inference metrics (latency, confidence scores, error flags) and flushes them to the cloud during favorable network conditions. The Hybrid Router decides per-request whether to run inference locally or offload to a cloud endpoint, based on model availability, device thermal state, and network quality.',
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

          {/* ============ ON-DEVICE MODEL RUNTIME ============ */}
          <section id="on-device-runtime">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Deep Dive: On-Device Model Runtime
                </h2>
                <p>
                  The on-device runtime is the most performance-critical component in the entire system.
                  It must load a model, schedule operations across heterogeneous hardware accelerators,
                  manage memory within tight budgets, and execute inference within real-time deadlines.
                  There are four major runtimes in the ecosystem, each with distinct strengths.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Runtime</th>
                        <th>Platform</th>
                        <th>Accelerator Support</th>
                        <th>Model Format</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CoreML</td>
                        <td>iOS / macOS</td>
                        <td>Apple Neural Engine, Metal GPU, CPU</td>
                        <td>.mlmodel / .mlpackage</td>
                        <td>Apple ecosystem. Tightest hardware integration. Best perf on Apple silicon.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TFLite</td>
                        <td>Android / iOS / Linux</td>
                        <td>GPU (OpenCL/Vulkan), NNAPI, Hexagon DSP, EdgeTPU</td>
                        <td>.tflite (FlatBuffer)</td>
                        <td>Android-first. Widest device coverage. NNAPI delegates to vendor-specific NPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ONNX Runtime Mobile</td>
                        <td>Cross-platform</td>
                        <td>NNAPI, CoreML, DirectML, CUDA</td>
                        <td>.onnx (protobuf)</td>
                        <td>Cross-platform models. Single model file runs on iOS, Android, Windows, Linux.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NNAPI (Android)</td>
                        <td>Android 8.1+</td>
                        <td>Vendor NPUs (Qualcomm, Samsung, MediaTek)</td>
                        <td>HAL interface</td>
                        <td>Hardware abstraction. TFLite and ONNX delegate to NNAPI for NPU acceleration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Runtime Execution Flow
                </h3>
                <p>
                  When an app requests inference, the runtime performs several steps in sequence.
                  Understanding this flow is essential for optimizing latency and memory usage:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Model Loading (Cold Start)',
                      desc: 'The model file is memory-mapped (mmap) from local storage, avoiding a full copy into RAM. CoreML uses compiled .mlmodelc bundles; TFLite uses FlatBuffer format that requires no deserialization. Cold start takes 50-500ms depending on model size. This is done once at app launch, not per inference.',
                    },
                    {
                      title: 'Graph Compilation',
                      desc: 'The runtime analyzes the model graph and partitions it across available accelerators. Conv2D and MatMul operations route to the NPU. Resize and custom operations fall back to CPU. This partitioning is device-specific: a Snapdragon 8 Gen 3 supports different NPU operations than a MediaTek Dimensity 9300.',
                    },
                    {
                      title: 'Memory Allocation',
                      desc: 'Intermediate tensor buffers are pre-allocated in a memory arena. TFLite uses a static memory planner that analyzes tensor lifetimes and reuses memory for non-overlapping tensors. A model with 50MB of intermediate tensors might only need 15MB of actual RAM through buffer reuse.',
                    },
                    {
                      title: 'Inference Execution',
                      desc: 'Input data (image pixels, text tokens, audio samples) is written into the input tensor. The runtime executes operations in topological order, copying data between accelerators only when the execution device changes (e.g., NPU output feeds into a CPU post-processing step). Output tensors contain the result.',
                    },
                    {
                      title: 'Result Post-Processing',
                      desc: 'Raw model outputs (logits, feature maps) are converted to application-level results: bounding boxes, class labels, text tokens. This typically runs on CPU and takes 1-5ms. Results are cached if the same input might be queried again (e.g., repeated face detection on a paused video frame).',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Accelerator Delegation Strategy
                </h3>
                <p>
                  The choice of accelerator has a massive impact on latency and power consumption.
                  A well-designed runtime delegates operations to the optimal hardware:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Accelerator</th>
                        <th>Throughput (TOPS)</th>
                        <th>Power (W)</th>
                        <th>Efficiency (TOPS/W)</th>
                        <th>Best Operations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Neural Engine (Apple)</td>
                        <td>35 TOPS</td>
                        <td>~5W</td>
                        <td>7.0</td>
                        <td>Conv2D, MatMul, attention, standard neural ops</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hexagon NPU (Qualcomm)</td>
                        <td>45 TOPS</td>
                        <td>~6W</td>
                        <td>7.5</td>
                        <td>INT8 quantized ops, signal processing, always-on sensing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mobile GPU (Adreno/Mali)</td>
                        <td>2-5 TFLOPS</td>
                        <td>~3W</td>
                        <td>1.0</td>
                        <td>FP16 compute, custom shaders, operations NPU does not support</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU (ARM Cortex)</td>
                        <td>0.1-0.5 TOPS</td>
                        <td>~2W</td>
                        <td>0.1</td>
                        <td>Custom ops, control flow, pre/post processing, fallback for unsupported ops</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why NPU Over GPU for Inference?</strong>
                    Mobile GPUs are designed for graphics rendering (FP32/FP16 floating point, texture sampling).
                    NPUs are purpose-built for neural network operations (INT8 matrix multiplication, activation
                    functions). The NPU achieves 7x better energy efficiency (TOPS/W) than the GPU for neural
                    workloads. For battery-sensitive applications like always-on voice detection, this difference
                    is the margin between a viable product and a battery drain complaint.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fragmentation Problem</strong>
                    Android has thousands of device variants with different NPU capabilities. The Qualcomm Hexagon
                    DSP supports different operations than the Samsung Exynos NPU or MediaTek APU. A model
                    that runs on the NPU on a Pixel 8 might fall back to CPU on a Galaxy A54. The runtime
                    must handle this gracefully with per-device capability detection and dynamic delegation.
                    This is why TFLite uses NNAPI as an abstraction layer: it queries the device for supported
                    operations at runtime and delegates accordingly.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL OPTIMIZATION FOR EDGE ============ */}
          <section id="model-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Deep Dive: Model Optimization for Edge
                </h2>
                <p>
                  Model optimization is the most technically challenging part of the edge AI pipeline.
                  A <TechTooltip techId="pytorch">PyTorch</TechTooltip> model trained in the cloud is typically
                  too large and too slow for on-device inference. The optimization pipeline transforms it into a
                  compact, fast artifact that fits device constraints while preserving acceptable accuracy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Quantization
                </h3>
                <p>
                  Quantization reduces the numerical precision of model weights and activations. It is the
                  single most impactful optimization, often providing 4x size reduction and 2-4x speedup
                  with minimal accuracy loss.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Precision</th>
                        <th>Size Reduction</th>
                        <th>Speedup</th>
                        <th>Accuracy Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-Training Quantization (PTQ)</td>
                        <td>FP32 to INT8</td>
                        <td>4x</td>
                        <td>2-3x</td>
                        <td>0.5-2% accuracy drop. No retraining needed. Apply to any model in minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quantization-Aware Training (QAT)</td>
                        <td>FP32 to INT8</td>
                        <td>4x</td>
                        <td>2-4x</td>
                        <td>0.1-0.5% accuracy drop. Model learns to compensate for quantization during training. Best quality but requires retraining.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Quantization</td>
                        <td>FP32 weights, INT8 activations at runtime</td>
                        <td>2-4x</td>
                        <td>1.5-2x</td>
                        <td>Minimal. Weights quantized offline; activations quantized dynamically per batch. Good for LSTMs and transformers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16 Half-Precision</td>
                        <td>FP32 to FP16</td>
                        <td>2x</td>
                        <td>1.5-2x</td>
                        <td>Negligible. Most models tolerate FP16 with no accuracy loss. Supported natively on all mobile GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT4 / 4-bit Quantization</td>
                        <td>FP32 to INT4</td>
                        <td>8x</td>
                        <td>3-5x</td>
                        <td>2-5% accuracy drop. Used for LLMs on device (e.g., Gemma 2B in 4-bit fits in 1.5GB). Requires careful calibration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pruning
                </h3>
                <p>
                  Pruning removes weights or entire neurons that contribute minimally to model output.
                  A typical neural network has 30-90% redundant parameters that can be removed with
                  less than 1% accuracy degradation.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Unstructured pruning:</strong> Sets individual weights to zero based on magnitude.
                    Achieves 80-95% sparsity. However, sparse matrix operations are only faster on hardware
                    that supports sparse computation (Apple Neural Engine does; most mobile GPUs do not).
                    Without hardware support, the model is smaller on disk but no faster at runtime.
                  </li>
                  <li>
                    <strong>Structured pruning:</strong> Removes entire channels, attention heads, or layers.
                    Achieves 30-70% parameter reduction. Always results in a smaller, faster model because
                    the remaining structure is a valid dense model. Preferred for mobile deployment.
                  </li>
                  <li>
                    <strong>Lottery ticket hypothesis:</strong> Research shows that within a large model, there
                    exists a small subnetwork (the &quot;winning ticket&quot;) that can achieve the same accuracy
                    when trained from scratch. Iterative magnitude pruning can find these subnetworks,
                    yielding models 10-20x smaller with no accuracy loss. However, finding the ticket
                    requires expensive iterative training.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Operator Fusion
                </h3>
                <p>
                  Operator fusion merges multiple sequential operations into a single fused kernel,
                  reducing memory bandwidth and kernel launch overhead:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Conv + BatchNorm + ReLU:</strong> Three separate operations become one fused
                    operation. This eliminates two intermediate tensor writes and reads. On a typical
                    CNN with 50 convolution blocks, this saves 100 memory round-trips per inference.
                  </li>
                  <li>
                    <strong>Attention fusion:</strong> The Q/K/V projections, scaled dot-product, and
                    output projection in a transformer attention block can be fused into a single
                    FlashAttention-style kernel. This reduces memory from O(n squared) to O(n) and improves
                    latency by 2-3x for transformer models.
                  </li>
                  <li>
                    <strong>Constant folding:</strong> Operations with constant inputs (reshape of a fixed
                    tensor, multiply by a constant scale factor) are evaluated at compile time and replaced
                    with their results. This removes operations from the runtime graph entirely.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Knowledge Distillation
                </h3>
                <p>
                  When quantization and pruning cannot reduce a model enough, knowledge distillation trains
                  a smaller &quot;student&quot; model to mimic the behavior of the large &quot;teacher&quot; model:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Output distillation:</strong> The student learns to match the teacher&apos;s soft
                    probability outputs (with temperature scaling), capturing richer information than
                    hard labels alone. A 5MB student can achieve 95% of a 500MB teacher&apos;s accuracy.
                  </li>
                  <li>
                    <strong>Feature distillation:</strong> The student learns to match intermediate
                    representations (feature maps) of the teacher, preserving internal learned patterns.
                  </li>
                  <li>
                    <strong>Practical example:</strong> Apple&apos;s on-device Siri model is distilled from a
                    much larger cloud model. The cloud model provides high-quality training signal; the
                    distilled model runs in under 10ms on the Neural Engine.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Optimization Pipeline in Practice</strong>
                    A typical optimization pipeline chains these techniques: Start with a 400MB FP32 ResNet-152.
                    Apply structured pruning (50% channels) to get 200MB. Apply QAT to INT8 to get 50MB. Apply
                    operator fusion to reduce runtime memory by 40%. Final model: 50MB on disk, 30MB runtime
                    memory, 8ms inference on Apple Neural Engine. Original cloud model: 400MB, 150ms on cloud
                    GPU. The optimization pipeline made on-device inference possible.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OTA MODEL UPDATES & VERSIONING ============ */}
          <section id="ota-updates">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Deep Dive: OTA Model Updates and Versioning
                </h2>
                <p>
                  Decoupling model updates from app updates is one of the most impactful architectural
                  decisions in edge AI. Without OTA model updates, every model improvement requires an
                  app store submission (1-7 day review), user adoption (30-60% after 2 weeks), and a full
                  app download (100-500MB). OTA model updates bypass all of this, enabling daily model
                  deployments with targeted rollouts and instant rollback.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Delta Updates
                </h3>
                <p>
                  A full model download for every update is wasteful. When updating from model v2.3 to v2.4,
                  typically only 5-15% of weights change (fine-tuning on new data). Delta updates transmit
                  only the changed bytes:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Update Strategy</th>
                        <th>Download Size (50MB model)</th>
                        <th>CDN Egress (1B devices)</th>
                        <th>User Wait Time</th>
                        <th>Tradeoff</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Model Download</td>
                        <td>50MB</td>
                        <td>50 PB</td>
                        <td>30-120s on LTE</td>
                        <td>Simple implementation. Massive bandwidth waste. Users on metered plans will defer or reject.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Binary Delta (bsdiff)</td>
                        <td>3-8MB</td>
                        <td>3-8 PB</td>
                        <td>2-10s on LTE</td>
                        <td>Good compression for sequential weight changes. Requires previous version as base. Device must have both versions briefly during patching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Structured Delta (layer-level)</td>
                        <td>2-5MB</td>
                        <td>2-5 PB</td>
                        <td>1-5s on LTE</td>
                        <td>Only changed layers are transmitted. Runtime can hot-swap individual layers without reloading the full model. More complex client implementation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Delta (zstd)</td>
                        <td>1-3MB</td>
                        <td>1-3 PB</td>
                        <td>Under 3s on LTE</td>
                        <td>Delta + compression. Best bandwidth. Additional CPU cost for decompression on device (50-200ms). Worth it for the 95% bandwidth savings.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Staged Rollouts
                </h3>
                <p>
                  Deploying a new model to 1 billion devices simultaneously is reckless. If the model has
                  a regression (higher error rate, crash on certain inputs, excessive battery drain), the
                  damage is catastrophic and irreversible. Staged rollouts limit blast radius:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Canary (0.1%)',
                      desc: 'Deploy to 1M devices (internal employees and opt-in beta testers). Monitor for crashes, ANRs (Application Not Responding), and inference errors for 24-48 hours. If error rate exceeds baseline by 0.5%, automatic rollback triggers.',
                    },
                    {
                      title: 'Early Adopters (1%)',
                      desc: 'Expand to 10M devices across diverse hardware profiles (high-end, mid-range, low-end). Monitor device-specific metrics: does the model crash on MediaTek chips? Is inference 5x slower on 3GB RAM devices? Hold for 48-72 hours.',
                    },
                    {
                      title: 'Gradual Ramp (5% → 25% → 50%)',
                      desc: 'Progressive expansion with automated health checks at each gate. The rollout controller checks: inference latency p99 within 2x of baseline, crash rate under 0.01%, battery impact under threshold. Any violation pauses the rollout.',
                    },
                    {
                      title: 'Full Rollout (100%)',
                      desc: 'Deploy to all remaining devices. Continue monitoring for 7 days. The previous model version is retained on-device as a fallback. If a critical issue surfaces post-rollout, devices can revert to the previous version without a download.',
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
                  Model Versioning Schema
                </h3>
                <p>
                  A well-designed versioning scheme is essential for managing multiple concurrent model
                  versions across billions of devices. We use a semantic versioning approach adapted for
                  ML models:
                </p>
                <div style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: 8, padding: 20, marginTop: 12, fontFamily: 'monospace', fontSize: '0.9rem', color: '#e2e8f0', overflowX: 'auto' }}>
                  <pre style={{ margin: 0 }}>{`{
  "model_id": "text-classifier-v3",
  "version": "3.2.1",
  "format": "tflite",
  "precision": "int8",
  "size_bytes": 12582912,
  "sha256": "a1b2c3d4e5f6...",
  "min_sdk_version": "2.1.0",
  "target_devices": {
    "min_ram_mb": 3072,
    "supported_npus": ["hexagon", "ane", "exynos"],
    "min_android_api": 28,
    "min_ios_version": "15.0"
  },
  "experiment": {
    "id": "exp-2024-q4-text-v3",
    "cohort": "treatment_a",
    "rollout_pct": 25
  },
  "delta_from": "3.1.0",
  "delta_size_bytes": 2097152,
  "created_at": "2024-11-15T10:30:00Z"
}`}</pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Version Compatibility Matrix</strong>
                    The <code>min_sdk_version</code> field prevents deploying a model that uses operators
                    not supported by older runtime versions. The <code>target_devices</code> block prevents
                    deploying a model that requires 6GB RAM to a device with 3GB. This metadata is checked
                    client-side before downloading, saving bandwidth on models the device cannot run.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Rollback Strategy</strong>
                    Always keep the previous model version on device (storage cost: one extra model, 20-50MB).
                    If the new model causes crashes or accuracy regressions detected by on-device health checks,
                    the runtime can revert to the previous version immediately without a network download.
                    This is the edge equivalent of a <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                    rollback, but it must work offline.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HYBRID CLOUD-EDGE ARCHITECTURE ============ */}
          <section id="hybrid-cloud-edge">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">☁️</span>
                  Deep Dive: Hybrid Cloud-Edge Architecture
                </h2>
                <p>
                  Not every inference request should run on the device. Some tasks are too complex (large
                  language models with billions of parameters), some require data the device does not have
                  (knowledge graph lookups, multi-user aggregation), and some benefit from cloud-scale
                  compute (high-resolution image generation). The hybrid architecture provides a decision
                  framework for routing each request to the optimal execution environment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Routing Decision Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Run on Device</th>
                        <th>Offload to Cloud</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Size</td>
                        <td>Under 100MB (fits in device memory)</td>
                        <td>Over 100MB (LLMs, diffusion models)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Requirement</td>
                        <td>Under 50ms (real-time camera, keyboard)</td>
                        <td>Over 200ms acceptable (search ranking, recommendations)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Sensitivity</td>
                        <td>High (face images, health data, voice audio)</td>
                        <td>Low (anonymized queries, public content)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Connectivity</td>
                        <td>Unavailable or unreliable</td>
                        <td>Stable Wi-Fi or LTE with low latency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device Thermal State</td>
                        <td>Normal (NPU available)</td>
                        <td>Throttled (device is hot, NPU downclocked)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery Level</td>
                        <td>Above 20% (normal operation)</td>
                        <td>Below 10% (conserve battery, offload compute)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy Requirement</td>
                        <td>Approximate is acceptable (quick suggestions)</td>
                        <td>Maximum accuracy needed (medical, financial)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Hybrid Router Implementation
                </h3>
                <p>
                  The on-device Hybrid Router evaluates routing criteria in under 1ms using a simple
                  decision tree, not a complex ML model (we do not want to run inference to decide
                  where to run inference):
                </p>
                <div style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: 8, padding: 20, marginTop: 12, fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0', overflowX: 'auto' }}>
                  <pre style={{ margin: 0 }}>{`function routeInference(request, deviceState, networkState) {
  // 1. Privacy gate: sensitive data never leaves device
  if (request.privacySensitive) return ROUTE_DEVICE;

  // 2. Offline gate: no network means device-only
  if (!networkState.isConnected) return ROUTE_DEVICE;

  // 3. Model availability: if model not on device, must use cloud
  if (!deviceState.hasModel(request.modelId)) return ROUTE_CLOUD;

  // 4. Latency gate: real-time tasks stay on device
  if (request.maxLatencyMs < 50) return ROUTE_DEVICE;

  // 5. Thermal throttling: offload if device is overheating
  if (deviceState.thermalState === THERMAL_CRITICAL) return ROUTE_CLOUD;

  // 6. Battery conservation: offload if battery critical
  if (deviceState.batteryLevel < 0.10) return ROUTE_CLOUD;

  // 7. Accuracy gate: cloud model is more accurate
  if (request.requireMaxAccuracy) return ROUTE_CLOUD;

  // 8. Default: prefer device (lower latency, free compute)
  return ROUTE_DEVICE;
}`}</pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cloud Fallback Architecture
                </h3>
                <p>
                  When the router decides to offload to the cloud, the request is sent via{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> to a cloud inference endpoint. The cloud
                  inference service runs the full-precision (FP32) model on GPU instances, providing
                  higher accuracy than the quantized on-device model:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Serialization:</strong> Input data is serialized using Protocol Buffers (compact
                    binary format, 2-10x smaller than JSON). For images, the device sends a compressed JPEG
                    rather than raw pixels to minimize upload bandwidth.
                  </li>
                  <li>
                    <strong>Connection management:</strong> The device maintains a persistent gRPC connection
                    with HTTP/2 multiplexing. Connection setup cost (TLS handshake, ~100ms) is amortized
                    across multiple requests. If the connection drops, requests queue locally and retry
                    with exponential backoff.
                  </li>
                  <li>
                    <strong>Timeout and fallback:</strong> Cloud requests have a 500ms timeout. If the cloud
                    does not respond within 500ms, the device falls back to the local model (if available)
                    or returns a cached result. The user never sees a spinner.
                  </li>
                  <li>
                    <strong>Result caching:</strong> Cloud inference results are cached on device with a TTL
                    (e.g., 1 hour for content recommendations, 24 hours for language model responses to
                    identical queries). This reduces redundant cloud calls and improves offline experience.
                  </li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Split Inference: The Advanced Pattern</strong>
                    For transformer models, split inference runs the first N layers on-device and the remaining
                    layers in the cloud. The device sends intermediate activations (a small tensor, typically
                    under 100KB) instead of the raw input (a 5MB image). This preserves privacy (the cloud
                    never sees the original data) while leveraging cloud compute for the expensive later layers.
                    Google uses this pattern for some on-device NLP features.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TELEMETRY COLLECTION & ANALYTICS ============ */}
          <section id="telemetry">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Deep Dive: Telemetry Collection and Analytics
                </h2>
                <p>
                  Without telemetry, you are flying blind. You do not know if the model is performing well
                  on real-world data, which devices are experiencing crashes, or whether the latest update
                  improved accuracy. But collecting telemetry from 1 billion devices introduces its own
                  challenges: bandwidth constraints, battery impact, privacy regulations, and sheer data volume.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Battery-Aware Collection Strategy
                </h3>
                <p>
                  Telemetry collection must be invisible to the user. If sending metrics drains battery or
                  uses noticeable data, users will disable the feature or uninstall the app. The collection
                  strategy adapts to device state:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Device State</th>
                        <th>Collection Behavior</th>
                        <th>Upload Behavior</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Charging + Wi-Fi</td>
                        <td>Full metrics (latency histograms, confidence distributions, error traces)</td>
                        <td>Immediate flush, batch upload every 5 min</td>
                        <td>No battery or bandwidth concern. Maximize data collection quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery + Wi-Fi</td>
                        <td>Sampled metrics (10% of inferences)</td>
                        <td>Batch upload every 30 min</td>
                        <td>Reduce CPU wakeups to save battery. Wi-Fi upload is free for most users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery + Cellular</td>
                        <td>Critical metrics only (crash reports, error counts)</td>
                        <td>Piggyback on existing network requests</td>
                        <td>Minimize cellular data usage. Only send data that requires immediate attention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low Battery (under 15%)</td>
                        <td>Buffer to disk, no active collection</td>
                        <td>Deferred until charging</td>
                        <td>User is about to lose their phone. Do not contribute to battery anxiety.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Bandwidth-Aware Upload Protocol
                </h3>
                <p>
                  The telemetry upload pipeline is designed to minimize network impact:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>On-device aggregation:</strong> Instead of sending 7,500 individual inference
                    latency values per day, the device computes a histogram (p50, p90, p99, min, max, count)
                    and sends 6 numbers. This reduces per-metric upload from 60KB to 48 bytes — a 1,250x
                    compression ratio.
                  </li>
                  <li>
                    <strong>Differential encoding:</strong> For time-series metrics that change slowly
                    (accuracy proxy scores), send only the delta from the previous report. If accuracy
                    has not changed, send nothing.
                  </li>
                  <li>
                    <strong>Protobuf serialization:</strong> All telemetry payloads use Protocol Buffers,
                    which are 3-10x smaller than JSON. A typical daily telemetry report compresses to
                    under 5KB per device.
                  </li>
                  <li>
                    <strong>Batched upload:</strong> Metrics are buffered in an on-device SQLite database
                    and uploaded in batches. Batching amortizes TLS handshake overhead (100ms per connection)
                    and HTTP headers across many data points.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cloud-Side Telemetry Pipeline
                </h3>
                <p>
                  On the cloud side, the telemetry pipeline must handle 120TB/day of ingress from
                  1B devices. The pipeline uses <TechTooltip techId="kafka">Kafka</TechTooltip> for
                  ingestion, stream processing for real-time alerts, and batch processing for
                  deep analytics:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Ingestion (Kafka)',
                      desc: 'Device telemetry arrives at regional API gateways and is published to Kafka topics partitioned by model_id. Kafka handles burst ingestion (devices coming online simultaneously after a connectivity gap) with its append-only log. Retention: 7 days for reprocessing.',
                    },
                    {
                      title: 'Stream Processing (Flink / Kafka Streams)',
                      desc: 'Real-time consumers compute rolling aggregates: p99 latency per model version per device class, error rate trends, crash spike detection. If error rate for model v3.2 exceeds 0.5% in a 5-minute window, an alert fires and the OTA rollout pauses automatically.',
                    },
                    {
                      title: 'Data Lake (S3 + Parquet)',
                      desc: 'Raw telemetry is written to S3 in Parquet format, partitioned by date/model_id/device_class. This enables batch analytics: "What is the accuracy distribution of model v3.2 across all Samsung Galaxy devices?" queries that scan terabytes of historical data.',
                    },
                    {
                      title: 'Dashboards (Grafana)',
                      desc: 'Grafana dashboards powered by Prometheus for cloud service metrics and the data lake for device-side metrics. Key dashboards: Model Rollout Health (per-version error rates during staged rollout), Device Coverage (what percentage of devices are running the latest model), Latency Distribution (per-model, per-device-class inference latency histograms).',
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
                  Privacy-Preserving Telemetry
                </h3>
                <p>
                  Telemetry must never compromise user privacy. The system employs multiple privacy
                  protection layers:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>On-device aggregation:</strong> Raw inference inputs and outputs never leave the
                    device. Only aggregate statistics (counts, histograms, error flags) are uploaded. The
                    cloud never sees what the user typed, photographed, or said.
                  </li>
                  <li>
                    <strong>Differential privacy:</strong> Noise is added to aggregated metrics before upload.
                    For example, if the local accuracy proxy is 94.2%, the device reports a value drawn from
                    a Laplacian distribution centered at 94.2% with calibrated noise. Individual device
                    contributions are statistically unrecoverable, but aggregate trends emerge across
                    millions of reports.
                  </li>
                  <li>
                    <strong>Federated analytics:</strong> For metrics that require raw-data-level analysis
                    (e.g., which input patterns cause misclassifications), the analysis runs on-device and
                    only the result (a gradient update or a count) is sent to the cloud. Apple uses this
                    approach for Siri improvement.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring with <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip></strong>
                    <br />
                    The cloud coordination plane (OTA service, model store, telemetry pipeline) is monitored
                    using standard cloud-native tooling. Prometheus scrapes metrics from each service:
                    OTA delivery success rate, CDN cache hit ratio, Kafka consumer lag, model download
                    completion rate. Grafana renders dashboards with automated alerts. This is distinct from
                    device-side telemetry — it monitors the infrastructure that manages the devices.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ A/B TESTING ON DEVICE ============ */}
          <section id="ab-testing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  Deep Dive: A/B Testing on Device
                </h2>
                <p>
                  A/B testing is how you know whether model v3.2 is actually better than v3.1. Without
                  controlled experiments, you are making deployment decisions based on offline benchmarks,
                  which frequently diverge from real-world performance. On-device A/B testing adds unique
                  challenges: experiment assignment must work offline, metric collection is delayed, and
                  the experiment framework itself must not impact inference latency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Flag Architecture
                </h3>
                <p>
                  The experiment framework is built on feature flags — configuration values that control
                  which model version, inference strategy, or feature variant a device uses. Flags are
                  evaluated locally on the device with no network call:
                </p>
                <div style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: 8, padding: 20, marginTop: 12, fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0', overflowX: 'auto' }}>
                  <pre style={{ margin: 0 }}>{`// Feature flag configuration (synced from cloud periodically)
{
  "experiments": [
    {
      "id": "exp-text-model-v32",
      "description": "Compare text classifier v3.2 vs v3.1",
      "status": "running",
      "start_date": "2024-11-01",
      "end_date": "2024-11-30",
      "allocation": 0.10,
      "cohorts": {
        "control": {
          "weight": 0.50,
          "config": { "model_version": "3.1.0" }
        },
        "treatment": {
          "weight": 0.50,
          "config": { "model_version": "3.2.0" }
        }
      },
      "targeting": {
        "min_os_version": "15.0",
        "device_classes": ["high_end", "mid_range"],
        "regions": ["US", "GB", "DE"]
      },
      "guardrails": {
        "max_latency_regression_ms": 10,
        "max_crash_rate_increase": 0.001,
        "max_battery_impact_increase_pct": 0.5
      }
    }
  ]
}`}</pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cohort Assignment
                </h3>
                <p>
                  Devices are assigned to experiment cohorts using a deterministic hash function that
                  works offline:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Hash-based assignment:</strong> <code>cohort = hash(device_id + experiment_id) % 1000</code>.
                    If the result is under <code>allocation * 1000</code>, the device is in the experiment.
                    The cohort (control vs treatment) is determined by a secondary hash. This is deterministic:
                    the same device always gets the same assignment for the same experiment, even without
                    network connectivity.
                  </li>
                  <li>
                    <strong>Consistent assignment across sessions:</strong> Because the hash is deterministic,
                    a device does not flip between control and treatment across app launches. This prevents
                    contamination of experiment results.
                  </li>
                  <li>
                    <strong>Mutual exclusion:</strong> Some experiments conflict (you cannot simultaneously test
                    model v3.2 and a new inference runtime). The flag system supports exclusion groups:
                    if a device is in experiment A, it is excluded from experiment B. Implemented by
                    partitioning the hash space.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Experiment Metrics and Analysis
                </h3>
                <p>
                  Each experiment defines primary metrics (what you are trying to improve) and guardrail
                  metrics (what must not regress):
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric Type</th>
                        <th>Examples</th>
                        <th>Collection Method</th>
                        <th>Decision Criteria</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Primary (success)</td>
                        <td>Prediction accuracy proxy, user engagement with ML-powered feature</td>
                        <td>On-device measurement, uploaded in telemetry batches</td>
                        <td>Treatment must show statistically significant improvement (p &lt; 0.05) over control</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Guardrail (safety)</td>
                        <td>Inference latency p99, crash rate, battery drain per hour</td>
                        <td>Automatic device instrumentation, always-on</td>
                        <td>Treatment must not regress beyond defined thresholds vs control</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Diagnostic</td>
                        <td>Model load time, memory usage, NPU utilization, thermal frequency</td>
                        <td>Sampled (10%) to reduce telemetry volume</td>
                        <td>Informational only. Used to debug regressions in primary/guardrail metrics.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Experiment Lifecycle
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Configuration Sync',
                      desc: 'The device syncs experiment configurations from the cloud every 6-24 hours (or on app launch if stale). Configuration is cached locally in a lightweight key-value store. Total config size: typically under 50KB for hundreds of experiments.',
                    },
                    {
                      title: 'Local Evaluation',
                      desc: 'When the app requests an inference, the experiment framework evaluates all active flags in under 0.1ms (simple hash comparisons). The winning configuration determines which model version loads and which inference parameters apply.',
                    },
                    {
                      title: 'Metric Attribution',
                      desc: 'Every telemetry event is tagged with the experiment_id and cohort. This enables clean attribution: "Did the latency increase because of model v3.2 or because of a separate runtime experiment running simultaneously?"',
                    },
                    {
                      title: 'Automated Decision',
                      desc: 'After the experiment reaches sufficient statistical power (typically 1-2 weeks for model experiments), the analysis pipeline automatically computes confidence intervals. If the treatment wins on primary metrics without regressing guardrails, the system recommends full rollout. If guardrails are violated, it recommends rollback.',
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
                    <strong>Interaction Effects</strong>
                    When running multiple experiments simultaneously (model version + runtime optimization +
                    quantization strategy), interaction effects can confound results. A model that performs
                    well with the old runtime might perform poorly with the new runtime. Mitigate this by
                    running experiments in layers with orthogonal hash spaces, and monitoring cross-experiment
                    metric correlations in the analysis pipeline.
                  </div>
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every system has failure modes. Proactively identifying bottlenecks and designing
                  mitigations demonstrates that you have built real systems, not just drawn diagrams.
                  Edge AI introduces unique failure modes because you do not control the execution
                  environment.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Without Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Cold Start</td>
                        <td>First inference after app launch takes 500ms+ to load model from disk</td>
                        <td>Memory-map (mmap) the model file instead of loading into heap. Pre-warm during app splash screen. Cache compiled model graph for subsequent launches.</td>
                        <td>User sees 500ms delay on first interaction. Perceived as app lag, not ML overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thermal Throttling</td>
                        <td>Sustained inference (camera effects) heats the SoC, NPU downclocks by 50%</td>
                        <td>Thermal-aware scheduling: reduce inference frequency from 30fps to 15fps when thermal state rises. Switch to a smaller model variant. Notify the user that effects quality is reduced.</td>
                        <td>NPU silently downclocks. Inference latency doubles. Camera preview stutters. User perceives app as broken.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OTA Thundering Herd</td>
                        <td>Model rollout to 100% triggers 1B simultaneous CDN requests</td>
                        <td>Jittered rollout: each device adds a random delay of 0-24 hours before downloading. CDN pre-warms model at edge PoPs before rollout starts. Rate limiting per-region.</td>
                        <td>CDN origin overwhelmed. Download failures cascade. Devices retry aggressively, amplifying the problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Pressure</td>
                        <td>Multiple ML models loaded simultaneously exceed available RAM</td>
                        <td>LRU model eviction: unload least-recently-used model when memory pressure rises. Model prioritization: keyboard model stays loaded; photo filter model loads on demand. Share weights across models (multi-task architectures).</td>
                        <td>OS kills the app to reclaim memory. User loses their work. App restart triggers cold start delay again.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device Fragmentation</td>
                        <td>Model uses an operator not supported by a specific device NPU</td>
                        <td>Operator compatibility matrix checked before deployment. Device-specific model variants (high-end with all NPU ops, low-end with CPU-compatible ops). Graceful fallback to CPU for unsupported operators.</td>
                        <td>Inference crashes on unsupported device. User reports a bug. Difficult to reproduce since it is device-specific.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Burst</td>
                        <td>Devices reconnect after an outage, flushing buffered telemetry simultaneously</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> absorbs bursts with its append-only log. Per-device rate limiting on the API gateway. Telemetry upload includes jitter to spread reconnection storms.</td>
                        <td>Telemetry pipeline overloaded. Metric lag increases. Rollout health monitoring becomes unreliable during the exact moment it is most needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta Update Chain Breaks</td>
                        <td>Device missed model v3.1, so delta from v3.1 to v3.2 cannot apply</td>
                        <td>Maintain delta patches from the last 3 versions. If no applicable delta exists, fall back to full model download. The model manifest advertises available delta base versions so the device can choose the optimal patch.</td>
                        <td>Device stuck on an old model version indefinitely. No way to reach the latest version without a full download.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: &quot;The
                    biggest risk in this design is thermal throttling during sustained camera inference.
                    Here is how I would mitigate it...&quot; This instantly signals senior-level thinking.
                    Edge-specific bottlenecks (thermal throttling, memory pressure, fragmentation) are
                    especially impressive because they show you understand device constraints, not just
                    cloud scaling.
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
                  making the &quot;right&quot; choice — it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-device over cloud inference</td>
                        <td>Sub-50ms latency, offline availability, user privacy, zero server cost per inference</td>
                        <td>Limited model size (100MB max), lower accuracy than cloud FP32 model, device-specific optimization effort</td>
                        <td>For real-time features (camera, keyboard, voice), cloud latency is unacceptable. Privacy regulations (GDPR) increasingly require on-device processing. Free per-inference compute scales with device sales.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 quantization over FP32</td>
                        <td>4x smaller model, 2-4x faster inference, fits NPU hardware (INT8-native)</td>
                        <td>0.5-2% accuracy degradation, quantization pipeline complexity, per-model calibration required</td>
                        <td>The accuracy drop is imperceptible to users. The size and speed gains make the difference between a model that fits on device and one that does not. NPUs are optimized for INT8; FP32 falls back to CPU (10x slower).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta updates over full downloads</td>
                        <td>90% bandwidth reduction, faster updates, lower cellular cost for users</td>
                        <td>Implementation complexity, delta chain management, storage for base + delta on device</td>
                        <td>At 1B devices, the bandwidth savings is 45PB per update. Without delta updates, cellular users would reject model downloads, creating a fragmented device fleet with mismatched model versions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OTA model updates over app store updates</td>
                        <td>Daily model deployments, no app store review delay, targeted rollouts, instant rollback</td>
                        <td>More complex client infrastructure, risk of model-app version mismatch, larger app storage footprint</td>
                        <td>App store updates take 1-7 days for review and weeks for full user adoption. ML model quality degrades rapidly with stale training data. Daily deployment capability is a competitive advantage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Platform-native runtimes over cross-platform</td>
                        <td>Best performance per platform (CoreML on iOS is 30-50% faster than cross-platform ONNX)</td>
                        <td>Maintaining two optimization pipelines (CoreML + TFLite), two model formats, two deployment paths</td>
                        <td>Performance is the primary metric for on-device ML. A 30% latency reduction means the difference between 30fps and 20fps for camera effects. Users notice this. The engineering cost of dual pipelines is justified by the performance gain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery-aware telemetry over always-on</td>
                        <td>Invisible to user, no battery complaints, compliant with OS background restrictions</td>
                        <td>Delayed metric visibility (up to 24h for low-battery devices), sampling bias (more data from charging devices)</td>
                        <td>If telemetry visibly drains battery, users disable it, and you get zero data instead of delayed data. Sampling bias is correctable with inverse propensity weighting in the analysis pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid routing over device-only</td>
                        <td>Support for tasks that exceed device capability, graceful degradation under thermal throttling</td>
                        <td>Network dependency for some features, additional latency for cloud-routed requests, cloud serving costs</td>
                        <td>Some tasks (7B LLMs, complex image generation) simply cannot run on current mobile hardware. Refusing to serve these tasks is worse than serving them with higher latency from the cloud. As hardware improves, more tasks will migrate to device.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Accuracy-Efficiency Frontier</strong>
                    <br />
                    The fundamental trade-off in edge AI is accuracy vs efficiency. Every optimization
                    (quantization, pruning, distillation) trades some accuracy for smaller size and faster
                    execution. The art is finding the sweet spot where accuracy loss is imperceptible to users
                    but the efficiency gains are dramatic. This is model-specific and task-specific: a 2%
                    accuracy drop in a photo filter is invisible, but a 2% accuracy drop in medical imaging
                    could be dangerous. Always benchmark against the actual user experience, not abstract
                    accuracy numbers.
                    <br /><br />
                    <strong>Device coverage vs optimization depth:</strong> Optimizing for every device variant
                    is impossible (thousands of Android devices). The practical approach is to create 3-4 model
                    tiers (high-end NPU, mid-range GPU, low-end CPU) and assign devices to tiers based on
                    capability detection at runtime. This covers 95%+ of devices with manageable engineering
                    effort.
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
                  <li><span>1.</span>&quot;Core ML Documentation&quot; - Apple Developer (on-device model deployment and optimization)</li>
                  <li><span>2.</span>&quot;TensorFlow Lite Guide&quot; - Google (mobile and edge deployment with NNAPI delegation)</li>
                  <li><span>3.</span>&quot;ONNX Runtime Mobile&quot; - Microsoft (cross-platform inference engine for edge devices)</li>
                  <li><span>4.</span>&quot;Quantization and Training of Neural Networks for Efficient Integer-Arithmetic-Only Inference&quot; - Jacob et al., Google (INT8 quantization theory)</li>
                  <li><span>5.</span>&quot;The Lottery Ticket Hypothesis&quot; - Frankle and Carlin, MIT (pruning theory and sparse networks)</li>
                  <li><span>6.</span>&quot;Designing Machine Learning Systems&quot; by Chip Huyen (O&apos;Reilly) - Chapters on deployment and monitoring</li>
                  <li><span>7.</span>&quot;On-Device Machine Learning&quot; - Apple WWDC (Neural Engine optimization and CoreML best practices)</li>
                  <li><span>8.</span>&quot;Efficient Deep Learning: A Survey on Making Deep Learning Models Smaller, Faster, and Better&quot; - Menghani, Google</li>
                  <li><span>9.</span>&quot;MLOps: Continuous Delivery for Machine Learning&quot; - Google Cloud (model versioning and deployment pipelines)</li>
                  <li><span>10.</span>&quot;Federated Learning: Challenges, Methods, and Future Directions&quot; - Li et al. (privacy-preserving model improvement from edge data)</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📊' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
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

export default EdgeAIInference;
