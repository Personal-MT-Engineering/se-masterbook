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
  { id: 'compute-storage', label: 'Compute-Storage Separation' },
  { id: 'columnar-storage', label: 'Columnar Storage & Compression' },
  { id: 'query-engine', label: 'Query Processing Engine' },
  { id: 'concurrency', label: 'Concurrency & Virtual Warehouses' },
  { id: 'ingestion', label: 'Data Ingestion & ELT' },
  { id: 'time-travel', label: 'Time Travel & Zero-Copy Cloning' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DataWarehouse() {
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
            <h1 className="problem-detail__title">Design a Data Warehouse (like Snowflake)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #34</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Snowflake, Databricks, Google, Amazon, Microsoft</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--cloud">Data Engineering</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">Cloud</span>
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
                    <span className="summary-box__item-value">Design a cloud-native data warehouse with elastic compute, PB-scale storage, and multi-tenant concurrency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Petabytes of data, thousands of concurrent queries, sub-second metadata lookups</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Compute-storage separation, columnar compression, virtual warehouses, time travel</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">S3/GCS, MPP engine, Parquet micro-partitions, metadata store, result cache</span>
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
                  A cloud data warehouse is a managed analytics platform that stores structured and semi-structured
                  data at petabyte scale and executes SQL queries across massive datasets using elastic compute
                  resources. Unlike traditional on-premise data warehouses (Teradata, Oracle Exadata), a modern
                  cloud data warehouse separates storage from compute, allowing each to scale independently.
                </p>
                <p>
                  <TechTooltip techId="snowflake">Snowflake</TechTooltip>, launched in 2014, pioneered the
                  compute-storage separation architecture and introduced concepts like virtual warehouses,
                  zero-copy cloning, and time travel that have become industry standards.{' '}
                  <TechTooltip techId="databricks">Databricks</TechTooltip> later introduced the lakehouse
                  paradigm, merging data lake flexibility with warehouse performance. Today, these platforms
                  handle exabytes of data across thousands of enterprise customers, processing millions of
                  queries daily.
                </p>
                <p>
                  Designing a data warehouse tests your ability to reason about storage formats, query optimization,
                  resource isolation, multi-tenancy, and the economics of cloud computing. This is one of the most
                  technically deep system design problems because it spans database internals, distributed systems,
                  and cloud infrastructure.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Data warehouse design questions are common at Snowflake, Databricks, Google (BigQuery),
                    Amazon (Redshift), and Microsoft (Synapse). The interviewer wants to see that you understand
                    WHY compute-storage separation matters, not just that it exists. Start by contrasting it
                    with traditional shared-nothing architectures.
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
                  data warehouse actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations. A data warehouse, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Data arrives from operational databases, streaming sources, and external files. The warehouse must absorb terabytes per hour without blocking queries.</li>
                  <li><strong>Storage path:</strong> Data is organized into a format optimized for analytical reads — columnar, compressed, and partitioned by time or key ranges.</li>
                  <li><strong>Query path:</strong> Users and BI tools submit SQL queries that scan billions of rows, aggregate, join, and return results in seconds. This is the hot path.</li>
                  <li><strong>Management path:</strong> Metadata operations — schema changes, access control, query history, and resource governance — must be instantaneous and strongly consistent.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>read-write asymmetry unique to analytics</strong>.
                  Unlike OLTP systems where reads and writes are balanced, a data warehouse ingests data in bulk
                  batches but serves read-heavy analytical queries continuously. A typical ratio is 100 reads
                  for every write operation. This single observation drives the entire architecture toward
                  read-optimized columnar storage and pre-computed metadata.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "Let me first contrast OLTP vs OLAP access patterns,
                    because the storage format and query engine design follow directly from this distinction,"
                    they know you are thinking like a systems engineer, not reciting a solution.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute-Storage Separation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must decouple elastic compute from durable storage while maintaining query performance. Requires a sophisticated caching layer to avoid excessive network I/O to cloud object storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Processing Engine (MPP)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must distribute query execution across hundreds of nodes, handle skewed data, spill to disk on memory pressure, and return results in seconds for PB-scale scans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrency & Resource Isolation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Multiple tenants running queries simultaneously must not interfere with each other. A heavy ETL job must not slow down a dashboard query. Virtual warehouses solve this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Columnar Storage & Compression</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must achieve 5-10x compression ratios while enabling predicate pushdown and min/max pruning. Format design directly impacts query speed and storage cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time Travel & Cloning</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must provide point-in-time queries and instant table clones without duplicating data. Requires immutable storage and metadata versioning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Ingestion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Lower</td>
                        <td>Bulk loading and streaming ingestion are well-understood. The challenge is doing it without blocking concurrent queries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Compute-storage separation and the MPP query engine are the hardest
                  problems. This is where 60% of our design effort should go. An interviewer will probe deeply into
                  how your query engine handles data locality when storage is remote.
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
                    <strong>Petabytes of stored data</strong> — No single-node database can store this. Local disk on
                    compute nodes would require thousands of always-on servers. Cloud object storage{' '}
                    (<TechTooltip techId="s3">S3</TechTooltip>) stores unlimited data at $0.023/GB/month with 11
                    nines durability. This forces the compute-storage separation decision.
                  </li>
                  <li>
                    <strong>Thousands of concurrent queries</strong> — A single compute cluster cannot serve an ETL
                    pipeline, a BI dashboard, and ad-hoc analyst queries simultaneously without contention. This
                    forces the virtual warehouse (isolated compute cluster) model.
                  </li>
                  <li>
                    <strong>Sub-second metadata lookups</strong> — Schema information, partition statistics, and query
                    history must be served instantly. Cloud object storage has 50-100ms latency per GET request.
                    This forces a dedicated metadata service with in-memory or SSD-backed storage.
                  </li>
                  <li>
                    <strong>10-100TB ingested daily</strong> — Bulk loads must not block analytical queries. This forces
                    MVCC (multi-version concurrency control) with immutable micro-partitions. New data creates new
                    files; old files remain readable until garbage collected.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use cloud
                    object storage instead of HDFS not because S3 is "newer," but because HDFS requires dedicated
                    always-on storage nodes that cost money even when no queries run. S3 charges only for stored
                    data. When your data is cold 90% of the time, the economics of always-on storage are untenable.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We have three historical approaches to data warehouse design:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared-Nothing (Teradata, Redshift v1)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Each node stores and computes its own data partition. Scaling requires data redistribution. Adding a node means shuffling terabytes of data across the network. Compute and storage are coupled — you pay for idle compute to keep data online.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared-Disk (Oracle RAC)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>All nodes share a SAN/NAS. Storage scales independently, but the shared disk becomes a bottleneck. SAN hardware is expensive and has fixed bandwidth. Does not elastically scale compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Cluster Shared Data (Snowflake)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Storage on cloud object store (infinite, cheap, durable). Compute in ephemeral clusters (virtual warehouses) that spin up in seconds and shut down when idle. Multiple clusters read the same data independently. Zero contention between workloads.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The multi-cluster shared data architecture is not chosen because it is
                  trendy. It is chosen because the economics of cloud computing changed the fundamental trade-offs.
                  When storage is $0.023/GB/month and compute is $0.50/hour per node, coupling them wastes money.
                  A company that runs queries 8 hours per day pays for 24 hours of compute in a shared-nothing
                  architecture. With compute-storage separation, they pay for 8 hours — a 3x cost reduction.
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
                      desc: 'Draw the three-layer architecture: Cloud Services (brain), Compute (muscle), Storage (memory). Identify the data flow between layers. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Query Engine',
                      desc: 'Zoom into MPP execution: query parsing, optimization, plan distribution, vectorized execution, and result aggregation. This is where you prove depth in database internals.',
                    },
                    {
                      title: 'Storage Format & Metadata',
                      desc: 'Define the columnar micro-partition format, compression schemes, and the metadata catalog that enables partition pruning. The format design directly impacts every query.',
                    },
                    {
                      title: 'Concurrency & Isolation Model',
                      desc: 'Design virtual warehouses with independent compute clusters. Explain how MVCC ensures readers never block writers and how resource governance prevents runaway queries.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your cache layer absorb enough I/O to make remote storage viable? Does your metadata store handle the partition lookup throughput? Numbers catch wishful thinking.',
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
                    Many candidates describe compute-storage separation without explaining the caching layer.
                    Without local SSD caches on compute nodes, every query would make thousands of GET requests
                    to S3 at 50-100ms each. The cache is what makes the architecture viable. Always address
                    this in your design.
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
                      <li>Users can create databases, schemas, and tables with SQL DDL</li>
                      <li>Users can load data from files (CSV, JSON, Parquet) and streaming sources</li>
                      <li>Users can execute SQL queries (SELECT, JOIN, GROUP BY, window functions) on PB-scale data</li>
                      <li>Users can create and resize virtual warehouses (compute clusters) independently</li>
                      <li>Users can query historical data at any point in time (time travel)</li>
                      <li>Users can clone databases and tables instantly without copying data</li>
                      <li>Users can share data across accounts without copying</li>
                      <li>Users can define role-based access control on all objects</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Elastic compute: scale from 0 to thousands of nodes in seconds</li>
                      <li>PB-scale storage with 11 nines durability</li>
                      <li>Query latency under 10 seconds for typical analytical queries</li>
                      <li>Complete workload isolation between virtual warehouses</li>
                      <li>High availability (99.95%+ uptime SLA)</li>
                      <li>Strong consistency for metadata operations</li>
                      <li>Compression ratios of 5-10x on columnar data</li>
                      <li>Support for thousands of concurrent users across multiple tenants</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Elastic compute: scale from 0 to thousands of nodes in seconds"</strong> — This single
                    requirement eliminates all shared-nothing architectures. In a shared-nothing system, scaling
                    requires redistributing data across nodes — a process that takes hours for petabytes. With
                    compute-storage separation, new nodes simply read from shared storage. No data movement required.
                    <br /><br />
                    <strong>"Complete workload isolation"</strong> — This means a data engineering team running a
                    massive ETL pipeline must not impact the CFO viewing a financial dashboard. Virtual warehouses
                    (independent compute clusters sharing the same storage) are the only way to achieve this
                    without duplicating petabytes of data.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the core data warehouse capabilities: storage format,
                    query engine, compute isolation, and time travel. We will not cover data sharing marketplace,
                    ML model training integration, or Iceberg/Delta Lake format compatibility in detail,
                    but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">5 PB</div>
                    <div className="estimation-card__label">Avg Customer Data</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50 TB/day</div>
                    <div className="estimation-card__label">Ingestion Rate</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Concurrent Queries</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5-10x</div>
                    <div className="estimation-card__label">Compression Ratio</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data per Customer</td>
                        <td>Large enterprise: event data, logs, transactions</td>
                        <td><code>5-50 PB</code></td>
                        <td>No local filesystem scales here. Cloud object storage is the only viable option.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Storage</td>
                        <td>5 PB / 7x compression ratio</td>
                        <td><code>~700 TB</code></td>
                        <td>Columnar compression is mandatory. Without it, storage cost alone would be prohibitive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Ingestion</td>
                        <td>50 TB raw / 86,400s</td>
                        <td><code>~580 MB/s sustained</code></td>
                        <td>Must handle spiky loads. Auto-scaling ingestion workers needed. Cannot block queries during loads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Micro-Partitions</td>
                        <td>700 TB / 16 MB per partition</td>
                        <td><code>~44 million files</code></td>
                        <td>Metadata catalog must handle 44M+ entries with sub-second lookup. Forces dedicated metadata service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Scan per Query</td>
                        <td>Typical query scans 1-5% of table after pruning</td>
                        <td><code>~7-35 TB per query</code></td>
                        <td>Even with pruning, queries scan terabytes. MPP parallelism across dozens of nodes is required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 GET Cost</td>
                        <td>44M partitions x $0.0004/1000 GETs x daily queries</td>
                        <td><code>$100K+/month</code></td>
                        <td>S3 API calls are expensive at scale. Local SSD caching on compute nodes is critical for cost control.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Cost (S3)</td>
                        <td>700 TB x $0.023/GB</td>
                        <td><code>~$16K/month</code></td>
                        <td>Storage is cheap. Compute is the dominant cost. This validates decoupling — shut down compute when idle.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Compute Dominates Cost</strong>
                    Storage at $16K/month vs. compute at $50-500K/month. This ratio is the fundamental economic
                    reason for compute-storage separation. If storage were expensive and compute were cheap,
                    we would design entirely differently — keeping data local on compute nodes (shared-nothing).
                    The cloud economics of cheap storage and pay-per-second compute forced the architectural shift.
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
                      title: 'Why Cloud Object Storage (S3/GCS)?',
                      desc: 'Constraint: PB-scale data, 11 nines durability, pay-only-for-what-you-store economics. Local disks on compute nodes would require thousands of always-on servers at $0.10/GB/month (EBS) vs $0.023/GB/month (S3). At 700TB compressed, that is $50K/month savings. S3 also provides unlimited capacity — no capacity planning needed. The trade-off is higher latency (50-100ms per GET vs <1ms for local SSD), which we mitigate with aggressive caching.',
                    },
                    {
                      title: 'Why a Dedicated Metadata Service?',
                      desc: 'Constraint: 44 million micro-partitions with min/max statistics, schema information, and transaction logs must be queryable in <10ms. S3 has no listing/filtering capability — listing 44M objects takes minutes. A dedicated metadata store (backed by a distributed KV store or relational database) indexes every partition with its column statistics, enabling the query optimizer to prune 95%+ of partitions before touching S3. This is the brain of the system.',
                    },
                    {
                      title: 'Why Virtual Warehouses (Isolated Compute)?',
                      desc: 'Constraint: A data engineering ETL job scanning 50TB must not slow down the CEO dashboard query scanning 50GB. In a shared compute pool, one heavy query consumes all CPU/memory and starves others. Virtual warehouses are independent compute clusters that share the same storage. Each has its own CPU, memory, and local SSD cache. They are completely isolated — one can be at 100% utilization while another is idle. This is the killer feature of modern data warehouses.',
                    },
                    {
                      title: 'Why Columnar Storage (Not Row-Based)?',
                      desc: 'Constraint: Analytical queries typically access 5-10 columns out of 200+ columns in a table. Row-based storage reads entire rows, wasting 95% of I/O bandwidth on unused columns. Columnar storage reads only the columns needed. For a 200-column table, a query touching 10 columns reads 20x less data. Additionally, columns of the same type compress 5-10x better than mixed-type rows because adjacent values are similar (e.g., all timestamps, all country codes).',
                    },
                    {
                      title: 'Why a Result Cache?',
                      desc: 'Constraint: Many BI dashboards execute the same query every time they refresh (e.g., "total revenue this quarter"). Re-executing a query that scans 10TB and costs $5 in compute every 5 minutes is wasteful. A result cache stores query results keyed by the query hash + table version. If the underlying data has not changed, the cached result is returned in <100ms at zero compute cost. Snowflake reports 25%+ of queries are served from result cache.',
                    },
                    {
                      title: 'Why a Query Optimizer with Statistics?',
                      desc: 'Constraint: A naive full-table scan of 700TB at S3 bandwidth (100 Gbps per node) would take hours. The optimizer uses column statistics (min, max, distinct count, null count) stored in metadata to prune partitions. For a query "WHERE date = \'2026-01-15\'", the optimizer checks each partition metadata and eliminates all partitions where the date column min/max range does not include that value. This typically reduces scan volume by 95-99%.',
                    },
                    {
                      title: 'Why Immutable Micro-Partitions (Not In-Place Updates)?',
                      desc: 'Constraint: Concurrent readers and writers must not block each other. In-place updates require locks, creating contention. Immutable micro-partitions use MVCC: writes create new partition files, reads use a consistent snapshot of partition pointers. An UPDATE logically deletes old partitions and creates new ones. This enables time travel (read any historical snapshot) and zero-copy cloning (share partition pointers without copying data).',
                    },
                    {
                      title: 'Why Local SSD Cache on Compute Nodes?',
                      desc: 'Constraint: S3 GET latency is 50-100ms. A query scanning 10,000 partitions would need 10,000 GETs = 500-1000 seconds if sequential. Even with parallelism, the latency adds up. Local NVMe SSDs on compute nodes cache recently-accessed partitions. Cache hit rates of 80-90% are typical for repeat workloads. This reduces effective storage latency from 50ms to <1ms for cached data, making remote storage viable for interactive query performance.',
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
                    Notice that we did not start with "let us use S3" or "let us use columnar storage." We started
                    with constraints (cost, latency, concurrency, durability) and derived the technology choices.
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
                  The system follows a <strong>three-layer architecture</strong> inspired by Snowflake's design.
                  Each layer has a distinct responsibility: Cloud Services (coordination), Compute (execution),
                  and Storage (persistence). Data flows top-to-bottom for writes and bottom-to-top for reads.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 720" style={{ width: '100%', maxWidth: 900, margin: '0 auto', display: 'block' }}>
                    {/* Background */}
                    <defs>
                      <linearGradient id="dwGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e293b" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                      <linearGradient id="dwGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                      <linearGradient id="dwGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="dwGrad4" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <linearGradient id="dwGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <filter id="dwShadow">
                        <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.3" />
                      </filter>
                    </defs>

                    {/* Data Sources Row */}
                    <text x="450" y="28" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="600">DATA SOURCES</text>
                    {[
                      { x: 80, label: 'OLTP DBs' },
                      { x: 260, label: 'Event Streams' },
                      { x: 440, label: 'Files (CSV/JSON)' },
                      { x: 620, label: 'APIs' },
                      { x: 780, label: 'IoT Devices' },
                    ].map((src, i) => (
                      <g key={i}>
                        <rect x={src.x - 60} y={38} width={120} height={36} rx={6} fill="#334155" stroke="#475569" strokeWidth={1} filter="url(#dwShadow)" />
                        <text x={src.x} y={60} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="500">{src.label}</text>
                      </g>
                    ))}

                    {/* Arrows from sources to ingestion */}
                    {[80, 260, 440, 620, 780].map((x, i) => (
                      <line key={i} x1={x} y1={74} x2={450} y2={108} stroke="#475569" strokeWidth={1.5} strokeDasharray="4,3" />
                    ))}

                    {/* Ingestion Layer */}
                    <rect x={180} y={108} width={540} height={44} rx={8} fill="url(#dwGrad5)" fillOpacity={0.15} stroke="#ef4444" strokeWidth={1.5} filter="url(#dwShadow)" />
                    <text x={450} y={135} textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">INGESTION LAYER (Bulk Load / Streaming / Snowpipe)</text>

                    {/* Arrow to Cloud Services */}
                    <line x1={450} y1={152} x2={450} y2={180} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />
                    <defs>
                      <marker id="dwArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1" />
                      </marker>
                    </defs>

                    {/* Cloud Services Layer */}
                    <rect x={100} y={180} width={700} height={120} rx={10} fill="url(#dwGrad2)" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={1.5} filter="url(#dwShadow)" />
                    <text x={450} y={200} textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">CLOUD SERVICES LAYER (Brain)</text>

                    {[
                      { x: 195, y: 220, w: 130, label: 'Query Optimizer' },
                      { x: 365, y: 220, w: 130, label: 'Metadata Store' },
                      { x: 535, y: 220, w: 130, label: 'Access Control' },
                      { x: 705, y: 220, w: 130, label: 'Result Cache' },
                    ].map((box, i) => (
                      <g key={i}>
                        <rect x={box.x - box.w / 2} y={box.y} width={box.w} height={36} rx={6} fill="#1e3a5f" stroke="#3b82f6" strokeWidth={1} />
                        <text x={box.x} y={box.y + 22} textAnchor="middle" fill="#bfdbfe" fontSize="11" fontWeight="600">{box.label}</text>
                      </g>
                    ))}

                    {/* Transaction Manager and Security */}
                    {[
                      { x: 280, y: 264, w: 130, label: 'Transaction Mgr' },
                      { x: 450, y: 264, w: 130, label: 'Query Scheduler' },
                      { x: 620, y: 264, w: 130, label: 'Infrastructure Mgr' },
                    ].map((box, i) => (
                      <g key={i}>
                        <rect x={box.x - box.w / 2} y={box.y} width={box.w} height={30} rx={6} fill="#1e3a5f" stroke="#3b82f6" strokeWidth={1} />
                        <text x={box.x} y={box.y + 19} textAnchor="middle" fill="#bfdbfe" fontSize="10" fontWeight="500">{box.label}</text>
                      </g>
                    ))}

                    {/* Arrows to Compute */}
                    <line x1={300} y1={300} x2={200} y2={340} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />
                    <line x1={450} y1={300} x2={450} y2={340} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />
                    <line x1={600} y1={300} x2={700} y2={340} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />

                    {/* Compute Layer - Virtual Warehouses */}
                    <rect x={60} y={340} width={780} height={150} rx={10} fill="url(#dwGrad3)" fillOpacity={0.08} stroke="#10b981" strokeWidth={1.5} filter="url(#dwShadow)" />
                    <text x={450} y={360} textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">COMPUTE LAYER (Virtual Warehouses - Muscle)</text>

                    {[
                      { x: 170, label: 'VW: ETL Pipeline', size: 'XL (16 nodes)', color: '#ef4444' },
                      { x: 450, label: 'VW: BI Dashboard', size: 'M (4 nodes)', color: '#f59e0b' },
                      { x: 730, label: 'VW: Ad-Hoc Queries', size: 'S (2 nodes)', color: '#10b981' },
                    ].map((vw, i) => (
                      <g key={i}>
                        <rect x={vw.x - 110} y={375} width={220} height={100} rx={8} fill="#0f2d1f" stroke="#10b981" strokeWidth={1} />
                        <text x={vw.x} y={395} textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">{vw.label}</text>
                        <text x={vw.x} y={412} textAnchor="middle" fill={vw.color} fontSize="10" fontWeight="600">{vw.size}</text>
                        {/* Compute nodes inside */}
                        {[0, 1, 2, 3].map((n) => (
                          <g key={n}>
                            <rect x={vw.x - 90 + n * 48} y={422} width={40} height={42} rx={4} fill="#1a3d2d" stroke="#34d399" strokeWidth={0.5} />
                            <text x={vw.x - 70 + n * 48} y={438} textAnchor="middle" fill="#6ee7b7" fontSize="8">CPU</text>
                            <text x={vw.x - 70 + n * 48} y={450} textAnchor="middle" fill="#6ee7b7" fontSize="7">SSD Cache</text>
                            <text x={vw.x - 70 + n * 48} y={460} textAnchor="middle" fill="#4ade80" fontSize="7">RAM</text>
                          </g>
                        ))}
                      </g>
                    ))}

                    {/* Arrows to Storage */}
                    <line x1={170} y1={490} x2={300} y2={530} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />
                    <line x1={450} y1={490} x2={450} y2={530} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />
                    <line x1={730} y1={490} x2={600} y2={530} stroke="#6366f1" strokeWidth={2} markerEnd="url(#dwArrow)" />

                    {/* Storage Layer */}
                    <rect x={140} y={530} width={620} height={110} rx={10} fill="url(#dwGrad4)" fillOpacity={0.1} stroke="#f59e0b" strokeWidth={1.5} filter="url(#dwShadow)" />
                    <text x={450} y={550} textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">STORAGE LAYER (Cloud Object Storage - Memory)</text>

                    {[
                      { x: 240, label: 'Micro-Partitions', sub: '(Columnar/Compressed)' },
                      { x: 450, label: 'Table Metadata', sub: '(Partition Maps)' },
                      { x: 660, label: 'Query History', sub: '(Audit Logs)' },
                    ].map((s, i) => (
                      <g key={i}>
                        <rect x={s.x - 85} y={562} width={170} height={48} rx={6} fill="#332b00" stroke="#f59e0b" strokeWidth={1} />
                        <text x={s.x} y={582} textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">{s.label}</text>
                        <text x={s.x} y={598} textAnchor="middle" fill="#fbbf24" fontSize="9">{s.sub}</text>
                      </g>
                    ))}

                    {/* Cloud Provider Label */}
                    <rect x={250} y={660} width={400} height={40} rx={8} fill="#1e293b" stroke="#475569" strokeWidth={1} />
                    <text x={450} y={685} textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Cloud Provider: AWS (S3) / GCP (GCS) / Azure (Blob Storage)</text>

                    {/* Arrow from storage to cloud */}
                    <line x1={450} y1={640} x2={450} y2={660} stroke="#475569" strokeWidth={1.5} strokeDasharray="4,3" />

                    {/* Client connections at top */}
                    <text x={450} y={710} textAnchor="middle" fill="#64748b" fontSize="10">All layers communicate via secure internal APIs. Storage is accessed via cloud-native SDKs.</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Cloud Services Layer (Brain)',
                      desc: 'The always-on coordination layer. Handles query parsing, optimization, metadata management, access control, transaction management, and infrastructure orchestration. This layer is shared across all virtual warehouses and all customers (in multi-tenant mode). It is stateless for compute but stateful for metadata. Why is it always-on? Because metadata queries (SHOW TABLES, DESC TABLE) must work even when no compute is running. It consumes minimal resources compared to compute.',
                    },
                    {
                      title: 'Compute Layer (Muscle)',
                      desc: 'Ephemeral compute clusters called virtual warehouses. Each warehouse is an independent set of EC2/GCE instances with local NVMe SSD caches. They spin up in seconds when a query arrives and can auto-suspend after a configurable idle period (e.g., 5 minutes). Multiple warehouses can read the same data simultaneously with zero contention. Why ephemeral? Because analytics workloads are bursty — peak during business hours, idle at night. Pay-per-second pricing means you only pay when queries run.',
                    },
                    {
                      title: 'Storage Layer (Memory)',
                      desc: 'Persistent data stored as immutable, compressed, columnar micro-partitions in cloud object storage (S3/GCS/Azure Blob). Each micro-partition is 16MB compressed (50-500MB uncompressed) and contains column statistics (min, max, count, distinct count). Why immutable? Because immutability enables MVCC — readers see a consistent snapshot without locks. It also enables time travel (read any historical version) and zero-copy cloning (share partition pointers without copying data).',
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

          {/* ============ COMPUTE-STORAGE SEPARATION ============ */}
          <section id="compute-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Compute-Storage Separation Architecture
                </h2>
                <p>
                  The single most important architectural decision in a modern data warehouse is decoupling
                  compute from storage. This section explains the mechanics, the caching strategy that makes
                  it viable, and the cost model that makes it compelling.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Traditional Problem
                </h3>
                <p>
                  In shared-nothing systems like traditional Redshift or Teradata, each node stores a partition
                  of the data on local disks. This creates three fundamental problems:
                </p>
                <ul className="inline-list">
                  <li><strong>Scaling requires data movement:</strong> Adding a node means redistributing terabytes across the cluster. This takes hours and degrades performance during rebalancing.</li>
                  <li><strong>Idle compute pays for storage:</strong> Even at 3 AM when no queries run, all nodes must stay powered on to keep data accessible. You pay 24/7 for 8 hours of use.</li>
                  <li><strong>Storage ceiling:</strong> Each node has fixed disk capacity (e.g., 2 TB NVMe). Scaling storage means adding more nodes — and more compute — even if you only need more disk space.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Solution: Three-Layer Decoupling
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Scales By</th>
                        <th>Lifecycle</th>
                        <th>Cost Model</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (<TechTooltip techId="s3">S3</TechTooltip>)</td>
                        <td>Adding more objects (unlimited)</td>
                        <td>Persistent — data lives until deleted</td>
                        <td>$0.023/GB/month — pay only for stored bytes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute (Virtual Warehouses)</td>
                        <td>Adding more nodes or larger nodes</td>
                        <td>Ephemeral — spin up in seconds, auto-suspend on idle</td>
                        <td>$2-128/hour per warehouse — pay only when running</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud Services (Metadata)</td>
                        <td>Managed by the platform</td>
                        <td>Always-on — must serve metadata even without compute</td>
                        <td>Included in platform fee (small fraction of total cost)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Caching Strategy That Makes It Work
                </h3>
                <p>
                  Decoupling compute from storage introduces a network hop between processing and data.
                  Without mitigation, this would make query performance unacceptable. The solution is a
                  <strong> multi-level caching hierarchy</strong>:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cache Level</th>
                        <th>Location</th>
                        <th>Capacity</th>
                        <th>Latency</th>
                        <th>Hit Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L1: Result Cache</td>
                        <td>Cloud Services layer</td>
                        <td>Unbounded (keyed by query hash)</td>
                        <td>&lt;100ms</td>
                        <td>25-40% of repeated queries</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2: Local SSD Cache</td>
                        <td>Compute node NVMe drives</td>
                        <td>1-4 TB per node</td>
                        <td>&lt;1ms</td>
                        <td>80-90% for warm workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L3: Memory Cache</td>
                        <td>Compute node RAM</td>
                        <td>32-256 GB per node</td>
                        <td>&lt;0.1ms</td>
                        <td>Hot columns and metadata</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L4: Remote Storage</td>
                        <td><TechTooltip techId="s3">S3/GCS</TechTooltip></td>
                        <td>Unlimited</td>
                        <td>50-100ms</td>
                        <td>Cold data only (10-20%)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cache Warming Strategy</strong>
                    <br />
                    When a virtual warehouse resumes from suspension, its local SSD cache is cold. The first few
                    queries will be slower due to S3 fetches. To mitigate this, the system uses <strong>predictive
                    cache warming</strong>: it analyzes the query history for that warehouse and pre-fetches the
                    most frequently accessed partitions during startup. For a BI dashboard warehouse that runs the
                    same 20 queries daily, the cache is 90% warm within 30 seconds of resumption.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cost Comparison: Shared-Nothing vs Compute-Storage Separation
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Shared-Nothing (Redshift v1)</th>
                        <th>Compute-Storage Sep (Snowflake)</th>
                        <th>Savings</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>100TB, queries 8hr/day</td>
                        <td>$45K/month (24/7 cluster)</td>
                        <td>$17K/month (8hr compute + storage)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>62% savings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1PB, 3 workloads</td>
                        <td>$180K/month (3 clusters, each with full data copy)</td>
                        <td>$65K/month (shared storage + 3 warehouses)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>64% savings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scale from 10 to 100 nodes</td>
                        <td>Hours (data redistribution)</td>
                        <td>Seconds (just add compute)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>100x faster</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COLUMNAR STORAGE & COMPRESSION ============ */}
          <section id="columnar-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Columnar Storage and Compression
                </h2>
                <p>
                  The storage format is the foundation of query performance. Every decision about how data
                  is physically organized on disk directly impacts scan speed, compression ratio, and
                  the effectiveness of partition pruning. A data warehouse lives or dies by its storage format.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Columnar Over Row-Based Storage
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Row-Based (PostgreSQL, MySQL)</th>
                        <th>Columnar (Parquet, Snowflake)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Pattern</td>
                        <td>Reads entire row (all columns)</td>
                        <td>Reads only requested columns</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Typical Query</td>
                        <td>SELECT * FROM users WHERE id = 123</td>
                        <td>SELECT SUM(revenue) FROM sales WHERE year = 2025</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>I/O for 10-col query on 200-col table</td>
                        <td>Reads 100% of data (all 200 columns)</td>
                        <td>Reads 5% of data (only 10 columns)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compression Ratio</td>
                        <td>2-3x (mixed types compress poorly)</td>
                        <td>5-10x (same-type values compress well)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>OLTP: point lookups, single-row updates</td>
                        <td>OLAP: full scans, aggregations, analytics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Micro-Partition Design
                </h3>
                <p>
                  Data is organized into <strong>micro-partitions</strong> — immutable, compressed, columnar files
                  stored in <TechTooltip techId="s3">S3</TechTooltip>. Each micro-partition contains 50-500MB
                  of uncompressed data (16MB compressed with typical ratios) and stores data for all columns
                  within a contiguous range of rows.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Micro-Partition Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`┌──────────────────────────────────────────────────────┐
│                  MICRO-PARTITION FILE                 │
│                  (16 MB compressed)                   │
├──────────────────────────────────────────────────────┤
│  HEADER                                              │
│  ├── version, row_count, column_count                │
│  ├── compression_codec (ZSTD, LZ4, Snappy)           │
│  └── encryption_key_id                               │
├──────────────────────────────────────────────────────┤
│  COLUMN CHUNKS (one per column)                      │
│  ├── Column 0: "user_id"  [INT64, RLE + ZSTD]       │
│  │   ├── page 0: values [1001, 1001, 1002, ...]     │
│  │   ├── page 1: values [2050, 2051, 2051, ...]     │
│  │   └── dictionary: {0: 1001, 1: 1002, ...}        │
│  ├── Column 1: "event_ts" [TIMESTAMP, DELTA + ZSTD] │
│  │   ├── page 0: base=2026-01-01, deltas=[0,1,1..]  │
│  │   └── page 1: base=2026-01-01, deltas=[86400..]   │
│  ├── Column 2: "country"  [STRING, DICT + ZSTD]     │
│  │   ├── dictionary: {0:"US", 1:"UK", 2:"DE", ...}  │
│  │   └── indices: [0, 0, 1, 2, 0, 1, ...]           │
│  └── Column N: ...                                   │
├──────────────────────────────────────────────────────┤
│  COLUMN STATISTICS (per column)                      │
│  ├── Column 0: min=1001, max=9999, nulls=0, dc=5000 │
│  ├── Column 1: min=2026-01-01, max=2026-01-31       │
│  ├── Column 2: min="AU", max="US", nulls=12, dc=45  │
│  └── Column N: ...                                   │
├──────────────────────────────────────────────────────┤
│  FOOTER                                              │
│  ├── column_offsets[] (for column-level seeks)        │
│  ├── page_offsets[]   (for page-level seeks)          │
│  └── checksum (CRC32 for integrity)                  │
└──────────────────────────────────────────────────────┘`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Compression Techniques by Data Type
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Encoding</th>
                        <th>Compression</th>
                        <th>Typical Ratio</th>
                        <th>Why This Encoding</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Cardinality Strings</td>
                        <td>Dictionary Encoding</td>
                        <td>ZSTD</td>
                        <td>10-50x</td>
                        <td>Country codes, status enums. Dictionary replaces strings with 1-2 byte indices. 45 countries = 6-bit index vs 2-byte string.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timestamps</td>
                        <td>Delta Encoding</td>
                        <td>ZSTD</td>
                        <td>8-15x</td>
                        <td>Sequential timestamps differ by small deltas (1s, 5s). Store base + deltas instead of full 8-byte timestamps. Deltas fit in 1-2 bytes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Integers (sorted)</td>
                        <td>Run-Length Encoding</td>
                        <td>LZ4</td>
                        <td>5-20x</td>
                        <td>Sorted user_ids have long runs of the same value. RLE stores (value, count) pairs. 1000 consecutive rows with user_id=42 = 2 values instead of 1000.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Booleans</td>
                        <td>Bit-Packing</td>
                        <td>None</td>
                        <td>8x</td>
                        <td>8 booleans packed into 1 byte instead of 8 bytes. Simple and fast to decode with bitwise operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Cardinality Strings</td>
                        <td>Plain</td>
                        <td>ZSTD</td>
                        <td>2-4x</td>
                        <td>UUIDs, free-text fields. Dictionary overhead exceeds savings. General-purpose compression (ZSTD) is best.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Partition Pruning: Why Statistics Matter
                </h3>
                <p>
                  Every micro-partition stores min/max values per column in its header. When a query has a
                  WHERE clause, the query optimizer checks each partition's statistics and skips partitions
                  that cannot possibly contain matching rows.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Query: Find all orders from January 2026
SELECT customer_id, total_amount
FROM orders
WHERE order_date BETWEEN '2026-01-01' AND '2026-01-31';

-- Table has 44 million micro-partitions spanning 10 years of data
-- Each partition stores ~50K rows covering a ~4-hour time window

-- Pruning calculation:
-- Total partitions:       44,000,000
-- Jan 2026 partitions:    ~365,000  (1 month / 120 months)
-- Partitions scanned:     365,000   (0.83% of total)
-- Partitions pruned:      43,635,000 (99.17% eliminated!)

-- Without pruning: scan 700 TB  → ~30 minutes
-- With pruning:    scan 5.8 TB  → ~15 seconds`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Clustering Keys and Natural Ordering</strong>
                    <br />
                    Partition pruning is most effective when data within partitions is clustered by the columns
                    used in WHERE clauses. If data arrives sorted by timestamp (which is natural for event data),
                    each partition covers a narrow time range, and date-based filters prune effectively.
                    For columns that are not naturally sorted (e.g., country), the system supports explicit
                    <strong> clustering keys</strong> that re-organize data during background maintenance to
                    improve pruning effectiveness. This is analogous to creating an index, but at the
                    partition level rather than the row level.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY PROCESSING ENGINE ============ */}
          <section id="query-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Query Processing Engine
                </h2>
                <p>
                  The query engine is the heart of the data warehouse. It takes a SQL query, optimizes it,
                  distributes execution across a cluster of nodes, and assembles the final result. The design
                  of this engine determines whether a PB-scale query returns in 10 seconds or 10 minutes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Lifecycle
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'SQL Parsing and Validation',
                      desc: 'The SQL text is parsed into an Abstract Syntax Tree (AST). Syntax errors are caught here. Table and column references are resolved against the metadata catalog. Access control checks verify the user has SELECT permission on the referenced objects. Time: <10ms.',
                    },
                    {
                      title: 'Logical Plan Generation',
                      desc: 'The AST is converted into a logical query plan — a tree of relational algebra operators (Scan, Filter, Project, Join, Aggregate, Sort). This plan represents WHAT the query computes, not HOW. Multiple logically equivalent plans may exist (e.g., filter before join vs. after join).',
                    },
                    {
                      title: 'Query Optimization',
                      desc: 'The cost-based optimizer evaluates alternative plans using partition statistics (row counts, distinct values, data distribution). Key optimizations: predicate pushdown (move WHERE filters to the scan level to reduce I/O), join reordering (join smaller tables first to minimize intermediate result sizes), and partition pruning (eliminate partitions that cannot match the query predicates).',
                    },
                    {
                      title: 'Physical Plan Generation',
                      desc: 'The optimized logical plan is converted into a physical plan with concrete operators: HashJoin, SortMergeJoin, HashAggregate, StreamingAggregate. The planner decides parallelism degree (how many threads per operator), memory budgets (how much RAM before spilling to disk), and data distribution strategy (hash-partition, broadcast, or round-robin for shuffles).',
                    },
                    {
                      title: 'Distributed Execution',
                      desc: 'The physical plan is split into stages (fragments) that execute on different nodes. Stage boundaries occur at shuffle points (repartitioning for joins or aggregations). Each node processes its assigned micro-partitions in parallel using vectorized execution. Intermediate results flow between stages via network shuffles.',
                    },
                    {
                      title: 'Result Assembly and Return',
                      desc: 'The coordinator node collects partial results from all worker nodes, applies final ordering (ORDER BY), limiting (LIMIT), and returns the result to the client. Results are streamed — the client receives the first rows before the query fully completes.',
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
                  Massively Parallel Processing (MPP)
                </h3>
                <p>
                  The query engine uses an MPP architecture where a query is divided into work units
                  distributed across all nodes in the virtual warehouse. Each node processes its assigned
                  micro-partitions independently and in parallel.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Concept</th>
                        <th>Description</th>
                        <th>Performance Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vectorized Execution</td>
                        <td>Process data in batches of 1024-4096 values instead of one row at a time. Uses CPU SIMD instructions to apply operations on entire vectors in a single instruction.</td>
                        <td>5-10x faster than row-at-a-time. Maximizes CPU cache utilization and pipeline efficiency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipelining</td>
                        <td>Operators stream data through the plan without materializing intermediate results. A Filter feeds directly into an Aggregate without writing to disk.</td>
                        <td>Reduces memory usage and eliminates unnecessary I/O. Critical for queries on data larger than RAM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adaptive Execution</td>
                        <td>Runtime statistics (actual row counts, skew detection) trigger plan adjustments mid-execution. If a join produces 100x more rows than estimated, the engine switches from hash join to sort-merge join.</td>
                        <td>Prevents catastrophic performance from bad statistics. Especially important for complex multi-join queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spill-to-Disk</td>
                        <td>When an operator exceeds its memory budget (e.g., a hash join build side is larger than RAM), it spills intermediate data to local SSD and processes it in chunks.</td>
                        <td>Queries never fail due to memory limits. They slow down gracefully instead of crashing with OOM errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predicate Pushdown</td>
                        <td>WHERE conditions are pushed down into the storage scan operator. Filtering happens during I/O — rows that do not match are never decompressed or materialized.</td>
                        <td>Reduces data volume at the earliest stage. Can eliminate 90%+ of I/O for selective queries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Example: Query Execution Across a Cluster
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Query: Revenue by country for Q1 2026
SELECT country, SUM(amount) as total_revenue
FROM transactions
WHERE transaction_date BETWEEN '2026-01-01' AND '2026-03-31'
GROUP BY country
ORDER BY total_revenue DESC;

-- Execution Plan (Medium warehouse, 4 nodes):
--
-- Stage 1: Parallel Scan + Local Aggregate (all 4 nodes)
--   Node 0: Scan partitions 0-250K, filter by date, local SUM by country
--   Node 1: Scan partitions 250K-500K, filter by date, local SUM by country
--   Node 2: Scan partitions 500K-750K, filter by date, local SUM by country
--   Node 3: Scan partitions 750K-1M, filter by date, local SUM by country
--   Partition pruning: 1M partitions → 250K scanned (Q1 only)
--
-- Stage 2: Shuffle + Global Aggregate (coordinator)
--   Hash-partition partial results by country
--   Merge partial SUMs into final SUM per country
--
-- Stage 3: Sort + Return (coordinator)
--   ORDER BY total_revenue DESC
--   Return to client
--
-- Total time: ~8 seconds (250K partitions / 4 nodes = 62.5K per node)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Scaling the Query Engine</strong>
                    <br />
                    Doubling the warehouse size from 4 nodes to 8 nodes approximately halves query time for
                    scan-heavy queries. Each node processes half as many partitions. This linear scaling is the
                    promise of MPP — and it holds as long as the bottleneck is I/O (scanning partitions), not
                    the shuffle stage (network transfer between nodes). For queries with large joins or
                    aggregations, the shuffle stage can become the bottleneck, and scaling up provides
                    diminishing returns.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONCURRENCY & VIRTUAL WAREHOUSES ============ */}
          <section id="concurrency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Concurrency Control and Virtual Warehouses
                </h2>
                <p>
                  Concurrency control in a data warehouse has two dimensions: <strong>reader-writer
                  isolation</strong> (queries must not block data loads) and <strong>workload
                  isolation</strong> (different teams must not interfere with each other). Virtual warehouses
                  and MVCC solve both problems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Virtual Warehouses: Complete Workload Isolation
                </h3>
                <p>
                  A virtual warehouse is an independent, named compute cluster. Each warehouse has its own
                  CPU, memory, and local SSD cache. All warehouses read from the same shared storage layer.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Warehouse</th>
                        <th>Size</th>
                        <th>Use Case</th>
                        <th>Schedule</th>
                        <th>Cost/Hour</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETL_PIPELINE</td>
                        <td>X-Large (16 nodes)</td>
                        <td>Nightly batch ELT transformations</td>
                        <td>2:00 AM - 6:00 AM</td>
                        <td>$128/hr</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BI_DASHBOARD</td>
                        <td>Medium (4 nodes)</td>
                        <td>Executive dashboards, Tableau/Looker</td>
                        <td>Business hours, auto-suspend 5 min</td>
                        <td>$32/hr</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DATA_SCIENCE</td>
                        <td>Large (8 nodes)</td>
                        <td>Ad-hoc exploration, ML feature engineering</td>
                        <td>On-demand, auto-suspend 10 min</td>
                        <td>$64/hr</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>REPORTING</td>
                        <td>Small (2 nodes)</td>
                        <td>Scheduled reports, lightweight queries</td>
                        <td>Hourly trigger, auto-suspend 1 min</td>
                        <td>$16/hr</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just One Big Cluster?</strong>
                    <br />
                    A single shared cluster seems simpler, but it creates resource contention. When the ETL pipeline
                    scans 50TB at 2 AM, it consumes all I/O bandwidth and CPU. If a VP checks a dashboard at
                    2:15 AM, their simple 5-second query waits behind the ETL job and takes 2 minutes. With
                    virtual warehouses, the VP's query runs on a separate compute cluster and returns in 5 seconds
                    regardless of what ETL is doing. The VP does not even know the ETL pipeline exists.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Version Concurrency Control (MVCC)
                </h3>
                <p>
                  MVCC ensures that readers never block writers and writers never block readers. The mechanism
                  is built on top of the immutable micro-partition model:
                </p>
                <div className="step-flow">
                  {[
                    {
                      title: 'Every Table Has a Version Pointer',
                      desc: 'The metadata catalog stores a table version — a list of micro-partition file paths that constitute the current state of the table. This list is the "snapshot."',
                    },
                    {
                      title: 'Writes Create New Partitions',
                      desc: 'An INSERT adds new micro-partition files to S3 and updates the version pointer to include them. An UPDATE creates new partitions with modified rows and marks old partitions as superseded. No existing file is ever modified.',
                    },
                    {
                      title: 'Reads Use Snapshot Isolation',
                      desc: 'When a query begins, it reads the current version pointer. It sees exactly the set of partitions that existed at query start time. Even if new data is loaded mid-query, the running query is not affected — it continues reading its original snapshot.',
                    },
                    {
                      title: 'Old Versions Enable Time Travel',
                      desc: 'Superseded partitions are not immediately deleted. They are retained for the configured time travel period (e.g., 90 days). Queries can specify AT(TIMESTAMP => "2026-01-15 10:30:00") to read any historical snapshot.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Cluster Warehouses (Auto-Scaling)
                </h3>
                <p>
                  For workloads with variable concurrency, a virtual warehouse can be configured to auto-scale
                  by adding or removing clusters within the warehouse:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Create a multi-cluster warehouse
CREATE WAREHOUSE bi_dashboard
  WAREHOUSE_SIZE = 'MEDIUM'
  MIN_CLUSTER_COUNT = 1
  MAX_CLUSTER_COUNT = 10
  SCALING_POLICY = 'STANDARD'
  AUTO_SUSPEND = 300    -- suspend after 5 min idle
  AUTO_RESUME = TRUE;

-- How it works:
-- 9:00 AM: 5 analysts run queries    → 1 cluster active
-- 9:30 AM: 50 analysts open dashboards → auto-scales to 5 clusters
-- 10:00 AM: 200 concurrent queries    → scales to 10 clusters
-- 12:00 PM: lunch, queries drop to 3  → scales back to 1 cluster
-- 12:30 PM: no queries for 5 min      → auto-suspends (0 cost)

-- Each cluster is a full copy of the warehouse with its own:
-- - CPU and memory allocation
-- - Local SSD cache
-- - Query queue
-- Queries are round-robin assigned to available clusters`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Resource Governance</strong>
                    <br />
                    Without governance, a single runaway query can consume an entire warehouse for hours. The
                    system provides: <strong>query timeout</strong> (kill queries exceeding a time limit),{' '}
                    <strong>resource monitors</strong> (send alerts or suspend warehouses when credit usage
                    exceeds a threshold), and <strong>statement queuing</strong> (queue queries when all
                    slots are occupied instead of rejecting them). These controls are essential for
                    multi-tenant environments where cost management is critical.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA INGESTION & ELT ============ */}
          <section id="ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Data Ingestion and ELT Pipelines
                </h2>
                <p>
                  Data enters the warehouse through multiple ingestion patterns. The choice between them
                  depends on latency requirements, data volume, and operational complexity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Ingestion Patterns
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📦',
                      title: 'Bulk Loading (COPY INTO)',
                      desc: 'Load files from S3/GCS staging areas into tables. Supports CSV, JSON, Avro, Parquet, and ORC formats. Files are read in parallel by all nodes in the virtual warehouse. A 1TB Parquet load on an XL warehouse completes in ~5 minutes. Best for batch ETL, historical backfills, and large data migrations.',
                    },
                    {
                      icon: '🔄',
                      title: 'Continuous Ingestion (Snowpipe)',
                      desc: 'Event-driven, serverless ingestion. When new files land in an S3 bucket, an S3 event notification triggers a lightweight, auto-managed compute resource to load the file within 1-2 minutes. No dedicated warehouse needed — the platform manages compute. Best for near-real-time streaming from Kafka or event sources via staged files.',
                    },
                    {
                      icon: '📡',
                      title: 'Streaming Ingestion',
                      desc: <>Direct row-level inserts from <TechTooltip techId="kafka">Kafka</TechTooltip> or <TechTooltip techId="flink">Flink</TechTooltip> connectors. Rows are buffered in memory, micro-batched (every 1-10 seconds), and written as micro-partitions. Provides sub-minute data freshness. Best for real-time dashboards and operational analytics.</>,
                    },
                    {
                      icon: '🔗',
                      title: 'Change Data Capture (CDC)',
                      desc: <>Stream changes from operational databases (<TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, MySQL) via Debezium or native connectors. INSERT, UPDATE, and DELETE events are replayed into the warehouse. Merges are handled via MERGE INTO statements that match on primary keys. Best for keeping warehouse tables in sync with source systems.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  ELT vs ETL: Why ELT Wins in the Cloud
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Transform Location</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETL (Extract-Transform-Load)</td>
                        <td>External tool (Informatica, SSIS)</td>
                        <td>Reduces warehouse compute cost</td>
                        <td>External infrastructure to manage. Transformations limited by tool capabilities. Data moves twice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ELT (Extract-Load-Transform)</td>
                        <td>Inside the warehouse (SQL)</td>
                        <td>Leverage MPP engine for transformations. SQL is familiar to analysts. Raw data preserved for reprocessing.</td>
                        <td>Uses warehouse compute credits. Complex transformations may be harder in SQL.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> In a cloud data warehouse with elastic compute, the MPP engine
                  is the most powerful transformation engine available. It can join, aggregate, and transform
                  billions of rows in minutes using SQL. Running the same transformations on an external
                  <TechTooltip techId="spark">Spark</TechTooltip> cluster requires managing infrastructure,
                  is often slower (Spark overhead), and costs more. The ELT pattern also preserves raw data
                  in the warehouse, enabling analysts to reprocess or backfill without re-extracting from sources.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Ingestion Pipeline Architecture
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pipeline Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Source Systems                  Staging Area               Data Warehouse
┌─────────────┐               ┌──────────────┐           ┌──────────────────┐
│ PostgreSQL  │──CDC/Debezium─→│              │           │  RAW Schema      │
│ (OLTP)      │               │              │──COPY──→  │  (landing zone)  │
├─────────────┤               │    S3        │           ├──────────────────┤
│ Kafka       │──Connector───→│   Staging    │──Pipe──→  │  STAGING Schema  │
│ (Events)    │               │   Bucket     │           │  (cleaned data)  │
├─────────────┤               │              │           ├──────────────────┤
│ Salesforce  │──API Extract──→│              │           │  ANALYTICS Schema│
│ (SaaS)      │               └──────────────┘           │  (modeled data)  │
├─────────────┤                                          │                  │
│ CSV/Excel   │──Upload────────────────────────────────→ │  ┌─────────────┐ │
│ (Ad-hoc)    │                                          │  │ dbt models  │ │
└─────────────┘                                          │  │ (SQL trans- │ │
                                                         │  │  formations)│ │
                                                         │  └─────────────┘ │
                                                         └──────────────────┘

ELT Transformation Flow (inside warehouse):
RAW → STAGING (clean, deduplicate, validate)
STAGING → ANALYTICS (join, aggregate, model into star schema)
ANALYTICS → REPORTING (materialized views, aggregation tables)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight: Medallion Architecture</strong>
                    <br />
                    The RAW → STAGING → ANALYTICS pattern is often called the <strong>medallion architecture</strong>{' '}
                    (bronze → silver → gold). <TechTooltip techId="databricks">Databricks</TechTooltip> popularized
                    this term. When explaining data ingestion in an interview, mention this pattern and explain
                    why each layer exists: Bronze preserves raw data for auditability, Silver cleans and
                    deduplicates for reliability, Gold models data for business consumption. Each layer adds
                    quality guarantees.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TIME TRAVEL & ZERO-COPY CLONING ============ */}
          <section id="time-travel">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⏪</span>
                  Time Travel and Zero-Copy Cloning
                </h2>
                <p>
                  Time travel and zero-copy cloning are two features that become possible — almost for free —
                  once you commit to immutable micro-partitions with versioned metadata. They are not bolted-on
                  features; they are natural consequences of the storage architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Time Travel: Querying the Past
                </h3>
                <p>
                  Because micro-partitions are immutable and never modified in place, old versions of the data
                  persist in <TechTooltip techId="s3">S3</TechTooltip> until they are garbage collected.
                  The metadata catalog maintains a history of table versions (snapshot pointers) for each
                  transaction. Querying a historical version simply means reading the partition list from
                  that version instead of the current one.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Time Travel Examples</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Query data as it existed 1 hour ago
