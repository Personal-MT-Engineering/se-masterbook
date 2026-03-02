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
  { id: 'metrics-collection', label: 'Metrics Collection & Agents' },
  { id: 'timeseries-storage', label: 'Time-Series Storage Engine' },
  { id: 'query-engine', label: 'Query Engine & Dashboards' },
  { id: 'alerting-pipeline', label: 'Alerting Pipeline' },
  { id: 'log-trace-correlation', label: 'Log & Trace Correlation' },
  { id: 'multi-tenant', label: 'Multi-Tenant Data Isolation' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MonitoringAlertingSystem() {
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
            <h1 className="problem-detail__title">Design a Monitoring & Alerting System (like Datadog)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Datadog, Splunk, New Relic, Grafana Labs, PagerDuty</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--devops">DevOps</span>
              <span className="tag tag--monitoring">Monitoring</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--data-engineering">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a scalable infrastructure monitoring, metrics collection, and alerting platform</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ metrics/sec ingestion, 100K+ hosts, petabytes of time-series data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">High-cardinality metrics, time-series compression, sub-30s alert latency, multi-tenancy</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, ClickHouse, InfluxDB, Prometheus, Flink, Elasticsearch, Redis</span>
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
                  A monitoring and alerting system is the nervous system of modern infrastructure. It continuously
                  collects metrics, logs, and traces from every server, container, application, and network device,
                  stores them efficiently for querying, and triggers alerts when something goes wrong. Platforms
                  like <TechTooltip techId="datadog">Datadog</TechTooltip>, Splunk, New Relic, and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> have become essential for any organization
                  operating at scale.
                </p>
                <p>
                  Datadog, founded in 2010, processes over <strong>10 trillion data points per day</strong> across
                  metrics, logs, and traces. It monitors infrastructure for companies running hundreds of thousands
                  of hosts, collecting data from every layer of the stack: hardware, OS, containers, applications,
                  and business KPIs. As of 2025, Datadog serves over 27,000 customers with annual revenue exceeding $2 billion.
                </p>
                <p>
                  Designing a monitoring system tests your ability to handle extreme write throughput with
                  time-series data, build efficient compression and retention strategies, design real-time
                  alerting pipelines, and maintain strict multi-tenant data isolation. It combines challenges
                  from data engineering, stream processing, and distributed systems.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Monitoring systems are write-heavy by nature (thousands of agents pushing data continuously,
                    but only a handful of engineers reading dashboards at any time). This fundamental asymmetry
                    drives every architectural decision. Start by establishing this with your interviewer.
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
                  mental model a senior engineer follows when designing an observability platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  A monitoring system, stripped to its essence, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Collect:</strong> Agents on every host continuously gather metrics (CPU, memory, disk, network), application metrics (request rate, error rate, latency), and custom business metrics.</li>
                  <li><strong>Store:</strong> Ingest millions of time-stamped data points per second into a storage engine optimized for time-series access patterns.</li>
                  <li><strong>Query:</strong> Engineers build dashboards that query across thousands of hosts, aggregating and downsampling data in real time.</li>
                  <li><strong>Alert:</strong> Continuously evaluate rules against incoming data and notify on-call engineers within seconds when thresholds are breached or anomalies detected.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>write-heavy asymmetry</strong>. A fleet of 100,000 hosts,
                  each reporting 200 metrics every 10 seconds, produces 2 million data points per second. But only
                  a few hundred engineers query dashboards at any given time. The write-to-read ratio can exceed 1000:1.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you open with "This is fundamentally a write-heavy system with time-series access patterns,
                    so the storage engine and ingestion pipeline are the hardest problems," the interviewer knows
                    you understand the domain. Most candidates focus on dashboards. Senior engineers focus on the
                    data pipeline.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Rank sub-problems by difficulty to allocate design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-Series Storage Engine</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must ingest millions of data points/sec with sub-second write latency. Data grows unboundedly. Compression, downsampling, and retention policies are critical for cost control. No off-the-shelf database solves this without careful tuning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alerting Pipeline</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must evaluate 100K+ alert rules against streaming data within 30 seconds. Requires anomaly detection, deduplication, escalation routing, and zero false-negative tolerance. A missed alert during an outage is catastrophic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Cardinality Metrics</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>When tags have millions of unique values (e.g., user_id, container_id), the number of unique time series explodes combinatorially. Storage and query performance degrade rapidly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Tenant Isolation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>One tenant's burst of metrics must not degrade another tenant's query latency. Requires resource quotas, admission control, and data isolation at the storage level.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dashboard Rendering</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood front-end problem. The hard part is the query engine behind it, not the rendering itself.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The time-series storage engine and alerting pipeline are where 70%
                  of the design effort should go. These are the components that determine whether the system
                  works at scale or collapses under data volume.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M+ metrics/sec ingestion</strong> — No single database node handles this. We need
                    a distributed write-ahead log (<TechTooltip techId="kafka">Kafka</TechTooltip>) as a buffer
                    and a horizontally scalable TSDB behind it.
                  </li>
                  <li>
                    <strong>500TB+ of raw time-series data per month</strong> — Without 10-15x compression and
                    aggressive downsampling, storage costs alone would exceed $500K/month. Compression is not
                    optional; it is existential.
                  </li>
                  <li>
                    <strong>Sub-second query latency on dashboards</strong> — Scanning 500TB for a 24-hour graph
                    is impossible in real time. Pre-aggregated rollups and columnar storage are mandatory.
                  </li>
                  <li>
                    <strong>Less than 30 seconds from metric anomaly to alert notification</strong> — Alert evaluation cannot
                    batch over long windows. Stream processing (<TechTooltip techId="flink">Flink</TechTooltip>)
                    is required for continuous evaluation.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Principle</strong>
                    Every technology choice answers: "Why this and not something simpler?" We use a columnar
                    TSDB like <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> instead of PostgreSQL not
                    because it is "better," but because PostgreSQL cannot compress time-series data 10x, scan
                    billions of rows in milliseconds, or handle 10M inserts/sec. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  With constraints identified, we evaluate architecture options:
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
                        <td>Ingestion, storage, query, and alerting have vastly different resource profiles. Ingestion is CPU-bound (parsing, validation), storage is I/O-bound (disk writes), queries are memory-bound (aggregation), and alerting is latency-critical. Coupling them means one bottleneck cascades to all.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Separating batch and stream processing adds complexity with two code paths. Modern stream processors like Flink can handle both real-time and historical reprocessing, making a pure lambda architecture unnecessary.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Architecture</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Data flows linearly: Collect, Buffer, Process, Store, Query, Alert. Each stage scales independently. Kafka decouples producers from consumers. Stream processors handle real-time aggregation. TSDBs handle storage. This maps perfectly to monitoring data flow.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The pipeline architecture is chosen because monitoring data has a
                  natural linear flow: data enters from agents, gets buffered, processed, stored, and then queried.
                  Each stage has different scaling needs. The ingestion layer needs thousands of lightweight receivers.
                  The storage layer needs disk-optimized nodes. The query layer needs high-memory nodes. The alerting
                  layer needs low-latency stream processors. A pipeline lets each stage scale to its own requirements.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The design process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the data pipeline from agents to dashboards. Identify each stage, its inputs, outputs, and the technology that powers it. This gives the interviewer the mental map.',
                    },
                    {
                      title: 'Deep-Dive: Time-Series Storage Engine',
                      desc: 'Design the compression scheme (delta-of-delta, XOR encoding), downsampling strategy (1s to 10s to 1m to 1h), and retention policies. This is where you prove depth on the hardest problem.',
                    },
                    {
                      title: 'Deep-Dive: Alerting Pipeline',
                      desc: 'Design the evaluation engine (threshold, anomaly detection, composite alerts), routing logic (escalation, silencing, deduplication), and latency guarantees. This is where reliability matters most.',
                    },
                    {
                      title: 'Data Model & Query Patterns',
                      desc: 'Define how metrics are tagged, how time series are identified, and how queries aggregate across dimensions. The access pattern drives the storage schema.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Do the storage costs add up? Can the Kafka cluster handle 10M messages/sec? Does the TSDB cluster have enough disk IOPS? Numbers catch wishful thinking.',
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
                    Many candidates focus on dashboard UI or notification channels. These are commoditized problems.
                    The differentiator in a monitoring system design is the storage engine and the alerting pipeline.
                    Spend 70% of your time there. Dashboards and notifications can be covered in 2 minutes.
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
                      <li>Collect infrastructure metrics (CPU, memory, disk, network) from agents on every host</li>
                      <li>Collect application metrics (custom counters, gauges, histograms, distributions)</li>
                      <li>Ingest, index, and search structured logs from applications</li>
                      <li>Collect distributed traces for request-level observability</li>
                      <li>Store time-series data with configurable retention (7 days to 15 months)</li>
                      <li>Support dashboards with real-time and historical visualization</li>
                      <li>Evaluate alert rules (threshold, anomaly detection, composite) on streaming data</li>
                      <li>Route alerts to notification channels (PagerDuty, Slack, email, webhook)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime - the monitoring system cannot be the thing that is down)</li>
                      <li>Write throughput: 10M+ data points per second sustained</li>
                      <li>Alert latency: less than 30 seconds from metric anomaly to notification</li>
                      <li>Dashboard query latency: less than 2 seconds for 24-hour queries over 1000 hosts</li>
                      <li>Storage efficiency: 10-15x compression ratio on time-series data</li>
                      <li>Multi-tenant isolation: one customer's data or load must not affect another</li>
                      <li>Durable: no data loss even during partial infrastructure failures</li>
                      <li>Horizontally scalable: adding more hosts should not require architecture changes</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Alert latency less than 30 seconds"</strong> — This single requirement eliminates batch
                    processing for alert evaluation. We cannot wait for a MapReduce job to finish. We need stream
                    processing that evaluates rules continuously against the data as it arrives. This is why we
                    use <TechTooltip techId="flink">Apache Flink</TechTooltip> instead of{' '}
                    <TechTooltip techId="spark">Spark</TechTooltip> batch jobs.
                    <br /><br />
                    <strong>"99.99% availability for the monitoring system itself"</strong> — This is a paradox:
                    the system that tells you when things are broken cannot itself be broken. Every component must
                    have redundancy and graceful degradation. If the TSDB is overwhelmed, agents must buffer locally
                    and retry. If the alerting pipeline lags, a separate watchdog must detect and escalate.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core monitoring pipeline: metrics collection, time-series
                    storage, dashboarding, and alerting. We will cover log and trace correlation at a high level
                    but will not deep-dive into APM (Application Performance Monitoring) code-level profiling
                    or synthetic monitoring.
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
                  Back-of-the-envelope calculations are <strong>the mechanism by which we eliminate technology
                  options</strong>. Each number below directly disqualifies certain approaches and forces specific
                  technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K</div>
                    <div className="estimation-card__label">Monitored Hosts</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Metrics/Sec Ingested</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500TB</div>
                    <div className="estimation-card__label">Raw Data/Month</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;30s</div>
                    <div className="estimation-card__label">Alert Latency Target</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metrics per Host</td>
                        <td>200 system + 100 app + 50 custom</td>
                        <td><code>~350 metrics</code></td>
                        <td>Each metric is a unique time series. With 100K hosts, that is 35M unique time series.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Rate</td>
                        <td>100K hosts x 350 metrics / 10s interval</td>
                        <td><code>~3.5M/sec avg</code></td>
                        <td>Peak at 3x (deployments, auto-scaling bursts): ~10M/sec. Single-node databases cannot handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data per Day</td>
                        <td>10M/sec x 86,400s x 50 bytes/point</td>
                        <td><code>~43 TB/day</code></td>
                        <td>At 10x compression, storage drops to ~4.3 TB/day. Without compression, costs are prohibitive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monthly Storage (Compressed)</td>
                        <td>4.3 TB/day x 30 days</td>
                        <td><code>~130 TB/month</code></td>
                        <td>With 15-month retention: ~2 PB total. Older data must be downsampled to reduce footprint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Rules</td>
                        <td>100K hosts x avg 5 alerts/host + 50K custom</td>
                        <td><code>~550K rules</code></td>
                        <td>Each rule must be evaluated every 10-30 seconds. That is 18K-55K evaluations per second.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dashboard Queries</td>
                        <td>1000 concurrent users x 10 panels x 2 refreshes/min</td>
                        <td><code>~333 QPS</code></td>
                        <td>Low QPS, but each query may scan billions of data points. Columnar storage with pre-aggregation is essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Throughput</td>
                        <td>10M msgs/sec x 200 bytes avg</td>
                        <td><code>~2 GB/sec</code></td>
                        <td>Requires a 50+ broker Kafka cluster with partitioned topics. Network is the bottleneck, not CPU.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy System</strong>
                    The write-to-read ratio exceeds <strong>1000:1</strong>. This is the opposite of Instagram
                    (50:1 read-heavy). A monitoring system must optimize for write throughput above all else.
                    This is why we use append-only time-series storage with write-ahead logs instead of
                    B-tree-based relational databases. Every byte of overhead on the write path is multiplied
                    by 10 million per second.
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
                      title: 'Why Lightweight Agents on Every Host?',
                      desc: 'Constraint: We need 350 metrics every 10 seconds from 100K hosts. A pull-based system (like vanilla Prometheus) would require 100K scrape targets from a central server — 10K connections per second just for collection. At scale, the collector becomes the bottleneck. Agents push data, distributing the work. Each agent uses <5MB RAM and <0.5% CPU, making it acceptable even on small instances.',
                    },
                    {
                      title: 'Why Kafka as the Ingestion Buffer?',
                      desc: 'Constraint: 10M metrics/sec, and downstream consumers (TSDB, alerting engine) may have variable throughput. Without a buffer, a slow consumer blocks ingestion — meaning agents start dropping data. Kafka absorbs bursts (up to 10x sustained rate), provides replay capability (if a consumer crashes, it can re-read from Kafka), and decouples producers from consumers. The 7-day retention in Kafka means we can replay an entire week of data if a storage corruption occurs.',
                    },
                    {
                      title: 'Why a Stream Processor for Alerting?',
                      desc: 'Constraint: Alert latency <30 seconds. A batch job that runs every minute would already violate this. A stream processor (Flink) evaluates alert rules continuously as data flows through. It maintains sliding windows, computes aggregations (avg over 5 min, percentile over 1 hour), and triggers alerts the moment a condition is met. Flink\'s exactly-once semantics ensure no alert is missed even during rebalancing.',
                    },
                    {
                      title: 'Why a Specialized TSDB (not PostgreSQL)?',
                      desc: 'Constraint: 10M writes/sec, 10x compression needed, time-range scans over billions of rows in milliseconds. PostgreSQL uses row-based storage — every query reads entire rows even if you only need the timestamp and value columns. A columnar TSDB stores each column contiguously, enabling vectorized scans that process billions of values in seconds. Time-series compression (delta-of-delta for timestamps, XOR for values) achieves 10-15x compression ratios impossible in general-purpose databases.',
                    },
                    {
                      title: 'Why Elasticsearch for Logs (not the TSDB)?',
                      desc: 'Constraint: Logs are unstructured text requiring full-text search ("find all log lines containing \'NullPointerException\' from service X in the last hour"). TSDBs are optimized for numerical time-series data, not text search. Elasticsearch uses inverted indexes that map words to documents, enabling sub-second full-text search across billions of log lines. However, Elasticsearch is expensive at scale, so logs have shorter retention (30 days) than metrics (15 months).',
                    },
                    {
                      title: 'Why Redis for Alert State?',
                      desc: 'Constraint: Alert evaluation must be stateful (tracking whether an alert is already firing, when it last triggered, how many times it has fired in the last hour for rate limiting). This state must be accessed with <1ms latency and survive consumer restarts. Redis provides in-memory key-value storage with persistence (RDB snapshots + AOF). A Redis Cluster with 6 nodes handles the ~550K alert state entries with sub-millisecond reads.',
                    },
                    {
                      title: 'Why a Separate Query Engine?',
                      desc: 'Constraint: Dashboard queries can be expensive (scanning a week of data across 1000 hosts). Running heavy queries directly against the TSDB risks starving the write path. A separate query engine acts as a read replica/cache layer that handles query parsing, plan optimization, caching, and fan-out across TSDB shards. It also provides a unified query language (like PromQL or Datadog\'s query syntax) across metrics, logs, and traces.',
                    },
                    {
                      title: 'Why Downsampling and Tiered Storage?',
                      desc: 'Constraint: 15-month retention at full resolution (10-second intervals) would require ~24 PB of storage at $23/TB/month = $552K/month. By downsampling older data (10s intervals for last 7 days, 1-minute intervals for 30 days, 1-hour intervals for 15 months), storage drops to ~500 TB. Older data is moved to cheaper object storage (S3 at $5/TB/month). This 80% cost reduction makes long retention economically viable.',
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
                    Notice that we did not start with "let us use Kafka and ClickHouse." We started with
                    constraints (write throughput, compression needs, query latency, alert latency) and derived
                    the technology choices. This is the difference between a junior engineer who lists technologies
                    and a senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, here is how they connect. The system follows a
                  <strong> pipeline architecture</strong> where data flows linearly from collection to storage to
                  querying and alerting. Each stage is independently scalable and connected via{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> for decoupling.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, margin: '0 auto', display: 'block' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <linearGradient id="agentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="kafkaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="processGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="storageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="queryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="alertGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>

                    {/* Row 1: Data Sources */}
                    <rect x="30" y="20" width="140" height="60" rx="8" fill="url(#agentGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="100" y="45" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Host Agents</text>
                    <text x="100" y="62" textAnchor="middle" fill="#94a3b8" fontSize="9">(100K hosts)</text>

                    <rect x="200" y="20" width="140" height="60" rx="8" fill="url(#agentGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="270" y="45" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">App SDKs</text>
                    <text x="270" y="62" textAnchor="middle" fill="#94a3b8" fontSize="9">(custom metrics)</text>

                    <rect x="370" y="20" width="140" height="60" rx="8" fill="url(#agentGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="440" y="45" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Log Shippers</text>
                    <text x="440" y="62" textAnchor="middle" fill="#94a3b8" fontSize="9">(Fluentd, Vector)</text>

                    <rect x="540" y="20" width="140" height="60" rx="8" fill="url(#agentGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="610" y="45" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Trace Agents</text>
                    <text x="610" y="62" textAnchor="middle" fill="#94a3b8" fontSize="9">(OpenTelemetry)</text>

                    {/* Arrows from sources to collectors */}
                    <line x1="100" y1="80" x2="100" y2="130" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="270" y1="80" x2="270" y2="130" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="440" y1="80" x2="440" y2="130" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="610" y1="80" x2="610" y2="130" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 2: Collector Layer */}
                    <rect x="30" y="130" width="660" height="60" rx="8" fill="url(#kafkaGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="360" y="155" textAnchor="middle" fill="#f59e0b" fontSize="13" fontWeight="700">Collector / Intake Gateway</text>
                    <text x="360" y="175" textAnchor="middle" fill="#94a3b8" fontSize="10">Validation, Tag Enrichment, Rate Limiting, Protocol Translation (gRPC, HTTP, StatsD)</text>

                    {/* Arrow from collector to Kafka */}
                    <line x1="360" y1="190" x2="360" y2="240" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 3: Kafka */}
                    <rect x="30" y="240" width="660" height="60" rx="8" fill="url(#kafkaGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="360" y="265" textAnchor="middle" fill="#f59e0b" fontSize="13" fontWeight="700">Apache Kafka (Ingestion Buffer)</text>
                    <text x="360" y="283" textAnchor="middle" fill="#94a3b8" fontSize="10">Topics: metrics-raw, logs-raw, traces-raw | 50+ brokers, 7-day retention, 10M msgs/sec</text>

                    {/* Arrows from Kafka to stream processor and storage */}
                    <line x1="250" y1="300" x2="250" y2="360" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="500" y1="300" x2="500" y2="360" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 4: Stream Processor + TSDB Writer */}
                    <rect x="100" y="360" width="280" height="60" rx="8" fill="url(#processGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="240" y="385" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="700">Stream Processor (Flink)</text>
                    <text x="240" y="402" textAnchor="middle" fill="#94a3b8" fontSize="9">Alert Evaluation, Pre-Aggregation, Downsampling</text>

                    <rect x="410" y="360" width="280" height="60" rx="8" fill="url(#processGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="550" y="385" textAnchor="middle" fill="#8b5cf6" fontSize="12" fontWeight="700">Storage Writers</text>
                    <text x="550" y="402" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch Inserts, Compression, Partitioning</text>

                    {/* Arrows from processors to storage */}
                    <line x1="550" y1="420" x2="550" y2="480" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="240" y1="420" x2="240" y2="540" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 5: Storage Layer */}
                    <rect x="370" y="480" width="160" height="55" rx="8" fill="url(#storageGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="502" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700">TSDB</text>
                    <text x="450" y="520" textAnchor="middle" fill="#94a3b8" fontSize="9">ClickHouse / InfluxDB</text>

                    <rect x="560" y="480" width="160" height="55" rx="8" fill="url(#storageGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="640" y="502" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700">Search Index</text>
                    <text x="640" y="520" textAnchor="middle" fill="#94a3b8" fontSize="9">Elasticsearch (Logs)</text>

                    <rect x="750" y="480" width="140" height="55" rx="8" fill="url(#storageGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="820" y="502" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700">Object Store</text>
                    <text x="820" y="520" textAnchor="middle" fill="#94a3b8" fontSize="9">S3 (Cold Tier)</text>

                    {/* Metadata Store */}
                    <rect x="750" y="360" width="140" height="55" rx="8" fill="url(#storageGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="820" y="382" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="700">Metadata Store</text>
                    <text x="820" y="400" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL</text>

                    {/* Arrows from TSDB to Query Engine */}
                    <line x1="450" y1="535" x2="450" y2="590" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="640" y1="535" x2="550" y2="590" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 6: Query Engine */}
                    <rect x="340" y="590" width="280" height="55" rx="8" fill="url(#queryGrad)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="480" y="612" textAnchor="middle" fill="#ec4899" fontSize="12" fontWeight="700">Query Engine</text>
                    <text x="480" y="630" textAnchor="middle" fill="#94a3b8" fontSize="9">Query Parsing, Optimization, Caching, Fan-out</text>

                    {/* Arrow from Query Engine to Dashboards */}
                    <line x1="480" y1="645" x2="480" y2="680" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 7: Dashboards */}
                    <rect x="380" y="680" width="200" height="35" rx="6" fill="url(#queryGrad)" stroke="#ec4899" strokeWidth="1" />
                    <text x="480" y="702" textAnchor="middle" fill="#ec4899" fontSize="11" fontWeight="600">Dashboards & API</text>

                    {/* Alert Manager - right side */}
                    <rect x="100" y="540" width="200" height="55" rx="8" fill="url(#alertGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="200" y="562" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="700">Alert Manager</text>
                    <text x="200" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">Dedup, Silencing, Escalation</text>

                    {/* Alert State (Redis) */}
                    <rect x="30" y="460" width="130" height="50" rx="8" fill="url(#alertGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="95" y="482" textAnchor="middle" fill="#ef4444" fontSize="10" fontWeight="700">Alert State</text>
                    <text x="95" y="498" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis Cluster</text>

                    {/* Arrow from Flink to Alert Manager */}
                    <line x1="200" y1="540" x2="200" y2="540" stroke="#60a5fa" strokeWidth="1.5" />

                    {/* Arrow from Alert State to Alert Manager */}
                    <line x1="95" y1="510" x2="155" y2="540" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Arrow from Alert Manager to Notifications */}
                    <line x1="200" y1="595" x2="200" y2="640" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Notification Channels */}
                    <rect x="60" y="640" width="80" height="35" rx="6" fill="url(#alertGrad)" stroke="#ef4444" strokeWidth="1" />
                    <text x="100" y="662" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">PagerDuty</text>

                    <rect x="150" y="640" width="70" height="35" rx="6" fill="url(#alertGrad)" stroke="#ef4444" strokeWidth="1" />
                    <text x="185" y="662" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">Slack</text>

                    <rect x="230" y="640" width="70" height="35" rx="6" fill="url(#alertGrad)" stroke="#ef4444" strokeWidth="1" />
                    <text x="265" y="662" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">Webhook</text>

                    {/* Connecting lines for notification channels */}
                    <line x1="160" y1="595" x2="100" y2="640" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" />
                    <line x1="200" y1="595" x2="185" y2="640" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" />
                    <line x1="240" y1="595" x2="265" y2="640" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" />

                    {/* Metadata connections */}
                    <line x1="750" y1="387" x2="690" y2="387" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,4" markerEnd="url(#arrowhead)" />
                    <line x1="820" y1="415" x2="820" y2="480" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4,4" markerEnd="url(#arrowhead)" />

                    {/* Labels */}
                    <text x="920" y="395" fill="#64748b" fontSize="9" fontStyle="italic">tenant configs,</text>
                    <text x="920" y="408" fill="#64748b" fontSize="9" fontStyle="italic">alert rules,</text>
                    <text x="920" y="421" fill="#64748b" fontSize="9" fontStyle="italic">dashboard defs</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Collection Layer (Agents & SDKs)',
                      desc: 'Lightweight agents deployed on every host collect system metrics (CPU, memory, disk I/O, network). Application SDKs emit custom business metrics. Log shippers (Fluentd, Vector) forward structured logs. OpenTelemetry agents collect distributed traces. All data is pushed to the Collector Gateway via gRPC or HTTP. Why push over pull? At 100K hosts, pull-based scraping creates a central bottleneck. Push distributes the work to agents.',
                    },
                    {
                      title: 'Intake Gateway (Collector)',
                      desc: 'A horizontally scalable fleet of stateless intake servers. They validate data format, enrich with host tags (region, availability zone, team), enforce per-tenant rate limits, and translate protocols (StatsD UDP, Prometheus exposition format, OTLP gRPC) into a unified internal format. Why a gateway instead of direct-to-Kafka? Protocol translation, validation, and rate limiting must happen before data enters the pipeline. Garbage-in means garbage-out for alerting.',
                    },
                    {
                      title: 'Buffering Layer (Kafka)',
                      desc: 'Kafka acts as the central nervous system. Three topic families: metrics-raw, logs-raw, traces-raw. Kafka decouples ingestion speed from processing speed. During traffic spikes (deployments, incident response), Kafka absorbs the burst while downstream consumers catch up. Why Kafka over RabbitMQ? Kafka provides ordered, durable, replayable logs. RabbitMQ deletes messages after consumption — Kafka retains them for 7 days, enabling re-processing after bugs or storage failures.',
                    },
                    {
                      title: 'Processing Layer (Flink + Writers)',
                      desc: 'Two parallel consumers: (1) Flink stream processors evaluate alert rules in real time, compute pre-aggregations (5-min rollups, percentiles), and detect anomalies. (2) Storage writers batch data points (1000-point micro-batches every 100ms) and write to the TSDB and search index. Why Flink over Spark Streaming? Flink provides true event-time processing with exactly-once semantics and sub-second latency. Spark micro-batching adds 1-5 second overhead per batch.',
                    },
                    {
                      title: 'Storage Layer (TSDB + Search + Object Store)',
                      desc: 'Polyglot persistence. TSDB (ClickHouse or InfluxDB) for numerical time-series with columnar compression. Elasticsearch for full-text log search. S3 for cold-tier archival. PostgreSQL for metadata (tenant configs, alert rules, dashboard definitions). Each store is optimized for its access pattern. Why three stores? Because no single database excels at columnar time-series scans, full-text search, and cheap archival simultaneously.',
                    },
                    {
                      title: 'Query & Presentation Layer',
                      desc: 'The query engine parses monitoring-specific query languages (PromQL-like syntax), optimizes query plans (pushing filters down to storage), caches results (many dashboard panels show the same time range), and fans out across TSDB shards. Dashboards render time-series charts, heatmaps, and tables. The query engine shields the storage layer from expensive ad-hoc queries via query cost estimation and timeout enforcement.',
                    },
                    {
                      title: 'Alerting Layer (Alert Manager + Notifications)',
                      desc: 'The alert manager receives triggered alerts from Flink, deduplicates them (same alert on 100 hosts becomes one notification), applies silencing rules (suppress during maintenance windows), routes via escalation policies (first page the on-call, then the team lead after 15 min), and dispatches to channels (PagerDuty, Slack, email, webhook). Redis stores alert state for fast lookup of firing alerts and cooldown periods.',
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

          {/* ============ METRICS COLLECTION & AGENT ARCHITECTURE ============ */}
          <section id="metrics-collection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Metrics Collection & Agent Architecture
                </h2>
                <p>
                  The agent is the most widely deployed component in the system — one instance per monitored
                  host. Its design must balance comprehensiveness (collect everything) with resource efficiency
                  (use almost nothing). At 100K hosts, even a 1% CPU overhead per agent represents 1,000
                  wasted CPU cores across the fleet.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Agent Internal Architecture
                </h3>
                <p>
                  The agent runs as a single binary (written in Go for small footprint and cross-platform support)
                  with a modular check system:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Agent Architecture (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Agent Binary (<5MB RAM, <0.5% CPU)
├── Check Scheduler (goroutine pool)
│   ├── System Checks (every 10s)
│   │   ├── cpu.percent, cpu.iowait, cpu.steal
│   │   ├── memory.used, memory.available, memory.swap
│   │   ├── disk.read_bytes, disk.write_bytes, disk.iops
│   │   └── network.bytes_in, network.bytes_out, network.errors
│   ├── Integration Checks (every 15-30s)
│   │   ├── nginx.requests, nginx.active_connections
│   │   ├── postgresql.connections, postgresql.query_time
│   │   └── redis.memory_used, redis.keyspace_hits
│   └── Custom Checks (user-defined intervals)
│       └── app.orders_processed, app.payment_latency
├── Local Aggregator
│   ├── Pre-aggregation (combine identical tags)
│   ├── Histogram computation (p50, p95, p99)
│   └── Rate computation (per-second derivatives)
├── Local Buffer (ring buffer, 4MB)
│   └── Survives network partitions for ~10 min
├── Forwarder (gRPC to Collector Gateway)
│   ├── Batching (1000 points or 1 second, whichever first)
│   ├── Compression (zstd, ~5x reduction)
│   ├── Retry with exponential backoff
│   └── TLS mutual authentication
└── Health Reporter
    └── agent.running, agent.check_latency (meta-monitoring)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Metric Data Model
                </h3>
                <p>
                  Every data point in the system follows a universal schema. The data model determines
                  query flexibility, storage efficiency, and cardinality management:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Metric Data Point)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "metric": "system.cpu.percent",
  "type": "gauge",
  "timestamp": 1708099200,
  "value": 73.5,
  "tags": {
    "host": "web-prod-us-east-042",
    "region": "us-east-1",
    "az": "us-east-1a",
    "service": "api-gateway",
    "team": "platform",
    "env": "production",
    "instance_type": "c5.2xlarge"
  },
  "tenant_id": "acme-corp-123"
}`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric Type</th>
                        <th>Description</th>
                        <th>Example</th>
                        <th>Aggregation Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gauge</td>
                        <td>Point-in-time value that can go up or down</td>
                        <td>cpu.percent: 73.5</td>
                        <td>Average over time window</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Counter</td>
                        <td>Monotonically increasing value (resets on restart)</td>
                        <td>http.requests_total: 1,234,567</td>
                        <td>Rate (per-second derivative)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Histogram</td>
                        <td>Distribution of values in buckets</td>
                        <td>request.latency: p50=12ms, p99=340ms</td>
                        <td>Merge bucket counts, re-compute percentiles</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distribution</td>
                        <td>Raw samples for server-side aggregation</td>
                        <td>payment.amount: [19.99, 49.99, 9.99, ...]</td>
                        <td>Accurate percentiles across hosts (DDSketch)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The High-Cardinality Trap</strong>
                    <br />
                    If a tag has millions of unique values (e.g., <code>user_id</code>, <code>request_id</code>),
                    the number of unique time series explodes. A metric with 5 tags, each with 100 values, creates
                    100^5 = 10 billion potential time series. The system must enforce cardinality limits per metric
                    (e.g., max 10,000 unique tag combinations) and reject or aggregate high-cardinality tags at the
                    intake gateway. Datadog charges extra for custom metrics precisely because of cardinality costs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TIME-SERIES STORAGE ENGINE ============ */}
          <section id="timeseries-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Time-Series Storage Engine
                </h2>
                <p>
                  The TSDB is the heart of the monitoring system. It must handle the most extreme write throughput
                  in the entire architecture while providing fast reads for dashboards. The design of the storage
                  engine determines cost, query performance, and data retention capabilities.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Columnar Storage for Time-Series Data
                </h3>
                <p>
                  Time-series queries almost always access a narrow set of columns (timestamp + value) over a
                  wide time range. A row-based database reads the entire row (metric name, all tags, value,
                  timestamp) even if the query only needs the value column. A columnar store like{' '}
                  <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> stores each column separately,
                  so a query scanning 1 billion data points only reads the relevant columns — reducing I/O by 5-10x.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Compression Techniques
                </h3>
                <p>
                  Time-series data has unique properties that enable extreme compression. Adjacent timestamps
                  differ by a constant interval (10 seconds). Adjacent values change slowly (CPU moves from 73.5%
                  to 73.8%). These patterns enable specialized encoding:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Applied To</th>
                        <th>How It Works</th>
                        <th>Compression Ratio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta-of-Delta</td>
                        <td>Timestamps</td>
                        <td>Store the difference of differences. If timestamps are 10, 20, 30, 40: deltas are 10, 10, 10. Delta-of-deltas are 0, 0, 0. Encode with variable-length integers — most values fit in 1 bit.</td>
                        <td>8 bytes → ~0.1 bytes (80x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>XOR Encoding</td>
                        <td>Float Values</td>
                        <td>XOR consecutive float values. If CPU is 73.5 then 73.8, the XOR has mostly zero bits. Only store the non-zero bits with their position. Gorilla paper technique from Facebook.</td>
                        <td>8 bytes → ~1.3 bytes (6x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dictionary Encoding</td>
                        <td>Tag Values</td>
                        <td>Replace repeated string values ("us-east-1", "production") with integer IDs. Store the dictionary once per block. Most tag values repeat across millions of data points.</td>
                        <td>Variable → 2-4 bytes (5-20x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Run-Length Encoding</td>
                        <td>Sparse Metrics</td>
                        <td>If a metric reports the same value repeatedly (e.g., disk.percent = 45 for hours), encode as (value=45, count=3600) instead of 3600 individual entries.</td>
                        <td>Up to 1000x for stable metrics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Compression in Practice</strong>
                    <br />
                    Combining these techniques, a raw data point averaging 50 bytes compresses to 3-5 bytes —
                    a <strong>10-15x compression ratio</strong>. This transforms 500 TB/month of raw data into
                    35-50 TB/month of compressed storage. At $23/TB/month (SSD), this saves $10,000+/month.
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> TSDB achieves 1.3 bytes per sample
                    using the Gorilla algorithm. <TechTooltip techId="influxdb">InfluxDB</TechTooltip> achieves
                    similar ratios with its TSM (Time-Structured Merge Tree) engine.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Downsampling & Retention Tiers
                </h3>
                <p>
                  Full-resolution data (10-second intervals) is only useful for recent troubleshooting. A graph
                  showing 15 months of data does not need 47 million data points per series — 10,800 hourly
                  points are visually identical and 4,400x cheaper to store and query.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Resolution</th>
                        <th>Retention</th>
                        <th>Storage Type</th>
                        <th>Cost per TB/month</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Hot</td>
                        <td>10 seconds (raw)</td>
                        <td>7 days</td>
                        <td>NVMe SSD (local)</td>
                        <td>$100</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Warm</td>
                        <td>1 minute (6x downsample)</td>
                        <td>30 days</td>
                        <td>SSD (EBS gp3)</td>
                        <td>$23</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>Cool</td>
                        <td>5 minutes (30x downsample)</td>
                        <td>6 months</td>
                        <td>HDD (EBS st1)</td>
                        <td>$8</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#94a3b8' }}>Cold</td>
                        <td>1 hour (360x downsample)</td>
                        <td>15 months</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> Standard-IA</td>
                        <td>$5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Downsampling process:</strong> A background job reads each block of 10-second data as
                  it ages past 7 days, computes aggregates (min, max, avg, sum, count) over 1-minute windows,
                  writes the downsampled data to the warm tier, and deletes the raw data. This runs continuously,
                  processing approximately 4 TB/day. The process is idempotent — if it crashes, it can safely
                  re-run on the same block without double-counting.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Write Path: How Data Reaches Disk
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Kafka Consumer Reads Batch',
                      desc: 'Storage writer consumes 1,000-point micro-batches from Kafka every 100ms. Batching amortizes the overhead of disk I/O. Each batch is grouped by metric name and time partition.',
                    },
                    {
                      title: 'Write to WAL (Write-Ahead Log)',
                      desc: 'Data is appended to a local WAL file before any other processing. If the process crashes, the WAL provides recovery. WAL writes are sequential (no random I/O), so even HDDs handle this efficiently.',
                    },
                    {
                      title: 'Buffer in Memory (Active Block)',
                      desc: 'Data accumulates in an in-memory buffer (the "active block") for the current time window (typically 2 hours). Queries against recent data hit this memory buffer — no disk I/O needed. This is why recent data queries are fast.',
                    },
                    {
                      title: 'Flush to Disk (Immutable Block)',
                      desc: 'When the active block reaches its time boundary, it is compressed using the techniques above, written to disk as an immutable block file, and the WAL is truncated. Immutable blocks enable simple replication (just copy the file).',
                    },
                    {
                      title: 'Background Compaction',
                      desc: 'A background process merges small blocks into larger ones (similar to LSM-tree compaction). This improves query performance (fewer files to scan) and reclaims space from deleted or downsampled series.',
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
                    <strong>Storage Cost Validation</strong>
                    <br />
                    Without downsampling: 130 TB/month x 15 months x $23/TB = <strong>$44,850/month</strong>
                    <br />
                    With tiered storage: Hot (30 TB x $100) + Warm (20 TB x $23) + Cool (15 TB x $8) + Cold
                    (8 TB x $5) = <strong>$3,620/month</strong>
                    <br />
                    That is a <strong>12x cost reduction</strong>. Downsampling and tiered storage are not
                    optimizations — they are economic necessities.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY ENGINE & DASHBOARD RENDERING ============ */}
          <section id="query-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Engine & Dashboard Rendering
                </h2>
                <p>
                  The query engine translates human-readable monitoring queries into efficient storage
                  operations. It must handle diverse query patterns: a simple "show me CPU for one host"
                  reads a few thousand points, while "show me p99 latency across all 10K API servers for
                  the last week" scans billions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Language Design
                </h3>
                <p>
                  The query language is similar to <TechTooltip techId="prometheus">PromQL</TechTooltip> or
                  Datadog's metric query syntax. It supports filtering by tags, aggregation across dimensions,
                  and mathematical operations:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Monitoring Query Language (MQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Average CPU across all production API servers, grouped by region
avg:system.cpu.percent{service:api-gateway, env:production} by {region}

# 95th percentile request latency over 5-minute windows
p95:http.request.latency{service:checkout} rollup(5m)

# Rate of errors per second, as a ratio of total requests
(sum:http.errors{status:5xx} / sum:http.requests.total) * 100

# Anomaly detection: flag if current value deviates >3 sigma
anomalies(avg:system.memory.percent{env:production}, "agile", 3)

# Top 10 hosts by disk usage
top(avg:system.disk.percent{*} by {host}, 10, "mean", "desc")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Query Execution Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Parse & Validate',
                      desc: 'Parse the query string into an AST (Abstract Syntax Tree). Validate metric names exist, tags are valid, and time ranges are within retention. Reject queries that would scan more than a configurable maximum of data points (e.g., 100M) to prevent runaway queries.',
                    },
                    {
                      title: 'Query Planning',
                      desc: 'The optimizer determines which storage tier to query (hot, warm, cool, or cold) based on the time range. It pushes tag filters down to the storage layer (reducing data scanned by 100x). It determines the appropriate resolution: a 1-year graph does not need 10-second resolution — it auto-selects hourly rollups.',
                    },
                    {
                      title: 'Fan-out to TSDB Shards',
                      desc: 'The query engine identifies which TSDB shards hold the relevant data (based on metric name and time partition) and issues parallel sub-queries. For a query across 100 hosts, this might fan out to 10 shards. Results are streamed back, reducing memory pressure.',
                    },
                    {
                      title: 'Aggregation & Post-Processing',
                      desc: 'Merge partial results from shards. Apply final aggregations (avg, sum, percentile), mathematical operations (division, multiplication), and transformations (rate computation, anomaly detection). For percentiles, use DDSketch or t-digest for mergeable approximate aggregations.',
                    },
                    {
                      title: 'Caching & Response',
                      desc: 'Cache the result in Redis with a TTL matching the dashboard refresh interval (typically 15-60 seconds). Subsequent requests for the same query and time range serve from cache. For historical queries (time range in the past), cache indefinitely since the data will never change. Return the result as a time-series array to the dashboard.',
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
                  Query Latency Targets
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Time Range</th>
                        <th>Data Points Scanned</th>
                        <th>Latency Target (p99)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single host, single metric</td>
                        <td>Last 1 hour</td>
                        <td>~360 points</td>
                        <td><code>&lt;50ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggregate across 100 hosts</td>
                        <td>Last 4 hours</td>
                        <td>~144K points</td>
                        <td><code>&lt;200ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Top-N across 1000 hosts</td>
                        <td>Last 24 hours</td>
                        <td>~8.6M points</td>
                        <td><code>&lt;2s</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trend analysis</td>
                        <td>Last 30 days (downsampled)</td>
                        <td>~43K points per series</td>
                        <td><code>&lt;3s</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Capacity planning</td>
                        <td>Last 12 months (hourly rollup)</td>
                        <td>~8.7K points per series</td>
                        <td><code>&lt;5s</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Dashboard Optimization: Time-Aligned Caching</strong>
                    <br />
                    Most dashboards auto-refresh every 30-60 seconds. If 50 engineers view the same dashboard,
                    the query engine receives 50 identical queries. By aligning cache keys to time boundaries
                    (round query start/end to the nearest minute), all 50 queries hit the same cache entry.
                    This reduces TSDB load by 50x for popular dashboards. The <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    cache stores approximately 100K cached query results at ~10KB each = ~1GB of cache memory.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ALERTING PIPELINE ============ */}
          <section id="alerting-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚨</span>
                  Alerting Pipeline
                </h2>
                <p>
                  The alerting pipeline is the most latency-critical component in the system. A 30-second delay
                  in detecting a production outage can cost thousands of dollars in revenue. The pipeline must
                  be reliable (zero missed alerts), fast (sub-30-second end-to-end), and intelligent
                  (minimize false positives that cause alert fatigue).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Rule Types
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Rule Type</th>
                        <th>Description</th>
                        <th>Example</th>
                        <th>Evaluation Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Threshold</td>
                        <td>Fire when metric crosses a static boundary</td>
                        <td>Alert if CPU &gt; 90% for 5 minutes</td>
                        <td>Low — simple comparison</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anomaly Detection</td>
                        <td>Fire when metric deviates from learned baseline</td>
                        <td>Alert if request latency is 3 sigma above the trailing 7-day seasonal pattern</td>
                        <td>High — requires historical baselines and statistical models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Change</td>
                        <td>Fire on percentage change over a window</td>
                        <td>Alert if error rate increases by 50% compared to last hour</td>
                        <td>Medium — requires windowed aggregation and comparison</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Composite</td>
                        <td>Combine multiple conditions with boolean logic</td>
                        <td>Alert if (CPU &gt; 80% AND memory &gt; 90%) OR disk &gt; 95%</td>
                        <td>Medium — requires correlating across metrics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Forecast</td>
                        <td>Predict future threshold breach using linear regression</td>
                        <td>Alert if disk will be full within 4 hours at current growth rate</td>
                        <td>High — requires regression model over historical data</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Alert Evaluation Architecture
                </h3>
                <p>
                  Alert evaluation is performed by <TechTooltip techId="flink">Apache Flink</TechTooltip> as
                  a stream processing job. Here is the pipeline:
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Metric Ingestion from Kafka',
                      desc: 'Flink consumes from the metrics-raw Kafka topic. Each metric data point is tagged with tenant_id and routed to the appropriate evaluation partition. Partitioning by (tenant_id, metric_name) ensures all data for one alert rule lands on the same Flink task manager.',
                    },
                    {
                      title: 'Window Aggregation',
                      desc: 'For each active alert rule, Flink maintains a sliding window (e.g., 5-minute avg, 1-hour p99). It uses event-time processing with watermarks to handle late-arriving data. Window state is checkpointed to RocksDB for fault tolerance. If a Flink node crashes, it recovers from the last checkpoint in <10 seconds.',
                    },
                    {
                      title: 'Condition Evaluation',
                      desc: 'When the window closes (or slides), the aggregated value is compared against the alert threshold. For anomaly detection, the value is compared against a baseline loaded from Redis (pre-computed by a daily batch job using 7 days of historical data). The result is a (rule_id, status, value) tuple.',
                    },
                    {
                      title: 'State Transition & Deduplication',
                      desc: 'Each alert has a state machine: OK → WARNING → CRITICAL → OK. State transitions are stored in Redis. An alert only fires a notification on state transitions (e.g., OK→CRITICAL), not on every evaluation. This prevents flooding the on-call engineer with repeated alerts for the same issue.',
                    },
                    {
                      title: 'Alert Manager Routing',
                      desc: 'Triggered alerts are sent to the Alert Manager, which applies: (1) Silencing — suppress alerts during maintenance windows. (2) Grouping — combine 100 "host down" alerts into one notification with a count. (3) Escalation — page the primary on-call via PagerDuty, then the secondary after 15 minutes if unacknowledged. (4) Rate limiting — max 10 notifications per rule per hour.',
                    },
                    {
                      title: 'Notification Dispatch',
                      desc: 'The Alert Manager dispatches to configured channels: PagerDuty (phone call/SMS for P1), Slack (channel message for P2-P3), email (digest for P4), or webhook (custom integrations). Each notification includes: alert name, severity, current value, threshold, affected hosts, runbook link, and a deep link to the dashboard.',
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
                  End-to-End Alert Latency Breakdown
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Latency</th>
                        <th>Cumulative</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent collection interval</td>
                        <td>0-10s</td>
                        <td>10s (worst case)</td>
                        <td>Agent collects every 10 seconds. In the worst case, the anomaly occurs right after a collection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent to Collector</td>
                        <td>50-200ms</td>
                        <td>~10.2s</td>
                        <td>Network latency + batching at the agent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collector to Kafka</td>
                        <td>10-50ms</td>
                        <td>~10.3s</td>
                        <td>Synchronous produce with acks=1 for low latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka to Flink</td>
                        <td>100-500ms</td>
                        <td>~10.8s</td>
                        <td>Consumer poll interval. Can be tuned to 100ms for critical alerts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink evaluation</td>
                        <td>10-100ms</td>
                        <td>~10.9s</td>
                        <td>Window computation + threshold comparison. Sub-millisecond for simple thresholds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Manager processing</td>
                        <td>50-200ms</td>
                        <td>~11.1s</td>
                        <td>Dedup, routing, enrichment. Redis lookups for state.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notification delivery</td>
                        <td>1-5s</td>
                        <td>~16s</td>
                        <td>External API call to PagerDuty/Slack. Includes retry on failure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Total End-to-End: ~16 seconds (well within the 30-second target)</strong>
                    <br />
                    The dominant factor is the agent collection interval (10 seconds). This is configurable —
                    for critical metrics, agents can report every 1 second, reducing total latency to ~7 seconds.
                    The pipeline itself adds only ~6 seconds of overhead. For comparison, a batch-based alerting
                    system running every 60 seconds would have a worst-case latency of 120 seconds (2 intervals).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LOG & TRACE CORRELATION ============ */}
          <section id="log-trace-correlation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Log & Trace Correlation
                </h2>
                <p>
                  Metrics tell you <em>something is wrong</em>. Logs tell you <em>what went wrong</em>.
                  Traces tell you <em>where it went wrong</em>. The real power of a monitoring platform is
                  the ability to seamlessly navigate between these three pillars of observability using
                  correlated identifiers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Three Pillars of Observability
                </h3>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📊',
                      title: 'Metrics',
                      desc: 'Numerical measurements over time. Aggregated, low cardinality. Answer: "Is the system healthy?" Example: request latency p99 = 340ms. Stored in TSDB with 10-15x compression. Retention: 15 months.',
                    },
                    {
                      icon: '📝',
                      title: 'Logs',
                      desc: 'Structured text records of discrete events. High cardinality, high volume. Answer: "What happened?" Example: "NullPointerException in PaymentService at line 42." Stored in Elasticsearch. Retention: 30-90 days.',
                    },
                    {
                      icon: '🔎',
                      title: 'Traces',
                      desc: 'Request-scoped DAGs showing the path through microservices. Answer: "Where did it happen?" Example: Request took 340ms total: 200ms in DB query, 100ms in external API. Stored in Elasticsearch or Jaeger backend. Retention: 7-14 days.',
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
                  Correlation Mechanism
                </h3>
                <p>
                  The key to correlation is shared identifiers injected at the source. Every log line and
                  trace span includes a <code>trace_id</code> and <code>span_id</code>. Metrics are tagged with
                  the same <code>service</code>, <code>host</code>, and <code>env</code> tags. This enables:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Correlation Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. Engineer sees spike in "http.request.latency" metric on dashboard
   → Clicks "View Traces" → Filters traces to same time window + service

2. Trace shows: POST /api/checkout took 4.2s
   └── PaymentService.charge() → 3.8s (slow!)
       └── PostgreSQL query → 3.6s (root cause)

3. Clicks "View Logs" for this trace_id
   → "SLOW QUERY: SELECT * FROM orders WHERE user_id = 42
      AND created_at > '2026-01-01' — full table scan, 3.6s"

4. Root cause identified: missing index on (user_id, created_at)
   Total investigation time: ~2 minutes instead of ~30 minutes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Log Pipeline Architecture
                </h3>
                <p>
                  Logs require a different pipeline than metrics because they are unstructured text
                  (or semi-structured JSON) requiring full-text indexing:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Component</th>
                        <th>What It Does</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collection</td>
                        <td>Fluentd / Vector</td>
                        <td>Tail log files, parse formats (JSON, syslog, custom regex), add metadata tags</td>
                        <td>Vector (Rust-based) uses 10x less memory than Logstash. Critical when running on every host.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Buffering</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> (logs-raw topic)</td>
                        <td>Buffer log events, decouple shippers from indexers</td>
                        <td>Same Kafka cluster as metrics. Logs are higher volume (10x) but lower priority — separate topic with lower retention (3 days).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Processing</td>
                        <td>Log Pipeline Workers</td>
                        <td>Extract fields, geoIP enrichment, PII redaction, sampling</td>
                        <td>Sampling drops 90% of debug/info logs. Only ERROR/WARN are fully indexed. Reduces Elasticsearch cost by 10x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indexing</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                        <td>Full-text index with inverted index, stored in time-based indices (logs-2026.02.16)</td>
                        <td>Time-based indices enable efficient retention (delete entire index after 30 days instead of deleting individual documents).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Control: Log Sampling is Essential</strong>
                    <br />
                    At 100K hosts, log volume can reach 1TB/hour. Indexing everything in{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> at $3/GB/month means
                    $720K/month in log storage alone. Intelligent sampling (keep all errors, sample 10% of warnings,
                    1% of info) reduces volume by 90% without losing signal. Sampled-out logs are still archived
                    to <TechTooltip techId="s3">S3</TechTooltip> for compliance, just not indexed for search.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-TENANT DATA ISOLATION ============ */}
          <section id="multi-tenant">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Multi-Tenant Data Isolation
                </h2>
                <p>
                  A SaaS monitoring platform serves thousands of customers on shared infrastructure.
                  Multi-tenancy introduces three challenges: <strong>data isolation</strong> (tenant A must
                  never see tenant B's data), <strong>performance isolation</strong> (tenant A's heavy queries
                  must not slow down tenant B's dashboards), and <strong>fair resource allocation</strong>
                  (tenants pay for capacity, and the system must enforce limits).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Strategies
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Isolation Level</th>
                        <th>Cost Efficiency</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Everything</td>
                        <td style={{ color: '#ef4444' }}>Weak</td>
                        <td style={{ color: '#10b981' }}>High</td>
                        <td>Small tenants (less than 1K hosts). Tenant_id column filtering. Noisy-neighbor risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Namespace Isolation</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                        <td>Most tenants. Separate Kafka partitions, TSDB namespaces, Elasticsearch indices per tenant. Shared compute, isolated data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedicated Clusters</td>
                        <td style={{ color: '#10b981' }}>Strong</td>
                        <td style={{ color: '#ef4444' }}>Low</td>
                        <td>Enterprise tenants (10K+ hosts). Dedicated TSDB cluster, dedicated Kafka topics, dedicated query engine instances. Guaranteed performance.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Resource Governance
                </h3>
                <p>
                  Every request in the system is tagged with a <code>tenant_id</code>. Resource limits are
                  enforced at multiple layers:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📥',
                      title: 'Ingestion Rate Limiting',
                      desc: 'Each tenant has a configurable metrics/sec quota (e.g., 100K/sec for the standard plan, 1M/sec for enterprise). The intake gateway enforces this using a token bucket algorithm in Redis. Excess metrics are rejected with HTTP 429 and the agent queues them locally for retry.',
                    },
                    {
                      icon: '📊',
                      title: 'Cardinality Limits',
                      desc: 'Each tenant has a maximum number of unique time series (e.g., 500K for standard, 5M for enterprise). The intake gateway tracks cardinality per tenant using a HyperLogLog counter in Redis. New time series that exceed the limit are rejected. This prevents a single tenant from exploding storage costs.',
                    },
                    {
                      icon: '🔍',
                      title: 'Query Cost Limits',
                      desc: 'The query engine estimates the cost of each query (based on time range, number of series, and aggregation complexity) before execution. Queries exceeding the tenant\'s budget are rejected or throttled. This prevents one engineer\'s ad-hoc query from consuming all TSDB I/O.',
                    },
                    {
                      icon: '🚨',
                      title: 'Alert Rule Quotas',
                      desc: 'Each tenant has a maximum number of alert rules (e.g., 500 for standard, 10K for enterprise). More rules consume more Flink resources. Quotas are enforced at the API level when creating or updating rules. This bounds the compute cost of alert evaluation.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Noisy Neighbor Problem</strong>
                    <br />
                    Even with rate limits, a tenant can degrade shared infrastructure by issuing many expensive
                    queries simultaneously. The mitigation is <strong>priority queuing</strong>: each tenant's
                    queries are placed in a per-tenant queue with a weight based on their plan tier. A fair
                    scheduler (weighted fair queuing) ensures enterprise tenants get 10x the query throughput
                    of free-tier tenants, even during peak load. If a tenant exhausts their quota, their queries
                    are deprioritized but not rejected — graceful degradation instead of hard failure.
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
                  A senior engineer anticipates where the system will break. Here are the most likely
                  bottlenecks and how we address each one. Interviewers often ask: "What would fail first
                  if monitoring data doubled overnight?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Partition Saturation</td>
                        <td>10M msgs/sec exceeds the write capacity of assigned partitions (each partition handles ~50K msgs/sec)</td>
                        <td>Pre-create enough partitions (200+ for the metrics topic). Use consistent hashing by tenant_id for partition assignment. Auto-scale brokers when partition lag exceeds threshold.</td>
                        <td>Ingestion backpressure. Agents start buffering locally, then dropping data. Alert latency increases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TSDB Write Amplification</td>
                        <td>LSM-tree compaction storms during high ingestion periods consume all disk I/O</td>
                        <td>Rate-limit background compaction. Use leveled compaction for recent data, size-tiered for older data. Separate WAL and data directories on different disks.</td>
                        <td>Write latency spikes from 1ms to 500ms+. Kafka consumer lag increases. Alert pipeline delays.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Cardinality Explosion</td>
                        <td>A tenant adds a tag with millions of unique values (e.g., request_id), creating billions of time series</td>
                        <td>Cardinality limiter at intake gateway. Reject metrics exceeding per-tenant cardinality quota. Provide dashboards showing cardinality per metric to help tenants identify the issue.</td>
                        <td>TSDB index grows unboundedly. Query latency degrades for ALL tenants on the same shard. Storage costs spike.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink Checkpoint Lag</td>
                        <td>Alert evaluation state grows too large for fast checkpointing (hundreds of GB of window state)</td>
                        <td>Use incremental checkpointing (only checkpoint changed state). Partition alert rules across more Flink task slots. Move cold alert state to RocksDB (disk-based) instead of heap memory.</td>
                        <td>If Flink crashes, recovery takes minutes instead of seconds. Alerts are delayed during recovery.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dashboard Query Thunder</td>
                        <td>Major incident: 200 engineers simultaneously open the same dashboard, each with 20 panels auto-refreshing</td>
                        <td>Time-aligned query caching in <TechTooltip techId="redis">Redis</TechTooltip>. Identical queries within a 15-second window share the same cache entry. Read-through cache coalesces concurrent requests.</td>
                        <td>TSDB overwhelmed. Query latency goes from 200ms to 30 seconds. Dashboards become unusable during the incident — the exact time they are needed most.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Storm (Cascading Failures)</td>
                        <td>A network partition triggers 10,000 alerts simultaneously as every host in a region reports as unreachable</td>
                        <td>Alert grouping: combine related alerts into a single notification ("50 hosts in us-east-1 unreachable"). Root cause analysis: identify the common denominator (network, not individual hosts). Rate limit notifications per rule.</td>
                        <td>On-call engineer receives 10,000 pages in 30 seconds. Phone becomes unusable. Real actionable alerts are lost in the noise.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Meta-Monitoring</strong>
                    <br />
                    The most sophisticated aspect of a monitoring system is monitoring itself. If{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> is down, how do you know? If the alerting
                    pipeline is lagging, who alerts about the alert lag? The answer is a separate, minimal
                    monitoring stack: a simple health-check service that pings every critical component every
                    10 seconds, stores results in a local SQLite database, and triggers SMS/phone alerts via a
                    completely independent path (not through Kafka or Flink). This "monitoring of monitoring"
                    has zero shared dependencies with the main system.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making
                  the "right" choice — it is being able to <strong>articulate what you are giving up and
                  why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push-based collection (not pull)</td>
                        <td>Scales linearly with hosts. No central scraper bottleneck. Agents buffer during outages.</td>
                        <td>Harder to discover new targets automatically. Agents must be deployed to every host.</td>
                        <td>At 100K hosts, pull-based (Prometheus) requires complex service discovery and federation. Push eliminates the central coordination problem entirely. Agent deployment is solved by configuration management (Ansible, Kubernetes DaemonSet).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggressive downsampling</td>
                        <td>12x storage cost reduction. Faster historical queries.</td>
                        <td>Lose fine-grained detail for data older than 7 days. A 30-second spike that lasted one sample is lost in 1-minute rollups.</td>
                        <td>In practice, engineers investigate fine-grained data only within 24 hours of an incident. After 7 days, they look at trends (hourly/daily patterns), not individual samples. The data we lose is the data nobody queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink for alerting (not database polling)</td>
                        <td>Sub-30-second alert latency. Exactly-once semantics. No database load for alerting.</td>
                        <td>Operational complexity of managing a Flink cluster. Harder to debug alert evaluations.</td>
                        <td>Database polling every 60 seconds would double alert latency and add 55K queries/sec to the TSDB. Flink separates the alerting workload from the query workload entirely. The operational cost is justified by the latency improvement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ClickHouse over InfluxDB</td>
                        <td>SQL compatibility, excellent compression, vectorized query engine, mature ecosystem</td>
                        <td>Not purpose-built for TSDB (requires careful schema design). No native Flux-like query language.</td>
                        <td><TechTooltip techId="clickhouse">ClickHouse</TechTooltip> handles both metrics storage and analytical queries (top-N, percentiles, GROUP BY) in a single system. <TechTooltip techId="influxdb">InfluxDB</TechTooltip> is better for simple TSDB use cases but struggles with complex analytical queries at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log sampling (keep 10% of info logs)</td>
                        <td>10x reduction in Elasticsearch cost. Faster log search (smaller index).</td>
                        <td>Miss specific debug log lines during incident investigation.</td>
                        <td>Sampled-out logs are archived to S3 (searchable via Athena in minutes, not seconds). 90% of incident investigations only need ERROR/WARN logs. The 10% sampling rate can be dynamically increased to 100% during incidents using "dynamic log levels."</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Namespace isolation (not dedicated clusters)</td>
                        <td>High resource utilization (80%+). Low infrastructure cost per tenant.</td>
                        <td>Noisy-neighbor risk. Cross-tenant resource contention possible.</td>
                        <td>95% of tenants are small enough that dedicated clusters would waste resources. Priority queuing and rate limiting provide sufficient isolation. The 5% of enterprise tenants get dedicated clusters at a premium price.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in a Monitoring System</strong>
                    <br />
                    The monitoring system is an <strong>AP system</strong> (Availability + Partition Tolerance).
                    During a network partition between data centers, both regions continue accepting metrics
                    (availability), but an alert evaluated in Region A may not have data from Region B hosts
                    (consistency is sacrificed). This is acceptable: a delayed alert is better than no monitoring
                    at all. When the partition heals, Kafka replays catch up and the global view is reconciled.
                    <br /><br />
                    <strong>Exception:</strong> Tenant configuration (alert rules, dashboard definitions) uses{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with synchronous replication — a
                    CP subsystem. If an engineer saves an alert rule, it must be consistently visible to the
                    evaluation engine. Inconsistency here means alerts silently stop evaluating.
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
                  <li><span>1.</span>"Husky: Datadog's Third-Generation Event Store" - Datadog Engineering Blog (architecture of a petabyte-scale metrics store)</li>
                  <li><span>2.</span>"Gorilla: A Fast, Scalable, In-Memory Time Series Database" - Facebook (Pelkonen et al., 2015) — XOR compression for time-series data</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 3-4 on storage engines and encoding</li>
                  <li><span>4.</span>"Prometheus: Up and Running" by Brian Brazil (O'Reilly) — Pull-based monitoring and PromQL query language</li>
                  <li><span>5.</span>"ClickHouse Documentation: MergeTree Engine Family" — How columnar storage and compression work in practice</li>
                  <li><span>6.</span>"Monarch: Google's Planet-Scale In-Memory Time Series Database" (Adams et al., 2020) — Multi-tenant TSDB design at extreme scale</li>
                  <li><span>7.</span>"Stream Processing with Apache Flink" by Fabian Hueske and Vasiliki Kalavri (O'Reilly) — Real-time event processing patterns</li>
                  <li><span>8.</span>"Observability Engineering" by Charity Majors, Liz Fong-Jones, George Miranda (O'Reilly) — Modern observability practices</li>
                  <li><span>9.</span>"DDSketch: A Fast and Fully-Mergeable Quantile Sketch" by Charles Masson et al. (Datadog) — Accurate distributed percentile computation</li>
                  <li><span>10.</span>"The Log: What every software engineer should know" by Jay Kreps (LinkedIn/Kafka) — Why event streaming matters for data pipelines</li>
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
                    { id: 'clickhouse', name: 'ClickHouse', icon: '📊' },
                    { id: 'influxdb', name: 'InfluxDB', icon: '📈' },
                    { id: 'prometheus', name: 'Prometheus', icon: '🔥' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'flink', name: 'Apache Flink', icon: '⚡' },
                    { id: 'redis', name: 'Redis', icon: '🧠' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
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

export default MonitoringAlertingSystem;
