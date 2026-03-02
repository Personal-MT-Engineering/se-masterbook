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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'statistical-methods', label: 'Statistical Methods' },
  { id: 'ml-detection', label: 'ML-Based Detection' },
  { id: 'streaming-architecture', label: 'Streaming Architecture' },
  { id: 'multi-dimensional', label: 'Multi-Dimensional Correlation' },
  { id: 'alert-routing', label: 'Alert Routing & Noise Reduction' },
  { id: 'feedback-loop', label: 'Feedback Loop & Model Adaptation' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AnomalyDetection() {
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
            <h1 className="problem-detail__title">Design a Real-Time Anomaly Detection System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Datadog, Splunk, Netflix, Amazon, Microsoft</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--ai">AI Architecture</span>
              <span className="tag tag--monitoring">Monitoring</span>
              <span className="tag tag--data">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a system that detects anomalies in real-time across millions of metrics, time series, and log streams</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ metrics ingested per second, sub-minute detection latency, 10K+ monitored services</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Low-latency detection, false positive suppression, multi-dimensional correlation, model adaptation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Flink, Isolation Forest, Autoencoders, InfluxDB, Redis, Prometheus, Grafana</span>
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
                  Anomaly detection is the process of identifying data points, events, or observations that deviate
                  significantly from expected behavior. In modern distributed systems, anomalies manifest as sudden
                  latency spikes, traffic drops, error rate surges, resource exhaustion, and hundreds of other
                  failure modes that can cascade into full outages within minutes.
                </p>
                <p>
                  Companies like <strong>Datadog</strong>, <strong>Splunk</strong>, and <strong>Netflix</strong> process
                  billions of data points per minute to detect anomalies before they impact end users. Amazon monitors
                  over <strong>10 million metrics per second</strong> across its infrastructure. A 1-minute delay in
                  detecting a checkout-service anomaly can cost millions in lost revenue. Microsoft Azure monitors
                  over <strong>18 trillion data points daily</strong> to maintain SLA guarantees across its cloud.
                </p>
                <p>
                  Designing a real-time anomaly detection system is one of the most challenging system design problems
                  because it sits at the intersection of <strong>stream processing</strong>,{' '}
                  <strong>machine learning</strong>, and <strong>distributed systems</strong>. It tests your ability
                  to reason about statistical methods, ML model serving at scale, streaming architectures, and the
                  deeply practical challenge of reducing alert noise so that on-call engineers trust and act on the alerts.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The biggest trap in this problem is jumping straight to ML models. Start by clarifying the types
                    of anomalies (point, contextual, collective), the data sources (metrics, logs, traces), and the
                    latency requirements. A simple Z-score detector that runs in 100ms is often more valuable than
                    a deep learning model that takes 5 minutes to produce a result.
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
                  architecture from first principles</strong>. Here is the mental model that leads us to
                  the anomaly detection architecture, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before selecting any technology, ask: what does the system actually do? A real-time anomaly
                  detection system, stripped to fundamentals, performs four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest:</strong> Continuously consume high-volume streams of metrics, logs, and traces from thousands of sources.</li>
                  <li><strong>Detect:</strong> Apply statistical and ML models to identify deviations from expected behavior within seconds.</li>
                  <li><strong>Correlate:</strong> Group related anomalies across dimensions (service, region, time) to distinguish root causes from symptoms.</li>
                  <li><strong>Alert:</strong> Route actionable notifications to the right teams with minimal noise and maximal context.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>streaming nature</strong> of the problem.
                  Unlike batch analytics (where you process yesterday{"'"}s data overnight), anomaly detection
                  must operate on data as it arrives. This single constraint eliminates entire categories
                  of architectures (batch MapReduce, nightly ETL jobs) and forces us toward stream processing.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer{"'"}s Perspective</strong>
                    When a candidate starts with {"\""}Let me first understand the data velocity and detection
                    latency requirements,{"\""} they signal that they understand the core constraint. An anomaly
                    detection system that takes 30 minutes to detect a problem is a reporting tool, not a
                    detection system.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of anomaly detection are equally difficult. We rank by complexity to
                  allocate design effort:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It{"'"}s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>False Positive Suppression</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A system that fires 1000 alerts per day with 90% false positives is worse than no system at all. On-call engineers stop trusting alerts (alert fatigue), and real incidents get ignored. Reducing FP rate from 10% to 1% is an order-of-magnitude harder problem than detection itself.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Dimensional Correlation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A CPU spike on 50 hosts simultaneously is one incident, not 50. Without correlation, the on-call engineer receives 50 pages. Correlating anomalies across services, regions, and time windows requires sophisticated grouping algorithms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Stream Processing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Processing 10M metrics/second with sub-minute detection latency. Each metric needs context (historical baseline, seasonal patterns). Stateful stream processing at this scale is non-trivial.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Adaptation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Workload patterns change (new deployments, traffic growth, seasonal events). A model trained on last month{"'"}s data may flag normal Black Friday traffic as anomalous. Models must continuously adapt without manual retraining.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Ingestion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Kafka handles high-throughput ingestion reliably. Not the design challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The hardest problem is not detection accuracy but
                  <strong> alert quality</strong>. A system that detects every anomaly but drowns engineers
                  in noise is a failure. 70% of our design effort should go toward false positive reduction,
                  correlation, and intelligent alerting.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M metrics/second ingestion</strong> — A single Kafka broker handles ~200K messages/second.
                    We need a cluster of 50+ brokers with proper partitioning. No single-node message queue can handle this.
                  </li>
                  <li>
                    <strong>Sub-60-second detection latency</strong> — Rules out batch processing entirely. We need
                    stream processing with windowed aggregation. Flink or Spark Structured Streaming are the only
                    frameworks that handle stateful processing at this scale.
                  </li>
                  <li>
                    <strong>10K+ distinct metric types with seasonal patterns</strong> — Each metric needs its own
                    baseline model. That means maintaining 10K+ statistical models in memory. A single machine cannot
                    hold all model states; we need distributed stateful processing.
                  </li>
                  <li>
                    <strong>Less than 50 actionable alerts per day target</strong> — Out of potentially millions of
                    anomalous data points, we must reduce to ~50 real incidents. This requires multi-stage filtering:
                    detection, scoring, correlation, deduplication, and suppression.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The {"\""}Why{"\""} Framework</strong>
                    Every technology choice should answer: {"\""}Why this and not something simpler?{"\""} We use
                    Apache Flink instead of a simple Python script not because Flink is {"\""}better,{"\""} but
                    because a Python script cannot maintain stateful windows across 10M metrics/second with exactly-once
                    processing guarantees. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose a Multi-Layer Detection Strategy
                </h3>
                <p>
                  No single detection method works for all anomaly types. We evaluate approaches:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Strengths</th>
                        <th>Weaknesses</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static Thresholds</td>
                        <td>Simple, fast, deterministic</td>
                        <td>Cannot adapt to changing baselines, too many thresholds to manage manually</td>
                        <td>Hard limits (disk at 95%, error rate above 5%)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistical Methods</td>
                        <td>Interpretable, low latency, no training data needed</td>
                        <td>Assumes distribution shape, struggles with multivariate anomalies</td>
                        <td>Univariate metrics with known distributions (latency, CPU)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Models</td>
                        <td>Handles complex patterns, multivariate, learns automatically</td>
                        <td>Requires training data, less interpretable, higher latency</td>
                        <td>Complex behavioral anomalies, collective anomalies across services</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (What We Use)</td>
                        <td>Combines speed of stats with power of ML, layered confidence</td>
                        <td>More complex to implement and maintain</td>
                        <td>Production anomaly detection at scale</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> We use a hybrid, multi-layer approach. Statistical methods run inline
                  in the stream processor for sub-second detection of obvious anomalies (sudden spikes, drops to zero).
                  ML models run in a parallel path for complex pattern detection (slow degradation, correlated failures).
                  Both feed into a unified anomaly scorer that produces a single confidence score per anomaly.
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
                      desc: 'Draw the pipeline: ingestion, stream processing, detection layers, scoring, alerting. This gives the interviewer a mental map of data flow.',
                    },
                    {
                      title: 'Deep-Dive Detection Methods',
                      desc: 'Zoom into statistical and ML detection. Design the Z-score calculator, isolation forest serving, autoencoder inference pipeline. This is where you prove depth.',
                    },
                    {
                      title: 'Streaming Architecture',
                      desc: 'Define windowing strategies, state management, checkpointing. How do we maintain per-metric baselines across 10M metrics in a distributed stream processor?',
                    },
                    {
                      title: 'Alert Pipeline Design',
                      desc: 'Design the correlation engine, deduplication, suppression rules, and routing. This is where alert noise is reduced from millions of raw anomalies to tens of actionable incidents.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the Flink cluster have enough memory for 10M metric baselines? Can the ML inference service handle the throughput? Numbers catch wishful thinking.',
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
                    Many candidates describe the ML model in great detail but forget the alert pipeline. In production,
                    the best anomaly detector in the world is useless if it produces 500 alerts per hour that nobody
                    reads. The alert pipeline IS the product. Detection is just a component.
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
                      <li>Ingest metrics, logs, and traces from 10K+ services in real time</li>
                      <li>Detect point anomalies (sudden spikes/drops) within 30 seconds</li>
                      <li>Detect contextual anomalies (unusual patterns for a given time/season)</li>
                      <li>Detect collective anomalies (correlated failures across services)</li>
                      <li>Score anomalies with a confidence level (0.0 to 1.0)</li>
                      <li>Correlate related anomalies into unified incidents</li>
                      <li>Route alerts to appropriate teams via PagerDuty, Slack, email</li>
                      <li>Provide a dashboard for anomaly visualization and historical analysis</li>
                      <li>Support user feedback (mark false positive / confirm true positive)</li>
                      <li>Automatically adapt models to changing baselines without manual retraining</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Detection latency under 60 seconds (p99) for point anomalies</li>
                      <li>False positive rate below 5% (target: under 2%)</li>
                      <li>True positive (recall) rate above 95% for critical anomalies</li>
                      <li>Ingest throughput: 10M+ metrics per second sustained</li>
                      <li>High availability: 99.99% uptime (the monitoring system cannot go down)</li>
                      <li>Horizontally scalable to handle 10x traffic growth</li>
                      <li>Alert volume: fewer than 50 actionable alerts per day per team</li>
                      <li>Model retraining without downtime (zero-downtime deployment)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\""}Detection latency under 60 seconds{"\""}</strong> — This eliminates batch processing.
                    If we ran anomaly detection as a Spark batch job every 5 minutes, the minimum detection time would
                    be 5 minutes plus processing time. Stream processing is the only viable approach.
                    <br /><br />
                    <strong>{"\""}False positive rate below 5%{"\""}</strong> — This is the single hardest requirement.
                    It means our detection pipeline must include multiple validation stages: statistical pre-screening,
                    ML confirmation, temporal correlation, and suppression rules. A single-model approach will never
                    achieve this without multi-stage filtering.
                    <br /><br />
                    <strong>{"\""}99.99% uptime{"\""}</strong> — The anomaly detection system itself must be more reliable
                    than the systems it monitors. If it goes down during an incident, you lose the one tool that
                    would have caught the problem. Every component must have redundancy and graceful degradation.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on metric-based anomaly detection (time series). Log anomaly detection
                    and distributed trace analysis follow similar patterns but add natural language processing
                    complexity that we will note but not deep-dive.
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
                  Back-of-the-envelope calculations are not an interview ritual — they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Metrics / Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Monitored Services</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;60s</div>
                    <div className="estimation-card__label">Detection Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;2%</div>
                    <div className="estimation-card__label">False Positive Rate</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Throughput</td>
                        <td>10M metrics/sec x 200 bytes avg</td>
                        <td><code>~2 GB/s</code></td>
                        <td>Requires a Kafka cluster with 50+ partitions. Single-node ingestion is impossible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Data Volume</td>
                        <td>2 GB/s x 86,400s</td>
                        <td><code>~170 TB/day</code></td>
                        <td>Time-series DB must handle petabyte-scale. Need retention policies and tiered storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unique Time Series</td>
                        <td>10K services x 100 metrics x 50 tags</td>
                        <td><code>~50M series</code></td>
                        <td>High-cardinality challenge. InfluxDB/ClickHouse needed; simple Prometheus cannot handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Statistical Model State</td>
                        <td>50M series x 1KB state (mean, std, seasonality)</td>
                        <td><code>~50 GB</code></td>
                        <td>Fits in distributed Flink state (10 TaskManagers x 8GB each). Must checkpoint to durable storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Inference Load</td>
                        <td>10M metrics/sec x 1% flagged for ML</td>
                        <td><code>~100K inferences/sec</code></td>
                        <td>Need a model serving cluster. Single GPU handles ~10K inferences/sec, so 10+ GPUs needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Anomaly Events</td>
                        <td>10M/sec x 0.1% anomaly rate</td>
                        <td><code>~10K anomalies/sec</code></td>
                        <td>Must reduce to ~50 alerts/day. Correlation and dedup must achieve 99.99% reduction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30-Day Retention</td>
                        <td>170 TB/day x 30 days</td>
                        <td><code>~5 PB</code></td>
                        <td>Need columnar compression and tiered storage. Hot data in SSD, warm in HDD, cold in S3.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Reduction Funnel</strong>
                    The most important number is the reduction ratio. We go from <strong>10M metrics/second</strong> to
                    <strong> ~10K raw anomalies/second</strong> to <strong>~50 actionable alerts/day</strong>. That is
                    a 17-billion-to-1 reduction over 24 hours. Each layer of the pipeline (statistical filter, ML
                    scorer, correlator, deduplicator, suppressor) must contribute to this reduction. If any layer
                    passes too many events through, the downstream layers are overwhelmed and alert fatigue results.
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
                  The system follows a <strong>streaming pipeline architecture</strong> with parallel
                  detection paths. Data flows from ingestion through multi-layer detection, scoring,
                  correlation, and finally alerting. A feedback loop connects user responses back to
                  model adaptation.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Real-Time Anomaly Detection System Architecture</text>

                    {/* Data Sources */}
                    <rect x="30" y="60" width="130" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="95" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Metrics</text>
                    <text x="95" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">(Prometheus, StatsD)</text>

                    <rect x="180" y="60" width="130" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="245" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Logs</text>
                    <text x="245" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">(Fluentd, Filebeat)</text>

                    <rect x="330" y="60" width="130" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="395" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Traces</text>
                    <text x="395" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">(OpenTelemetry)</text>

                    <rect x="480" y="60" width="130" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="545" y="82" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">Events</text>
                    <text x="545" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">(Deploys, Incidents)</text>

                    {/* Arrows from sources to Kafka */}
                    <line x1="95" y1="110" x2="95" y2="155" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="245" y1="110" x2="320" y2="155" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="395" y1="110" x2="420" y2="155" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="545" y1="110" x2="520" y2="155" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Kafka */}
                    <rect x="60" y="155" width="520" height="55" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                    <text x="320" y="180" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">Apache Kafka</text>
                    <text x="320" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10">Message Bus - Topics: metrics, logs, traces, events (50+ partitions)</text>

                    {/* Arrow from Kafka to Flink */}
                    <line x1="320" y1="210" x2="320" y2="250" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Stream Processor */}
                    <rect x="120" y="250" width="400" height="55" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                    <text x="320" y="275" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="700">Apache Flink - Stream Processor</text>
                    <text x="320" y="293" textAnchor="middle" fill="#94a3b8" fontSize="10">Windowed aggregation, baseline computation, stateful processing</text>

                    {/* Split into two detection paths */}
                    <line x1="230" y1="305" x2="170" y2="355" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="410" y1="305" x2="470" y2="355" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Statistical Detector */}
                    <rect x="50" y="355" width="240" height="55" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="170" y="378" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="700">Statistical Detector</text>
                    <text x="170" y="396" textAnchor="middle" fill="#94a3b8" fontSize="9">Z-score, MAD, Grubbs, Seasonal Decomp</text>

                    {/* ML Detector */}
                    <rect x="350" y="355" width="240" height="55" rx="10" fill="#1e293b" stroke="#a855f7" strokeWidth="2" />
                    <text x="470" y="378" textAnchor="middle" fill="#c084fc" fontSize="12" fontWeight="700">ML Detector</text>
                    <text x="470" y="396" textAnchor="middle" fill="#94a3b8" fontSize="9">Isolation Forest, Autoencoder, LSTM</text>

                    {/* Model Store (to the right) */}
                    <rect x="660" y="355" width="160" height="55" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="740" y="378" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Model Store</text>
                    <text x="740" y="396" textAnchor="middle" fill="#94a3b8" fontSize="9">S3 + Redis Cache</text>
                    <line x1="660" y1="383" x2="590" y2="383" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Arrows to Anomaly Scorer */}
                    <line x1="170" y1="410" x2="270" y2="460" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrow)" />
                    <line x1="470" y1="410" x2="370" y2="460" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Anomaly Scorer */}
                    <rect x="200" y="460" width="240" height="50" rx="10" fill="#0f172a" stroke="#ec4899" strokeWidth="2" />
                    <text x="320" y="483" textAnchor="middle" fill="#f472b6" fontSize="12" fontWeight="700">Anomaly Scorer</text>
                    <text x="320" y="498" textAnchor="middle" fill="#94a3b8" fontSize="9">Weighted ensemble, confidence scoring (0.0-1.0)</text>

                    {/* Arrow to Alert Manager */}
                    <line x1="320" y1="510" x2="320" y2="550" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Alert Manager */}
                    <rect x="160" y="550" width="320" height="55" rx="10" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
                    <text x="320" y="573" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700">Alert Manager</text>
                    <text x="320" y="591" textAnchor="middle" fill="#94a3b8" fontSize="9">Correlation, Dedup, Grouping, Severity, Suppression</text>

                    {/* Arrow to Notification */}
                    <line x1="320" y1="605" x2="320" y2="645" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrow)" />

                    {/* Notification Channels */}
                    <rect x="120" y="645" width="120" height="45" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="180" y="665" textAnchor="middle" fill="#fb923c" fontSize="10" fontWeight="600">PagerDuty</text>
                    <text x="180" y="680" textAnchor="middle" fill="#94a3b8" fontSize="9">On-Call Routing</text>

                    <rect x="260" y="645" width="120" height="45" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="320" y="665" textAnchor="middle" fill="#fb923c" fontSize="10" fontWeight="600">Slack / Email</text>
                    <text x="320" y="680" textAnchor="middle" fill="#94a3b8" fontSize="9">Team Channels</text>

                    <rect x="400" y="645" width="120" height="45" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="460" y="665" textAnchor="middle" fill="#fb923c" fontSize="10" fontWeight="600">Webhooks</text>
                    <text x="460" y="680" textAnchor="middle" fill="#94a3b8" fontSize="9">Custom Integrations</text>

                    {/* Dashboard (right side) */}
                    <rect x="660" y="460" width="160" height="50" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="740" y="483" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="600">Dashboard</text>
                    <text x="740" y="498" textAnchor="middle" fill="#94a3b8" fontSize="9">Grafana + Custom UI</text>
                    <line x1="440" y1="485" x2="660" y2="485" stroke="#10b981" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Feedback Collector (right side, bottom) */}
                    <rect x="660" y="555" width="160" height="50" rx="10" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="740" y="578" textAnchor="middle" fill="#818cf8" fontSize="11" fontWeight="600">Feedback Collector</text>
                    <text x="740" y="593" textAnchor="middle" fill="#94a3b8" fontSize="9">FP/TP Labels, Retraining</text>
                    <line x1="480" y1="578" x2="660" y2="578" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Feedback loop arrow back to Model Store */}
                    <line x1="740" y1="555" x2="740" y2="410" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Time Series DB (far right) */}
                    <rect x="880" y="155" width="180" height="55" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="970" y="178" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="600">Time Series Store</text>
                    <text x="970" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">InfluxDB / ClickHouse</text>
                    <line x1="580" y1="183" x2="880" y2="183" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Redis Cache */}
                    <rect x="880" y="250" width="180" height="50" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="970" y="273" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="600">Redis Cache</text>
                    <text x="970" y="288" textAnchor="middle" fill="#94a3b8" fontSize="9">Baselines, Recent State</text>
                    <line x1="520" y1="278" x2="880" y2="278" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="5,3" markerEnd="url(#arrow)" />

                    {/* Arrow definition */}
                    <defs>
                      <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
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
                      title: 'Ingestion Layer (Data Sources + Kafka)',
                      desc: 'Metrics arrive from Prometheus exporters, StatsD agents, and OpenTelemetry collectors deployed on every service. All data flows through Apache Kafka as the unified message bus. Why Kafka? Because it provides durable, ordered, replayable streams. If the detection pipeline falls behind, Kafka retains data (configurable retention: 7 days). No data is lost during pipeline restarts or upgrades. Kafka also decouples producers (10K services) from consumers (detection pipeline), so adding new detection algorithms does not require changes to any data source.',
                    },
                    {
                      title: 'Stream Processing Layer (Apache Flink)',
                      desc: 'Flink consumes from Kafka and performs stateful stream processing: windowed aggregation (1-minute, 5-minute, 1-hour tumbling windows), rolling baseline computation (exponential moving average, standard deviation), and seasonal decomposition. Why Flink over Spark Streaming? Flink is true stream processing (event-at-a-time with low latency); Spark Structured Streaming is micro-batch (minimum ~100ms batches). For sub-second statistical detection, Flink\'s event-driven model is essential. Flink also provides exactly-once state consistency via distributed snapshots (Chandy-Lamport algorithm).',
                    },
                    {
                      title: 'Detection Layer (Statistical + ML in Parallel)',
                      desc: 'Two parallel detection paths run simultaneously. The Statistical Detector runs inline in Flink with sub-second latency — Z-score, MAD, Grubbs test, and seasonal decomposition catch obvious anomalies immediately. The ML Detector runs as a separate service with 1-5 second latency — Isolation Forest, autoencoders, and LSTM models catch complex behavioral anomalies. Why parallel? Because statistical methods are fast but limited to univariate patterns, while ML methods are powerful but slower. Running them in parallel maximizes both speed and coverage.',
                    },
                    {
                      title: 'Scoring Layer (Anomaly Scorer)',
                      desc: 'Both detection paths produce anomaly candidates with individual scores. The Anomaly Scorer combines these into a single confidence score (0.0 to 1.0) using a weighted ensemble. Weights are learned from historical feedback data. The scorer also applies contextual adjustments: an anomaly during a known deployment window scores lower; an anomaly on a tier-1 service scores higher. Only anomalies above a configurable threshold (default: 0.7) proceed to alerting.',
                    },
                    {
                      title: 'Alert Pipeline (Alert Manager + Notifications)',
                      desc: 'The Alert Manager is the most critical component for user experience. It performs: (1) Correlation — group related anomalies into a single incident, (2) Deduplication — suppress repeated alerts for the same ongoing issue, (3) Severity classification — P1/P2/P3/P4 based on service tier and impact scope, (4) Routing — send to the correct team via PagerDuty, Slack, or email based on service ownership. This layer achieves the 10K-anomalies/sec to 50-alerts/day reduction.',
                    },
                    {
                      title: 'Feedback Loop (Feedback Collector + Model Store)',
                      desc: 'Engineers mark alerts as true positive or false positive. This feedback flows to the Feedback Collector, which triggers model retraining and threshold adjustment. Models are retrained on a schedule (daily) and on-demand when FP rate exceeds threshold. New models are A/B tested (shadow mode) before replacing production models. The Model Store (S3 for persistence, Redis for serving cache) enables zero-downtime model swaps.',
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

          {/* ============ STATISTICAL METHODS ============ */}
          <section id="statistical-methods">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Statistical Detection Methods
                </h2>
                <p>
                  Statistical methods are the <strong>first line of defense</strong> in the detection pipeline.
                  They run inline in the <TechTooltip techId="flink">Flink</TechTooltip> stream processor with
                  sub-second latency and zero external dependencies. Every metric passes through at least one
                  statistical test before being considered for ML-based analysis.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Z-Score Detection
                </h3>
                <p>
                  The Z-score measures how many standard deviations a data point is from the mean. A Z-score
                  above 3.0 (or below -3.0) indicates the data point falls outside 99.7% of the expected
                  distribution, making it a strong anomaly candidate.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Z-Score = (x - mean) / standard_deviation

Where:
  x     = current metric value
  mean  = rolling mean over the baseline window (e.g., 1 hour)
  std   = rolling standard deviation over the same window

Anomaly if: |Z| > threshold (default: 3.0)

Example:
  CPU usage mean = 45%, std = 8%
  Current value  = 78%
  Z-score = (78 - 45) / 8 = 4.125 → ANOMALY (> 3.0)`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Limitation:</strong> Z-score assumes a normal (Gaussian) distribution. Metrics like request
                  latency are often right-skewed (long tail) — a few slow requests are normal. Applying Z-score
                  directly would flag normal tail values as anomalies. This is why we also use MAD.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Median Absolute Deviation (MAD)
                </h3>
                <p>
                  MAD is a <strong>robust alternative to Z-score</strong> that is resistant to outliers.
                  Instead of mean and standard deviation (both sensitive to extreme values), MAD uses the
                  median and median of absolute deviations.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`MAD = median(|xi - median(X)|)

Modified Z-Score = 0.6745 * (xi - median(X)) / MAD

Anomaly if: |Modified Z-Score| > threshold (default: 3.5)

Why 0.6745? It normalizes MAD to be consistent with
standard deviation for normally distributed data.
MAD = 0.6745 * sigma for a Gaussian.

Advantage over Z-score:
  - If one value is 10000x normal, Z-score's mean and std
    are both corrupted. MAD's median is unaffected.
  - Critical for metrics with occasional extreme spikes.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Grubbs{"'"} Test
                </h3>
                <p>
                  Grubbs{"'"} test is specifically designed to detect a <strong>single outlier</strong> in a
                  univariate dataset that appears to follow a normal distribution. Unlike Z-score, it uses
                  a formal hypothesis test with a significance level, making it statistically rigorous.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`G = max|xi - mean(X)| / std(X)

Critical value: t(alpha/(2N), N-2)  (from t-distribution)

Reject H0 (point is not an outlier) if:
  G > ((N-1) / sqrt(N)) * sqrt(t^2 / (N - 2 + t^2))

Where N = sample size, alpha = significance level (0.05)

Use case: Detecting if the MOST EXTREME point in a recent
window is a genuine outlier vs. expected variation.
Applies iteratively — after removing one outlier, re-test.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Seasonal Decomposition (STL)
                </h3>
                <p>
                  Many metrics have predictable patterns: traffic peaks at 2 PM, drops at 3 AM, surges on
                  Mondays. A value that looks anomalous at midnight might be perfectly normal at noon.
                  <strong> Seasonal-Trend decomposition using LOESS (STL)</strong> separates a time series
                  into three components: trend, seasonal, and residual.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Decomposition</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Y(t) = Trend(t) + Seasonal(t) + Residual(t)

Anomaly detection on the RESIDUAL component:
  1. Extract the seasonal pattern (e.g., 24-hour cycle)
  2. Remove trend (gradual growth/decline)
  3. What remains is the residual — unexpected variation
  4. Apply Z-score on residuals only

Example:
  Request rate at 2 PM = 50,000 req/s
  Expected seasonal value at 2 PM = 48,000 req/s
  Expected trend adjustment = +1,000 (growing traffic)
  Residual = 50,000 - 48,000 - 1,000 = 1,000

  If residual std = 500, then Z = 1000/500 = 2.0
  → NOT anomalous (within normal variation)

Without STL: Z-score against 24h mean would flag this.`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Latency</th>
                        <th>Best For</th>
                        <th>Weakness</th>
                        <th>State Required</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Z-Score</td>
                        <td><code>&lt;1ms</code></td>
                        <td>Simple, normally distributed metrics (CPU, memory)</td>
                        <td>Sensitive to outliers in baseline, assumes Gaussian</td>
                        <td>Rolling mean + std (16 bytes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MAD</td>
                        <td><code>~5ms</code></td>
                        <td>Skewed distributions (latency, queue depth)</td>
                        <td>Requires sorting window for median — more compute</td>
                        <td>Sorted window buffer (~1KB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Grubbs{"'"}</td>
                        <td><code>~2ms</code></td>
                        <td>Formal outlier testing with statistical significance</td>
                        <td>Assumes normality, tests one outlier at a time</td>
                        <td>Window buffer + t-distribution table</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>STL Decomposition</td>
                        <td><code>~50ms</code></td>
                        <td>Seasonal metrics (traffic, business hours patterns)</td>
                        <td>Needs 2+ full cycles of history (48h+ for daily seasonality)</td>
                        <td>Full seasonal history (~10KB per series)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Not Just Use ML for Everything?</strong>
                    <br />
                    Statistical methods catch 80% of anomalies with 1% of the compute cost. A Z-score calculation
                    takes microseconds and requires 16 bytes of state. An autoencoder inference takes milliseconds
                    and requires a GPU. At 10M metrics/second, running every data point through an ML model would
                    require 100+ GPUs. Statistical pre-filtering reduces the ML workload by 99%, making the system
                    economically viable. Think of stats as the bouncer and ML as the detective.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ML-BASED DETECTION ============ */}
          <section id="ml-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  ML-Based Detection
                </h2>
                <p>
                  Machine learning models handle anomalies that statistical methods miss: <strong>slow
                  degradation</strong>, <strong>subtle behavioral shifts</strong>, and <strong>multivariate
                  anomalies</strong> where no single metric is out of range but the combination is abnormal.
                  Only metrics flagged by the statistical layer (or explicitly high-priority metrics) are
                  sent to ML models, reducing inference load by 99%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Forest
                </h3>
                <p>
                  Isolation Forest is the <strong>workhorse</strong> of anomaly detection in production systems.
                  Unlike most algorithms that try to model normal behavior and flag deviations, Isolation Forest
                  directly models how {"\""}isolatable{"\""} a point is. Anomalies, being rare and different, are
                  easier to isolate than normal points.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Algorithm</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Isolation Forest Algorithm:
1. Build T isolation trees (typically T=100)
2. For each tree:
   a. Randomly select a feature
   b. Randomly select a split value between min and max
   c. Recursively partition until each point is isolated
3. Anomaly score = average path length across all trees
   - Short path → easy to isolate → likely anomaly
   - Long path → hard to isolate → likely normal

Score normalization: s(x) = 2^(-E(h(x)) / c(n))
  Where: h(x) = path length, c(n) = avg path length of BST
  s → 1.0 = anomaly, s → 0.5 = normal, s → 0.0 = very normal

Why Isolation Forest for production:
  - O(n log n) training, O(log n) inference → very fast
  - No distance metrics → works in high dimensions
  - No assumption about data distribution
  - Handles mixed feature types naturally`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Production Configuration</strong>
                    <br />
                    We train one Isolation Forest per service cluster (not per metric). Each model takes as input
                    a feature vector: [CPU, memory, latency_p50, latency_p99, error_rate, request_rate, GC_pause,
                    thread_count]. This captures <strong>multivariate anomalies</strong> — for example, CPU at 80%
                    is normal under high traffic, but CPU at 80% with low traffic suggests a memory leak or
                    infinite loop. Models are retrained daily using the past 7 days of data.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Autoencoders
                </h3>
                <p>
                  An autoencoder is a neural network trained to <strong>reconstruct its input</strong>.
                  It learns a compressed representation of normal behavior. When an anomalous input is
                  presented, the reconstruction error is high because the model has never learned to
                  represent that pattern.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Architecture</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Autoencoder Architecture:
  Input (N features) → Encoder → Bottleneck (N/4) → Decoder → Output (N features)

  Encoder: Linear(N, N/2) → ReLU → Linear(N/2, N/4) → ReLU
  Decoder: Linear(N/4, N/2) → ReLU → Linear(N/2, N) → Sigmoid

Training:
  - Train on NORMAL data only (unsupervised)
  - Loss = MSE(input, reconstructed_output)
  - Model learns to compress and reconstruct normal patterns

Inference:
  reconstruction_error = MSE(input, output)
  threshold = mean(training_errors) + 3 * std(training_errors)
  if reconstruction_error > threshold → ANOMALY

Why autoencoders over Isolation Forest?
  - Better at capturing temporal patterns (with LSTM variant)
  - Can model complex non-linear relationships
  - Reconstruction error provides a natural anomaly score
  - Trade-off: requires GPU for inference, higher latency`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LSTM for Temporal Anomalies
                </h3>
                <p>
                  LSTM (Long Short-Term Memory) networks excel at detecting anomalies in <strong>sequences</strong>.
                  They learn the expected next value in a time series and flag deviations. This catches
                  anomalies that are only detectable in context: a gradual 5% latency increase over 30
                  minutes is invisible to point-in-time statistical methods but obvious to an LSTM that has
                  learned the typical latency trajectory.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Architecture</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`LSTM Predictor Architecture:
  Input: sliding window of T timesteps (e.g., T=60 for 60 minutes)
  LSTM Layer 1: 128 hidden units
  LSTM Layer 2: 64 hidden units
  Dense Layer: 1 output (predicted next value)

Training:
  Input = [x(t-60), x(t-59), ..., x(t-1)]
  Target = x(t)
  Loss = MSE(predicted, actual)

Anomaly Detection:
  prediction_error = |predicted_x(t) - actual_x(t)|
  if prediction_error > dynamic_threshold → ANOMALY

Dynamic threshold: recalculated every hour based on
recent prediction error distribution (adaptive to drift).

Use case: Detecting slow degradation patterns
  - CPU slowly creeping from 40% to 65% over 2 hours
  - Error rate gradually rising from 0.1% to 0.8%
  - Response time trend shifting upward before a crash`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Inference Latency</th>
                        <th>Training Time</th>
                        <th>Best For</th>
                        <th>Compute Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Isolation Forest</td>
                        <td><code>~0.5ms</code> (CPU)</td>
                        <td>~5 min / model</td>
                        <td>Multivariate point anomalies, fast pre-screening</td>
                        <td>Low (CPU only)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Autoencoder</td>
                        <td><code>~2ms</code> (GPU)</td>
                        <td>~30 min / model</td>
                        <td>Complex pattern anomalies, non-linear relationships</td>
                        <td>Medium (GPU preferred)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LSTM Predictor</td>
                        <td><code>~5ms</code> (GPU)</td>
                        <td>~2 hours / model</td>
                        <td>Temporal anomalies, trend detection, slow degradation</td>
                        <td>High (GPU required)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Model Serving Architecture</strong>
                    <br />
                    Models are served via a dedicated inference service running on{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with GPU node pools.
                    Isolation Forest models are loaded into memory on CPU nodes (lightweight). Autoencoders and
                    LSTMs run on GPU nodes with TorchServe or Triton Inference Server. Model artifacts are stored
                    in <TechTooltip techId="s3">S3</TechTooltip> and cached in{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> for fast loading. A/B testing is supported
                    via traffic splitting at the inference gateway level.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STREAMING ARCHITECTURE ============ */}
          <section id="streaming-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌊</span>
                  Streaming Architecture
                </h2>
                <p>
                  The streaming architecture is the backbone that connects ingestion to detection. It must
                  handle 10M events/second with stateful processing, exactly-once guarantees, and sub-minute
                  end-to-end latency. We use <TechTooltip techId="kafka">Apache Kafka</TechTooltip> for
                  ingestion and <TechTooltip techId="flink">Apache Flink</TechTooltip> for stream processing.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Windowed Aggregation Strategy
                </h3>
                <p>
                  Raw metrics arrive as individual data points (e.g., one CPU reading per second per host).
                  Detecting anomalies on raw points produces too much noise. Instead, we aggregate into
                  windows and detect anomalies on aggregated values.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Windowing Strategy</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Window Configuration:

1. TUMBLING WINDOWS (non-overlapping, fixed-size)
   ┌──────┐┌──────┐┌──────┐
   │ 1min ││ 1min ││ 1min │  → Fast detection (30s latency)
   └──────┘└──────┘└──────┘

   Aggregations: mean, p50, p95, p99, max, min, count
   Use: Real-time statistical detection (Z-score, MAD)

2. SLIDING WINDOWS (overlapping)
   ┌────────────────┐
       ┌────────────────┐
           ┌────────────────┐   → 5min window, 1min slide

   Use: Baseline computation (rolling mean, rolling std)
   Provides smoother baselines than tumbling windows

3. SESSION WINDOWS (gap-based)
   ┌──────────┐  ┌────────────────┐  ┌──┐
   │ activity │  │   activity     │  │  │
   └──────────┘  └────────────────┘  └──┘
   Gap: 5 min between events closes the window

   Use: Grouping anomaly events into incidents
   An anomaly burst that lasts 10 minutes = 1 incident`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Micro-Batching for ML Inference
                </h3>
                <p>
                  While statistical detection runs on every tumbling window output (event-at-a-time), ML
                  inference benefits from <strong>micro-batching</strong>. GPU inference is most efficient
                  when processing batches of 32-128 samples simultaneously, amortizing the GPU kernel launch
                  overhead across many inputs.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Micro-Batch Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Micro-Batch Strategy:

Flink Statistical Output → Kafka "anomaly-candidates" topic
                              ↓
ML Inference Service consumes in micro-batches:
  - Max batch size: 64 samples
  - Max wait time: 500ms
  - Whichever comes first triggers inference

Throughput math:
  - 100K candidates/sec ÷ 64 per batch = 1,562 batches/sec
  - Each batch: ~2ms GPU inference
  - GPU utilization: 1,562 * 2ms = 3.1s / sec → 3 GPUs needed
  - With 10 GPUs → 3x headroom for traffic spikes

Why micro-batch over streaming for ML?
  - GPU batch inference: 64 samples in 2ms = 32,000 samples/sec/GPU
  - GPU single inference: 1 sample in 0.5ms = 2,000 samples/sec/GPU
  - Batching gives 16x throughput improvement per GPU`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  State Management and Checkpointing
                </h3>
                <p>
                  Each of the 50M unique time series requires per-key state: rolling mean, standard deviation,
                  seasonal baseline, and recent window buffers. This state totals approximately 50GB and is
                  distributed across Flink TaskManagers.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State Type</th>
                        <th>Size per Series</th>
                        <th>Total (50M series)</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rolling Statistics</td>
                        <td>32 bytes</td>
                        <td><code>~1.6 GB</code></td>
                        <td>Mean, variance (Welford online algorithm), count</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Window Buffer</td>
                        <td>~500 bytes</td>
                        <td><code>~25 GB</code></td>
                        <td>Last 60 data points for MAD median calculation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seasonal Profile</td>
                        <td>~200 bytes</td>
                        <td><code>~10 GB</code></td>
                        <td>24-hour seasonal pattern (144 x 10-min buckets x 8 bytes each + metadata)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert State</td>
                        <td>~100 bytes</td>
                        <td><code>~5 GB</code></td>
                        <td>Last alert time, suppression expiry, consecutive anomaly count</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Checkpointing:</strong> Flink snapshots all state to{' '}
                  <TechTooltip techId="s3">S3</TechTooltip> every 60 seconds using its distributed snapshot
                  mechanism (Chandy-Lamport algorithm). If a TaskManager fails, it restores from the last
                  checkpoint and replays events from <TechTooltip techId="kafka">Kafka</TechTooltip> (which
                  retains data for 7 days). This provides exactly-once processing guarantees with a maximum
                  recovery time of ~90 seconds (60s checkpoint interval + 30s recovery).
                </p>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>State Backend Choice</strong>
                    <br />
                    For 50GB of state, we use Flink{"'"}s RocksDB state backend (not the in-memory HashMap backend).
                    RocksDB stores state on local SSD with an in-memory LRU cache. It handles state larger than
                    available memory by spilling to disk. The trade-off is slightly higher access latency (microseconds
                    vs nanoseconds), but this is negligible compared to the overall processing latency. The HashMap
                    backend would require 50GB of JVM heap per TaskManager, leading to GC pauses.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-DIMENSIONAL CORRELATION ============ */}
          <section id="multi-dimensional">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Multi-Dimensional Anomaly Correlation
                </h2>
                <p>
                  Raw anomaly detection produces thousands of anomaly events per minute. A single
                  infrastructure failure (e.g., a network switch going down) can trigger anomalies across
                  50 hosts, 200 metrics, and 10 services simultaneously. Without correlation, the on-call
                  engineer receives 200 separate alerts for what is fundamentally one incident. The
                  correlation engine reduces this noise by grouping related anomalies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Correlation Dimensions
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Correlation Logic</th>
                        <th>Example</th>
                        <th>Window</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temporal</td>
                        <td>Anomalies occurring within the same time window are grouped</td>
                        <td>CPU spike and memory spike on the same host within 2 minutes</td>
                        <td>5-minute sliding window</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Service Topology</td>
                        <td>Anomalies on services in the same dependency chain are grouped</td>
                        <td>Database latency spike causes API latency spike causes frontend errors</td>
                        <td>Service dependency graph lookup</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td>Anomalies on hosts sharing infrastructure (rack, AZ, region)</td>
                        <td>50 hosts on the same rack all show packet loss simultaneously</td>
                        <td>Infrastructure topology map</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment</td>
                        <td>Anomalies starting within 15 minutes of a deployment are tagged</td>
                        <td>Error rate spikes 3 minutes after a canary deploy on service-X</td>
                        <td>15-minute post-deploy window</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metric Family</td>
                        <td>Related metrics on the same resource are merged</td>
                        <td>CPU, memory, and disk I/O all spiking on the same host</td>
                        <td>Resource affinity rules</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Correlation Algorithm: Graph-Based Clustering
                </h3>
                <p>
                  We model anomaly correlation as a graph problem. Each anomaly event is a node. Edges
                  connect anomalies that share one or more correlation dimensions. Connected components
                  in this graph become <strong>incidents</strong>.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Correlation Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Graph-Based Anomaly Correlation:

1. RECEIVE anomaly event A(service=api, host=h1, metric=latency_p99, t=12:03)

2. QUERY recent anomalies within 5-minute window from Redis:
   - B(service=api, host=h1, metric=error_rate, t=12:02)
   - C(service=db, host=h5, metric=query_latency, t=12:01)
   - D(service=api, host=h2, metric=latency_p99, t=12:03)

3. COMPUTE edge weights:
   - A↔B: same_host(0.3) + same_service(0.3) + temporal(0.2) = 0.8 → CONNECTED
   - A↔C: dependency_chain(0.4) + temporal(0.2) = 0.6 → CONNECTED
   - A↔D: same_service(0.3) + same_metric(0.2) + temporal(0.3) = 0.8 → CONNECTED

4. FIND connected components:
   Incident I1 = {A, B, C, D}
   Root cause hypothesis: DB query latency (earliest anomaly C)

5. ASSIGN severity: max(individual severities) = P2
   Impact scope: 2 services, 3 hosts → escalate to P1

Result: 4 anomaly events → 1 incident → 1 alert`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  The correlation state is maintained in <TechTooltip techId="redis">Redis</TechTooltip> using
                  sorted sets keyed by time window. Each 5-minute window contains all active anomaly events.
                  When a new anomaly arrives, it queries the current window, computes edges to existing
                  anomalies, and either joins an existing incident or creates a new one. Expired windows are
                  garbage-collected automatically via Redis TTL.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Service Dependency Graph</strong>
                    <br />
                    The service topology is not hardcoded. It is <strong>automatically inferred</strong> from
                    distributed traces (OpenTelemetry). If service A calls service B 10,000 times per minute,
                    they are connected in the dependency graph. This graph is refreshed every hour and stored in
                    <TechTooltip techId="redis">Redis</TechTooltip> for fast lookup during correlation. When an
                    anomaly on service B is detected, the system immediately checks upstream callers (A) and
                    downstream dependencies for related anomalies.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ALERT ROUTING & NOISE REDUCTION ============ */}
          <section id="alert-routing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔔</span>
                  Alert Routing and Noise Reduction
                </h2>
                <p>
                  The alert pipeline is where detection results become actionable. This is the most
                  user-facing part of the system and the primary determinant of trust. If engineers
                  receive too many false alerts, they mute them and the system becomes useless. Our
                  target: <strong>fewer than 50 actionable alerts per team per day</strong> with a
                  false positive rate below 2%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Grouping Strategy
                </h3>
                <p>
                  After the correlation engine produces incidents, the alert grouper applies additional
                  rules to prevent alert storms:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Grouping Rules</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Alert Grouping Rules:

1. DEDUPLICATION (identical alert suppression)
   - Same service + same metric + same severity
   - Suppress duplicates for 15-minute window
   - Update existing alert with latest values instead

2. AGGREGATION (roll-up across hosts)
   - If >5 hosts in same service show same anomaly
   - Create ONE "cluster-wide" alert instead of N alerts
   - Body: "23/50 hosts in service-api showing latency spike"

3. HIERARCHY (parent absorbs children)
   - If infrastructure anomaly detected (AZ, rack)
   - Suppress all individual service alerts on affected infra
   - Create ONE infrastructure alert instead

4. COOLDOWN (post-incident quiet period)
   - After an incident is resolved, 30-min cooldown
   - Suppress low-severity alerts on the same service
   - Prevents alert flapping during recovery

Result: 10,000 raw anomalies/sec → ~50 alerts/day`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Severity Classification
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Severity</th>
                        <th>Criteria</th>
                        <th>Response SLA</th>
                        <th>Notification Channel</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>P1 - Critical</td>
                        <td>User-facing service down or error rate above 10%</td>
                        <td>5 minutes</td>
                        <td>PagerDuty (phone call) + Slack + Auto-incident</td>
                        <td>Checkout service returning 500s to 15% of users</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>P2 - High</td>
                        <td>Significant degradation, latency above 3x baseline</td>
                        <td>30 minutes</td>
                        <td>PagerDuty (SMS) + Slack</td>
                        <td>API latency p99 at 2s (normally 500ms)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>P3 - Medium</td>
                        <td>Non-critical degradation, capacity warnings</td>
                        <td>4 hours</td>
                        <td>Slack channel notification</td>
                        <td>Disk usage at 85% on batch processing cluster</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>P4 - Low</td>
                        <td>Informational anomalies, unusual but non-impacting</td>
                        <td>Next business day</td>
                        <td>Dashboard only (no push notification)</td>
                        <td>Unusual traffic pattern from a new region</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Suppression Rules
                </h3>
                <p>
                  Suppression rules are <strong>critical for reducing false positives</strong> from known
                  causes. Without suppression, every scheduled deployment, maintenance window, and known
                  batch job triggers unnecessary alerts.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Deployment Suppression:</strong> When a deploy event is ingested (from CI/CD
                    webhook), suppress low and medium severity alerts on that service for 15 minutes. Only
                    P1 alerts pass through. This prevents {"\""}expected{"\""} post-deploy fluctuations from paging.
                  </li>
                  <li>
                    <strong>Maintenance Window:</strong> Scheduled maintenance windows (entered via UI or API)
                    suppress all alerts for specified services during the window. Alerts are still recorded for
                    later analysis but no notifications are sent.
                  </li>
                  <li>
                    <strong>Recurring Pattern Suppression:</strong> If the same anomaly fires at the same time
                    every day (e.g., midnight batch job causes CPU spike), the system automatically learns this
                    pattern after 3 occurrences and suppresses future instances. Engineers can override this.
                  </li>
                  <li>
                    <strong>Flap Detection:</strong> If an alert fires and resolves more than 3 times within
                    30 minutes, it is marked as {"\""}flapping.{"\""} Only the initial alert and a summary
                    are sent. Flapping often indicates a threshold too close to normal operating range.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Alert Volume Reduction Pipeline</strong>
                    <br />
                    The full reduction funnel:
                    <br /><br />
                    <strong>10M metrics/sec</strong> → Statistical filter → <strong>10K anomalies/sec</strong> →
                    ML scoring → <strong>1K high-confidence/sec</strong> → Correlation → <strong>100 incidents/hour</strong> →
                    Dedup + Grouping → <strong>20 alerts/hour</strong> → Suppression → <strong>~50 alerts/day</strong>
                    <br /><br />
                    Each stage is independently tunable. If alert volume is too high, tighten the scoring threshold.
                    If incidents are being missed, loosen the statistical filter. The pipeline is designed for
                    incremental adjustment without rebuilding.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEEDBACK LOOP & MODEL ADAPTATION ============ */}
          <section id="feedback-loop">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Feedback Loop and Model Adaptation
                </h2>
                <p>
                  A static anomaly detection system degrades over time. Traffic grows, services are
                  refactored, new features change usage patterns, and seasonal events (Black Friday,
                  New Year) shift baselines. Without continuous adaptation, false positive rates climb
                  until engineers mute all alerts. The feedback loop ensures the system{' '}
                  <strong>learns and improves continuously</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  False Positive Handling
                </h3>
                <p>
                  When an engineer marks an alert as a false positive, the system must learn from it.
                  But the feedback signal is noisy: an engineer might mark a legitimate alert as FP because
                  they{"'"}re busy, or they might ignore an FP alert (no feedback at all). We handle this
                  with a multi-signal approach:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Feedback Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Feedback Signals (ordered by reliability):

1. EXPLICIT FEEDBACK (highest signal)
   - Engineer clicks "False Positive" / "True Positive" on alert
   - Stored with: alert_id, timestamp, user_id, label
   - Used directly for retraining

2. IMPLICIT FEEDBACK (medium signal)
   - Alert acknowledged within 5 min → likely true positive
   - Alert ignored for >30 min → possibly false positive
   - Incident created from alert → confirmed true positive
   - Alert immediately muted → likely false positive

3. OUTCOME CORRELATION (indirect signal)
   - Alert fired + service recovered without action → likely FP
   - Alert fired + rollback performed within 15 min → true positive
   - Alert fired + similar alert confirmed by another team → TP

Feedback Processing:
  feedback_events → Kafka → Feedback Processor → Actions:

  Action 1: Update per-metric threshold
    If FP on metric M: threshold[M] *= 1.05 (raise by 5%)
    If TP missed on M: threshold[M] *= 0.95 (lower by 5%)
    Bounded: never lower than 2.0 sigma, never higher than 5.0 sigma

  Action 2: Update model training set
    FP samples added to "normal" class for next retraining
    TP samples added to "anomaly" class
    Retraining triggered when 100+ new labels accumulated`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Online Learning and Model Updates
                </h3>
                <p>
                  Models must adapt to changing baselines without requiring manual retraining. We use a
                  two-track approach: <strong>continuous baseline updates</strong> for statistical methods
                  and <strong>scheduled retraining</strong> for ML models.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Adaptation Type</th>
                        <th>Frequency</th>
                        <th>Mechanism</th>
                        <th>Safeguards</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Baseline Drift</td>
                        <td>Continuous</td>
                        <td>Exponential moving average with decay factor 0.95 (5% weight on new data)</td>
                        <td>Drift rate capped at 10%/hour to prevent anomalies from corrupting baselines</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seasonal Profile</td>
                        <td>Daily</td>
                        <td>STL re-decomposition on trailing 14-day window</td>
                        <td>Holiday calendar exclusion, anomaly period exclusion from training data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Isolation Forest</td>
                        <td>Daily</td>
                        <td>Retrain on past 7 days of labeled normal data, deploy via canary</td>
                        <td>A/B test against current model for 2 hours before full rollout</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Autoencoder / LSTM</td>
                        <td>Weekly</td>
                        <td>Retrain on past 30 days, validate on held-out anomaly set</td>
                        <td>If F1-score drops below 0.85, abort deployment and alert ML team</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Threshold Tuning</td>
                        <td>On feedback</td>
                        <td>Incremental adjustment per feedback event (see above)</td>
                        <td>Min/max bounds, rate-limited to prevent oscillation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Zero-Downtime Model Deployment
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Model Deployment Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Model Deployment (Blue-Green with Shadow Testing):

Phase 1: SHADOW MODE (2 hours)
  ┌────────────────────┐
  │ Production Model A │ → Scores used for alerting
  │   (current)        │
  └────────────────────┘
  ┌────────────────────┐
  │ Candidate Model B  │ → Scores logged but NOT used for alerting
  │   (new)            │
  └────────────────────┘

  Both models receive identical input.
  Compare: FP rate, TP rate, latency, resource usage.

Phase 2: CANARY (4 hours)
  - Route 5% of traffic to Model B
  - Monitor alert quality metrics
  - If FP rate > 1.2x current → automatic rollback

Phase 3: FULL ROLLOUT
  - Gradually shift 5% → 25% → 50% → 100% over 4 hours
  - Model A kept warm for 24 hours (instant rollback)

Phase 4: CLEANUP
  - Model A archived to S3
  - Model B becomes the new production model`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Detection Accuracy Metrics</strong>
                    <br />
                    We track four key metrics for each model:
                    <br /><br />
                    <strong>Precision</strong> = TP / (TP + FP) — Of all alerts fired, what percentage were real? Target: above 95%
                    <br />
                    <strong>Recall</strong> = TP / (TP + FN) — Of all real incidents, what percentage did we catch? Target: above 95%
                    <br />
                    <strong>F1 Score</strong> = 2 * (Precision * Recall) / (Precision + Recall) — Harmonic mean. Target: above 0.90
                    <br />
                    <strong>MTTD</strong> (Mean Time to Detect) = average time from anomaly start to alert. Target: under 120 seconds
                    <br /><br />
                    These metrics are computed hourly on a sliding 7-day window and displayed on the system
                    health dashboard. If any metric degrades below threshold, the ML team is automatically notified.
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
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: {"\""}What would fail first if metric volume tripled?{"\""}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink State Size Explosion</td>
                        <td>New services onboarded create millions of new time series; high cardinality tags (request_id) cause state bloat</td>
                        <td>Cardinality limiter drops series above per-service cap. State TTL evicts inactive series after 24h. RocksDB spills to SSD.</td>
                        <td>Checkpointing takes longer than checkpoint interval, causing pipeline stall and detection gaps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Flink processing cannot keep up during incident storms (cascading failures generate 10x normal metric volume)</td>
                        <td>Auto-scale Flink TaskManagers. Priority queue: tier-1 service metrics processed first. Back-pressure propagation to slow producers if needed.</td>
                        <td>Detection latency exceeds 60s target. Ironically, the monitoring system degrades during the incidents it should be detecting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Inference Throughput</td>
                        <td>GPU capacity insufficient during anomaly storms when many metrics simultaneously flag for ML evaluation</td>
                        <td>Circuit breaker: if ML queue depth exceeds 10K, skip ML and rely on statistical scores only. Auto-scale GPU nodes. Batch size optimization.</td>
                        <td>ML inference latency spikes to 30s+. Anomaly scores arrive after the incident is already resolved (useless).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Exhaustion</td>
                        <td>Correlation state grows during prolonged incidents with thousands of concurrent anomaly events</td>
                        <td>Aggressive TTL (5 min) on correlation windows. LRU eviction. Fall back to time-only correlation (no graph) if memory exceeds 80%.</td>
                        <td>Redis OOM kills → correlation engine fails → 1000 individual alerts instead of 1 grouped incident.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Storm (Notification Overload)</td>
                        <td>A major outage triggers hundreds of correlated incidents simultaneously, overwhelming PagerDuty and Slack</td>
                        <td>Global rate limiter: max 10 P1 alerts per 5 minutes across all services. Subsequent alerts queued with digest summary. Escalation auto-triggers war room.</td>
                        <td>On-call engineer receives 200 phone calls in 10 minutes. PagerDuty rate limits your account. Slack channel becomes unreadable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time Series DB Write Amplification</td>
                        <td><TechTooltip techId="influxdb">InfluxDB</TechTooltip> compaction cannot keep up with 170TB/day ingestion</td>
                        <td>Pre-aggregation in Flink (store 1-min aggregates, not raw 1-sec data). Tiered retention: 1-min resolution for 7 days, 5-min for 30 days, 1-hour for 1 year. <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> for long-term analytical queries.</td>
                        <td>Write latency spikes, queries time out, dashboard becomes unusable during the exact moment engineers need it most.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the {"\""}monitoring the monitor{"\""} problem demonstrates deep operational
                    experience. Say: {"\""}The biggest risk is the anomaly detection system itself failing during
                    the incident it should be detecting. Here is how I design for graceful degradation...{"\""} This
                    signals you have operated systems in production, not just designed them on a whiteboard.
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
                  making the {"\""}right{"\""} choice — it is being able to <strong>articulate what you are giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It{"'"}s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid statistical + ML detection</td>
                        <td>Fast detection (stats) + complex pattern recognition (ML). Best of both worlds.</td>
                        <td>Two systems to maintain, potential for conflicting scores, higher operational complexity</td>
                        <td>Neither approach alone is sufficient. Stats miss multivariate anomalies; ML is too slow and expensive for all 10M metrics/sec. The hybrid is an engineering necessity, not a preference.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream processing over batch</td>
                        <td>Sub-minute detection latency. Issues caught before user impact.</td>
                        <td>Higher infrastructure cost, more complex debugging, exactly-once processing overhead</td>
                        <td>A 5-minute-old detection is useless for a service that crashes in 2 minutes. The latency requirement is non-negotiable for real-time monitoring. Cost is justified by preventing outage revenue loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggressive alert suppression</td>
                        <td>Fewer than 50 alerts/day. Engineers trust and act on every alert.</td>
                        <td>Risk of suppressing a genuine incident. Some real anomalies may be hidden by rules.</td>
                        <td>Alert fatigue is the number one cause of missed incidents (per Datadog incident reports). A suppressed true positive is bad; 500 false positives causing all alerts to be ignored is catastrophic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-aggregation in stream processor</td>
                        <td>170x storage reduction (1-min aggregates vs. 1-sec raw). Faster queries.</td>
                        <td>Loss of sub-minute granularity in historical analysis. Cannot retroactively detect 5-second anomalies in old data.</td>
                        <td>Real-time detection operates on raw data (no loss). Only historical storage is aggregated. 99% of historical queries need minute-level granularity at most. The 170x storage savings is worth the trade-off.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink over Spark Streaming</td>
                        <td>True event-at-a-time processing, lower latency, native watermark handling</td>
                        <td>Smaller community than Spark, fewer ML library integrations, steeper learning curve</td>
                        <td>For anomaly detection, the latency difference matters. Spark{"'"}s micro-batch minimum of ~100ms adds up when chained with windowing. Flink{"'"}s event-driven model gives consistent sub-second statistical detection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-metric adaptive thresholds over global thresholds</td>
                        <td>Each metric gets a threshold tuned to its own variance. Far fewer false positives.</td>
                        <td>50M thresholds to maintain. Threshold drift can silently make the system less sensitive.</td>
                        <td>A global threshold of 3-sigma would fire constantly on high-variance metrics and never fire on low-variance ones. Per-metric thresholds are essential for production quality. Drift is mitigated by bounds and monitoring.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cold Start Problem</strong>
                    <br />
                    When a new service is onboarded or a new metric appears, there is no historical baseline.
                    Statistical methods default to very wide thresholds (5-sigma) for the first 24 hours,
                    gradually tightening as data accumulates. ML models skip new metrics entirely until 7 days
                    of data is available. During cold start, we rely on <strong>static thresholds</strong> set
                    by the service owner (e.g., {"\""}error rate above 5% is always bad{"\""}).
                    <br /><br />
                    This is a deliberate trade-off: we accept lower detection quality for new services in
                    exchange for avoiding a flood of false positives on data we do not yet understand.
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
                  <li><span>1.</span>{"\""}Robust Anomaly Detection for Real-World Systems{"\""} - Netflix Technology Blog</li>
                  <li><span>2.</span>{"\""}Outlier Detection for Temporal Data{"\""} by Gupta et al. (ACM Computing Surveys) — Comprehensive taxonomy of temporal anomaly detection methods</li>
                  <li><span>3.</span>{"\""}Isolation Forest{"\""} by Liu, Ting, and Zhou (ICDM 2008) — Original paper introducing the algorithm</li>
                  <li><span>4.</span>{"\""}Designing Data-Intensive Applications{"\""} by Martin Kleppmann — Chapters 11-12 on stream processing</li>
                  <li><span>5.</span>{"\""}Anomaly Detection at Scale{"\""} - Datadog Engineering Blog — Production anomaly detection architecture</li>
                  <li><span>6.</span>{"\""}RAD — Outlier Detection on Big Data{"\""} by Amazon — Scalable anomaly detection at AWS</li>
                  <li><span>7.</span>{"\""}Time Series Anomaly Detection Service at Microsoft{"\""} — Azure Smart Detector architecture</li>
                  <li><span>8.</span>{"\""}STL: A Seasonal-Trend Decomposition{"\""} by Cleveland et al. (Journal of Official Statistics) — Foundation for seasonal anomaly detection</li>
                  <li><span>9.</span>{"\""}Stream Processing with Apache Flink{"\""} by Hueske and Kalavri (O{"'"}Reilly) — Stateful stream processing patterns</li>
                  <li><span>10.</span>{"\""}Practical Machine Learning for Streaming Data{"\""} by Bifet et al. — Online learning algorithms for evolving data streams</li>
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
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'influxdb', name: 'InfluxDB', icon: '🕐' },
                    { id: 'clickhouse', name: 'ClickHouse', icon: '🏠' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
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

export default AnomalyDetection;
