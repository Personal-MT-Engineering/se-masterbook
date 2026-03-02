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
  { id: 'collection', label: 'Log Collection & Shipping' },
  { id: 'ingestion', label: 'Ingestion Pipeline & Parsing' },
  { id: 'storage', label: 'Indexing & Storage Strategy' },
  { id: 'search', label: 'Search & Query Engine' },
  { id: 'retention', label: 'Retention & Compliance' },
  { id: 'visualization', label: 'Visualization & Alerting' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function LogAggregationSystem() {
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
            <h1 className="problem-detail__title">Design a Log Aggregation System (like ELK Stack)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Elastic, Splunk, Datadog, AWS, Grafana Labs</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Data Engineering</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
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
                    <span className="summary-box__item-value">Design a centralized log aggregation platform that collects, processes, stores, and searches logs from thousands of distributed services</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">50TB/day ingestion, 10K+ sources, 500K events/sec peak, sub-second search across petabytes</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">High-throughput ingestion, full-text search at scale, cost-effective multi-tier storage, real-time alerting</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Elasticsearch, ClickHouse, S3, Flink, Grafana, Prometheus</span>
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
                  A log aggregation system is the central nervous system of any modern infrastructure. It collects
                  logs, metrics, and traces from thousands of distributed services, processes and indexes them in
                  near-real-time, and provides engineers with the ability to search, visualize, and alert on
                  operational data. The most well-known implementation is the ELK Stack (Elasticsearch, Logstash,
                  Kibana), but production systems at scale often evolve far beyond this basic trio.
                </p>
                <p>
                  At companies like Elastic, Splunk, and Datadog, log aggregation platforms ingest{' '}
                  <strong>tens of terabytes per day</strong> from tens of thousands of sources. A single
                  Kubernetes cluster with 500 pods might generate <strong>100GB of logs daily</strong>. Multiply
                  that across 100+ clusters, microservices, load balancers, databases, and cloud provider
                  audit trails, and you quickly reach petabyte-scale storage with sub-second search requirements.
                </p>
                <p>
                  Designing a log aggregation system is a favorite interview question at observability companies
                  and infrastructure-heavy organizations. It tests your understanding of high-throughput data
                  pipelines, inverted index design, storage tiering economics, and the delicate balance between
                  ingestion speed, query performance, and cost.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the scope. "Log aggregation" can mean just centralized syslog collection,
                    or it can mean a full observability platform with metrics, traces, and anomaly detection.
                    Anchor on the core: collect, parse, index, search, and alert on log data. Expand to metrics
                    and traces if time permits.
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
                  mental model that drives every decision in a log aggregation system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Data Flows
                </h3>
                <p>
                  Before thinking about Elasticsearch or Kafka, ask: <strong>what does the system actually
                  do?</strong> A log aggregation system, at its core, handles four data flows:
                </p>
                <ul className="inline-list">
                  <li><strong>Collect:</strong> Agents on source machines capture log lines and ship them to a central pipeline.</li>
                  <li><strong>Process:</strong> Raw log lines are parsed, enriched with metadata (hostname, service name, environment), and normalized into structured events.</li>
                  <li><strong>Store:</strong> Structured events are indexed for fast search and persisted for long-term retention.</li>
                  <li><strong>Query:</strong> Engineers search logs by keyword, time range, service, severity, or complex boolean expressions and receive results in milliseconds.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>write-heavy asymmetry</strong>. A typical system
                  ingests 500K events/sec continuously but serves only 50-100 search queries/sec. This is the
                  opposite of Instagram (read-heavy). This observation drives the architecture toward
                  write-optimization: append-only data structures, bulk indexing, and columnar storage.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you identify that log aggregation is fundamentally a write-heavy system with
                    time-series access patterns, you immediately demonstrate that you understand the
                    core constraint that shapes every technology choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank sub-problems by complexity to focus
                  our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Throughput Ingestion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>500K events/sec sustained, with 2-3x spikes during incidents. Backpressure must not cause log loss. Must handle schema evolution across thousands of services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full-Text Search at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Sub-second search across petabytes of text. Inverted index must be updated in near-real-time while serving concurrent queries. Index size grows unbounded.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Tiering and Cost</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>50TB/day means 18PB/year. Storing everything on SSDs is financially impossible. Must implement hot/warm/cold tiers with transparent query across all tiers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log Parsing and Normalization</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Thousands of log formats (JSON, syslog, Apache, custom). Must parse at line speed without becoming a bottleneck. Schema drift is constant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Alerting</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Pattern-based alerts must fire within seconds. Requires stream processing with stateful aggregation (e.g., "more than 100 errors in 5 minutes from service X").</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collection Agent Deployment</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Sidecar containers or DaemonSets in Kubernetes. The challenge is configuration, not architecture.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Ingestion throughput and search performance are the two hardest
                  problems. They are also in direct tension: indexing for fast search slows ingestion, and
                  optimizing for write speed degrades query performance. Resolving this tension is the core
                  architectural challenge.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate the requirements and let them force
                  our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>500K events/sec ingestion</strong> — A single Elasticsearch node handles roughly
                    20K-40K indexing operations/sec. We need 15-25 data nodes minimum, plus a buffer layer
                    (Kafka) to absorb bursts without data loss.
                  </li>
                  <li>
                    <strong>50TB/day raw data</strong> — Even with 5:1 compression, that is 10TB/day of
                    indexed data. SSD storage at $0.10/GB means $1,000/day just for today's data. After
                    30 days, that is $30K in hot storage alone. Tiering is not optional.
                  </li>
                  <li>
                    <strong>18PB/year retention</strong> — Cannot keep everything in Elasticsearch. Cold
                    data must move to object storage (S3 at $0.023/GB/month) with a separate query engine
                    for historical searches.
                  </li>
                  <li>
                    <strong>Sub-second search P99</strong> — Requires inverted indexes (Elasticsearch) for
                    recent data and columnar storage (ClickHouse) for analytical queries. No single engine
                    handles both well.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    Kafka as an ingestion buffer not because it is trendy, but because directly writing
                    500K events/sec to Elasticsearch would cause cluster instability during index merges.
                    Kafka absorbs spikes and lets Elasticsearch consume at a steady rate. The constraint
                    forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We evaluate three broad options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Node ELK</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A single Elasticsearch node with Logstash and Kibana handles small deployments (1-5GB/day). At 50TB/day, a single node would take 28 hours to index one day of data. Physically impossible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Managed SaaS (Datadog/Splunk Cloud)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Simplifies operations but at extreme cost. Splunk charges $150/GB ingested. At 50TB/day, that is $7.5M/day. At this scale, building in-house is 10-50x cheaper, which is why companies like Netflix, Uber, and LinkedIn build their own.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Pipeline Architecture</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Decoupled collection, buffering, processing, indexing, and querying layers. Each layer scales independently. Kafka absorbs write bursts, Flink handles stream processing, Elasticsearch indexes for search, S3 archives for compliance. Each component does what it is best at.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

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
                      desc: 'Draw the pipeline: Sources to Agents to Kafka to Processors to Storage to Query. This gives the interviewer a mental map of data flow.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into the ingestion pipeline (how Kafka handles backpressure) and the search engine (how Elasticsearch builds and queries inverted indexes).',
                    },
                    {
                      title: 'Storage Tiering Strategy',
                      desc: 'Define hot, warm, and cold tiers with clear boundaries. What data lives where, for how long, and at what cost? This is where the business economics live.',
                    },
                    {
                      title: 'Query Engine Design',
                      desc: 'How does a search query fan out across shards? How do we handle queries that span hot and cold storage? What is the query latency budget?',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the Elasticsearch cluster have enough disk for 7 days of hot data? Does Kafka handle 500K events/sec with the configured partition count? Numbers catch wishful thinking.',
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
                    Many candidates describe only the ELK Stack without addressing scale. At interview-level
                    volumes (50TB/day), vanilla ELK breaks down. You must address Kafka buffering, index
                    lifecycle management, storage tiering, and cluster sizing. The thought process above
                    ensures every component exists for a reason you can articulate.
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
                  <strong> Requirements gathering is not a formality -- it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Collect logs from heterogeneous sources (applications, containers, servers, cloud services)</li>
                      <li>Parse and normalize logs from diverse formats (JSON, syslog, Apache, custom)</li>
                      <li>Full-text search across all ingested log data with sub-second latency</li>
                      <li>Filter and query by structured fields (timestamp, severity, service, host, trace ID)</li>
                      <li>Real-time log tailing and streaming for active debugging</li>
                      <li>Dashboard visualization with aggregations, charts, and histograms</li>
                      <li>Alert rules based on log patterns, thresholds, and anomalies</li>
                      <li>Log retention with configurable policies per source or severity</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.9% uptime, logging must not go down when production is on fire)</li>
                      <li>Ingestion throughput of 500K+ events/sec sustained, 1.5M/sec burst</li>
                      <li>Search latency under 1 second for queries on recent data (last 24h)</li>
                      <li>No log loss -- at-least-once delivery guarantee from source to storage</li>
                      <li>Horizontal scalability for both ingestion and query layers</li>
                      <li>Cost-effective storage for 90+ day retention requirements</li>
                      <li>Multi-tenancy support for isolating teams or environments</li>
                      <li>Compression ratio of 5:1 or better to control storage costs</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"No log loss"</strong> -- This requirement eliminates direct shipping from agents to
                    Elasticsearch. If the Elasticsearch cluster is overloaded during an incident (exactly when
                    you need logs most), agents would drop messages. Kafka as a durable buffer guarantees that
                    logs survive even if downstream systems are temporarily unavailable.
                    <br /><br />
                    <strong>"99.9% availability"</strong> -- This means at most 8.7 hours of downtime per year.
                    The logging system must be available especially during production incidents. If your logging
                    goes down when your production goes down, you are blind during the crisis. This is why we
                    design the ingestion path with zero single points of failure.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on log aggregation, search, and alerting. We will not cover
                    distributed tracing (Jaeger/Zipkin) or metrics collection (Prometheus) in depth, but will
                    note how they integrate with the log aggregation platform.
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
                  Back-of-the-envelope calculations are not just an interview ritual -- they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50 TB</div>
                    <div className="estimation-card__label">Daily Ingestion</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Events/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10 TB</div>
                    <div className="estimation-card__label">Daily Index Size</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">18 PB</div>
                    <div className="estimation-card__label">Yearly Storage</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Rate</td>
                        <td>50TB / 86,400s (avg event = 1KB)</td>
                        <td><code>~580 MB/s / ~500K events/sec</code></td>
                        <td>No single node can index this. Distributed pipeline with Kafka buffering is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ingestion</td>
                        <td>500K x 3 (burst factor during incidents)</td>
                        <td><code>~1.5M events/sec</code></td>
                        <td>Kafka must handle 3x normal load. Minimum 60 partitions for the logs topic at 25K msgs/sec per partition.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Storage/Day</td>
                        <td>50TB x 0.2 (5:1 compression)</td>
                        <td><code>~10 TB/day</code></td>
                        <td>7 days hot storage = 70TB on SSD. Feasible with a 25-node Elasticsearch cluster (3TB SSD each).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monthly Storage (Hot)</td>
                        <td>10TB x 30 days</td>
                        <td><code>~300 TB</code></td>
                        <td>Too expensive for all-SSD. Must use warm tier (HDD) after 7 days. Hot tier = 70TB, warm = 230TB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Yearly Storage (Cold)</td>
                        <td>10TB x 365</td>
                        <td><code>~3.6 PB (compressed)</code></td>
                        <td>Must archive to S3 ($0.023/GB/month). Annual cold storage cost: ~$83K/month vs $360K/month on SSD. 4x savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search QPS</td>
                        <td>200 engineers x 5 queries/min peak</td>
                        <td><code>~17 queries/sec</code></td>
                        <td>Query load is low compared to ingestion. Elasticsearch handles this easily. The bottleneck is ingestion, not search.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Segments</td>
                        <td>10TB/day / 50GB per shard = 200 shards/day</td>
                        <td><code>~200 shards/day</code></td>
                        <td>At 7 days hot: 1,400 shards. Well within Elasticsearch cluster limits (20-30 shards per data node x 50 nodes).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy System</strong>
                    The write-to-read ratio is approximately <strong>5000:1</strong> (500K writes/sec vs ~17
                    queries/sec). This is the defining characteristic. Unlike social media (read-heavy), log
                    aggregation must optimize for sustained write throughput. This drives choices like
                    append-only storage, bulk indexing, and time-based index rotation. Every component in
                    the pipeline is designed to keep the write path fast and never block.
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
                      title: 'Why Log Agents (Not Direct Shipping)?',
                      desc: 'Constraint: 10,000+ sources generating logs in different formats, locations, and rates. Without agents, every application would need to implement log shipping, retry logic, and backpressure handling. Agents (Filebeat, Fluentd, Vector) abstract this: they tail log files, buffer locally, and ship to the pipeline. If the pipeline is down, agents buffer to disk -- no log loss. The agent is a universal adapter between heterogeneous sources and a standardized pipeline.',
                    },
                    {
                      title: 'Why Kafka as an Ingestion Buffer?',
                      desc: 'Constraint: 500K events/sec sustained, 1.5M/sec bursts. Elasticsearch cannot absorb bursts -- during index merges (which happen constantly), indexing throughput drops 30-50%. Without a buffer, burst traffic causes Elasticsearch queue rejections and log loss. Kafka decouples producers from consumers: agents write to Kafka at any rate, and Elasticsearch consumers pull at a steady, sustainable rate. Kafka retains messages for 72 hours, so even multi-hour Elasticsearch outages cause zero data loss.',
                    },
                    {
                      title: 'Why a Stream Processor (Flink)?',
                      desc: 'Constraint: Raw logs arrive in 50+ formats. Some are JSON, some are unstructured syslog, some are multi-line Java stack traces. We need to parse, enrich (add hostname, datacenter, environment labels), filter (drop debug logs in production), and route (security logs to a separate index) -- all at 500K events/sec. A dedicated stream processor handles this transformation at wire speed with exactly-once processing guarantees. It also powers real-time alerting by evaluating pattern rules on the stream.',
                    },
                    {
                      title: 'Why Elasticsearch for Hot Storage?',
                      desc: 'Constraint: Sub-second full-text search across terabytes of recent logs. Engineers need to search "error timeout connection refused" across all services in the last hour and get results in <500ms. This requires an inverted index -- the same data structure that powers Google. Elasticsearch builds inverted indexes on every field, enabling both full-text search and structured queries. No other database combines full-text search with horizontal scaling as effectively.',
                    },
                    {
                      title: 'Why ClickHouse for Analytics?',
                      desc: 'Constraint: Aggregation queries like "count errors by service per hour for the last 30 days" need to scan billions of rows. Elasticsearch handles this but is 5-10x slower than a columnar database for analytical aggregations. ClickHouse stores data in columns, enabling 100x compression on low-cardinality fields (severity, hostname) and vectorized query execution. It complements Elasticsearch: ES for full-text search, ClickHouse for analytics.',
                    },
                    {
                      title: 'Why S3 for Cold Storage?',
                      desc: 'Constraint: 90-day to 7-year retention requirements (compliance). Storing 3.6PB/year on Elasticsearch would cost $4.3M/year in SSD alone. S3 costs $83K/month for the same data -- a 4x reduction. Cold data is rarely queried (maybe once per quarter for audits), so the higher query latency of S3 (seconds instead of milliseconds) is an acceptable trade-off. We use Parquet format on S3 for efficient columnar reads during historical queries.',
                    },
                    {
                      title: 'Why Grafana for Visualization (Not Kibana Alone)?',
                      desc: 'Constraint: Engineers need a single pane of glass for logs, metrics, and traces. Kibana is tightly coupled to Elasticsearch. Grafana supports multiple data sources -- Elasticsearch for logs, Prometheus for metrics, and Jaeger for traces -- in a single dashboard. This unified view is critical during incident response when engineers need to correlate a log error with a metric spike and a trace span in one screen.',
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
                    Notice that we did not start with "let us use the ELK Stack." We started with constraints
                    (throughput, latency, retention cost) and derived the technology choices. This is the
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows a <strong>layered pipeline architecture</strong> where data flows left-to-right
                  from sources through collection, buffering, processing, indexing, and finally to query
                  and visualization. Each layer is independently scalable.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.2)', padding: 20 }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Log Aggregation System - High-Level Architecture</text>

                    {/* Source Layer */}
                    <rect x="20" y="60" width="130" height="160" rx="10" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="85" y="82" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">SOURCES</text>
                    <rect x="32" y="92" width="106" height="28" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                    <text x="85" y="110" textAnchor="middle" fill="#e2e8f0" fontSize="10">App Services</text>
                    <rect x="32" y="126" width="106" height="28" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                    <text x="85" y="144" textAnchor="middle" fill="#e2e8f0" fontSize="10">K8s Containers</text>
                    <rect x="32" y="160" width="106" height="28" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                    <text x="85" y="178" textAnchor="middle" fill="#e2e8f0" fontSize="10">Load Balancers</text>
                    <rect x="32" y="194" width="106" height="28" rx="6" fill="rgba(99, 102, 241, 0.25)" stroke="#6366f1" strokeWidth="1" />
                    <text x="85" y="212" textAnchor="middle" fill="#e2e8f0" fontSize="10">Databases / Infra</text>

                    {/* Arrow: Sources -> Agents */}
                    <line x1="150" y1="140" x2="185" y2="140" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Agent Layer */}
                    <rect x="185" y="80" width="110" height="120" rx="10" fill="rgba(34, 197, 94, 0.15)" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="240" y="100" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">LOG AGENTS</text>
                    <rect x="197" y="110" width="86" height="24" rx="5" fill="rgba(34, 197, 94, 0.25)" stroke="#22c55e" strokeWidth="1" />
                    <text x="240" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="9">Filebeat</text>
                    <rect x="197" y="140" width="86" height="24" rx="5" fill="rgba(34, 197, 94, 0.25)" stroke="#22c55e" strokeWidth="1" />
                    <text x="240" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9">Fluentd</text>
                    <rect x="197" y="170" width="86" height="24" rx="5" fill="rgba(34, 197, 94, 0.25)" stroke="#22c55e" strokeWidth="1" />
                    <text x="240" y="186" textAnchor="middle" fill="#e2e8f0" fontSize="9">Vector</text>

                    {/* Arrow: Agents -> Kafka */}
                    <line x1="295" y1="140" x2="340" y2="140" stroke="#22c55e" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Kafka */}
                    <rect x="340" y="70" width="130" height="140" rx="10" fill="rgba(249, 115, 22, 0.15)" stroke="#f97316" strokeWidth="1.5" />
                    <text x="405" y="92" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="600">KAFKA BUFFER</text>
                    <rect x="352" y="102" width="106" height="24" rx="5" fill="rgba(249, 115, 22, 0.25)" stroke="#f97316" strokeWidth="1" />
                    <text x="405" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="9">logs-raw topic</text>
                    <rect x="352" y="132" width="106" height="24" rx="5" fill="rgba(249, 115, 22, 0.25)" stroke="#f97316" strokeWidth="1" />
                    <text x="405" y="148" textAnchor="middle" fill="#e2e8f0" fontSize="9">logs-parsed topic</text>
                    <rect x="352" y="162" width="106" height="24" rx="5" fill="rgba(249, 115, 22, 0.25)" stroke="#f97316" strokeWidth="1" />
                    <text x="405" y="178" textAnchor="middle" fill="#e2e8f0" fontSize="9">alerts topic</text>
                    <text x="405" y="204" textAnchor="middle" fill="#fdba74" fontSize="9">60 partitions, 72h retention</text>

                    {/* Arrow: Kafka -> Processor */}
                    <line x1="470" y1="140" x2="510" y2="140" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Stream Processor */}
                    <rect x="510" y="80" width="130" height="120" rx="10" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="575" y="100" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">STREAM PROCESSOR</text>
                    <rect x="522" y="110" width="106" height="24" rx="5" fill="rgba(236, 72, 153, 0.25)" stroke="#ec4899" strokeWidth="1" />
                    <text x="575" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="9">Parse / Normalize</text>
                    <rect x="522" y="140" width="106" height="24" rx="5" fill="rgba(236, 72, 153, 0.25)" stroke="#ec4899" strokeWidth="1" />
                    <text x="575" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="9">Enrich / Filter</text>
                    <rect x="522" y="170" width="106" height="24" rx="5" fill="rgba(236, 72, 153, 0.25)" stroke="#ec4899" strokeWidth="1" />
                    <text x="575" y="186" textAnchor="middle" fill="#e2e8f0" fontSize="9">Route / Alert Eval</text>

                    {/* Arrow: Processor -> ES */}
                    <line x1="640" y1="120" x2="690" y2="90" stroke="#ec4899" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    {/* Arrow: Processor -> ClickHouse */}
                    <line x1="640" y1="140" x2="690" y2="200" stroke="#ec4899" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Elasticsearch (Hot/Warm) */}
                    <rect x="690" y="50" width="150" height="100" rx="10" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="765" y="72" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">ELASTICSEARCH</text>
                    <rect x="702" y="82" width="56" height="24" rx="5" fill="rgba(239, 68, 68, 0.3)" stroke="#ef4444" strokeWidth="1" />
                    <text x="730" y="98" textAnchor="middle" fill="#fca5a5" fontSize="9">Hot</text>
                    <rect x="764" y="82" width="64" height="24" rx="5" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="796" y="98" textAnchor="middle" fill="#fcd34d" fontSize="9">Warm</text>
                    <text x="765" y="142" textAnchor="middle" fill="#93c5fd" fontSize="9">Inverted Index + Full-Text</text>

                    {/* ClickHouse */}
                    <rect x="690" y="175" width="150" height="70" rx="10" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="765" y="197" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">CLICKHOUSE</text>
                    <text x="765" y="218" textAnchor="middle" fill="#c4b5fd" fontSize="9">Columnar Analytics</text>
                    <text x="765" y="235" textAnchor="middle" fill="#c4b5fd" fontSize="9">Aggregations + Metrics</text>

                    {/* Arrow: ES -> S3 */}
                    <line x1="840" y1="100" x2="870" y2="100" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="870" y1="100" x2="870" y2="340" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="870" y1="340" x2="690" y2="340" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* S3 Cold Storage */}
                    <rect x="530" y="310" width="160" height="70" rx="10" fill="rgba(20, 184, 166, 0.15)" stroke="#14b8a6" strokeWidth="1.5" />
                    <text x="610" y="332" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="600">S3 COLD STORAGE</text>
                    <text x="610" y="350" textAnchor="middle" fill="#5eead4" fontSize="9">Parquet format, 90d+ data</text>
                    <text x="610" y="367" textAnchor="middle" fill="#5eead4" fontSize="9">$0.023/GB/month</text>

                    {/* Arrow from processor to S3 for direct archival */}
                    <line x1="575" y1="200" x2="575" y2="310" stroke="#14b8a6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Query Layer */}
                    <rect x="690" y="280" width="150" height="100" rx="10" fill="rgba(34, 211, 238, 0.15)" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="765" y="302" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">QUERY LAYER</text>
                    <rect x="702" y="312" width="126" height="24" rx="5" fill="rgba(34, 211, 238, 0.25)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="765" y="328" textAnchor="middle" fill="#e2e8f0" fontSize="9">Unified Query API</text>
                    <rect x="702" y="342" width="126" height="24" rx="5" fill="rgba(34, 211, 238, 0.25)" stroke="#22d3ee" strokeWidth="1" />
                    <text x="765" y="358" textAnchor="middle" fill="#e2e8f0" fontSize="9">Cross-tier Federation</text>

                    {/* Arrow: ES -> Query */}
                    <line x1="765" y1="150" x2="765" y2="280" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Visualization */}
                    <rect x="900" y="180" width="160" height="200" rx="10" fill="rgba(251, 191, 36, 0.15)" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="980" y="202" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">VISUALIZATION</text>
                    <rect x="912" y="212" width="136" height="24" rx="5" fill="rgba(251, 191, 36, 0.25)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="980" y="228" textAnchor="middle" fill="#e2e8f0" fontSize="9">Grafana Dashboards</text>
                    <rect x="912" y="242" width="136" height="24" rx="5" fill="rgba(251, 191, 36, 0.25)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="980" y="258" textAnchor="middle" fill="#e2e8f0" fontSize="9">Kibana (ES native)</text>
                    <rect x="912" y="272" width="136" height="24" rx="5" fill="rgba(251, 191, 36, 0.25)" stroke="#fbbf24" strokeWidth="1" />
                    <text x="980" y="288" textAnchor="middle" fill="#e2e8f0" fontSize="9">Log Explorer UI</text>
                    <rect x="912" y="312" width="136" height="24" rx="5" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="1" />
                    <text x="980" y="328" textAnchor="middle" fill="#fca5a5" fontSize="9">Alert Manager</text>
                    <rect x="912" y="342" width="136" height="24" rx="5" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="1" />
                    <text x="980" y="358" textAnchor="middle" fill="#fca5a5" fontSize="9">PagerDuty / Slack</text>

                    {/* Arrow: Query -> Viz */}
                    <line x1="840" y1="330" x2="900" y2="300" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Alerts from processor */}
                    <line x1="640" y1="180" x2="650" y2="180" stroke="#ef4444" strokeWidth="1.5" />
                    <line x1="650" y1="180" x2="650" y2="450" stroke="#ef4444" strokeWidth="1.5" />
                    <line x1="650" y1="450" x2="980" y2="450" stroke="#ef4444" strokeWidth="1.5" />
                    <line x1="980" y1="450" x2="980" y2="380" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <text x="810" y="465" textAnchor="middle" fill="#fca5a5" fontSize="9">Real-time Alert Path</text>

                    {/* Metrics Sidecar */}
                    <rect x="20" y="280" width="130" height="70" rx="10" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="85" y="302" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">PROMETHEUS</text>
                    <text x="85" y="320" textAnchor="middle" fill="#c4b5fd" fontSize="9">Pipeline Metrics</text>
                    <text x="85" y="337" textAnchor="middle" fill="#c4b5fd" fontSize="9">Ingestion Lag / QPS</text>

                    {/* Arrow: Prometheus -> Grafana */}
                    <line x1="150" y1="315" x2="250" y2="315" stroke="#8b5cf6" strokeWidth="1.5" />
                    <line x1="250" y1="315" x2="250" y2="480" stroke="#8b5cf6" strokeWidth="1.5" />
                    <line x1="250" y1="480" x2="980" y2="480" stroke="#8b5cf6" strokeWidth="1.5" />
                    <line x1="980" y1="480" x2="980" y2="380" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Flow labels */}
                    <text x="168" y="130" textAnchor="middle" fill="#94a3b8" fontSize="8">stdout/file</text>
                    <text x="318" y="130" textAnchor="middle" fill="#94a3b8" fontSize="8">gRPC/HTTP</text>
                    <text x="490" y="130" textAnchor="middle" fill="#94a3b8" fontSize="8">consume</text>
                    <text x="668" y="78" textAnchor="middle" fill="#94a3b8" fontSize="8">index</text>
                    <text x="668" y="195" textAnchor="middle" fill="#94a3b8" fontSize="8">insert</text>

                    {/* Arrowhead marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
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
                      title: 'Source Layer (Applications, Containers, Infrastructure)',
                      desc: 'Every running process generates logs. Applications write to stdout/stderr (12-factor app pattern), containers capture this via the container runtime, load balancers write access logs, databases write query logs. The key design principle: sources should never be aware of the logging infrastructure. They write to stdout or a local file, and the agent handles the rest.',
                    },
                    {
                      title: 'Collection Layer (Log Agents)',
                      desc: 'Lightweight agents run on every host or as sidecar containers. They tail log files, parse basic structure, add host-level metadata (hostname, IP, container ID), and ship to Kafka. Agents buffer locally (on-disk queue) when downstream is unavailable. Why agents instead of direct SDK integration? Because agents decouple applications from the logging backend. If you switch from Elasticsearch to ClickHouse, you change agent config, not application code.',
                    },
                    {
                      title: 'Buffer Layer (Kafka)',
                      desc: 'Kafka absorbs write bursts and decouples producers from consumers. With 60+ partitions, it handles 1.5M events/sec during spikes. Messages are retained for 72 hours, providing a safety net during downstream outages. Multiple consumer groups can read the same data independently: one for indexing, one for alerting, one for archival. Kafka is the backbone that makes the entire pipeline resilient.',
                    },
                    {
                      title: 'Processing Layer (Flink / Stream Processor)',
                      desc: 'Consumes from Kafka, applies parsing (grok patterns, JSON extraction), enrichment (add geo-IP, service catalog metadata), filtering (drop debug/trace logs based on policy), and routing (security logs to dedicated index, metrics to ClickHouse). Also evaluates real-time alert rules. Why a stream processor and not Logstash? Logstash is single-threaded per pipeline and lacks stateful processing. Flink supports windowed aggregations, exactly-once semantics, and horizontal scaling.',
                    },
                    {
                      title: 'Index and Storage Layer (Elasticsearch + ClickHouse + S3)',
                      desc: 'Three engines, each optimized for its access pattern. Elasticsearch: inverted index for full-text search on recent data (0-7 days). ClickHouse: columnar storage for analytical queries and aggregations (0-30 days). S3: Parquet files for compliance archival (30-365+ days). A unified query layer federates across all three, so engineers do not need to know where data physically resides.',
                    },
                    {
                      title: 'Visualization and Alerting Layer (Grafana + Alert Manager)',
                      desc: 'Grafana provides dashboards for log exploration, metrics correlation, and team-specific views. Alert Manager evaluates rules from two sources: stream-based alerts (from Flink, for real-time patterns) and query-based alerts (from Elasticsearch, for periodic checks). Notifications route to Slack, PagerDuty, or email based on severity and on-call schedules.',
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

          {/* ============ LOG COLLECTION & SHIPPING ============ */}
          <section id="collection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Log Collection and Shipping
                </h2>
                <p>
                  The collection layer is the first mile of the pipeline. It must be lightweight (minimal
                  resource footprint on production hosts), reliable (never lose logs), and universal (support
                  every log format and source type). Getting this wrong means everything downstream is
                  missing data.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Agent Deployment Patterns
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>How It Works</th>
                        <th>Best For</th>
                        <th>Trade-offs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DaemonSet Agent</td>
                        <td>One agent per node. Reads all container logs from the node filesystem (/var/log/containers/)</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> environments</td>
                        <td>Simpler deployment, shared resources. A noisy container can overwhelm the agent for all pods on that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar Agent</td>
                        <td>One agent per pod, running as a sidecar container alongside the application container</td>
                        <td>High-volume services, custom parsing per service</td>
                        <td>Better isolation but higher resource overhead (one agent per pod instead of per node). 500 pods = 500 agent instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Library/SDK Shipping</td>
                        <td>Application uses a logging library that ships logs directly to Kafka via gRPC</td>
                        <td>Low-latency requirements, custom structured logging</td>
                        <td>Couples application to logging infrastructure. If Kafka endpoint changes, all apps must redeploy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Host-Based Agent</td>
                        <td>Traditional agent installed on bare-metal or VM hosts. Tails log files and ships to pipeline.</td>
                        <td>Legacy infrastructure, non-containerized workloads</td>
                        <td>Well-proven pattern but requires host-level access for installation and configuration management.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Structured Logging: The Foundation of Queryability
                </h3>
                <p>
                  Unstructured log lines like <code>ERROR: connection timeout after 30s to db-primary</code>{' '}
                  are human-readable but machine-hostile. Parsing them requires fragile regex patterns that
                  break with every log format change. Structured logging emits JSON from the source, making
                  every field queryable without parsing:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Structured Log Event</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "timestamp": "2026-02-16T14:23:45.123Z",
  "level": "ERROR",
  "service": "payment-service",
  "host": "k8s-node-042",
  "container_id": "a1b2c3d4e5f6",
  "trace_id": "abc123def456",
  "span_id": "789xyz",
  "message": "Connection timeout to database",
  "error": {
    "type": "ConnectionTimeoutError",
    "target": "db-primary.internal:5432",
    "timeout_ms": 30000,
    "retry_count": 3
  },
  "context": {
    "user_id": "u_98765",
    "request_id": "req_xyz123",
    "endpoint": "/api/v1/checkout"
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Structured Logging Matters at Scale</strong>
                    <br />
                    With structured JSON logs, the query "find all timeout errors in payment-service targeting
                    db-primary in the last hour" becomes a simple <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>{' '}
                    query on indexed fields: <code>service:payment-service AND error.type:ConnectionTimeoutError AND error.target:db-primary*</code>.
                    Without structured logging, you would need full-text regex search across raw text -- 100x slower
                    and far less reliable. The best log aggregation system in the world cannot fix unstructured logs.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Agent Reliability: Local Buffering and Backpressure
                </h3>
                <p>
                  Agents must never lose logs, even when the downstream pipeline is unavailable. This requires
                  two mechanisms:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>On-disk queue:</strong> When the agent cannot reach{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>, it writes events to a local disk queue
                    (typically 1-5GB). When connectivity resumes, the queue drains automatically. This
                    survives pipeline outages of up to several hours.
                  </li>
                  <li>
                    <strong>Backpressure propagation:</strong> If the local queue fills up (disk full), the
                    agent applies backpressure: it slows down reading from log files. Log files continue
                    to grow on disk (managed by logrotate), and the agent resumes from the last checkpoint
                    when capacity returns. This is better than dropping logs silently.
                  </li>
                  <li>
                    <strong>Checkpoint tracking:</strong> Each agent maintains a registry file that records
                    the last-read byte offset of every log file. If the agent crashes and restarts, it resumes
                    from the last checkpoint, not from the beginning. This prevents both data loss and
                    duplicate processing.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Agent Resource Budgets</strong>
                    <br />
                    In production, agents are typically constrained to 100-200MB of RAM and 5-10% of one CPU core.
                    At 50TB/day across 10,000 hosts, each host generates ~5GB/day on average. A well-configured
                    Filebeat agent handles this within the resource budget. The DaemonSet pattern on Kubernetes
                    uses resource limits and requests to enforce these boundaries.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INGESTION PIPELINE & PARSING ============ */}
          <section id="ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Ingestion Pipeline and Parsing
                </h2>
                <p>
                  The ingestion pipeline transforms raw log lines into structured, enriched events ready
                  for indexing. This is where <TechTooltip techId="kafka">Kafka</TechTooltip> and{' '}
                  <TechTooltip techId="flink">Flink</TechTooltip> work together to provide durable,
                  high-throughput, exactly-once processing.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Kafka Topic Design
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Topic</th>
                        <th>Partitions</th>
                        <th>Retention</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>logs-raw</td>
                        <td>60</td>
                        <td>72 hours</td>
                        <td>Raw log events from agents. Partitioned by service name for processing locality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>logs-parsed</td>
                        <td>60</td>
                        <td>24 hours</td>
                        <td>Parsed and enriched events, ready for indexing. Consumed by ES and ClickHouse writers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>logs-failed</td>
                        <td>10</td>
                        <td>7 days</td>
                        <td>Dead letter queue for events that failed parsing. Reviewed and reprocessed manually.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>alerts-stream</td>
                        <td>20</td>
                        <td>24 hours</td>
                        <td>Alert events generated by the stream processor. Consumed by Alert Manager.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why 60 Partitions?</strong>
                    <br />
                    Each Kafka partition supports roughly 25K messages/sec write throughput. To handle
                    1.5M events/sec (peak), we need at least 60 partitions: 1,500,000 / 25,000 = 60.
                    Partitioning by service name ensures that all logs from the same service land on
                    the same partition, enabling ordered processing per service. This also allows the
                    stream processor to scale to 60 parallel consumer instances.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Log Parsing Strategies
                </h3>
                <p>
                  The stream processor must handle dozens of log formats. Here are the three primary
                  parsing strategies used in production:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📝',
                      title: 'JSON Passthrough',
                      desc: 'If the log event is already valid JSON (from services using structured logging), no parsing is needed. The processor validates the schema, adds pipeline metadata (ingestion timestamp, pipeline version), and passes it through. This is the fastest path -- zero regex, zero allocation.',
                    },
                    {
                      icon: '🔍',
                      title: 'Grok Pattern Matching',
                      desc: 'For unstructured logs (syslog, Apache access logs, legacy apps), grok patterns extract fields using named regex groups. Example: "%{IP:client_ip} - %{USER:user} \\[%{HTTPDATE:timestamp}\\] \\"%{WORD:method} %{URIPATHPARAM:request}\\\"" parses Apache combined log format into structured fields.',
                    },
                    {
                      icon: '📑',
                      title: 'Multi-line Joining',
                      desc: 'Java stack traces, Python tracebacks, and Go panics span multiple lines. The processor uses a start-pattern (e.g., timestamp at line start) to join continuation lines into a single event. Without this, a 20-line stack trace becomes 20 separate log events, none of them useful individually.',
                    },
                    {
                      icon: '🏷️',
                      title: 'Field Enrichment',
                      desc: 'After parsing, the processor enriches events with metadata from external sources: geo-IP lookup for client IPs, service catalog for team ownership, deployment metadata for version tagging. These enriched fields enable powerful queries like "show all errors from team-checkout in production during deploy v2.4.1."',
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
                  Pipeline Processing Flow
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pipeline Configuration (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Flink Processing Pipeline Stages
pipeline:
  input:
    kafka:
      topic: logs-raw
      group: log-processor
      auto_offset_reset: latest

  processors:
    # Stage 1: Detect format and parse
    - detect_format:
        if: "is_json(message)"
        then: json_parse
        else: grok_match

    # Stage 2: Normalize timestamp to UTC ISO-8601
    - normalize_timestamp:
        source_field: timestamp
        target_format: "yyyy-MM-dd'T'HH:mm:ss.SSSZ"
        timezone: UTC

    # Stage 3: Enrich with metadata
    - enrich:
        geo_ip: { source: client_ip, target: geo }
        service_catalog: { source: service, target: team }

    # Stage 4: Filter by policy
    - filter:
        drop_if: "level == 'DEBUG' AND env == 'production'"
        sample_if: "level == 'TRACE'" # 1% sampling

    # Stage 5: Route to output
    - route:
        security_logs: "service MATCHES 'auth-*' OR level == 'AUDIT'"
        metrics: "type == 'access_log'"
        default: "logs-parsed"

  output:
    kafka:
      topic: logs-parsed
    dead_letter:
      topic: logs-failed`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Debug Log Problem</strong>
                    <br />
                    In many organizations, DEBUG and TRACE logs account for 60-80% of total volume but are
                    rarely queried. Filtering them at the pipeline level (not at the source) saves enormous
                    storage and indexing costs while preserving the ability to re-enable them by changing a
                    pipeline config. At 50TB/day, dropping DEBUG logs could reduce ingestion to 15TB/day --
                    a 70% cost reduction in storage alone.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INDEXING & STORAGE STRATEGY ============ */}
          <section id="storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Indexing and Storage Strategy
                </h2>
                <p>
                  Storage is the largest cost center in a log aggregation system. The strategy uses a
                  <strong> hot/warm/cold tiering model</strong> inspired by ILM (Index Lifecycle Management)
                  in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>. Each tier is optimized
                  for a different access frequency and cost point.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Age</th>
                        <th>Storage Type</th>
                        <th>Query Latency</th>
                        <th>Cost/GB/month</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Hot</td>
                        <td>0-7 days</td>
                        <td>NVMe SSD (Elasticsearch)</td>
                        <td>&lt;500ms</td>
                        <td>$0.10</td>
                        <td>Active debugging, real-time search. Full inverted index, all replicas active. Optimized for both read and write.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Warm</td>
                        <td>7-30 days</td>
                        <td>SAS HDD (Elasticsearch)</td>
                        <td>1-5s</td>
                        <td>$0.03</td>
                        <td>Recent investigation. Index is read-only (force-merged to 1 segment), replica count reduced from 2 to 1. 3x cheaper than hot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>Cold</td>
                        <td>30-90 days</td>
                        <td>Frozen index (S3-backed)</td>
                        <td>5-30s</td>
                        <td>$0.023</td>
                        <td>Compliance and rare searches. Elasticsearch searchable snapshots: index metadata cached locally, data fetched from S3 on demand. 4x cheaper than warm.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#6366f1' }}>Archive</td>
                        <td>90+ days</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> Glacier</td>
                        <td>Minutes to hours</td>
                        <td>$0.004</td>
                        <td>Regulatory retention (GDPR, SOC2, HIPAA). Parquet format for occasional analytical queries. 25x cheaper than hot.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Elasticsearch Index Design
                </h3>
                <p>
                  Elasticsearch indexes are organized by time and service. The naming convention
                  <code> logs-{'{service}'}-{'{yyyy.MM.dd}'}</code> creates one index per service per day.
                  This enables efficient time-based queries (search only today's index for recent issues)
                  and per-service retention policies (keep security logs for 365 days, debug logs for 7 days).
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Elasticsearch Index Template</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`PUT _index_template/logs-template
{
  "index_patterns": ["logs-*"],
  "template": {
    "settings": {
      "number_of_shards": 5,
      "number_of_replicas": 1,
      "codec": "best_compression",
      "refresh_interval": "5s",
      "translog.durability": "async",
      "translog.sync_interval": "30s",
      "merge.scheduler.max_thread_count": 1
    },
    "mappings": {
      "properties": {
        "@timestamp":  { "type": "date" },
        "level":       { "type": "keyword" },
        "service":     { "type": "keyword" },
        "host":        { "type": "keyword" },
        "trace_id":    { "type": "keyword" },
        "message":     { "type": "text", "analyzer": "standard" },
        "error.type":  { "type": "keyword" },
        "error.stack": { "type": "text", "index": false }
      },
      "dynamic_templates": [{
        "strings_as_keywords": {
          "match_mapping_type": "string",
          "mapping": { "type": "keyword", "ignore_above": 256 }
        }
      }]
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Key Index Settings Explained</strong>
                    <br />
                    <strong>refresh_interval: 5s</strong> -- Elasticsearch makes new documents searchable every
                    refresh interval. Default is 1s, but at 500K events/sec, refreshing every second creates
                    too many small segments. 5s reduces segment creation by 5x with minimal impact on search
                    freshness.
                    <br /><br />
                    <strong>translog.durability: async</strong> -- Instead of fsyncing the transaction log on
                    every index operation (default), async mode fsyncs every 30s. This increases write throughput
                    by 30-40% at the risk of losing up to 30s of data if the node crashes. For logs (not financial
                    transactions), this trade-off is acceptable because Kafka retains the data for 72 hours --
                    we can replay from Kafka.
                    <br /><br />
                    <strong>error.stack: index: false</strong> -- Stack traces are stored but not indexed.
                    Indexing a 50-line stack trace creates thousands of terms in the inverted index, consuming
                    disk and slowing queries, but nobody searches for a specific line number in a stack trace.
                    Store it for display, don't index it for search.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Index Lifecycle Management (ILM) Policy
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Hot Phase (Day 0-7)',
                      desc: 'New data is written to hot-tier nodes with NVMe SSDs. Index has 5 primary shards and 1 replica (10 shards total). Refresh interval is 5 seconds. Rollover trigger: when index reaches 50GB or 7 days old, a new index is created and the old one transitions to warm.',
                    },
                    {
                      title: 'Warm Phase (Day 7-30)',
                      desc: 'Index is moved to warm-tier nodes with HDD storage. Force-merge reduces segments from hundreds to 1 (eliminates merge overhead, improves search speed on HDD). Replica count reduced from 1 to 0 for space savings. Index is now read-only. Shrink from 5 shards to 1 shard (data is sorted by timestamp, single-shard queries are faster).',
                    },
                    {
                      title: 'Cold Phase (Day 30-90)',
                      desc: 'Index is converted to a searchable snapshot backed by S3. Local storage is freed. Queries hit S3 with local caching of frequently accessed segments. Latency increases to 5-30s but cost drops by 4x. This is where the majority of data lives by volume.',
                    },
                    {
                      title: 'Delete / Archive Phase (Day 90+)',
                      desc: 'Index is either deleted (if retention policy allows) or archived to S3 Glacier in Parquet format. Glacier retrieval takes minutes to hours, suitable only for compliance audits. After the maximum retention period (e.g., 7 years for financial logs), data is permanently deleted.',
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
                  Compression Ratios and Storage Economics
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Raw Size</th>
                        <th>Compressed (ES)</th>
                        <th>Compression Ratio</th>
                        <th>Monthly Cost (Hot)</th>
                        <th>Monthly Cost (S3)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application Logs (JSON)</td>
                        <td>30 TB/day</td>
                        <td>6 TB/day</td>
                        <td>5:1</td>
                        <td>$18,000</td>
                        <td>$4,140</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Logs (structured)</td>
                        <td>12 TB/day</td>
                        <td>1.5 TB/day</td>
                        <td>8:1</td>
                        <td>$4,500</td>
                        <td>$1,035</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System Logs (syslog)</td>
                        <td>5 TB/day</td>
                        <td>1.25 TB/day</td>
                        <td>4:1</td>
                        <td>$3,750</td>
                        <td>$863</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Security/Audit Logs</td>
                        <td>3 TB/day</td>
                        <td>0.75 TB/day</td>
                        <td>4:1</td>
                        <td>$2,250</td>
                        <td>$518</td>
                      </tr>
                      <tr style={{ borderTop: '2px solid rgba(99, 102, 241, 0.3)' }}>
                        <td style={{ fontWeight: 700, color: '#60a5fa' }}>TOTAL</td>
                        <td style={{ fontWeight: 700 }}>50 TB/day</td>
                        <td style={{ fontWeight: 700 }}>9.5 TB/day</td>
                        <td style={{ fontWeight: 700 }}>5.3:1 avg</td>
                        <td style={{ fontWeight: 700 }}>$28,500/mo (7d)</td>
                        <td style={{ fontWeight: 700 }}>$6,556/mo</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cost Impact of Tiering</strong>
                    <br />
                    Without tiering (all data on hot SSD for 90 days): 9.5TB/day x 90 days x $0.10/GB =
                    <strong> $85,500/month</strong>. With hot/warm/cold tiering: 7 days hot + 23 days warm +
                    60 days cold = <strong>$19,200/month</strong>. Tiering reduces storage costs by{' '}
                    <strong>77%</strong>. This is the single most impactful architectural decision for cost.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEARCH & QUERY ENGINE ============ */}
          <section id="search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Search and Query Engine
                </h2>
                <p>
                  The search engine is how engineers interact with the log aggregation system. It must
                  support full-text search ("find all logs containing 'connection refused'"), structured
                  queries ("service:auth-service AND level:ERROR"), and analytical aggregations ("count
                  errors by service per hour"). <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>{' '}
                  powers all three through its inverted index architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  How the Inverted Index Works for Logs
                </h3>
                <p>
                  An inverted index is a map from <strong>terms to document IDs</strong>. When a log event
                  with the message "connection timeout to database" is indexed, Elasticsearch tokenizes it
                  into terms: ["connection", "timeout", "to", "database"]. Each term points to the list
                  of documents containing it. A search for "connection timeout" finds the intersection of
                  both term posting lists -- in microseconds, regardless of how many total documents exist.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Term</th>
                        <th>Document IDs</th>
                        <th>Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>connection</td>
                        <td><code>[doc_1, doc_47, doc_1023, doc_5891, ...]</code></td>
                        <td>245,891</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>timeout</td>
                        <td><code>[doc_1, doc_302, doc_1023, doc_8844, ...]</code></td>
                        <td>89,234</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>database</td>
                        <td><code>[doc_1, doc_47, doc_519, doc_1023, ...]</code></td>
                        <td>412,567</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>connection AND timeout</td>
                        <td><code>[doc_1, doc_1023, ...]</code> (intersection)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>12,445</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Patterns and Performance
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Example</th>
                        <th>Execution Strategy</th>
                        <th>P99 Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full-Text Search</td>
                        <td><code>"connection refused" AND service:api-gateway</code></td>
                        <td>Inverted index lookup on "message" field, filter by keyword "service". Fan out to all shards in target time range.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>&lt;500ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Keyword Filter</td>
                        <td><code>level:ERROR AND host:k8s-node-042</code></td>
                        <td>Direct keyword lookup in doc-values (columnar storage within ES). No text analysis needed. Extremely fast.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>&lt;100ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-Range Aggregation</td>
                        <td><code>Count errors by service, last 24h, 1h buckets</code></td>
                        <td>Date histogram aggregation on @timestamp, sub-aggregation on "service" keyword. Scans doc-values, not inverted index.</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>1-3s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trace Correlation</td>
                        <td><code>trace_id:abc123def456</code></td>
                        <td>Keyword exact match. Single-term lookup in inverted index. Returns all log events for one request across all services.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>&lt;200ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Historical Search (Cold)</td>
                        <td><code>level:ERROR AND service:auth, last 60 days</code></td>
                        <td>Federated query across hot, warm, and cold tiers. Cold tier fetches from S3 searchable snapshots. Slower but complete.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>5-30s</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search Throughput and Cluster Sizing
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Elasticsearch Cluster Sizing</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Hot Tier Nodes (write + search)
hot_nodes:
  count: 25
  instance: i3en.2xlarge (8 vCPU, 64GB RAM, 2x 2.5TB NVMe)
  storage_per_node: 5TB usable (2x replication)
  total_hot_storage: 125TB (holds ~12 days at 10TB/day)
  indexing_throughput: 20K events/sec per node
  total_throughput: 500K events/sec

# Warm Tier Nodes (read-only)
warm_nodes:
  count: 15
  instance: d3en.2xlarge (8 vCPU, 32GB RAM, 6x 2TB HDD)
  storage_per_node: 12TB usable
  total_warm_storage: 180TB (holds ~18 days at 10TB/day)

# Master Nodes (cluster coordination)
master_nodes:
  count: 3
  instance: m6i.xlarge (4 vCPU, 16GB RAM)

# Coordinating Nodes (query routing)
coordinating_nodes:
  count: 5
  instance: c6i.2xlarge (8 vCPU, 16GB RAM)
  purpose: Fan-out queries to data nodes, merge results

# Search Performance Targets
search_targets:
  simple_query_p50: 50ms
  simple_query_p99: 500ms
  aggregation_p50: 500ms
  aggregation_p99: 3s
  concurrent_searches: 50
  search_throughput: 200 queries/sec max`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Coordinating Nodes?</strong>
                    <br />
                    When a search query arrives, it must fan out to all relevant shards, each shard executes
                    the query locally, and results are merged. Without dedicated coordinating nodes, data nodes
                    handle both indexing and query coordination. During heavy indexing (500K events/sec), query
                    coordination competes with indexing for CPU and memory, causing search latency spikes.
                    Dedicated coordinating nodes isolate the query path from the indexing path.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RETENTION & COMPLIANCE ============ */}
          <section id="retention">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📜</span>
                  Retention and Compliance
                </h2>
                <p>
                  Log retention is not just a technical problem -- it is a legal and compliance requirement.
                  Different log types have different retention mandates based on industry regulations (GDPR,
                  HIPAA, SOC2, PCI-DSS). The system must enforce these automatically with zero manual
                  intervention.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Retention Policies by Log Category
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Log Category</th>
                        <th>Hot Retention</th>
                        <th>Warm Retention</th>
                        <th>Cold/Archive</th>
                        <th>Regulatory Driver</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application Debug</td>
                        <td>3 days</td>
                        <td>4 days</td>
                        <td>None (deleted)</td>
                        <td>No regulatory requirement. Kept only for active debugging.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application Error</td>
                        <td>7 days</td>
                        <td>23 days</td>
                        <td>60 days (S3)</td>
                        <td>SLA reporting, post-mortem analysis.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access/Audit Logs</td>
                        <td>7 days</td>
                        <td>23 days</td>
                        <td>365 days (S3 Glacier)</td>
                        <td>SOC2 requires 1 year. PCI-DSS requires audit trail for all access to cardholder data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Security/Auth Logs</td>
                        <td>14 days</td>
                        <td>76 days</td>
                        <td>7 years (S3 Glacier Deep)</td>
                        <td>HIPAA requires 6 years. Financial regulations (SOX) require 7 years for audit trails.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure/System</td>
                        <td>7 days</td>
                        <td>23 days</td>
                        <td>90 days (S3)</td>
                        <td>Capacity planning, incident forensics. No strict regulatory requirement.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  GDPR and Data Privacy
                </h3>
                <p>
                  GDPR's "right to be forgotten" creates a unique challenge for log aggregation. If a user
                  requests deletion of their personal data, you must remove their data from logs too. But
                  logs are append-only, and Elasticsearch indexes are immutable segments.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Prevention over deletion:</strong> The best approach is to not log PII in the
                    first place. The stream processor masks or hashes personally identifiable fields (email,
                    IP addresses, usernames) before indexing. A user ID token replaces the actual email.
                  </li>
                  <li>
                    <strong>Pseudonymization:</strong> Use a reversible hash with a per-user salt stored
                    separately. For GDPR deletion, destroy the salt. The hashed values in logs become
                    permanently unresolvable, effectively "deleting" the personal data without modifying
                    log entries.
                  </li>
                  <li>
                    <strong>TTL-based deletion:</strong> For logs that do contain PII (e.g., auth logs
                    that must include the username for security auditing), the retention policy ensures
                    automatic deletion after the regulatory period expires. No manual intervention needed.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Immutability Paradox</strong>
                    <br />
                    Logs must be immutable for forensic integrity (you need to prove logs were not tampered
                    with), but GDPR requires deletability. The pseudonymization approach resolves this:
                    the log entries themselves are never modified (maintaining forensic integrity), but
                    destroying the salt makes any PII unrecoverable (satisfying GDPR). This is the
                    industry-standard approach used by Splunk, Elastic, and Datadog.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ VISUALIZATION & ALERTING ============ */}
          <section id="visualization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Visualization and Alerting Integration
                </h2>
                <p>
                  The visualization layer transforms raw log data into actionable insights.{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> serves as the unified observability
                  frontend, combining log exploration, metric dashboards, and alert management in a single
                  pane of glass.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dashboard Types
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔎',
                      title: 'Log Explorer',
                      desc: 'Free-form search interface. Engineers type queries, see matching log lines in reverse-chronological order, click to expand full context. Supports live tailing (WebSocket stream of new matching events). This is the primary debugging tool during incidents.',
                    },
                    {
                      icon: '📈',
                      title: 'Error Rate Dashboard',
                      desc: 'Time-series charts showing error rates by service, broken down by error type. Powered by Elasticsearch aggregations or ClickHouse queries. Includes anomaly detection overlays that highlight when error rates exceed historical baselines.',
                    },
                    {
                      icon: '🏥',
                      title: 'Service Health Overview',
                      desc: 'Heatmap of all services showing log volume, error percentage, and P99 latency. Green/yellow/red status indicators. Clicking a service drills down to its specific logs. Correlates log data with Prometheus metrics for complete health view.',
                    },
                    {
                      icon: '🔐',
                      title: 'Security Audit Dashboard',
                      desc: 'Tracks authentication events, access patterns, and security anomalies. Highlights failed login spikes, unusual access patterns, and privilege escalation attempts. Required for SOC2 audit evidence. Read-only access for compliance reviewers.',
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
                  Alerting Architecture
                </h3>
                <p>
                  The alerting system uses two complementary paths to balance latency and flexibility:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Alert Type</th>
                        <th>Source</th>
                        <th>Latency</th>
                        <th>Example</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream-Based</td>
                        <td><TechTooltip techId="flink">Flink</TechTooltip> processor</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>1-5 seconds</td>
                        <td>"More than 50 ERROR logs from auth-service in 60 seconds"</td>
                        <td>Critical, time-sensitive alerts that must fire immediately. Evaluates on the stream before data reaches Elasticsearch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query-Based</td>
                        <td>Elasticsearch scheduled query</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>30-60 seconds</td>
                        <td>"Error rate for payment-service exceeds 5% over the last 5 minutes"</td>
                        <td>Complex queries that require aggregation, percentage calculations, or correlation across multiple fields.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anomaly-Based</td>
                        <td>ML model on <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> data</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>5-15 minutes</td>
                        <td>"Log volume for order-service dropped 90% compared to same hour last week"</td>
                        <td>Detecting unknown-unknowns. Does not require predefined thresholds. Catches silent failures where services stop logging entirely.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Alert Routing and Deduplication
                </h3>
                <p>
                  Raw alerts without routing and deduplication create noise that engineers learn to ignore.
                  The Alert Manager implements three key mechanisms:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Grouping:</strong> Related alerts are grouped by service + error type. Instead
                    of receiving 500 individual "timeout" alerts during a database outage, the on-call
                    engineer receives one grouped alert: "500 timeout errors in payment-service over 5 min."
                  </li>
                  <li>
                    <strong>Deduplication:</strong> If the same alert fires repeatedly within a configurable
                    window (e.g., 5 minutes), only the first notification is sent. Subsequent occurrences
                    update the alert count but do not trigger new pages.
                  </li>
                  <li>
                    <strong>Routing:</strong> Alerts route to the owning team based on the service field.
                    Payment-service alerts go to the payments team's Slack channel and PagerDuty rotation.
                    Auth-service alerts go to the security team. Routing rules are defined in a YAML config
                    managed by each team.
                  </li>
                  <li>
                    <strong>Escalation:</strong> If an alert is not acknowledged within 15 minutes, it
                    escalates from the primary on-call to the secondary. After 30 minutes, it escalates
                    to the engineering manager. This ensures no critical alert goes unaddressed.
                  </li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>The Log-Metric-Trace Triangle</strong>
                    <br />
                    The most powerful dashboards correlate all three signals. When an alert fires for
                    elevated error rates (from logs), the engineer sees the corresponding latency spike
                    (from <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics) and can
                    click through to the specific request trace showing where the slowdown occurred. This
                    three-signal correlation reduces mean time to resolution (MTTR) from hours to minutes.
                    Grafana supports this natively through its data source linking feature.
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
                  estimation. We do not apply scaling techniques randomly -- each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Kafka Partition Scaling',
                      desc: 'Each Kafka partition handles ~25K msgs/sec. To scale ingestion, increase partitions. 60 partitions handle 1.5M events/sec peak. Partitioning by service name ensures ordering within a service while distributing load across brokers. Adding partitions is a live operation -- no downtime.',
                    },
                    {
                      icon: '📦',
                      title: 'Elasticsearch Shard Management',
                      desc: <>Time-based indexes (one per day per service) keep shard count manageable. Each shard targets 30-50GB. <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> recommends max 20 shards per GB of heap. With 64GB heap per node, that is 1,280 shards per node. Our 25 hot nodes support 32,000 shards total -- enough for years of daily indexes.</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Consumer Group Scaling',
                      desc: <>Flink consumer parallelism matches Kafka partition count. To process faster, increase both. Each Flink task slot processes one partition. 60 partitions = 60 parallel processors. If processing falls behind (consumer lag &gt; 1 minute), auto-scaling adds more <TechTooltip techId="flink">Flink</TechTooltip> task managers.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Collection',
                      desc: 'For global deployments, run regional Kafka clusters to collect logs locally. A cross-region replicator (MirrorMaker 2) forwards logs to the central processing cluster. This reduces cross-region bandwidth costs by 80% -- only aggregated, filtered logs traverse the WAN.',
                    },
                    {
                      icon: '💾',
                      title: 'Write Buffer Optimization',
                      desc: <>Elasticsearch bulk API batches 5,000 events per request (vs single-document indexing). This reduces HTTP overhead by 5,000x and allows ES to optimize Lucene segment creation. Combined with <code>refresh_interval: 5s</code> and <code>translog.durability: async</code>, bulk writes achieve 500K events/sec across the cluster.</>,
                    },
                    {
                      icon: '📊',
                      title: 'ClickHouse for Heavy Aggregations',
                      desc: <><TechTooltip techId="clickhouse">ClickHouse</TechTooltip> handles analytical queries that would overwhelm Elasticsearch. "Count unique error types by service across 30 days" scans billions of rows using vectorized execution and columnar compression. ClickHouse processes this in 2-3 seconds; Elasticsearch would take 30+ seconds and consume 10x more CPU.</>,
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system -- they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if ingestion volume tripled overnight?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch Indexing Pressure</td>
                        <td>Lucene segment merges compete with indexing threads. During large merges, indexing throughput drops 30-50%.</td>
                        <td>Throttle merge bandwidth. Use <code>max_thread_count: 1</code> for merge scheduler. Kafka buffer absorbs the temporary slowdown.</td>
                        <td>Elasticsearch rejects bulk index requests (HTTP 429). Kafka consumer lag grows. Eventually, Kafka retention expires and data is lost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Flink processors cannot keep up during traffic spikes (e.g., cascading failure generates 5x normal error logs)</td>
                        <td>Auto-scale Flink task managers. Increase consumer parallelism. Enable Kafka log compaction for the parsed topic so consumers can skip stale data.</td>
                        <td>Processing delay grows from seconds to hours. Search results show stale data. Real-time alerts stop being real-time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mapping Explosion</td>
                        <td>Dynamic mapping creates a new field for every unique JSON key. A service logging arbitrary user data can create millions of fields.</td>
                        <td>Strict mapping mode: reject documents with unmapped fields. Limit dynamic mapped fields to 1,000 per index. Log a warning and route violating documents to dead letter queue.</td>
                        <td>Cluster state grows to gigabytes. Master node cannot hold cluster state in memory. Entire cluster becomes unresponsive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Shard Imbalance</td>
                        <td>One service generates 100x more logs than others. Its daily index has 5 shards, all on different nodes, but those nodes are overwhelmed.</td>
                        <td>Use ILM rollover by size (50GB) instead of time. High-volume services get multiple indexes per day, distributing their shards across more nodes.</td>
                        <td>Some nodes at 100% disk and CPU while others sit idle. Query latency spikes for all data on overloaded nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Amplification on Cold Data</td>
                        <td>A broad search query spanning 60 days hits thousands of cold-tier shards, each requiring S3 fetches.</td>
                        <td>Require time-range filters on all queries. Warn users when query spans more than 7 days. Use <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> for broad analytical queries instead of ES cold tier.</td>
                        <td>S3 request costs spike (each shard fetch = GET requests). Query takes minutes and times out. Coordinating node OOMs from merging too many shard results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality Explosion in Alerts</td>
                        <td>Alert rules with high-cardinality group-by fields (e.g., "alert per unique user_id") create millions of alert instances.</td>
                        <td>Limit cardinality in alert rules. Pre-aggregate in Flink before alert evaluation. Use approximate algorithms (HyperLogLog) for unique count thresholds.</td>
                        <td>Alert Manager OOMs. Alert evaluation takes longer than the evaluation interval, causing missed alerts.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is Elasticsearch mapping explosion from uncontrolled dynamic
                    fields. Here is how I would mitigate it..." This instantly signals senior-level thinking
                    and real-world operational experience.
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
                  making the "right" choice -- it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka buffer between agents and ES</td>
                        <td>Zero data loss during ES maintenance/outages, burst absorption, multiple consumers</td>
                        <td>Added latency (1-5s from log emission to searchability), operational complexity of Kafka cluster</td>
                        <td>Without Kafka, a 30-minute ES restart loses 30 minutes of logs. During incidents (when logs matter most), ES is often under the heaviest load. The buffer is non-negotiable for reliability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async translog in Elasticsearch</td>
                        <td>30-40% higher write throughput</td>
                        <td>Up to 30 seconds of data loss if an ES node crashes before fsync</td>
                        <td>Kafka retains data for 72 hours. If an ES node crashes, we replay from Kafka. The 30s risk window is fully covered by the upstream buffer. This is safe because of the architectural layering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dual storage (ES + ClickHouse)</td>
                        <td>Best-in-class full-text search AND best-in-class analytics</td>
                        <td>Double storage cost for hot data, two systems to operate, data consistency between them</td>
                        <td>At scale, the alternative is bad search OR bad analytics. ES aggregations on 30 days of data take 30+ seconds; ClickHouse does it in 2s. The cost of two systems is less than the engineering time lost to slow queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot/warm/cold tiering</td>
                        <td>77% cost reduction compared to all-hot storage</td>
                        <td>Higher query latency on warm (1-5s) and cold (5-30s) data</td>
                        <td>95% of queries target data less than 24 hours old. The latency penalty on older data affects a tiny fraction of queries and is acceptable for the massive cost savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dropping DEBUG logs in production</td>
                        <td>70% reduction in ingestion volume and storage cost</td>
                        <td>Cannot retroactively search debug logs for production issues</td>
                        <td>DEBUG logs are useful during development, rarely during production incidents. If needed, engineers can temporarily increase log level for a specific service, reproduce the issue, and then restore the filter. This is standard practice at Netflix, Google, and Meta.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream-based alerting (Flink) vs query-based (ES)</td>
                        <td>1-5s alert latency for critical patterns, no ES query load for alerting</td>
                        <td>Stateful stream processing is complex. Alert rules must be expressible as stream operations, not arbitrary ES queries.</td>
                        <td>Critical alerts (e.g., "auth service returning 500s") must fire in seconds, not minutes. The 5-second delay of query-based alerts can mean 5 seconds of failed user logins going unnoticed. Stream processing is the only way to achieve sub-5s alerting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pseudonymization over direct PII logging</td>
                        <td>GDPR compliance, reduced data breach risk</td>
                        <td>Cannot directly search for a user by email in logs without a lookup step</td>
                        <td>Data breaches exposing log data with PII carry massive regulatory fines (GDPR: up to 4% of annual revenue). The minor inconvenience of an extra lookup step is trivial compared to the legal and reputational risk.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The log aggregation system is an <strong>AP system</strong> (Availability + Partition
                    Tolerance). During a network partition between the Kafka cluster and Elasticsearch, Kafka
                    continues accepting writes (availability) while Elasticsearch serves stale search results
                    (consistency is sacrificed). When the partition heals, Elasticsearch catches up by consuming
                    the backlog from Kafka.
                    <br /><br />
                    This is the correct trade-off: engineers can tolerate searching slightly stale logs (eventual
                    consistency). They cannot tolerate logs being dropped during a partition (availability).
                    The logging system must be more reliable than the systems it monitors.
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
                  <li><span>1.</span>"Elasticsearch: The Definitive Guide" by Clinton Gormley and Zachary Tong (O'Reilly) -- Inverted index internals, cluster architecture</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) -- Chapters 3-4 on storage engines and encoding</li>
                  <li><span>3.</span>"Kafka: The Definitive Guide" by Neha Narkhede, Gwen Shapira, and Todd Palino -- Producer/consumer architecture, partitioning strategies</li>
                  <li><span>4.</span>"Observability Engineering" by Charity Majors, Liz Fong-Jones, and George Miranda (O'Reilly) -- Modern observability practices</li>
                  <li><span>5.</span>"Scaling Elasticsearch at Uber" - Uber Engineering Blog -- Managing petabyte-scale Elasticsearch clusters</li>
                  <li><span>6.</span>"Building a Large-Scale Logging Infrastructure" - Netflix Tech Blog -- How Netflix handles hundreds of TB/day</li>
                  <li><span>7.</span>"ClickHouse for Log Analytics" - Altinity Blog -- Column-oriented approach to log storage and querying</li>
                  <li><span>8.</span>"Index Lifecycle Management in Elasticsearch" - Elastic Documentation -- Hot/warm/cold/frozen tier configuration</li>
                  <li><span>9.</span>"The Log: What every software engineer should know" by Jay Kreps -- Foundational concepts of log-based architectures</li>
                  <li><span>10.</span>"Lucene in Action" by Erik Hatcher and Otis Gospodnetic -- Deep dive into inverted index data structures</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'clickhouse', name: 'ClickHouse', icon: '📊' },
                    { id: 'flink', name: 'Apache Flink', icon: '⚡' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'prometheus', name: 'Prometheus', icon: '🔥' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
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

export default LogAggregationSystem;
