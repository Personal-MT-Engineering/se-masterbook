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
  { id: 'fedavg', label: 'Federated Averaging (FedAvg)' },
  { id: 'client-selection', label: 'Client Selection & Heterogeneity' },
  { id: 'privacy', label: 'Privacy Preservation' },
  { id: 'communication', label: 'Communication Efficiency' },
  { id: 'aggregation', label: 'Model Aggregation Strategies' },
  { id: 'cross-device-silo', label: 'Cross-Device vs Cross-Silo' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function FederatedLearning() {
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
            <h1 className="problem-detail__title">Design a Federated Learning System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #62</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Google, Apple, Meta, NVIDIA, OpenMined</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--caching">Security</span>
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
                    <span className="summary-box__item-value">Design a system that trains ML models across decentralized devices without sharing raw data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ participating devices, 100+ communication rounds, sub-second aggregation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Privacy preservation, non-IID data, communication efficiency, secure aggregation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">gRPC, PyTorch, Kubernetes, Kafka, Redis, Differential Privacy, Secure Aggregation</span>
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
                  Federated Learning (FL) is a machine learning paradigm where a model is trained across
                  multiple decentralized devices or servers holding local data samples, without exchanging
                  the raw data itself. Instead of centralizing all training data in one location, the model
                  is sent to the data, trained locally, and only model updates (gradients or weights) are
                  sent back to a central server for aggregation.
                </p>
                <p>
                  Google introduced the concept in 2016 with their landmark paper on Federated Averaging
                  (FedAvg), initially applying it to improve next-word prediction on Android keyboards
                  (Gboard). Since then, federated learning has been adopted by <strong>Apple</strong> for
                  Siri improvements, <strong>Google</strong> for search suggestions, <strong>Meta</strong> for
                  ad ranking, and <strong>NVIDIA</strong> for medical imaging across hospitals through their
                  NVIDIA FLARE framework.
                </p>
                <p>
                  The fundamental insight is simple but powerful: in a world of increasing privacy regulation
                  (GDPR, CCPA, HIPAA), moving computation to the data is often the only viable option.
                  A hospital cannot legally share patient MRI scans with a central server. A smartphone user
                  should not have their typing history uploaded to the cloud. Federated learning solves both
                  problems by keeping data on-device while still enabling collaborative model training.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Federated Learning is increasingly common in ML system design interviews at Google, Apple,
                    and Meta. It tests your understanding of distributed systems, privacy-preserving computation,
                    and ML training pipelines simultaneously. Start by clarifying whether the interviewer wants
                    a cross-device (millions of phones) or cross-silo (few hospitals) architecture, as they have
                    fundamentally different constraints.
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
                  Designing a federated learning system is fundamentally different from designing a typical
                  distributed application. The core tension is between <strong>model quality</strong> (we want
                  as much data as possible) and <strong>privacy</strong> (we cannot see the data). Every
                  architectural decision navigates this tension. Here is the systematic reasoning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  A federated learning system, at its core, performs four operations in a loop:
                </p>
                <ul className="inline-list">
                  <li><strong>Model Distribution:</strong> A central server broadcasts the current global model to selected clients.</li>
                  <li><strong>Local Training:</strong> Each client trains the model on its private data for several local epochs.</li>
                  <li><strong>Update Collection:</strong> Clients send model updates (gradients or weight deltas) back to the server.</li>
                  <li><strong>Secure Aggregation:</strong> The server combines all client updates into an improved global model without seeing individual updates.</li>
                </ul>
                <p>
                  This cycle repeats for hundreds of <strong>communication rounds</strong> until the model
                  converges. The decomposition reveals key asymmetries: model distribution is a broadcast
                  (one-to-many), while update collection is a fan-in (many-to-one). The server never sees
                  raw data, only encrypted or noised model updates.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you frame the problem as "a training loop distributed across untrusted devices with
                    privacy constraints," the interviewer immediately knows you understand that this is not
                    just a MapReduce problem. The privacy requirement changes everything about the architecture.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank by difficulty to know where to invest
                  design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Preservation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Model updates can leak training data through gradient inversion attacks. Must apply differential privacy and secure aggregation without destroying model utility.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Non-IID Data Handling</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Device data is not independently and identically distributed. A Spanish speaker and a Japanese speaker have completely different typing patterns. Standard SGD diverges on non-IID data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Communication Efficiency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Sending a 100M parameter model over mobile networks is expensive. With 10M devices and 100 rounds, naive approach transfers 1 exabyte of data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Selection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Devices are heterogeneous: different hardware, battery levels, network speeds. Slow devices (stragglers) delay entire rounds. Must select clients that will actually complete training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Serving</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard model deployment. Well-understood problem once the model is trained.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Privacy and data heterogeneity are the hardest problems. These are
                  where 70% of your design depth should go. An interviewer will probe your understanding of
                  differential privacy budgets (epsilon) and how non-IID data causes gradient divergence.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M+ eligible devices</strong> — We cannot communicate with all of them every round.
                    At 100MB per model, broadcasting to 10M devices requires 1 PB of bandwidth per round.
                    This forces us to select a small subset (1,000-10,000) per round.
                  </li>
                  <li>
                    <strong>100+ communication rounds</strong> — The training loop must be orchestrated over
                    hours or days. Each round has a deadline (straggler cutoff). This requires robust
                    orchestration with timeout handling.
                  </li>
                  <li>
                    <strong>Privacy budget epsilon of 1-10</strong> — Differential privacy noise must be calibrated
                    across rounds. Each round consumes a portion of the total budget. Once the budget is
                    exhausted, training must stop. This caps the number of rounds.
                  </li>
                  <li>
                    <strong>Heterogeneous devices</strong> — Training on a flagship phone takes 30 seconds;
                    on a 3-year-old budget phone, 5 minutes. The system must handle 10x variance in compute time.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  We evaluate three broad architectural options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Training</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Requires all data in one location. Violates privacy regulations (GDPR, HIPAA). Users and organizations will not share raw data. This is the problem federated learning was invented to solve.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peer-to-Peer (Decentralized FL)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>No central server; devices communicate directly. Eliminates single point of failure but introduces massive coordination complexity. Gossip protocols for model sharing are slow to converge. Better for research, not production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Orchestration (Star Topology)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Central server orchestrates rounds, selects clients, and aggregates updates. Clients only communicate with the server, never with each other. Simple coordination, proven at scale by Google and Apple. Server never sees raw data, only aggregated updates.</td>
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
                      title: 'High-Level Architecture',
                      desc: 'Draw the central server, client fleet, and communication channels. Identify the aggregation service, privacy module, client selector, and model registry.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into secure aggregation and differential privacy. Design the noise injection pipeline, privacy budget tracker, and cryptographic aggregation protocol.',
                    },
                    {
                      title: 'Communication Protocol Design',
                      desc: 'Define how model weights are compressed, quantized, and transmitted. Design the gRPC service contracts between server and clients.',
                    },
                    {
                      title: 'Client Selection Algorithm',
                      desc: 'Design the selection criteria: device eligibility (battery, network, idle state), data quantity thresholds, and stratified sampling for data diversity.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the bandwidth budget work? Can the aggregation server handle 10,000 concurrent uploads? Does the privacy budget last for 100 rounds? Numbers catch wishful thinking.',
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
                    Many candidates treat federated learning as "just distributed training." It is not.
                    Distributed training (like Horovod or PyTorch DDP) assumes trusted workers, IID data
                    partitions, fast interconnects, and no privacy constraints. Federated learning has none
                    of these assumptions. If your design looks like a standard parameter server, you have
                    missed the core challenges.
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
                  In an interview, discuss these with the interviewer to scope the problem. For federated
                  learning, the privacy requirements fundamentally constrain every subsequent design decision.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Train ML models across distributed devices without collecting raw data</li>
                      <li>Support configurable communication rounds with convergence monitoring</li>
                      <li>Select eligible clients based on device state, data quantity, and diversity</li>
                      <li>Aggregate model updates using secure aggregation protocols</li>
                      <li>Apply differential privacy with configurable epsilon budgets</li>
                      <li>Compress and quantize model updates for bandwidth efficiency</li>
                      <li>Support both cross-device (mobile phones) and cross-silo (organizations) modes</li>
                      <li>Checkpoint and version global models after each aggregation round</li>
                      <li>Monitor training progress: loss curves, participation rates, convergence metrics</li>
                      <li>Handle stragglers with configurable timeout and minimum participation thresholds</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Privacy: Raw data never leaves the client device</li>
                      <li>Privacy budget: Total epsilon across all rounds must not exceed configured limit</li>
                      <li>Fault tolerance: System continues if up to 50% of selected clients drop out mid-round</li>
                      <li>Scalability: Support 10M+ eligible devices with 1K-10K participating per round</li>
                      <li>Communication: Model updates compressed to less than 10% of original size</li>
                      <li>Latency: Each communication round completes within a configurable deadline (5-30 min)</li>
                      <li>Security: Updates encrypted in transit and during aggregation</li>
                      <li>Auditability: Full lineage tracking of model versions, participants, and privacy spend</li>
                      <li>Convergence: Achieve within 10% of centralized training accuracy</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Raw data never leaves the device"</strong> — This is not just a policy statement; it
                    is an architectural constraint that eliminates entire categories of solutions. No centralized
                    data lake, no data preprocessing pipeline, no feature store. All feature engineering happens
                    on-device. This forces us to ship executable training code to clients, not just model weights.
                    <br /><br />
                    <strong>"Total epsilon must not exceed configured limit"</strong> — Differential privacy budgets
                    are finite and non-renewable. Each round consumes a fraction of the budget through noise
                    injection. If you run too many rounds, you either exhaust the budget (training stops) or
                    add so much noise per round that the model cannot learn. This creates a fundamental tension
                    between model quality and privacy that drives the design of every component.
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
                  Back-of-the-envelope calculations for federated learning are critical because bandwidth is
                  the primary bottleneck. Unlike centralized training where data moves over datacenter
                  interconnects (100 Gbps+), federated learning communicates over mobile networks (1-50 Mbps).
                  Every byte matters.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Eligible Devices</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5,000</div>
                    <div className="estimation-card__label">Per-Round Participants</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100</div>
                    <div className="estimation-card__label">Communication Rounds</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10MB</div>
                    <div className="estimation-card__label">Compressed Model Size</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Model Size</td>
                        <td>50M params x 4 bytes (FP32)</td>
                        <td><code>200 MB</code></td>
                        <td>Too large for mobile upload. Must compress to less than 10 MB via quantization and sparsification.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Round Download BW</td>
                        <td>5,000 clients x 10 MB model</td>
                        <td><code>50 GB/round</code></td>
                        <td>Manageable for a CDN-backed distribution. Model download is a broadcast problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Round Upload BW</td>
                        <td>5,000 clients x 10 MB update</td>
                        <td><code>50 GB/round</code></td>
                        <td>Aggregation server must handle 50 GB of concurrent uploads within the round deadline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Training BW</td>
                        <td>100 GB/round x 100 rounds</td>
                        <td><code>10 TB total</code></td>
                        <td>Network cost is significant. Every 10% compression improvement saves 1 TB of transfer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Training Time</td>
                        <td>5 local epochs x 1K samples x 10ms/sample</td>
                        <td><code>50 seconds</code></td>
                        <td>Acceptable for nighttime training on idle phones. Must not impact user experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggregation Throughput</td>
                        <td>5,000 updates x 50M params</td>
                        <td><code>250B FP ops</code></td>
                        <td>Weighted averaging is embarrassingly parallel. A single GPU can aggregate in seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Budget Per Round</td>
                        <td>Total epsilon 8 / 100 rounds</td>
                        <td><code>epsilon = 0.08/round</code></td>
                        <td>Very tight per-round budget. Requires careful noise calibration. Advanced composition theorems (Renyi DP) help.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Checkpoint Storage</td>
                        <td>100 rounds x 200 MB</td>
                        <td><code>20 GB</code></td>
                        <td>Trivial storage requirement. Keep all checkpoints for rollback and audit.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Bandwidth-Bound, Not Compute-Bound</strong>
                    Unlike centralized training which is GPU-bound, federated learning is bandwidth-bound.
                    A single client can train for 50 seconds (compute is cheap on-device), but uploading
                    a 200 MB model update over a 5 Mbps connection takes 320 seconds. This 6x gap
                    between compute and communication time is why <strong>communication efficiency</strong> is
                    the most impactful optimization. Reducing model update size by 95% (via compression and
                    quantization) shifts the bottleneck from network to compute, which is exactly where we want it.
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
                      title: 'Why a Central Orchestrator (not peer-to-peer)?',
                      desc: 'Constraint: 10M devices must coordinate training rounds with strict privacy budgets and deadlines. Peer-to-peer gossip protocols have O(n log n) communication complexity and non-deterministic convergence — impossible to guarantee privacy budget compliance. A central orchestrator provides deterministic round management, global privacy accounting, and simple client coordination. Google\'s production FL system uses this topology. The orchestrator never sees raw data — only aggregated, noised model updates.',
                    },
                    {
                      title: 'Why Secure Aggregation (not plain averaging)?',
                      desc: 'Constraint: Even model updates (gradients) can leak private data. Researchers have demonstrated gradient inversion attacks that reconstruct training images from gradients with pixel-level accuracy. Secure aggregation uses cryptographic protocols (Shamir secret sharing or homomorphic encryption) so the server only sees the sum of all client updates, never any individual update. The computational overhead is 2-5x, but privacy is non-negotiable.',
                    },
                    {
                      title: 'Why Differential Privacy (in addition to secure aggregation)?',
                      desc: 'Constraint: Even the aggregated result can leak information about individual participants through membership inference attacks. Differential privacy adds calibrated noise to the aggregated update, providing a mathematical guarantee (quantified by epsilon) that no individual client\'s data significantly influences the output. Secure aggregation protects updates in transit; differential privacy protects the final result. Both are necessary.',
                    },
                    {
                      title: 'Why gRPC (not REST)?',
                      desc: 'Constraint: Model updates are large binary payloads (10+ MB after compression). REST/JSON serialization would add 30-40% overhead to an already bandwidth-constrained system. gRPC uses Protocol Buffers (binary serialization, ~0% overhead), supports streaming (clients can stream updates as they are generated), and provides built-in deadline propagation (critical for round timeouts). At 5,000 concurrent uploads, gRPC\'s HTTP/2 multiplexing also reduces connection overhead.',
                    },
                    {
                      title: 'Why a Client Selector Service?',
                      desc: 'Constraint: Device heterogeneity means 80% of devices may be unsuitable at any given time (low battery, poor network, active user session). Random selection would result in 80% straggler rate. A dedicated selector filters by eligibility criteria (battery > 40%, WiFi connected, device idle, sufficient local data) and applies stratified sampling to ensure data diversity. This raises per-round completion rates from ~20% to ~85%.',
                    },
                    {
                      title: 'Why Kafka for Event Coordination?',
                      desc: 'Constraint: Round lifecycle involves multiple asynchronous events: client check-ins, training completion, update uploads, aggregation triggers, model publishing. These events happen across 5,000+ clients with variable latency. Kafka provides durable, ordered event streams with exactly-once semantics. The orchestrator consumes events to track round progress. If the orchestrator crashes mid-round, it can replay events from Kafka to reconstruct state.',
                    },
                    {
                      title: 'Why Redis for Client State?',
                      desc: 'Constraint: The orchestrator must track the state of 5,000+ clients per round (selected, downloading, training, uploading, completed, failed) with sub-second updates. This is ephemeral state that changes every round. A relational database would be overkill and too slow. Redis provides O(1) reads/writes for client state, sorted sets for tracking round progress, and automatic expiration for stale client entries. Total state per round fits in ~50 MB of Redis memory.',
                    },
                    {
                      title: 'Why Model Compression (not raw weight transfer)?',
                      desc: 'Constraint: 200 MB model x 5,000 clients = 1 TB per round (both directions). At $0.09/GB for mobile data in many markets, this costs $90,000 per round in user bandwidth alone. Compression via quantization (FP32 to INT8 = 4x), sparsification (send only top-k% changed weights = 10-100x), and structured pruning reduces the effective transfer to 1-10 MB per client. This makes the difference between a viable system and a prohibitively expensive one.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use gRPC." We started
                    with constraints (privacy, bandwidth, device heterogeneity) and derived the technology
                    choices. This is the difference between a junior engineer who lists technologies and a
                    senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  The system follows a <strong>star topology</strong> with a central orchestration server
                  coordinating training across a fleet of client devices. The server never accesses raw data.
                  All communication uses <TechTooltip techId="grpc">gRPC</TechTooltip> with TLS encryption
                  and mutual authentication.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(99,102,241,0.2)', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, display: 'block', margin: '0 auto' }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Federated Learning System Architecture</text>

                    {/* Central Server Cluster */}
                    <rect x="340" y="55" width="320" height="200" rx="12" fill="rgba(99,102,241,0.12)" stroke="#6366f1" strokeWidth="2" />
                    <text x="500" y="78" textAnchor="middle" fill="#a5b4fc" fontSize="13" fontWeight="700">CENTRAL SERVER CLUSTER</text>

                    {/* Orchestrator */}
                    <rect x="365" y="90" width="120" height="45" rx="8" fill="rgba(59,130,246,0.2)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="425" y="117" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Orchestrator</text>

                    {/* Aggregation Engine */}
                    <rect x="515" y="90" width="120" height="45" rx="8" fill="rgba(16,185,129,0.2)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="575" y="117" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Aggregation Engine</text>

                    {/* Privacy Module */}
                    <rect x="365" y="150" width="120" height="45" rx="8" fill="rgba(239,68,68,0.2)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="425" y="168" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Privacy Module</text>
                    <text x="425" y="183" textAnchor="middle" fill="#fca5a5" fontSize="9">(DP + SecAgg)</text>

                    {/* Client Selector */}
                    <rect x="515" y="150" width="120" height="45" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="575" y="168" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Client Selector</text>
                    <text x="575" y="183" textAnchor="middle" fill="#fcd34d" fontSize="9">(Stratified Sampling)</text>

                    {/* Model Registry */}
                    <rect x="365" y="207" width="120" height="35" rx="8" fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="425" y="229" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Model Registry (S3)</text>

                    {/* Monitoring */}
                    <rect x="515" y="207" width="120" height="35" rx="8" fill="rgba(6,182,212,0.2)" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="575" y="229" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Monitoring (Grafana)</text>

                    {/* Message Bus */}
                    <rect x="360" y="275" width="280" height="35" rx="8" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="500" y="297" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Event Bus (Kafka) - Round Lifecycle Events</text>

                    {/* Arrow from Server to Kafka */}
                    <line x1="500" y1="255" x2="500" y2="275" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Model Distribution Layer */}
                    <rect x="200" y="330" width="600" height="40" rx="8" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="500" y="355" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">gRPC Communication Layer (TLS + Mutual Auth + Compression)</text>

                    {/* Arrows from Kafka to Comm Layer */}
                    <line x1="500" y1="310" x2="500" y2="330" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Client Devices */}
                    {[
                      { x: 80, label: 'Client A', data: 'English Text', icon: '📱' },
                      { x: 280, label: 'Client B', data: 'Spanish Text', icon: '📱' },
                      { x: 480, label: 'Client C', data: 'Medical Images', icon: '🏥' },
                      { x: 680, label: 'Client D', data: 'Japanese Text', icon: '📱' },
                      { x: 880, label: 'Client E', data: 'Financial Data', icon: '🏦' },
                    ].map((client, i) => (
                      <g key={i}>
                        <rect x={client.x - 60} y={400} width={120} height={130} rx="10" fill="rgba(30,41,59,0.9)" stroke="#475569" strokeWidth="1.5" />
                        <text x={client.x} y={420} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">{client.icon} {client.label}</text>

                        {/* Local Training */}
                        <rect x={client.x - 48} y={430} width={96} height={28} rx="5" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1" />
                        <text x={client.x} y={449} textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="500">Local Training</text>

                        {/* Private Data */}
                        <rect x={client.x - 48} y={465} width={96} height={28} rx="5" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1" />
                        <text x={client.x} y={479} textAnchor="middle" fill="#fca5a5" fontSize="8" fontWeight="500">Private Data</text>
                        <text x={client.x} y={490} textAnchor="middle" fill="#94a3b8" fontSize="7">{client.data}</text>

                        {/* Lock icon indicator */}
                        <text x={client.x} y={520} textAnchor="middle" fill="#ef4444" fontSize="12">🔒</text>

                        {/* Arrows up to comm layer */}
                        <line x1={client.x} y1={400} x2={client.x < 200 ? 200 : client.x > 800 ? 800 : client.x} y2={370} stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowGray)" />
                      </g>
                    ))}

                    {/* Data Flow Labels */}
                    <g>
                      {/* Download Arrow */}
                      <rect x="60" y="290" width="140" height="50" rx="6" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1" />
                      <text x="130" y="310" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Model Distribution</text>
                      <text x="130" y="325" textAnchor="middle" fill="#64748b" fontSize="9">Global Model → Clients</text>

                      {/* Upload Arrow */}
                      <rect x="800" y="290" width="140" height="50" rx="6" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1" />
                      <text x="870" y="310" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Gradient Upload</text>
                      <text x="870" y="325" textAnchor="middle" fill="#64748b" fontSize="9">Encrypted Updates → Server</text>
                    </g>

                    {/* Infrastructure Layer */}
                    <rect x="200" y="560" width="600" height="65" rx="10" fill="rgba(139,92,246,0.08)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="500" y="580" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Infrastructure Layer</text>

                    <rect x="220" y="590" width="100" height="28" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1" />
                    <text x="270" y="609" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="500">Redis (State)</text>

                    <rect x="335" y="590" width="100" height="28" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="385" y="609" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="500">PostgreSQL (Audit)</text>

                    <rect x="450" y="590" width="100" height="28" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
                    <text x="500" y="609" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="500">S3 (Models)</text>

                    <rect x="565" y="590" width="100" height="28" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="615" y="609" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="500">Prometheus</text>

                    <rect x="680" y="590" width="100" height="28" rx="5" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="1" />
                    <text x="730" y="609" textAnchor="middle" fill="#67e8f9" fontSize="9" fontWeight="500">K8s (Scaling)</text>

                    {/* Connection from server to infra */}
                    <line x1="500" y1="255" x2="500" y2="560" stroke="transparent" />

                    {/* Round Lifecycle */}
                    <rect x="100" y="650" width="800" height="55" rx="10" fill="rgba(30,41,59,0.5)" stroke="#334155" strokeWidth="1" />
                    <text x="500" y="670" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Communication Round Lifecycle</text>
                    {['Select Clients', 'Distribute Model', 'Local Training', 'Upload Updates', 'Secure Aggregation', 'Apply DP Noise', 'Update Global Model'].map((step, i) => (
                      <g key={i}>
                        <text x={120 + i * 110} y={692} textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="500">{step}</text>
                        {i < 6 && <text x={175 + i * 110} y={692} textAnchor="middle" fill="#475569" fontSize="10">→</text>}
                      </g>
                    ))}

                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#6366f1" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowGray" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#475569" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#10b981" />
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
                      title: 'Client Layer (10M+ Devices)',
                      desc: 'Mobile phones, edge devices, or organizational servers that hold private data. Each client runs an on-device training runtime (TensorFlow Lite or PyTorch Mobile) that executes local training when the device is idle, charging, and on WiFi. The client SDK handles model download, local training, gradient clipping, update compression, and encrypted upload. Why on-device training? Because the data cannot leave. The compute must go to the data.',
                    },
                    {
                      title: 'Communication Layer (gRPC + TLS)',
                      desc: 'All client-server communication uses gRPC with TLS 1.3 and mutual certificate authentication. Why mutual auth? To prevent model poisoning attacks where a malicious actor impersonates a legitimate client. The communication layer also handles protocol buffer serialization, streaming uploads, deadline propagation, and automatic retry with exponential backoff. Compression is applied at both the application layer (model compression) and transport layer (gRPC built-in compression).',
                    },
                    {
                      title: 'Central Server Cluster (6 Components)',
                      desc: 'The Orchestrator manages round lifecycle (select, distribute, collect, aggregate). The Aggregation Engine performs weighted averaging or FedProx computations. The Privacy Module applies differential privacy noise and tracks epsilon budget. The Client Selector implements stratified sampling based on eligibility criteria. The Model Registry stores versioned global models in S3. The Monitoring Dashboard (Grafana) tracks convergence, participation rates, and privacy spend.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Kafka provides durable, ordered event streams for round lifecycle coordination. Events include: ClientCheckedIn, ClientSelected, ModelDownloaded, TrainingCompleted, UpdateUploaded, AggregationTriggered, RoundCompleted. Kafka enables the orchestrator to be stateless — if it crashes, it replays events to reconstruct the current round state. This provides fault tolerance without complex distributed state management.',
                    },
                    {
                      title: 'Infrastructure Layer (Redis, PostgreSQL, S3, Prometheus, K8s)',
                      desc: 'Redis stores ephemeral per-round client state. PostgreSQL stores durable audit logs (which clients participated, privacy budget consumed, model lineage). S3 stores model checkpoints. Prometheus collects metrics (round duration, client dropout rates, convergence curves). Kubernetes auto-scales the aggregation service based on the number of participating clients per round.',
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

          {/* ============ FEDERATED AVERAGING ============ */}
          <section id="fedavg">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📰</span>
                  Federated Averaging (FedAvg) Algorithm
                </h2>
                <p>
                  FedAvg is the foundational algorithm for federated learning, introduced by McMahan et al.
                  at Google in 2017. It is remarkably simple in concept but has deep implications for
                  convergence behavior, communication efficiency, and privacy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Algorithm Step by Step
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Federated Averaging (FedAvg) - Server Side
def federated_averaging(global_model, num_rounds, clients_per_round):
    for round_t in range(num_rounds):
        # 1. Select a subset of clients
        selected = client_selector.sample(clients_per_round)

        # 2. Broadcast global model to selected clients
        for client in selected:
            client.send_model(global_model)

        # 3. Collect local updates (parallel, with timeout)
        updates = []
        for client in selected:
            local_update = client.train_and_return(
                local_epochs=5,
                local_lr=0.01,
                batch_size=32
            )
            if local_update is not None:  # Client may drop out
                updates.append((client.num_samples, local_update))

        # 4. Weighted aggregation
        total_samples = sum(n for n, _ in updates)
        new_weights = {}
        for layer in global_model.layers:
            new_weights[layer] = sum(
                (n / total_samples) * update[layer]
                for n, update in updates
            )

        # 5. Apply differential privacy noise
        new_weights = privacy_module.add_noise(
            new_weights,
            sensitivity=clip_norm,
            epsilon=per_round_epsilon
        )

        # 6. Update global model
        global_model.set_weights(new_weights)
        model_registry.checkpoint(global_model, round_t)

    return global_model`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Weighted Averaging (Not Simple Mean)?
                </h3>
                <p>
                  Clients have different amounts of local data. A client with 10,000 samples provides a
                  more reliable gradient estimate than one with 100 samples. Weighted averaging
                  (weight proportional to <code>n_k / N</code> where <code>n_k</code> is client k's sample
                  count and <code>N</code> is total samples across all clients) gives more influence to
                  clients with more data. This is mathematically equivalent to training on the union of
                  all datasets if the data were IID. When data is non-IID, this assumption breaks down,
                  motivating algorithms like FedProx (covered in the Aggregation Strategies section).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Communication Rounds and Convergence
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Typical Value</th>
                        <th>Effect on Convergence</th>
                        <th>Effect on Communication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Communication Rounds (T)</td>
                        <td>100-1,000</td>
                        <td>More rounds = better convergence, but diminishing returns after convergence point</td>
                        <td>Linear increase in total bandwidth. Each round costs ~100 GB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Epochs (E)</td>
                        <td>1-20</td>
                        <td>More local epochs = faster convergence per round, but increases client drift on non-IID data</td>
                        <td>No impact on communication (same model size uploaded regardless of local epochs)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clients Per Round (K)</td>
                        <td>100-10,000</td>
                        <td>More clients = lower variance in aggregated gradient, faster convergence</td>
                        <td>Linear increase in per-round bandwidth. Diminishing returns above ~5K clients.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Learning Rate</td>
                        <td>0.001-0.1</td>
                        <td>Too high = instability. Too low = slow convergence. Must be tuned per dataset.</td>
                        <td>No direct impact, but faster convergence reduces total rounds needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gradient Clip Norm (S)</td>
                        <td>1.0-10.0</td>
                        <td>Clips outlier gradients. Reduces variance but may slow convergence on difficult examples.</td>
                        <td>Required for differential privacy (bounds sensitivity). Tighter clip = less DP noise needed.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The E-K Trade-off</strong>
                    <br />
                    There is a fundamental trade-off between local epochs (E) and clients per round (K).
                    Increasing E reduces the number of communication rounds needed (fewer round trips) but
                    increases client drift (local models diverge from global model on non-IID data). Increasing
                    K reduces variance in the aggregated update but costs more bandwidth per round. Google's
                    production systems typically use E=5 and K=1,000-5,000, found through extensive hyperparameter
                    search. The optimal values depend heavily on the degree of data heterogeneity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CLIENT SELECTION & HETEROGENEITY ============ */}
          <section id="client-selection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Client Selection and Data Heterogeneity
                </h2>
                <p>
                  Client selection is one of the most underappreciated components of federated learning.
                  A naive random selection strategy results in high straggler rates, biased model updates,
                  and wasted bandwidth. A production system needs sophisticated selection that balances
                  device eligibility, data diversity, and fairness.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Device Eligibility Criteria
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Criterion</th>
                        <th>Threshold</th>
                        <th>Why This Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Battery Level</td>
                        <td><code>&gt; 40%</code></td>
                        <td>Local training consumes 5-15% battery. Starting below 40% risks the device dying mid-training, wasting bandwidth (model was downloaded but update never sent).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Type</td>
                        <td><code>WiFi only</code></td>
                        <td>Uploading 10 MB over cellular costs the user money and is slow. WiFi is free and 10-50x faster. Google's FL system only trains when on unmetered WiFi.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device Idle</td>
                        <td><code>Screen off, charging</code></td>
                        <td>Training must not impact user experience. CPU/GPU usage during active use causes visible lag and battery drain. Nighttime charging is the ideal training window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Data Quantity</td>
                        <td><code>&gt; 100 samples</code></td>
                        <td>A client with 5 samples produces a noisy gradient that adds more variance than signal. The minimum threshold ensures each client's contribution is statistically meaningful.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Available Memory</td>
                        <td><code>&gt; 500 MB free</code></td>
                        <td>Model training requires loading the model (200 MB) plus intermediate activations and gradients. Insufficient memory causes OOM crashes and corrupted updates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recent Participation</td>
                        <td><code>Not in last 24h</code></td>
                        <td>Prevents the same devices from being selected repeatedly, which would bias the model toward those devices' data distributions and increase privacy leakage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Non-IID Data Problem
                </h3>
                <p>
                  In centralized training, data is shuffled randomly, ensuring each mini-batch is representative
                  of the overall distribution (IID assumption). In federated learning, data is naturally
                  partitioned by user behavior, and users are NOT random samples of the population. This is the
                  <strong> non-IID problem</strong>, and it is the primary reason federated models underperform
                  centralized models.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Non-IID Type</th>
                        <th>Example</th>
                        <th>Impact on Training</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Skew</td>
                        <td>User A only types in English; User B only in Japanese</td>
                        <td>Local models specialize in different languages. Averaging destroys both specialists.</td>
                        <td>FedProx with proximal term prevents excessive local divergence.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quantity Skew</td>
                        <td>Power user: 50K samples. Casual user: 50 samples</td>
                        <td>Weighted averaging gives 1000x more influence to power users, biasing the model.</td>
                        <td>Cap maximum weight per client. Use sqrt(n_k) weighting instead of linear.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Skew</td>
                        <td>Photos from sunny California vs. rainy London have different color distributions</td>
                        <td>Model learns different feature representations per client. Aggregation averages dissimilar features.</td>
                        <td>Batch normalization with local statistics. Only aggregate non-BN layers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temporal Skew</td>
                        <td>Older devices have data from 2 years ago; newer devices have recent data only</td>
                        <td>Model learns a blend of outdated and current patterns. Concept drift is uneven across clients.</td>
                        <td>Weight client contributions by data recency. Apply exponential time decay to sample weights.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Straggler Handling
                </h3>
                <p>
                  In any given round, some clients will fail to complete training within the deadline. Common
                  causes include: device becoming active (user picks up phone), network disconnection, battery
                  dropping below threshold, or simply slower hardware. The system must handle this gracefully.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Straggler-resilient round management
async def run_round(round_id, deadline_seconds=600):
    selected_clients = client_selector.select(
        count=5000,
        oversample_factor=1.3  # Select 6,500 to account for dropouts
    )

    # Set round deadline
    deadline = time.now() + deadline_seconds

    # Collect updates with timeout
    updates = await collect_updates(
        clients=selected_clients,
        deadline=deadline,
        min_updates=2500  # Need at least 50% to proceed
    )

    if len(updates) < 2500:
        logger.warn(f"Round {round_id}: insufficient updates ({len(updates)})")
        return None  # Retry round with different client set

    # Proceed with aggregation using available updates
    return aggregate(updates)

# Device participation rates (empirical from Google's FL)
# Selected:     6,500 clients
# Downloaded:   5,800 (89% - some fail to download model)
# Completed:    4,200 (65% - stragglers dropped by deadline)
# Uploaded:     3,900 (60% - some uploads fail)
# Accepted:     3,500 (54% - some updates rejected by validation)`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Oversampling Strategy</strong>
                    Google's production FL system selects 130% of the target client count (oversample factor of
                    1.3) to account for the expected 30-40% dropout rate. The aggregation proceeds as soon as
                    the minimum threshold is reached, without waiting for all clients. This converts a
                    synchronous barrier (wait for everyone) into a deadline-based collection (take what you
                    have when time is up), dramatically improving round completion times.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRIVACY PRESERVATION ============ */}
          <section id="privacy">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Privacy Preservation
                </h2>
                <p>
                  Privacy is not a feature of federated learning — it is the reason federated learning exists.
                  The system must provide mathematical guarantees that no individual client's data can be
                  reconstructed or inferred from the model updates or the final model. Two complementary
                  techniques achieve this: <strong>differential privacy</strong> and <strong>secure aggregation</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Differential Privacy (DP)
                </h3>
                <p>
                  Differential privacy provides a formal mathematical guarantee: the output of a computation
                  (the aggregated model update) is approximately the same whether or not any single individual's
                  data is included. The privacy guarantee is parameterized by <strong>epsilon</strong> (the
                  privacy budget). Smaller epsilon means stronger privacy but more noise (lower model quality).
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Privacy Budget (Epsilon)</th>
                        <th>Privacy Level</th>
                        <th>Noise Magnitude</th>
                        <th>Model Quality Impact</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.1 - 1.0</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Very Strong</td>
                        <td>Very High</td>
                        <td>Significant accuracy loss (5-15%)</td>
                        <td>Medical records, financial data, HIPAA/GDPR compliance</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1.0 - 5.0</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Strong</td>
                        <td>Moderate</td>
                        <td>Moderate accuracy loss (2-5%)</td>
                        <td>Keyboard prediction, recommendation systems</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5.0 - 10.0</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Moderate</td>
                        <td>Low</td>
                        <td>Minor accuracy loss (less than 2%)</td>
                        <td>Non-sensitive applications, model improvement without strict regulation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10.0+</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Weak</td>
                        <td>Negligible</td>
                        <td>Nearly no accuracy loss</td>
                        <td>Generally considered insufficient for meaningful privacy guarantees</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (DP Mechanism)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Differential Privacy applied to federated aggregation
