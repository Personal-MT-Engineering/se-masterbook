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
  { id: 'log-based-cdc', label: 'Log-Based CDC' },
  { id: 'connector-framework', label: 'Connector Framework' },
  { id: 'serialization', label: 'Serialization & Schema Evolution' },
  { id: 'delivery-guarantees', label: 'Delivery & Ordering Guarantees' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 'monitoring', label: 'Monitoring & Operations' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ChangeDataCapture() {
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
            <h1 className="problem-detail__title">Design a Change Data Capture System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #35</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Confluent, Debezium, Amazon, Stripe, LinkedIn</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Data Engineering</span>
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
                    <span className="summary-box__item-value">Capture every row-level change from source databases and propagate them to downstream systems in near real-time</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100K+ events/sec, sub-second latency, thousands of tables across multiple database engines</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Exactly-once delivery, schema evolution, ordering guarantees, offset management</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">WAL/Binlog Parsing, Kafka, Schema Registry, Avro, Flink, Debezium Connectors</span>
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
                  Change Data Capture (CDC) is a design pattern that identifies and captures changes made to data in a
                  database and delivers those changes in real-time to downstream consumers. Instead of polling databases
                  periodically or performing expensive full-table scans, CDC reads the database transaction log directly,
                  turning every INSERT, UPDATE, and DELETE into a structured event.
                </p>
                <p>
                  Companies like <strong>LinkedIn</strong>, <strong>Stripe</strong>, <strong>Uber</strong>, and{' '}
                  <strong>Netflix</strong> rely on CDC as the backbone of their data infrastructure. LinkedIn built
                  Databus, one of the earliest CDC systems, to keep their search indexes, caches, and derived data
                  stores synchronized with their source-of-truth databases. Stripe uses CDC to power real-time
                  analytics and fraud detection pipelines that process millions of payment events per second.
                </p>
                <p>
                  At its heart, CDC solves a fundamental problem in distributed systems: <strong>how do you keep
                  multiple systems in sync without introducing tight coupling or sacrificing consistency?</strong>{' '}
                  Dual writes (writing to both a database and a cache simultaneously) are fragile and lead to
                  inconsistencies. Batch ETL jobs introduce hours of latency. CDC provides a reliable, low-latency,
                  decoupled alternative by treating the database transaction log as the single source of truth.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>{' '}
                    CDC is increasingly popular in system design interviews because it touches databases, distributed
                    systems, streaming, serialization, and operational complexity. Interviewers love it because it
                    reveals whether you understand how databases actually work under the hood (transaction logs,
                    replication) versus treating them as black boxes.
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
                  Designing a CDC system is not about memorizing Debezium configuration files. It is about understanding
                  the <strong>fundamental constraints of database replication</strong> and deriving an architecture from
                  first principles. Here is the mental model a senior data engineer follows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Core Problem
                </h3>
                <p>
                  The fundamental challenge is this: you have a source-of-truth database (e.g.,{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>) and N downstream systems that need to
                  reflect its current state. These downstream systems include search indexes ({' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>), caches ({' '}
                  <TechTooltip techId="redis">Redis</TechTooltip>), analytics warehouses, and event-driven
                  microservices. The naive approaches all fail at scale:
                </p>
                <ul className="inline-list">
                  <li><strong>Dual writes:</strong> Application writes to DB and cache simultaneously. If either fails, they diverge. No atomicity across heterogeneous systems.</li>
                  <li><strong>Polling/Batch ETL:</strong> Query the database periodically for changes. Introduces minutes to hours of latency. Puts massive load on the source database. Misses deletes unless you use soft deletes.</li>
                  <li><strong>Application-level events:</strong> Emit events from application code after DB writes. But what if the app crashes after the DB write and before emitting the event? Data loss. Also requires every application team to instrument their code correctly.</li>
                </ul>
                <p>
                  CDC solves all three problems by reading changes directly from the database transaction log. The
                  log is already written as part of the database commit, so there is no additional write or failure
                  mode. The log captures every change, including deletes. And it requires zero application code changes.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>{' '}
                    When a candidate explains <em>why</em> CDC exists by contrasting it with dual writes and polling,
                    the interviewer knows they understand the problem space deeply, not just the solution.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Key Sub-Problems
                </h3>
                <p>
                  A CDC system decomposes into several distinct challenges, each with different difficulty levels:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log Parsing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each database engine has a different log format (WAL, binlog, oplog). Parsing binary formats is complex. Must handle log rotation, compaction, and retention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exactly-Once Delivery</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Network partitions, connector restarts, and Kafka rebalances can all cause duplicates or gaps. Achieving exactly-once semantics end-to-end requires careful offset management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Evolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Source database schemas change over time (ALTER TABLE). Downstream consumers must handle old and new schemas simultaneously without breaking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ordering Guarantees</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Changes to the same row must arrive in order. But partitioning across Kafka partitions for throughput can break ordering if not done carefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Initial Snapshot</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>When a new consumer starts, it needs the full current state, not just future changes. Snapshotting a large table without locking it or impacting production traffic is non-trivial.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sink Connectors</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Writing events to downstream systems is relatively straightforward once events are in Kafka. Well-understood connectors exist for most targets.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Log parsing and exactly-once delivery are where 70% of the engineering
                  effort goes. The rest is configuration and operational tooling.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Architecture from Constraints
                </h3>
                <p>
                  The constraints naturally push us toward a specific architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>We need a durable, ordered, replayable event stream</strong> — This eliminates simple
                    message queues (RabbitMQ) and points us toward a log-based broker like{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>. Kafka retains messages for days or weeks,
                    supports consumer replay, and guarantees partition-level ordering.
                  </li>
                  <li>
                    <strong>We need database-engine-specific log parsers</strong> — PostgreSQL WAL is different from
                    MySQL binlog is different from MongoDB oplog. This naturally leads to a connector-based plugin
                    architecture where each database type has its own source connector.
                  </li>
                  <li>
                    <strong>We need schema management</strong> — Events must be self-describing or reference a schema.
                    This leads to a centralized Schema Registry that stores Avro/Protobuf schemas and enforces
                    compatibility rules.
                  </li>
                  <li>
                    <strong>We need horizontal scalability</strong> — A single connector cannot keep up with a database
                    producing 100K changes/sec. We need the ability to partition work across multiple connector
                    tasks running on multiple nodes.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Architecture Emerges</strong>{' '}
                    Notice how we did not start by saying "use Debezium and Kafka." Instead, we derived the need for
                    a log-based broker, a connector framework, and a schema registry from the constraints. This is
                    exactly the thought process interviewers want to see. The tools are consequences, not starting points.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Data Flow',
                      desc: 'Source DB -> WAL/Binlog -> CDC Connector -> Kafka Topics -> Stream Processors -> Sink Systems. Establish the end-to-end pipeline first.',
                    },
                    {
                      title: 'Deep-Dive Log Parsing',
                      desc: 'Understand how PostgreSQL WAL and MySQL binlog work. Design the connector to act as a replication replica, minimizing impact on the source database.',
                    },
                    {
                      title: 'Schema and Serialization',
                      desc: 'Choose Avro with Schema Registry for compact, schema-evolving serialization. Define compatibility modes (BACKWARD, FORWARD, FULL).',
                    },
                    {
                      title: 'Delivery Guarantees',
                      desc: 'Design the offset management strategy. Use Kafka transactions for exactly-once semantics between source connectors and Kafka. Use idempotent sinks for end-to-end guarantees.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Can the system handle 100K events/sec with p99 latency under 1 second? Does the Kafka cluster have enough throughput? Do the connectors have enough tasks?',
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
                    <strong>Common Mistake</strong>{' '}
                    Many candidates describe CDC as "just reading the database log and putting it in Kafka." This
                    misses the hard parts: handling schema changes mid-stream, recovering from connector failures
                    without data loss, managing initial snapshots of billion-row tables, and ensuring exactly-once
                    delivery across a distributed pipeline. The devil is entirely in these details.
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
                  Before designing the system, we must clearly define what it must do and how well it must do it.
                  In an interview, confirming these requirements with the interviewer sets the scope and demonstrates
                  structured thinking.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>&#10003;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Capture every row-level change (INSERT, UPDATE, DELETE) from source databases</li>
                      <li>Support multiple database engines: PostgreSQL, MySQL, MongoDB</li>
                      <li>Deliver change events to downstream consumers via a durable event stream</li>
                      <li>Provide both initial snapshot and ongoing streaming modes</li>
                      <li>Preserve the before and after state of each changed row</li>
                      <li>Handle schema changes (DDL) gracefully without pipeline breakage</li>
                      <li>Support multiple sink targets: search indexes, caches, data lakes, analytics</li>
                      <li>Provide a management API for connector lifecycle (create, pause, resume, delete)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#9889;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-second end-to-end latency (p50 &lt; 200ms, p99 &lt; 1s)</li>
                      <li>Throughput of 100K+ change events per second per source</li>
                      <li>Exactly-once delivery semantics (no duplicates, no gaps)</li>
                      <li>Per-key ordering guarantees (changes to the same row arrive in order)</li>
                      <li>Horizontal scalability: add more connectors without downtime</li>
                      <li>High availability: connector failures recovered automatically</li>
                      <li>Minimal impact on source database performance (less than 5% overhead)</li>
                      <li>Schema evolution support with backward and forward compatibility</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>{"\"Sub-second latency\""}</strong> — This eliminates batch-based approaches like hourly ETL jobs.
                    We must use streaming, which means reading the transaction log in near real-time and pushing events
                    to consumers as they happen.
                    <br /><br />
                    <strong>{"\"Exactly-once delivery\""}</strong> — This is the hardest requirement. It means our offset
                    management must be transactional. If a connector restarts, it must resume from exactly where it left
                    off, not re-send events or skip any. This drives the decision to store offsets in{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> itself using Kafka transactions.
                    <br /><br />
                    <strong>{"\"Minimal source impact\""}</strong> — This rules out trigger-based CDC (which adds overhead
                    to every write) and pushes us toward log-based CDC, where the connector reads the replication log
                    asynchronously, just like a database replica would.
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
                  Let us size the system for a large-scale deployment, similar to what LinkedIn or Stripe operates.
                  These numbers drive every infrastructure decision.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Estimate</th>
                        <th>Derivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Source databases</td>
                        <td>50 database clusters</td>
                        <td>Microservices architecture, each service owns 1-3 databases</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total tables tracked</td>
                        <td>2,000 tables</td>
                        <td>Average 40 tables per database cluster</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak change rate</td>
                        <td>500K events/sec</td>
                        <td>Aggregate across all 50 database clusters during peak hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average event size</td>
                        <td>1 KB (Avro-encoded)</td>
                        <td>Includes before/after row state, metadata, schema reference</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput</td>
                        <td>500 MB/sec</td>
                        <td>500K events/sec x 1 KB = 500 MB/sec ingress to Kafka</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily volume</td>
                        <td>~20 TB/day</td>
                        <td>Average 50% of peak over 24 hours: 250K x 1KB x 86400</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka retention</td>
                        <td>7 days = 140 TB</td>
                        <td>20 TB/day x 7 days, with replication factor 3 = 420 TB raw storage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Downstream consumers</td>
                        <td>15-20 consumer groups</td>
                        <td>Search, cache, analytics, data lake, audit, ML features, etc.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>End-to-end latency target</td>
                        <td>p99 &lt; 1 second</td>
                        <td>From DB commit to event available in Kafka</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka cluster size</td>
                        <td>30-50 brokers</td>
                        <td>500 MB/sec ingress, 3x replication, headroom for consumer fan-out</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why These Numbers Matter</strong>
                    <br />
                    500K events/sec means a single connector instance cannot handle all sources. We need a distributed
                    connector framework that can shard work across multiple tasks. 420 TB of Kafka storage with
                    replication factor 3 means we need approximately 50 brokers with 10 TB each. These numbers are
                    not arbitrary — they force us to design for horizontal scalability from the start.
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
                  <span className="content-section__title-icon">🔍</span>
                  Why This Architecture
                </h2>
                <p>
                  There are several approaches to implementing Change Data Capture. Let us evaluate them
                  systematically before committing to one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trigger-Based CDC</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Database triggers fire on every write, adding latency to the hot path. At 100K writes/sec, trigger overhead degrades source DB performance by 20-40%. Triggers are also fragile and hard to maintain across schema changes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query-Based (Polling)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Requires a {"\"last_modified\""} column on every table. Cannot detect deletes without soft-delete patterns. Polling frequency creates a latency vs. load trade-off with no good answer. Also misses changes that happen between polls.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timestamp-Based</td>
                        <td style={{ color: '#f59e0b' }}>Partial</td>
                        <td>Simpler than log-based but unreliable. Clock skew, bulk updates, and missing timestamp columns all cause data loss. Acceptable only for non-critical, best-effort pipelines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log-Based CDC</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Reads the database transaction log (WAL/binlog/oplog) asynchronously. Zero impact on write path. Captures all changes including deletes. Preserves transaction boundaries. The gold standard.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>Why log-based CDC wins:</strong> The transaction log is already being written by the database
                  as part of its durability guarantee. Reading it adds zero overhead to the write path. The log contains
                  every change in commit order, so we get perfect ordering for free. And because the log is the same
                  mechanism databases use for replication, log-based CDC is essentially treating our connector as
                  another database replica — a pattern that has been battle-tested for decades.
                </p>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Architecture Decision Record</strong>{' '}
                    We choose log-based CDC with a connector framework (Debezium-style), <TechTooltip techId="kafka">Apache Kafka</TechTooltip>{' '}
                    as the event backbone, Confluent Schema Registry for schema management, and <TechTooltip techId="flink">Apache Flink</TechTooltip>{' '}
                    for stream processing. Each component is chosen because a simpler alternative fails to meet
                    at least one critical requirement.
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
                  The architecture follows a pipeline model: source databases emit changes through their transaction
                  logs, CDC connectors parse and serialize those changes, <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                  provides durable buffering and fan-out, and sink connectors deliver events to downstream systems.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', borderRadius: 16, padding: '40px 24px', border: '1px solid rgba(148,163,184,0.1)' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="700">
                      Change Data Capture System Architecture
                    </text>

                    {/* Source Databases */}
                    <rect x="30" y="70" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="110" y="96" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="110" y="116" textAnchor="middle" fill="#94a3b8" fontSize="10">WAL (Write-Ahead Log)</text>

                    <rect x="30" y="150" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="110" y="176" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">MySQL</text>
                    <text x="110" y="196" textAnchor="middle" fill="#94a3b8" fontSize="10">Binary Log (Binlog)</text>

                    <rect x="30" y="230" width="160" height="60" rx="10" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="110" y="256" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">MongoDB</text>
                    <text x="110" y="276" textAnchor="middle" fill="#94a3b8" fontSize="10">Oplog</text>

                    {/* Source DB Label */}
                    <text x="110" y="315" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="600">SOURCE DATABASES</text>

                    {/* Arrows: Source -> Connectors */}
                    <line x1="190" y1="100" x2="260" y2="160" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="190" y1="180" x2="260" y2="180" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="190" y1="260" x2="260" y2="200" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* CDC Connector Cluster */}
                    <rect x="260" y="120" width="170" height="120" rx="12" fill="#1a2e44" stroke="#10b981" strokeWidth="2" strokeDasharray="6,3" />
                    <text x="345" y="145" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">CDC CONNECTOR CLUSTER</text>
                    <rect x="275" y="155" width="65" height="30" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="307" y="174" textAnchor="middle" fill="#a7f3d0" fontSize="9">Task 1</text>
                    <rect x="350" y="155" width="65" height="30" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="382" y="174" textAnchor="middle" fill="#a7f3d0" fontSize="9">Task 2</text>
                    <rect x="275" y="195" width="65" height="30" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="307" y="214" textAnchor="middle" fill="#a7f3d0" fontSize="9">Task 3</text>
                    <rect x="350" y="195" width="65" height="30" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="382" y="214" textAnchor="middle" fill="#a7f3d0" fontSize="9">Task N</text>

                    {/* Schema Registry */}
                    <rect x="270" y="350" width="150" height="55" rx="10" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
                    <text x="345" y="375" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Schema Registry</text>
                    <text x="345" y="393" textAnchor="middle" fill="#94a3b8" fontSize="9">Avro / Protobuf / JSON</text>

                    {/* Arrow: Connector <-> Schema Registry */}
                    <line x1="345" y1="240" x2="345" y2="350" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowPurple)" />
                    <text x="358" y="300" fill="#818cf8" fontSize="9" fontStyle="italic">schema lookup</text>

                    {/* Offset Store */}
                    <rect x="270" y="430" width="150" height="50" rx="10" fill="#3b1a1a" stroke="#f59e0b" strokeWidth="2" />
                    <text x="345" y="453" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Offset Store</text>
                    <text x="345" y="468" textAnchor="middle" fill="#94a3b8" fontSize="9">LSN / GTID / Resume Token</text>

                    {/* Arrow: Connector <-> Offset Store */}
                    <line x1="345" y1="405" x2="345" y2="430" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowYellow)" />

                    {/* Arrow: Connectors -> Kafka */}
                    <line x1="430" y1="180" x2="500" y2="180" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />
                    <text x="465" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="9">events</text>

                    {/* Kafka Cluster */}
                    <rect x="500" y="80" width="180" height="200" rx="12" fill="#1a2e44" stroke="#f97316" strokeWidth="2" />
                    <text x="590" y="105" textAnchor="middle" fill="#fdba74" fontSize="12" fontWeight="700">KAFKA CLUSTER</text>
                    <rect x="515" y="115" width="150" height="30" rx="5" fill="#431407" stroke="#f97316" strokeWidth="1" />
                    <text x="590" y="134" textAnchor="middle" fill="#fed7aa" fontSize="9">db.users (P=6, RF=3)</text>
                    <rect x="515" y="152" width="150" height="30" rx="5" fill="#431407" stroke="#f97316" strokeWidth="1" />
                    <text x="590" y="171" textAnchor="middle" fill="#fed7aa" fontSize="9">db.orders (P=12, RF=3)</text>
                    <rect x="515" y="189" width="150" height="30" rx="5" fill="#431407" stroke="#f97316" strokeWidth="1" />
                    <text x="590" y="208" textAnchor="middle" fill="#fed7aa" fontSize="9">db.payments (P=8, RF=3)</text>
                    <rect x="515" y="226" width="150" height="30" rx="5" fill="#431407" stroke="#f97316" strokeWidth="1" />
                    <text x="590" y="245" textAnchor="middle" fill="#fed7aa" fontSize="9">db.products (P=6, RF=3)</text>

                    {/* Kafka label */}
                    <text x="590" y="300" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="600">TOPIC PER TABLE</text>

                    {/* Arrow: Kafka -> Stream Processors */}
                    <line x1="680" y1="180" x2="750" y2="180" stroke="#f97316" strokeWidth="2" markerEnd="url(#arrowOrange)" />

                    {/* Stream Processors */}
                    <rect x="750" y="120" width="160" height="120" rx="12" fill="#1a2e44" stroke="#a855f7" strokeWidth="2" />
                    <text x="830" y="148" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="700">STREAM PROCESSING</text>
                    <rect x="765" y="158" width="130" height="24" rx="5" fill="#3b0764" stroke="#a855f7" strokeWidth="1" />
                    <text x="830" y="174" textAnchor="middle" fill="#e9d5ff" fontSize="9">Flink / KStreams</text>
                    <rect x="765" y="190" width="130" height="24" rx="5" fill="#3b0764" stroke="#a855f7" strokeWidth="1" />
                    <text x="830" y="206" textAnchor="middle" fill="#e9d5ff" fontSize="9">Filter / Transform</text>

                    {/* Sinks */}
                    <rect x="940" y="60" width="140" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="1010" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">Elasticsearch</text>
                    <text x="1010" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">Search Index</text>

                    <rect x="940" y="120" width="140" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="1010" y="140" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">Redis</text>
                    <text x="1010" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9">Cache Invalidation</text>

                    <rect x="940" y="180" width="140" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="1010" y="200" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">S3 / Data Lake</text>
                    <text x="1010" y="215" textAnchor="middle" fill="#94a3b8" fontSize="9">Analytics / ML</text>

                    <rect x="940" y="240" width="140" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="1010" y="260" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="1010" y="275" textAnchor="middle" fill="#94a3b8" fontSize="9">Materialized View</text>

                    {/* Sink label */}
                    <text x="1010" y="310" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="600">SINK TARGETS</text>

                    {/* Arrows: Stream Processors -> Sinks */}
                    <line x1="910" y1="155" x2="940" y2="82" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
                    <line x1="910" y1="165" x2="940" y2="142" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
                    <line x1="910" y1="185" x2="940" y2="200" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />
                    <line x1="910" y1="195" x2="940" y2="260" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />

                    {/* Monitoring */}
                    <rect x="560" y="370" width="170" height="55" rx="10" fill="#1a2e44" stroke="#ef4444" strokeWidth="2" />
                    <text x="645" y="395" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="645" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>

                    {/* Dashed lines to monitoring */}
                    <line x1="590" y1="280" x2="620" y2="370" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="830" y1="240" x2="680" y2="370" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Latency annotations */}
                    <rect x="440" y="500" width="240" height="80" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1" />
                    <text x="560" y="522" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Latency Breakdown</text>
                    <text x="560" y="540" textAnchor="middle" fill="#94a3b8" fontSize="9">WAL Read: ~10ms | Serialize: ~5ms</text>
                    <text x="560" y="555" textAnchor="middle" fill="#94a3b8" fontSize="9">Kafka Produce: ~15ms | Consumer Poll: ~50ms</text>
                    <text x="560" y="570" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="600">End-to-End p50: ~100ms | p99: ~500ms</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#f97316" />
                      </marker>
                      <marker id="arrowCyan" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#38bdf8" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#818cf8" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <p style={{ marginTop: 16 }}>
                  The architecture has five major layers, each with clear responsibilities:
                </p>
                <ul className="inline-list">
                  <li><strong>Source Layer:</strong> Databases with their native transaction logs (WAL, binlog, oplog). These are the sources of truth.</li>
                  <li><strong>Connector Layer:</strong> CDC connectors that act as replication clients, parsing the transaction log and emitting structured change events. Each connector runs as multiple distributed tasks.</li>
                  <li><strong>Transport Layer:</strong> <TechTooltip techId="kafka">Kafka</TechTooltip> provides durable, ordered, partitioned event storage with configurable retention. One topic per source table.</li>
                  <li><strong>Processing Layer:</strong> <TechTooltip techId="flink">Flink</TechTooltip> or Kafka Streams for filtering, transforming, enriching, and routing events before they reach sinks.</li>
                  <li><strong>Sink Layer:</strong> Downstream systems that consume events: <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for search, <TechTooltip techId="redis">Redis</TechTooltip> for caches, <TechTooltip techId="s3">S3</TechTooltip> for data lakes, other databases for materialized views.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LOG-BASED CDC ============ */}
          <section id="log-based-cdc">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📜</span>
                  Log-Based CDC Architecture
                </h2>
                <p>
                  The heart of any CDC system is its ability to read and parse the database transaction log. Every
                  major database writes a transaction log for durability and replication. CDC leverages this existing
                  infrastructure by posing as a replication replica.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  PostgreSQL: Write-Ahead Log (WAL)
                </h3>
                <p>
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> uses a Write-Ahead Log (WAL) for crash
                  recovery and replication. Every change is written to WAL segments before being applied to the data
                  files. For CDC, we use <strong>logical replication</strong>, which decodes the binary WAL into
                  a human-readable stream of row-level changes.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">SQL - Enable Logical Replication in PostgreSQL</span>
                  </div>
                  <pre className="code-block__body">
{`-- postgresql.conf
wal_level = logical          -- Required for logical decoding
max_replication_slots = 10   -- One slot per CDC connector
max_wal_senders = 10         -- Max concurrent replication connections

-- Create a replication slot for the CDC connector
SELECT pg_create_logical_replication_slot(
  'debezium_slot',           -- Slot name
  'pgoutput'                 -- Output plugin (built-in since PG 10)
);

-- Grant replication privileges to the CDC user
CREATE ROLE cdc_user WITH REPLICATION LOGIN PASSWORD 'secure_pass';
GRANT SELECT ON ALL TABLES IN SCHEMA public TO cdc_user;

-- The connector reads changes like this:
SELECT * FROM pg_logical_slot_peek_changes(
  'debezium_slot',
  NULL,                      -- Start from current position
  NULL,                      -- No limit
  'proto_version', '1',
  'publication_names', 'dbz_publication'
);`}
                  </pre>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Concept: Replication Slots</strong>{' '}
                    A replication slot ensures PostgreSQL retains WAL segments until the CDC connector has consumed
                    them. Without a slot, PostgreSQL would delete old WAL segments during checkpoints, and the
                    connector would lose data. However, if a connector goes down for too long, the slot prevents
                    WAL cleanup, and disk usage grows unbounded. This is why monitoring WAL retention is critical.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  MySQL: Binary Log (Binlog)
                </h3>
                <p>
                  MySQL uses a binary log to record all data modification statements. For CDC, we need{' '}
                  <strong>row-based binary logging</strong> (as opposed to statement-based), which records the actual
                  row values before and after each change.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">INI - MySQL Binlog Configuration</span>
                  </div>
                  <pre className="code-block__body">
{`# my.cnf
[mysqld]
server-id         = 1
log_bin           = mysql-bin
binlog_format     = ROW        # Required: ROW format captures actual values
binlog_row_image  = FULL       # Capture all columns, not just changed ones
expire_logs_days  = 7          # Retain binlog for 7 days
gtid_mode         = ON         # Global Transaction IDs for reliable positioning
enforce_gtid_consistency = ON

# The CDC connector connects as a replication slave:
# CHANGE MASTER TO MASTER_HOST='source', MASTER_USER='cdc_user', ...
# The connector tracks position using GTID sets, which survive
# failovers to a new master (unlike file+position based tracking).`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  MongoDB: Oplog
                </h3>
                <p>
                  <TechTooltip techId="mongodb">MongoDB</TechTooltip> uses an oplog (operations log), which is a
                  capped collection in the local database. It records every write operation as a document. CDC
                  connectors use the Change Streams API (MongoDB 3.6+), which provides a higher-level, resumable
                  cursor over the oplog.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JavaScript - MongoDB Change Stream</span>
                  </div>
                  <pre className="code-block__body">
{`// Open a change stream on the 'orders' collection
const changeStream = db.collection('orders').watch(
  [{ $match: { operationType: { $in: ['insert', 'update', 'delete'] } } }],
  {
    fullDocument: 'updateLookup',     // Include full document on updates
    resumeAfter: savedResumeToken     // Resume from last known position
  }
);

// Each change event looks like:
// {
//   _id: { _data: "826..." },        // Resume token
//   operationType: "update",
//   ns: { db: "mydb", coll: "orders" },
//   documentKey: { _id: ObjectId("...") },
//   fullDocument: { ... },            // After state
//   updateDescription: {
//     updatedFields: { status: "shipped" },
//     removedFields: []
//   }
// }`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  WAL/Binlog Parsing: Performance Characteristics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Database</th>
                        <th>Log Format</th>
                        <th>Position Tracking</th>
                        <th>Throughput</th>
                        <th>Source Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL</td>
                        <td>WAL (logical decoding)</td>
                        <td>LSN (Log Sequence Number)</td>
                        <td>~50K events/sec</td>
                        <td>Low (async replication)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MySQL</td>
                        <td>Binlog (ROW format)</td>
                        <td>GTID (Global Transaction ID)</td>
                        <td>~80K events/sec</td>
                        <td>Very low (slave protocol)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MongoDB</td>
                        <td>Oplog (capped collection)</td>
                        <td>Resume Token</td>
                        <td>~30K events/sec</td>
                        <td>Low (change streams API)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Critical Operational Risk: WAL Retention</strong>{' '}
                    If a CDC connector goes offline for an extended period, the database continues to accumulate
                    WAL/binlog data. In PostgreSQL, a replication slot prevents WAL cleanup entirely. A connector
                    that is down for 24 hours during a high-write-volume period can cause hundreds of gigabytes
                    of WAL to accumulate, potentially filling the disk and crashing the database. Always set up
                    alerts on replication slot lag and have a runbook for dropping stale slots.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONNECTOR FRAMEWORK ============ */}
          <section id="connector-framework">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  Connector Framework
                </h2>
                <p>
                  The connector framework is the orchestration layer that manages the lifecycle of source and sink
                  connectors. It handles task distribution, fault tolerance, configuration management, and offset
                  storage. Think of it as the <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> of CDC
                  connectors — it schedules and monitors connector tasks across a cluster of worker nodes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Source Connectors
                </h3>
                <p>
                  Source connectors read from databases and produce events to <TechTooltip techId="kafka">Kafka</TechTooltip>.
                  Each source connector can be divided into multiple <strong>tasks</strong> that run in parallel
                  across the worker cluster.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JSON - PostgreSQL Source Connector Configuration</span>
                  </div>
                  <pre className="code-block__body">
{`{
  "name": "pg-orders-connector",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "orders-primary.internal",
    "database.port": "5432",
    "database.user": "cdc_user",
    "database.dbname": "orders_db",
    "database.server.name": "orders",
    "plugin.name": "pgoutput",
    "slot.name": "debezium_orders",

    "table.include.list": "public.orders,public.order_items,public.payments",

    "key.converter": "io.confluent.connect.avro.AvroConverter",
    "key.converter.schema.registry.url": "http://schema-registry:8081",
    "value.converter": "io.confluent.connect.avro.AvroConverter",
    "value.converter.schema.registry.url": "http://schema-registry:8081",

    "transforms": "route",
    "transforms.route.type": "org.apache.kafka.connect.transforms.RegexRouter",
    "transforms.route.regex": "orders\\\\.public\\\\.(.*)",
    "transforms.route.replacement": "cdc.orders.$1",

    "snapshot.mode": "initial",
    "tombstones.on.delete": "true",
    "decimal.handling.mode": "precise",

    "heartbeat.interval.ms": "10000",
    "heartbeat.action.query": "INSERT INTO heartbeat (ts) VALUES (NOW()) ON CONFLICT (id) DO UPDATE SET ts=NOW()"
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sink Connectors
                </h3>
                <p>
                  Sink connectors consume events from Kafka and write them to downstream systems. Each sink
                  connector type understands the target system API and handles batching, retries, and
                  idempotent writes.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JSON - Elasticsearch Sink Connector</span>
                  </div>
                  <pre className="code-block__body">
{`{
  "name": "es-orders-sink",
  "config": {
    "connector.class": "io.confluent.connect.elasticsearch.ElasticsearchSinkConnector",
    "topics": "cdc.orders.orders,cdc.orders.order_items",
    "connection.url": "http://elasticsearch:9200",
    "type.name": "_doc",
    "key.ignore": "false",
    "schema.ignore": "false",

    "transforms": "extractKey,flatten",
    "transforms.extractKey.type": "org.apache.kafka.connect.transforms.ExtractField$Key",
    "transforms.extractKey.field": "id",
    "transforms.flatten.type": "org.apache.kafka.connect.transforms.Flatten$Value",
    "transforms.flatten.delimiter": "_",

    "behavior.on.null.values": "delete",
    "write.method": "upsert",
    "batch.size": 500,
    "max.buffered.records": 5000,
    "flush.timeout.ms": 10000,

    "max.retries": 5,
    "retry.backoff.ms": 1000,
    "errors.tolerance": "all",
    "errors.deadletterqueue.topic.name": "dlq.es-orders-sink",
    "errors.deadletterqueue.context.headers.enable": "true"
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Connector Lifecycle and Task Distribution
                </h3>
                <p>
                  The connector framework distributes tasks across worker nodes using a leader election protocol.
                  When a worker fails, its tasks are rebalanced to surviving workers automatically.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Description</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Create</td>
                        <td>Deploy a new connector with configuration. Tasks are assigned to workers via round-robin.</td>
                        <td>New tasks begin initial snapshot or resume from stored offset.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pause</td>
                        <td>Temporarily stop event processing. Offsets are preserved.</td>
                        <td>WAL/binlog continues accumulating. Resume before retention expires.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resume</td>
                        <td>Restart from stored offset. Connector catches up with accumulated changes.</td>
                        <td>Burst of events as connector processes backlog. Monitor consumer lag.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rebalance</td>
                        <td>Triggered by worker join/leave. Tasks redistributed across available workers.</td>
                        <td>Brief pause (seconds) during rebalance. No data loss due to offset tracking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delete</td>
                        <td>Remove connector and release resources. Optionally drop replication slot.</td>
                        <td>Offsets deleted. Kafka topics and data remain unless explicitly cleaned up.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Initial Snapshot Strategy</strong>{' '}
                    When a connector starts for the first time, it must capture the current state of all tracked
                    tables before streaming ongoing changes. This is the <strong>initial snapshot</strong>. For a
                    table with 1 billion rows, a naive SELECT * would lock the table and take hours. Instead, the
                    connector uses a consistent snapshot: it starts a transaction with REPEATABLE READ isolation,
                    records the current WAL position, performs the snapshot read without locks (using MVCC), and
                    then transitions to streaming from that WAL position. This ensures no changes are missed
                    and no changes are duplicated during the cutover.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SERIALIZATION & SCHEMA EVOLUTION ============ */}
          <section id="serialization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Event Serialization and Schema Evolution
                </h2>
                <p>
                  Every change event must be serialized into bytes for transport through{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>. The serialization format determines the event
                  size (cost), parsing speed (latency), and most critically, how the system handles{' '}
                  <strong>schema evolution</strong> — the inevitable reality that database schemas change over time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Serialization Format Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Format</th>
                        <th>Size</th>
                        <th>Speed</th>
                        <th>Schema Evolution</th>
                        <th>Human Readable</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Avro</td>
                        <td>Small (binary)</td>
                        <td>Fast</td>
                        <td>Excellent (registry)</td>
                        <td>No</td>
                        <td>Production CDC pipelines</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Protobuf</td>
                        <td>Small (binary)</td>
                        <td>Very fast</td>
                        <td>Good (field numbers)</td>
                        <td>No</td>
                        <td>gRPC-heavy architectures</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JSON Schema</td>
                        <td>Large (text)</td>
                        <td>Slow</td>
                        <td>Basic</td>
                        <td>Yes</td>
                        <td>Development, debugging</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>JSON (no schema)</td>
                        <td>Large (text)</td>
                        <td>Slow</td>
                        <td>None</td>
                        <td>Yes</td>
                        <td>Prototyping only</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>Why Avro wins for CDC:</strong> A typical CDC event is 1 KB in Avro versus 3-5 KB in JSON.
                  At 500K events/sec, that is the difference between 500 MB/sec and 2.5 GB/sec of Kafka throughput —
                  a 5x difference in infrastructure cost. Avro also stores the schema ID (4 bytes) with each message,
                  enabling consumers to deserialize without embedding the full schema in every event.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Change Event Structure (Avro Envelope)
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JSON - Debezium Change Event Envelope</span>
                  </div>
                  <pre className="code-block__body">
{`{
  "schema": { "schema_id": 42, "version": 3 },
  "payload": {
    "before": {
      "id": 1001,
      "customer_id": 555,
      "status": "pending",
      "total": 149.99,
      "updated_at": "2026-02-15T10:30:00Z"
    },
    "after": {
      "id": 1001,
      "customer_id": 555,
      "status": "shipped",
      "total": 149.99,
      "updated_at": "2026-02-16T08:15:00Z"
    },
    "source": {
      "version": "2.5.0",
      "connector": "postgresql",
      "name": "orders",
      "ts_ms": 1739692500000,
      "db": "orders_db",
      "schema": "public",
      "table": "orders",
      "lsn": 234881024,
      "txId": 98765
    },
    "op": "u",
    "ts_ms": 1739692500050,
    "transaction": {
      "id": "98765",
      "total_order": 3,
      "data_collection_order": 1
    }
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Schema Compatibility Modes
                </h3>
                <p>
                  The Schema Registry enforces compatibility rules that prevent producers from registering schemas
                  that would break existing consumers. Understanding these modes is essential for operating CDC
                  at scale.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>Rule</th>
                        <th>Allowed Changes</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>BACKWARD</td>
                        <td>New schema can read old data</td>
                        <td>Delete fields, add optional fields with defaults</td>
                        <td>Default for most CDC. Consumers upgrade first.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FORWARD</td>
                        <td>Old schema can read new data</td>
                        <td>Add fields, delete optional fields</td>
                        <td>When producers upgrade first (rare in CDC).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>FULL</td>
                        <td>Both directions compatible</td>
                        <td>Add/delete optional fields only</td>
                        <td>Strictest. Prevents all breaking changes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>NONE</td>
                        <td>No compatibility checks</td>
                        <td>Anything</td>
                        <td>Development only. Never use in production.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Schema Change Gotcha: ALTER TABLE in Production</strong>{' '}
                    When a DBA runs ALTER TABLE orders ADD COLUMN discount DECIMAL(10,2), the CDC connector
                    detects the schema change and registers a new schema version with the registry. If the
                    compatibility mode is BACKWARD (the default), this succeeds because adding an optional field
                    is backward-compatible. But if the DBA runs ALTER TABLE orders DROP COLUMN legacy_field and
                    a downstream consumer still references that field, the consumer will fail. This is why
                    FULL compatibility mode is recommended for critical pipelines — it catches both directions
                    of breakage before the event is ever produced.
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight</strong>{' '}
                    If asked about schema evolution, do not just name the compatibility modes. Explain the
                    operational workflow: (1) DBA proposes a schema change, (2) CI/CD pipeline tests the new
                    schema against the registry compatibility rules, (3) if compatible, the DDL is applied to the
                    database, (4) the connector automatically picks up the new schema and registers it, (5)
                    consumers deserialize using schema evolution rules (missing fields get defaults, unknown
                    fields are ignored). This end-to-end view shows production-level thinking.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DELIVERY & ORDERING GUARANTEES ============ */}
          <section id="delivery-guarantees">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Exactly-Once Delivery and Ordering Guarantees
                </h2>
                <p>
                  The most technically challenging aspect of CDC is ensuring that every change is delivered{' '}
                  <strong>exactly once</strong> and <strong>in the correct order</strong>. This is harder than it
                  sounds because the pipeline spans multiple distributed systems, any of which can fail at any time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Offset Management
                </h3>
                <p>
                  The connector must track its position in the database transaction log so it can resume after
                  a restart without missing or duplicating events. This position is called the <strong>offset</strong>.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">JSON - Offset Storage Examples</span>
                  </div>
                  <pre className="code-block__body">
{`// PostgreSQL offset (stored in Kafka's connect-offsets topic)
{
  "connector": "pg-orders",
  "offset": {
    "lsn": 234881024,              // Log Sequence Number
    "txId": 98765,                 // Transaction ID
    "ts_usec": 1739692500000000,   // Timestamp in microseconds
    "snapshot": false               // Not in snapshot mode
  }
}

// MySQL offset
{
  "connector": "mysql-users",
  "offset": {
    "gtid_set": "3E11FA47-71CA-11E1-9E33-C80AA9429562:1-498",
    "binlog_file": "mysql-bin.000042",
    "binlog_pos": 1582740,
    "server_id": 1
  }
}

// MongoDB offset
{
  "connector": "mongo-products",
  "offset": {
    "resume_token": "826F2D37AF...",
    "collection": "products",
    "database": "catalog"
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Exactly-Once Semantics: End-to-End
                </h3>
                <p>
                  True exactly-once delivery requires coordination at three levels:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Source to Kafka: Kafka Transactions',
                      desc: 'The connector uses Kafka transactions to atomically write events and commit offsets. If the connector crashes mid-batch, the uncommitted transaction is rolled back, and the connector restarts from the last committed offset. No events are lost or duplicated.',
                    },
                    {
                      title: 'Within Kafka: Idempotent Producers',
                      desc: 'Kafka idempotent producers use sequence numbers to detect and deduplicate retried writes. Even if a network timeout causes a retry, Kafka recognizes the duplicate and returns success without writing it twice. Enable with enable.idempotence=true.',
                    },
                    {
                      title: 'Kafka to Sinks: Idempotent Consumers',
                      desc: 'Sink connectors must be idempotent — writing the same event twice produces the same result. For Elasticsearch, this means using the primary key as the document ID (upsert). For Redis, SET is naturally idempotent. For S3, use deterministic file names based on offset ranges.',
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
                  Ordering Guarantees
                </h3>
                <p>
                  <TechTooltip techId="kafka">Kafka</TechTooltip> guarantees ordering only within a single partition.
                  For CDC, we need changes to the same row to arrive in order, but changes to different rows can
                  be processed in parallel. The solution is to partition by primary key.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Partitioning Strategy</th>
                        <th>Ordering</th>
                        <th>Parallelism</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>By Primary Key (default)</td>
                        <td>Per-row ordering guaranteed</td>
                        <td>High (N partitions)</td>
                        <td>Best for most use cases. Hot keys can cause partition skew.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>By Transaction ID</td>
                        <td>Transaction-level ordering</td>
                        <td>Low (all in one partition)</td>
                        <td>Required when consumers need to see complete transactions. Sacrifices parallelism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Round-Robin</td>
                        <td>No ordering</td>
                        <td>Maximum</td>
                        <td>Only for analytics/logging where order does not matter.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>By Composite Key</td>
                        <td>Per-entity ordering</td>
                        <td>High</td>
                        <td>Use when related tables should be co-partitioned (e.g., order + order_items by order_id).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Pseudocode - Partition Assignment</span>
                  </div>
                  <pre className="code-block__body">
{`// Partition by primary key ensures per-row ordering
function assignPartition(event, numPartitions):
    // Extract primary key from the change event
    key = event.key   // e.g., {"id": 1001}

    // Murmur2 hash (same as Kafka default partitioner)
    hash = murmur2(serialize(key))

    // Assign to partition
    partition = abs(hash) % numPartitions

    // Result: all changes to order #1001 go to the same partition
    // Changes are consumed in the order they were committed to the DB
    return partition

// For transaction-aware ordering:
function assignPartitionTransactional(event, numPartitions):
    if event.transaction is not null:
        // Group all events in the same transaction
        key = event.transaction.id
    else:
        key = event.key
    return abs(murmur2(serialize(key))) % numPartitions`}
                  </pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Hot Key Problem</strong>{' '}
                    If a single primary key receives a disproportionate number of updates (e.g., a viral product
                    with constant inventory updates), all those events go to one partition. That partition becomes
                    a bottleneck. Solutions: (1) increase partition count to reduce the impact of any single hot
                    key, (2) use sub-partitioning within the consumer, or (3) accept that hot keys will have
                    slightly higher latency and size the partition consumer accordingly.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ USE CASES ============ */}
          <section id="use-cases">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎨</span>
                  Use Cases
                </h2>
                <p>
                  CDC is not a solution in search of a problem. It is a foundational infrastructure pattern that
                  enables a wide range of use cases. Understanding these use cases helps you design a CDC system
                  that is flexible enough to serve diverse consumers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  1. Cache Invalidation
                </h3>
                <p>
                  Instead of setting arbitrary TTLs on <TechTooltip techId="redis">Redis</TechTooltip> cache entries
                  (leading to stale data) or implementing complex application-level cache invalidation (fragile
                  and error-prone), CDC provides <strong>event-driven cache invalidation</strong>. When a row
                  changes in the database, the CDC event triggers immediate cache invalidation or update.
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Python - CDC-Driven Cache Invalidation Consumer</span>
                  </div>
                  <pre className="code-block__body">
{`class CacheInvalidationConsumer:
    def __init__(self, redis_client, kafka_consumer):
        self.redis = redis_client
        self.consumer = kafka_consumer

    def process_event(self, event):
        table = event['source']['table']
        op = event['op']      # 'c'=create, 'u'=update, 'd'=delete
        key = event['key']    # primary key

        cache_key = f"{table}:{key['id']}"

        if op == 'd':
            # Delete: remove from cache
            self.redis.delete(cache_key)
        elif op in ('c', 'u'):
            # Create/Update: write-through to cache
            self.redis.set(
                cache_key,
                json.dumps(event['after']),
                ex=86400  # 24h TTL as safety net
            )

        # Invalidate any composite cache entries
        if table == 'products':
            # Invalidate category listing caches
            category_id = event['after'].get('category_id')
            self.redis.delete(f"category_products:{category_id}")

    # Result: cache is always within ~200ms of the database
    # No stale reads, no complex invalidation logic in app code`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  2. Search Index Synchronization
                </h3>
                <p>
                  Keeping <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> indexes synchronized with
                  the source database is one of the most common CDC use cases. CDC replaces fragile cron-based
                  re-indexing jobs with real-time, incremental index updates.
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">Python - Search Index Sync Consumer</span>
                  </div>
                  <pre className="code-block__body">
{`class SearchIndexConsumer:
    def process_batch(self, events):
        bulk_actions = []
        for event in events:
            doc_id = str(event['key']['id'])
            index = f"idx_{event['source']['table']}"

            if event['op'] == 'd':
                bulk_actions.append(
                    {"delete": {"_index": index, "_id": doc_id}}
                )
            else:
                # Transform DB row to search document
                doc = self.transform_for_search(event['after'])
                bulk_actions.append(
                    {"index": {"_index": index, "_id": doc_id}}
                )
                bulk_actions.append(doc)

        # Bulk index for efficiency (500 docs per batch)
        response = self.es.bulk(body=bulk_actions, refresh=False)

        # Check for failures and route to DLQ
        if response['errors']:
            self.handle_bulk_errors(response, events)

    def transform_for_search(self, row):
        # Flatten, denormalize, compute search-specific fields
        return {
            'title': row['name'],
            'description': row['description'],
            'price': float(row['price']),
            'search_text': f"{row['name']} {row['description']}",
            'updated_at': row['updated_at']
        }`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  3. Event Sourcing and Audit Logs
                </h3>
                <p>
                  CDC naturally produces an immutable log of every data change — which is exactly what event sourcing
                  and audit trails require. Every change event includes the before state, after state, timestamp,
                  transaction ID, and the originating source. For regulated industries (finance, healthcare), this
                  provides a complete, tamper-evident audit trail without any application code changes.
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">SQL - Audit Table Populated by CDC</span>
                  </div>
                  <pre className="code-block__body">
{`-- Sink connector writes CDC events to an immutable audit table
CREATE TABLE audit_log (
    id              BIGSERIAL PRIMARY KEY,
    source_table    VARCHAR(255) NOT NULL,
    source_key      JSONB NOT NULL,
    operation       CHAR(1) NOT NULL,        -- c/u/d
    before_state    JSONB,
    after_state     JSONB,
    transaction_id  BIGINT,
    committed_at    TIMESTAMPTZ NOT NULL,
    captured_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- Latency = captured_at - committed_at (target: <1s)
    connector_name  VARCHAR(255)
) PARTITION BY RANGE (committed_at);

-- Partition by month for efficient archival
CREATE TABLE audit_log_2026_02
    PARTITION OF audit_log
    FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  4. Real-Time Analytics and Data Lake Ingestion
                </h3>
                <p>
                  CDC replaces batch ETL for populating data lakes and warehouses. Instead of nightly full-table
                  dumps, CDC streams incremental changes to <TechTooltip techId="s3">S3</TechTooltip> in near
                  real-time, reducing data freshness from hours to seconds.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  5. Microservice Data Synchronization
                </h3>
                <p>
                  In a microservices architecture, each service owns its database. But services often need data
                  from other services. Instead of synchronous API calls (tight coupling) or shared databases
                  (architectural anti-pattern), CDC enables <strong>asynchronous data replication</strong> between
                  service boundaries. The Order Service captures changes from its orders table, and the Shipping
                  Service consumes those events to maintain its own denormalized view of orders.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Use Case</th>
                        <th>Latency Requirement</th>
                        <th>Ordering Requirement</th>
                        <th>Key Consumer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Invalidation</td>
                        <td>p99 &lt; 500ms</td>
                        <td>Per-key ordering</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Indexing</td>
                        <td>p99 &lt; 2s</td>
                        <td>Per-key ordering</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit / Compliance</td>
                        <td>p99 &lt; 5s</td>
                        <td>Transaction ordering</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> (audit DB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics / Data Lake</td>
                        <td>p99 &lt; 60s</td>
                        <td>Eventual ordering OK</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> + <TechTooltip techId="spark">Spark</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Service Sync</td>
                        <td>p99 &lt; 1s</td>
                        <td>Per-key ordering</td>
                        <td>Downstream microservices</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Power of a Single Pipeline</strong>{' '}
                    Notice that all five use cases consume from the same <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                    topics. The CDC pipeline is built once, and each use case is just another consumer group.
                    Adding a new use case (e.g., fraud detection) requires zero changes to the CDC infrastructure —
                    just deploy a new consumer. This is the leverage of event-driven architecture.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & OPERATIONS ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring and Operational Concerns
                </h2>
                <p>
                  A CDC pipeline that works perfectly in a test environment will encounter every possible failure
                  mode in production. Monitoring is not optional — it is the difference between a system that
                  teams trust and one they avoid. Use <TechTooltip techId="prometheus">Prometheus</TechTooltip> for
                  metrics collection and <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Critical Metrics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Alert Threshold</th>
                        <th>What It Means</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication Lag (seconds)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>{'>'} 30s</td>
                        <td>Connector is falling behind the source database</td>
                        <td>Check connector task count, increase parallelism, investigate slow sinks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL Disk Usage (GB)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>{'>'} 50 GB</td>
                        <td>Replication slot preventing WAL cleanup</td>
                        <td>Restart stalled connector or drop stale replication slot</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connector Status</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>FAILED</td>
                        <td>Connector task has crashed and cannot auto-recover</td>
                        <td>Check error logs, fix root cause, restart connector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consumer Lag (messages)</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>{'>'} 100K</td>
                        <td>Downstream consumer is not keeping up with event production rate</td>
                        <td>Scale consumer instances, optimize processing logic, check sink throughput</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Registry Errors</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Any</td>
                        <td>Schema compatibility violation detected</td>
                        <td>Review the DDL change, update compatibility mode, or evolve consumer code</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DLQ Message Count</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>{'>'} 0</td>
                        <td>Events that could not be processed by a sink connector</td>
                        <td>Investigate DLQ messages, fix deserialization or sink errors, replay</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Events/sec Throughput</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Baseline deviation</td>
                        <td>Sudden drops indicate connector issues; spikes indicate bulk operations</td>
                        <td>Investigate root cause of anomaly</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DDL Handling
                </h3>
                <p>
                  Schema changes (DDL) are the most common source of CDC pipeline failures. When someone runs
                  ALTER TABLE, the connector must handle it gracefully.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>DDL Operation</th>
                        <th>CDC Impact</th>
                        <th>Handling Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ADD COLUMN (nullable)</td>
                        <td style={{ color: '#10b981' }}>Safe</td>
                        <td>Connector registers new schema version. Old consumers see null for new field. Backward compatible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ADD COLUMN (NOT NULL, default)</td>
                        <td style={{ color: '#10b981' }}>Safe</td>
                        <td>Connector registers new schema with default value. Backward compatible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DROP COLUMN</td>
                        <td style={{ color: '#ef4444' }}>Breaking</td>
                        <td>Consumers referencing dropped column will fail. Must update consumers first, then drop column. Use FULL compatibility to catch this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RENAME COLUMN</td>
                        <td style={{ color: '#ef4444' }}>Breaking</td>
                        <td>Treated as DROP + ADD by CDC. Old field disappears, new field appears. Consumers must be updated simultaneously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ALTER TYPE</td>
                        <td style={{ color: '#f59e0b' }}>Risky</td>
                        <td>Widening (INT to BIGINT) is usually safe. Narrowing (VARCHAR(255) to VARCHAR(100)) can cause data truncation. Avro handles some type promotions automatically.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DROP TABLE</td>
                        <td style={{ color: '#ef4444' }}>Breaking</td>
                        <td>Connector stops capturing for that table. Kafka topic remains with historical data. Consumers must handle the end of the stream.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TRUNCATE TABLE</td>
                        <td style={{ color: '#f59e0b' }}>Varies</td>
                        <td>Some connectors emit truncate events; others silently skip. Downstream systems may need a full re-sync after truncation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Operational Runbook Patterns
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">YAML - Prometheus Alerting Rules for CDC</span>
                  </div>
                  <pre className="code-block__body">
{`groups:
  - name: cdc_alerts
    rules:
      - alert: CDCReplicationLagHigh
        expr: |
          debezium_metrics_MilliSecondsBehindSource > 30000
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "CDC connector {{ $labels.connector }} is {{ $value }}ms behind source"
          runbook: "1. Check connector status via REST API
                    2. Look for FAILED tasks
                    3. Check source DB WAL/binlog retention
                    4. Restart connector if stuck"

      - alert: WALDiskUsageHigh
        expr: |
          pg_replication_slot_wal_bytes > 50e9
        for: 10m
        labels:
          severity: critical
        annotations:
          summary: "Replication slot {{ $labels.slot_name }} holding {{ $value | humanize1024 }} of WAL"
          runbook: "1. Check if connector is running
                    2. If connector is dead, restart it
                    3. If slot is orphaned, drop it: SELECT pg_drop_replication_slot('slot_name')
                    4. DANGER: Dropping a slot means data loss. Must re-snapshot."

      - alert: KafkaConsumerLagHigh
        expr: |
          kafka_consumer_group_lag > 100000
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "Consumer group {{ $labels.group }} has {{ $value }} messages of lag"
          runbook: "1. Check consumer health and error logs
                    2. Scale consumer instances if healthy but slow
                    3. Check if sink target (ES, Redis) is degraded
                    4. Consider temporarily increasing batch size"

      - alert: CDCDLQNotEmpty
        expr: |
          kafka_topic_partition_current_offset{topic=~"dlq.*"} > 0
        for: 1m
        labels:
          severity: warning
        annotations:
          summary: "Dead letter queue {{ $labels.topic }} has messages"
          runbook: "1. Inspect DLQ messages for error context
                    2. Fix root cause (schema mismatch, sink error)
                    3. Replay DLQ messages to original topic"`}
                  </pre>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>The Heartbeat Table Pattern</strong>{' '}
                    A common operational challenge is detecting whether CDC lag is real (events are pending) or
                    phantom (no writes are happening so there is nothing to capture). The heartbeat table pattern
                    solves this: the connector periodically writes to a dedicated heartbeat table in the source
                    database. If the heartbeat events stop arriving in Kafka, the connector is definitely stalled.
                    Without this, a quiet database with zero writes can make a stalled connector appear healthy.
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
                  Every distributed system has bottlenecks. Identifying them proactively and designing mitigations
                  is what separates a production-grade CDC system from a prototype.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Symptom</th>
                        <th>Root Cause</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Threaded Log Parsing</td>
                        <td>Connector lag increases linearly</td>
                        <td>WAL/binlog is sequential; connector reads it single-threaded</td>
                        <td>Shard large databases. Use multiple connectors for independent schemas. Debezium parallel snapshotting for initial load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Partition Hot Spot</td>
                        <td>One partition has 10x more data than others</td>
                        <td>Skewed primary key distribution (e.g., one customer generates most traffic)</td>
                        <td>Increase partition count. Use composite key with salt. Route hot keys to dedicated consumers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Registry Overload</td>
                        <td>Serialization latency spikes</td>
                        <td>Every event does a schema lookup. Under high throughput, registry becomes a bottleneck.</td>
                        <td>Enable client-side schema caching (default in most clients). Deploy registry replicas behind a load balancer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Slow Sink Connector</td>
                        <td>Consumer lag grows on specific topics</td>
                        <td>Elasticsearch bulk indexing is slow. Redis network round-trips add up.</td>
                        <td>Increase batch size. Use async writes. Add more sink connector tasks. Implement back-pressure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large Transaction Handling</td>
                        <td>Memory spikes, OOM kills on connector</td>
                        <td>A single transaction modifies millions of rows (bulk update). Connector buffers entire transaction.</td>
                        <td>Increase connector heap. Use incremental snapshotting. Break large transactions into batches at the application level.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Partition</td>
                        <td>Connector disconnects from source or Kafka</td>
                        <td>Network issues between data centers</td>
                        <td>Automatic reconnection with exponential backoff. Offset-based resume. Deploy connectors close to source databases.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling Strategies by Component
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Scale Source Connectors Horizontally',
                      desc: 'Each connector handles one database instance. For a sharded database with 10 shards, deploy 10 connectors (one per shard). Each connector runs independently with its own offset tracking. Total throughput scales linearly.',
                    },
                    {
                      title: 'Scale Kafka with More Partitions',
                      desc: 'Increase partition count for high-throughput topics. A topic with 12 partitions can support 12 parallel consumers. Rebalancing partitions requires no downtime. Target: 10-15 MB/sec per partition.',
                    },
                    {
                      title: 'Scale Stream Processors with Flink',
                      desc: 'Flink auto-scales based on backlog. Add more task managers to increase parallelism. Each task manager processes a subset of Kafka partitions. Flink checkpoints provide exactly-once guarantees.',
                    },
                    {
                      title: 'Scale Sinks with More Consumer Instances',
                      desc: 'Add more sink connector tasks (up to the number of partitions). Each task processes a subset of partitions. Use batching to amortize per-write overhead. Target: 5K-10K writes/sec per Elasticsearch sink task.',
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
                    <strong>Scaling Anti-Pattern: Single Connector for Everything</strong>{' '}
                    A common mistake is deploying one CDC connector per database cluster, tracking all tables. When one
                    table has a schema change or error, the entire connector pauses, blocking CDC for all tables.
                    Instead, deploy one connector per logical domain (e.g., orders connector, users connector,
                    products connector). This provides failure isolation — a problem with the orders connector
                    does not affect user data CDC.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every architecture embodies a set of trade-offs. Understanding and articulating these trade-offs
                  is what differentiates a senior engineer from someone who just follows a tutorial.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Choice Made</th>
                        <th>What We Gain</th>
                        <th>What We Sacrifice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDC Approach</td>
                        <td>Log-based over trigger-based</td>
                        <td>Zero source DB impact, captures deletes, preserves transaction order</td>
                        <td>Tightly coupled to DB engine internals. Each new DB version may require connector updates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Backbone</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> over RabbitMQ</td>
                        <td>Durable retention, replay capability, partition-level ordering, high throughput</td>
                        <td>Higher operational complexity. Kafka clusters require careful tuning. Zookeeper (pre-KRaft) dependency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serialization</td>
                        <td>Avro over JSON</td>
                        <td>5x smaller event size, schema evolution support, type safety</td>
                        <td>Not human-readable. Requires Schema Registry infrastructure. Debugging requires Avro tools.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Compatibility</td>
                        <td>FULL over BACKWARD</td>
                        <td>Catches all breaking changes before events are produced</td>
                        <td>More restrictive. Some schema changes require a multi-step migration process instead of a single ALTER TABLE.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery Semantics</td>
                        <td>Exactly-once over at-least-once</td>
                        <td>No duplicate processing in sinks. Correct counts, no phantom records.</td>
                        <td>Higher latency (transactions add overhead). More complex offset management. Not all sinks support idempotent writes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Topic Strategy</td>
                        <td>One topic per table over one topic per database</td>
                        <td>Independent consumer scaling per table. Consumers subscribe only to what they need.</td>
                        <td>Many more Kafka topics to manage. Topic proliferation can hit Kafka metadata limits (thousands of topics).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partitioning</td>
                        <td>By primary key over round-robin</td>
                        <td>Per-row ordering guaranteed. Consumers can make assumptions about event sequence.</td>
                        <td>Hot keys cause partition skew. Cannot reorder events for better batching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream Processing</td>
                        <td><TechTooltip techId="flink">Flink</TechTooltip> over in-consumer transforms</td>
                        <td>Complex transformations, joins across topics, windowed aggregations, exactly-once</td>
                        <td>Another system to operate. Flink clusters need monitoring, checkpointing, and capacity planning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>When to Use Simpler Alternatives</strong>{' '}
                    Not every CDC use case needs this full architecture. If you have a single{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> database, one downstream{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> index, and can tolerate
                    at-least-once delivery, a simple pg_logical + direct Elasticsearch writer might be sufficient.
                    The architecture described here is for organizations running dozens of databases with multiple
                    consumers per data source. Always match complexity to actual requirements.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  When NOT to Use CDC
                </h3>
                <ul className="inline-list">
                  <li><strong>Computed aggregations:</strong> If you need SUM or COUNT, CDC gives you individual row changes. You still need a stream processor or materialized view to compute aggregates. CDC alone is not enough.</li>
                  <li><strong>Cross-database joins:</strong> CDC delivers events per table. Joining across tables from different databases requires a stream processor like <TechTooltip techId="flink">Flink</TechTooltip> with state management, which adds significant complexity.</li>
                  <li><strong>Low-volume, non-critical data:</strong> If you have 100 rows that change once a day, a simple REST API poll every 5 minutes is far simpler and perfectly adequate. Do not over-engineer.</li>
                  <li><strong>Data transformations requiring business logic:</strong> CDC captures raw database changes. If downstream systems need heavily transformed data (e.g., combining 10 tables into one denormalized view), the transformation logic lives in the stream processor, not CDC itself.</li>
                </ul>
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

                <ul className="inline-list">
                  <li>
                    <strong>Designing Data-Intensive Applications</strong> by Martin Kleppmann — Chapter 11 covers
                    stream processing and CDC in depth. The foundational text for understanding log-based architectures.
                  </li>
                  <li>
                    <strong>Debezium Documentation</strong> — The reference implementation for log-based CDC. Covers
                    connector configuration, offset management, and operational best practices for all major databases.
                  </li>
                  <li>
                    <strong>Confluent Schema Registry Documentation</strong> — Detailed explanation of schema
                    compatibility modes, Avro serialization, and schema evolution strategies.
                  </li>
                  <li>
                    <strong>{"\"Turning the Database Inside-Out\""}</strong> by Martin Kleppmann — A talk that explains
                    the philosophy behind CDC: treating the database transaction log as the source of truth and
                    deriving all other representations (caches, search indexes, views) from it.
                  </li>
                  <li>
                    <strong>LinkedIn Databus Paper</strong> — The original paper describing LinkedIn{"'"}s CDC system
                    that inspired much of the modern CDC ecosystem, including Debezium.
                  </li>
                  <li>
                    <strong>Kafka: The Definitive Guide</strong> by Neha Narkhede et al. — Covers Kafka internals,
                    partitioning, exactly-once semantics, and Kafka Connect architecture.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Related Technologies
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginTop: 12 }}>
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 's3', name: 'Amazon S3', icon: '🪣' },
                    { id: 'mongodb', name: 'MongoDB', icon: '🍃' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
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

export default ChangeDataCapture;
