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
  { id: 'trace-data-model', label: 'Trace Data Model' },
  { id: 'instrumentation', label: 'Instrumentation & SDK' },
  { id: 'sampling', label: 'Sampling Strategies' },
  { id: 'collector-pipeline', label: 'Collector & Ingestion' },
  { id: 'storage-query', label: 'Storage & Query Engine' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'visualization', label: 'Visualization & RCA' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DistributedTracing() {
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
            <h1 className="problem-detail__title">Design a Distributed Tracing System (like Jaeger)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Uber, Google, Datadog, Lightstep, AWS</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Monitoring</span>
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
                    <span className="summary-box__item-value">Design a system that tracks requests as they flow through distributed microservices</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ spans/sec ingestion, billions of traces stored, sub-second query latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Context propagation, sampling decisions, high-cardinality storage, tail-based sampling</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">OpenTelemetry SDK, Kafka, Cassandra, Elasticsearch, ClickHouse, Flink</span>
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
                  A distributed tracing system captures the end-to-end journey of a request as it traverses
                  dozens or hundreds of microservices. When a user clicks "Buy Now" on an e-commerce site,
                  that single action may trigger calls across an API gateway, authentication service, inventory
                  service, payment processor, order service, notification service, and more. Without tracing,
                  debugging latency issues or failures in this chain is like finding a needle in a haystack
                  while blindfolded.
                </p>
                <p>
                  Google published the foundational paper on distributed tracing — <strong>Dapper</strong> — in
                  2010. This inspired open-source implementations like Uber's <strong>Jaeger</strong>, Twitter's{' '}
                  <strong>Zipkin</strong>, and the vendor-neutral <strong>OpenTelemetry</strong> standard. Today,
                  companies like <TechTooltip techId="datadog">Datadog</TechTooltip>, Lightstep (now ServiceNow),
                  and AWS X-Ray offer managed tracing platforms processing billions of spans daily.
                </p>
                <p>
                  Designing a distributed tracing system is a challenging interview problem because it tests
                  your understanding of context propagation across process boundaries, high-throughput ingestion
                  pipelines, sampling theory, time-series storage at scale, and real-time analytics — all while
                  maintaining minimal overhead on production services.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Distributed tracing sits at the intersection of observability, distributed systems, and
                    data engineering. Interviewers expect you to discuss not just the architecture, but also
                    the trade-offs between instrumentation overhead and data completeness, sampling accuracy
                    and storage costs, and query flexibility versus write performance.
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
                  Before thinking about servers, databases, or any technology, ask: <strong>what does a
                  distributed tracing system actually do?</strong> Strip away the product names and reduce
                  it to fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Instrument:</strong> Inject tracing code into services to capture span data (start time, duration, metadata) with minimal overhead.</li>
                  <li><strong>Propagate:</strong> Pass trace context (trace ID, span ID, sampling flags) across service boundaries via HTTP headers, gRPC metadata, or message queue headers.</li>
                  <li><strong>Collect:</strong> Aggregate spans from thousands of service instances into a centralized pipeline for processing.</li>
                  <li><strong>Sample:</strong> Decide which traces to keep (you cannot store 100% of traces at scale — the cost would be astronomical).</li>
                  <li><strong>Store:</strong> Persist sampled traces in a query-optimized store for retrospective analysis.</li>
                  <li><strong>Query and Visualize:</strong> Allow engineers to search traces by service, operation, duration, tags, and visualize request flow as a timeline or dependency graph.</li>
                </ul>
                <p>
                  This decomposition reveals the critical insight: <strong>tracing is a write-heavy system with
                  bursty reads</strong>. Spans are generated continuously by every service (millions per second),
                  but engineers query traces only during incidents or debugging sessions. This asymmetry drives
                  the entire architecture toward write-optimized ingestion with read-optimized secondary indexes.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "Let me first understand the data lifecycle —
                    from instrumentation to query — and identify the write-vs-read ratio," they immediately
                    know you are thinking about the system holistically, not just drawing boxes on a whiteboard.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of the system are equally difficult. We rank sub-problems by complexity to
                  know where to spend our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tail-Based Sampling</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must buffer all spans for a trace before making a keep/drop decision. Requires assembling complete traces from out-of-order spans arriving from different services, within a bounded time window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Propagation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must work across HTTP, gRPC, message queues, and async workflows. A single broken link in the propagation chain fragments the trace into disconnected pieces.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Throughput Ingestion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>10M+ spans per second at peak. Each span has high cardinality tags (user ID, request ID, HTTP status). Must not drop data or add latency to production services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage and Querying</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Traces must be queryable by trace ID (point lookup), service name, operation, duration range, and tag values. Different query patterns demand different index strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SDK and Auto-Instrumentation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must support multiple languages (Go, Java, Python, Node.js) with near-zero overhead. Auto-instrumentation for popular frameworks (Spring, Express, Django) without code changes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Visualization</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard waterfall/timeline UI. Dependency graph generation is a graph traversal problem. Well-understood frontend challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Tail-based sampling and high-throughput ingestion are the hardest
                  problems. This is where 60% of our design effort should go. An interviewer will probe deeply
                  into how you handle sampling decisions that require seeing the complete trace before deciding.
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
                    <strong>10M spans/sec at peak</strong> — A single database cannot ingest this. Even{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> tops out at ~500K writes/sec per
                    node. We need a buffering layer (<TechTooltip techId="kafka">Kafka</TechTooltip>) to
                    decouple ingestion from storage writes.
                  </li>
                  <li>
                    <strong>~2KB average span size</strong> — At 10M spans/sec, that is 20 GB/sec raw ingestion.
                    Storing 100% would cost ~$50M/year in storage alone. Sampling is not optional — it is an
                    economic necessity.
                  </li>
                  <li>
                    <strong>Sub-second trace lookup by ID</strong> — Engineers during an incident cannot wait
                    10 seconds for a trace to load. This requires indexed storage with fast point lookups.
                  </li>
                  <li>
                    <strong>Context propagation overhead under 1ms</strong> — Adding tracing to a service must
                    not measurably impact its latency. This rules out any instrumentation that requires
                    network calls in the hot path.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use Kafka
                    as a buffer not because it is fashionable, but because directly writing 10M spans/sec to
                    Cassandra would require 20+ Cassandra nodes just for ingestion, and any Cassandra slowdown
                    would back-pressure into production services. Kafka absorbs bursts and decouples the
                    ingestion rate from the storage write rate. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the pipeline from SDK to UI. Identify the data flow: instrument, collect, buffer, process, store, query. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into tail-based sampling and the ingestion pipeline. Design the span buffering, trace assembly, and sampling decision engine. This is where you prove depth.',
                    },
                    {
                      title: 'Data Model and Storage Design',
                      desc: 'Define the span schema, trace assembly logic, and index strategy based on query patterns. The access pattern drives the storage choice.',
                    },
                    {
                      title: 'Instrumentation and SDK Design',
                      desc: 'Design the client-side SDK with minimal overhead, context propagation across boundaries, and auto-instrumentation hooks.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your Kafka cluster handle 20 GB/sec? Does your sampling rate keep storage costs under budget? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "we use Jaeger" without explaining the underlying
                    architecture. An interviewer wants to see you derive the components — the agent, collector,
                    ingester, and query service — from first principles, not recite a product's documentation.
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
                      <li>Instrument services to emit spans with trace ID, span ID, parent span ID, timestamps, and tags</li>
                      <li>Propagate trace context across HTTP, gRPC, and message queue boundaries</li>
                      <li>Collect and aggregate spans from all service instances into a centralized store</li>
                      <li>Support head-based, tail-based, and adaptive sampling strategies</li>
                      <li>Store traces with configurable retention (7-30 days)</li>
                      <li>Query traces by trace ID, service name, operation, duration, and custom tags</li>
                      <li>Visualize traces as waterfall timelines and service dependency graphs</li>
                      <li>Detect anomalies (latency outliers, error spikes) and support root cause analysis</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Instrumentation overhead under 1ms per span and less than 3% CPU impact</li>
                      <li>Ingestion throughput of 10M+ spans per second at peak</li>
                      <li>Trace lookup by ID in under 500ms (p99)</li>
                      <li>Tag-based search in under 2 seconds (p99)</li>
                      <li>High availability (99.9% uptime for ingestion, 99.5% for query)</li>
                      <li>Graceful degradation — tracing failures must never impact production services</li>
                      <li>Support for 1000+ microservices across multiple data centers</li>
                      <li>Storage cost under $0.10 per million spans retained</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Tracing failures must never impact production services"</strong> — This single
                    constraint dictates that the SDK must use fire-and-forget semantics. Spans are emitted
                    asynchronously via UDP or buffered in-memory and flushed in batches. If the collector is
                    down, spans are silently dropped rather than blocking the application. This is the opposite
                    of a logging system where you might want guaranteed delivery.
                    <br /><br />
                    <strong>"10M+ spans per second"</strong> — At this volume, writing directly to a database
                    is impossible. The ingestion pipeline must include a durable message buffer (Kafka) that
                    absorbs bursts and allows the storage layer to consume at its own pace.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core tracing pipeline: instrumentation, collection,
                    sampling, storage, and query. We will not cover metrics or log correlation in detail,
                    but will note how they integrate with the tracing architecture.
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
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Spans/Second (Peak)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1-5%</div>
                    <div className="estimation-card__label">Sampling Rate</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~20 GB/s</div>
                    <div className="estimation-card__label">Raw Ingestion</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~86 TB</div>
                    <div className="estimation-card__label">Daily Storage (sampled)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Span Throughput</td>
                        <td>1000 services x 10K instances x 1K req/s x 1 span/req</td>
                        <td><code>~10M spans/s</code></td>
                        <td>No single database handles this. Kafka required as a write buffer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data Rate</td>
                        <td>10M spans/s x 2KB avg span size</td>
                        <td><code>~20 GB/s</code></td>
                        <td>1.7 PB/day raw. Storing 100% is cost-prohibitive. Sampling is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sampled Data Rate (5%)</td>
                        <td>20 GB/s x 0.05</td>
                        <td><code>~1 GB/s</code></td>
                        <td>86 TB/day. Requires a distributed storage cluster (Cassandra or ClickHouse).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30-Day Retention</td>
                        <td>86 TB/day x 30 days</td>
                        <td><code>~2.6 PB</code></td>
                        <td>Need storage tiering. Hot data (3 days) on SSD, warm (30 days) on HDD/object storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Throughput</td>
                        <td>20 GB/s / 100 MB/s per partition</td>
                        <td><code>~200 partitions</code></td>
                        <td>A Kafka cluster with 20-30 brokers handles this comfortably with replication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Propagation Overhead</td>
                        <td>128 bytes header per request</td>
                        <td><code>&lt;0.01% bandwidth</code></td>
                        <td>Negligible. Context propagation adds no measurable network overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Load</td>
                        <td>~500 engineers x ~20 queries/hr during incidents</td>
                        <td><code>~3 QPS average</code></td>
                        <td>Read load is minimal. Optimize for write throughput, not read QPS.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy System</strong>
                    The write-to-read ratio is approximately <strong>10,000:1</strong>. This is the opposite
                    of most user-facing systems. Tracing generates data continuously but is queried only during
                    debugging. This drives the architecture toward append-optimized columnar stores like{' '}
                    <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> rather than read-optimized caches
                    like Redis. The sampling rate (1-5%) is the single most impactful parameter — doubling
                    it doubles storage costs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRACE DATA MODEL ============ */}
          <section id="trace-data-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Trace Data Model
                </h2>
                <p>
                  The data model is the foundation of the entire system. Every component — SDK, collector,
                  storage, and UI — must agree on what a trace is, what a span contains, and how they relate.
                  Getting this wrong means rewriting the entire pipeline.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core Concepts
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔗',
                      title: 'Trace',
                      desc: 'A trace represents the complete journey of a single request through the system. It is identified by a globally unique 128-bit trace ID (e.g., "4bf92f3577b34da6a3ce929d0e0e4736"). A trace is composed of one or more spans arranged in a tree structure via parent-child relationships.',
                    },
                    {
                      icon: '📍',
                      title: 'Span',
                      desc: 'A span represents a single unit of work within a trace — an HTTP handler, a database query, a cache lookup. Each span has: span ID, parent span ID, operation name, service name, start timestamp (microsecond precision), duration, status code, and a set of key-value tags and log events.',
                    },
                    {
                      icon: '📡',
                      title: 'Span Context',
                      desc: 'The minimal set of data propagated across process boundaries: trace ID, span ID, trace flags (sampling decision), and trace state (vendor-specific data). Serialized into HTTP headers (traceparent/tracestate per W3C Trace Context standard) or gRPC metadata.',
                    },
                    {
                      icon: '🎒',
                      title: 'Baggage',
                      desc: 'User-defined key-value pairs propagated alongside span context across all services. Used for cross-cutting concerns like tenant ID, A/B test variant, or deployment version. Warning: baggage adds bytes to every request header — must be kept small (under 256 bytes total).',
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
                  Span Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "parent_span_id": "a1b2c3d4e5f60718",
  "operation_name": "HTTP GET /api/v1/orders/{id}",
  "service_name": "order-service",
  "span_kind": "SERVER",
  "start_time_unix_nano": 1708099200000000000,
  "end_time_unix_nano": 1708099200045000000,
  "duration_ms": 45,
  "status": { "code": "OK" },
  "attributes": {
    "http.method": "GET",
    "http.url": "/api/v1/orders/12345",
    "http.status_code": 200,
    "db.system": "postgresql",
    "db.statement": "SELECT * FROM orders WHERE id = $1",
    "net.peer.name": "orders-db.internal",
    "deployment.environment": "production"
  },
  "events": [
    {
      "name": "cache.miss",
      "timestamp_unix_nano": 1708099200005000000,
      "attributes": { "cache.key": "order:12345" }
    }
  ],
  "links": [],
  "resource": {
    "service.name": "order-service",
    "service.version": "2.4.1",
    "host.name": "order-svc-pod-7b8f9",
    "k8s.namespace": "production",
    "k8s.pod.name": "order-svc-pod-7b8f9"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Context Propagation: The W3C Trace Context Standard
                </h3>
                <p>
                  Context propagation is how a trace "survives" crossing a process boundary. When Service A
                  calls Service B via HTTP, the trace context must be serialized into request headers so that
                  Service B can create a child span linked to the same trace.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HTTP Headers</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# W3C Trace Context headers (industry standard)
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
#            version-trace_id-parent_span_id-trace_flags
#            00      128-bit  64-bit          01 = sampled

tracestate: dd=s:1;t.dm:-0,rojo=00f067aa0ba902b7
#           vendor-specific key-value pairs

# Baggage header (W3C Baggage specification)
baggage: tenant_id=acme-corp,ab_test=checkout_v2,region=us-east-1`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Propagation Method</th>
                        <th>Transport</th>
                        <th>Header/Field</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HTTP</td>
                        <td>REST APIs</td>
                        <td><code>traceparent</code>, <code>tracestate</code></td>
                        <td>W3C standard. Supported natively by all modern tracing SDKs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> calls</td>
                        <td>Binary metadata fields</td>
                        <td>gRPC interceptors inject/extract context automatically.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka</td>
                        <td><TechTooltip techId="kafka">Message queues</TechTooltip></td>
                        <td>Message headers</td>
                        <td>Critical for async workflows. Without this, traces break at queue boundaries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thread Context</td>
                        <td>In-process async</td>
                        <td>Thread-local / Context var</td>
                        <td>Go: context.Context. Java: ThreadLocal. Python: contextvars. Node: AsyncLocalStorage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why 128-bit Trace IDs?</strong>
                    <br />
                    With 10M spans/sec and traces lasting up to 30 seconds, we could have 300M active traces
                    simultaneously. A 64-bit ID space gives 2^64 (~1.8 x 10^19) possible IDs. Using the
                    birthday paradox formula, collision probability exceeds 1% at ~6 billion IDs — we could hit
                    this within hours at peak load. A 128-bit ID space has a collision probability of less than
                    10^-18 even at trillions of traces. This is why the W3C standard mandates 128-bit trace IDs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INSTRUMENTATION & SDK ============ */}
          <section id="instrumentation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛠️</span>
                  Instrumentation and SDK Design
                </h2>
                <p>
                  The SDK is the part of the tracing system that runs inside every production service. It must
                  be invisible to application developers — adding tracing should not require rewriting business
                  logic. The OpenTelemetry project has established the standard for instrumentation APIs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  SDK Architecture
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Tracer Provider',
                      desc: 'The top-level singleton initialized once at application startup. Configures the service name, resource attributes (host, pod, namespace), sampler, and span processors. Think of it as the "factory" that creates tracers.',
                    },
                    {
                      title: 'Tracer',
                      desc: 'Created per-library or per-module (e.g., "http-client-tracer", "db-query-tracer"). Each tracer creates spans associated with a specific instrumentation scope. This allows filtering spans by instrumentation library in the backend.',
                    },
                    {
                      title: 'Span Processor',
                      desc: 'Receives span start/end events and decides what to do with them. Two modes: SimpleSpanProcessor (exports immediately — good for debugging, bad for production) and BatchSpanProcessor (buffers spans in memory, flushes every 5 seconds or when buffer hits 2048 spans — the production default).',
                    },
                    {
                      title: 'Exporter',
                      desc: 'Serializes spans and sends them to the collector. Supports multiple protocols: OTLP/gRPC (preferred — binary, efficient, supports streaming), OTLP/HTTP (for environments blocking gRPC), Jaeger Thrift (legacy compatibility). The exporter runs on a background thread and never blocks the application.',
                    },
                    {
                      title: 'Context Propagator',
                      desc: 'Injects trace context into outgoing requests and extracts it from incoming requests. Pluggable: W3C TraceContext (default), B3 (Zipkin format), Jaeger format. The propagator is called by HTTP client/server middleware automatically.',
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
                  Auto-Instrumentation vs. Manual Instrumentation
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auto-Instrumentation</td>
                        <td>Monkey-patching or bytecode manipulation of popular libraries (HTTP clients, DB drivers, message queue producers/consumers)</td>
                        <td>Zero code changes. Developers get tracing for free. Covers 80% of use cases.</td>
                        <td>Cannot capture business-specific context. Limited to supported libraries. Java agent adds 50-100ms to startup.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manual Instrumentation</td>
                        <td>Developers explicitly create spans with custom attributes using the SDK API</td>
                        <td>Full control over span granularity and business-relevant tags (user_id, order_amount, feature_flag).</td>
                        <td>Requires developer effort. Risk of inconsistent instrumentation across teams.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Recommended)</td>
                        <td>Auto-instrumentation for infrastructure, manual spans for critical business logic</td>
                        <td>Best coverage with minimal effort. Business context where it matters.</td>
                        <td>Must train developers on SDK API and span naming conventions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Performance Budget: Keeping Overhead Under 1ms
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Latency</th>
                        <th>How We Achieve This</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Create Span</td>
                        <td><code>~200ns</code></td>
                        <td>Pre-allocated span pool. No heap allocation on the hot path. Clock read via RDTSC on x86.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inject Context</td>
                        <td><code>~100ns</code></td>
                        <td>Trace ID is already in hex string format. No encoding needed — just string concatenation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Extract Context</td>
                        <td><code>~150ns</code></td>
                        <td>Parse traceparent header (fixed format, no JSON parsing). Validate with bit masks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Buffer Span</td>
                        <td><code>~50ns</code></td>
                        <td>Lock-free ring buffer. Batch processor picks up spans asynchronously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Per-Request</td>
                        <td><code>&lt;1 microsecond</code></td>
                        <td>Entire instrumentation overhead is well under 1ms — imperceptible.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Fire-and-Forget Principle</strong>
                    <br />
                    The SDK never performs synchronous network I/O. Spans are written to an in-memory buffer
                    and flushed by a background thread. If the buffer is full (collector is down), spans are
                    silently dropped. The SDK maintains a counter of dropped spans for observability, but the
                    application continues unaffected. This is the cardinal rule of tracing: <strong>observability
                    must never degrade the system it observes</strong>.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SAMPLING STRATEGIES ============ */}
          <section id="sampling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎲</span>
                  Sampling Strategies
                </h2>
                <p>
                  Sampling is the most consequential design decision in a tracing system. At 10M spans/sec
                  and 2KB/span, storing everything costs ~$50M/year. Sampling at 1% reduces this to ~$500K/year —
                  a 100x cost reduction. But naive sampling misses the traces you care about most: errors,
                  timeouts, and latency outliers. The art is in sampling smartly.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 1: Head-Based Sampling
                </h3>
                <p>
                  The sampling decision is made at the <strong>entry point</strong> of a trace (the first
                  service that receives the request). The decision is propagated via trace flags to all
                  downstream services, ensuring all spans in a trace are either kept or dropped together.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>How It Works</td>
                        <td>Root span generates a random number. If random &lt; sampling_rate (e.g., 0.05 for 5%), the trace is sampled. The flag is set in traceparent header and all downstream services respect it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 600 }}>Pros</td>
                        <td>Simple to implement. No buffering needed. Decision is deterministic and consistent across all services. Minimal resource overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444', fontWeight: 600 }}>Cons</td>
                        <td>Blind to outcomes. A trace that results in a 500 error or 10-second timeout has only a 5% chance of being captured — same as a perfectly healthy trace. The most interesting traces are the rarest ones, and head-based sampling is equally likely to miss them.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Baseline coverage. Understanding normal system behavior. High-volume, low-value traces (health checks, polling endpoints).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 2: Tail-Based Sampling
                </h3>
                <p>
                  The sampling decision is deferred until the trace is <strong>complete</strong> (or a timeout
                  expires). All spans for every trace are buffered in the collector, and the decision to keep
                  or drop is made based on the observed characteristics of the entire trace.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>How It Works</td>
                        <td>All services emit all spans (no head-based filtering). The collector buffers spans grouped by trace ID. After a configurable wait time (e.g., 30 seconds), the collector evaluates the complete trace against policies: contains errors? Duration exceeds threshold? Specific tag values present? If any policy matches, the trace is kept.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 600 }}>Pros</td>
                        <td>Captures 100% of error traces, latency outliers, and traces matching custom criteria. Far superior signal-to-noise ratio compared to head-based sampling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444', fontWeight: 600 }}>Cons</td>
                        <td>Requires buffering ALL spans (even those that will be dropped) for the decision window. At 10M spans/sec x 30 seconds = 300M spans in buffer = 600 GB of memory. Requires distributed trace assembly since spans arrive from different services to different collector instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Error and latency-focused debugging. SLA monitoring. Capturing rare but critical failures.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 3: Adaptive Sampling
                </h3>
                <p>
                  Dynamically adjusts the sampling rate per service and per operation based on traffic volume.
                  High-traffic endpoints are sampled at lower rates; low-traffic endpoints at higher rates.
                  The goal is to maintain a consistent number of sampled traces per operation per time window.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>How It Works</td>
                        <td>A central rate controller (or decentralized peer protocol) tracks per-operation throughput. It computes per-operation sampling rates such that each operation produces approximately N traces per minute (e.g., 10 traces/min). High-traffic endpoints get 0.01% sampling; low-traffic get 100%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 600 }}>Pros</td>
                        <td>Guarantees coverage of every operation regardless of traffic. Prevents high-volume endpoints from drowning out rare operations. Cost-predictable storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444', fontWeight: 600 }}>Cons</td>
                        <td>Requires a coordination mechanism (central server or gossip protocol). Sampling rates change over time, complicating rate-adjusted aggregations. More complex to implement and debug than static rates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Recommended: Layered Sampling
                </h3>
                <p>
                  In production, combine all three strategies in layers:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Layer 1: Head-Based (at SDK)',
                      desc: 'Apply adaptive head-based sampling at the entry service. This reduces the data volume by 90-95% before it even leaves the application. Each service respects the sampling flag propagated in the traceparent header.',
                    },
                    {
                      title: 'Layer 2: Tail-Based (at Collector)',
                      desc: 'For the 5-10% of traces that pass head-based sampling, apply tail-based policies to guarantee capture of errors, high-latency traces, and traces matching custom rules (e.g., specific user IDs, feature flags). This upgrades unsampled traces to sampled if they are interesting.',
                    },
                    {
                      title: 'Layer 3: Priority Override',
                      desc: 'Allow applications to force-sample specific traces by setting a "priority: keep" flag (e.g., for critical payment flows, canary deployments, or synthetic monitoring). These traces bypass all sampling and are always stored.',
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
                    <strong>The Tail-Based Sampling Memory Problem</strong>
                    <br />
                    Tail-based sampling requires buffering 300M spans (600 GB) in the collector tier.
                    This is the hardest engineering challenge. Solutions: (1) Use consistent hashing to route
                    all spans for a given trace ID to the same collector instance, so trace assembly is local.
                    (2) Set a bounded decision window (30 seconds) — traces that are still in-flight after 30s
                    are decided based on incomplete data. (3) Use tiered memory: hot spans in RAM, overflow to
                    local SSD. This is exactly how the OpenTelemetry Collector's tail sampling processor works.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COLLECTOR & INGESTION PIPELINE ============ */}
          <section id="collector-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Collector and Ingestion Pipeline
                </h2>
                <p>
                  The collector tier is the central nervous system of the tracing pipeline. It receives
                  spans from thousands of service instances, applies sampling decisions, enriches data, and
                  forwards traces to storage. This is the component most likely to become a bottleneck.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Two-Tier Collection Architecture
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Agent (Sidecar/DaemonSet)',
                      desc: 'A lightweight process co-located with each service instance (Kubernetes DaemonSet or sidecar container). Receives spans from the SDK over localhost (no network hop). Performs local batching, compression (gzip reduces span payloads by 5-10x), and forwards to the central collector cluster over gRPC. The agent acts as a buffer — if the central collector is temporarily unreachable, the agent queues spans locally (up to 100MB) and retries.',
                    },
                    {
                      title: 'Central Collector Cluster',
                      desc: 'A horizontally scalable fleet of collector instances behind a load balancer. For tail-based sampling, a consistent-hashing load balancer routes spans by trace ID to ensure all spans for one trace arrive at the same collector instance. Each collector instance handles ~500K spans/sec. With 20 instances, the cluster handles 10M spans/sec.',
                    },
                    {
                      title: 'Span Processing Pipeline',
                      desc: 'Within each collector, spans flow through a configurable pipeline: (1) Receiver — accepts OTLP/gRPC, OTLP/HTTP, Jaeger, Zipkin formats. (2) Processor — applies sampling, adds/removes attributes, batches spans, detects tail-based sampling triggers. (3) Exporter — writes to Kafka for durable buffering before storage.',
                    },
                    {
                      title: 'Kafka Buffer Layer',
                      desc: <>Sampled spans are published to <TechTooltip techId="kafka">Kafka</TechTooltip> topics partitioned by trace ID. Kafka serves three purposes: (1) Durability — spans survive collector crashes. (2) Decoupling — storage ingestion rate is independent of collector receipt rate. (3) Replay — if storage needs reindexing, Kafka retains data for 72 hours for replay. Topic partitioning by trace_id ensures all spans for one trace land in the same partition, enabling ordered consumption.</>,
                    },
                    {
                      title: 'Ingester (Kafka Consumer)',
                      desc: <>Dedicated consumer service reads from Kafka, assembles complete traces from individual spans, and performs bulk writes to the storage backend. The ingester uses a tumbling window (30 seconds) to group spans by trace ID before writing. This allows writing a complete trace as a single batch operation to <TechTooltip techId="cassandra">Cassandra</TechTooltip> or <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>, optimizing write efficiency.</>,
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
                  Collector Scaling Mathematics
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Throughput per Instance</th>
                        <th>Instances Needed</th>
                        <th>Resource Profile</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Agent (DaemonSet)</td>
                        <td>50K spans/sec</td>
                        <td>1 per node (~200 nodes)</td>
                        <td>256MB RAM, 0.1 CPU core. Extremely lightweight.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collector (Head Sampling)</td>
                        <td>500K spans/sec</td>
                        <td>20 instances</td>
                        <td>2GB RAM, 2 CPU cores. Stateless — easy to auto-scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collector (Tail Sampling)</td>
                        <td>200K spans/sec</td>
                        <td>50 instances</td>
                        <td>32GB RAM, 4 CPU cores. Stateful — needs consistent hashing. Memory-intensive due to span buffering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Broker</td>
                        <td>200 MB/sec per broker</td>
                        <td>20-30 brokers</td>
                        <td>64GB RAM, 12 CPU cores, 4TB NVMe SSD. Replication factor 3.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingester</td>
                        <td>50K spans/sec</td>
                        <td>20 instances</td>
                        <td>4GB RAM, 2 CPU cores. Batch writes to storage every 5 seconds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Two Tiers Instead of One?</strong>
                    <br />
                    A single-tier collector (no agent) means every service sends spans directly over the network
                    to the central collector. With 10K service instances each opening gRPC connections, the
                    collector faces 10K concurrent connections — connection management becomes a bottleneck.
                    The agent consolidates spans from all services on a single node into one connection,
                    reducing the central collector's connection count from 10K to 200 (one per Kubernetes node).
                    This 50x reduction in connections is the primary reason for the two-tier design.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE & QUERY ENGINE ============ */}
          <section id="storage-query">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Storage and Query Engine
                </h2>
                <p>
                  Storage is the most expensive component and the primary determinant of query capabilities.
                  The challenge is supporting two fundamentally different access patterns: <strong>trace
                  lookup by ID</strong> (a point query) and <strong>trace search by attributes</strong>
                  (a scan query). No single storage engine excels at both.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dual Storage Strategy
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '👁️',
                      title: 'Primary Store: Cassandra',
                      desc: <><TechTooltip techId="cassandra">Cassandra</TechTooltip> stores raw span data with trace_id as the partition key and span_id as the clustering key. This makes trace-by-ID lookup a single-partition read — O(1) regardless of cluster size. Write throughput scales linearly with nodes. Jaeger uses this as its default backend. Trade-off: no secondary indexes for tag-based search.</>,
                    },
                    {
                      icon: '🔍',
                      title: 'Index Store: Elasticsearch',
                      desc: <><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> indexes span metadata (service, operation, duration, tags) for search queries. Supports full-text search on span attributes, range queries on duration, and aggregations for service dependency graphs. Trade-off: higher write amplification (inverted indexes) and more expensive per GB than Cassandra.</>,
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
                  Alternative: ClickHouse as a Unified Store
                </h3>
                <p>
                  Modern tracing backends increasingly use <TechTooltip techId="clickhouse">ClickHouse</TechTooltip> as
                  a single store for both raw spans and indexed queries. ClickHouse is a columnar OLAP database
                  optimized for append-heavy workloads with fast analytical queries — a natural fit for tracing data.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Storage Backend</th>
                        <th>Trace Lookup</th>
                        <th>Tag Search</th>
                        <th>Write Throughput</th>
                        <th>Storage Cost</th>
                        <th>Operational Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra + Elasticsearch</td>
                        <td style={{ color: '#10b981' }}>Excellent (&lt;5ms)</td>
                        <td style={{ color: '#10b981' }}>Excellent</td>
                        <td style={{ color: '#10b981' }}>High</td>
                        <td style={{ color: '#ef4444' }}>High (two systems)</td>
                        <td style={{ color: '#ef4444' }}>High (two clusters)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ClickHouse (unified)</td>
                        <td style={{ color: '#f59e0b' }}>Good (&lt;50ms)</td>
                        <td style={{ color: '#10b981' }}>Excellent</td>
                        <td style={{ color: '#10b981' }}>Very High</td>
                        <td style={{ color: '#10b981' }}>Low (10x compression)</td>
                        <td style={{ color: '#10b981' }}>Low (one cluster)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch only</td>
                        <td style={{ color: '#f59e0b' }}>Good (&lt;20ms)</td>
                        <td style={{ color: '#10b981' }}>Excellent</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                        <td style={{ color: '#ef4444' }}>High</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 + Parquet (cold)</td>
                        <td style={{ color: '#ef4444' }}>Slow (seconds)</td>
                        <td style={{ color: '#f59e0b' }}>Limited</td>
                        <td style={{ color: '#10b981' }}>Very High</td>
                        <td style={{ color: '#10b981' }}>Very Low</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Storage Schema Design
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL (ClickHouse Schema)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- ClickHouse table for spans (MergeTree engine)
CREATE TABLE spans (
    trace_id         FixedString(32),
    span_id          FixedString(16),
    parent_span_id   FixedString(16),
    service_name     LowCardinality(String),
    operation_name   String,
    span_kind        Enum8('INTERNAL'=0, 'SERVER'=1, 'CLIENT'=2, 'PRODUCER'=3, 'CONSUMER'=4),
    start_time       DateTime64(9),   -- nanosecond precision
    duration_ns      UInt64,
    status_code      Enum8('UNSET'=0, 'OK'=1, 'ERROR'=2),
    -- High-cardinality tags stored as arrays (Map type)
    attr_keys        Array(String),
    attr_values      Array(String),
    -- Resource attributes
    host_name        LowCardinality(String),
    k8s_namespace    LowCardinality(String),
    deployment_env   LowCardinality(String),
    -- Events stored as nested
    events.name      Array(String),
    events.timestamp Array(DateTime64(9)),
    -- Partition and ordering
    date             Date DEFAULT toDate(start_time)
) ENGINE = MergeTree()
PARTITION BY toYYYYMMDD(date)
ORDER BY (service_name, operation_name, start_time, trace_id)
TTL date + INTERVAL 30 DAY
SETTINGS index_granularity = 8192;

-- Materialized view for service dependency graph
CREATE MATERIALIZED VIEW service_dependencies
ENGINE = SummingMergeTree()
ORDER BY (parent_service, child_service, date)
AS SELECT
    -- Extract parent service from parent span
    dictGet('span_service_map', 'service_name', parent_span_id) AS parent_service,
    service_name AS child_service,
    toDate(start_time) AS date,
    count() AS call_count,
    avg(duration_ns) AS avg_duration_ns,
    countIf(status_code = 'ERROR') AS error_count
FROM spans
WHERE parent_span_id != ''
GROUP BY parent_service, child_service, date;`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Storage Tiering for Cost Optimization
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Hot Tier (0-3 days): SSD-backed ClickHouse/Cassandra',
                      desc: 'Most recent traces stored on NVMe SSD for sub-second query performance. Engineers typically investigate issues within hours of occurrence. ~8.6 TB of data (3 days x 86 TB/day x 1/30 compression). Cost: ~$2,000/day.',
                    },
                    {
                      title: 'Warm Tier (3-14 days): HDD-backed ClickHouse/Cassandra',
                      desc: 'Older traces moved to HDD-backed nodes. Query latency increases to 1-5 seconds but cost drops 5x. Used for post-incident analysis and trend detection. ~86 TB of data. Cost: ~$1,000/day.',
                    },
                    {
                      title: 'Cold Tier (14-90 days): Object Storage (S3 + Parquet)',
                      desc: <><TechTooltip techId="s3">S3</TechTooltip> stores compressed Parquet files for long-term retention. Query latency is 10-60 seconds (acceptable for compliance/forensic analysis). Compression reduces size by 10x. Used for compliance, capacity planning, and long-term trend analysis. Cost: ~$50/day.</>,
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
                    <strong>Query Service Design</strong>
                    <br />
                    The Query Service is a stateless API that translates user search requests into backend
                    queries. It exposes two primary endpoints: (1) GET /api/traces/{"trace_id"} — single trace
                    lookup, routed to Cassandra or ClickHouse for fast point reads. (2) POST /api/traces/search —
                    tag-based search with filters on service, operation, duration range, time window, and custom
                    tags, routed to Elasticsearch or ClickHouse. The Query Service adds a{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> cache for frequently accessed traces (cache
                    hit rate ~30% during active incidents when multiple engineers view the same traces).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HIGH-LEVEL ARCHITECTURE (SVG) ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have justified every component, let us see how they connect. The system follows
                  a pipeline architecture where data flows from left to right: instrumentation, collection,
                  buffering, processing, storage, and query.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ overflowX: 'auto', margin: '24px 0' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', minWidth: 800, height: 'auto', background: '#0f172a', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }}>
                    <defs>
                      <marker id="dt-arrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="dt-arrow-green" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <linearGradient id="dt-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#1e40af" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="dt-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="dt-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.3" />
                      </linearGradient>
                      <linearGradient id="dt-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Distributed Tracing System Architecture</text>

                    {/* === Row 1: Services with SDK === */}
                    <rect x="30" y="55" width="200" height="120" rx="8" fill="url(#dt-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="130" y="78" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">SERVICES (with SDK)</text>
                    <rect x="45" y="88" width="75" height="28" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="82" y="106" textAnchor="middle" fill="#93c5fd" fontSize="9">Service A</text>
                    <rect x="130" y="88" width="85" height="28" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="172" y="106" textAnchor="middle" fill="#93c5fd" fontSize="9">Service B</text>
                    <rect x="45" y="124" width="75" height="28" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="82" y="142" textAnchor="middle" fill="#93c5fd" fontSize="9">Service C</text>
                    <rect x="130" y="124" width="85" height="28" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="172" y="142" textAnchor="middle" fill="#93c5fd" fontSize="9">Service N...</text>
                    <text x="130" y="165" textAnchor="middle" fill="#94a3b8" fontSize="8">OTel SDK + Auto-Instrumentation</text>

                    {/* Arrow: Services -> Agent */}
                    <line x1="230" y1="115" x2="278" y2="115" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#dt-arrow)" />
                    <text x="254" y="108" textAnchor="middle" fill="#94a3b8" fontSize="7">OTLP</text>
                    <text x="254" y="128" textAnchor="middle" fill="#94a3b8" fontSize="7">localhost</text>

                    {/* Agent */}
                    <rect x="280" y="80" width="120" height="70" rx="8" fill="url(#dt-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="340" y="103" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">Agent</text>
                    <text x="340" y="118" textAnchor="middle" fill="#c4b5fd" fontSize="8">DaemonSet</text>
                    <text x="340" y="132" textAnchor="middle" fill="#94a3b8" fontSize="8">Batch + Compress</text>
                    <text x="340" y="143" textAnchor="middle" fill="#94a3b8" fontSize="8">+ Head Sampling</text>

                    {/* Arrow: Agent -> Collector */}
                    <line x1="400" y1="115" x2="448" y2="115" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#dt-arrow)" />
                    <text x="424" y="108" textAnchor="middle" fill="#94a3b8" fontSize="7">gRPC</text>

                    {/* Collector */}
                    <rect x="450" y="55" width="150" height="120" rx="8" fill="url(#dt-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="525" y="78" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">Collector Cluster</text>
                    <rect x="462" y="88" width="126" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b98180" strokeWidth="1" />
                    <text x="525" y="104" textAnchor="middle" fill="#6ee7b7" fontSize="8">Tail-Based Sampling</text>
                    <rect x="462" y="118" width="126" height="24" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b98180" strokeWidth="1" />
                    <text x="525" y="134" textAnchor="middle" fill="#6ee7b7" fontSize="8">Span Processing</text>
                    <text x="525" y="165" textAnchor="middle" fill="#94a3b8" fontSize="8">Consistent Hashing by TraceID</text>

                    {/* Sampling Decision Box */}
                    <rect x="460" y="195" width="130" height="40" rx="6" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="525" y="213" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="600">Sampling Decision</text>
                    <text x="525" y="228" textAnchor="middle" fill="#94a3b8" fontSize="7">Keep errors, outliers, priority</text>
                    <line x1="525" y1="175" x2="525" y2="195" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Arrow: Collector -> Kafka */}
                    <line x1="600" y1="115" x2="648" y2="115" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#dt-arrow)" />
                    <text x="624" y="108" textAnchor="middle" fill="#94a3b8" fontSize="7">Sampled</text>
                    <text x="624" y="128" textAnchor="middle" fill="#94a3b8" fontSize="7">spans</text>

                    {/* Kafka */}
                    <rect x="650" y="75" width="130" height="80" rx="8" fill="url(#dt-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="715" y="100" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">Kafka</text>
                    <text x="715" y="116" textAnchor="middle" fill="#fde68a" fontSize="8">Durable Buffer</text>
                    <text x="715" y="130" textAnchor="middle" fill="#94a3b8" fontSize="8">200 partitions</text>
                    <text x="715" y="142" textAnchor="middle" fill="#94a3b8" fontSize="8">72h retention</text>

                    {/* Arrow: Kafka -> Ingester */}
                    <line x1="715" y1="155" x2="715" y2="268" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#dt-arrow)" />

                    {/* Ingester */}
                    <rect x="650" y="270" width="130" height="65" rx="8" fill="url(#dt-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="715" y="295" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">Ingester</text>
                    <text x="715" y="310" textAnchor="middle" fill="#c4b5fd" fontSize="8">Trace Assembly</text>
                    <text x="715" y="324" textAnchor="middle" fill="#94a3b8" fontSize="8">Bulk Write to Storage</text>

                    {/* Arrow: Ingester -> Storage */}
                    <line x1="650" y1="302" x2="560" y2="302" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#dt-arrow)" />

                    {/* Storage Block */}
                    <rect x="280" y="260" width="280" height="150" rx="8" fill="url(#dt-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="420" y="285" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">STORAGE LAYER</text>

                    {/* Cassandra */}
                    <rect x="295" y="295" width="115" height="45" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="352" y="315" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Cassandra</text>
                    <text x="352" y="330" textAnchor="middle" fill="#94a3b8" fontSize="7">Raw spans (hot)</text>

                    {/* Elasticsearch */}
                    <rect x="425" y="295" width="120" height="45" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="485" y="315" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Elasticsearch</text>
                    <text x="485" y="330" textAnchor="middle" fill="#94a3b8" fontSize="7">Index + Search</text>

                    {/* S3 Cold */}
                    <rect x="295" y="350" width="115" height="45" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="352" y="370" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">S3 + Parquet</text>
                    <text x="352" y="385" textAnchor="middle" fill="#94a3b8" fontSize="7">Cold archive (90d)</text>

                    {/* ClickHouse */}
                    <rect x="425" y="350" width="120" height="45" rx="4" fill="rgba(59,130,246,0.15)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="485" y="370" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">ClickHouse</text>
                    <text x="485" y="385" textAnchor="middle" fill="#94a3b8" fontSize="7">Analytics + Aggregates</text>

                    {/* Arrow: Storage -> Query Service */}
                    <line x1="420" y1="410" x2="420" y2="458" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#dt-arrow-green)" />

                    {/* Query Service */}
                    <rect x="340" y="460" width="160" height="60" rx="8" fill="url(#dt-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="420" y="485" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="700">Query Service</text>
                    <text x="420" y="502" textAnchor="middle" fill="#6ee7b7" fontSize="8">REST API + Redis Cache</text>
                    <text x="420" y="514" textAnchor="middle" fill="#94a3b8" fontSize="8">Trace lookup + Search</text>

                    {/* Arrow: Query Service -> UI */}
                    <line x1="420" y1="520" x2="420" y2="548" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#dt-arrow-green)" />

                    {/* UI */}
                    <rect x="320" y="550" width="200" height="50" rx="8" fill="url(#dt-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="420" y="573" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">Tracing UI</text>
                    <text x="420" y="590" textAnchor="middle" fill="#fde68a" fontSize="8">Waterfall / Dependency Graph / RCA</text>

                    {/* Context Propagation Arrow across top */}
                    <line x1="60" y1="50" x2="210" y2="50" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#dt-arrow)" />
                    <text x="135" y="45" textAnchor="middle" fill="#fbbf24" fontSize="7">Context Propagation (traceparent headers)</text>

                    {/* Span Processor label on right */}
                    <rect x="830" y="80" width="240" height="170" rx="8" fill="rgba(99,102,241,0.05)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="950" y="102" textAnchor="middle" fill="#818cf8" fontSize="10" fontWeight="600">Data Flow Summary</text>
                    <text x="845" y="122" fill="#94a3b8" fontSize="8" dominantBaseline="middle">1. SDK creates spans (~200ns)</text>
                    <text x="845" y="140" fill="#94a3b8" fontSize="8" dominantBaseline="middle">2. Agent batches + compresses</text>
                    <text x="845" y="158" fill="#94a3b8" fontSize="8" dominantBaseline="middle">3. Collector: tail sampling</text>
                    <text x="845" y="176" fill="#94a3b8" fontSize="8" dominantBaseline="middle">4. Kafka: durable buffer</text>
                    <text x="845" y="194" fill="#94a3b8" fontSize="8" dominantBaseline="middle">5. Ingester: trace assembly</text>
                    <text x="845" y="212" fill="#94a3b8" fontSize="8" dominantBaseline="middle">6. Storage: write spans</text>
                    <text x="845" y="230" fill="#94a3b8" fontSize="8" dominantBaseline="middle">7. Query: search + visualize</text>

                    {/* Volume annotations */}
                    <rect x="830" y="270" width="240" height="100" rx="8" fill="rgba(239,68,68,0.05)" stroke="rgba(239,68,68,0.3)" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="950" y="290" textAnchor="middle" fill="#f87171" fontSize="10" fontWeight="600">Scale Numbers</text>
                    <text x="845" y="310" fill="#94a3b8" fontSize="8" dominantBaseline="middle">Raw: 10M spans/sec (20 GB/s)</text>
                    <text x="845" y="328" fill="#94a3b8" fontSize="8" dominantBaseline="middle">After sampling: 500K spans/sec</text>
                    <text x="845" y="346" fill="#94a3b8" fontSize="8" dominantBaseline="middle">Storage: 86 TB/day (sampled)</text>
                    <text x="845" y="364" fill="#94a3b8" fontSize="8" dominantBaseline="middle">Query: ~3 QPS avg, 50 QPS peak</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Instrumentation Layer (SDK + Auto-Instrumentation)',
                      desc: 'Every service runs the OpenTelemetry SDK. Auto-instrumentation wraps HTTP clients, gRPC stubs, database drivers, and message queue producers/consumers. The SDK creates spans, injects/extracts context, and exports via the BatchSpanProcessor. Why OpenTelemetry? It is the CNCF standard — vendor-neutral, supported by all major observability vendors, and prevents lock-in.',
                    },
                    {
                      title: 'Collection Layer (Agent + Collector)',
                      desc: 'Two-tier design: local agents consolidate spans per node, central collectors apply sampling and routing. Why not send directly from SDK to Kafka? Because the SDK should not need Kafka client dependencies, and the agent provides a stable local endpoint that buffers during collector outages.',
                    },
                    {
                      title: 'Buffering Layer (Kafka)',
                      desc: 'Kafka decouples the collection rate from the storage write rate. During traffic spikes (Black Friday, incidents), Kafka absorbs the burst while the ingester processes at a steady rate. Without Kafka, a storage slowdown would back-pressure into the collectors, then into agents, then into application services — violating the "never impact production" requirement.',
                    },
                    {
                      title: 'Processing Layer (Ingester)',
                      desc: 'The ingester reads from Kafka, groups spans by trace ID using a tumbling window, and writes complete traces in batch to storage. It also computes derived data: service dependency edges, operation-level statistics (p50/p99 latency, error rate), and trace quality metrics.',
                    },
                    {
                      title: 'Storage Layer (Cassandra + Elasticsearch + S3)',
                      desc: 'Three-tier storage optimized for different access patterns and cost profiles. Cassandra for fast trace-by-ID lookups, Elasticsearch for tag-based search, S3 for long-term retention. Each tier has a different cost-per-query and latency profile, and data migrates between tiers based on age.',
                    },
                    {
                      title: 'Query and Visualization Layer',
                      desc: 'Stateless Query Service translates API requests into backend queries. The UI renders waterfall timelines, service dependency graphs, and provides root cause analysis tools. Redis caches recently accessed traces for repeated lookups during active debugging sessions.',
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

          {/* ============ VISUALIZATION & ROOT CAUSE ANALYSIS ============ */}
          <section id="visualization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Visualization and Root Cause Analysis
                </h2>
                <p>
                  The tracing UI is where engineers interact with trace data during incidents. A well-designed
                  UI transforms raw span data into actionable insights. The goal is to answer: <strong>"What
                  went wrong, where, and why?"</strong> within 30 seconds of opening a trace.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core Visualization Components
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📐',
                      title: 'Waterfall Timeline',
                      desc: 'The primary trace view. Each span is a horizontal bar whose length represents duration and whose position represents start time. Parent-child relationships are shown via indentation. Color-coded by service. Engineers instantly see which span is the bottleneck — the longest bar. Critical spans (errors, slow operations) are highlighted in red/orange.',
                    },
                    {
                      icon: '🕸️',
                      title: 'Service Dependency Graph',
                      desc: 'A directed acyclic graph (DAG) showing how services call each other. Nodes are services, edges are call relationships. Edge thickness represents call volume; edge color represents error rate. Built from materialized views that aggregate span data. Enables quick identification of failing upstream/downstream dependencies.',
                    },
                    {
                      icon: '🔥',
                      title: 'Critical Path Analysis',
                      desc: 'Automatically identifies the critical path — the chain of spans that determines the total trace duration. If span A (50ms) calls span B (200ms) and span C (30ms) in parallel, the critical path runs through B, not C. Optimizing spans not on the critical path has zero impact on total latency.',
                    },
                    {
                      icon: '📈',
                      title: 'Latency Distribution (RED Metrics)',
                      desc: 'For each service and operation, display Rate (requests/sec), Errors (error rate %), and Duration (latency histogram with p50, p95, p99). Derived from span data using streaming aggregation via Apache Flink. Enables comparison between current and baseline performance.',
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
                  Root Cause Analysis Workflow
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Detect Anomaly',
                      desc: 'Automated alerting detects a spike in p99 latency for the "checkout" operation. The alert includes a link to example traces that exceed the latency threshold (captured by tail-based sampling).',
                    },
                    {
                      title: 'Step 2: Examine Trace Waterfall',
                      desc: 'Engineer opens a slow trace. The waterfall shows the total duration is 4.2 seconds. The critical path highlights that 3.8 seconds are spent in a single span: "inventory-service: HTTP GET /api/stock-check".',
                    },
                    {
                      title: 'Step 3: Inspect Span Details',
                      desc: 'Clicking the slow span reveals its attributes: db.statement shows a full table scan query, db.duration_ms = 3700, net.peer.name = "inventory-db-replica-3". The engineer now knows the exact query, database instance, and timing.',
                    },
                    {
                      title: 'Step 4: Compare with Baseline',
                      desc: 'The engineer compares this trace against a "golden" baseline trace from 1 hour ago. The comparison highlights that the database span went from 15ms to 3700ms. The diff points directly to the regression.',
                    },
                    {
                      title: 'Step 5: Correlate with Metrics and Logs',
                      desc: <>Using the trace ID, the engineer links to <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards showing the database replica's CPU at 100% and query queue depth at 500+. Correlated logs show "VACUUM running on orders table." Root cause identified: a scheduled vacuum operation caused database contention.</>,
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
                  Streaming Analytics with Flink
                </h3>
                <p>
                  Real-time analytics are computed using <TechTooltip techId="flink">Apache Flink</TechTooltip>,
                  which consumes the same Kafka topic as the ingester. Flink processes span streams to compute:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Computation</th>
                        <th>Window</th>
                        <th>Output Destination</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Service RED Metrics</td>
                        <td>Rate, Error count, Duration percentiles per service per operation</td>
                        <td>1-minute tumbling</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> (via remote write)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Service Dependency Graph</td>
                        <td>Count of calls between parent-service and child-service pairs</td>
                        <td>5-minute tumbling</td>
                        <td>ClickHouse materialized view</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Anomaly Detection</td>
                        <td>Compare current p99 against 7-day rolling baseline</td>
                        <td>1-minute sliding</td>
                        <td>Alerting system (PagerDuty)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trace Quality Score</td>
                        <td>Percentage of traces with complete span trees (no orphan spans)</td>
                        <td>5-minute tumbling</td>
                        <td>Internal monitoring dashboard</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not Compute Metrics from Traces Alone?</strong>
                    <br />
                    A common question: "If we have traces, why do we need separate metrics?" The answer is
                    sampling. If we sample 5% of traces, our metrics derived from traces are estimates, not
                    exact counts. A 5% sampling rate means the error count could be off by 20x. For accurate
                    metrics (alerting, SLA reporting), we compute them from 100% of spans <strong>before
                    sampling</strong> using Flink. The traces provide the "why" (debugging); metrics provide
                    the "what" (monitoring). This is why modern observability platforms maintain both signals.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tail Sampling Memory Exhaustion</td>
                        <td>Collector buffers 300M spans (600 GB) for tail-based sampling decisions</td>
                        <td>Consistent hashing routes all spans for a trace to the same collector. Bounded decision window (30s). Overflow to local SSD. Circuit breaker falls back to head-based sampling when memory exceeds 80%.</td>
                        <td>Collectors OOM-killed. Sampling decisions lost. Incomplete traces stored.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Ingester cannot keep up with Kafka production rate during traffic spikes</td>
                        <td>Auto-scale ingester instances. Increase Kafka partitions for parallelism. Kafka retains messages for 72 hours — no data loss. Monitor consumer lag with <TechTooltip techId="prometheus">Prometheus</TechTooltip> and alert when lag exceeds 5 minutes.</td>
                        <td>Traces appear in UI with increasing delay (minutes to hours). During incidents, engineers cannot see recent traces.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Trace IDs in Storage</td>
                        <td>A single trace with 10K+ spans (complex microservice mesh) creates a hot partition in Cassandra</td>
                        <td>Span count limit per trace (default: 10,000). Cassandra virtual nodes distribute partitions. Read-through cache for frequently accessed traces during active incidents.</td>
                        <td>Single Cassandra node overloaded. Read latency spikes for all traces on that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch Index Bloat</td>
                        <td>High-cardinality tags (user_id, request_id) create millions of unique terms in Elasticsearch inverted indexes</td>
                        <td>Selective indexing — only index low-cardinality tags (service, operation, status). Store high-cardinality tags in Cassandra as unindexed attributes. Use rollover indices with ILM policies.</td>
                        <td>Elasticsearch heap exhaustion. Query performance degrades from seconds to minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clock Skew Across Services</td>
                        <td>Microservices on different hosts have slightly different clock times, causing span ordering to appear incorrect</td>
                        <td>NTP synchronization with &lt;1ms accuracy. Collector adjusts span timestamps using causal ordering (parent span must start before child span). UI shows a warning when clock skew is detected.</td>
                        <td>Waterfall timelines show impossible ordering (child starting before parent). Engineers lose trust in trace data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SDK Memory Pressure</td>
                        <td>Burst of spans overflows the SDK's in-memory buffer (default 2048 spans), causing spans to be dropped</td>
                        <td>Configurable buffer size. Backpressure signal to application (optional). Dropped span counter exposed as a metric. Agent-side buffering provides a second chance for bursty workloads.</td>
                        <td>Incomplete traces (missing spans). Broken parent-child relationships. Orphan spans.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is tail-based sampling memory exhaustion during traffic spikes.
                    Here is how I would mitigate it with consistent hashing and bounded windows..." This instantly
                    signals senior-level thinking.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sampling (not storing 100%)</td>
                        <td>100x cost reduction ($500K/year vs $50M/year). Manageable storage cluster size.</td>
                        <td>Loss of visibility into unsampled traces. Cannot retroactively analyze dropped data.</td>
                        <td>The alternative — storing everything — is economically infeasible. Tail-based sampling ensures the most important traces (errors, outliers) are always captured. The 95% of "boring" traces are statistically represented by the sampled fraction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fire-and-forget SDK</td>
                        <td>Zero latency impact on production services. Tracing can never cause an outage.</td>
                        <td>Spans may be dropped during SDK buffer overflow or agent downtime.</td>
                        <td>The cardinal rule of observability: the observer must never perturb the observed. A tracing system that adds latency or causes failures is worse than no tracing at all. Dropped spans are a minor data quality issue; impacted production is a business-critical issue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Two-tier collection (Agent + Collector)</td>
                        <td>50x reduction in connections to central collector. Local buffering during outages.</td>
                        <td>Additional operational complexity. Agent consumes resources on every node (256MB RAM).</td>
                        <td>Without agents, 10K service instances each maintain connections to the collector cluster. Connection management, not span processing, becomes the bottleneck. The 256MB per node is a negligible cost in a <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster where nodes typically have 64-128GB RAM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra + ES (dual store)</td>
                        <td>Best-in-class performance for both point lookups (Cassandra) and search queries (Elasticsearch).</td>
                        <td>Data stored twice. Two systems to operate, monitor, and scale. Data consistency between stores.</td>
                        <td>No single store excels at both access patterns. Cassandra handles 500K trace lookups/sec but cannot do full-text search. Elasticsearch does full-text search but is 3x slower for point lookups and 5x more expensive per GB. The dual-store design optimizes for both patterns at the cost of operational complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka as a buffer layer</td>
                        <td>Decouples collection from storage. Absorbs traffic bursts. Enables replay for reindexing.</td>
                        <td>Additional infrastructure (20-30 brokers). Added latency (seconds) before traces appear in storage.</td>
                        <td>Without Kafka, storage slowdowns back-pressure into collectors, then into agents, then into services — violating the "never impact production" requirement. The 5-10 second delay before traces are queryable is acceptable because engineers rarely need sub-second trace freshness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OpenTelemetry standard</td>
                        <td>Vendor neutrality. Switch backends without re-instrumenting. Community-maintained instrumentation libraries for 100+ frameworks.</td>
                        <td>Abstraction overhead. Some vendor-specific features (Datadog's live tail, Lightstep's change detection) are harder to expose through a generic API.</td>
                        <td>Lock-in to a single vendor is a business risk. If the vendor raises prices or discontinues a feature, migration without OTel requires re-instrumenting every service. OTel makes the backend a pluggable component, not a permanent commitment.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Observability Trilemma</strong>
                    <br />
                    You cannot simultaneously optimize for (1) completeness (store all traces), (2) cost
                    efficiency (low storage spend), and (3) low overhead (minimal impact on production).
                    Pick two:
                    <br /><br />
                    <strong>Completeness + Low Cost</strong> = Heavy sampling (drop 99%), low overhead SDK,
                    but you miss most traces.
                    <br />
                    <strong>Completeness + Low Overhead</strong> = Store everything with a fire-and-forget
                    SDK, but storage costs are astronomical.
                    <br />
                    <strong>Low Cost + Low Overhead</strong> = Aggressive sampling with lightweight SDK,
                    but no guarantee of capturing interesting traces.
                    <br /><br />
                    Our design chooses <strong>low overhead + smart completeness</strong> via tail-based
                    sampling — we do not store everything, but we guarantee that errors, outliers, and
                    priority traces are always captured. This is the pragmatic sweet spot.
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
                  <li><span>1.</span>"Dapper, a Large-Scale Distributed Systems Tracing Infrastructure" - Google Research (2010, the foundational paper)</li>
                  <li><span>2.</span>"Jaeger: A Distributed Tracing Platform" - Uber Engineering Blog (architecture and design decisions)</li>
                  <li><span>3.</span>"OpenTelemetry Specification" - CNCF (the industry standard for instrumentation APIs and data models)</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on stream processing and data pipelines</li>
                  <li><span>5.</span>"So You Want to Trace Your Distributed System" - Lightstep Blog (sampling strategies deep-dive)</li>
                  <li><span>6.</span>"Canopy: An End-to-End Performance Tracing and Analysis System" - Facebook/Meta Research (large-scale tracing at Meta)</li>
                  <li><span>7.</span>"Tail-Based Sampling in OpenTelemetry Collector" - OpenTelemetry Documentation</li>
                  <li><span>8.</span>"Building Observable Distributed Systems" by Charity Majors et al. (O'Reilly) — observability principles</li>
                  <li><span>9.</span>"ClickHouse for Distributed Tracing at Scale" - Uber Engineering (migrating from Cassandra + ES to ClickHouse)</li>
                  <li><span>10.</span>"W3C Trace Context Specification" - W3C (the standard for trace context propagation headers)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'clickhouse', name: 'ClickHouse', icon: '📊' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'datadog', name: 'Datadog', icon: '🐕' },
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

export default DistributedTracing;