SELECT * FROM sales
AT(TIMESTAMP => DATEADD(hours, -1, CURRENT_TIMESTAMP()));

-- Query data as it existed before a specific statement
SELECT * FROM sales
BEFORE(STATEMENT => '019c8e2f-0000-0001-0000-00000001');

-- Restore a table to a previous state (undo accidental DELETE)
CREATE OR REPLACE TABLE sales AS
SELECT * FROM sales AT(TIMESTAMP => '2026-02-15 14:30:00');

-- Compare current data with yesterday's snapshot
SELECT
  current_data.product_id,
  current_data.inventory - yesterday.inventory as change
FROM sales AS current_data
JOIN sales AT(OFFSET => -86400) AS yesterday
  ON current_data.product_id = yesterday.product_id;`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Time Travel Implementation Detail
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Implementation</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retention Period</td>
                        <td>Configurable per table: 0-90 days (Enterprise edition)</td>
                        <td>Longer retention = more S3 storage cost. Old partitions are retained even after deletion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Overhead</td>
                        <td>Only changed partitions are retained. If 1% of a table changes daily, 90-day retention costs ~90% extra storage.</td>
                        <td>For slowly changing tables, overhead is minimal. For rapidly changing tables (full daily reload), it can double storage cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Version Metadata</td>
                        <td>Each DML transaction creates a new table version with a snapshot of partition pointers. Metadata is small (partition file paths + statistics).</td>
                        <td>Metadata store must handle high version counts. A table with 1000 daily transactions has 90,000 versions at 90-day retention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Garbage Collection</td>
                        <td>Background process deletes partitions whose retention period has expired AND that are not referenced by any active snapshot.</td>
                        <td>Must be careful not to delete partitions still needed by long-running queries using older snapshots.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Zero-Copy Cloning: Instant Database Copies
                </h3>
                <p>
                  Zero-copy cloning creates a logical copy of a table, schema, or entire database without
                  physically duplicating any data. The clone shares the same underlying micro-partition files
                  as the source. Only the metadata (pointer list) is copied — a sub-second operation regardless
                  of table size.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Zero-Copy Cloning</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Clone an entire production database for development
-- Instant, regardless of database size (even petabytes)
CREATE DATABASE dev_analytics CLONE prod_analytics;

-- Clone a specific table for testing
CREATE TABLE sales_test CLONE sales;

-- Clone a table at a specific point in time (combines with time travel)
CREATE TABLE sales_rollback CLONE sales
  AT(TIMESTAMP => '2026-02-15 09:00:00');

-- How it works internally:
-- Source table "sales" has partition list: [p1, p2, p3, p4, p5]
-- Clone "sales_test" gets partition list: [p1, p2, p3, p4, p5]  (same pointers!)
--
-- When sales_test is modified (e.g., DELETE WHERE id = 100):
--   - Partition p3 (containing id=100) is replaced with p3' (without id=100)
--   - sales_test now has: [p1, p2, p3', p4, p5]
--   - sales still has:     [p1, p2, p3, p4, p5]
--   - Only the modified partition is duplicated (copy-on-write)

-- Storage cost: ZERO until the clone diverges from the source
-- Time: < 1 second for any table size`}</pre>
                  </div>
                </div>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🧪',
                      title: 'Development & Testing',
                      desc: 'Clone production data to dev/staging environments instantly. Developers get realistic test data without waiting for overnight ETL copies. When testing is done, drop the clone — the original is untouched.',
                    },
                    {
                      icon: '🔄',
                      title: 'Safe Schema Migrations',
                      desc: 'Clone a table, apply schema changes to the clone, validate data integrity, then swap the original and clone atomically. If anything goes wrong, drop the clone and the original is untouched.',
                    },
                    {
                      icon: '📊',
                      title: 'Sandbox Analytics',
                      desc: 'Data scientists clone production tables to run experimental transformations without risk of corrupting production data. Each analyst gets their own isolated sandbox at zero storage cost.',
                    },
                    {
                      icon: '⏰',
                      title: 'Disaster Recovery',
                      desc: 'Combine with time travel: clone a table at the moment before an accidental DELETE or bad data load. Recover from data corruption in seconds instead of hours.',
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
                    <strong>Why This Is a Killer Feature</strong>
                    <br />
                    In a traditional database, cloning a 10TB table means copying 10TB of data — taking hours
                    and doubling storage cost. In a modern data warehouse with immutable partitions, cloning
                    10TB takes under a second and costs zero additional storage until the clone is modified.
                    This fundamentally changes workflows: cloning is no longer a heavyweight operation to be
                    avoided, but a lightweight tool used frequently for testing, recovery, and experimentation.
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
                  Here are the most likely bottlenecks in a cloud data warehouse and how we address each one.
                  Interviewers often ask: "What would fail first if query volume tripled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Throughput Saturation</td>
                        <td>A large query scans millions of micro-partitions. S3 has per-prefix rate limits (5,500 GETs/s per prefix).</td>
                        <td>Randomized key prefixes distribute requests across S3 partitions. Aggressive local SSD caching reduces S3 calls. Parallel GET with range requests.</td>
                        <td>HTTP 503 (SlowDown) from S3. Queries slow by 10x as retries pile up.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Cache on Resume</td>
                        <td>Virtual warehouse resumes from auto-suspend. Local SSD cache is empty. All data must be fetched from S3.</td>
                        <td>Predictive cache warming based on query history. Persistent cache (cache survives suspend for up to 4 hours). Gradual query routing during warm-up.</td>
                        <td>First queries after resume are 3-5x slower than steady state. Users perceive inconsistent performance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Store Overload</td>
                        <td>High-frequency DML (1000s of small INSERTs/s) creates thousands of new table versions and micro-partitions per second. Metadata catalog struggles.</td>
                        <td>Batch small transactions into larger commits. Background compaction merges small partitions into optimal-sized ones. Rate limiting on DML frequency.</td>
                        <td>Metadata operations (SHOW TABLES, query planning) become slow. Thousands of tiny partitions degrade scan performance ("small file problem").</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Skewed Data Distribution</td>
                        <td>JOIN key has a skewed distribution (e.g., 50% of orders from one customer). One node gets 50% of the work during a hash-partitioned join.</td>
                        <td>Adaptive execution detects skew at runtime and splits the hot key across multiple nodes. Broadcast join for small tables. Skew-handling hints in optimizer.</td>
                        <td>Query takes 10x longer than expected. One node runs for 30 minutes while 15 others sit idle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Shuffle Bottleneck</td>
                        <td>Large joins or aggregations require shuffling terabytes of intermediate data between nodes via the network.</td>
                        <td>Predicate pushdown reduces data before shuffle. Partial aggregation on each node before shuffle. Compression of intermediate data in transit.</td>
                        <td>Queries that join two large tables become I/O-bound on network bandwidth instead of compute-bound.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Pressure / OOM</td>
                        <td>Complex queries with large hash joins, sorts, or window functions exceed available RAM on compute nodes.</td>
                        <td>Spill-to-disk for all operators (hash join, sort, aggregate). Memory budget management per operator. Graceful degradation instead of failure.</td>
                        <td>Query fails with out-of-memory error. User must manually reduce query scope or upgrade warehouse size.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Query Queuing</td>
                        <td>More concurrent queries than the warehouse can handle. Each query needs memory and CPU reservations.</td>
                        <td>Multi-cluster warehouses auto-scale to add more clusters. Query queuing with priority levels. Statement timeout kills runaway queries.</td>
                        <td>Queries queue for minutes. BI dashboards time out. Users experience warehouse as "slow."</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the "small file problem" demonstrates deep understanding. Say: "High-frequency
                    streaming ingestion creates thousands of tiny micro-partitions per hour. Each partition has fixed
                    overhead (file header, metadata entry, S3 request). At 100K tiny partitions, partition pruning
                    metadata alone consumes gigabytes, and scan overhead dominates query time. The solution is
                    background compaction that merges small partitions into optimally-sized 16MB files."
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute-storage separation</td>
                        <td>Independent scaling, pay-per-use, instant elasticity, workload isolation</td>
                        <td>Network latency to storage (50-100ms), need for caching layer, cold start after suspend</td>
                        <td>Storage cost drops 3-5x. Compute cost drops 60%+ for intermittent workloads. The caching layer mitigates latency to within 10% of local storage for warm workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Columnar over row-based storage</td>
                        <td>5-10x compression, 10-20x less I/O for analytical queries, vectorized execution</td>
                        <td>Poor performance for point lookups and single-row operations, more complex write path</td>
                        <td>Data warehouses serve 99% analytical queries (scans, aggregations). Point lookups are served by OLTP systems. We optimize for the 99% case.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Immutable micro-partitions</td>
                        <td>Zero-lock MVCC, time travel, zero-copy cloning, simple crash recovery</td>
                        <td>Updates create new files (write amplification), garbage collection complexity, storage overhead for versioning</td>
                        <td>Analytical workloads are append-heavy (95%+ inserts). The write amplification penalty for updates is acceptable because updates are rare. The features enabled (time travel, cloning) are transformative for data operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Virtual warehouses per workload</td>
                        <td>Complete isolation, independent scaling, no noisy neighbor effects</td>
                        <td>Each warehouse has its own cache (cold start), higher total cost than shared compute</td>
                        <td>Cache coherence across independent workloads is negligible — ETL accesses different partitions than BI dashboards. The isolation guarantee is more valuable than cache sharing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ELT over ETL</td>
                        <td>Leverage MPP engine, SQL-based transforms, raw data preservation, simpler architecture</td>
                        <td>Warehouse compute cost for transformations, SQL limitations for complex logic</td>
                        <td>The MPP engine is the most powerful transformation engine available. External ETL tools add infrastructure complexity for marginal compute savings. SQL covers 90%+ of transformation needs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Managed service over self-hosted</td>
                        <td>Zero operational overhead, automatic upgrades, built-in HA, elastic scaling</td>
                        <td>Vendor lock-in, less customization, premium pricing over raw cloud resources</td>
                        <td>A dedicated team of 5 engineers to manage a self-hosted warehouse costs $1M+/year. The managed service premium is typically less. Focus engineering effort on data value, not infrastructure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Data Warehouse vs. Data Lake vs. Lakehouse</strong>
                    <br />
                    A <strong>data warehouse</strong> (Snowflake, Redshift) stores structured data in a proprietary
                    optimized format with full SQL support, strong governance, and high performance. A{' '}
                    <strong>data lake</strong> (S3 + Spark) stores raw data in open formats with schema-on-read
                    flexibility but weaker governance. A <strong>lakehouse</strong>{' '}
                    (<TechTooltip techId="databricks">Databricks</TechTooltip>) attempts to combine both: open
                    formats (Delta Lake, Iceberg) with warehouse-level performance and governance. The trade-off
                    is clear: warehouses optimize for SQL performance at the cost of format lock-in; lakehouses
                    optimize for openness at the cost of some performance overhead.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring and Observability</strong>
                    <br />
                    A production data warehouse requires comprehensive monitoring:{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> for compute cluster metrics
                    (CPU, memory, disk I/O, cache hit rates),{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboarding query latencies,
                    warehouse utilization, and credit consumption, and the built-in query history for
                    per-query performance profiling. Alert on: queries exceeding SLA latency, warehouse
                    queue depth exceeding threshold, and credit spend approaching monthly budget.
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
                  <li><span>1.</span>"The Snowflake Elastic Data Warehouse" - Dageville et al. (SIGMOD 2016) — The foundational paper on compute-storage separation architecture</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 3, 6, and 10 on storage engines, partitioning, and batch processing</li>
                  <li><span>3.</span>"Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores" - Armbrust et al. (VLDB 2020) — Open table format with warehouse features</li>
                  <li><span>4.</span>"Dremel: Interactive Analysis of Web-Scale Datasets" - Melnik et al. (Google, VLDB 2010) — Columnar storage and MPP execution at Google scale</li>
                  <li><span>5.</span>"Apache Parquet: A Columnar Storage Format" — Open specification for the industry-standard columnar file format</li>
                  <li><span>6.</span>"Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics" - Armbrust et al. (CIDR 2021)</li>
                  <li><span>7.</span>"Amazon Redshift Re-invented" — AWS re:Invent 2022 keynote on Redshift Serverless and AQUA acceleration layer</li>
                  <li><span>8.</span>"System Design Interview Vol. 2" by Alex Xu — Chapters on distributed database and analytics system design</li>
                  <li><span>9.</span>"The Log-Structured Merge-Tree (LSM-Tree)" by O'Neil et al. — Foundation for understanding write-optimized storage engines</li>
                  <li><span>10.</span>"Vectorized and Compiled Query Execution" — Kersten et al. on vectorized query processing in MonetDB and its influence on modern warehouses</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'snowflake', name: 'Snowflake', icon: '❄️' },
                    { id: 'databricks', name: 'Databricks', icon: '⚡' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'flink', name: 'Apache Flink', icon: '🔄' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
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

export default DataWarehouse;
