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
  { id: 'prediction-logging', label: 'Prediction Logging & Feature Capture' },
  { id: 'drift-detection', label: 'Data Drift Detection' },
  { id: 'performance-monitoring', label: 'Model Performance Monitoring' },
  { id: 'explainability', label: 'Explainability & Feature Importance' },
  { id: 'alert-rules', label: 'Alert Rules & Automated Actions' },
  { id: 'cost-latency', label: 'Cost & Latency Tracking' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIObservabilityPlatform() {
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
            <h1 className="problem-detail__title">Design an AI Observability Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Arize, WhyLabs, Datadog, New Relic, MLflow</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Monitoring</span>
              <span className="tag tag--scalability">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a platform to monitor ML models in production for drift, performance degradation, and explainability</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ predictions/day, 500+ models, sub-minute drift detection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">High-volume prediction logging, real-time drift detection, automated retraining triggers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Flink, ClickHouse, Prometheus, Grafana, S3, Redis</span>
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
                  An AI Observability Platform is the nervous system for machine learning in production. While
                  traditional software monitoring watches CPU, memory, and error rates, ML models fail silently.
                  A model can return HTTP 200 with valid JSON while producing catastrophically wrong predictions
                  because the input data has drifted away from what the model saw during training.
                </p>
                <p>
                  Companies like <strong>Arize AI</strong>, <strong>WhyLabs</strong>, <strong>Evidently AI</strong>,
                  and the ML monitoring capabilities in <strong>Datadog</strong> and <strong>New Relic</strong> have
                  built platforms that ingest billions of predictions daily, detect data drift in real time, track
                  model accuracy degradation across feature slices, and automatically trigger retraining pipelines
                  when performance drops below thresholds.
                </p>
                <p>
                  Designing this system tests your ability to handle high-throughput streaming data, implement
                  statistical drift detection algorithms at scale, build low-latency alerting pipelines, and
                  balance storage costs against observability granularity. It sits at the intersection of
                  data engineering, ML engineering, and distributed systems.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is increasingly popular at ML-first companies and platform teams. Start by
                    clarifying which types of models the platform monitors (tabular, NLP, vision, LLMs) as each
                    has different drift detection requirements. Tabular models use statistical tests on feature
                    distributions; LLMs require embedding-space drift detection and token-level analysis.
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
                  system actually do?</strong> An AI Observability Platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Capture every prediction, its input features, and the model output with minimal latency impact on the serving path.</li>
                  <li><strong>Detect path:</strong> Continuously compare live prediction distributions against baseline distributions to identify drift, degradation, and anomalies.</li>
                  <li><strong>Explain path:</strong> Compute feature importance and attribution scores so engineers understand why a model is behaving differently.</li>
                  <li><strong>Act path:</strong> Trigger alerts, generate reports, and initiate automated actions like retraining when thresholds are breached.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: the <strong>ingest path must be asynchronous
                  and non-blocking</strong>. If logging a prediction adds 50ms to every model inference call,
                  and the model serves 100K QPS, you have just added 5 billion milliseconds of user-facing
                  latency per day. The observability layer must be invisible to the serving path.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with separating the hot serving path from the cold
                    observability path, they immediately know you understand the fundamental constraint of
                    ML monitoring: you cannot slow down inference to observe it.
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
                        <th>Why It Is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Drift Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must compute statistical tests (PSI, KL divergence, KS test) over streaming windows on billions of predictions. Embedding drift for NLP/vision models adds dimensionality challenges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Volume Prediction Logging</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>10B predictions/day with feature vectors. Must capture without blocking inference. Feature vectors can be 1KB-1MB each. Total daily ingest is 10-100TB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Slice-Level Performance Analysis</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>A model may be 95% accurate overall but 60% accurate for a specific demographic slice. Must compute metrics across arbitrary feature combinations without pre-aggregation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Importance at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>SHAP values are computationally expensive (exponential in features). Must approximate efficiently for real-time explanations without rerunning the full model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Engine</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood event-driven pattern. The challenge is tuning thresholds to avoid alert fatigue, not the engineering of the alert pipeline itself.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Real-time drift detection is the hardest problem. This is where 50% of our
                  design effort should go. An interviewer will probe your understanding of statistical tests
                  and how to compute them over streaming data at billion-event scale.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We do not pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~115K predictions/second average</strong> — Each prediction log includes input features
                    (0.5-5KB), model output, and metadata. A single database cannot handle this write throughput
                    with the query flexibility we need. This forces a streaming-first architecture.
                  </li>
                  <li>
                    <strong>10-100TB/day of prediction logs</strong> — Cannot fit in memory or on a single disk.
                    Must use columnar storage optimized for analytical queries. This rules out row-oriented
                    databases like PostgreSQL for the main prediction store.
                  </li>
                  <li>
                    <strong>Sub-minute drift detection latency</strong> — Users expect drift alerts within 60 seconds
                    of the drift occurring. Batch jobs running hourly are too slow. This forces stream processing
                    (Flink) over batch processing (Spark).
                  </li>
                  <li>
                    <strong>500+ models with different schemas</strong> — Each model has different input features,
                    output types, and baseline distributions. The system must be schema-flexible while still
                    supporting efficient columnar queries.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    {' '}<TechTooltip techId="flink">Apache Flink</TechTooltip> instead of simple cron jobs not because Flink is trendy,
                    but because a cron job running every hour cannot detect drift within 60 seconds.
                    The latency requirement forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We evaluate three approaches:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch-Only Pipeline</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Running Spark jobs hourly gives drift detection with 1-hour latency. A model could serve millions of bad predictions before an alert fires. Unacceptable for production-critical models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pure Streaming</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Streaming handles real-time drift detection well but is expensive for historical analysis and backfill queries. Querying 30 days of prediction history through a stream processor is impractical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture (Stream + Batch)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Stream layer handles real-time drift detection and alerting (Flink). Batch layer handles historical analysis, SHAP computation, and report generation (Spark). Serving layer merges both views (ClickHouse). Each layer does what it is best at.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The Lambda architecture is not chosen because it is fashionable.
                  It is chosen because we have two fundamentally different latency requirements: sub-minute
                  for drift alerts and hours-to-days for historical explainability reports. No single
                  processing paradigm serves both efficiently.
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
                      desc: 'Draw the boxes and arrows. Identify the ingest pipeline, stream processing layer, storage layer, and dashboard. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive Drift Detection',
                      desc: 'Zoom into how PSI, KL divergence, and KS tests are computed over streaming windows. This is where you prove depth in both ML knowledge and systems engineering.',
                    },
                    {
                      title: 'Storage Schema & Query Patterns',
                      desc: 'Define how prediction logs are stored in ClickHouse, how baselines are maintained, and how slice-level queries are served. The access pattern drives the schema.',
                    },
                    {
                      title: 'Alert and Action Engine',
                      desc: 'Define the rules engine, escalation policies, and automated retraining triggers. Include alert fatigue mitigation strategies.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the Kafka cluster handle the throughput? Does ClickHouse have enough storage for 90 days of prediction logs? Numbers catch wishful thinking.',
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
                    Many candidates jump to drawing a Grafana dashboard without first designing the data pipeline
                    that feeds it. A dashboard is only as good as the data behind it. Spend 80% of your time on
                    the ingest, processing, and storage layers. The visualization layer is the easy part.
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
                      <li>Log predictions with input features, model outputs, and metadata asynchronously</li>
                      <li>Detect data drift using statistical tests (PSI, KL divergence, KS test)</li>
                      <li>Monitor model performance metrics (accuracy, precision, recall, AUC) with ground truth joins</li>
                      <li>Compute and display feature importance (SHAP, LIME) for individual predictions and cohorts</li>
                      <li>Support slice-level analysis across arbitrary feature combinations</li>
                      <li>Configure alert rules with custom thresholds and escalation policies</li>
                      <li>Trigger automated retraining pipelines when performance degrades below thresholds</li>
                      <li>Track inference cost, GPU utilization, token usage, and latency per model</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Prediction logging must add less than 5ms to inference latency</li>
                      <li>Drift detection latency under 60 seconds from prediction to alert</li>
                      <li>Dashboard refresh rate of 30 seconds or less</li>
                      <li>Support 10B+ predictions per day across 500+ models</li>
                      <li>90-day retention for detailed prediction logs, 1 year for aggregated metrics</li>
                      <li>99.9% availability for the logging endpoint (cannot drop predictions)</li>
                      <li>Historical query latency under 5 seconds for 30-day range queries</li>
                      <li>Storage cost under $0.10 per million predictions logged</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Less than 5ms logging overhead"</strong> — This single constraint eliminates any
                    synchronous write to a database. Even a fast Redis write takes 1-2ms, and network variability
                    could spike to 10ms. The only solution is fire-and-forget async logging via a local buffer
                    that flushes to <TechTooltip techId="kafka">Kafka</TechTooltip> in the background. The model serving process never
                    waits for the log to be persisted.
                    <br /><br />
                    <strong>"Sub-60-second drift detection"</strong> — This means we need stream processing, not
                    batch. A batch job running every 5 minutes would already violate this SLA when you account
                    for job startup time, data read time, and alert dispatch latency.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on tabular and embedding-based models. LLM-specific observability
                    (token-level analysis, prompt injection detection, hallucination scoring) extends the same
                    architecture but adds specialized detectors. We will note where LLM extensions fit.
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
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Predictions/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Models Monitored</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115K</div>
                    <div className="estimation-card__label">Predictions/Sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;60s</div>
                    <div className="estimation-card__label">Drift Alert Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average Ingest QPS</td>
                        <td>10B / 86,400s</td>
                        <td><code>~115,740</code></td>
                        <td>Single-node databases cannot handle this. Must use distributed streaming ingest (Kafka).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ingest QPS</td>
                        <td>115K x 4 (peak factor)</td>
                        <td><code>~462,000</code></td>
                        <td>Kafka cluster needs 20+ partitions per model topic for parallelism. Auto-scaling consumers required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Prediction Log Size</td>
                        <td>10B x 2KB avg per log</td>
                        <td><code>~20 TB/day</code></td>
                        <td>ClickHouse with columnar compression achieves 5-10x ratio. ~2-4TB actual storage per day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>90-Day Retention Storage</td>
                        <td>20TB x 90 days (uncompressed)</td>
                        <td><code>~1.8 PB raw</code></td>
                        <td>With compression: ~200-360TB. Hot storage (SSD) for 7 days, warm (HDD) for 90 days, cold (S3) after.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Windows Per Minute</td>
                        <td>500 models x 50 features avg</td>
                        <td><code>25,000 distributions</code></td>
                        <td>Each drift check computes PSI over a histogram. 25K histogram comparisons per minute is tractable for a Flink cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Baseline Storage</td>
                        <td>500 models x 50 features x 100 bins x 8B</td>
                        <td><code>~20 MB</code></td>
                        <td>Trivially fits in Redis. Every drift detector can cache the full baseline in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monthly Storage Cost</td>
                        <td>~300TB x $0.023/GB (S3 standard)</td>
                        <td><code>~$7,000/month</code></td>
                        <td>Well within budget at $0.10 per million predictions. Storage tiering keeps costs manageable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy, Read-Light System</strong>
                    The write-to-read ratio is approximately <strong>100:1</strong>. Predictions stream in continuously
                    at 115K/s, but humans query dashboards at maybe 10 QPS total. This single number drives the
                    most important architectural decision: <strong>optimize for write throughput and background
                    processing</strong>, then pre-compute aggregations that the dashboard reads. If the ratio
                    were 1:1, we would design entirely differently.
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
                      title: 'Why Kafka for Ingest?',
                      desc: 'Constraint: 115K+ predictions/second, zero data loss, decoupled producers and consumers. The prediction logger in the model serving layer must fire-and-forget in under 5ms. Kafka accepts writes with single-digit millisecond latency and durably stores them until all consumers have processed. If the drift detector is slow, predictions queue in Kafka instead of being dropped. No other message broker matches this combination of throughput, durability, and consumer decoupling at this scale.',
                    },
                    {
                      title: 'Why Flink for Stream Processing?',
                      desc: 'Constraint: sub-60-second drift detection over sliding windows. Drift detection requires maintaining sliding windows (e.g., last 10 minutes of predictions) and computing statistical tests over them. Flink is purpose-built for stateful stream processing with event-time semantics, exactly-once processing guarantees, and efficient windowing. Spark Streaming operates in micro-batches (minimum ~1 second), adding unnecessary latency. Kafka Streams lacks the operator richness for complex statistical computations.',
                    },
                    {
                      title: 'Why ClickHouse for Prediction Storage?',
                      desc: 'Constraint: 20TB/day write throughput, analytical queries over 90-day windows, sub-5-second query latency. ClickHouse is a columnar OLAP database designed for exactly this: high-throughput inserts (millions of rows/second), 10x columnar compression, and vectorized query execution. PostgreSQL handles ~10K writes/second — two orders of magnitude too slow. Elasticsearch is good for text search but wastes resources on numerical prediction data. ClickHouse processes analytical queries (GROUP BY model, feature_slice) 100x faster than row-oriented databases.',
                    },
                    {
                      title: 'Why Redis for Baselines and Real-Time State?',
                      desc: 'Constraint: Every drift check needs to compare a live distribution against a baseline distribution. With 25,000 distribution comparisons per minute, the baseline lookup must be sub-millisecond. Redis stores all 500 model baselines (~20MB total) in memory with <1ms access. The alternative — reading baselines from disk for every comparison — would add 5-10ms per check, making sub-minute drift detection infeasible.',
                    },
                    {
                      title: 'Why S3 for Cold Storage?',
                      desc: 'Constraint: 1.8PB of raw prediction logs per 90-day cycle, cost under $0.10 per million predictions. Keeping all data in ClickHouse (SSD-backed) would cost 50x more than S3. After 7 days, prediction logs are compacted and moved to S3 in Parquet format. Historical queries spanning older data route through Spark, which reads directly from S3. The trade-off is query latency (seconds from S3 vs. milliseconds from ClickHouse), but historical analysis is not latency-sensitive.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for the Dashboard?',
                      desc: 'Constraint: 30-second dashboard refresh rate, multi-dimensional metric exploration, alerting integration. Prometheus is the industry standard for time-series metrics. Pre-computed drift scores, accuracy metrics, and latency percentiles are pushed to Prometheus every 30 seconds. Grafana provides the visualization layer with built-in alerting, annotation, and team-based dashboard management. Building a custom dashboard would take months and provide inferior functionality.',
                    },
                    {
                      title: 'Why a Separate Alert Engine (Not Just Grafana Alerts)?',
                      desc: 'Constraint: Alerts must trigger automated actions (retraining pipelines, model rollbacks), not just notify humans. Grafana alerts send notifications. Our Alert Engine consumes drift and performance events from Flink, applies complex rules (e.g., "if PSI > 0.2 for feature X AND accuracy drops > 5% in slice Y, trigger retraining"), and executes actions via API calls to the ML pipeline orchestrator. This requires programmatic rule evaluation, not a dashboard plugin.',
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
                    Notice that we did not start with "let us use Flink" or "let us use ClickHouse." We started
                    with constraints (latency, throughput, cost) and derived the technology choices. This is the
                    difference between a junior engineer who lists technologies and a senior engineer who
                    justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, here is how they connect. The system follows
                  a <strong>Lambda architecture</strong> with a streaming fast path for real-time drift detection and
                  a batch slow path for historical analysis and explainability. Data flows left-to-right from
                  model inference through to dashboards and automated actions.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 960 680" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 960, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <defs>
                      <marker id="arrow-blue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrow-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrow-amber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrow-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="arrow-purple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a855f7" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="480" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">AI Observability Platform — High-Level Architecture</text>

                    {/* ===== ML Models Layer ===== */}
                    <rect x="30" y="50" width="160" height="70" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="110" y="75" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="600">ML Models</text>
                    <text x="110" y="92" textAnchor="middle" fill="#818cf8" fontSize="9">(Serving Layer)</text>
                    <text x="110" y="108" textAnchor="middle" fill="#818cf8" fontSize="9">Tabular | NLP | Vision | LLM</text>

                    {/* Arrow: Models -> Prediction Logger */}
                    <line x1="190" y1="85" x2="235" y2="85" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

                    {/* Prediction Logger */}
                    <rect x="240" y="55" width="150" height="60" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="315" y="78" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Prediction Logger</text>
                    <text x="315" y="95" textAnchor="middle" fill="#34d399" fontSize="9">(Async SDK, &lt;5ms overhead)</text>

                    {/* Arrow: Logger -> Kafka */}
                    <line x1="390" y1="85" x2="435" y2="85" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

                    {/* Kafka */}
                    <rect x="440" y="50" width="160" height="70" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="520" y="75" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="600">Kafka</text>
                    <text x="520" y="92" textAnchor="middle" fill="#fbbf24" fontSize="9">Prediction Events Topic</text>
                    <text x="520" y="108" textAnchor="middle" fill="#fbbf24" fontSize="9">20+ partitions, 7-day retention</text>

                    {/* Feature Store - connected to Logger */}
                    <rect x="240" y="145" width="150" height="50" rx="8" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="315" y="168" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Feature Store</text>
                    <text x="315" y="183" textAnchor="middle" fill="#c084fc" fontSize="9">(Feature Snapshots)</text>

                    {/* Arrow: Feature Store -> Logger */}
                    <line x1="315" y1="145" x2="315" y2="115" stroke="#a855f7" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrow-purple)" />

                    {/* ===== Stream Processing Layer ===== */}
                    {/* Arrow: Kafka -> Drift Detector */}
                    <line x1="520" y1="120" x2="520" y2="175" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

                    {/* Flink: Drift Detector */}
                    <rect x="440" y="180" width="160" height="65" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="520" y="203" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Drift Detector</text>
                    <text x="520" y="218" textAnchor="middle" fill="#f87171" fontSize="9">(Flink - PSI, KL, KS Test)</text>
                    <text x="520" y="233" textAnchor="middle" fill="#f87171" fontSize="9">Sliding windows, 1-min granularity</text>

                    {/* Arrow: Kafka -> Performance Monitor (forking right) */}
                    <line x1="600" y1="85" x2="670" y2="85" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="670" y1="85" x2="670" y2="180" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

                    {/* Performance Monitor */}
                    <rect x="630" y="180" width="160" height="65" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="710" y="203" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Performance Monitor</text>
                    <text x="710" y="218" textAnchor="middle" fill="#f87171" fontSize="9">(Flink - Accuracy, AUC)</text>
                    <text x="710" y="233" textAnchor="middle" fill="#f87171" fontSize="9">Ground truth join, slice analysis</text>

                    {/* Baseline Comparator (Redis) */}
                    <rect x="440" y="275" width="160" height="45" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="520" y="296" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Baseline Store (Redis)</text>
                    <text x="520" y="311" textAnchor="middle" fill="#34d399" fontSize="9">Reference distributions per model</text>

                    {/* Arrow: Drift Detector <-> Redis */}
                    <line x1="520" y1="245" x2="520" y2="275" stroke="#10b981" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrow-green)" />

                    {/* ===== Alert Engine ===== */}
                    {/* Arrow: Drift Detector -> Alert Engine */}
                    <line x1="520" y1="245" x2="520" y2="360" stroke="#ef4444" strokeWidth="1" />
                    <line x1="520" y1="360" x2="775" y2="360" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrow-red)" />

                    {/* Arrow: Performance Monitor -> Alert Engine */}
                    <line x1="710" y1="245" x2="710" y2="360" stroke="#ef4444" strokeWidth="1" />
                    <line x1="710" y1="360" x2="775" y2="360" stroke="#ef4444" strokeWidth="1" />

                    {/* Alert Engine */}
                    <rect x="780" y="335" width="155" height="55" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="857" y="357" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Alert Engine</text>
                    <text x="857" y="373" textAnchor="middle" fill="#fbbf24" fontSize="9">(Rules, Escalation, Actions)</text>
                    <text x="857" y="385" textAnchor="middle" fill="#fbbf24" fontSize="8">Retrain triggers, rollbacks</text>

                    {/* ===== Storage Layer ===== */}
                    {/* Arrow: Kafka -> ClickHouse (batch insert) */}
                    <line x1="520" y1="120" x2="350" y2="120" stroke="#f59e0b" strokeWidth="1" />
                    <line x1="350" y1="120" x2="350" y2="380" stroke="#f59e0b" strokeWidth="1" />
                    <line x1="350" y1="380" x2="350" y2="430" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrow-amber)" />

                    {/* ClickHouse */}
                    <rect x="260" y="435" width="180" height="60" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="350" y="458" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="600">ClickHouse</text>
                    <text x="350" y="473" textAnchor="middle" fill="#818cf8" fontSize="9">(Prediction Logs - 7d hot)</text>
                    <text x="350" y="488" textAnchor="middle" fill="#818cf8" fontSize="9">Columnar, 10x compression</text>

                    {/* S3 Cold Storage */}
                    <rect x="260" y="525" width="180" height="50" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="350" y="548" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">S3 (Cold Storage)</text>
                    <text x="350" y="563" textAnchor="middle" fill="#818cf8" fontSize="9">Parquet, 90-day retention</text>

                    {/* Arrow: ClickHouse -> S3 */}
                    <line x1="350" y1="495" x2="350" y2="525" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrow-blue)" />

                    {/* ===== Dashboard Layer ===== */}
                    {/* Prometheus */}
                    <rect x="630" y="435" width="150" height="50" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="705" y="458" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Prometheus</text>
                    <text x="705" y="473" textAnchor="middle" fill="#34d399" fontSize="9">(Pre-aggregated metrics)</text>

                    {/* Arrow: Flink -> Prometheus */}
                    <line x1="600" y1="220" x2="620" y2="220" stroke="#10b981" strokeWidth="1" />
                    <line x1="620" y1="220" x2="620" y2="460" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrow-green)" />

                    {/* Grafana Dashboard */}
                    <rect x="800" y="435" width="140" height="50" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="870" y="458" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Grafana</text>
                    <text x="870" y="473" textAnchor="middle" fill="#fbbf24" fontSize="9">(Dashboard, 30s refresh)</text>

                    {/* Arrow: Prometheus -> Grafana */}
                    <line x1="780" y1="460" x2="800" y2="460" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrow-amber)" />

                    {/* Report Generator */}
                    <rect x="470" y="435" width="140" height="50" rx="8" fill="rgba(168, 85, 247, 0.12)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="540" y="455" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Report Generator</text>
                    <text x="540" y="470" textAnchor="middle" fill="#c084fc" fontSize="9">(Spark - SHAP, Historical)</text>

                    {/* Arrow: ClickHouse -> Report Generator */}
                    <line x1="440" y1="460" x2="470" y2="460" stroke="#a855f7" strokeWidth="1" markerEnd="url(#arrow-purple)" />

                    {/* Arrow: S3 -> Report Generator */}
                    <line x1="440" y1="550" x2="540" y2="550" stroke="#a855f7" strokeWidth="1" />
                    <line x1="540" y1="550" x2="540" y2="485" stroke="#a855f7" strokeWidth="1" markerEnd="url(#arrow-purple)" />

                    {/* ===== Legend ===== */}
                    <rect x="30" y="600" width="900" height="60" rx="6" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1" />
                    <text x="50" y="622" fill="#94a3b8" fontSize="10" fontWeight="600">LEGEND:</text>
                    <line x1="110" y1="619" x2="140" y2="619" stroke="#60a5fa" strokeWidth="2" />
                    <text x="145" y="622" fill="#94a3b8" fontSize="10">Data Flow</text>
                    <line x1="220" y1="619" x2="250" y2="619" stroke="#ef4444" strokeWidth="2" />
                    <text x="255" y="622" fill="#94a3b8" fontSize="10">Alert Path</text>
                    <line x1="330" y1="619" x2="360" y2="619" stroke="#10b981" strokeWidth="2" />
                    <text x="365" y="622" fill="#94a3b8" fontSize="10">Metrics Path</text>
                    <line x1="460" y1="619" x2="490" y2="619" stroke="#a855f7" strokeWidth="2" strokeDasharray="4" />
                    <text x="495" y="622" fill="#94a3b8" fontSize="10">Batch / Lookup</text>
                    <text x="50" y="648" fill="#64748b" fontSize="9">Stream (fast path): Models → Logger → Kafka → Flink (Drift + Performance) → Alert Engine → Dashboard</text>
                    <text x="50" y="660" fill="#64748b" fontSize="9">Batch (slow path): Kafka → ClickHouse → S3 → Spark (SHAP, Reports) → Dashboard</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Ingest Layer (Prediction Logger + Kafka)',
                      desc: 'The Prediction Logger is a lightweight SDK embedded in the model serving process. It serializes prediction data (input features, output, model ID, timestamp) into a local buffer and flushes to Kafka asynchronously every 100ms or when the buffer hits 1MB. The model never waits for Kafka acknowledgment. Kafka provides durability, ordering, and fan-out to multiple consumers (drift detector, performance monitor, ClickHouse sink).',
                    },
                    {
                      title: 'Stream Processing Layer (Flink)',
                      desc: 'Two Flink jobs run in parallel. The Drift Detector maintains sliding windows of feature distributions per model and computes PSI/KL divergence against baseline distributions stored in Redis. The Performance Monitor joins predictions with delayed ground truth labels (arriving minutes to days later) and computes accuracy metrics per model and per slice. Both emit events to the Alert Engine when thresholds are breached.',
                    },
                    {
                      title: 'Storage Layer (ClickHouse + S3)',
                      desc: 'A Kafka Connect sink writes prediction logs to ClickHouse in batch inserts (every 10 seconds, 100K rows per batch). ClickHouse stores 7 days of hot data on SSDs for fast analytical queries. A nightly job compacts older data into Parquet files on S3. This three-tier approach (Kafka for streaming, ClickHouse for hot queries, S3 for cold archive) balances cost and performance.',
                    },
                    {
                      title: 'Alert and Action Layer',
                      desc: 'The Alert Engine evaluates compound rules against drift scores and performance metrics. Simple threshold alerts (PSI > 0.2) fire immediately. Complex rules (sustained drift for 30 minutes AND accuracy drop > 5%) use state machines. Actions include Slack/PagerDuty notifications, automated model rollback via API, and triggering retraining pipelines in the ML orchestrator (e.g., Kubeflow, Airflow).',
                    },
                    {
                      title: 'Dashboard and Reporting Layer (Prometheus + Grafana + Spark)',
                      desc: 'Pre-aggregated metrics (drift scores, accuracy per model, latency percentiles) are pushed to Prometheus every 30 seconds. Grafana visualizes these with 30-second refresh. For deep-dive analysis (SHAP values, historical trends, cohort comparisons), a Spark job reads from ClickHouse/S3 and generates reports on demand. The dashboard is the easy part — the data pipeline is what makes it useful.',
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

          {/* ============ PREDICTION LOGGING & FEATURE CAPTURE ============ */}
          <section id="prediction-logging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Prediction Logging & Feature Capture
                </h2>
                <p>
                  The prediction logger is the foundation of the entire observability platform. If logging
                  is unreliable, incomplete, or adds too much latency, every downstream component fails.
                  Here we design a logging system that captures everything while remaining invisible to
                  the model serving path.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Async Logging Architecture
                </h3>
                <p>
                  The logger runs as an in-process SDK (not a sidecar) to avoid serialization overhead.
                  It uses a <strong>ring buffer</strong> pattern: predictions are written to a lock-free
                  circular buffer in the model process, and a background thread drains the buffer to{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> every 100ms. If the buffer is full (backpressure from
                  Kafka), the oldest unlogged predictions are dropped — we accept 0.01% data loss over
                  adding latency to inference.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (SDK Usage)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from ai_observability import PredictionLogger

logger = PredictionLogger(
    model_id="fraud-detector-v2.3",
    kafka_brokers="kafka:9092",
    buffer_size=10000,          # Ring buffer capacity
    flush_interval_ms=100,      # Max time before flush
    flush_batch_size=500,       # Max predictions per batch
    sampling_rate=1.0,          # Log 100% (reduce for cost)
    feature_capture="full",     # "full" | "hash" | "none"
)

# In the inference hot path - adds <2ms
def predict(request):
    features = feature_store.get(request.user_id)
    prediction = model.predict(features)

    # Non-blocking: writes to ring buffer, returns immediately
    logger.log(
        features=features,
        prediction=prediction,
        metadata={"request_id": request.id, "latency_ms": elapsed}
    )

    return prediction`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sampling Strategies
                </h3>
                <p>
                  At 10B predictions per day, logging everything costs approximately $7,000/month in storage.
                  For some models, sampling can reduce costs dramatically while maintaining statistical validity
                  for drift detection:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Sample Rate</th>
                        <th>Use Case</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Uniform Random</td>
                        <td><code>10%</code></td>
                        <td>High-volume, low-risk models (recommendations)</td>
                        <td>Reduces cost 10x. PSI computation still valid with 1M+ samples/day. Cannot catch rare-event drift.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stratified</td>
                        <td><code>100% rare, 5% common</code></td>
                        <td>Imbalanced models (fraud detection)</td>
                        <td>Oversamples minority class to ensure sufficient data for slice analysis. Requires class awareness in SDK.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adaptive</td>
                        <td><code>Dynamic: 10-100%</code></td>
                        <td>All models during drift events</td>
                        <td>Increases sampling rate when drift is detected, captures full detail during anomalies. Flink sends rate-change signals back to the SDK via a control topic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Capture</td>
                        <td><code>100%</code></td>
                        <td>Critical models (credit scoring, medical)</td>
                        <td>Maximum cost but required for regulatory compliance (every prediction must be auditable).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Prediction Log Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Kafka Message)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "prediction_id": "pred_8f3a2b1c",
  "model_id": "fraud-detector-v2.3",
  "model_version": "2.3.1",
  "timestamp": "2026-02-16T14:30:22.847Z",
  "features": {
    "transaction_amount": 1250.00,
    "merchant_category": "electronics",
    "user_account_age_days": 45,
    "transaction_hour": 14,
    "country_code": "US",
    "embedding_vector": [0.12, -0.34, 0.56, ...]
  },
  "prediction": {
    "fraud_probability": 0.87,
    "predicted_class": "fraud",
    "confidence": 0.87
  },
  "metadata": {
    "request_id": "req_abc123",
    "inference_latency_ms": 12.4,
    "serving_node": "gpu-pool-3-node-7",
    "feature_store_latency_ms": 2.1,
    "model_framework": "pytorch",
    "gpu_utilization_pct": 78
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Feature Hashing for Cost Reduction</strong>
                    <br />
                    Storing full feature vectors for 10B predictions costs significant storage. An alternative
                    is <strong>feature hashing</strong>: instead of storing the raw feature values, store a hash
                    of the feature distribution bucket. This reduces per-prediction storage from ~2KB to ~200 bytes
                    while still enabling drift detection (compare hash distributions). The trade-off: you lose
                    the ability to inspect individual prediction features for debugging.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DRIFT DETECTION ============ */}
          <section id="drift-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Data Drift Detection
                </h2>
                <p>
                  Data drift is the silent killer of ML models in production. A model trained on last month's
                  data silently degrades when today's input distribution shifts. The drift detection engine
                  is the core intelligence of the observability platform — it continuously compares live
                  prediction data against baseline distributions and fires alerts when statistical thresholds
                  are breached.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Statistical Tests for Drift
                </h3>
                <p>
                  We implement three complementary statistical tests, each with different strengths. Using
                  multiple tests reduces false negatives — if one test misses a drift pattern, another catches it:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Test</th>
                        <th>What It Measures</th>
                        <th>Formula / Approach</th>
                        <th>Threshold</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PSI (Population Stability Index)</td>
                        <td>Overall distribution shift between baseline and live data</td>
                        <td><code>Sum((Actual% - Expected%) x ln(Actual% / Expected%))</code></td>
                        <td><code>&lt;0.1 OK, 0.1-0.2 warning, &gt;0.2 critical</code></td>
                        <td>Numeric features, categorical features with binning</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KL Divergence</td>
                        <td>Information-theoretic distance between two probability distributions</td>
                        <td><code>Sum(P(x) x ln(P(x) / Q(x)))</code></td>
                        <td><code>&lt;0.05 OK, 0.05-0.1 warning, &gt;0.1 critical</code></td>
                        <td>Continuous features, output probability distributions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KS Test (Kolmogorov-Smirnov)</td>
                        <td>Maximum difference between cumulative distribution functions</td>
                        <td><code>max(|F_baseline(x) - F_live(x)|)</code></td>
                        <td><code>p-value &lt;0.05 with Bonferroni correction</code></td>
                        <td>Non-parametric, works for any distribution shape</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Drift Computation in Flink
                </h3>
                <p>
                  The drift detector runs as a <TechTooltip techId="flink">Flink</TechTooltip> stateful streaming job. For
                  each model and each feature, it maintains a <strong>sliding histogram</strong> using a tumbling
                  window of 1 minute and a sliding window of 10 minutes. The histogram bins are pre-defined
                  from the baseline distribution (same bin edges), ensuring comparability:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode (Flink Drift Detector)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Flink Stateful Processing Function
class DriftDetector extends KeyedProcessFunction:
    // State: histogram per (model_id, feature_name)
    state: ValueState[Histogram]  // current window histogram
    baseline: MapState[String, Histogram]  // from Redis at startup

    def processElement(prediction, context):
        model_id = prediction.model_id

        for feature_name, feature_value in prediction.features:
            // Update live histogram
            histogram = state.get(model_id, feature_name)
            histogram.add(feature_value)
            state.update(histogram)

            // Every 1 minute: compute drift score
            if window_timer_fired:
                baseline_hist = baseline.get(model_id, feature_name)
                live_hist = histogram.normalize()

                psi = compute_psi(baseline_hist, live_hist)
                kl_div = compute_kl(baseline_hist, live_hist)
                ks_stat = compute_ks(baseline_hist, live_hist)

                // Emit drift event
                emit(DriftEvent(
                    model_id, feature_name,
                    psi, kl_div, ks_stat,
                    window_start, window_end,
                    sample_count=histogram.total_count
                ))

                // Reset window
                histogram.reset()`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Drift Detection
                </h3>
                <p>
                  For NLP and vision models, input features are high-dimensional embeddings (768-4096 dimensions).
                  Traditional histogram-based drift tests do not work in high-dimensional spaces. Instead, we use:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📐',
                      title: 'Centroid Distance',
                      desc: 'Compute the centroid of baseline embeddings and the centroid of live embeddings. If the cosine distance between centroids exceeds a threshold (0.15), drift is detected. Computationally cheap — O(d) per comparison where d is the embedding dimension.',
                    },
                    {
                      icon: '📉',
                      title: 'PCA + KS Test',
                      desc: 'Project high-dimensional embeddings to 10-20 principal components (pre-computed from baseline). Apply KS test on each principal component independently. If any top-5 component shows significant drift, flag it. Balances sensitivity with computational cost.',
                    },
                    {
                      icon: '🎯',
                      title: 'Maximum Mean Discrepancy (MMD)',
                      desc: 'A kernel-based two-sample test that works in any dimensionality. Computes the distance between mean embeddings in a reproducing kernel Hilbert space. More statistically rigorous than centroid distance but 10x more expensive.',
                    },
                    {
                      icon: '📊',
                      title: 'Cluster Distribution Shift',
                      desc: 'K-means cluster the baseline embeddings into 50-100 clusters. For live data, compute the proportion of predictions in each cluster. Apply PSI on the cluster distribution. Converts high-dimensional drift to a tractable categorical problem.',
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
                  Drift Detection Thresholds and Granularity
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring Window Size</td>
                        <td><code>10 minutes (sliding), 1 minute (tumbling)</code></td>
                        <td>10-minute window provides statistical significance (~70K samples at 115K/s). 1-minute granularity catches sudden shifts. Shorter windows have high variance; longer windows miss transient drift.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Minimum Sample Size</td>
                        <td><code>1,000 predictions per window</code></td>
                        <td>Below 1,000 samples, PSI and KL divergence estimates have high variance. Statistical tests on small samples produce excessive false positives. Low-volume models use 1-hour windows instead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Histogram Bins</td>
                        <td><code>100 equal-width bins per feature</code></td>
                        <td>100 bins balance granularity (detecting subtle shifts) with stability (too many bins means empty bins that distort PSI). Bin edges are fixed from the baseline to ensure comparability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Suppression Window</td>
                        <td><code>15 minutes</code></td>
                        <td>After firing a drift alert, suppress duplicate alerts for 15 minutes to prevent alert fatigue. If drift persists after 15 minutes, re-alert with "sustained drift" severity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Baseline Update Frequency</td>
                        <td><code>Weekly (automated), immediate (manual)</code></td>
                        <td>Baselines auto-update weekly using the last 7 days of production data. Manual override allows immediate baseline reset after intentional feature pipeline changes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Avoiding False Positives: The Multiple Testing Problem</strong>
                    <br />
                    With 500 models x 50 features = 25,000 drift tests per minute, even a 1% false positive rate
                    produces 250 false alerts per minute. We apply <strong>Bonferroni correction</strong>: divide
                    the significance threshold by the number of tests per model. For a model with 50 features,
                    the per-feature threshold becomes 0.05/50 = 0.001 instead of 0.05. This dramatically reduces
                    false positives at the cost of slightly reduced sensitivity — an acceptable trade-off when
                    alert fatigue is the greater risk.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL PERFORMANCE MONITORING ============ */}
          <section id="performance-monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Model Performance Monitoring
                </h2>
                <p>
                  Drift detection tells you the input data has changed. Performance monitoring tells you
                  whether the model's accuracy has actually degraded. These are complementary: drift can
                  occur without accuracy loss (if the model generalizes well), and accuracy can drop without
                  measurable drift (if the target concept itself has shifted).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Ground Truth Join Challenge
                </h3>
                <p>
                  The fundamental challenge of performance monitoring is that ground truth labels arrive
                  <strong> delayed</strong>. A fraud model predicts at transaction time, but the fraud label
                  arrives days or weeks later when the cardholder disputes the charge. The system must
                  join predictions with their ground truth labels across variable time delays:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Type</th>
                        <th>Ground Truth Delay</th>
                        <th>Join Strategy</th>
                        <th>Monitoring Granularity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Click-Through Rate</td>
                        <td>Seconds to minutes</td>
                        <td>Stream join in Flink with 30-minute watermark</td>
                        <td>Real-time accuracy (5-minute windows)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Detection</td>
                        <td>1-30 days</td>
                        <td>Batch join in Spark, daily job reads labels from dispute system</td>
                        <td>Daily accuracy reports, weekly trend analysis</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Recommendation</td>
                        <td>Minutes (engagement) to hours (satisfaction)</td>
                        <td>Hybrid: stream join for engagement, batch for retention metrics</td>
                        <td>Hourly engagement, daily satisfaction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Credit Scoring</td>
                        <td>30-90 days (default events)</td>
                        <td>Monthly batch join with loan performance data</td>
                        <td>Monthly Gini coefficient, quarterly back-testing</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Slice-Level Analysis
                </h3>
                <p>
                  A model can be 95% accurate overall but 60% accurate for users in a specific geography
                  or demographic. <strong>Slice analysis</strong> computes performance metrics across arbitrary
                  feature combinations to surface hidden degradation:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL (ClickHouse Slice Query)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Find underperforming slices for fraud model
SELECT
    features.country_code AS slice_key,
    features.merchant_category AS sub_slice,
    count(*) AS prediction_count,
    avg(CASE WHEN prediction.predicted_class = ground_truth.label
        THEN 1 ELSE 0 END) AS accuracy,
    avg(prediction.fraud_probability) AS avg_score,
    -- Compare to overall model accuracy
    avg(CASE WHEN prediction.predicted_class = ground_truth.label
        THEN 1 ELSE 0 END) - (
        SELECT avg(CASE WHEN predicted_class = label THEN 1 ELSE 0 END)
        FROM predictions_with_labels
        WHERE model_id = 'fraud-detector-v2.3'
    ) AS accuracy_delta
FROM predictions_with_labels
WHERE model_id = 'fraud-detector-v2.3'
  AND timestamp >= now() - INTERVAL 7 DAY
GROUP BY slice_key, sub_slice
HAVING prediction_count > 100
ORDER BY accuracy ASC
LIMIT 20;`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Accuracy Degradation Detection
                </h3>
                <p>
                  Rather than just monitoring absolute accuracy, we track <strong>relative degradation</strong> using
                  a rolling comparison against the baseline period. This catches gradual decay that
                  would be invisible in absolute metrics:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📉',
                      title: 'Absolute Threshold',
                      desc: 'Alert when accuracy drops below a fixed threshold (e.g., AUC < 0.85). Simple but brittle — does not account for natural variance. A model with baseline AUC of 0.95 should alert at different levels than one with 0.88 baseline.',
                    },
                    {
                      icon: '📊',
                      title: 'Relative Delta',
                      desc: 'Alert when accuracy drops more than X% relative to the 7-day rolling average. Example: if 7-day average AUC is 0.93 and today is 0.87, the delta is -6.5%. Alert at -5% delta. Adapts to each model\'s natural variance.',
                    },
                    {
                      icon: '🔔',
                      title: 'Statistical Process Control',
                      desc: 'Treat accuracy as a time series. Compute rolling mean and standard deviation. Alert when accuracy falls below mean - 3 sigma (control chart). Accounts for natural daily/weekly seasonality in model performance.',
                    },
                    {
                      icon: '🧪',
                      title: 'Proxy Metrics',
                      desc: 'When ground truth is delayed, use proxy metrics: prediction confidence distribution, output entropy, or agreement rate with a shadow model. If a model suddenly becomes less confident on average, performance is likely degrading.',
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
                    <strong>Interview Gold</strong>
                    Proactively discussing the ground truth delay problem demonstrates you have built real ML
                    systems. Say: "The biggest challenge in performance monitoring is that ground truth arrives
                    hours to weeks after prediction time. Here is how I handle the join..." This signals
                    senior-level thinking immediately.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EXPLAINABILITY ============ */}
          <section id="explainability">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Explainability & Feature Importance
                </h2>
                <p>
                  When a model's performance degrades or drift is detected, the next question is always
                  "why?" The explainability layer computes feature importance scores that answer this
                  question at both the individual prediction level and the cohort level.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Explanation Methods
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Approach</th>
                        <th>Computational Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SHAP (SHapley Additive exPlanations)</td>
                        <td>Game-theoretic attribution: computes the marginal contribution of each feature to the prediction by averaging over all possible feature coalitions</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>O(2^n) exact, O(n x k) TreeSHAP</td>
                        <td>Gold standard for tabular models. Use TreeSHAP for tree-based models (fast), KernelSHAP for others (batch only).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LIME (Local Interpretable Model-agnostic Explanations)</td>
                        <td>Fits a simple linear model around the prediction point by perturbing the input and observing output changes</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>O(n x p) where p = perturbations</td>
                        <td>Model-agnostic. Good for one-off debugging. Less stable than SHAP (results vary with random seed).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Attention Visualization</td>
                        <td>Extract attention weights from transformer layers to show which input tokens/regions the model focused on</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>O(1) — extracted during inference</td>
                        <td>NLP and vision transformers. Cheap to compute (already computed during forward pass). Interpretation requires caution — attention does not always equal importance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Integrated Gradients</td>
                        <td>Computes the integral of gradients along the path from a baseline input to the actual input</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>O(n x steps) — typically 50-300 forward passes</td>
                        <td>Deep learning models (neural nets). Satisfies axioms of sensitivity and completeness. More principled than simple gradient methods.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Architecture for Scalable Explanations
                </h3>
                <p>
                  SHAP and LIME are computationally expensive — computing SHAP for a single prediction with 50
                  features requires ~50 model evaluations. At 10B predictions/day, computing SHAP for every
                  prediction is impossible. Instead, we use a tiered approach:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Real-Time: Lightweight Feature Attribution',
                      desc: 'During inference, compute fast proxy explanations: permutation importance on the last 1000 predictions (batch amortized), or attention weights for transformers. These are approximate but available instantly in the dashboard. Stored in Redis with 24-hour TTL.',
                    },
                    {
                      title: 'On-Demand: Single Prediction SHAP',
                      desc: 'When a user clicks "Explain this prediction" in the dashboard, a synchronous API call computes SHAP values for that single prediction using TreeSHAP (fast for tree models) or KernelSHAP with 100 samples. Response time: 100ms-5s depending on model complexity. Results are cached in Redis.',
                    },
                    {
                      title: 'Batch: Cohort-Level SHAP',
                      desc: 'A nightly Spark job computes SHAP values for a random sample of 10,000 predictions per model. This enables cohort-level feature importance reports: "In the last 24 hours, feature X contributed 35% more to fraud predictions than in the baseline period." Stored in ClickHouse for historical trending.',
                    },
                    {
                      title: 'Drift Explanation',
                      desc: 'When drift is detected on a specific feature, the Flink job also computes the contribution of that feature to overall prediction drift by comparing SHAP value distributions (baseline vs. live). This answers "not just that drift occurred, but how much it matters to predictions."',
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
                    <strong>LLM Explainability Extension</strong>
                    <br />
                    For LLM observability, the explainability layer extends to include: token-level attention
                    heatmaps, prompt template attribution (which part of the prompt most influenced the output),
                    retrieval attribution for RAG systems (which retrieved document most contributed), and
                    hallucination scoring by comparing output claims against retrieved context. These use
                    different algorithms but flow through the same pipeline architecture.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ALERT RULES & AUTOMATED ACTIONS ============ */}
          <section id="alert-rules">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚨</span>
                  Alert Rules & Automated Actions
                </h2>
                <p>
                  Observability without actionability is just expensive logging. The alert engine transforms
                  drift scores and performance metrics into actions — from notifying the right team to
                  automatically rolling back a degraded model or triggering a retraining pipeline.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Rule Types
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Rule Type</th>
                        <th>Example</th>
                        <th>Alert Latency</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Simple Threshold</td>
                        <td><code>PSI &gt; 0.2 for any feature</code></td>
                        <td style={{ color: '#10b981' }}>&lt;60 seconds</td>
                        <td>Slack notification to model owner</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sustained Drift</td>
                        <td><code>PSI &gt; 0.15 for 30+ minutes</code></td>
                        <td style={{ color: '#f59e0b' }}>~30 minutes</td>
                        <td>PagerDuty alert + increase prediction sampling to 100%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compound Rule</td>
                        <td><code>PSI &gt; 0.2 AND accuracy drop &gt; 5%</code></td>
                        <td style={{ color: '#f59e0b' }}>Minutes to hours (depends on ground truth)</td>
                        <td>Trigger automated retraining pipeline</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anomaly Detection</td>
                        <td><code>Prediction volume drops &gt;50% vs. 7-day average</code></td>
                        <td style={{ color: '#10b981' }}>&lt;5 minutes</td>
                        <td>Likely upstream pipeline failure — alert data engineering team</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SLA Breach</td>
                        <td><code>p99 latency &gt; 200ms for 5+ minutes</code></td>
                        <td style={{ color: '#10b981' }}>&lt;5 minutes</td>
                        <td>Scale serving infrastructure, roll back to lighter model version</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Overrun</td>
                        <td><code>Daily GPU cost exceeds budget by 20%</code></td>
                        <td style={{ color: '#f59e0b' }}>~1 hour (aggregated)</td>
                        <td>Notify engineering manager, suggest model optimization or batching</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Retraining Trigger Pipeline
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Alert Rule Configuration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# alert_rules/fraud-detector-v2.yaml
rules:
  - name: "drift-critical"
    condition:
      type: "compound"
      all_of:
        - metric: "psi"
          feature: "*"  # any feature
          operator: ">"
          threshold: 0.25
          window: "10m"
        - metric: "prediction_volume"
          operator: ">"
          threshold: 1000  # minimum sample size
    severity: "critical"
    actions:
      - type: "notification"
        channels: ["slack:#ml-alerts", "pagerduty:ml-oncall"]
      - type: "sampling_rate_override"
        value: 1.0  # increase to 100%
      - type: "trigger_pipeline"
        pipeline: "retrain-fraud-detector"
        params:
          training_window: "30d"
          validation_split: "last_7d"
          auto_deploy: false  # human approval required
    suppression: "30m"

  - name: "accuracy-degradation"
    condition:
      type: "simple"
      metric: "accuracy_delta_7d"
      operator: "<"
      threshold: -0.05  # 5% drop from 7-day average
    severity: "warning"
    actions:
      - type: "notification"
        channels: ["slack:#ml-monitoring"]
      - type: "create_report"
        template: "accuracy_degradation_analysis"
    suppression: "4h"`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Fatigue Mitigation
                </h3>
                <p>
                  With 500 models generating drift scores every minute, naive alerting produces hundreds of
                  alerts per day. Alert fatigue — where engineers start ignoring alerts — is the number one
                  failure mode of monitoring systems. We use four strategies to combat it:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔕',
                      title: 'Suppression Windows',
                      desc: 'After an alert fires, suppress identical alerts for a configurable period (15 min to 4 hours). Only re-alert if severity escalates. This prevents 100 alerts from the same drift event.',
                    },
                    {
                      icon: '📊',
                      title: 'Adaptive Thresholds',
                      desc: 'Instead of fixed thresholds, compute thresholds from the model\'s historical variance. A model with naturally noisy PSI gets a higher threshold than a stable one. Reduces false positives by 60-80%.',
                    },
                    {
                      icon: '🧮',
                      title: 'Alert Correlation',
                      desc: 'If 50 features drift simultaneously, it is likely one upstream data pipeline change. Group correlated alerts into a single incident: "Data pipeline X caused drift in 50 features of model Y."',
                    },
                    {
                      icon: '🎯',
                      title: 'Severity-Based Routing',
                      desc: 'Info alerts go to Slack only. Warning alerts page during business hours. Critical alerts page 24/7. Cost alerts go to managers, not engineers. Right alert to the right person at the right time.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Closed-Loop Observability</strong>
                    The key insight is that the alert engine does not just notify — it <strong>acts</strong>.
                    When drift is confirmed and correlated with accuracy degradation, the system autonomously
                    triggers a retraining pipeline, monitors the new model's validation metrics, and (with
                    human approval) deploys the retrained model. The full loop from detection to remediation
                    can happen in hours instead of days.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST & LATENCY TRACKING ============ */}
          <section id="cost-latency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Cost & Latency Tracking
                </h2>
                <p>
                  ML systems are expensive to run. A single GPU instance costs $2-30/hour, and LLM API
                  calls can cost $0.01-0.06 per request. Without cost observability, teams discover budget
                  overruns at the end of the month. The cost and latency tracking layer provides real-time
                  visibility into the operational efficiency of every model.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Metrics Tracked
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Collection Method</th>
                        <th>Dashboard Granularity</th>
                        <th>Alert Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Utilization</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> DCGM exporter on each GPU node</td>
                        <td>Per-node, per-model, 30s intervals</td>
                        <td>&lt;30% utilization for 1 hour (wasting resources) or &gt;95% for 15 min (capacity risk)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inference Latency</td>
                        <td>Extracted from prediction log metadata</td>
                        <td>p50, p95, p99 per model, 1-min windows</td>
                        <td>p99 &gt; 200ms for 5 consecutive minutes (SLA breach imminent)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Cost (LLMs)</td>
                        <td>Computed from input/output token counts x price per token</td>
                        <td>Per-model, per-endpoint, hourly rollup</td>
                        <td>Daily spend exceeds 120% of budget projection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Usage</td>
                        <td>nvidia-smi metrics via Prometheus</td>
                        <td>Per-GPU, 15s intervals</td>
                        <td>&gt;90% VRAM (OOM crash risk)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Queue Depth</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> consumer lag metric</td>
                        <td>Per-topic, per-consumer-group, 10s</td>
                        <td>Lag &gt; 100K messages (processing falling behind)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Latency</td>
                        <td>Embedded in prediction logger SDK</td>
                        <td>Per-feature-group, p99, 1-min windows</td>
                        <td>p99 &gt; 10ms (feature store is bottlenecking inference)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Prediction</td>
                        <td>Computed: (GPU hours x price) / prediction count</td>
                        <td>Per-model, daily rollup</td>
                        <td>Cost/prediction increases &gt;50% vs. 30-day average</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  SLA Monitoring Dashboard
                </h3>
                <p>
                  Each model has a defined SLA with four dimensions. The dashboard shows real-time compliance
                  and historical trends:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Model SLA Definition)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "model_id": "fraud-detector-v2.3",
  "sla": {
    "latency": {
      "p50_max_ms": 20,
      "p99_max_ms": 200,
      "measurement_window": "5m"
    },
    "availability": {
      "target_pct": 99.95,
      "measurement_window": "30d",
      "error_budget_remaining_min": 21.6
    },
    "accuracy": {
      "auc_min": 0.85,
      "precision_at_recall_90_min": 0.80,
      "measurement_window": "7d"
    },
    "cost": {
      "max_daily_usd": 500,
      "max_cost_per_1k_predictions_usd": 0.50,
      "measurement_window": "24h"
    }
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Storage Cost Optimization for Prediction Logs
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Storage Tier</th>
                        <th>Duration</th>
                        <th>Technology</th>
                        <th>Cost / TB / Month</th>
                        <th>Query Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot</td>
                        <td>0-7 days</td>
                        <td><TechTooltip techId="clickhouse">ClickHouse</TechTooltip> (NVMe SSD)</td>
                        <td><code>~$200</code></td>
                        <td>&lt;100ms for aggregations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm</td>
                        <td>7-30 days</td>
                        <td><TechTooltip techId="clickhouse">ClickHouse</TechTooltip> (HDD tier)</td>
                        <td><code>~$40</code></td>
                        <td>&lt;2s for aggregations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold</td>
                        <td>30-90 days</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> Standard (Parquet)</td>
                        <td><code>~$23</code></td>
                        <td>10-60s via Spark</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archive</td>
                        <td>90+ days</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> Glacier</td>
                        <td><code>~$4</code></td>
                        <td>Hours (retrieval request needed)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Breakdown at Scale</strong>
                    <br />
                    At 20TB/day of prediction logs with 5x compression in ClickHouse: Hot tier (7 days) =
                    ~28TB compressed x $200/TB = $5,600/month. Warm tier (23 days) = ~92TB compressed x
                    $40/TB = $3,680/month. Cold tier (60 days) = ~240TB compressed x $23/TB = $5,520/month.
                    Total: ~$14,800/month for 90-day retention on 10B predictions/day. That is $0.005 per
                    million predictions — well under the $0.10 budget.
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
                      title: 'Kafka Partitioning by Model ID',
                      desc: <>Predictions for each model are routed to dedicated <TechTooltip techId="kafka">Kafka</TechTooltip> partitions using model_id as the partition key. This ensures all predictions for a model are processed in order by the same Flink subtask, enabling efficient windowed aggregations. High-volume models get more partitions (20+), low-volume models share partitions.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Flink Operator Parallelism',
                      desc: <>Each <TechTooltip techId="flink">Flink</TechTooltip> drift detection operator runs with parallelism matching the number of Kafka partitions. For 500 models with an average of 10 partitions, total Flink parallelism is ~100 task slots across 20-30 TaskManager nodes. Auto-scaling based on Kafka consumer lag — if lag exceeds 10K messages, add TaskManagers.</>,
                    },
                    {
                      icon: '📊',
                      title: 'ClickHouse Sharding',
                      desc: <><TechTooltip techId="clickhouse">ClickHouse</TechTooltip> shards prediction logs by model_id + date. Queries for a specific model hit only relevant shards (data locality). Time-based partitioning enables efficient TTL expiration — dropping a 30-day-old partition is O(1), not a row-by-row delete. Each shard has 2 replicas for fault tolerance.</>,
                    },
                    {
                      icon: '🗂️',
                      title: 'Tiered Storage Lifecycle',
                      desc: <>Automated lifecycle policies move data through storage tiers without manual intervention. ClickHouse MergeTree engine supports tiered storage natively: data starts on NVMe SSDs and automatically moves to HDDs after 7 days. A nightly <TechTooltip techId="spark">Spark</TechTooltip> job compacts HDD data older than 30 days into Parquet on S3.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Ingest',
                      desc: <>For globally distributed model serving, each region has a local Kafka cluster. Predictions are produced to the local cluster (low latency) and replicated to the central observability region via Kafka MirrorMaker 2. Drift detection runs centrally to maintain a single consistent view. Replication lag of 1-5 seconds is acceptable for observability.</>,
                    },
                    {
                      icon: '📦',
                      title: 'Baseline Caching Strategy',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> stores all model baselines (~20MB total) but also acts as a write-through cache for recently computed drift scores. Flink operators read baselines from Redis on startup and cache locally for the lifetime of the operator. Baseline updates (weekly) are published via a Kafka control topic, and operators refresh their local cache.</>,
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
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if prediction volume doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Broker Saturation</td>
                        <td>10B predictions/day with 2KB payloads = ~230 MB/s sustained write throughput across the cluster</td>
                        <td>6+ broker cluster with replication factor 2 (not 3) to reduce write amplification. Use LZ4 compression (fast, 2-3x reduction). Increase batch.size in producer to 64KB for better throughput.</td>
                        <td>Producer backpressure causes prediction logger buffer overflow, dropping prediction logs. Observability gaps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink State Size Growth</td>
                        <td>Each model x feature combination maintains a histogram in Flink state. 500 models x 50 features x 100 bins = 25M state entries.</td>
                        <td>Use RocksDB state backend (spills to SSD when state exceeds memory). Set state TTL to 2 hours to garbage-collect inactive model states. Checkpoint to S3 every 5 minutes.</td>
                        <td>Flink TaskManagers run out of memory, causing cascading restarts and drift detection gaps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ClickHouse Insert Bottleneck</td>
                        <td>Frequent small inserts cause merge overhead in MergeTree engine. 115K rows/second as individual inserts would overwhelm the merge scheduler.</td>
                        <td>Use Kafka Connect with batch insert: buffer 10 seconds of data, insert as a single batch of ~1.15M rows. ClickHouse handles large batch inserts efficiently (~2M rows/second per node).</td>
                        <td>Merge backlog grows, queries slow down as ClickHouse reads from too many small data parts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ground Truth Join Skew</td>
                        <td>Some models receive ground truth within seconds (CTR), others within months (credit). Flink watermarks cannot accommodate both.</td>
                        <td>Separate Flink jobs per ground-truth-delay category. Fast-feedback models use stream join with 1-hour watermark. Slow-feedback models use daily Spark batch join from the label warehouse.</td>
                        <td>All ground truth joins use the longest watermark (30 days), making fast-feedback model monitoring unnecessarily slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dashboard Query Overload</td>
                        <td>During an incident, 50 engineers simultaneously open the observability dashboard, each running ad-hoc queries against ClickHouse</td>
                        <td>Pre-aggregate common queries into materialized views in ClickHouse. Route dashboard queries through a read-replica. Rate-limit ad-hoc queries to 5/user/minute.</td>
                        <td>ClickHouse CPU spikes, slowing down the batch insert pipeline and creating a cascading failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Storm</td>
                        <td>Upstream data pipeline failure causes simultaneous drift across all 500 models. Alert engine generates 10,000+ alerts in seconds.</td>
                        <td>Alert correlation engine groups related alerts by root cause. If &gt;10 models drift simultaneously, emit a single "upstream pipeline failure" incident instead of 500 individual drift alerts.</td>
                        <td>PagerDuty overwhelmed, on-call engineer receives 500 pages and ignores them all. Actual critical alerts are buried.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the alert storm problem demonstrates real operational experience.
                    Say: "The biggest risk in this design is a correlated drift event where an upstream pipeline
                    change causes all models to drift simultaneously. Here is how the alert correlation engine
                    handles it..." This instantly signals you have been on-call for an ML platform.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async fire-and-forget logging</td>
                        <td>Zero impact on inference latency, model serving path is unaffected</td>
                        <td>0.01% prediction log loss during Kafka backpressure events</td>
                        <td>Losing 1 in 10,000 prediction logs is invisible to drift detection statistics. Adding 50ms to every inference call is catastrophic for serving SLAs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda architecture (stream + batch)</td>
                        <td>Sub-minute drift alerts AND deep historical analysis</td>
                        <td>Dual codepath complexity, potential inconsistency between stream and batch results</td>
                        <td>No single processing paradigm serves both latency requirements. The complexity is bounded (two Flink jobs + one Spark job), and results are reconciled through ClickHouse as the single source of truth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ClickHouse over Elasticsearch</td>
                        <td>10x faster analytical queries, 5x better compression, native columnar operations</td>
                        <td>No full-text search on prediction logs, less flexible indexing</td>
                        <td>Prediction observability is an analytical workload (GROUP BY, aggregations, time-series), not a search workload. We never need to full-text search a feature value. ClickHouse is purpose-built for this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Histogram-based drift over exact distribution tests</td>
                        <td>O(bins) computation per drift check, constant memory per feature</td>
                        <td>Binning artifacts: subtle intra-bin distribution changes are invisible</td>
                        <td>With 100 bins, binning artifacts are negligible for practical drift detection. Exact distribution tests (e.g., full KS test on raw data) require sorting all data points — O(n log n) per window, infeasible at 115K/s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiered SHAP computation (not real-time for all)</td>
                        <td>Manageable compute costs, SHAP available for debugging when needed</td>
                        <td>Feature importance is not instantly available for every prediction</td>
                        <td>Computing SHAP for 10B predictions/day would require ~500B model evaluations/day. The tiered approach (real-time proxy + on-demand exact + batch cohort) provides 95% of the value at 1% of the cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bonferroni correction for multiple testing</td>
                        <td>Dramatic reduction in false positive drift alerts (from 250/min to &lt;5/min)</td>
                        <td>Reduced sensitivity — subtle real drift may be missed</td>
                        <td>Alert fatigue is more dangerous than missed subtle drift. A team drowning in false alerts will miss the real critical event. We compensate with sustained-drift rules that catch subtle trends over longer windows.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Observability Paradox</strong>
                    <br />
                    There is a fundamental tension in AI observability: <strong>the more you observe, the more
                    it costs, but the less you observe, the more risk you carry</strong>. Logging 100% of
                    predictions with full SHAP values would cost 100x more than our design. Logging 1% with
                    no explanations would miss critical drift events. The entire architecture — sampling
                    strategies, tiered storage, tiered SHAP, adaptive thresholds — exists to navigate this
                    tension. In an interview, articulating this paradox and your strategy for managing it
                    demonstrates true systems maturity.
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
                  <li><span>1.</span>"Monitoring Machine Learning Models in Production" - Google Cloud ML Engineering Best Practices</li>
                  <li><span>2.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Chapters 8-9 on Data Distribution Shifts and Monitoring</li>
                  <li><span>3.</span>"ML Monitoring vs ML Observability" - Arize AI Engineering Blog</li>
                  <li><span>4.</span>"Reliable Machine Learning" by Cathy Chen et al. (O'Reilly) — Production ML monitoring patterns</li>
                  <li><span>5.</span>"A Survey on Concept Drift Adaptation" - Lu, Liu, Dong, Gu (IEEE 2018)</li>
                  <li><span>6.</span>"Why Is My Model Degrading? A Guide to ML Model Monitoring" - WhyLabs Engineering Blog</li>
                  <li><span>7.</span>"Failing Loudly: An Empirical Study of Methods for Detecting Dataset Shift" - Rabanser et al. (NeurIPS 2019)</li>
                  <li><span>8.</span>"A Unified Approach to Interpreting Model Predictions" - Lundberg & Lee (SHAP, NeurIPS 2017)</li>
                  <li><span>9.</span>"ClickHouse: Lightning Fast Analytics for Everyone" - Altinity Engineering</li>
                  <li><span>10.</span>"Stream Processing with Apache Flink" by Hueske & Kalavri (O'Reilly) — Stateful stream processing patterns</li>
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
                    { id: 'flink', name: 'Apache Flink', icon: '⚡' },
                    { id: 'clickhouse', name: 'ClickHouse', icon: '📊' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'spark', name: 'Apache Spark', icon: '🔥' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '🎯' },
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

export default AIObservabilityPlatform;