class DPAggregator:
    def __init__(self, total_epsilon, total_rounds, delta=1e-5):
        self.total_epsilon = total_epsilon
        self.total_rounds = total_rounds
        self.delta = delta
        self.rounds_completed = 0

        # Using Renyi DP (RDP) composition for tighter bounds
        # RDP gives ~10x more rounds than naive composition
        self.per_round_epsilon = self._compute_per_round_budget()

    def _compute_per_round_budget(self):
        # Advanced composition theorem:
        # Total epsilon = sqrt(2 * T * ln(1/delta)) * per_round_eps
        # + T * per_round_eps * (exp(per_round_eps) - 1)
        # Solved numerically for per_round_eps
        return compute_rdp_budget(
            self.total_epsilon, self.total_rounds, self.delta
        )

    def aggregate_with_dp(self, client_updates, clip_norm=1.0):
        # Step 1: Clip each client's update to bound sensitivity
        clipped = [clip_update(u, clip_norm) for u in client_updates]

        # Step 2: Average the clipped updates
        avg_update = weighted_average(clipped)

        # Step 3: Add calibrated Gaussian noise
        sensitivity = clip_norm / len(clipped)
        noise_scale = sensitivity * sqrt(2 * log(1.25 / self.delta))
        noise_scale /= self.per_round_epsilon
        noised_update = avg_update + gaussian_noise(scale=noise_scale)

        # Step 4: Track privacy budget
        self.rounds_completed += 1
        remaining = self.total_epsilon - self.spent_epsilon()
        logger.info(f"Privacy budget remaining: {remaining:.2f}")

        if remaining <= 0:
            raise PrivacyBudgetExhausted("Cannot run more rounds")

        return noised_update`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Secure Aggregation
                </h3>
                <p>
                  Secure aggregation ensures the central server can compute the sum of client updates
                  <strong> without seeing any individual update</strong>. This protects against a curious or
                  compromised server. The key insight: if client A sends (update_A + mask_A) and client B
                  sends (update_B - mask_A), the server computes the sum and the masks cancel out. The server
                  only ever sees the aggregate, never individual contributions.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Key Agreement Phase',
                      desc: 'Each pair of selected clients exchanges Diffie-Hellman keys to derive shared pairwise secrets. With K=5,000 clients, this requires K*(K-1)/2 = 12.5M key pairs. In practice, a structured approach (like using a PRG tree) reduces this to O(K * log K). This phase happens once per round, before training begins.',
                    },
                    {
                      title: 'Masked Upload Phase',
                      desc: 'Each client adds pairwise masks to its update before uploading. For each pair (i,j) where i < j, client i adds mask(i,j) and client j subtracts mask(i,j). The masks are derived from the shared secret using a PRG. The server receives only masked updates — individual contributions are information-theoretically hidden.',
                    },
                    {
                      title: 'Unmasking Phase',
                      desc: 'The server sums all masked updates. Because each mask appears once as +mask and once as -mask, they cancel out, leaving the true sum. If a client drops out mid-protocol, surviving clients can reconstruct the dropped client\'s mask using Shamir secret sharing (the dropped client shared secret fragments during key agreement). This handles up to 1/3 dropout rate.',
                    },
                    {
                      title: 'Result',
                      desc: 'The server holds the unmasked aggregate of all client updates. It never observed any individual update. Combined with differential privacy noise (added after unmasking), the system provides both input privacy (secure aggregation) and output privacy (differential privacy). Double defense in depth.',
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
                    <strong>Why Both DP and Secure Aggregation?</strong>
                    <br />
                    Secure aggregation protects individual updates from the server during training, but the
                    final model itself is public. An adversary with access to the trained model can still
                    mount membership inference attacks ("Was user X's data used to train this model?").
                    Differential privacy protects against this by ensuring the model is nearly identical
                    regardless of whether any single user participated. Secure aggregation alone is insufficient;
                    DP alone requires trusting the server. Together, they provide comprehensive privacy guarantees.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMMUNICATION EFFICIENCY ============ */}
          <section id="communication">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Communication Efficiency
                </h2>
                <p>
                  Communication is the dominant cost in federated learning. Transmitting a full model
                  (200 MB at FP32) over mobile networks for thousands of clients across hundreds of rounds
                  is prohibitively expensive. Three complementary techniques reduce communication by
                  90-99%: <strong>gradient compression</strong>, <strong>quantization</strong>, and{' '}
                  <strong>structured updates</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Compression Techniques Comparison
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Compression Ratio</th>
                        <th>Accuracy Impact</th>
                        <th>How It Works</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quantization (FP32 to INT8)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>4x</td>
                        <td>less than 0.5% loss</td>
                        <td>Reduce precision from 32-bit float to 8-bit integer. Each weight maps to one of 256 values via linear scaling.</td>
                        <td>Always. Baseline compression with negligible accuracy cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Top-K Sparsification</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>10-100x</td>
                        <td>1-3% loss</td>
                        <td>Only send the K largest gradient components. The rest are accumulated locally and sent in future rounds (error feedback).</td>
                        <td>When bandwidth is severely constrained (cellular, IoT).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Random Sparsification</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>10-50x</td>
                        <td>2-5% loss</td>
                        <td>Randomly select p% of gradient components to send. Cheaper than Top-K (no sorting) but higher variance.</td>
                        <td>When client compute is also constrained (no sorting budget).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Federated Dropout</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>2-5x</td>
                        <td>1-2% loss</td>
                        <td>Each client trains and uploads a random subset of the model. Server reconstructs the full model from partial updates.</td>
                        <td>Large models where per-client compute is the bottleneck (cannot train full model on device).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Rank Updates</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>5-20x</td>
                        <td>less than 1% loss</td>
                        <td>Constrain weight updates to a low-rank subspace. Send only the rank-r factors (two small matrices instead of one large one).</td>
                        <td>Models with large dense layers (NLP transformers, recommendation models).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Combined (Quant + TopK)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>40-400x</td>
                        <td>2-5% loss</td>
                        <td>Apply quantization to Top-K sparse updates. Multiplicative compression gains.</td>
                        <td>Production systems. Google uses combined approaches for Gboard FL.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Error Feedback Mechanism
                </h3>
                <p>
                  When using sparsification (Top-K), the unselected gradient components are not discarded.
                  They are accumulated in a local <strong>error accumulator</strong> and added to the next
                  round's gradient. This ensures that every gradient component is eventually communicated,
                  just delayed by a few rounds. Error feedback guarantees convergence to the same solution as
                  full-gradient communication, just with a slower convergence rate.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Error Feedback)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Top-K Sparsification with Error Feedback
class SparsifiedCompressor:
    def __init__(self, compression_ratio=0.01):  # Send top 1%
        self.k_ratio = compression_ratio
        self.error_accumulator = None  # Residual from previous round

    def compress(self, gradient):
        # Add accumulated error from previous round
        if self.error_accumulator is not None:
            gradient = gradient + self.error_accumulator

        # Select top-K components by magnitude
        k = int(len(gradient) * self.k_ratio)
        top_k_indices = torch.topk(gradient.abs(), k).indices
        top_k_values = gradient[top_k_indices]

        # Store residual for next round (error feedback)
        mask = torch.zeros_like(gradient)
        mask[top_k_indices] = 1.0
        self.error_accumulator = gradient * (1 - mask)

        # Return sparse representation (indices + values)
        # Size: k * (4 bytes index + 1 byte quantized value)
        return quantize(top_k_indices, top_k_values)

# Example: 50M param model
# Full update: 200 MB (FP32)
# Top-1% sparse: 2 MB (indices + values)
# + INT8 quantization: 0.75 MB
# Compression ratio: 267x`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Bandwidth Budget Example</strong>
                    <br />
                    Without compression: 200 MB x 5,000 clients x 2 (up+down) x 100 rounds = 200 TB total.
                    <br />
                    With 100x compression: 2 MB x 5,000 x 2 x 100 = 2 TB total.
                    <br />
                    At $0.09/GB for cloud egress, this saves ($18,000 - $180) = <strong>$17,820</strong> in
                    bandwidth costs alone. Compression is not an optimization — it is an economic necessity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL AGGREGATION STRATEGIES ============ */}
          <section id="aggregation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Model Aggregation Strategies
                </h2>
                <p>
                  Model aggregation is the core server-side operation: combining updates from multiple
                  clients into an improved global model. The choice of aggregation strategy directly
                  impacts convergence speed, robustness to non-IID data, and resilience to adversarial
                  clients. Here we compare the major strategies and derive when to use each.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Formula</th>
                        <th>Best For</th>
                        <th>Weakness</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FedAvg (Weighted Average)</td>
                        <td><code>w_new = Sum(n_k/N * w_k)</code></td>
                        <td>IID or mildly non-IID data. Simple, efficient, well-understood.</td>
                        <td>Diverges on highly non-IID data. Client drift causes oscillation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FedProx</td>
                        <td><code>FedAvg + mu * ||w_k - w_global||^2</code></td>
                        <td>Non-IID data. The proximal term (mu) penalizes local models that drift too far from global model.</td>
                        <td>Extra hyperparameter (mu) to tune. Slows convergence if mu is too large. Does not help if non-IID is extreme.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FedNova</td>
                        <td><code>Normalized averaging by local steps</code></td>
                        <td>Heterogeneous compute. Normalizes updates by the number of local steps each client performed. Prevents fast clients from dominating.</td>
                        <td>More complex aggregation logic. Requires clients to report step counts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FedMA (Matched Averaging)</td>
                        <td><code>Weight matching + averaging</code></td>
                        <td>Neural networks with permutation-invariant layers. Matches neurons across clients before averaging to avoid destructive interference.</td>
                        <td>Computationally expensive matching. Only works for specific architectures (MLPs, CNNs).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Robust Aggregation (Krum)</td>
                        <td><code>Select update closest to majority</code></td>
                        <td>Byzantine-resilient. Tolerates up to f malicious clients out of n. Selects the update that is most similar to other updates.</td>
                        <td>Only uses one client's update per round (wasteful). Multi-Krum improves this but is still less efficient than FedAvg.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trimmed Mean</td>
                        <td><code>Remove top/bottom p% per parameter, then average</code></td>
                        <td>Byzantine-resilient with better sample efficiency than Krum. Uses all non-outlier updates.</td>
                        <td>Assumes outlier updates are adversarial. On highly non-IID data, legitimate updates may look like outliers and get trimmed.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  FedProx: Handling Non-IID Data in Detail
                </h3>
                <p>
                  FedProx modifies the local training objective by adding a proximal term that prevents
                  local models from diverging too far from the current global model. The modified loss function
                  for each client is:
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (FedProx Local Training)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# FedProx: Local training with proximal regularization
def fedprox_local_train(model, global_weights, data, mu=0.01):
    """
    mu controls the strength of the proximal term:
    - mu = 0: equivalent to FedAvg (no regularization)
    - mu = 0.001: gentle regularization, allows more local adaptation
    - mu = 0.1: strong regularization, local model stays close to global
    - mu = 1.0: very strong, local training barely moves from global model
    """
    optimizer = SGD(model.parameters(), lr=0.01)

    for epoch in range(local_epochs):
        for batch in data:
            # Standard task loss (e.g., cross-entropy)
            loss = criterion(model(batch.x), batch.y)

            # Proximal term: penalize deviation from global model
            proximal_penalty = 0.0
            for w_local, w_global in zip(model.parameters(), global_weights):
                proximal_penalty += (w_local - w_global).norm(2) ** 2

            # Combined loss
            total_loss = loss + (mu / 2) * proximal_penalty

            optimizer.zero_grad()
            total_loss.backward()
            optimizer.step()

    return model.state_dict()

