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
  { id: 'document-model', label: 'Document Data Model' },
  { id: 'storage-engine', label: 'Storage Engine' },
  { id: 'indexing', label: 'Indexing Strategies' },
  { id: 'sharding', label: 'Sharding Architecture' },
  { id: 'replication', label: 'Replication & Consistency' },
  { id: 'aggregation', label: 'Aggregation & Query Optimization' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DocumentStore() {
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
            <h1 className="problem-detail__title">Design a Document Store (like MongoDB)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">&#128214; 55 min read</span>
              <span className="problem-detail__meta-item">&#127970; MongoDB, Amazon, Couchbase, Google, Microsoft</span>
              <span className="problem-detail__meta-item">&#127959;&#65039; System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a distributed document-oriented database that stores, indexes, and queries semi-structured JSON/BSON documents at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Petabytes of data, millions of operations per second, thousands of shards across global regions</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Flexible schema storage, distributed query routing, shard key selection, replica consistency, aggregation performance</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">BSON encoding, WiredTiger storage engine, B-tree and LSM indexes, range/hash sharding, replica sets with oplog</span>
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
                  <span className="content-section__title-icon">&#128204;</span>
                  Introduction
                </h2>
                <p>
                  A document store is a type of NoSQL database that stores data as semi-structured documents, typically
                  in JSON-like formats such as BSON (Binary JSON). Unlike relational databases that enforce rigid
                  table schemas, document stores allow each record to have its own structure, making them ideal for
                  applications with rapidly evolving data models.
                </p>
                <p>
                  <TechTooltip techId="mongodb">MongoDB</TechTooltip> is the most widely adopted document store,
                  powering applications at companies like Google, Amazon, eBay, and Coinbase. It handles
                  over <strong>100 million operations per second</strong> across its Atlas cloud offering and stores
                  petabytes of data in production clusters worldwide.
                </p>
                <p>
                  Designing a document store from first principles is one of the most challenging system design
                  interview questions because it requires deep understanding of storage engines, distributed consensus,
                  query optimization, and the fundamental trade-offs between consistency, availability, and partition
                  tolerance. This problem tests whether you can think at the level of a database kernel engineer.
                </p>

                <div className="note note--info">
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When an interviewer asks you to design a document store, clarify the scope immediately. Are they
                    asking about the storage engine internals, the distributed layer (sharding and replication), or
                    the query execution engine? Each is a full design on its own. This guide covers all three but
                    focuses on the distributed architecture, which is where most interview depth lies.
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
                  <span className="content-section__title-icon">&#129504;</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  System design is not about memorizing MongoDB internals. It is about <strong>deriving the
                  architecture from first principles</strong> by understanding what a document store fundamentally
                  needs to do, and then selecting the technologies and patterns that satisfy those needs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Responsibilities
                </h3>
                <p>
                  A document store, at its core, must handle four fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> Accept a document (arbitrary JSON/BSON), persist it durably, and update all relevant indexes atomically.</li>
                  <li><strong>Read path:</strong> Given a query predicate (potentially deeply nested), locate matching documents efficiently using indexes or collection scans.</li>
                  <li><strong>Distribution:</strong> Split data across multiple machines (sharding) and replicate it for fault tolerance (replica sets).</li>
                  <li><strong>Schema flexibility:</strong> Allow documents in the same collection to have different fields, nested objects, and arrays without predefined DDL.</li>
                </ul>
                <p>
                  This decomposition reveals the central tension in document stores: <strong>schema flexibility
                  complicates indexing</strong>. In a relational database, the schema is known at table creation
                  time, so indexes can be planned upfront. In a document store, any field at any nesting depth
                  might need to be queried, and the set of fields varies across documents.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with the tension between schema flexibility and indexing
                    efficiency, they immediately know you understand the fundamental challenge of document databases.
                    This is what separates candidates who have used MongoDB from those who could build MongoDB.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to know
                  where to invest our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Query Routing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A query must be routed to the correct shard(s), executed in parallel, and results merged. Scatter-gather queries across thousands of shards must complete in milliseconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Engine Design</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must handle variable-size documents, support in-place updates, manage page splits in B-trees, and provide crash recovery via write-ahead logging. Every millisecond matters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shard Key Selection and Balancing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A bad shard key creates hot spots that make the cluster unusable. Rebalancing data across shards without downtime is an extremely delicate operation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replica Consistency</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Replica sets must elect leaders, replicate writes via oplog, and handle split-brain scenarios. Tunable write concern adds complexity but is well-understood via Raft.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indexing Heterogeneous Documents</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must support compound, multikey (array), text, geospatial, and wildcard indexes. Each type has different B-tree entry structures and query planning implications.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The distributed query routing layer (the equivalent of MongoDB's
                  mongos) is the hardest problem. This is where 40% of our design effort should go, followed
                  by the storage engine and sharding strategy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The scale requirements dictate our technology choices. We calculate first, then let the
                  numbers force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>1M+ operations per second</strong> -- A single-node database tops out at roughly
                    50K-100K operations per second with good hardware. We need horizontal partitioning (sharding)
                    across 20+ nodes minimum, which means we need a query router layer.
                  </li>
                  <li>
                    <strong>Petabytes of data</strong> -- A single disk holds 16TB at best. Storing 1PB requires
                    at minimum 64 shards, each with 3x replication for durability, totaling 192 nodes for storage alone.
                  </li>
                  <li>
                    <strong>Sub-10ms read latency at p99</strong> -- Queries must hit indexes, not collection scans.
                    This means our indexing strategy is not optional; it is the critical path for read performance.
                  </li>
                  <li>
                    <strong>Global distribution</strong> -- Users in Tokyo and London both need low-latency access.
                    This requires multi-region replica sets with configurable read preference (read from nearest replica).
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use sharding
                    not because it is trendy, but because a single node physically cannot store a petabyte of data
                    or serve a million operations per second. We use replica sets not for buzzword compliance, but
                    because disk failures are a statistical certainty at scale: with 200 nodes, you will lose
                    approximately one disk per week.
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
                      title: 'Document Data Model',
                      desc: 'Define how documents are encoded (BSON), stored, and related to each other. The data model determines what queries are efficient and what indexes are needed.',
                    },
                    {
                      title: 'Storage Engine Internals',
                      desc: 'Design the on-disk format, write-ahead log, page cache, and concurrency control. This is the foundation everything else builds upon.',
                    },
                    {
                      title: 'Indexing Strategies',
                      desc: 'Define how B-tree indexes support compound, multikey, text, geospatial, and wildcard queries. The index design directly determines query latency.',
                    },
                    {
                      title: 'Sharding Architecture',
                      desc: 'Design the distributed layer: mongos routers, config servers, chunk splitting, and the balancer. This is where single-node becomes a distributed system.',
                    },
                    {
                      title: 'Replication and Consistency',
                      desc: 'Design replica sets with configurable write concern and read preference. This is where we make the CAP theorem trade-offs explicit.',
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
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates jump straight to "we use sharding and replication" without explaining the
                    storage engine or document model. Without understanding how a single node works, you cannot
                    reason about what happens when you distribute it. The interviewer will probe: "How does the
                    storage engine handle a document update that changes the document size?"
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
                  <span className="content-section__title-icon">&#128203;</span>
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
                      <span style={{ color: '#10b981' }}>&#10003;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Store and retrieve JSON/BSON documents with flexible schemas</li>
                      <li>Support CRUD operations (insert, find, update, delete) on documents</li>
                      <li>Support rich queries on nested fields, arrays, and embedded documents</li>
                      <li>Provide secondary indexes (compound, multikey, text, geospatial, wildcard)</li>
                      <li>Support aggregation pipelines for analytics and transformation</li>
                      <li>Distribute data across shards with automatic chunk balancing</li>
                      <li>Replicate data for fault tolerance with automatic failover</li>
                      <li>Support transactions across multiple documents and collections</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#9889;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.995% uptime with automatic failover)</li>
                      <li>Low latency reads via indexes (sub-10ms p99 for indexed queries)</li>
                      <li>Tunable consistency (from eventual to strong per operation)</li>
                      <li>Horizontal scalability to petabytes and millions of ops/sec</li>
                      <li>Durable storage (no acknowledged write is ever lost)</li>
                      <li>Crash recovery in seconds, not minutes</li>
                      <li>Support for documents up to 16MB in size</li>
                      <li>Global distribution with zone-aware sharding</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Tunable consistency per operation"</strong> -- This is the killer requirement. Unlike
                    a system that is globally eventual or globally strong, we must support BOTH. A banking application
                    needs write concern {"{"} w: "majority" {"}"} (strong), while a logging application is fine with
                    {"{"} w: 1 {"}"} (fire-and-forget). This means our replication protocol must be parameterized,
                    not hardcoded.
                    <br /><br />
                    <strong>"16MB document size limit"</strong> -- This is not arbitrary. It prevents a single
                    document from consuming an entire B-tree page or dominating network bandwidth during replication.
                    For larger objects, the system provides GridFS, which chunks files across multiple documents.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core document storage, query, sharding, and replication layers.
                    We will not cover change streams, GridFS, or the full text search engine in depth, but will
                    note how they integrate with the architecture.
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
                  <span className="content-section__title-icon">&#129518;</span>
                  Capacity Estimation
                </h2>
                <p>
                  Back-of-the-envelope calculations are not just an interview ritual -- they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly constrains our design decisions.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1M+</div>
                    <div className="estimation-card__label">Ops/Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1PB+</div>
                    <div className="estimation-card__label">Total Storage</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5B+</div>
                    <div className="estimation-card__label">Documents</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;10ms</div>
                    <div className="estimation-card__label">p99 Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Throughput</td>
                        <td>400K writes/sec peak</td>
                        <td><code>~400K WPS</code></td>
                        <td>Single node handles ~20K writes/sec. Need 20+ shards minimum for write distribution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Throughput</td>
                        <td>600K reads/sec peak</td>
                        <td><code>~600K RPS</code></td>
                        <td>Reads can be distributed across replicas. 3 replicas per shard triples read capacity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average Document Size</td>
                        <td>Varies: 200 bytes to 16MB</td>
                        <td><code>~2KB avg</code></td>
                        <td>B-tree pages (typically 4KB-16KB) hold 2-8 documents per leaf. Larger docs cause page splits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Size per Collection</td>
                        <td>5B docs x 5 indexes x 100B per entry</td>
                        <td><code>~2.5 TB</code></td>
                        <td>Indexes must fit in RAM for sub-ms access. At 2.5TB, we need sharding to distribute index memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Oplog Size per Replica</td>
                        <td>400K writes/sec x 500B avg op x 86,400s</td>
                        <td><code>~17 TB/day</code></td>
                        <td>Oplog is a capped collection. Size determines how far behind a secondary can fall before needing full resync.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage with 3x Replication</td>
                        <td>1PB x 3 replicas</td>
                        <td><code>~3 PB raw</code></td>
                        <td>With snappy compression (2:1 ratio), actual disk usage is approximately 1.5PB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth for Replication</td>
                        <td>400K ops x 500B x 2 secondaries</td>
                        <td><code>~400 MB/s</code></td>
                        <td>Each shard needs dedicated 10Gbps network links. Replication lag directly impacts consistency guarantees.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Key Insight: Index Memory Is the Bottleneck</strong>
                    The most critical number is index size relative to available RAM. When indexes fit in memory,
                    reads complete in microseconds (one pointer chase). When indexes spill to disk, reads take
                    milliseconds (one or more disk seeks). The entire sharding strategy exists primarily to ensure
                    that each shard's working set of indexes fits in that node's RAM. This is the single most
                    important capacity constraint in a document store.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DOCUMENT DATA MODEL ============ */}
          <section id="document-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128196;</span>
                  Document Data Model
                </h2>
                <p>
                  The document data model is the foundation of the entire system. Every decision about storage,
                  indexing, and querying flows from how documents are structured and encoded. We use
                  <strong> BSON (Binary JSON)</strong> as the on-disk and on-wire format.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why BSON and Not Plain JSON?
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>JSON</th>
                        <th>BSON</th>
                        <th>Why BSON Wins</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Type System</td>
                        <td>6 types (string, number, boolean, null, array, object)</td>
                        <td>20+ types (int32, int64, double, decimal128, date, binary, ObjectId, regex, etc.)</td>
                        <td>A database needs precise numeric types. JSON's single "number" type cannot distinguish between an integer and a float, causing data loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traversal</td>
                        <td>Must parse entire string to find a field</td>
                        <td>Length-prefixed fields allow skipping (O(n) to find field, but no need to parse values)</td>
                        <td>When querying a single field in a 10KB document, BSON can skip over irrelevant fields without deserializing their values.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Size</td>
                        <td>Compact for small docs</td>
                        <td>Slightly larger due to type tags and length prefixes (typically 5-15% overhead)</td>
                        <td>The size overhead is the price of efficient traversal and type safety. Worth it for a database engine.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Native Types</td>
                        <td>No date, no binary, no ObjectId</td>
                        <td>Native Date, Binary, ObjectId, Decimal128</td>
                        <td>ObjectId encodes timestamp + machine + process + counter in 12 bytes. It is globally unique without coordination -- critical for distributed inserts.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Document Structure: Embedded vs. Referenced
                </h3>
                <p>
                  The most impactful data modeling decision in a document store is whether to
                  <strong> embed</strong> related data inside a document or <strong>reference</strong> it via
                  an ID in a separate collection. This is the document-store equivalent of normalization vs.
                  denormalization in relational databases.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">BSON - Embedded Pattern</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Order with embedded line items (denormalized)
{
  "_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d0"),
  "customer_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d1"),
  "status": "shipped",
  "created_at": ISODate("2026-02-15T10:30:00Z"),
  "items": [
    {
      "product_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d2"),
      "name": "Mechanical Keyboard",
      "price": 149.99,
      "quantity": 1
    },
    {
      "product_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d3"),
      "name": "USB-C Cable",
      "price": 12.99,
      "quantity": 3
    }
  ],
  "shipping_address": {
    "street": "123 Main St",
    "city": "San Francisco",
    "state": "CA",
    "zip": "94105"
  },
  "total": 188.96
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">BSON - Referenced Pattern</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Order referencing separate product documents (normalized)
{
  "_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d0"),
  "customer_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d1"),
  "status": "shipped",
  "created_at": ISODate("2026-02-15T10:30:00Z"),
  "items": [
    { "product_id": ObjectId("...d2"), "quantity": 1 },
    { "product_id": ObjectId("...d3"), "quantity": 3 }
  ],
  "shipping_address_id": ObjectId("6504a1b2c3d4e5f6a7b8c9d4"),
  "total": 188.96
}
// Requires $lookup (join) to fetch product details at query time`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th>Embed</th>
                        <th>Reference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Performance</td>
                        <td style={{ color: '#10b981' }}>Single read fetches everything</td>
                        <td style={{ color: '#ef4444' }}>Requires additional reads or $lookup</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Performance</td>
                        <td style={{ color: '#ef4444' }}>Updating shared data requires updating all copies</td>
                        <td style={{ color: '#10b981' }}>Update once, reflected everywhere</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Size</td>
                        <td style={{ color: '#ef4444' }}>Can approach 16MB limit for large arrays</td>
                        <td style={{ color: '#10b981' }}>Documents stay small and predictable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Atomicity</td>
                        <td style={{ color: '#10b981' }}>Single-document operations are atomic</td>
                        <td style={{ color: '#ef4444' }}>Multi-document updates require transactions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>1:1 and 1:few relationships, data read together</td>
                        <td>1:many and many:many relationships, independently updated data</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>The 16MB Document Size Limit</strong>
                    <br />
                    The 16MB limit exists for three practical reasons: (1) It prevents a single document from
                    consuming an entire B-tree page chain, which would degrade read performance for neighboring
                    documents. (2) During replication, each oplog entry contains the full modified document -- a
                    100MB document would create a 100MB oplog entry that consumes network bandwidth and memory.
                    (3) BSON's length prefix is a 32-bit integer, theoretically limiting documents to 4GB, but
                    the practical limit is set much lower to protect system stability.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STORAGE ENGINE ============ */}
          <section id="storage-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#9881;&#65039;</span>
                  Storage Engine
                </h2>
                <p>
                  The storage engine is the lowest layer of the document store -- it is responsible for
                  persisting documents to disk, managing indexes, handling concurrency, and providing crash
                  recovery. We design a storage engine inspired by WiredTiger, which is the default engine
                  in <TechTooltip techId="mongodb">MongoDB</TechTooltip> since version 3.2.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  B-Tree vs. LSM Tree: The Fundamental Choice
                </h3>
                <p>
                  The storage engine must organize data on disk. Two dominant approaches exist, and the
                  choice between them defines the engine's performance characteristics:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>B-Tree (WiredTiger default)</th>
                        <th>LSM Tree (RocksDB-style)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Latency</td>
                        <td style={{ color: '#10b981' }}>O(log n) -- single tree traversal</td>
                        <td style={{ color: '#ef4444' }}>O(log n) x L levels -- must check each level</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Throughput</td>
                        <td style={{ color: '#f59e0b' }}>Good -- random I/O for in-place updates</td>
                        <td style={{ color: '#10b981' }}>Excellent -- sequential writes to memtable then SSTs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Amplification</td>
                        <td style={{ color: '#10b981' }}>Low -- write once to WAL + once to B-tree page</td>
                        <td style={{ color: '#ef4444' }}>High -- data rewritten during each compaction level</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Space Amplification</td>
                        <td style={{ color: '#10b981' }}>Low -- pages are updated in place</td>
                        <td style={{ color: '#ef4444' }}>Medium -- stale entries exist until compaction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrency</td>
                        <td style={{ color: '#10b981' }}>Document-level locking (WiredTiger MVCC)</td>
                        <td style={{ color: '#10b981' }}>Naturally concurrent writes to memtable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: B-Tree with MVCC (WiredTiger model).</strong> A document store's workload is
                  typically read-heavy with random access patterns. Users query individual documents by _id or
                  by indexed fields. B-trees provide predictable O(log n) read latency, while LSM trees can suffer
                  from read amplification during compaction storms. The trade-off is slightly lower write throughput,
                  which we compensate for with sharding.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Write-Ahead Log (WAL) and Crash Recovery
                </h3>
                <p>
                  Every write operation follows this sequence to guarantee durability:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Write to WAL (Journal)',
                      desc: 'The operation is first written sequentially to the write-ahead log on disk. This is a fast sequential append. The WAL entry contains the full operation (insert, update, or delete) in a compact binary format. The write is fsync\'d to disk based on the journalCommitInterval (default: 100ms in WiredTiger).',
                    },
                    {
                      title: 'Apply to In-Memory B-Tree',
                      desc: 'The operation is applied to the in-memory copy of the B-tree page. WiredTiger uses MVCC (Multi-Version Concurrency Control) -- the old version is kept for concurrent readers while the new version is visible to new transactions. No locks are needed for readers.',
                    },
                    {
                      title: 'Checkpoint to Disk',
                      desc: 'Periodically (default: every 60 seconds), the storage engine writes all dirty in-memory pages to disk in a consistent snapshot called a checkpoint. This is done using copy-on-write: new pages are written to new locations on disk, and the root pointer is atomically updated. The old pages become free space.',
                    },
                    {
                      title: 'Crash Recovery',
                      desc: 'On crash, the engine loads the last checkpoint (a consistent snapshot) and replays WAL entries written after that checkpoint. Since the WAL is sequential and idempotent, replay is fast -- typically under 5 seconds even for large datasets. This is why the system recovers in seconds, not the minutes required by traditional fsync-every-write approaches.',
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
                  Compression Strategies
                </h3>
                <p>
                  Compression is not optional at petabyte scale -- it directly impacts storage cost and I/O
                  throughput. WiredTiger supports multiple compression algorithms applied at the B-tree page level:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Compression Ratio</th>
                        <th>Speed</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snappy (default)</td>
                        <td>1.5-2x</td>
                        <td style={{ color: '#10b981' }}>Very fast (250 MB/s compress, 500 MB/s decompress)</td>
                        <td>General purpose. Best trade-off between compression and CPU. Used for data pages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Zlib</td>
                        <td>3-5x</td>
                        <td style={{ color: '#f59e0b' }}>Medium (50 MB/s compress)</td>
                        <td>Cold data or archival. Higher CPU cost but significant storage savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Zstd</td>
                        <td>2.5-4x</td>
                        <td style={{ color: '#10b981' }}>Fast (150 MB/s compress)</td>
                        <td>Modern alternative to Zlib. Better ratio than Snappy, faster than Zlib. MongoDB 4.2+ default for collections.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prefix Compression</td>
                        <td>2-10x for indexes</td>
                        <td style={{ color: '#10b981' }}>Very fast (prefix stripping)</td>
                        <td>Index pages specifically. Keys sharing common prefixes (e.g., "user_email:john@") benefit enormously.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Compression Impact at Scale</strong>
                    <br />
                    With Zstd compression at 3x ratio, our 1PB dataset requires only ~333TB of raw disk. With
                    3x replication, that is ~1PB total instead of 3PB uncompressed. At $0.10/GB/month for NVMe
                    SSDs, this saves approximately $200,000 per month. Compression also improves read throughput
                    because less data needs to be read from disk -- the CPU cost of decompression is almost always
                    cheaper than the I/O cost of reading uncompressed data.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INDEXING STRATEGIES ============ */}
          <section id="indexing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128269;</span>
                  Indexing Strategies
                </h2>
                <p>
                  Indexes are the single most important factor in query performance. Without an appropriate
                  index, every query becomes a full collection scan -- reading every document in the collection.
                  At 5 billion documents, a collection scan takes minutes. With the right index, the same
                  query completes in microseconds.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Index Types and When to Use Each
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Index Type</th>
                        <th>Structure</th>
                        <th>Use Case</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Field</td>
                        <td>B-tree on one field</td>
                        <td>Equality and range queries on a single field</td>
                        <td><code>{"{ email: 1 }"}</code> -- find user by email</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compound</td>
                        <td>B-tree on ordered tuple of fields</td>
                        <td>Queries filtering on multiple fields. Field order matters (ESR rule)</td>
                        <td><code>{"{ status: 1, created_at: -1 }"}</code> -- find active orders sorted by date</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multikey</td>
                        <td>B-tree with one entry per array element</td>
                        <td>Querying into array fields</td>
                        <td><code>{"{ tags: 1 }"}</code> -- find documents where tags array contains "mongodb"</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text</td>
                        <td>Inverted index with stemming and tokenization</td>
                        <td>Full-text search across string fields</td>
                        <td><code>{"{ description: \"text\" }"}</code> -- search product descriptions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geospatial (2dsphere)</td>
                        <td>R-tree / S2 cell index</td>
                        <td>Proximity queries, "within radius" searches</td>
                        <td><code>{"{ location: \"2dsphere\" }"}</code> -- find restaurants near a point</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Wildcard</td>
                        <td>B-tree on dynamically discovered field paths</td>
                        <td>Schema-less workloads where any field might be queried</td>
                        <td><code>{"{ \"metadata.$**\": 1 }"}</code> -- index all subfields of metadata</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hashed</td>
                        <td>B-tree on hash of field value</td>
                        <td>Equality-only queries, hash-based shard keys</td>
                        <td><code>{"{ user_id: \"hashed\" }"}</code> -- even distribution for sharding</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The ESR Rule for Compound Indexes
                </h3>
                <p>
                  The <strong>ESR (Equality, Sort, Range)</strong> rule determines the optimal field order
                  in a compound index. Getting the order wrong can result in 10-100x slower queries:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'E - Equality Fields First',
                      desc: 'Fields tested with exact equality (status = "active") go first. These narrow the search space maximally because the B-tree can jump directly to the matching subtree.',
                    },
                    {
                      title: 'S - Sort Fields Second',
                      desc: 'Fields used in the sort clause (ORDER BY created_at DESC) go next. If the sort order matches the index order, no in-memory sort is needed -- the documents come out pre-sorted from the index scan.',
                    },
                    {
                      title: 'R - Range Fields Last',
                      desc: 'Fields tested with range predicates (price > 100 AND price < 500) go last. Range scans break the index ordering for subsequent fields, so they must be positioned where they cause the least damage.',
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

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Index Design Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Query: Find active orders over $100, sorted by date
db.orders.find({
  status: "active",      // Equality
  total: { $gt: 100 }    // Range
}).sort({ created_at: -1 }) // Sort

// GOOD index (ESR): { status: 1, created_at: -1, total: 1 }
// Equality first -> Sort second -> Range last
// B-tree jumps to status="active", scans in date order, filters by total
// Result: Index scan, no in-memory sort. Fast.

// BAD index: { total: 1, status: 1, created_at: -1 }
// Range first -> breaks ordering for subsequent fields
// Result: Full index scan + in-memory sort. 10-100x slower.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multikey Index Internals
                </h3>
                <p>
                  Multikey indexes are unique to document stores and critical for querying arrays. When a document
                  contains an array field, the index creates <strong>one B-tree entry per array element</strong>.
                  A document with a tags array of 10 elements generates 10 index entries pointing to the same document.
                </p>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Multikey Index Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Document
{
  "_id": 1,
  "title": "System Design Guide",
  "tags": ["mongodb", "distributed-systems", "databases"]
}

// Index { tags: 1 } creates three B-tree entries:
// "databases"           -> doc _id: 1
// "distributed-systems" -> doc _id: 1
// "mongodb"             -> doc _id: 1

// Query: db.articles.find({ tags: "mongodb" })
// B-tree lookup: O(log n) -- finds entry "mongodb" -> doc 1
// Without index: O(N) full collection scan checking every array`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Multikey Index Limitation</strong>
                    <br />
                    A compound index can have at most <strong>one multikey (array) field</strong>. If you try to
                    create an index on {"{"} tags: 1, categories: 1 {"}"} where both are arrays, the index would
                    need to create a Cartesian product of entries (10 tags x 5 categories = 50 entries per document).
                    This combinatorial explosion makes the index impractically large, so the database rejects it.
                    The workaround is to create two separate single-field multikey indexes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SHARDING ARCHITECTURE ============ */}
          <section id="sharding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128256;</span>
                  Sharding Architecture
                </h2>
                <p>
                  Sharding is the mechanism that transforms a single-node document store into a distributed
                  database capable of handling petabytes of data and millions of operations per second. The
                  sharding layer consists of three components: <strong>query routers (mongos)</strong>,{' '}
                  <strong>config servers</strong>, and <strong>shard replica sets</strong>.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Document Store Sharded Cluster Architecture</text>

                    {/* Client Layer */}
                    <rect x="350" y="50" width="200" height="44" rx="10" fill="#3b82f6" opacity="0.85" />
                    <text x="450" y="77" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Client Application</text>

                    {/* Arrow: Client -> mongos */}
                    <line x1="450" y1="94" x2="450" y2="130" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Query Router Layer */}
                    <rect x="150" y="130" width="600" height="55" rx="12" fill="rgba(99,102,241,0.08)" stroke="#6366f1" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="170" y="148" fill="#a5b4fc" fontSize="10" fontWeight="600">QUERY ROUTER LAYER</text>
                    <rect x="180" y="152" width="140" height="28" rx="6" fill="#6366f1" opacity="0.75" />
                    <text x="250" y="171" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">mongos Router 1</text>
                    <rect x="380" y="152" width="140" height="28" rx="6" fill="#6366f1" opacity="0.75" />
                    <text x="450" y="171" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">mongos Router 2</text>
                    <rect x="580" y="152" width="140" height="28" rx="6" fill="#6366f1" opacity="0.75" />
                    <text x="650" y="171" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">mongos Router N</text>

                    {/* Arrow: mongos -> Config Servers */}
                    <line x1="450" y1="185" x2="450" y2="220" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowYellow)" />
                    <text x="460" y="208" fill="#fbbf24" fontSize="9" fontWeight="500">metadata</text>

                    {/* Config Servers */}
                    <rect x="300" y="220" width="300" height="50" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="320" y="238" fill="#fbbf24" fontSize="10" fontWeight="600">CONFIG SERVER REPLICA SET</text>
                    <rect x="320" y="246" width="80" height="20" rx="4" fill="#f59e0b" opacity="0.6" />
                    <text x="360" y="260" textAnchor="middle" fill="#fff" fontSize="9">Config 1</text>
                    <rect x="410" y="246" width="80" height="20" rx="4" fill="#f59e0b" opacity="0.6" />
                    <text x="450" y="260" textAnchor="middle" fill="#fff" fontSize="9">Config 2</text>
                    <rect x="500" y="246" width="80" height="20" rx="4" fill="#f59e0b" opacity="0.6" />
                    <text x="540" y="260" textAnchor="middle" fill="#fff" fontSize="9">Config 3</text>

                    {/* Arrows: mongos -> Shards */}
                    <line x1="250" y1="185" x2="150" y2="330" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="450" y1="270" x2="450" y2="330" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="650" y1="185" x2="750" y2="330" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Shard 1 */}
                    <rect x="50" y="330" width="220" height="160" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" />
                    <text x="70" y="350" fill="#34d399" fontSize="10" fontWeight="600">SHARD 1 REPLICA SET</text>
                    <rect x="75" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.8" />
                    <text x="115" y="376" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Primary</text>
                    <text x="115" y="389" textAnchor="middle" fill="#d1fae5" fontSize="8">reads + writes</text>
                    <rect x="170" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="210" y="381" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    <rect x="75" y="405" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="115" y="426" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    {/* Oplog arrow */}
                    <path d="M155,377 L170,377" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <path d="M135,395 L135,405" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <text x="175" y="430" fill="#6ee7b7" fontSize="8" fontStyle="italic">oplog replication</text>
                    {/* Storage Engine */}
                    <rect x="75" y="450" width="175" height="30" rx="5" fill="rgba(99,102,241,0.15)" stroke="#818cf8" strokeWidth="0.5" />
                    <text x="162" y="469" textAnchor="middle" fill="#a5b4fc" fontSize="9">WiredTiger Storage Engine</text>

                    {/* Shard 2 */}
                    <rect x="340" y="330" width="220" height="160" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" />
                    <text x="360" y="350" fill="#34d399" fontSize="10" fontWeight="600">SHARD 2 REPLICA SET</text>
                    <rect x="365" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.8" />
                    <text x="405" y="376" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Primary</text>
                    <text x="405" y="389" textAnchor="middle" fill="#d1fae5" fontSize="8">reads + writes</text>
                    <rect x="460" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="500" y="381" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    <rect x="365" y="405" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="405" y="426" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    <path d="M445,377 L460,377" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <path d="M425,395 L425,405" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <text x="465" y="430" fill="#6ee7b7" fontSize="8" fontStyle="italic">oplog replication</text>
                    <rect x="365" y="450" width="175" height="30" rx="5" fill="rgba(99,102,241,0.15)" stroke="#818cf8" strokeWidth="0.5" />
                    <text x="452" y="469" textAnchor="middle" fill="#a5b4fc" fontSize="9">WiredTiger Storage Engine</text>

                    {/* Shard 3 */}
                    <rect x="630" y="330" width="220" height="160" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" />
                    <text x="650" y="350" fill="#34d399" fontSize="10" fontWeight="600">SHARD N REPLICA SET</text>
                    <rect x="655" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.8" />
                    <text x="695" y="376" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Primary</text>
                    <text x="695" y="389" textAnchor="middle" fill="#d1fae5" fontSize="8">reads + writes</text>
                    <rect x="750" y="360" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="790" y="381" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    <rect x="655" y="405" width="80" height="35" rx="6" fill="#10b981" opacity="0.45" />
                    <text x="695" y="426" textAnchor="middle" fill="#fff" fontSize="10">Secondary</text>
                    <path d="M735,377 L750,377" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <path d="M715,395 L715,405" stroke="#6ee7b7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                    <text x="755" y="430" fill="#6ee7b7" fontSize="8" fontStyle="italic">oplog replication</text>
                    <rect x="655" y="450" width="175" height="30" rx="5" fill="rgba(99,102,241,0.15)" stroke="#818cf8" strokeWidth="0.5" />
                    <text x="742" y="469" textAnchor="middle" fill="#a5b4fc" fontSize="9">WiredTiger Storage Engine</text>

                    {/* Balancer */}
                    <rect x="310" y="520" width="280" height="40" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1" />
                    <text x="450" y="545" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Chunk Balancer (background process)</text>
                    <line x1="350" y1="520" x2="160" y2="490" stroke="#f87171" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowRed)" />
                    <line x1="450" y1="520" x2="450" y2="490" stroke="#f87171" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowRed)" />
                    <line x1="550" y1="520" x2="740" y2="490" stroke="#f87171" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowRed)" />

                    {/* Index indicators */}
                    <rect x="70" y="570" width="120" height="28" rx="5" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="0.5" />
                    <text x="130" y="588" textAnchor="middle" fill="#c084fc" fontSize="9">B-Tree Indexes</text>
                    <rect x="210" y="570" width="120" height="28" rx="5" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="0.5" />
                    <text x="270" y="588" textAnchor="middle" fill="#c084fc" fontSize="9">Text Indexes</text>
                    <rect x="350" y="570" width="120" height="28" rx="5" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="0.5" />
                    <text x="410" y="588" textAnchor="middle" fill="#c084fc" fontSize="9">Geo Indexes</text>
                    <rect x="490" y="570" width="120" height="28" rx="5" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="0.5" />
                    <text x="550" y="588" textAnchor="middle" fill="#c084fc" fontSize="9">Wildcard Indexes</text>
                    <rect x="630" y="570" width="120" height="28" rx="5" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="0.5" />
                    <text x="690" y="588" textAnchor="middle" fill="#c084fc" fontSize="9">Hashed Indexes</text>

                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto">
                        <path d="M0,0 L8,4 L0,8" fill="none" stroke="#60a5fa" strokeWidth="1.5" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto">
                        <path d="M0,0 L8,4 L0,8" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6" fill="none" stroke="#6ee7b7" strokeWidth="1" />
                      </marker>
                      <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
                        <path d="M0,0 L6,3 L0,6" fill="none" stroke="#f87171" strokeWidth="1" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Range Sharding vs. Hash Sharding
                </h3>
                <p>
                  The shard key determines how documents are distributed across shards. This is the most
                  consequential decision in the entire distributed design, because <strong>a bad shard key
                  cannot be changed without rebuilding the entire cluster</strong>.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Range Sharding</th>
                        <th>Hash Sharding</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distribution</td>
                        <td>Documents with adjacent key values on same shard</td>
                        <td>Documents uniformly distributed by hash of key value</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Range Queries</td>
                        <td style={{ color: '#10b981' }}>Efficient -- targeted to 1-2 shards</td>
                        <td style={{ color: '#ef4444' }}>Scatter-gather -- must hit all shards</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Distribution</td>
                        <td style={{ color: '#ef4444' }}>Can create hot spots (monotonic keys like timestamp)</td>
                        <td style={{ color: '#10b981' }}>Even distribution regardless of key pattern</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Spot Risk</td>
                        <td style={{ color: '#ef4444' }}>High -- if shard key is monotonically increasing (ObjectId, timestamp)</td>
                        <td style={{ color: '#10b981' }}>Low -- hash function distributes evenly</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Time-series data where range queries are common (logs, events)</td>
                        <td>High-cardinality fields where even write distribution matters (user_id)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Shard Key Selection Criteria
                </h3>
                <p>
                  Choosing the right shard key requires evaluating four properties. A good shard key scores
                  well on all four:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '&#128202;',
                      title: 'High Cardinality',
                      desc: 'The shard key must have many distinct values (millions+). A field like "status" with 3 values ("active", "pending", "closed") limits you to 3 chunks maximum. A field like "user_id" with millions of values allows fine-grained distribution.',
                    },
                    {
                      icon: '&#128200;',
                      title: 'Low Frequency',
                      desc: 'No single shard key value should appear in a huge percentage of documents. If 80% of documents have country="US", that value becomes a "jumbo chunk" that cannot be split further, creating a permanent hot spot.',
                    },
                    {
                      icon: '&#128260;',
                      title: 'Non-Monotonic',
                      desc: 'Avoid keys that increase monotonically (ObjectId, timestamp, auto-increment). All new inserts would go to the shard owning the highest range, creating a write hot spot. Use a hashed version or a compound key with a random prefix.',
                    },
                    {
                      icon: '&#127919;',
                      title: 'Query Isolation',
                      desc: 'The shard key should appear in most queries so that the router can target a single shard. If queries rarely include the shard key, every query becomes a scatter-gather across all shards, negating the benefits of sharding.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Chunk Splitting and the Balancer
                </h3>
                <p>
                  Data in a sharded collection is divided into <strong>chunks</strong>, each covering a
                  contiguous range of shard key values. The default chunk size is <strong>128MB</strong>.
                  When a chunk exceeds this size, it is automatically split into two smaller chunks.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Chunk Grows Beyond Threshold',
                      desc: 'As documents are inserted, a chunk accumulates data. When its size exceeds 128MB (configurable), the mongos router triggers a split operation. The split is a metadata-only operation -- no data is moved. The config server records the new chunk boundaries.',
                    },
                    {
                      title: 'Balancer Detects Imbalance',
                      desc: 'The balancer runs as a background process on the config server primary. It periodically checks chunk distribution across shards. If any shard has 2+ more chunks than the least-loaded shard, the balancer initiates a migration.',
                    },
                    {
                      title: 'Chunk Migration',
                      desc: 'The balancer instructs the source shard to copy the chunk\'s documents to the destination shard. During migration, reads and writes continue on the source (no downtime). Once the copy is complete, the config server atomically updates the chunk ownership. The source shard cleans up the copied documents.',
                    },
                    {
                      title: 'Jumbo Chunk Handling',
                      desc: 'If a chunk contains too many documents with the same shard key value, it cannot be split further (the split point must be between distinct values). These "jumbo chunks" are flagged and the balancer avoids moving them. This is why high cardinality in the shard key is critical.',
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
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Query Routing: Targeted vs. Scatter-Gather</strong>
                    <br />
                    When a query includes the shard key, the mongos router consults the config server's chunk
                    map to determine exactly which shard(s) hold the matching data. This is a <strong>targeted
                    query</strong> -- it hits one shard, which is O(1) in terms of shard count.
                    <br /><br />
                    When a query does NOT include the shard key, the router must send the query to ALL shards
                    and merge the results. This is a <strong>scatter-gather query</strong> -- it is O(N) in
                    shard count. At 100 shards, a scatter-gather is 100x the network cost of a targeted query.
                    This is why shard key selection is the most critical decision: it determines whether your
                    most common queries are O(1) or O(N).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REPLICATION & CONSISTENCY ============ */}
          <section id="replication">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128259;</span>
                  Replication and Consistency
                </h2>
                <p>
                  Replication serves two purposes: <strong>fault tolerance</strong> (if a node fails, the data
                  survives on other nodes) and <strong>read scaling</strong> (reads can be distributed across
                  replicas). Our document store uses <strong>replica sets</strong> -- groups of nodes that
                  maintain identical copies of data, with one elected primary and multiple secondaries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Replica Set Architecture
                </h3>
                <p>
                  A replica set consists of a <strong>primary</strong> node that accepts all writes and
                  multiple <strong>secondary</strong> nodes that replicate data from the primary via the
                  <strong> oplog</strong> (operations log). If the primary fails, the secondaries hold an
                  election to choose a new primary. This happens automatically in 10-12 seconds.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Write to Primary',
                      desc: 'All write operations (insert, update, delete) are directed to the primary. The primary applies the operation to its local data and appends a record to its oplog -- a capped collection that stores a sequential log of all data-modifying operations.',
                    },
                    {
                      title: 'Oplog Replication',
                      desc: 'Each secondary continuously tails the primary\'s oplog using a long-polling cursor. When new entries appear, the secondary fetches them and applies them to its own data in the same order. This is an asynchronous process -- secondaries are typically 0-100ms behind the primary.',
                    },
                    {
                      title: 'Heartbeat and Election',
                      desc: 'Every 2 seconds, each member sends a heartbeat to every other member. If the primary does not respond to heartbeats for 10 seconds (electionTimeoutMillis), the secondaries initiate an election. The secondary with the most recent oplog entry (highest optime) is elected as the new primary.',
                    },
                    {
                      title: 'Rollback on Failover',
                      desc: 'If the old primary had writes that were not replicated to any secondary before it failed, those writes are "rolled back" when the old primary rejoins the set. The rolled-back operations are saved to a special collection for manual recovery. This is why write concern "majority" is recommended for critical data.',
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
                  Write Concern: Tunable Durability
                </h3>
                <p>
                  Write concern controls how many replica set members must acknowledge a write before the
                  database considers it successful. This is the primary mechanism for trading latency for
                  durability:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Write Concern</th>
                        <th>Behavior</th>
                        <th>Latency</th>
                        <th>Durability</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>w: 0</td>
                        <td>Fire-and-forget. No acknowledgment.</td>
                        <td style={{ color: '#10b981' }}>Fastest (~0.1ms)</td>
                        <td style={{ color: '#ef4444' }}>None -- writes can be lost</td>
                        <td>Logging, metrics, telemetry</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>w: 1 (default)</td>
                        <td>Primary acknowledges after writing to memory.</td>
                        <td style={{ color: '#10b981' }}>Fast (~1ms)</td>
                        <td style={{ color: '#f59e0b' }}>Medium -- lost if primary crashes before replicating</td>
                        <td>General purpose, non-critical data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>w: "majority"</td>
                        <td>Majority of members (2 of 3) acknowledge.</td>
                        <td style={{ color: '#f59e0b' }}>Moderate (~5-20ms)</td>
                        <td style={{ color: '#10b981' }}>High -- survives any single node failure</td>
                        <td>Financial data, user accounts, orders</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>w: 3, j: true</td>
                        <td>All 3 members acknowledge + journal synced to disk.</td>
                        <td style={{ color: '#ef4444' }}>Slowest (~50-100ms)</td>
                        <td style={{ color: '#10b981' }}>Maximum -- survives any two node failures</td>
                        <td>Regulatory compliance, audit logs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Read Preference: Where to Read From
                </h3>
                <p>
                  Read preference determines which replica set member serves read operations. This is the
                  mechanism for trading consistency for latency and read throughput:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Read Preference</th>
                        <th>Reads From</th>
                        <th>Consistency</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>primary (default)</td>
                        <td>Always primary</td>
                        <td style={{ color: '#10b981' }}>Strong -- always reads latest data</td>
                        <td>Reads that must see the most recent write (e.g., "read your own writes")</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>primaryPreferred</td>
                        <td>Primary if available, else secondary</td>
                        <td style={{ color: '#f59e0b' }}>Usually strong</td>
                        <td>Default for apps that prefer strong consistency but tolerate stale reads during failover</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>secondary</td>
                        <td>Always secondary</td>
                        <td style={{ color: '#ef4444' }}>Eventual -- may be 0-100ms behind primary</td>
                        <td>Analytics, reporting, dashboards where staleness is acceptable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>nearest</td>
                        <td>Member with lowest network latency</td>
                        <td style={{ color: '#ef4444' }}>Eventual</td>
                        <td>Geographically distributed apps where latency matters more than freshness</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Replication Lag: The Hidden Performance Killer</strong>
                    <br />
                    Replication lag is the time between a write being applied on the primary and being
                    applied on a secondary. Under normal conditions, lag is 0-100ms. But under heavy write
                    load or network congestion, lag can spike to seconds or even minutes. This has three
                    consequences:
                    <br /><br />
                    (1) Reads from secondaries return stale data. A user who just updated their profile and
                    immediately reads it from a secondary will see the old version -- a confusing experience.
                    <br /><br />
                    (2) If lag exceeds the oplog window (the oplog is a fixed-size capped collection), the
                    secondary falls too far behind and requires a full resync -- copying the entire dataset
                    from scratch, which can take hours for large collections.
                    <br /><br />
                    (3) Write concern "majority" latency increases because the primary must wait for the
                    lagging secondary to catch up before acknowledging.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Monitoring Replication Lag</strong>
                    <br />
                    In production, replication lag should be monitored using{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> and visualized in{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip>. The key metric is
                    <code> rs.status().members[n].optimeDate</code> compared to the primary's optime. Alert
                    if lag exceeds 10 seconds. The root cause is usually one of: (a) the secondary's disk I/O
                    is saturated, (b) the network between primary and secondary is congested, or (c) a long-running
                    index build is blocking the applier thread.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AGGREGATION & QUERY OPTIMIZATION ============ */}
          <section id="aggregation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#9881;&#65039;</span>
                  Aggregation Framework and Query Optimization
                </h2>
                <p>
                  The aggregation framework is the document store's equivalent of SQL's GROUP BY, JOIN, and
                  window functions. It processes documents through a <strong>pipeline</strong> of stages, where
                  each stage transforms the document stream before passing it to the next stage.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Aggregation Pipeline Stages
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Purpose</th>
                        <th>SQL Equivalent</th>
                        <th>Performance Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$match</td>
                        <td>Filter documents by predicate</td>
                        <td>WHERE</td>
                        <td style={{ color: '#10b981' }}>Uses indexes. Place early in pipeline to reduce data volume.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$project / $addFields</td>
                        <td>Reshape documents, add computed fields</td>
                        <td>SELECT column AS alias</td>
                        <td>Reduces document size, lowering memory usage for subsequent stages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$group</td>
                        <td>Group by key and compute aggregates (sum, avg, count)</td>
                        <td>GROUP BY</td>
                        <td style={{ color: '#f59e0b' }}>Memory-intensive. Limited to 100MB RAM per stage (use allowDiskUse for larger datasets).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$sort</td>
                        <td>Order documents</td>
                        <td>ORDER BY</td>
                        <td style={{ color: '#f59e0b' }}>If not backed by index, requires in-memory sort (100MB limit applies).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$lookup</td>
                        <td>Left outer join with another collection</td>
                        <td>LEFT JOIN</td>
                        <td style={{ color: '#ef4444' }}>Cannot use sharded collection as "from" target. Requires index on join field for performance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$unwind</td>
                        <td>Deconstruct array field into one document per element</td>
                        <td>UNNEST / LATERAL</td>
                        <td style={{ color: '#f59e0b' }}>Can explode document count. An array of 1000 elements creates 1000 documents.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>$facet</td>
                        <td>Run multiple sub-pipelines in parallel on the same input</td>
                        <td>Multiple queries in one</td>
                        <td style={{ color: '#10b981' }}>Efficient for dashboards that need multiple aggregations from the same data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Aggregation Pipeline Example
                </h3>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">MongoDB Aggregation Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Find top 10 products by revenue in the last 30 days
db.orders.aggregate([
  // Stage 1: Filter to recent orders (uses index on created_at)
  { $match: {
    created_at: { $gte: ISODate("2026-01-17T00:00:00Z") },
    status: "completed"
  }},

  // Stage 2: Unwind items array (1 doc per line item)
  { $unwind: "$items" },

  // Stage 3: Group by product, compute revenue
  { $group: {
    _id: "$items.product_id",
    total_revenue: { $sum: {
      $multiply: ["$items.price", "$items.quantity"]
    }},
    total_units: { $sum: "$items.quantity" },
    order_count: { $sum: 1 }
  }},

  // Stage 4: Sort by revenue descending
  { $sort: { total_revenue: -1 } },

  // Stage 5: Limit to top 10
  { $limit: 10 },

  // Stage 6: Join with products collection for names
  { $lookup: {
    from: "products",
    localField: "_id",
    foreignField: "_id",
    as: "product"
  }},

  // Stage 7: Reshape final output
  { $project: {
    product_name: { $arrayElemAt: ["$product.name", 0] },
    total_revenue: 1,
    total_units: 1,
    order_count: 1
  }}
])`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Optimizer: Explain Plans and Index Selection
                </h3>
                <p>
                  The query optimizer is responsible for choosing the best execution plan for each query.
                  When a query is first executed, the optimizer generates multiple candidate plans (one per
                  usable index) and runs them simultaneously in a race. The plan that returns the first
                  batch of results fastest wins, and the winning plan is cached for future queries with
                  the same shape.
                </p>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Query Explain Output</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`db.orders.find({
  status: "active",
  total: { $gt: 100 }
}).sort({ created_at: -1 }).explain("executionStats")

// Key fields to examine:
{
  "queryPlanner": {
    "winningPlan": {
      "stage": "FETCH",
      "inputStage": {
        "stage": "IXSCAN",                    // Good: using index
        "indexName": "status_1_created_at_-1", // Which index
        "direction": "forward",
        "indexBounds": {
          "status": ["[\"active\", \"active\"]"],
          "created_at": ["[MaxKey, MinKey]"]
        }
      }
    }
  },
  "executionStats": {
    "totalDocsExamined": 150,     // How many docs fetched from storage
    "totalKeysExamined": 150,     // How many index entries scanned
    "nReturned": 42,              // How many results returned
    // Ratio: keysExamined/nReturned should be close to 1
    // Here it's 3.6 -- index covers query but total filter is post-index
    "executionTimeMillis": 2      // Total time: 2ms. Acceptable.
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Aggregation Pipeline Performance Pitfalls</strong>
                    <br />
                    (1) <strong>$match must be first.</strong> If $match is not the first stage, or if it comes
                    after a stage that modifies documents (like $project that removes the indexed field), the
                    pipeline cannot use indexes. Every document in the collection will be scanned.
                    <br /><br />
                    (2) <strong>100MB memory limit per stage.</strong> Stages like $group and $sort are limited
                    to 100MB of RAM. For larger datasets, you must set allowDiskUse: true, which spills to disk
                    and can be 10-100x slower.
                    <br /><br />
                    (3) <strong>$lookup on sharded collections.</strong> The $lookup stage cannot use a sharded
                    collection as the "from" target. If you need to join two sharded collections, you must
                    restructure your data model (embed instead of reference) or use application-level joins.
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
                  <span className="content-section__title-icon">&#127959;&#65039;</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have covered each component in depth, let us see how they fit together. The
                  architecture follows a three-tier model: <strong>routing tier</strong> (mongos),{' '}
                  <strong>metadata tier</strong> (config servers), and <strong>storage tier</strong>{' '}
                  (shard replica sets). Each tier scales independently.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Driver',
                      desc: 'The official driver (available in every major language) handles connection pooling, automatic retry on transient failures, server selection (choosing which mongos or replica set member to talk to), and BSON serialization. The driver is topology-aware: it monitors the cluster state via periodic heartbeats and routes operations to the correct node without application-level logic.',
                    },
                    {
                      title: 'Query Router (mongos)',
                      desc: 'Stateless processes that route operations to the correct shard(s). Because they are stateless, you can run as many as needed behind a load balancer. Each mongos caches a copy of the config server\'s chunk map in memory. When a query includes the shard key, mongos routes to the specific shard (targeted query). Otherwise, it broadcasts to all shards (scatter-gather). The mongos also merges results from multiple shards (sort-merge for sorted queries, simple concatenation otherwise).',
                    },
                    {
                      title: 'Config Servers (Replica Set)',
                      desc: 'Store the cluster metadata: which chunks exist, which shard owns each chunk, the shard key for each collection, and the cluster topology. Config servers run as a 3-member replica set for fault tolerance. All metadata operations use write concern "majority" to ensure consistency. If all config servers are down, the cluster becomes read-only (existing cached routes still work, but no new chunks can be created or migrated).',
                    },
                    {
                      title: 'Shard Replica Sets',
                      desc: 'Each shard is a replica set (typically 3 members: 1 primary + 2 secondaries). The primary handles all writes and serves reads at the "primary" read preference. Secondaries replicate from the primary via the oplog and can serve reads at "secondary" or "nearest" read preference. Each shard runs its own WiredTiger storage engine instance with its own B-tree indexes.',
                    },
                    {
                      title: 'Storage Engine (WiredTiger)',
                      desc: 'The bottom layer on each shard member. Manages B-tree indexes, document storage, WAL journaling, compression, MVCC concurrency control, and checkpoint management. WiredTiger provides document-level concurrency: two writes to different documents in the same collection do not block each other. This is critical for high-throughput workloads.',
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
                  End-to-End Query Lifecycle
                </h3>
                <p>
                  Let us trace a targeted query through the entire system to see how all components
                  work together:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'T+0ms: Application Sends Query',
                      desc: 'Application calls db.orders.find({ customer_id: "C123", status: "shipped" }). The driver serializes this to BSON and sends it to a mongos router via the connection pool.',
                    },
                    {
                      title: 'T+0.1ms: mongos Determines Target Shard',
                      desc: 'The shard key is customer_id. mongos looks up the chunk map (cached in memory) and finds that customer_id "C123" falls in the range ["C100", "C200"), which is owned by Shard 2. This is a targeted query -- only Shard 2 is contacted.',
                    },
                    {
                      title: 'T+0.5ms: Shard 2 Primary Receives Query',
                      desc: 'The query arrives at Shard 2\'s primary. The query planner identifies a compound index { customer_id: 1, status: 1 } that covers both filter fields. An index scan (IXSCAN) is chosen over a collection scan.',
                    },
                    {
                      title: 'T+1ms: Index Scan and Document Fetch',
                      desc: 'WiredTiger traverses the B-tree index: root -> internal node -> leaf node containing the matching entries. Each entry points to a document on a data page. WiredTiger fetches the data pages (from cache if hot, from disk if cold). For a warm cache, this takes microseconds.',
                    },
                    {
                      title: 'T+2ms: Results Returned to Client',
                      desc: 'The matching documents are serialized as BSON, sent back through mongos to the driver, deserialized to the application\'s native format (e.g., Python dict, Java POJO). Total round-trip: approximately 2ms for an indexed, targeted query on warm cache.',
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
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Caching with Redis</strong>
                    <br />
                    For workloads with extremely hot data (e.g., user sessions, product catalogs viewed
                    thousands of times per second), a <TechTooltip techId="redis">Redis</TechTooltip> cache
                    layer in front of the document store can reduce read latency from ~2ms to ~0.1ms and
                    offload 90%+ of reads from the database. The cache-aside pattern works well: read from
                    Redis first; on cache miss, read from MongoDB and populate Redis. Invalidation is handled
                    via TTL (time-to-live) or by listening to MongoDB's change streams.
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
                  <span className="content-section__title-icon">&#128293;</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system -- they anticipate where it will break.
                  Here are the most likely bottlenecks in a distributed document store and how to address
                  each one. Interviewers often ask: "What would fail first if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Shard (Write Skew)</td>
                        <td>Monotonically increasing shard key (timestamp, ObjectId) routes all inserts to the shard owning the highest range</td>
                        <td>Use hashed shard key or compound key with random prefix. Consider zone-based sharding for time-series data.</td>
                        <td>One shard at 100% CPU while others idle. Insert latency degrades 10-100x. Effectively a single-node database.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Memory Exhaustion</td>
                        <td>Total index size exceeds available RAM. WiredTiger cache evictions cause disk reads for every index lookup.</td>
                        <td>Add more shards to reduce per-shard index size. Drop unused indexes. Use partial indexes (index only matching documents).</td>
                        <td>Read latency jumps from microseconds to milliseconds (100x). p99 latency exceeds SLA.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scatter-Gather Query Storm</td>
                        <td>Queries missing the shard key are broadcast to all shards. At 100 shards, each query generates 100 sub-queries.</td>
                        <td>Ensure the shard key is present in the most frequent queries. Add compound indexes that include the shard key. Use read replicas to absorb load.</td>
                        <td>All shards saturated with scatter-gather queries. Cluster-wide latency spike.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication Lag Cascade</td>
                        <td>Heavy write load causes secondaries to fall behind. Write concern "majority" blocks until secondaries catch up, slowing primaries.</td>
                        <td>Monitor oplog window size. Scale up secondary hardware. Consider reducing write concern for non-critical operations.</td>
                        <td>Write latency increases progressively. If lag exceeds oplog window, full resync required (hours of downtime for that replica).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunk Migration Overhead</td>
                        <td>Balancer moving chunks between shards consumes network bandwidth and disk I/O, competing with production queries.</td>
                        <td>Schedule balancer during off-peak hours. Limit concurrent migrations. Use pre-split chunks for predictable workloads.</td>
                        <td>Production query latency spikes during migration windows. Worst case: migration fails mid-way, leaving orphaned documents.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connection Pool Exhaustion</td>
                        <td>Each mongos maintains connections to every shard. At 50 mongos x 100 shards x 3 replicas = 15,000 connections per shard member.</td>
                        <td>Tune maxPoolSize in driver. Use fewer, more powerful mongos instances. Set connection timeouts to reclaim idle connections.</td>
                        <td>"Too many open connections" errors. New operations queue behind connection limit, causing timeout cascades.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the hot shard problem demonstrates you have operated a sharded cluster
                    in production. Say: "The biggest risk in this design is shard key selection. A monotonically
                    increasing key like ObjectId would route all inserts to a single shard. Here is how I would
                    detect and mitigate this..." This instantly signals senior-level thinking and operational
                    experience.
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
                  <span className="content-section__title-icon">&#9878;&#65039;</span>
                  Trade-offs and Key Decisions
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making
                  the "right" choice -- it is being able to <strong>articulate what you are giving up and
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flexible Schema (No DDL)</td>
                        <td>Developers iterate fast, no ALTER TABLE migrations, heterogeneous documents coexist</td>
                        <td>No compile-time schema validation, potential for inconsistent data, application must handle missing fields</td>
                        <td>Modern applications change schemas weekly. Relational ALTER TABLE on a 1TB table can lock the table for hours. Schema validation can be added optionally via JSON Schema.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>B-Tree over LSM Tree</td>
                        <td>Predictable read latency, lower write amplification, better for mixed workloads</td>
                        <td>Slightly lower write throughput than LSM-based engines (RocksDB, LevelDB)</td>
                        <td>Most document store workloads are read-heavy or mixed. Pure write-optimized workloads (time-series, logs) are better served by specialized databases like InfluxDB or Cassandra.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Primary per Replica Set</td>
                        <td>Strong consistency for writes, no write-write conflicts, simpler programming model</td>
                        <td>All writes must go through one node, limiting write throughput per shard to ~20K ops/sec</td>
                        <td>Write throughput is scaled via sharding (more shards = more primaries). A multi-master approach (like Cassandra) allows more write throughput per shard but introduces conflict resolution complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tunable Write Concern</td>
                        <td>Each application can choose its own durability/latency trade-off</td>
                        <td>Complexity: developers must understand the implications. Incorrect write concern can cause data loss.</td>
                        <td>A one-size-fits-all approach wastes resources. Logging at w: "majority" is 50x slower than w: 0 for no benefit. Financial data at w: 0 risks data loss. Tunability serves both use cases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>16MB Document Size Limit</td>
                        <td>Prevents pathological cases: huge oplog entries, slow replication, B-tree page thrashing</td>
                        <td>Cannot store large files (images, videos) as single documents</td>
                        <td>Large binary data belongs in object storage (<TechTooltip techId="s3">S3</TechTooltip>), not a database. GridFS provides transparent chunking for files that must be stored in the database. The limit protects the system from abuse.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedded Data Model (Denormalization)</td>
                        <td>Single-document reads, atomic single-document writes, no joins needed</td>
                        <td>Data duplication, larger documents, harder to update shared data</td>
                        <td>At scale, a JOIN across sharded collections requires scatter-gather to every shard. Embedding avoids this entirely. Storage is cheap; cross-shard latency is not.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    A document store with replica sets is a <strong>CP system by default</strong> (Consistency
                    + Partition Tolerance). During a network partition, if the primary is isolated, the remaining
                    members elect a new primary. The old primary steps down and rejects writes. This preserves
                    consistency but sacrifices availability for the isolated primary's clients.
                    <br /><br />
                    However, with read preference set to "nearest" and write concern set to w: 1, the system
                    behaves more like an <strong>AP system</strong> -- reads from secondaries may return stale
                    data during partitions, and acknowledged writes may be lost if the primary crashes before
                    replicating. The CAP trade-off is not binary; it is a continuous spectrum controlled by
                    write concern and read preference settings.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Document Store vs. Relational Database: When to Choose Which</strong>
                    <br />
                    Choose a document store when: (1) Your schema evolves rapidly and varies across records.
                    (2) Your data is naturally hierarchical (orders with line items, users with addresses).
                    (3) You need horizontal scaling with automatic sharding. (4) Your access patterns are
                    primarily key-value or key-document lookups.
                    <br /><br />
                    Choose a relational database (<TechTooltip techId="postgresql">PostgreSQL</TechTooltip>)
                    when: (1) Your data has complex relationships requiring multi-table JOINs. (2) You need
                    ACID transactions spanning many tables. (3) Your schema is stable and well-understood.
                    (4) You need strong consistency by default without tuning.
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
                  <span className="content-section__title-icon">&#128218;</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"WiredTiger Storage Engine" -- MongoDB Official Documentation (architecture, checkpointing, concurrency)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) -- Chapters 3 (Storage Engines), 6 (Partitioning), 7 (Transactions)</li>
                  <li><span>3.</span>"MongoDB: The Definitive Guide" by Shannon Bradshaw, Eoin Brazil, and Kristina Chodorow (O'Reilly) -- Data modeling, indexing, and replication</li>
                  <li><span>4.</span>"The Bw-Tree: A B-tree for New Hardware Platforms" -- Microsoft Research (lock-free B-tree design used in modern storage engines)</li>
                  <li><span>5.</span>"Raft Consensus Algorithm" -- Diego Ongaro and John Ousterhout (Stanford) -- Foundation for replica set elections</li>
                  <li><span>6.</span>"System Design Interview Vol. 2" by Alex Xu -- Chapter on distributed databases</li>
                  <li><span>7.</span>"Architecture of a Database System" by Joseph M. Hellerstein, Michael Stonebraker, James Hamilton -- Foundational paper on database engine architecture</li>
                  <li><span>8.</span>"MongoDB Sharding: Best Practices" -- MongoDB Engineering Blog (shard key selection, balancer tuning)</li>
                  <li><span>9.</span>"LSM-based Storage Techniques: A Survey" -- ACM Computing Surveys (comparison of B-tree and LSM approaches)</li>
                  <li><span>10.</span>"Amazon DocumentDB: How It Differs from MongoDB" -- AWS Architecture Blog (alternative document store approaches)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'mongodb', name: 'MongoDB', icon: '&#127811;' },
                    { id: 'redis', name: 'Redis', icon: '&#9889;' },
                    { id: 'kafka', name: 'Kafka', icon: '&#128232;' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '&#128024;' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '&#128270;' },
                    { id: 'prometheus', name: 'Prometheus', icon: '&#128200;' },
                    { id: 'grafana', name: 'Grafana', icon: '&#128202;' },
                    { id: 's3', name: 'AWS S3', icon: '&#129700;' },
                    { id: 'grpc', name: 'gRPC', icon: '&#128640;' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }} dangerouslySetInnerHTML={{ __html: tech.icon }} />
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

export default DocumentStore;
