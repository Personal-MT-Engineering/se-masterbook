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
  { id: 'feature-engineering', label: 'Feature Engineering Pipeline' },
  { id: 'ml-models', label: 'ML Model Architecture' },
  { id: 'scoring-engine', label: 'Real-Time Scoring Engine' },
  { id: 'rules-engine', label: 'Rules Engine & Decision Framework' },
  { id: 'feedback-loop', label: 'Feedback Loop & Model Retraining' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function FraudDetectionSystem() {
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
            <h1 className="problem-detail__title">Design a Real-Time Fraud Detection System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Stripe, PayPal, Square, Visa, JPMorgan</span>
              <span className="problem-detail__meta-item">🤖 AI System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">AI System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Machine Learning</span>
              <span className="tag tag--database">Stream Processing</span>
              <span className="tag tag--caching">Real-Time</span>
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
                    <span className="summary-box__item-value">Design a system that detects fraudulent transactions in real time with sub-100ms latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10,000+ transactions per second, billions per day, 99.99% uptime</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Sub-100ms inference, real-time feature computation, evolving fraud patterns, balancing precision vs recall</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Flink, Redis, Cassandra, PyTorch, Kubernetes, Prometheus</span>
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
                  Real-time fraud detection is the invisible guardian of the global financial system. Every time you
                  tap your credit card, send money through PayPal, or pay via Stripe checkout, a fraud detection
                  system makes a decision in under 100 milliseconds: allow, decline, or flag for review. This
                  decision happens billions of times per day across the world's payment networks.
                </p>
                <p>
                  The stakes are enormous. Global card fraud losses exceeded <strong>$32 billion in 2024</strong>,
                  and the number continues to grow as digital payments accelerate. Stripe processes over{' '}
                  <strong>1 billion API requests per day</strong>. Visa's network handles over{' '}
                  <strong>65,000 transactions per second</strong> at peak. PayPal processes over{' '}
                  <strong>$1.5 trillion in total payment volume annually</strong>. Each of these companies
                  relies on sophisticated ML-driven fraud detection systems that operate at millisecond latencies.
                </p>
                <p>
                  Designing a real-time fraud detection system is one of the most challenging AI system design
                  problems because it sits at the intersection of machine learning, stream processing, distributed
                  systems, and domain-specific financial regulations. It tests your ability to design for extreme
                  latency constraints, handle concept drift in adversarial environments, and balance competing
                  business objectives (fraud prevention vs. customer friction).
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Fraud detection interviews at Stripe and PayPal focus heavily on the ML pipeline and
                    real-time feature engineering. The system design is only half the problem — you must also
                    demonstrate understanding of fraud patterns, model evaluation metrics (precision vs. recall
                    trade-offs), and the feedback loop. Start by clarifying: are we detecting card-not-present
                    fraud, account takeover, or merchant fraud? Each has different signals and latency requirements.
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
                  system actually do?</strong> A fraud detection system, stripped to its essence, performs
                  three fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> A transaction event arrives (payment authorization request) with raw attributes (amount, merchant, location, device fingerprint).</li>
                  <li><strong>Enrich and score path:</strong> The system computes features in real time (velocity checks, behavioral patterns, device reputation) and passes them through ML models to produce a fraud probability score.</li>
                  <li><strong>Decision path:</strong> The score is combined with business rules, risk thresholds, and regulatory constraints to produce a final decision: approve, decline, or escalate to manual review.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>critical latency constraint</strong>. The entire
                  ingest-enrich-score-decide pipeline must complete within the payment authorization window,
                  which is typically 50-100ms. This single constraint shapes every technology decision.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you decompose fraud detection into "ingest, enrich, score, decide"
                    with explicit latency budgets for each stage, they know you understand the problem at a
                    systems level, not just at the ML model level. Most candidates focus too much on the model
                    and too little on the infrastructure that serves it.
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
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Feature Computation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must compute 500+ features (velocity, aggregates, device fingerprint similarity) in under 20ms. Features span multiple time windows (1 min, 1 hour, 24 hours, 30 days). Requires a feature store that serves both batch and real-time features with sub-millisecond latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sub-100ms Model Inference</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Ensemble of multiple models (gradient boosting + neural network + rules) must produce a score in under 30ms. Model must handle 10K+ QPS per node. GPU inference adds latency overhead — must decide between CPU-optimized and GPU-accelerated approaches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concept Drift and Adversarial Adaptation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Fraudsters continuously adapt their tactics. Model performance degrades over weeks without retraining. Must detect drift, collect labels, and retrain models in a continuous feedback loop — all while the system remains live.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Precision vs. Recall Trade-off</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Blocking 1% more fraud (recall) might also block 0.5% of legitimate transactions (false positives). Each false positive costs customer trust and revenue. Tuning thresholds requires business context.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Ingestion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood event streaming problem. Kafka handles this natively at 10K+ events/second per partition.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Real-time feature computation is the hardest problem. This is where 50% of
                  our design effort should go. An interviewer will probe deeply on how you compute aggregate features
                  (e.g., "number of transactions in the last hour") with sub-millisecond latency at 10K TPS.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don't pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~10,000 transactions per second</strong> — Each must be scored in under 100ms end-to-end.
                    This rules out any batch-oriented ML inference approach. We need online serving with
                    pre-loaded models in memory.
                  </li>
                  <li>
                    <strong>500+ features per transaction</strong> — Some features require aggregations over
                    sliding time windows (last 1h, 24h, 7d). Pre-computing these in a feature store is mandatory.
                    Computing them on-demand at 10K TPS would require scanning billions of historical transactions per second.
                  </li>
                  <li>
                    <strong>50ms feature computation budget</strong> — Within the 100ms total budget, feature
                    retrieval and computation must complete in under 50ms. This rules out any database that
                    cannot serve reads in under 1ms. Redis is required for the hot path.
                  </li>
                  <li>
                    <strong>Model retraining every 24-48 hours</strong> — Fraud patterns shift daily. The system
                    must support shadow deployment, canary rollouts, and instant rollback of ML models without downtime.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use Apache
                    Flink instead of simple Kafka consumers for feature computation not because Flink is "better,"
                    but because computing sliding-window aggregations (e.g., sum of transaction amounts in the
                    last 60 minutes for user X) requires stateful stream processing with exactly-once semantics.
                    A simple Kafka consumer would need to re-scan 60 minutes of events per transaction — physically
                    impossible at 10K TPS. Flink maintains in-memory state with incremental updates.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch ML Pipeline</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Batch scoring (run model on all transactions hourly) introduces unacceptable latency. A fraudulent transaction approved now cannot be clawed back easily. Real-time scoring is non-negotiable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic Scoring Service</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>A single service handling ingestion, feature computation, model inference, and decisioning creates coupling. Model updates require redeploying the entire service. Feature engineering changes risk breaking inference. Blast radius is the entire system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices with Streaming</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Separate services for ingestion, feature computation, model serving, and decisioning. Each scales independently. Models can be updated without touching feature engineering. Kafka provides the event backbone. Flink handles stateful stream processing.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The event-driven streaming architecture is chosen because the fraud
                  detection pipeline is fundamentally a stream processing problem. Transactions arrive as a continuous
                  stream, features must be computed incrementally (not recomputed from scratch), and decisions must be
                  emitted in real time. The architecture naturally maps to the data flow: ingest stream, enrich stream,
                  score stream, decide stream. Each stage is independently scalable and deployable.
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map of the entire fraud detection pipeline.',
                    },
                    {
                      title: 'Deep-Dive the Feature Engineering Pipeline',
                      desc: 'This is the hardest component. Design the real-time feature store, sliding-window aggregations, and the dual batch/streaming feature computation strategy. This is where you prove depth.',
                    },
                    {
                      title: 'ML Model Architecture and Serving',
                      desc: 'Define the ensemble strategy: gradient boosting for tabular features, neural networks for sequential patterns, rules engine for known fraud patterns. Explain how models are served at sub-30ms latency.',
                    },
                    {
                      title: 'Decision Framework and Feedback Loop',
                      desc: 'How ML scores combine with business rules, regulatory constraints, and dynamic thresholds. How labels are collected, how model drift is detected, and how retraining is triggered.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does your Redis cluster have enough memory for the feature store? Can Flink process 10K events/second per partition with stateful aggregations? Do the latency budgets add up to under 100ms? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "I'll use XGBoost" without explaining the infrastructure
                    that serves the model, computes features, or handles the feedback loop. A fraud detection
                    system is 20% model and 80% infrastructure. The model is the easy part — the hard part is
                    serving it at 10K QPS with sub-100ms latency while continuously retraining on fresh data.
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
                  Before diving into the design, let's define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Score every transaction in real time with a fraud probability (0.0 to 1.0)</li>
                      <li>Produce a decision for each transaction: approve, decline, or escalate to manual review</li>
                      <li>Compute real-time features from transaction streams (velocity, aggregations, device fingerprints)</li>
                      <li>Serve an ensemble of ML models (gradient boosting, neural networks) with sub-100ms latency</li>
                      <li>Apply configurable business rules alongside ML scores (e.g., block all transactions from sanctioned countries)</li>
                      <li>Support manual review workflow with case management for escalated transactions</li>
                      <li>Provide explainability for each fraud decision (top contributing features)</li>
                      <li>Support A/B testing and shadow deployment for new models</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end latency under 100ms at p99 for scoring decisions</li>
                      <li>High availability (99.99% uptime — payment systems cannot go down)</li>
                      <li>Process 10,000+ transactions per second with horizontal scaling</li>
                      <li>Fraud detection rate (recall) above 95% with false positive rate under 1%</li>
                      <li>Model retraining and deployment within 24-48 hours of drift detection</li>
                      <li>Zero data loss — every transaction must be scored or safely queued</li>
                      <li>PCI DSS compliance for handling card data, GDPR for EU user data</li>
                      <li>Support multi-region deployment for global payment networks</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-100ms p99 latency"</strong> — This single constraint eliminates entire categories of
                    solutions. No batch processing. No cross-service synchronous calls that cascade. No on-demand
                    feature computation from raw data. Everything must be pre-computed or computable in microseconds.
                    This is why the feature store and model serving infrastructure dominate the design.
                    <br /><br />
                    <strong>"95% recall with under 1% false positive rate"</strong> — These two numbers are in tension.
                    Increasing recall (catching more fraud) inevitably increases false positives (blocking legitimate
                    users). The system must support dynamic threshold tuning per merchant, per region, and per
                    transaction type to balance this trade-off differently in different contexts.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on card-not-present (CNP) fraud detection for online payments.
                    We will not cover account takeover (ATO), merchant fraud, or anti-money laundering (AML)
                    in detail, but will note how they fit into the architecture. CNP fraud accounts for
                    approximately 70% of all card fraud losses and is the most common interview focus.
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
                    <div className="estimation-card__value">10K</div>
                    <div className="estimation-card__label">TPS (Steady State)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">TPS (Peak)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;100ms</div>
                    <div className="estimation-card__label">p99 Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Features per Txn</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Transactions</td>
                        <td>10K TPS x 86,400s</td>
                        <td><code>~864M/day</code></td>
                        <td>Nearly a billion events per day. Needs a streaming platform, not a batch ETL pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak TPS</td>
                        <td>10K x 5 (Black Friday factor)</td>
                        <td><code>~50,000</code></td>
                        <td>Auto-scaling must handle 5x bursts. Model serving must scale horizontally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Reads</td>
                        <td>10K TPS x 50 feature lookups</td>
                        <td><code>~500K reads/s</code></td>
                        <td>Redis is mandatory. No disk-based database can serve 500K reads/s at sub-ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Size</td>
                        <td>100M users x 500 features x 8 bytes</td>
                        <td><code>~400 GB</code></td>
                        <td>Fits in a Redis cluster (8 nodes x 64GB). Validates in-memory feature store approach.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Inference Budget</td>
                        <td>100ms total - 20ms network - 30ms features</td>
                        <td><code>~50ms for inference</code></td>
                        <td>Ensemble of 3 models must complete in 50ms. Parallel execution needed, not sequential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Volume</td>
                        <td>864M txns/day x 30 days x 2KB</td>
                        <td><code>~52 TB/month</code></td>
                        <td>Training data stored in S3/data lake. Model training on Spark cluster, not in-memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Rate</td>
                        <td>~0.1% of transactions</td>
                        <td><code>~864K fraudulent/day</code></td>
                        <td>Extreme class imbalance (1:1000). Standard ML techniques fail. Need SMOTE, focal loss, or cost-sensitive learning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Latency-Bounded System</strong>
                    Unlike most system design problems that are throughput-bounded (Instagram, Twitter), fraud
                    detection is <strong>latency-bounded</strong>. The system must respond within 100ms regardless
                    of load. This means we cannot queue and batch requests — each transaction must be processed
                    immediately. The architecture must be designed for worst-case latency, not average-case throughput.
                    Every component in the critical path must have a strict latency SLA.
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
                      title: 'Why Kafka for Transaction Ingestion?',
                      desc: 'Constraint: 10K-50K TPS with zero data loss and at-least-once delivery. Payment authorization requests arrive from multiple payment gateways simultaneously. Kafka provides durable, ordered, partitioned message streams. If the scoring service is temporarily overloaded, Kafka buffers transactions without data loss (retention up to 7 days). No synchronous REST call can provide this guarantee — if the scoring service is down, the payment gateway gets an error. With Kafka, we decouple ingestion from processing.',
                    },
                    {
                      title: 'Why Apache Flink for Feature Computation?',
                      desc: 'Constraint: Compute sliding-window aggregations (e.g., "sum of amounts in last 1 hour for user X") in real time at 10K TPS. Simple Kafka consumers are stateless — they cannot maintain running aggregations. A database query per transaction (SELECT SUM(amount) WHERE user_id=X AND time > NOW()-1h) would require scanning thousands of rows per transaction at 10K TPS. Flink maintains in-memory state with incremental updates: when a new transaction arrives, it adds the amount to the running sum and subtracts expired amounts. This is O(1) per event, not O(N).',
                    },
                    {
                      title: 'Why Redis for the Feature Store?',
                      desc: 'Constraint: 500K feature reads/second with sub-millisecond latency. The model serving layer needs to fetch 50+ pre-computed features per transaction. Cassandra can handle the throughput but adds 2-5ms per read. At 50 reads per transaction, that is 100-250ms — already exceeding the total budget. Redis serves reads in 0.1-0.5ms. A cluster of 8 nodes with 64GB each provides 512GB of capacity — enough for 100M users\' feature vectors. The trade-off is cost (RAM vs SSD), but the latency requirement makes it non-negotiable.',
                    },
                    {
                      title: 'Why an Ensemble of Models (Not a Single Model)?',
                      desc: 'Constraint: 95% recall across diverse fraud patterns. No single model excels at all fraud types. Gradient boosted trees (XGBoost/LightGBM) excel at tabular features (transaction amount, merchant category, time-of-day). Neural networks (LSTM/Transformer) excel at sequential patterns (unusual sequence of transactions). Rule-based systems catch known fraud patterns with 100% precision (e.g., card tested with $1 then $5000). An ensemble combines their strengths: the tree model provides a baseline score, the sequence model catches temporal anomalies, and rules catch known patterns.',
                    },
                    {
                      title: 'Why a Separate Rules Engine?',
                      desc: 'Constraint: Regulatory compliance and instant response to new fraud patterns. ML models take 24-48 hours to retrain. When a new fraud pattern is discovered (e.g., a compromised merchant), we need to deploy a blocking rule within minutes, not hours. The rules engine provides this agility. It also enforces non-negotiable compliance rules (OFAC sanctions screening, velocity limits mandated by card networks) that must be deterministic, not probabilistic.',
                    },
                    {
                      title: 'Why Kubernetes for Model Serving?',
                      desc: 'Constraint: Auto-scale model serving from 10K to 50K TPS during traffic spikes. Deploy new models with zero downtime via canary rollouts. Roll back instantly if a new model increases false positives. Kubernetes provides horizontal pod autoscaling (HPA) based on custom metrics (inference latency, queue depth), rolling deployments for model updates, and instant rollback via ReplicaSet revision history. Without it, scaling model serving requires manual VM provisioning — too slow for Black Friday traffic spikes.',
                    },
                    {
                      title: 'Why Cassandra for Transaction History?',
                      desc: 'Constraint: 864M writes/day, data must be queryable for compliance (7-year retention), no single point of failure. Transaction history is a write-heavy, time-series workload. Cassandra excels at this with its LSM-tree storage engine, partition key (user_id) + clustering key (timestamp) model, and linear horizontal scaling. The access pattern is always "get transactions for user X in time range Y" — a perfect fit for Cassandra\'s data model. PostgreSQL would require complex sharding for this write volume.',
                    },
                    {
                      title: 'Why Prometheus + Grafana for Monitoring?',
                      desc: 'Constraint: Detect model performance degradation within minutes, not hours. If the fraud detection rate drops by 2%, we are losing millions of dollars per hour. Prometheus scrapes model metrics (inference latency, prediction distribution, feature drift scores) every 15 seconds. Grafana dashboards show real-time model health. Alerting rules fire when false positive rate exceeds threshold or when model latency breaches SLA. Without this, model degradation goes unnoticed until fraud losses spike — days later.',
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
                    Notice that we did not start with "let's use Flink" or "let's use an ensemble." We started
                    with constraints (latency, throughput, recall targets) and derived the technology choices.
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
                  Now that we have justified every component, let's see how they connect. The system
                  follows an event-driven streaming architecture organized into layers. Data flows
                  left-to-right through the pipeline: ingest, enrich, score, decide.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 680" style={{ width: '100%', minWidth: 800, height: 'auto', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, padding: 20 }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Real-Time Fraud Detection System — Architecture Overview</text>

                    {/* Layer 1: Ingestion */}
                    <rect x="20" y="60" width="160" height="240" rx="8" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="100" y="82" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="600">INGESTION LAYER</text>

                    <rect x="40" y="100" width="120" height="40" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="100" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10">Payment Gateway</text>

                    <rect x="40" y="155" width="120" height="40" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="100" y="179" textAnchor="middle" fill="#e2e8f0" fontSize="10">Card Networks</text>

                    <rect x="40" y="210" width="120" height="40" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="100" y="234" textAnchor="middle" fill="#e2e8f0" fontSize="10">API Gateway</text>

                    <rect x="40" y="265" width="120" height="25" rx="4" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
                    <text x="100" y="282" textAnchor="middle" fill="#a5b4fc" fontSize="9">Rate Limiter</text>

                    {/* Layer 2: Event Bus */}
                    <rect x="210" y="60" width="120" height="240" rx="8" fill="rgba(168, 85, 247, 0.1)" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="270" y="82" textAnchor="middle" fill="#a855f7" fontSize="11" fontWeight="600">EVENT BUS</text>

                    <rect x="225" y="110" width="90" height="50" rx="6" fill="rgba(168, 85, 247, 0.25)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="270" y="133" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Kafka</text>
                    <text x="270" y="148" textAnchor="middle" fill="#c4b5fd" fontSize="8">Transactions Topic</text>

                    <rect x="225" y="180" width="90" height="50" rx="6" fill="rgba(168, 85, 247, 0.25)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="270" y="203" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Kafka</text>
                    <text x="270" y="218" textAnchor="middle" fill="#c4b5fd" fontSize="8">Decisions Topic</text>

                    <rect x="225" y="250" width="90" height="35" rx="6" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1" />
                    <text x="270" y="272" textAnchor="middle" fill="#c4b5fd" fontSize="8">Events Topic</text>

                    {/* Layer 3: Feature Engineering */}
                    <rect x="360" y="60" width="180" height="240" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="450" y="82" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="600">FEATURE ENGINEERING</text>

                    <rect x="375" y="100" width="150" height="45" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="450" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Apache Flink</text>
                    <text x="450" y="135" textAnchor="middle" fill="#6ee7b7" fontSize="8">Stream Processing</text>

                    <rect x="375" y="160" width="150" height="45" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="450" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Feature Store</text>
                    <text x="450" y="195" textAnchor="middle" fill="#6ee7b7" fontSize="8">Redis + Cassandra</text>

                    <rect x="375" y="220" width="150" height="45" rx="6" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" strokeWidth="1" />
                    <text x="450" y="240" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Batch Features</text>
                    <text x="450" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="8">Spark (Daily)</text>

                    {/* Layer 4: Model Serving */}
                    <rect x="570" y="60" width="180" height="240" rx="8" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="660" y="82" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600">MODEL SERVING</text>

                    <rect x="585" y="100" width="150" height="40" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10">XGBoost Model</text>

                    <rect x="585" y="155" width="150" height="40" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="179" textAnchor="middle" fill="#e2e8f0" fontSize="10">LSTM / Transformer</text>

                    <rect x="585" y="210" width="150" height="40" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="234" textAnchor="middle" fill="#e2e8f0" fontSize="10">Ensemble Aggregator</text>

                    <rect x="585" y="265" width="150" height="25" rx="4" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="282" textAnchor="middle" fill="#fbbf24" fontSize="8">Model Registry (MLflow)</text>

                    {/* Layer 5: Decision */}
                    <rect x="780" y="60" width="160" height="240" rx="8" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="860" y="82" textAnchor="middle" fill="#ef4444" fontSize="11" fontWeight="600">DECISION LAYER</text>

                    <rect x="795" y="100" width="130" height="40" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="860" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="10">Rules Engine</text>

                    <rect x="795" y="155" width="130" height="40" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="860" y="179" textAnchor="middle" fill="#e2e8f0" fontSize="10">Decision Orchestrator</text>

                    <rect x="795" y="210" width="130" height="40" rx="6" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="860" y="234" textAnchor="middle" fill="#e2e8f0" fontSize="10">Response API</text>

                    <rect x="795" y="265" width="130" height="25" rx="4" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1" />
                    <text x="860" y="282" textAnchor="middle" fill="#fca5a5" fontSize="8">Case Management</text>

                    {/* Arrows */}
                    <line x1="160" y1="180" x2="225" y2="135" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="315" y1="135" x2="375" y2="122" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="525" y1="122" x2="585" y2="120" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="735" y1="234" x2="795" y2="175" stroke="#fbbf24" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="860" y1="250" x2="860" y2="340" stroke="#f87171" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Feedback Loop */}
                    <rect x="300" y="340" width="600" height="130" rx="8" fill="rgba(99, 102, 241, 0.08)" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="600" y="362" textAnchor="middle" fill="#6366f1" fontSize="11" fontWeight="600">FEEDBACK LOOP & MONITORING</text>

                    <rect x="320" y="380" width="120" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1" />
                    <text x="380" y="402" textAnchor="middle" fill="#e2e8f0" fontSize="9">Label Collection</text>

                    <rect x="460" y="380" width="120" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1" />
                    <text x="520" y="402" textAnchor="middle" fill="#e2e8f0" fontSize="9">Drift Detection</text>

                    <rect x="600" y="380" width="120" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1" />
                    <text x="660" y="402" textAnchor="middle" fill="#e2e8f0" fontSize="9">Model Retraining</text>

                    <rect x="740" y="380" width="140" height="35" rx="6" fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="1" />
                    <text x="810" y="402" textAnchor="middle" fill="#e2e8f0" fontSize="9">Prometheus + Grafana</text>

                    {/* Feedback arrows */}
                    <path d="M 660 415 L 660 440 L 450 440 L 450 270" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="4 3" markerEnd="url(#arrow2)" />

                    {/* Data Stores at bottom */}
                    <rect x="20" y="500" width="1060" height="160" rx="8" fill="rgba(30, 41, 59, 0.5)" stroke="#334155" strokeWidth="1" />
                    <text x="550" y="522" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA STORES</text>

                    <rect x="40" y="540" width="140" height="50" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
                    <text x="110" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Redis</text>
                    <text x="110" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Feature Store (Hot)</text>

                    <rect x="210" y="540" width="140" height="50" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="280" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Cassandra</text>
                    <text x="280" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Transaction History</text>

                    <rect x="380" y="540" width="140" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1" />
                    <text x="450" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="450" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Rules & Config</text>

                    <rect x="550" y="540" width="140" height="50" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="620" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">S3 / Data Lake</text>
                    <text x="620" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Training Data</text>

                    <rect x="720" y="540" width="140" height="50" rx="6" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1" />
                    <text x="790" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Elasticsearch</text>
                    <text x="790" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">Audit & Search</text>

                    <rect x="890" y="540" width="170" height="50" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
                    <text x="975" y="562" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="600">Model Registry</text>
                    <text x="975" y="578" textAnchor="middle" fill="#94a3b8" fontSize="8">MLflow / Versioning</text>

                    {/* Latency budget annotation */}
                    <rect x="20" y="610" width="1060" height="40" rx="4" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="550" y="635" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">LATENCY BUDGET: Network 15ms | Feature Retrieval 20ms | Model Inference 30ms | Rules + Decision 15ms | Response 20ms = 100ms total</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#60a5fa" />
                      </marker>
                      <marker id="arrow2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#818cf8" />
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
                      desc: 'Payment gateways and card networks send transaction authorization requests via API. An API Gateway handles authentication, rate limiting, and request validation. Validated transactions are published to Kafka\'s transactions topic. Why Kafka and not direct service calls? Because decoupling ingestion from processing provides backpressure handling — if the scoring pipeline is slow, transactions queue in Kafka instead of timing out at the payment gateway.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Three core topics: transactions (raw events), enriched-transactions (with features), and decisions (final verdicts). Kafka provides ordering within partitions (partitioned by user_id so all transactions for one user are processed sequentially), durability (replicated across 3 brokers), and replay capability (if a consumer crashes, it resumes from the last committed offset). Why three topics? Separation of concerns — each downstream consumer subscribes only to the data it needs.',
                    },
                    {
                      title: 'Feature Engineering Layer',
                      desc: 'Apache Flink consumes from the transactions topic and computes real-time features: transaction velocity (count in last 1h), amount aggregations (sum/avg in last 24h), device fingerprint matching, geo-velocity (impossible travel detection). Features are written to Redis (hot path) and Cassandra (durable storage). A daily Spark batch job computes slow-changing features: historical fraud rate per merchant, user risk profile, network graph features. These batch features are also pushed to Redis.',
                    },
                    {
                      title: 'Model Serving Layer',
                      desc: 'Three models run in parallel on Kubernetes pods: XGBoost (tabular features, 5ms inference), LSTM/Transformer (transaction sequence, 15ms inference), and an ensemble aggregator that combines scores with learned weights. Models are loaded from the Model Registry (MLflow) at startup. Canary deployments route 5% of traffic to new model versions. Shadow mode logs predictions without affecting decisions for A/B evaluation.',
                    },
                    {
                      title: 'Decision Layer',
                      desc: 'The Decision Orchestrator combines the ML ensemble score with rules engine output. Rules handle deterministic checks: sanctions screening, velocity hard limits, card testing detection. The orchestrator applies merchant-specific thresholds and produces a final decision: approve (score < 0.3), decline (score > 0.8), or review (0.3-0.8). The decision is published to Kafka\'s decisions topic and returned synchronously to the payment gateway.',
                    },
                    {
                      title: 'Feedback Loop & Monitoring',
                      desc: 'Prometheus scrapes metrics every 15 seconds: model latency, prediction distribution, feature drift, false positive rate. Grafana dashboards provide real-time visibility. Label collection aggregates chargebacks (delayed fraud labels, arriving 30-90 days later), manual review outcomes, and customer disputes. Drift detection triggers retraining when model performance degrades beyond thresholds.',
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

          {/* ============ FEATURE ENGINEERING PIPELINE ============ */}
          <section id="feature-engineering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Feature Engineering Pipeline
                </h2>
                <p>
                  Feature engineering is the most impactful component of the fraud detection system.
                  Research consistently shows that <strong>feature quality matters more than model
                  architecture</strong> for fraud detection. A simple logistic regression with excellent
                  features outperforms a deep neural network with poor features. The pipeline must compute
                  500+ features in under 20ms per transaction.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Categories
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Examples</th>
                        <th>Computation</th>
                        <th>Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Features</td>
                        <td>Amount, currency, merchant category code (MCC), transaction type (online/POS), card type</td>
                        <td>Direct extraction from raw event</td>
                        <td><code>&lt;1ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Velocity Features</td>
                        <td>Transaction count in last 1h/24h/7d, distinct merchants in 24h, failed attempts in 1h</td>
                        <td><TechTooltip techId="flink">Flink</TechTooltip> sliding window aggregations</td>
                        <td><code>~5ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Amount Aggregations</td>
                        <td>Avg amount last 30d, max single transaction, total spend this month, deviation from mean</td>
                        <td>Flink incremental aggregations + batch pre-computation</td>
                        <td><code>~5ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geo-Velocity</td>
                        <td>Distance from last transaction, impossible travel (NYC to London in 30 min), country change frequency</td>
                        <td>Haversine distance calculation on last N transactions from <TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td><code>~3ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device/Browser</td>
                        <td>Device fingerprint hash, browser user agent, screen resolution, timezone mismatch, proxy/VPN detection</td>
                        <td>Lookup in device reputation store (Redis)</td>
                        <td><code>~2ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Behavioral Patterns</td>
                        <td>Typical purchase time, usual merchant categories, spending pattern deviation, session behavior</td>
                        <td>Pre-computed user profiles in batch, served from Redis</td>
                        <td><code>~2ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network/Graph Features</td>
                        <td>Shared device with known fraudster, merchant fraud rate, card-merchant co-occurrence</td>
                        <td>Batch computed daily via <TechTooltip techId="spark">Spark</TechTooltip>, stored in Redis</td>
                        <td><code>~2ms</code> (lookup only)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Real-Time Feature Computation with Flink
                </h3>
                <p>
                  The core challenge is computing sliding-window aggregations in real time. Consider the feature
                  "number of transactions by user X in the last 60 minutes." A naive approach would query the
                  transaction database on every request — at 10K TPS, that means 10K queries per second, each
                  scanning up to thousands of rows. This is computationally infeasible.
                </p>
                <p>
                  <TechTooltip techId="flink">Apache Flink</TechTooltip> solves this with <strong>stateful stream
                  processing</strong>. Flink maintains an in-memory state (keyed by user_id) that tracks running
                  aggregations. When a new transaction arrives, Flink:
                </p>
                <ul className="inline-list">
                  <li>Adds the transaction to the user's sliding window state</li>
                  <li>Evicts expired entries (older than the window size)</li>
                  <li>Recomputes the aggregate (count, sum, average) incrementally — O(1) per event</li>
                  <li>Writes the updated feature value to <TechTooltip techId="redis">Redis</TechTooltip></li>
                </ul>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Java (Flink Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Flink job: compute velocity features in sliding windows
DataStream<Transaction> transactions = env
    .addSource(new FlinkKafkaConsumer<>("transactions", schema, props));

// Key by user_id, compute sliding window aggregations
transactions
    .keyBy(txn -> txn.getUserId())
    .process(new KeyedProcessFunction<String, Transaction, FeatureVector>() {
        // State: list of recent transactions per user
        private MapState<Long, Transaction> windowState;

        @Override
        public void processElement(Transaction txn, Context ctx,
                                   Collector<FeatureVector> out) {
            long now = txn.getTimestamp();

            // Add new transaction to state
            windowState.put(now, txn);

            // Evict expired entries (older than 1 hour)
            Iterator<Map.Entry<Long, Transaction>> it =
                windowState.iterator();
            while (it.hasNext()) {
                if (now - it.next().getKey() > 3600_000) {
                    it.remove();
                }
            }

            // Compute features from current window state
            int count1h = 0;
            double sum1h = 0.0;
            for (Transaction t : windowState.values()) {
                count1h++;
                sum1h += t.getAmount();
            }

            // Emit feature vector -> written to Redis
            FeatureVector features = new FeatureVector(
                txn.getUserId(), count1h, sum1h, sum1h / count1h
            );
            out.collect(features);
        }
    })
    .addSink(new RedisSink<>(redisConfig));`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Store: Dual-Layer Architecture
                </h3>
                <p>
                  The feature store uses a two-layer architecture to serve both real-time and batch features:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '⚡',
                      title: 'Online Store (Redis)',
                      desc: 'Serves the latest feature values with sub-millisecond latency. Contains the most recent feature vector for every active user (last 30 days of activity). Updated in real time by Flink (streaming features) and daily by Spark (batch features). Total size: ~400GB across 8 Redis nodes. Eviction: LRU policy — inactive users are evicted and recomputed on next transaction from Cassandra fallback.',
                    },
                    {
                      icon: '💾',
                      title: 'Offline Store (Cassandra + S3)',
                      desc: 'Stores full feature history for model training. Cassandra holds the last 90 days of feature snapshots (queryable for point-in-time feature retrieval during training). S3 holds compressed Parquet files for older data. This separation ensures training data is never contaminated by future information (no data leakage) and supports reproducible model training.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Training-Serving Skew</strong>
                    <br />
                    The most dangerous bug in ML systems is training-serving skew: the model trains on features
                    computed one way but is served features computed a different way. For example, if training
                    computes "avg amount last 30 days" using a SQL query and serving computes it using a Flink
                    aggregation, rounding differences or timezone handling can cause silent model degradation.
                    The feature store solves this by ensuring both training and serving read from the same
                    feature computation pipeline. Flink writes features to both Redis (serving) and{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> (training) atomically.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML MODEL ARCHITECTURE ============ */}
          <section id="ml-models">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  ML Model Architecture
                </h2>
                <p>
                  The fraud detection model is not a single model — it is an <strong>ensemble of specialized
                  models</strong>, each designed to catch different types of fraud. This approach is standard
                  at companies like Stripe (Radar), PayPal, and Visa. No single model can achieve both high
                  recall and low false positive rate across all fraud vectors.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Ensemble Components
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Architecture</th>
                        <th>Input</th>
                        <th>Strengths</th>
                        <th>Inference Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tabular Model</td>
                        <td>XGBoost / LightGBM</td>
                        <td>500+ engineered features (velocity, amounts, device, geo)</td>
                        <td>Best for structured/tabular data. Handles missing values natively. Highly interpretable (SHAP values). Fast CPU inference.</td>
                        <td><code>3-5ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sequence Model</td>
                        <td>LSTM or Transformer</td>
                        <td>Last 50 transactions as a sequence (amount, MCC, time_delta, location)</td>
                        <td>Detects temporal anomalies: unusual transaction sequences, sudden behavior changes, card testing patterns (series of small amounts).</td>
                        <td><code>10-15ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graph Model</td>
                        <td>Graph Neural Network (GNN)</td>
                        <td>Transaction graph: card-merchant-device edges with features</td>
                        <td>Detects fraud rings: groups of cards sharing devices or merchants. Catches collusion fraud that individual transaction models miss.</td>
                        <td><code>15-20ms</code> (batch, features pre-computed)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anomaly Detector</td>
                        <td>Autoencoder / Isolation Forest</td>
                        <td>Same feature vector as tabular model</td>
                        <td>Catches zero-day fraud: new patterns not seen in training data. Learns "normal" behavior and flags deviations. No labeled data required.</td>
                        <td><code>2-3ms</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Ensemble Aggregation Strategy
                </h3>
                <p>
                  Individual model scores are combined into a final fraud probability using a <strong>learned
                  stacking approach</strong>, not simple averaging. A lightweight logistic regression model
                  takes the four model scores as input and produces the final probability. This meta-learner
                  learns the optimal weighting of each model based on their historical performance.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Ensemble Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class FraudEnsemble:
    def __init__(self):
        self.tabular_model = load_model("xgboost_v12.bst")
        self.sequence_model = load_model("lstm_v8.pt")
        self.anomaly_model = load_model("autoencoder_v5.pt")
        self.meta_learner = load_model("stacker_v3.pkl")

    async def predict(self, features, tx_sequence):
        # Run models in PARALLEL to meet latency budget
        tabular_score, seq_score, anomaly_score = (
            await asyncio.gather(
                self.tabular_model.predict(features.tabular),
                self.sequence_model.predict(tx_sequence),
                self.anomaly_model.predict(features.tabular),
            )
        )

        # Graph features pre-computed in batch (from Redis)
        graph_risk = features.graph_risk_score

        # Meta-learner combines scores
        stacked_input = [
            tabular_score, seq_score,
            anomaly_score, graph_risk
        ]
        final_score = self.meta_learner.predict_proba(
            stacked_input
        )

        # SHAP explanation for top features
        explanation = self.tabular_model.explain(
            features.tabular, top_k=5
        )

        return FraudScore(
            probability=final_score,
            model_scores={
                "tabular": tabular_score,
                "sequence": seq_score,
                "anomaly": anomaly_score,
                "graph": graph_risk
            },
            explanation=explanation
        )`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Handling Class Imbalance
                </h3>
                <p>
                  Fraud is extremely rare — approximately 0.1% of transactions. Training a standard classifier
                  on this data would produce a model that predicts "not fraud" for everything (99.9% accuracy,
                  0% recall). We address this with multiple techniques:
                </p>
                <ul className="inline-list">
                  <li><strong>Cost-sensitive learning:</strong> Assign 100x higher misclassification cost to fraud cases in the loss function. Missing a $5,000 fraud costs far more than a false positive on a $50 transaction.</li>
                  <li><strong>SMOTE + undersampling:</strong> Oversample fraud cases synthetically and undersample legitimate transactions to achieve a 1:10 ratio for training (not 1:1000).</li>
                  <li><strong>Focal loss for neural networks:</strong> Down-weights easy-to-classify examples (obvious legitimate transactions) and focuses learning on hard cases near the decision boundary.</li>
                  <li><strong>Stratified evaluation:</strong> Never evaluate on accuracy. Use precision-recall AUC (PR-AUC), which is more informative than ROC-AUC for imbalanced datasets.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why XGBoost Dominates Fraud Detection</strong>
                    <br />
                    Despite the hype around deep learning, gradient boosted trees (XGBoost, LightGBM) remain
                    the backbone of production fraud detection at most fintech companies. Why? Three reasons:
                    (1) Tabular data — fraud features are structured, not images or text. Trees handle tabular
                    data better than neural networks in most benchmarks. (2) Inference speed — XGBoost inference
                    is 3-5ms on CPU. Equivalent neural networks need GPUs to match this latency. (3) Interpretability
                    — SHAP values explain every prediction, which is required by regulations (ECOA, GDPR) for
                    adverse action notices when transactions are declined. Deep learning models are harder to explain.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME SCORING ENGINE ============ */}
          <section id="scoring-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Real-Time Scoring Engine
                </h2>
                <p>
                  The scoring engine is the central nervous system of the fraud detection pipeline. It
                  orchestrates feature retrieval, model inference, and result assembly — all within a
                  strict <strong>50ms budget</strong> (the remaining 50ms of the 100ms total is consumed by
                  network transit and the decision layer).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Latency Budget Breakdown
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Budget</th>
                        <th>What Happens</th>
                        <th>Optimization</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Ingress</td>
                        <td><code>10ms</code></td>
                        <td>API Gateway receives request, validates auth, routes to scoring service</td>
                        <td>Keep scoring service in same region as API gateway. Use <TechTooltip techId="grpc">gRPC</TechTooltip> instead of REST (binary protocol, 30% less overhead).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Retrieval</td>
                        <td><code>15ms</code></td>
                        <td>Fetch 50+ feature groups from Redis in parallel using MGET and pipeline commands</td>
                        <td>Redis pipeline batches 50 lookups into 1 round trip. Connection pooling eliminates TCP handshake overhead. Feature vectors pre-serialized as binary (MessagePack, not JSON).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Computation</td>
                        <td><code>5ms</code></td>
                        <td>Compute derived features (ratios, deviations, z-scores) from retrieved raw features</td>
                        <td>Feature transformations pre-compiled. NumPy vectorized operations. No Python loops.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Inference</td>
                        <td><code>20ms</code></td>
                        <td>Run ensemble (XGBoost + LSTM + anomaly) in parallel, then meta-learner</td>
                        <td>Models run concurrently via async tasks. XGBoost uses treelite for compiled inference. LSTM uses ONNX Runtime for optimized CPU inference. Batch multiple transactions per forward pass when possible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Decision + Response</td>
                        <td><code>10ms</code></td>
                        <td>Apply rules, compute final decision, serialize response</td>
                        <td>Rules engine evaluates in-memory (no DB calls). Decision logic is simple threshold comparison. Response serialization via protobuf.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Serving Infrastructure
                </h3>
                <p>
                  Models are served using a custom model serving layer deployed on{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. Each model runs in its own
                  container with dedicated resource limits. This isolation ensures that a slow LSTM inference
                  does not starve the XGBoost model of CPU.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Kubernetes Deployment)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: fraud-scoring-engine
spec:
  replicas: 20  # 20 pods x 500 TPS each = 10K TPS capacity
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 2
      maxSurge: 5
  template:
    spec:
      containers:
      - name: scoring-engine
        image: fraud-scorer:v12.3
        resources:
          requests:
            cpu: "4"
            memory: "8Gi"
          limits:
            cpu: "8"
            memory: "16Gi"
        env:
        - name: MODEL_VERSION
          value: "ensemble-v12"
        - name: REDIS_CLUSTER
          value: "redis-feature-store.prod:6379"
        readinessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 5
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: fraud-scorer-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: fraud-scoring-engine
  minReplicas: 20
  maxReplicas: 100  # Scale to 50K TPS during peaks
  metrics:
  - type: Pods
    pods:
      metric:
        name: inference_latency_p99
      target:
        type: AverageValue
        averageValue: "40ms"  # Scale when p99 exceeds 40ms`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Deployment Strategy
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shadow Mode (1-2 days)',
                      desc: 'New model receives live traffic but its predictions are logged, not acted upon. The current production model makes all decisions. Compare new model\'s predictions against production to verify improvements without risk.',
                    },
                    {
                      title: 'Canary Deployment (3-5 days)',
                      desc: 'Route 5% of traffic to the new model for actual decisioning. Monitor false positive rate, recall, and latency closely. If any metric degrades beyond threshold, automatic rollback triggers within 60 seconds.',
                    },
                    {
                      title: 'Gradual Rollout (5-7 days)',
                      desc: 'Increase traffic to 25%, then 50%, then 100% over several days. Each stage requires sign-off from the ML team after reviewing metrics. Full rollout only after 7 days of stable performance.',
                    },
                    {
                      title: 'Instant Rollback (always available)',
                      desc: 'The previous model version is always kept warm in standby pods. Rollback is a Kubernetes label change that takes effect in under 30 seconds. No model reloading required — the old model is already in memory.',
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
                    <strong>GPU vs. CPU for Model Serving</strong>
                    <br />
                    A common question in interviews: should we use GPUs for inference? For fraud detection, the
                    answer is typically <strong>no for production serving</strong>. XGBoost and small LSTMs
                    achieve sub-20ms inference on modern CPUs (especially with ONNX Runtime or treelite compilation).
                    GPUs add overhead: data transfer to/from GPU memory (2-5ms), GPU kernel launch latency (1-2ms),
                    and require batching for efficiency. At 10K TPS with 100ms deadline, we cannot wait to batch
                    enough requests to amortize GPU overhead. GPUs are used for training (10-100x faster than CPU
                    for backpropagation), but CPUs are better for low-latency single-request inference.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RULES ENGINE & DECISION FRAMEWORK ============ */}
          <section id="rules-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  Rules Engine & Decision Framework
                </h2>
                <p>
                  ML models provide probabilistic scores, but the final fraud decision requires combining
                  these scores with <strong>deterministic business rules, regulatory requirements, and
                  dynamic thresholds</strong>. The rules engine is the bridge between ML output and
                  business logic.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Not Just Use ML Scores?
                </h3>
                <p>
                  ML models cannot encode certain types of knowledge:
                </p>
                <ul className="inline-list">
                  <li><strong>Regulatory mandates:</strong> OFAC sanctions screening must block transactions to sanctioned entities with 100% certainty. An ML model with 95% recall is not acceptable — regulatory violations result in fines of millions of dollars.</li>
                  <li><strong>Instant response:</strong> When a new fraud attack is discovered, deploying a rule takes minutes. Retraining an ML model takes 24-48 hours. During that window, the rules engine is the only defense.</li>
                  <li><strong>Merchant-specific policies:</strong> Different merchants have different risk appetites. A luxury goods merchant may accept higher false positive rates; a subscription service may prioritize frictionless checkout. Rules engine applies merchant-specific thresholds.</li>
                  <li><strong>Velocity hard limits:</strong> Card networks (Visa, Mastercard) mandate maximum transaction velocities. These are not predictions — they are deterministic rules that must be enforced.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rule Categories
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Rule Type</th>
                        <th>Examples</th>
                        <th>Priority</th>
                        <th>Override ML?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compliance Rules</td>
                        <td>OFAC sanctions screening, PEP (Politically Exposed Persons) checks, country embargoes</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Highest</td>
                        <td>Always — regulatory rules cannot be overridden by ML scores</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Rules</td>
                        <td>Visa velocity limits, Mastercard risk thresholds, card testing detection (&gt;5 txns &lt;$2 in 10 min)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                        <td>Yes — network mandates are non-negotiable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Pattern Rules</td>
                        <td>Known BIN ranges with high fraud, compromised merchant blocks, device blacklists</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Can override ML approve decision to escalate for review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business Logic Rules</td>
                        <td>First transaction on new card requires 3DS, high-value transactions (&gt;$10K) need extra verification, merchant-specific thresholds</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Normal</td>
                        <td>Modifies decision thresholds, does not override ML directly</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Decision Orchestration Flow
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Decision Logic)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class DecisionOrchestrator:
    def decide(self, transaction, ml_score, features):
        # Stage 1: Compliance rules (highest priority)
        compliance = self.compliance_engine.evaluate(transaction)
        if compliance.action == "BLOCK":
            return Decision(
                action="DECLINE",
                reason=compliance.reason,
                override_source="COMPLIANCE"
            )

        # Stage 2: Network rules (card network mandates)
        network = self.network_rules.evaluate(
            transaction, features
        )
        if network.action == "BLOCK":
            return Decision(
                action="DECLINE",
                reason=network.reason,
                override_source="NETWORK_RULE"
            )

        # Stage 3: Fraud pattern rules
        pattern = self.pattern_rules.evaluate(
            transaction, features
        )
        if pattern.action == "REVIEW":
            ml_score = max(ml_score, 0.5)  # Boost score

        # Stage 4: ML score + merchant thresholds
        threshold = self.get_merchant_thresholds(
            transaction.merchant_id
        )

        if ml_score >= threshold.decline_threshold:
            return Decision(
                action="DECLINE",
                reason="HIGH_FRAUD_SCORE",
                score=ml_score
            )
        elif ml_score >= threshold.review_threshold:
            return Decision(
                action="REVIEW",
                reason="MODERATE_FRAUD_SCORE",
                score=ml_score
            )
        else:
            return Decision(action="APPROVE", score=ml_score)`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Dynamic Threshold Tuning</strong>
                    <br />
                    Thresholds are not static. They are tuned per merchant based on their fraud-to-revenue ratio.
                    A merchant with a 0.01% fraud rate and high transaction values (luxury goods) might use a
                    decline threshold of 0.95 (very conservative — only block near-certain fraud). A merchant
                    with a 0.5% fraud rate and low margins (digital goods) might use 0.70 (more aggressive
                    blocking). These thresholds are stored in{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, cached in{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip>, and adjustable via an admin dashboard
                    in real time.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEEDBACK LOOP & MODEL RETRAINING ============ */}
          <section id="feedback-loop">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Feedback Loop & Model Retraining
                </h2>
                <p>
                  Fraud detection is an <strong>adversarial ML problem</strong>. Unlike recommendation
                  systems where user behavior is organic, fraudsters actively adapt to evade detection.
                  A model that achieves 95% recall today may drop to 85% within weeks as fraudsters
                  discover and exploit its blind spots. The feedback loop is what keeps the system
                  effective over time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Label Problem
                </h3>
                <p>
                  The fundamental challenge in fraud detection is obtaining ground truth labels:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Label Source</th>
                        <th>Latency</th>
                        <th>Accuracy</th>
                        <th>Coverage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chargebacks</td>
                        <td>30-90 days</td>
                        <td style={{ color: '#10b981' }}>High — confirmed fraud</td>
                        <td>Only covers approved transactions that turned out to be fraud. Misses transactions we correctly declined.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manual Review</td>
                        <td>1-24 hours</td>
                        <td style={{ color: '#f59e0b' }}>Medium — analyst judgment</td>
                        <td>Only covers escalated transactions. Small percentage of total volume.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Customer Reports</td>
                        <td>1-7 days</td>
                        <td style={{ color: '#f59e0b' }}>Medium — may include buyer's remorse</td>
                        <td>Only fraud that customers notice and report. Misses "friendly fraud."</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3DS Authentication</td>
                        <td>Real-time</td>
                        <td style={{ color: '#10b981' }}>High — cardholder verified</td>
                        <td>Only covers 3DS-enrolled transactions. Not all transactions use 3DS.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key challenge:</strong> We cannot wait 90 days for chargeback labels before retraining.
                  We use a combination of early labels (manual review, customer reports) and{' '}
                  <strong>semi-supervised learning</strong> to retrain faster.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Drift Detection
                </h3>
                <p>
                  Model drift can be detected before fraud losses materialize by monitoring leading indicators:
                </p>
                <ul className="inline-list">
                  <li><strong>Prediction distribution shift:</strong> If the model's average fraud score changes by more than 10% week-over-week, the input distribution has likely shifted (new fraud pattern or data pipeline bug).</li>
                  <li><strong>Feature drift:</strong> Monitor the statistical distribution of top features. If "transaction velocity 1h" suddenly increases across the population, either user behavior changed or a new attack is underway.</li>
                  <li><strong>False positive rate spike:</strong> An increase in customer-reported false declines indicates the model is becoming too aggressive — likely due to a new legitimate behavior pattern it hasn't seen.</li>
                  <li><strong>Approval rate drop:</strong> If the overall approval rate drops below historical baseline without a corresponding increase in detected fraud, the model may be drifting toward over-prediction.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Retraining Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Label Aggregation (Continuous)',
                      desc: 'Labels from all sources (chargebacks, manual reviews, customer reports, 3DS outcomes) are aggregated into a unified label store. Conflicting labels are resolved by priority: chargeback > manual review > customer report. Labels are joined with the original feature snapshot from the offline feature store to ensure point-in-time correctness.',
                    },
                    {
                      title: 'Drift Detection Triggers Retraining',
                      desc: 'Prometheus alerts fire when drift metrics exceed thresholds. The ML platform (e.g., Kubeflow) automatically triggers a training pipeline. Alternatively, a scheduled retrain runs every 24 hours using the latest labeled data. Whichever trigger fires first initiates the pipeline.',
                    },
                    {
                      title: 'Training on Spark Cluster',
                      desc: 'The training job runs on a dedicated Spark cluster. It pulls labeled data from the offline feature store (Cassandra + S3), applies sampling strategies (SMOTE for minority class), and trains all ensemble components. XGBoost training on 30 days of data (~26B transactions) takes 2-4 hours on a 100-node Spark cluster. LSTM training runs on GPU instances via PyTorch.',
                    },
                    {
                      title: 'Offline Evaluation',
                      desc: 'New model is evaluated on a held-out test set (last 7 days, never seen during training). Key metrics: PR-AUC, recall at 1% FPR, precision at 95% recall. The model must improve on at least one metric without degrading others beyond tolerance. Evaluation results are logged in the model registry.',
                    },
                    {
                      title: 'Shadow Deployment + Canary Rollout',
                      desc: 'If offline metrics pass, the model enters the deployment pipeline described in the Scoring Engine section: shadow mode (1-2 days), canary (5% traffic, 3-5 days), gradual rollout to 100%. Total time from drift detection to full deployment: 5-10 days.',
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
                    <strong>Active Learning for Faster Label Collection</strong>
                    <br />
                    We cannot manually review all 864M daily transactions. Instead, we use active learning:
                    the model identifies transactions it is most uncertain about (scores near the decision
                    boundary, e.g., 0.4-0.6) and routes those to manual review. This maximizes the information
                    gained per labeled example. A transaction with a score of 0.01 or 0.99 provides little new
                    information — the model is already confident. But a 0.5 score means the model is confused,
                    and the human label resolves that confusion. This strategy reduces the manual review volume
                    by 80% while maintaining label quality.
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
                  The fraud detection API is consumed by payment gateways and merchant integrations.
                  It must be fast, reliable, and provide clear, actionable responses. We use{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for internal service-to-service
                  communication (binary protocol, 30% lower latency than REST) and REST for external
                  merchant-facing APIs.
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
                        <th>Latency SLA</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/transactions/score</code></td>
                        <td>Score a transaction for fraud risk. Returns decision + score + explanation.</td>
                        <td><code>&lt;100ms p99</code></td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/transactions/:id/decision</code></td>
                        <td>Retrieve the decision for a previously scored transaction (async lookup).</td>
                        <td><code>&lt;50ms p99</code></td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/transactions/:id/feedback</code></td>
                        <td>Submit fraud label feedback (chargeback, false positive report, manual review result).</td>
                        <td><code>&lt;200ms p99</code></td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/rules</code></td>
                        <td>Create or update a fraud detection rule (admin only).</td>
                        <td><code>&lt;500ms p99</code></td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/merchants/:id/metrics</code></td>
                        <td>Retrieve fraud metrics for a merchant (fraud rate, false positive rate, approval rate).</td>
                        <td><code>&lt;200ms p99</code></td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/merchants/:id/thresholds</code></td>
                        <td>Update merchant-specific decision thresholds (admin only).</td>
                        <td><code>&lt;500ms p99</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Scoring API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "transaction_id": "txn_8f3a2b1c",
  "decision": "DECLINE",
  "fraud_score": 0.92,
  "model_scores": {
    "tabular": 0.88,
    "sequence": 0.95,
    "anomaly": 0.79,
    "graph_risk": 0.72
  },
  "risk_signals": [
    {
      "signal": "IMPOSSIBLE_TRAVEL",
      "description": "Transaction in London 30 min after New York",
      "severity": "HIGH",
      "contribution": 0.31
    },
    {
      "signal": "VELOCITY_SPIKE",
      "description": "12 transactions in last 60 min (normal: 2)",
      "severity": "HIGH",
      "contribution": 0.25
    },
    {
      "signal": "NEW_DEVICE",
      "description": "Device fingerprint not seen for this card",
      "severity": "MEDIUM",
      "contribution": 0.15
    }
  ],
  "rules_triggered": [
    {
      "rule_id": "R-1042",
      "name": "geo_velocity_check",
      "action": "ESCALATE"
    }
  ],
  "processing_time_ms": 67,
  "model_version": "ensemble-v12.3",
  "timestamp": "2026-02-16T14:23:45.123Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Include Explanations in the Response?</strong>
                    <br />
                    Regulations like the Equal Credit Opportunity Act (ECOA) and GDPR require that consumers
                    be informed of reasons when a financial action is taken against them. When a transaction
                    is declined, the merchant must be able to show the customer why (in general terms). The
                    <code> risk_signals</code> array provides human-readable explanations derived from SHAP
                    values. This is not optional — it is a legal requirement. Additionally, explanations help
                    fraud analysts during manual review to make faster, better-informed decisions.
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
                  estimation. We don't apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Horizontal Pod Autoscaling',
                      desc: <>Scoring engine pods scale from 20 to 100 based on p99 inference latency. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> HPA monitors custom metrics from <TechTooltip techId="prometheus">Prometheus</TechTooltip>. Scale-up takes 30 seconds (pod scheduling + model loading). Pre-scaled 2x before known traffic events (Black Friday, Cyber Monday) based on historical patterns.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Feature Store Sharding',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> cluster uses consistent hashing across 8-16 nodes. Each node holds features for a subset of users. Feature retrieval uses pipelining: 50 feature lookups batched into 1 network round trip. If a node fails, the cluster auto-rebalances and the feature store degrades gracefully (missing features default to population averages).</>,
                    },
                    {
                      icon: '📨',
                      title: 'Kafka Partition Scaling',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> transactions topic uses 128 partitions, keyed by user_id. This ensures sequential processing of transactions for the same user (important for velocity features) while parallelizing across users. Consumer groups auto-rebalance when Flink workers scale. Adding partitions requires no downtime.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Model Serving Isolation',
                      desc: 'Each model in the ensemble runs in separate pod groups with independent resource limits. XGBoost pods (CPU-bound, 4 cores each) scale independently from LSTM pods (memory-bound, 8GB each). If the LSTM model is slow, it does not starve XGBoost of resources. Circuit breaker patterns drop the slow model after 30ms timeout — ensemble falls back to remaining models.',
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active deployment in US-East, EU-West, and AP-Southeast. Transactions route to the nearest region via DNS. Each region has a full scoring pipeline (Kafka, Flink, Redis, model servers). Cross-region replication for the feature store uses eventual consistency with less than 500ms lag. Why multi-region? Payment networks are global — a 200ms cross-ocean latency would blow the 100ms budget.',
                    },
                    {
                      icon: '📊',
                      title: 'Tiered Processing',
                      desc: 'Not all transactions need the full ensemble. Low-risk transactions (small amount, known device, established customer) are scored by XGBoost only (5ms). Medium-risk add the sequence model. Only high-risk transactions trigger the full ensemble with graph features. This reduces average inference cost by 60% while maintaining recall on the transactions that matter most.',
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer doesn't just design a system — they anticipate where it will break.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Feature Store Latency Spike</td>
                        <td>Hot keys: a few merchants or users generate disproportionate traffic (e.g., Amazon checkout surge)</td>
                        <td>Read replicas for hot keys. Client-side caching (local LRU) for frequently accessed features. Distribute hot keys across multiple Redis shards using key suffixing.</td>
                        <td>Feature retrieval exceeds 15ms budget. Total latency breaches 100ms SLA. Transactions timeout and are auto-approved (dangerous).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink State Checkpoint Stalls</td>
                        <td>Flink periodically checkpoints in-memory state to durable storage. Large state (100M users x velocity windows) causes checkpoint pauses of 5-10 seconds.</td>
                        <td>Incremental checkpoints (only changed state). RocksDB state backend for larger-than-memory state. Checkpoint interval tuned to 60s with async snapshots.</td>
                        <td>During checkpoint, event processing pauses. Kafka consumer lag increases. Feature freshness degrades (stale velocity counts).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Inference Tail Latency</td>
                        <td>LSTM model occasionally takes 40ms+ for long transaction sequences. Garbage collection pauses in JVM-based model servers.</td>
                        <td>Hard timeout of 30ms per model. Circuit breaker drops slow models — ensemble falls back to remaining models. Use GC-tuned JVM settings (G1GC with 10ms target pause).</td>
                        <td>Tail latency causes p99 to exceed 100ms. Payment gateway timeouts lead to declined transactions (false negatives for legitimate users).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Delay and Model Staleness</td>
                        <td>Chargebacks arrive 30-90 days late. New fraud patterns go undetected for weeks while waiting for labels.</td>
                        <td>Active learning routes uncertain transactions to manual review (labels in hours). Anomaly detection model catches zero-day patterns without labels. Rule engine provides instant response to known new attacks.</td>
                        <td>Model recall degrades 5-10% over 2-4 weeks. Fraud losses increase by millions before retraining kicks in.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Group Rebalancing</td>
                        <td>When Flink workers scale up/down, Kafka consumer group rebalances cause a pause in event processing (10-30 seconds).</td>
                        <td>Static partition assignment (avoid automatic rebalancing). Cooperative sticky partitioning (Kafka 2.4+) minimizes reassignment scope. Pre-scale before known traffic events.</td>
                        <td>10-30 second gaps in feature computation. Transactions scored with stale features during rebalance window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading Failure on Redis Outage</td>
                        <td>If the Redis feature store becomes unavailable, all scoring requests fail simultaneously.</td>
                        <td>Circuit breaker pattern: after 10 consecutive Redis failures, fall back to degraded scoring mode using only transaction-level features (no historical). Cache feature vectors locally in scoring engine memory (5-min TTL). Multi-layer fallback: Redis then local cache then default features.</td>
                        <td>Complete scoring pipeline failure. All transactions auto-approved or auto-declined depending on fail-open vs fail-closed policy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Fail-Open vs. Fail-Closed</strong>
                    <br />
                    When the fraud detection system fails, should it approve all transactions (fail-open)
                    or decline all transactions (fail-closed)? This is a critical business decision with
                    no universally correct answer. <strong>Fail-open</strong> preserves revenue and
                    customer experience but exposes the business to fraud losses during the outage.{' '}
                    <strong>Fail-closed</strong> prevents fraud but blocks all legitimate commerce —
                    potentially millions of dollars in lost revenue per minute. Most payment systems use
                    a <strong>hybrid approach</strong>: fail-open for low-risk transactions (small amounts,
                    known customers) and fail-closed for high-risk ones (large amounts, new cards, international).
                    Discussing this trade-off demonstrates senior-level thinking.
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
                  making the "right" choice — it's being able to <strong>articulate what you're giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It's Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ensemble over single model</td>
                        <td>Higher recall across diverse fraud types, robustness to individual model failures</td>
                        <td>Higher inference latency (parallel execution still adds overhead), more complex deployment and monitoring</td>
                        <td>A single XGBoost model achieves ~90% recall. The ensemble achieves ~95%. That 5% gap represents millions of dollars in prevented fraud annually. The complexity is justified.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis feature store (in-memory)</td>
                        <td>Sub-millisecond feature retrieval, predictable latency</td>
                        <td>10x higher cost than SSD-based storage, limited capacity (~512GB)</td>
                        <td>The 100ms latency budget is non-negotiable. Cassandra's 2-5ms per read would consume the entire budget on feature retrieval alone. RAM cost is $15K/month for the cluster — trivial compared to fraud losses prevented.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink over Spark Streaming</td>
                        <td>True streaming (event-at-a-time), lower latency, exactly-once semantics, native watermark handling</td>
                        <td>Steeper learning curve, smaller talent pool, more complex operations than Spark</td>
                        <td>Spark Structured Streaming processes in micro-batches (100ms+). Flink processes event-by-event with sub-10ms latency. For real-time fraud features, this difference is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU inference over GPU</td>
                        <td>Lower per-request latency (no GPU data transfer overhead), simpler infrastructure, better for single-request inference</td>
                        <td>Cannot run very large neural networks, no batching benefits</td>
                        <td>Our LSTM has 2M parameters — easily within CPU inference capability. GPU overhead (data transfer, kernel launch) adds 5-10ms that we cannot afford. GPUs are used for training only.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rules engine alongside ML</td>
                        <td>Instant response to new threats (minutes vs days), regulatory compliance, deterministic behavior for audits</td>
                        <td>Maintenance burden of two systems, potential for rules and ML to conflict, rules can become stale if not reviewed</td>
                        <td>ML cannot encode regulatory mandates (OFAC sanctions must be 100% blocked, not 95%). Rules provide a safety net while models retrain. The two systems are complementary, not redundant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active learning for labels</td>
                        <td>80% reduction in manual review volume, faster label collection for uncertain cases, better model improvement per labeled example</td>
                        <td>Selection bias — we only label what the model is uncertain about, potentially missing entire fraud categories the model is confidently wrong about</td>
                        <td>We mitigate selection bias with random sampling: 95% active learning selection + 5% uniform random selection. This ensures we periodically check the model's confident predictions too.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Precision-Recall Trade-off in Business Terms</strong>
                    <br />
                    This is the most important trade-off in fraud detection and the one interviewers probe
                    most deeply. Consider a system processing $1B in daily transaction volume:
                    <br /><br />
                    <strong>Increasing recall from 95% to 97%</strong> (catching 2% more fraud) prevents an
                    additional $200K in daily fraud losses. But it also increases false positives by 0.3%, which
                    blocks $3M in legitimate daily transactions and causes customer churn worth $500K in
                    lifetime value. The net impact is negative.
                    <br /><br />
                    This is why there is no single "optimal" threshold — it depends on the merchant's fraud rate,
                    margins, customer lifetime value, and risk appetite. The system must support per-merchant
                    threshold tuning, not a global one-size-fits-all approach.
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
                  <li><span>1.</span>"Stripe Radar: Machine Learning for Fraud Detection" — Stripe Engineering Blog</li>
                  <li><span>2.</span>"PayPal's Real-Time Fraud Detection with Apache Flink" — Flink Forward Conference</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 11-12 on stream processing</li>
                  <li><span>4.</span>"Machine Learning for Financial Fraud Detection" — IEEE Transactions on Neural Networks and Learning Systems</li>
                  <li><span>5.</span>"Feature Store for ML: Bridging Training and Serving" — Google Cloud AI Blog</li>
                  <li><span>6.</span>"Real-Time Machine Learning at Visa" — Visa Research Publications</li>
                  <li><span>7.</span>"XGBoost: A Scalable Tree Boosting System" by Tianqi Chen — KDD 2016 (foundational paper for gradient boosting in production)</li>
                  <li><span>8.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Chapters on feature stores and model serving</li>
                  <li><span>9.</span>"The ML Platform at Square" — Square Engineering Blog (model serving architecture)</li>
                  <li><span>10.</span>"Monitoring ML Models in Production" — Google SRE Workbook (drift detection and alerting)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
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

export default FraudDetectionSystem;