# Convergence comparison (typical results):
# IID data:      FedAvg converges in ~50 rounds, FedProx in ~55 rounds
# Non-IID data:  FedAvg fails to converge, FedProx converges in ~120 rounds
# The proximal term adds ~5% overhead on IID but enables convergence on non-IID`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Choosing the Right Aggregation Strategy</strong>
                    <br />
                    Start with FedAvg. If convergence is poor (training loss oscillates instead of decreasing),
                    the data is likely non-IID — switch to FedProx. If you suspect adversarial participants
                    (open participation, no device attestation), add robust aggregation (Trimmed Mean or
                    Multi-Krum) as a preprocessing step before FedProx averaging. In practice, Google uses
                    FedAvg with careful client selection (which implicitly reduces non-IID effects) for
                    most production workloads.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CROSS-DEVICE VS CROSS-SILO ============ */}
          <section id="cross-device-silo">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Cross-Device vs Cross-Silo Architectures
                </h2>
                <p>
                  Federated learning has two major deployment paradigms with fundamentally different
                  constraints, architectures, and design trade-offs. Conflating them is a common interview
                  mistake. The system design differs dramatically between the two.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Cross-Device FL</th>
                        <th>Cross-Silo FL</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Number of Clients</td>
                        <td>10M+ (mobile phones, IoT devices)</td>
                        <td>2-100 (hospitals, banks, organizations)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data per Client</td>
                        <td>Small (100-10K samples per phone)</td>
                        <td>Large (100K-10M samples per organization)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Availability</td>
                        <td>Intermittent (phone may be off, in use, low battery)</td>
                        <td>Always-on (dedicated servers in each organization)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth</td>
                        <td>Low (1-50 Mbps mobile WiFi)</td>
                        <td>High (1-10 Gbps datacenter links)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Identity</td>
                        <td>Anonymous (no stable identity, privacy-first)</td>
                        <td>Known (contractual relationship between organizations)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Participation per Round</td>
                        <td>0.01-0.1% of total clients</td>
                        <td>100% (all silos participate every round)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Straggler Handling</td>
                        <td>Drop stragglers (plenty of other clients)</td>
                        <td>Wait for all (each silo's data is critical)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trust Model</td>
                        <td>No trust in individual clients (Byzantine tolerance needed)</td>
                        <td>Semi-trusted (contractual obligations, but competitors may be curious)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute Capability</td>
                        <td>Limited (mobile CPU/GPU, 2-8 GB RAM)</td>
                        <td>Powerful (GPU clusters, 100+ GB RAM)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Example</td>
                        <td>Google Gboard (next-word prediction across Android phones)</td>
                        <td>NVIDIA FLARE (medical imaging across hospitals)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Architectural Differences
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📱',
                      title: 'Cross-Device Architecture',
                      desc: 'Optimized for massive scale with unreliable clients. Uses aggressive model compression (100x+), oversampling for straggler tolerance, anonymous client IDs, lightweight on-device runtime (TensorFlow Lite), and server-side secure aggregation. Communication is the bottleneck. The server is a heavyweight orchestration cluster; clients are thin execution environments. Google\'s production system selects ~1% of eligible devices per round.',
                    },
                    {
                      icon: '🏥',
                      title: 'Cross-Silo Architecture',
                      desc: 'Optimized for small numbers of powerful, always-on participants. Uses minimal compression (high bandwidth available), synchronous rounds (wait for all silos), named participants with audit trails, full PyTorch/TensorFlow on dedicated GPU servers, and peer-to-peer secure aggregation (no trusted central server needed). Compute is the bottleneck, not communication. Each silo trains for many epochs per round on large local datasets.',
                    },
                    {
                      icon: '🔐',
                      title: 'Cross-Device Privacy Model',
                      desc: 'User-level differential privacy: the guarantee is that one user\'s data (across all their samples) does not significantly affect the model. Epsilon budget is consumed per-round with advanced composition. Secure aggregation is mandatory because the server cannot be fully trusted with individual updates from identifiable users. Client attestation (verifying genuine devices) prevents Sybil attacks.',
                    },
                    {
                      icon: '🏛️',
                      title: 'Cross-Silo Privacy Model',
                      desc: 'Record-level or institution-level differential privacy, depending on the threat model. Organizations may use homomorphic encryption for aggregation (feasible because there are fewer participants). Multi-party computation (MPC) protocols are viable because the communication graph is small. Legal contracts complement technical privacy measures. HIPAA Business Associate Agreements govern data handling.',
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
                    <strong>Interview Clarification</strong>
                    <br />
                    Always ask the interviewer: "Are we designing for cross-device or cross-silo?" The answer
                    changes almost every design decision. Cross-device is a distributed systems problem at
                    its core (scale, fault tolerance, bandwidth). Cross-silo is a privacy engineering problem
                    at its core (cryptographic protocols, regulatory compliance, trust models). Designing for
                    the wrong paradigm will lead you down an entirely wrong path.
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
                  The API design for a federated learning system defines the contract between the central
                  server and client devices. We use <TechTooltip techId="grpc">gRPC</TechTooltip> with
                  Protocol Buffers for efficient binary serialization. Each RPC corresponds to a phase
                  of the federated learning round lifecycle.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core gRPC Service Definition
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Protocol Buffers</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`service FederatedLearningService {
  // Phase 1: Client announces availability
  rpc CheckIn(CheckInRequest) returns (CheckInResponse);

  // Phase 2: Client downloads current global model
  rpc DownloadModel(ModelRequest) returns (stream ModelChunk);

  // Phase 3: Client uploads compressed model update
  rpc UploadUpdate(stream UpdateChunk) returns (UploadResponse);

  // Phase 4: Client reports training metrics
  rpc ReportMetrics(MetricsRequest) returns (MetricsResponse);

  // Secure Aggregation: Key exchange for pairwise masking
  rpc ExchangeKeys(KeyExchangeRequest) returns (KeyExchangeResponse);

  // Secure Aggregation: Upload masked update
  rpc UploadMaskedUpdate(stream MaskedUpdateChunk) returns (UploadResponse);
}

message CheckInRequest {
  string device_id_hash = 1;       // Hashed device ID (privacy)
  DeviceCapabilities capabilities = 2;
  int64 local_sample_count = 3;
  string current_model_version = 4;
  bytes device_attestation = 5;    // Proof of genuine device
}

message CheckInResponse {
  enum Action {
    REJECTED = 0;        // Device not eligible
    WAIT = 1;            // Not selected this round, check back later
    PARTICIPATE = 2;     // Selected for this round
  }
  Action action = 1;
  string round_id = 2;
  int64 round_deadline_ms = 3;
  CompressionConfig compression = 4;
  PrivacyConfig privacy = 5;
}

message DeviceCapabilities {
  int64 available_memory_mb = 1;
  float battery_level = 2;
  NetworkType network_type = 3;
  bool is_charging = 4;
  bool is_idle = 5;
  string device_model = 6;
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Server-Side REST API (Admin and Monitoring)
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
                        <td><code>/api/v1/tasks</code></td>
                        <td>Create a new FL training task</td>
                        <td>Defines model architecture, hyperparameters, privacy budget, client selection criteria, and convergence threshold. Returns task_id.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tasks/:id/status</code></td>
                        <td>Get training task status</td>
                        <td>Returns current round, convergence metrics, privacy budget remaining, participation rate, estimated time to completion.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tasks/:id/rounds</code></td>
                        <td>List all completed rounds</td>
                        <td>Returns per-round metrics: participants, dropout rate, aggregated loss, privacy spend. Cursor-paginated.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/models/:version</code></td>
                        <td>Download a specific model checkpoint</td>
                        <td>Retrieves a versioned global model from S3. Used for evaluation and deployment.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/tasks/:id/abort</code></td>
                        <td>Abort a training task</td>
                        <td>Gracefully stops the current round, saves the latest checkpoint, and releases clients. Used when privacy budget is unexpectedly depleted.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tasks/:id/privacy</code></td>
                        <td>Get privacy budget status</td>
                        <td>Returns total epsilon, spent epsilon, remaining epsilon, per-round epsilon, estimated rounds remaining before budget exhaustion.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Two APIs? (gRPC + REST)</strong>
                    <br />
                    The gRPC API serves device-to-server communication: high-throughput, binary, streaming,
                    latency-sensitive. The REST API serves human-to-server communication: admin dashboards,
                    monitoring tools, CI/CD pipelines triggering training tasks. Using REST for model transfer
                    would waste bandwidth (JSON encoding of binary weights). Using gRPC for dashboards would
                    require every monitoring tool to support gRPC. Each protocol serves its audience optimally.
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
                  A senior engineer anticipates where the system will break. Federated learning has unique
                  bottlenecks that differ from traditional distributed systems. Here are the most critical
                  failure modes and how to address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Privacy Budget Exhaustion</td>
                        <td>Each round consumes epsilon. After T rounds, budget may be depleted before convergence.</td>
                        <td>Use Renyi DP composition (10x tighter bounds). Adaptive round budgeting: spend more epsilon on early rounds where learning rate is highest. Stop early if convergence plateaus.</td>
                        <td>Training halts prematurely. Model is undertrained and unusable. Privacy budget is wasted.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Straggler Cascade</td>
                        <td>When many devices are in similar time zones, eligibility windows overlap. During off-peak hours, too few devices are available.</td>
                        <td>Schedule rounds during global peak availability (staggered across time zones). Use asynchronous FL where possible: do not wait for all clients, aggregate as updates arrive.</td>
                        <td>Rounds take hours instead of minutes. Training throughput drops 10x. Total training time extends from days to weeks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Poisoning Attacks</td>
                        <td>Malicious clients send crafted updates to degrade model performance or insert backdoors.</td>
                        <td>Robust aggregation (Trimmed Mean, Krum). Gradient norm clipping. Device attestation (verify genuine devices). Anomaly detection on update distributions.</td>
                        <td>Model accuracy degrades silently. Backdoor triggers produce adversary-chosen outputs on specific inputs while passing normal evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggregation Server Overload</td>
                        <td>5,000 clients uploading 10 MB each simultaneously = 50 GB fan-in over 5-10 minutes.</td>
                        <td>Stagger upload windows within the round. Use streaming aggregation (running average as updates arrive, no need to store all updates simultaneously). Auto-scale aggregation workers via <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> HPA.</td>
                        <td>Server OOM or disk full. Round fails. All client bandwidth is wasted. Clients must re-download and re-train.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Non-IID Gradient Divergence</td>
                        <td>On highly heterogeneous data, local models diverge so far that averaging produces a model worse than any individual.</td>
                        <td>FedProx with tuned mu. Reduce local epochs (less drift per round). Increase clients per round (averaging over more diverse updates reduces variance). Data augmentation on-device.</td>
                        <td>Training loss oscillates. Model converges to a poor local optimum 5-15% worse than centralized baseline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Secure Aggregation Dropout</td>
                        <td>SecAgg requires a minimum number of clients to unmask the aggregate. If too many drop out during the protocol, unmasking fails.</td>
                        <td>Shamir secret sharing with threshold t (e.g., t=2/3). If at least t clients survive, the aggregate can be unmasked. Oversample by 1.5x the minimum threshold.</td>
                        <td>Entire round must be restarted. Privacy budget is consumed (noise was added to dropped updates), but no useful gradient is obtained.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the privacy budget exhaustion problem demonstrates deep understanding.
                    Say: "The fundamental tension in our system is that privacy budgets are finite. Each round
                    consumes epsilon, and we need enough rounds for convergence. If we set epsilon too tight,
                    training stops before the model is useful. If we set it too loose, we violate privacy
                    guarantees. I would implement adaptive budget allocation that front-loads epsilon spend on
                    early rounds where the learning signal is strongest." This signals senior-level thinking.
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
                  Every architectural decision in federated learning is a three-way trade-off between
                  <strong> privacy</strong>, <strong>model utility</strong>, and <strong>communication
                  efficiency</strong>. The mark of a senior engineer is articulating what is gained and
                  lost with each decision.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Differential Privacy (epsilon = 3)</td>
                        <td>Mathematical privacy guarantee. GDPR/HIPAA compliance. User trust.</td>
                        <td>2-5% model accuracy loss due to noise injection. Finite training budget.</td>
                        <td>Without DP, the system is legally unusable for sensitive data (health, finance). The accuracy cost is recoverable with more participants and better algorithms. The legal risk is not.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggressive compression (100x)</td>
                        <td>98% bandwidth reduction. Makes mobile FL economically viable. Faster rounds.</td>
                        <td>1-3% accuracy loss. More communication rounds needed for same convergence.</td>
                        <td>Without compression, bandwidth costs make FL 10x more expensive than centralized training. The extra rounds are cheaper than the bandwidth savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous rounds (vs async)</td>
                        <td>Simpler convergence guarantees. Compatible with secure aggregation. Deterministic privacy accounting.</td>
                        <td>Stragglers delay entire round. Underutilizes fast clients that finish early and wait.</td>
                        <td>Asynchronous FL has weaker convergence guarantees and is incompatible with standard secure aggregation protocols. The deadline-based approach with oversampling reduces straggler impact to acceptable levels.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Star topology (vs peer-to-peer)</td>
                        <td>Simple coordination. O(K) communication per round. Compatible with existing infrastructure.</td>
                        <td>Central server is a single point of failure. Server must be trusted with aggregated (but not individual) updates.</td>
                        <td>Peer-to-peer FL requires O(K^2) communication, has non-deterministic convergence, and makes privacy accounting nearly impossible. The central server can be made highly available with standard techniques (replication, failover).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FedProx over FedAvg</td>
                        <td>Convergence on non-IID data. Handles device heterogeneity (partial work).</td>
                        <td>Extra hyperparameter (mu) to tune. 5-10% slower convergence on IID data. More compute per client (proximal term).</td>
                        <td>Real-world data is always non-IID. FedAvg may not converge at all on production data distributions. The small overhead of FedProx is insurance against training failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Secure aggregation (2-5x overhead)</td>
                        <td>Server provably cannot see individual updates. Defense against server compromise.</td>
                        <td>2-5x computational overhead. Protocol complexity. Minimum client threshold per round.</td>
                        <td>If the server is compromised without SecAgg, all individual gradients are exposed, enabling reconstruction of training data. The overhead is amortized across the large model update size — SecAgg overhead on a 10 MB update is ~0.5 seconds, negligible compared to the 50-second training time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client attestation (device verification)</td>
                        <td>Protection against Sybil attacks and model poisoning from fake clients.</td>
                        <td>Limits participation to devices that support attestation (excludes some older devices, custom ROMs).</td>
                        <td>Without attestation, an adversary can create 1,000 fake clients, dominate the round, and poison the model. The exclusion of older devices is acceptable: they likely lack the compute for FL anyway.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Privacy-Utility-Efficiency Trilemma</strong>
                    <br />
                    You can optimize for any two of (privacy, model utility, communication efficiency) but
                    not all three simultaneously. Stronger privacy (lower epsilon) requires more noise, which
                    requires more communication rounds to overcome, which costs more bandwidth. More compression
                    reduces bandwidth but introduces quantization noise that compounds with DP noise, further
                    harming utility. The art of federated learning system design is finding the optimal operating
                    point on this three-dimensional Pareto frontier for your specific use case. For Gboard
                    (non-sensitive text), epsilon=8 with 100x compression is acceptable. For medical imaging
                    (HIPAA), epsilon=1 with 10x compression is required, accepting the 5x bandwidth increase
                    and 10% accuracy reduction.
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
                  <li><span>1.</span>"Communication-Efficient Learning of Deep Networks from Decentralized Data" by McMahan et al. (2017) — The original FedAvg paper from Google</li>
                  <li><span>2.</span>"Advances and Open Problems in Federated Learning" by Kairouz et al. (2021) — Comprehensive 200-page survey covering 58 open problems in FL</li>
                  <li><span>3.</span>"Towards Federated Learning at Scale: A System Design" by Bonawitz et al. (2019) — Google's production FL system design paper</li>
                  <li><span>4.</span>"Federated Optimization in Heterogeneous Networks" by Li et al. (2020) — The FedProx paper addressing non-IID data challenges</li>
                  <li><span>5.</span>"Practical Secure Aggregation for Privacy-Preserving Machine Learning" by Bonawitz et al. (2017) — Cryptographic protocol for secure FL aggregation</li>
                  <li><span>6.</span>"Deep Learning with Differential Privacy" by Abadi et al. (2016) — DP-SGD algorithm and privacy accounting via moments accountant</li>
                  <li><span>7.</span>"The Algorithmic Foundations of Differential Privacy" by Dwork and Roth (2014) — Foundational text on differential privacy theory</li>
                  <li><span>8.</span>NVIDIA FLARE Documentation — Production cross-silo FL framework for healthcare and enterprise</li>
                  <li><span>9.</span>"Federated Learning for Mobile Keyboard Prediction" by Hard et al. (2018) — Google's Gboard FL deployment case study</li>
                  <li><span>10.</span>"Gradient Compression for Distributed Deep Learning" by Lin et al. (2018) — Deep gradient compression techniques for bandwidth reduction</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '🚢' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 's3', name: 'S3 (Model Storage)', icon: '🪣' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default FederatedLearning;
