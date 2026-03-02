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
  { id: 'distributed-transactions', label: 'Distributed Transaction Protocol' },
  { id: 'range-sharding', label: 'Range-Based Sharding' },
  { id: 'sql-query-layer', label: 'SQL Query Layer' },
  { id: 'storage-engine', label: 'Storage Engine Design' },
  { id: 'consistency-isolation', label: 'Consistency & Isolation' },
  { id: 'geo-partitioning', label: 'Geo-Partitioning & Multi-Region' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DistributedSQLDatabase() {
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
            <h1 className="problem-detail__title">Design a Distributed SQL Database (like CockroachDB)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 CockroachDB, Google, Amazon, YugaByte, PingCAP</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--system-design">Architecture</span>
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
                    <span className="summary-box__item-value">Design a globally-distributed, horizontally-scalable relational database with full SQL support and serializable transactions</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Petabytes of data, millions of QPS, multi-region with sub-10ms reads</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Distributed transactions, consensus replication, range-based sharding, SQL optimization across nodes</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Raft consensus, MVCC, LSM trees, RocksDB, hybrid logical clocks, range-based partitioning</span>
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
                  A distributed SQL database is a relational database that spreads data across multiple machines
                  (and often multiple data centers) while presenting a single logical database to applications.
                  Unlike traditional single-node databases like <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>,
                  distributed SQL databases can scale horizontally by adding more nodes, survive entire data center
                  failures, and serve users globally with low latency.
                </p>
                <p>
                  Google Spanner (2012) was the first system to achieve global strong consistency with SQL semantics.
                  It introduced the concept of using synchronized atomic clocks (TrueTime) to order transactions
                  across continents. <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip> (2014) adapted these
                  ideas for commodity hardware, replacing TrueTime with Hybrid Logical Clocks (HLC). YugabyteDB and
                  TiDB (PingCAP) followed with their own approaches. Together, these systems represent a paradigm
                  shift: you no longer have to choose between SQL semantics and horizontal scalability.
                </p>
                <p>
                  This design problem tests your understanding of the deepest layers of database engineering:
                  consensus algorithms, transaction isolation, query optimization, storage engine internals,
                  and the physics of distributed systems. It is among the hardest system design problems because
                  every component interacts with every other component, and a mistake in one layer cascades
                  through the entire system.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is asked at database companies (CockroachDB, YugaByte, PingCAP) and infrastructure
                    teams at Google, Amazon, and Meta. The interviewer expects you to go deep on at least two
                    subsystems: typically distributed transactions and storage engine, or consensus and query execution.
                    Start broad, then drill into the areas where you have the most depth.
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
                  Designing a distributed database is not about memorizing CockroachDB internals. It is about
                  understanding <strong>why each design decision is necessary</strong> given the fundamental
                  constraints of distributed systems. Let us derive the architecture from first principles.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand What We Are Really Building
                </h3>
                <p>
                  Strip away the product name. A distributed SQL database must do four things simultaneously,
                  and the tension between them is what makes this problem hard:
                </p>
                <ul className="inline-list">
                  <li><strong>SQL semantics:</strong> Full relational model with JOINs, secondary indexes, constraints, and ACID transactions. Applications should not need to change their SQL to use a distributed database.</li>
                  <li><strong>Horizontal scalability:</strong> Adding a node should increase capacity linearly. Going from 3 nodes to 6 should roughly double throughput and storage.</li>
                  <li><strong>Strong consistency:</strong> After a transaction commits, every subsequent read must see that transaction, regardless of which node handles the read. No stale reads, no lost writes.</li>
                  <li><strong>Fault tolerance:</strong> The system must survive node failures, disk failures, and entire data center outages without data loss and with minimal downtime.</li>
                </ul>
                <p>
                  The fundamental tension: SQL semantics assume a single machine where all data is co-located
                  and a single lock manager coordinates concurrency. Distribution shatters both assumptions.
                  Data is split across nodes, and there is no global lock manager. Our design must recreate
                  the illusion of a single-machine database while running across hundreds of nodes.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When you frame the problem as a tension between four competing goals, the interviewer knows
                    you understand the fundamental difficulty. Most candidates just say &quot;it is a scalable
                    database.&quot; That misses the point entirely.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of a distributed database are equally hard. We rank them to know where
                  to spend our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Transactions</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Extremely Hard</td>
                        <td>Must coordinate writes across multiple nodes atomically. 2PC can block indefinitely. Need to combine with consensus for fault tolerance. Serializable isolation across distributed data is the hardest problem in database engineering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consensus Replication</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each data shard must be replicated via Raft or Paxos for fault tolerance. Managing thousands of consensus groups, leader election, log compaction, and snapshotting is enormously complex.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Query Execution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A single SQL query may need data from dozens of nodes. The optimizer must generate a distributed execution plan that minimizes network round trips while maintaining correctness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clock Synchronization</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Hard</td>
                        <td>Ordering events across machines requires some notion of global time. Physical clocks drift. Logical clocks do not capture real-time ordering. Hybrid approaches introduce commit-wait latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Engine</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Well-studied problem. LSM trees with RocksDB are the standard. The challenge is tuning compaction, managing MVCC garbage collection, and integrating with the replication layer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SQL Parser and Optimizer</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Parsing SQL is well-understood. The hard part is cost-based optimization that accounts for data distribution, network costs, and range locality.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Distributed transactions are the hardest problem. This is where
                  60% of the design discussion should focus. An interviewer at CockroachDB or Google will probe
                  deeply into how you coordinate writes across ranges without sacrificing consistency or availability.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the Layered Architecture
                </h3>
                <p>
                  The architecture of a distributed SQL database is dictated by a clean separation of concerns.
                  Each layer handles one aspect of the problem, and layers interact through well-defined interfaces:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'SQL Layer (Top)',
                      desc: 'Parses SQL, optimizes query plans, coordinates distributed execution. This layer makes the distributed system look like a single PostgreSQL instance to applications. It must understand data distribution to push computation to the nodes that hold the data.',
                    },
                    {
                      title: 'Transaction Layer (Middle)',
                      desc: 'Manages ACID transactions across multiple ranges. Implements MVCC for concurrency control, 2PC for atomic cross-range commits, and interacts with the clock subsystem for timestamp ordering. This is the brain of the database.',
                    },
                    {
                      title: 'Distribution Layer (Middle)',
                      desc: 'Manages range-based sharding, routing requests to the correct range, rebalancing data across nodes, and maintaining the range metadata catalog. Handles lease-based reads and write forwarding to Raft leaders.',
                    },
                    {
                      title: 'Replication Layer (Middle-Bottom)',
                      desc: 'Each range is a Raft group with 3-5 replicas. The replication layer handles leader election, log replication, snapshotting, and membership changes. It guarantees that committed writes survive node failures.',
                    },
                    {
                      title: 'Storage Layer (Bottom)',
                      desc: 'Each node uses a local storage engine (RocksDB/Pebble) based on LSM trees. Stores key-value pairs with MVCC timestamps. Handles compaction, compression, and disk I/O. This is the only layer that touches the physical disk.',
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
                    Many candidates try to design a distributed database by modifying PostgreSQL with sharding on top.
                    This approach fails because PostgreSQL assumes a single-node transaction manager, a single-node
                    buffer pool, and a single-node WAL. Retrofitting distribution onto a single-node design creates
                    fundamental correctness issues. A distributed SQL database must be designed from the ground up with
                    distribution as a first-class concern.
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
                  Before designing, we define what the system must and must not do. In an interview, spend 3-5
                  minutes on this. <strong>Requirements determine every downstream decision.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Full SQL support: SELECT, INSERT, UPDATE, DELETE, JOINs, subqueries, CTEs</li>
                      <li>ACID transactions spanning multiple rows and tables</li>
                      <li>Secondary indexes with automatic maintenance</li>
                      <li>Schema changes (ALTER TABLE) without downtime</li>
                      <li>Foreign keys, CHECK constraints, UNIQUE constraints</li>
                      <li>Wire-compatible with PostgreSQL protocol</li>
                      <li>Automatic sharding and rebalancing without manual intervention</li>
                      <li>Multi-region deployment with configurable data placement</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Serializable isolation (strongest ANSI level) by default</li>
                      <li>Survive loss of any single node without data loss (replication factor 3)</li>
                      <li>Survive loss of an entire data center (multi-AZ replication)</li>
                      <li>Read latency under 5ms for local reads (p99)</li>
                      <li>Write latency under 50ms for single-region commits (p99)</li>
                      <li>Linear horizontal scalability to petabytes</li>
                      <li>99.999% availability (5 minutes downtime per year)</li>
                      <li>Zero-downtime rolling upgrades</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape Everything</strong>
                    <br />
                    <strong>&quot;Serializable isolation by default&quot;</strong> -- This is the single most impactful
                    requirement. It means every transaction must behave as if it executed alone on the database,
                    even when thousands of transactions run concurrently across dozens of nodes. This requires
                    MVCC with timestamp ordering, which in turn requires synchronized clocks, which forces us
                    to use either TrueTime (Google) or Hybrid Logical Clocks (everyone else).
                    <br /><br />
                    <strong>&quot;Wire-compatible with PostgreSQL&quot;</strong> -- This means applications using any
                    PostgreSQL driver (psycopg2, JDBC, etc.) can connect without code changes. It constrains our
                    SQL dialect, error codes, and type system to match PostgreSQL. This is a massive adoption
                    advantage but a significant engineering burden.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core distributed database engine: storage, replication,
                    transactions, and query execution. We will not cover operational tooling (backup/restore,
                    monitoring dashboards), advanced features (change data capture, spatial indexes), or
                    cloud-specific integrations (managed service APIs).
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
                  These numbers are based on a production deployment serving a large-scale OLTP workload
                  (e.g., a global e-commerce platform or financial services application). The numbers
                  directly constrain our design choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50TB</div>
                    <div className="estimation-card__label">Total Data Size</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Queries Per Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K</div>
                    <div className="estimation-card__label">Write TXN/s</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5 Regions</div>
                    <div className="estimation-card__label">Global Deployment</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ranges (shards)</td>
                        <td>50TB / 512MB per range</td>
                        <td><code>~100,000</code></td>
                        <td>Each range is a Raft group. We need 100K concurrent Raft groups. This drives memory and CPU requirements per node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replicas</td>
                        <td>100K ranges x 3 replicas</td>
                        <td><code>300,000</code></td>
                        <td>Total storage = 50TB x 3 = 150TB. Each node stores a subset. With 50 nodes, each stores ~3TB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft Messages/s</td>
                        <td>100K TXN/s x 3 replicas x 2 msgs</td>
                        <td><code>~600K/s</code></td>
                        <td>Raft heartbeats, AppendEntries, and votes generate significant inter-node traffic. Needs efficient batching and coalescing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Nodes Required</td>
                        <td>500K QPS / ~15K QPS per node</td>
                        <td><code>~35-50 nodes</code></td>
                        <td>Each node handles ~15K QPS with SSDs. Horizontal scaling: doubling nodes roughly doubles capacity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Region Latency</td>
                        <td>US-East to EU-West RTT</td>
                        <td><code>~80ms</code></td>
                        <td>Cross-region transactions take at least 80ms for consensus. This is why geo-partitioning matters: keeping data near its users avoids this penalty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft Log Throughput</td>
                        <td>100K writes/s x 1KB avg</td>
                        <td><code>~100 MB/s</code></td>
                        <td>Raft log writes must be durable (fsync). NVMe SSDs sustain 500MB/s fsync writes, providing comfortable headroom.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MVCC Versions</td>
                        <td>100K writes/s x 300s GC window</td>
                        <td><code>~30M versions</code></td>
                        <td>Old MVCC versions must be garbage-collected. GC runs asynchronously and must not interfere with foreground queries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Latency is the Bottleneck, Not Throughput</strong>
                    Unlike social media systems where throughput is the primary concern, a distributed SQL
                    database is fundamentally <strong>latency-bound</strong>. Raft consensus adds at least one
                    network round trip per write. Cross-region writes add the speed-of-light penalty (80ms+).
                    Every design decision must minimize the number of network hops on the critical path.
                    This is why leaseholder locality, pipelining, and parallel commits are so important.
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
                  Here we trace the logical chain from problem to solution for each major subsystem.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Range-Based Sharding (not Hash)?',
                      desc: 'Constraint: SQL queries use range scans (WHERE price BETWEEN 10 AND 50, ORDER BY created_at). Hash-based sharding destroys key ordering — a range scan would need to contact every shard. Range-based sharding keeps adjacent keys on the same node, making range scans efficient (single-shard reads). The trade-off: potential hot spots on sequential inserts (e.g., auto-increment IDs). Mitigation: prefix keys with a hash of the table ID to spread writes.',
                    },
                    {
                      title: 'Why Raft Consensus (not Paxos)?',
                      desc: 'Constraint: Each range needs fault-tolerant replication. Paxos is the classic algorithm but is notoriously hard to implement correctly (the "Paxos Made Simple" paper is famously not simple). Raft was designed explicitly for understandability with equivalent safety guarantees. It has a clear leader election protocol, a simple log replication mechanism, and well-defined membership change semantics. CockroachDB, TiDB, and etcd all chose Raft.',
                    },
                    {
                      title: 'Why MVCC (not Lock-Based Concurrency)?',
                      desc: 'Constraint: Read-heavy workloads (4:1 read/write ratio) must not block on writes. Lock-based concurrency (2PL) would block readers while writers hold locks, killing read throughput. MVCC stores multiple versions of each row, indexed by timestamp. Readers see a consistent snapshot at their transaction\'s start time without blocking writers. Writers only conflict with other writers to the same key. This is why PostgreSQL, MySQL InnoDB, and all distributed SQL databases use MVCC.',
                    },
                    {
                      title: 'Why Hybrid Logical Clocks (not Physical Clocks)?',
                      desc: 'Constraint: Serializable isolation requires a total ordering of all transactions. Physical clocks drift (NTP accuracy is typically 10-100ms). If two transactions commit 5ms apart on different nodes, their physical timestamps might be ordered incorrectly. Google solves this with TrueTime (atomic clocks + GPS, 7ms uncertainty). Without atomic clocks, HLC combines physical time with a logical counter — it preserves causality (if A happens-before B, HLC(A) < HLC(B)) and approximates real time.',
                    },
                    {
                      title: 'Why LSM Trees (not B-Trees)?',
                      desc: 'Constraint: Write-heavy workloads need fast sequential writes. B-trees require random I/O for updates (seek to the correct page, modify in place). LSM trees convert all writes to sequential appends (write to memtable, flush sorted SSTables to disk). On SSDs, sequential writes are 10-100x faster than random writes. The trade-off: read amplification (may need to check multiple levels). Mitigated by bloom filters and block cache.',
                    },
                    {
                      title: 'Why a Separate SQL Layer on Every Node?',
                      desc: 'Constraint: Any node should be able to accept any SQL query. If SQL processing were centralized, that node would be a bottleneck and single point of failure. By running the full SQL stack (parser, optimizer, executor) on every node, clients connect to any node. That node becomes the "gateway" for the query, coordinating with other nodes as needed. This is the shared-nothing architecture.',
                    },
                    {
                      title: 'Why Lease-Based Reads?',
                      desc: 'Constraint: Reading from the Raft leader guarantees consistency but creates a bottleneck on the leader. A lease grants one replica the exclusive right to serve reads for a time period (typically 9 seconds). The leaseholder can serve reads without going through Raft (no consensus round trip), because the lease guarantees no other replica will serve conflicting reads. This reduces read latency from ~5ms (Raft RTT) to <1ms (local read).',
                    },
                    {
                      title: 'Why 2PC + Raft (not Just Raft)?',
                      desc: 'Constraint: A transaction may write to multiple ranges, each managed by a separate Raft group. Raft ensures durability within a single range. 2PC coordinates atomicity across ranges — either all ranges commit the transaction or none do. Without 2PC, a crash between committing range A and range B would leave the transaction partially applied. The combination of 2PC (cross-range atomicity) + Raft (within-range durability) gives us distributed ACID.',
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
                    Notice that we did not start with &quot;let us use Raft&quot; or &quot;let us use LSM trees.&quot;
                    We started with constraints (consistency, latency, write throughput) and derived the technology
                    choices. In a database design interview, the interviewer wants to hear the reasoning chain, not
                    just the final answer. Every component should be justified by a constraint it satisfies.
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
                  The system follows a layered, shared-nothing architecture where every node runs the full
                  stack. Data is split into ranges, each replicated via{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip>-based Raft consensus groups.
                  Any node can serve as the gateway for any SQL query.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
                    {/* Background */}
                    <defs>
                      <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                      <linearGradient id="sqlGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#60a5fa" />
                      </linearGradient>
                      <linearGradient id="txnGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                      <linearGradient id="raftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#fbbf24" />
                      </linearGradient>
                      <linearGradient id="kvGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#f87171" />
                      </linearGradient>
                      <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#94a3b8" />
                        <stop offset="100%" stopColor="#64748b" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                      </marker>
                      <marker id="arrowheadBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Distributed SQL Database Architecture</text>

                    {/* SQL Client */}
                    <rect x="350" y="50" width="200" height="40" rx="8" fill="url(#headerGrad)" opacity="0.9" />
                    <text x="450" y="75" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">SQL Client (psql / JDBC)</text>

                    {/* Arrow: Client to Gateway */}
                    <line x1="450" y1="90" x2="450" y2="120" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="470" y="110" fill="#94a3b8" fontSize="10">pgwire</text>

                    {/* Gateway Node Box */}
                    <rect x="100" y="120" width="700" height="100" rx="12" fill="rgba(59, 130, 246, 0.08)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="120" y="142" fill="#60a5fa" fontSize="12" fontWeight="600">Gateway Node (any node can serve as gateway)</text>

                    {/* SQL Parser */}
                    <rect x="130" y="155" width="150" height="50" rx="8" fill="url(#sqlGrad)" opacity="0.85" />
                    <text x="205" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">SQL Parser</text>
                    <text x="205" y="192" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9">AST Generation</text>

                    {/* Query Optimizer */}
                    <rect x="320" y="155" width="150" height="50" rx="8" fill="url(#sqlGrad)" opacity="0.85" />
                    <text x="395" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Query Optimizer</text>
                    <text x="395" y="192" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9">Cost-Based / CBO</text>

                    {/* Distributed Executor */}
                    <rect x="510" y="155" width="160" height="50" rx="8" fill="url(#sqlGrad)" opacity="0.85" />
                    <text x="590" y="175" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Dist. Executor</text>
                    <text x="590" y="192" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9">DistSQL Engine</text>

                    {/* Arrows between SQL components */}
                    <line x1="280" y1="180" x2="318" y2="180" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="470" y1="180" x2="508" y2="180" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Gateway to Transaction Layer */}
                    <line x1="450" y1="220" x2="450" y2="255" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Transaction Layer */}
                    <rect x="100" y="255" width="700" height="80" rx="12" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="120" y="275" fill="#34d399" fontSize="12" fontWeight="600">Transaction Coordinator (MVCC + 2PC)</text>

                    {/* TXN Components */}
                    <rect x="130" y="285" width="130" height="38" rx="6" fill="url(#txnGrad)" opacity="0.8" />
                    <text x="195" y="308" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">MVCC Engine</text>

                    <rect x="280" y="285" width="130" height="38" rx="6" fill="url(#txnGrad)" opacity="0.8" />
                    <text x="345" y="308" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">2PC Coordinator</text>

                    <rect x="430" y="285" width="130" height="38" rx="6" fill="url(#txnGrad)" opacity="0.8" />
                    <text x="495" y="308" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">HLC Timestamps</text>

                    <rect x="580" y="285" width="130" height="38" rx="6" fill="url(#txnGrad)" opacity="0.8" />
                    <text x="645" y="308" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Intent Resolution</text>

                    {/* Range Metadata sidebar */}
                    <rect x="720" y="140" width="100" height="70" rx="8" fill="rgba(139, 92, 246, 0.15)" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1" />
                    <text x="770" y="162" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="600">Range Meta</text>
                    <text x="770" y="178" textAnchor="middle" fill="rgba(167, 139, 250, 0.8)" fontSize="9">Key Spans</text>
                    <text x="770" y="192" textAnchor="middle" fill="rgba(167, 139, 250, 0.8)" fontSize="9">Leaseholders</text>

                    {/* Arrow connecting Range Meta to Executor */}
                    <line x1="720" y1="180" x2="672" y2="180" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowhead)" />

                    {/* Arrow: TXN to Raft Layer */}
                    <line x1="450" y1="335" x2="450" y2="370" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Raft Layer */}
                    <rect x="100" y="370" width="700" height="110" rx="12" fill="rgba(245, 158, 11, 0.08)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="120" y="390" fill="#fbbf24" fontSize="12" fontWeight="600">Raft Consensus Groups (per range)</text>

                    {/* Raft Group 1 */}
                    <rect x="130" y="400" width="160" height="65" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="210" y="420" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Range [a-f)</text>
                    <circle cx="165" cy="445" r="12" fill="url(#raftGrad)" opacity="0.9" />
                    <text x="165" y="449" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">L</text>
                    <circle cx="210" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="210" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>
                    <circle cx="255" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="255" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>

                    {/* Raft Group 2 */}
                    <rect x="320" y="400" width="160" height="65" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="400" y="420" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Range [f-m)</text>
                    <circle cx="355" cy="445" r="12" fill="url(#raftGrad)" opacity="0.9" />
                    <text x="355" y="449" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">L</text>
                    <circle cx="400" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="400" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>
                    <circle cx="445" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="445" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>

                    {/* Raft Group 3 */}
                    <rect x="510" y="400" width="160" height="65" rx="8" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="590" y="420" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Range [m-z)</text>
                    <circle cx="545" cy="445" r="12" fill="url(#raftGrad)" opacity="0.9" />
                    <text x="545" y="449" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">L</text>
                    <circle cx="590" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="590" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>
                    <circle cx="635" cy="445" r="12" fill="rgba(245, 158, 11, 0.3)" />
                    <text x="635" y="449" textAnchor="middle" fill="#fbbf24" fontSize="8">F</text>

                    {/* Legend for L/F */}
                    <text x="720" y="430" fill="#94a3b8" fontSize="9">L = Leader/Leaseholder</text>
                    <text x="720" y="445" fill="#94a3b8" fontSize="9">F = Follower Replica</text>

                    {/* Arrow: Raft to KV Store */}
                    <line x1="450" y1="480" x2="450" y2="515" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="470" y="500" fill="#94a3b8" fontSize="10">Raft Log Apply</text>

                    {/* KV Store / RocksDB Layer */}
                    <rect x="100" y="515" width="700" height="95" rx="12" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="120" y="537" fill="#f87171" fontSize="12" fontWeight="600">KV Storage Engine (per node)</text>

                    {/* RocksDB components */}
                    <rect x="130" y="548" width="120" height="48" rx="6" fill="url(#kvGrad)" opacity="0.8" />
                    <text x="190" y="568" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">MemTable</text>
                    <text x="190" y="583" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Write Buffer</text>

                    <rect x="270" y="548" width="120" height="48" rx="6" fill="url(#kvGrad)" opacity="0.8" />
                    <text x="330" y="568" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Block Cache</text>
                    <text x="330" y="583" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Read Cache</text>

                    <rect x="410" y="548" width="120" height="48" rx="6" fill="url(#kvGrad)" opacity="0.8" />
                    <text x="470" y="568" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">SSTable L0-L6</text>
                    <text x="470" y="583" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">LSM Tree</text>

                    <rect x="550" y="548" width="120" height="48" rx="6" fill="url(#kvGrad)" opacity="0.8" />
                    <text x="610" y="568" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">WAL</text>
                    <text x="610" y="583" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Write-Ahead Log</text>

                    {/* Disk */}
                    <rect x="350" y="635" width="200" height="35" rx="8" fill="rgba(100, 116, 139, 0.2)" stroke="rgba(100, 116, 139, 0.4)" strokeWidth="1" />
                    <text x="450" y="657" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">NVMe SSD (per node)</text>

                    {/* Arrow: KV to Disk */}
                    <line x1="450" y1="610" x2="450" y2="633" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Cross-node replication arrows */}
                    <line x1="210" y1="465" x2="355" y2="445" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowheadBlue)" />
                    <line x1="400" y1="465" x2="545" y2="445" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowheadBlue)" />
                    <text x="290" y="468" fill="#60a5fa" fontSize="8">replication</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'SQL Layer (Parser + Optimizer + Executor)',
                      desc: 'Every node runs a full SQL engine. When a client connects, the receiving node becomes the gateway. It parses the SQL into an AST, the cost-based optimizer generates a distributed execution plan using range metadata (which node holds which key ranges), and the DistSQL executor coordinates parallel execution across nodes. Why on every node? Because centralizing SQL processing would create a bottleneck — 500K QPS cannot flow through a single optimizer.',
                    },
                    {
                      title: 'Transaction Layer (MVCC + 2PC + HLC)',
                      desc: 'Manages the illusion of ACID on distributed data. Each transaction gets an HLC timestamp. Reads see a consistent snapshot at that timestamp (MVCC). Writes create "intents" (provisional values) that become permanent on commit. Cross-range transactions use 2PC: the transaction coordinator (gateway node) sends prepare messages to all participating ranges, and only commits if all ranges agree. HLC ensures transaction timestamps are globally ordered.',
                    },
                    {
                      title: 'Distribution Layer (Ranges + Leases + Metadata)',
                      desc: 'The keyspace is divided into contiguous ranges (default 512MB each). Each range is assigned to a Raft group. The range metadata catalog maps key spans to their current leaseholder nodes. Leases grant one replica per range the exclusive right to serve reads and coordinate writes. The distribution layer routes KV requests to the correct leaseholder and triggers range splits/merges when sizes drift from the target.',
                    },
                    {
                      title: 'Replication Layer (Raft Consensus)',
                      desc: 'Each range is replicated across 3 (or 5) nodes via Raft. The leader accepts writes, appends them to the Raft log, and replicates to followers. A write is committed when a majority (2 of 3) acknowledge. If the leader fails, Raft elects a new leader within seconds. The Raft log is the source of truth — the storage engine is just a materialized view of the log.',
                    },
                    {
                      title: 'Storage Layer (RocksDB/Pebble + LSM Tree)',
                      desc: 'Each node runs a single RocksDB (or Pebble) instance that stores all ranges assigned to that node. Keys are encoded as [table_id, index_id, column_values, timestamp] to support MVCC lookups. Writes go to the WAL (for durability) and memtable (for fast reads). When the memtable is full, it flushes to an SSTable on disk. Background compaction merges SSTables to maintain read performance.',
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

          {/* ============ DISTRIBUTED TRANSACTION PROTOCOL ============ */}
          <section id="distributed-transactions">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Distributed Transaction Protocol
                </h2>
                <p>
                  Distributed transactions are the heart of a distributed SQL database. This is where the
                  system must reconcile the CAP theorem, consensus replication, and ACID semantics into a
                  single coherent protocol. We will trace through the full lifecycle of a cross-range transaction.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Transaction Lifecycle
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'BEGIN: Assign HLC Timestamp',
                      desc: 'When a transaction starts (BEGIN), the gateway node assigns it a Hybrid Logical Clock timestamp. This timestamp determines the transaction\'s position in the global serialization order. The HLC combines the node\'s physical clock with a logical counter to ensure causality: if transaction A\'s commit causally precedes transaction B\'s start, then HLC(A) < HLC(B). The timestamp is the transaction\'s "read timestamp" — it sees all data committed before this time.',
                    },
                    {
                      title: 'WRITE: Place Intents',
                      desc: 'Each write (INSERT, UPDATE, DELETE) creates an "intent" on the target key. An intent is a provisional MVCC value marked with the transaction\'s ID and timestamp. Intents are written through Raft to the range\'s leaseholder. If another transaction encounters an intent, it must resolve it: wait if the intent\'s transaction is still active, or clean it up if the transaction has aborted. Intents are the mechanism that makes transactions visible to conflict detection.',
                    },
                    {
                      title: 'READ: MVCC Snapshot',
                      desc: 'Each read returns the latest committed value at or before the transaction\'s read timestamp. If the read encounters an intent from another transaction with a lower timestamp, it must wait for that transaction to resolve (commit or abort) — this prevents reading uncommitted data. If the intent has a higher timestamp, it is ignored (the read sees the committed value before the intent). This is serializable snapshot isolation.',
                    },
                    {
                      title: 'CONFLICT: Write-Write Detection',
                      desc: 'If two transactions write to the same key, the one with the higher timestamp discovers the other\'s intent. It enters a "push" protocol: it checks whether the conflicting transaction is still alive (via a transaction heartbeat record). If alive, it waits or retries with a higher timestamp. If dead (no heartbeat for 10+ seconds), it cleans up the abandoned intent and proceeds. This ensures at most one transaction wins per key per timestamp.',
                    },
                    {
                      title: 'COMMIT: Parallel Commits (Optimization)',
                      desc: 'Traditional 2PC requires two round trips: prepare (write intents) then commit (resolve intents). CockroachDB uses "parallel commits": the transaction can return success to the client as soon as all intents are written and the transaction record is marked as "staging." Intent resolution happens asynchronously. If the transaction coordinator crashes, any node that encounters an intent can determine the transaction\'s status by checking whether all intents were successfully written.',
                    },
                    {
                      title: 'RESOLVE: Intent Cleanup',
                      desc: 'After commit, intents are resolved asynchronously: each intent is replaced with a regular MVCC value (for commits) or deleted (for aborts). This is done in the background and does not block the transaction\'s commit response. Other transactions that encounter unresolved intents can resolve them on-demand, preventing abandoned intents from blocking the system indefinitely.',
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
                  Two-Phase Commit with Raft
                </h3>
                <p>
                  Consider a bank transfer: <code>BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;</code>
                </p>
                <p>
                  If account 1 is on Range A (node 1) and account 2 is on Range B (node 3), the transaction
                  coordinator must ensure both writes commit or neither does:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Transaction Flow (Cross-Range)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Phase 1 - Write Intents (in parallel):
  Gateway → Range A Leaseholder: WriteIntent(key=acct_1, value=-100, txn_id=T1)
  Gateway → Range B Leaseholder: WriteIntent(key=acct_2, value=+100, txn_id=T1)
  Each leaseholder replicates the intent via Raft (majority ack)

Phase 2 - Commit Decision:
  Gateway → Transaction Record Range: Write(txn_id=T1, status=STAGING,
    intents=[Range_A:acct_1, Range_B:acct_2])
  This single Raft write determines the transaction's fate

  If ALL intents were written: Transaction is implicitly COMMITTED
  Gateway returns SUCCESS to client immediately (parallel commit)

Phase 3 - Async Intent Resolution:
  Background: Range A Leaseholder resolves intent → committed MVCC value
  Background: Range B Leaseholder resolves intent → committed MVCC value
  Background: Transaction record updated to COMMITTED

If gateway crashes between Phase 1 and Phase 2:
  → Intents remain as orphans
  → Any future transaction encountering them checks txn record
  → Finds no STAGING record → aborts orphaned intents
  → Correctness maintained through distributed garbage collection`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Hybrid Logical Clocks vs. TrueTime
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Google TrueTime</th>
                        <th>Hybrid Logical Clocks (HLC)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hardware</td>
                        <td>Atomic clocks + GPS receivers in every data center</td>
                        <td>Standard NTP-synchronized commodity servers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Uncertainty Bound</td>
                        <td>7ms (guaranteed)</td>
                        <td>~250ms (configurable, default in CockroachDB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Commit Wait</td>
                        <td>Must wait 7ms before confirming commit (to ensure all nodes agree on ordering)</td>
                        <td>Reads may need to wait up to max_offset (250ms) if timestamp uncertainty is detected. Most reads do not wait.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Linearizability</td>
                        <td>Full external consistency (real-time ordering matches commit ordering)</td>
                        <td>Causal consistency guaranteed. Linearizability within the uncertainty window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost</td>
                        <td>Millions of dollars in hardware per data center</td>
                        <td>Zero additional hardware cost</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Used By</td>
                        <td>Google Spanner</td>
                        <td><TechTooltip techId="cockroachdb">CockroachDB</TechTooltip>, YugabyteDB, TiDB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Clock Uncertainty Trade-Off</strong>
                    <br />
                    Spanner pays $$$$ for atomic clocks but gets 7ms commit wait. CockroachDB pays $0 for hardware
                    but has a 250ms uncertainty window. In practice, CockroachDB rarely hits the uncertainty window
                    because most transactions do not have causally-related operations arriving at different nodes
                    within 250ms. When it does happen, the read waits (adding latency) rather than returning stale
                    data (sacrificing correctness). The uncertainty window is a latency tax, not a correctness risk.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RANGE-BASED SHARDING ============ */}
          <section id="range-sharding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗂️</span>
                  Range-Based Sharding and Rebalancing
                </h2>
                <p>
                  Data distribution is the foundation of horizontal scalability. The system must automatically
                  split, merge, and move data across nodes to maintain balanced load without manual intervention.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Range Structure
                </h3>
                <p>
                  The entire keyspace is divided into contiguous, non-overlapping ranges. Each range covers a
                  span of the sorted key space (e.g., [&quot;a&quot;, &quot;f&quot;) means all keys from &quot;a&quot; inclusive to
                  &quot;f&quot; exclusive). The default range size is 512MB in CockroachDB (64MB in TiDB).
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Key Encoding</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Key Format: /Table/<table_id>/<index_id>/<column_values>

Example for: SELECT * FROM users WHERE id = 42
  Encoded Key: /Table/53/1/42
    - 53 = users table ID
    - 1 = primary index ID
    - 42 = primary key value

Example for: Secondary index on email
  Encoded Key: /Table/53/2/"alice@example.com"/42
    - 53 = users table ID
    - 2 = email_idx index ID
    - "alice@example.com" = indexed column value
    - 42 = primary key (for back-reference)

MVCC versioning adds timestamp suffix:
  /Table/53/1/42/@1678900000.000000001
  /Table/53/1/42/@1678899000.000000001  (older version)

Range boundaries align with key prefixes:
  Range 1: [/Table/53/1/0, /Table/53/1/10000)
  Range 2: [/Table/53/1/10000, /Table/53/1/20000)
  Range 3: [/Table/53/1/20000, /Table/53/1/30000)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Range Splits and Merges
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Trigger</th>
                        <th>Process</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Split</td>
                        <td>Range exceeds 512MB or QPS exceeds threshold</td>
                        <td>Leaseholder selects a split key (midpoint of data). Creates two new ranges from the original. Updates range metadata atomically. Both halves inherit the Raft group and replicas initially.</td>
                        <td>More parallelism: two Raft groups instead of one. Two leaseholders can serve requests concurrently. Splits are online (no downtime).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Merge</td>
                        <td>Two adjacent ranges are both below 128MB</td>
                        <td>The leaseholders of both ranges coordinate to merge into one. Data from the right range is appended to the left range. The right range is decommissioned.</td>
                        <td>Reduces overhead: fewer Raft groups, less metadata, fewer leaseholder heartbeats. Important after large DELETE operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rebalance</td>
                        <td>Node has significantly more replicas or more load than others</td>
                        <td>The allocator moves replicas from overloaded nodes to underloaded nodes using Raft learner replicas (non-voting replicas that receive data before being promoted to voters).</td>
                        <td>Even load distribution. New nodes automatically receive data. Decommissioned nodes automatically drain. Zero manual sharding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Load-Based Splitting</td>
                        <td>Range QPS exceeds 2500 reads/s or 250 writes/s</td>
                        <td>Even if the range is small (&lt;512MB), it splits at the key that bisects the load. This handles hot-key scenarios where all traffic goes to one key range.</td>
                        <td>Eliminates hot spots from sequential writes (auto-increment IDs) or popular keys (viral content).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Range Metadata Catalog
                </h3>
                <p>
                  The system must answer: &quot;Which node holds the data for key X?&quot; This is the range metadata
                  lookup. CockroachDB uses a two-level metadata structure inspired by Google Spanner:
                </p>
                <ul className="inline-list">
                  <li><strong>Meta1 range:</strong> A single range that maps key prefixes to Meta2 ranges. Always stored on a well-known set of nodes. This is the &quot;root&quot; of the metadata tree.</li>
                  <li><strong>Meta2 ranges:</strong> Map key prefixes to the actual data ranges and their current leaseholders. There can be many Meta2 ranges as the keyspace grows.</li>
                  <li><strong>Caching:</strong> Each node caches range descriptors locally. Cache entries are invalidated when a request is routed to the wrong node (the node replies with a &quot;range not found&quot; error and the correct descriptor). In steady state, metadata lookups are served from cache with zero network cost.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not a Centralized Metadata Service?</strong>
                    <br />
                    Systems like Vitess and Citus use a centralized metadata store (e.g., etcd). This creates
                    a single point of failure and a bottleneck for metadata lookups. By storing metadata in
                    ranges that are themselves replicated via Raft, the metadata system has the same fault
                    tolerance as the data system. The metadata is &quot;just data&quot; — stored and replicated like
                    any other table. This self-referential design is elegant and avoids an external dependency.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SQL QUERY LAYER ============ */}
          <section id="sql-query-layer">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  SQL Query Layer
                </h2>
                <p>
                  The SQL layer transforms human-readable queries into distributed execution plans that
                  operate across dozens of nodes. It must produce plans that minimize network round trips
                  while maintaining correctness and leveraging data locality.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Processing Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Parsing: SQL to AST',
                      desc: 'The parser converts the SQL text into an Abstract Syntax Tree. It validates syntax (missing semicolons, mismatched parentheses) and resolves identifiers (table names, column names) against the schema catalog. The parser supports the PostgreSQL dialect including CTEs, window functions, JSON operators, and array operations. This phase is purely syntactic — it does not consider data distribution.',
                    },
                    {
                      title: 'Semantic Analysis',
                      desc: 'The analyzer resolves column references, checks type compatibility (cannot compare VARCHAR to INT), validates that referenced tables and columns exist, and expands wildcard (*) into explicit column lists. It also resolves views (replacing the view reference with the underlying query) and checks permissions (does this user have SELECT on this table?).',
                    },
                    {
                      title: 'Logical Planning',
                      desc: 'The logical planner converts the AST into a relational algebra tree: Scan, Filter, Project, Join, Aggregate, Sort, Limit. At this stage, the plan is independent of physical execution strategy. For example, "JOIN" does not specify whether it will be a hash join, merge join, or lookup join. The logical plan is a statement of WHAT the query needs, not HOW to compute it.',
                    },
                    {
                      title: 'Cost-Based Optimization',
                      desc: 'The optimizer explores equivalent plans (join reordering, predicate pushdown, index selection) and estimates the cost of each using table statistics (row counts, distinct values, histogram data). Critical for distributed databases: the optimizer must account for network cost. A plan that avoids cross-node data transfer (by pushing filters to the node that holds the data) can be 100x faster than one that ships all data to a central node.',
                    },
                    {
                      title: 'Physical Planning (DistSQL)',
                      desc: 'The physical planner converts the optimized logical plan into a distributed execution plan. Each operator is assigned to a node based on data locality. For example, a table scan on Range A is executed on Range A\'s leaseholder. A JOIN between data on two different nodes requires a data shuffle (hash join) or a lookup join (one side streams rows, the other side does point lookups). The DistSQL engine connects operators across nodes via gRPC streams.',
                    },
                    {
                      title: 'Execution',
                      desc: 'Operators execute in a pipelined, streaming fashion. A scan operator on node 1 streams rows to a join operator on node 2, which streams results to an aggregation operator on node 3 (the gateway), which streams results to the client. This pipelining avoids materializing intermediate results in memory, allowing queries over terabytes of data to execute with bounded memory.',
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
                  Distributed Query Execution Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Query: Total revenue per region for orders in the last 30 days
SELECT r.name AS region, SUM(o.total) AS revenue
FROM orders o
JOIN regions r ON o.region_id = r.id
WHERE o.created_at > NOW() - INTERVAL '30 days'
GROUP BY r.name
ORDER BY revenue DESC;`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">DistSQL Execution Plan</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Gateway Node (Node 1):
  └── Final Aggregate (SUM)
      └── Ordered Merge (by region)
          ├── Node 2 (holds orders Range A + regions):
          │   └── Partial Aggregate (SUM per region)
          │       └── Hash Join (o.region_id = r.id)
          │           ├── Index Scan: orders@created_at_idx
          │           │   Filter: created_at > 30 days ago
          │           └── Full Scan: regions (small table, broadcast)
          ├── Node 3 (holds orders Range B):
          │   └── Partial Aggregate (SUM per region)
          │       └── Lookup Join (o.region_id → regions)
          │           └── Index Scan: orders@created_at_idx
          │               Filter: created_at > 30 days ago
          └── Node 4 (holds orders Range C):
              └── Partial Aggregate (SUM per region)
                  └── Lookup Join (o.region_id → regions)
                      └── Index Scan: orders@created_at_idx
                          Filter: created_at > 30 days ago

Optimizations applied:
  1. Predicate pushdown: "created_at > 30d" pushed to each node
  2. Partial aggregation: SUM computed locally before network transfer
  3. regions table broadcast to Node 2 (small table, avoids lookups)
  4. Nodes 3,4 use lookup join (index on regions.id) to avoid broadcast`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Optimizer is the Differentiator</strong>
                    <br />
                    The quality of a distributed SQL database is largely determined by its optimizer. A naive
                    plan for the query above would ship all orders to a single node for the join and aggregation,
                    transferring gigabytes of data. The optimized plan pushes filters and partial aggregations to
                    each node, transferring only the summarized results (kilobytes). The difference is 1000x in
                    network traffic and 100x in latency.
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
                  <span className="content-section__title-icon">💾</span>
                  Storage Engine Design
                </h2>
                <p>
                  The storage engine is the bottom layer of the stack: it manages how data is physically
                  stored on disk and retrieved for reads. The choice of LSM trees over B-trees is
                  one of the most consequential decisions in the entire system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  LSM Tree Architecture
                </h3>
                <p>
                  An LSM (Log-Structured Merge) tree converts random writes into sequential writes by
                  buffering writes in memory and periodically flushing them to sorted files on disk.
                  CockroachDB originally used RocksDB (Facebook) and has since developed Pebble (a Go
                  reimplementation optimized for CockroachDB workloads).
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Location</th>
                        <th>Purpose</th>
                        <th>Size / Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write-Ahead Log (WAL)</td>
                        <td>Disk (sequential)</td>
                        <td>Durability. Every write is appended to the WAL before being applied to the memtable. On crash, the WAL is replayed to recover uncommitted writes.</td>
                        <td>Sequential write throughput: 500MB/s on NVMe. WAL is the only fsync on the write path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MemTable</td>
                        <td>RAM (skip list)</td>
                        <td>Write buffer. All writes are inserted into a sorted in-memory skip list. When it reaches 64MB, it becomes immutable and is queued for flush to disk.</td>
                        <td>Write latency: ~1 microsecond. Read latency: O(log n). Typical size: 64-256MB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Level 0 (L0)</td>
                        <td>Disk (SSTables)</td>
                        <td>Fresh flushes from memtable. L0 SSTables may have overlapping key ranges (unlike other levels). Read queries must check all L0 files.</td>
                        <td>Read amplification: up to N L0 files. CockroachDB/Pebble limits L0 to 4-10 files via aggressive compaction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Levels 1-6</td>
                        <td>Disk (SSTables)</td>
                        <td>Compacted, non-overlapping sorted runs. Each level is 10x the size of the previous. L6 holds the majority of data. Compaction merges overlapping SSTables and discards deleted/overwritten values.</td>
                        <td>Read amplification: at most 1 file per level (binary search by key range). Point lookup: ~3-5 disk reads with bloom filters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Block Cache</td>
                        <td>RAM</td>
                        <td>Caches frequently accessed SSTable blocks. An SSTable is divided into 4KB-32KB blocks. The block cache holds recently read blocks to avoid disk I/O.</td>
                        <td>Hit rate: 90-99% for OLTP workloads. Size: typically 25-50% of available RAM (e.g., 32GB on a 64GB node).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bloom Filters</td>
                        <td>RAM (per SSTable)</td>
                        <td>Probabilistic data structure that quickly determines whether a key MIGHT exist in an SSTable. False positive rate: ~1%. Avoids reading SSTables that definitely do not contain the target key.</td>
                        <td>Memory: ~10 bits per key. Reduces point lookup disk reads from 6 (all levels) to 1-2.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  MVCC Key Encoding in the Storage Engine
                </h3>
                <p>
                  Every key-value pair in the LSM tree includes an MVCC timestamp. Multiple versions of the
                  same row coexist, sorted by timestamp descending. This enables snapshot reads (read at any
                  past timestamp) and efficient garbage collection of old versions.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">MVCC Storage Layout</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Key-Value pairs in the LSM tree (sorted order):

/Table/users/1/name@t=150  → "Alice"     (current version)
/Table/users/1/name@t=100  → "Alicia"    (previous version)
/Table/users/1/name@t=50   → "Al"        (oldest version)
/Table/users/1/email@t=120 → "a@b.com"   (current email)
/Table/users/2/name@t=140  → "Bob"       (different user)

Read at timestamp 110:
  → /Table/users/1/name returns "Alicia" (t=100, latest before 110)
  → /Table/users/1/email returns "a@b.com" (t=120 > 110, skip)
     → No version at or before 110 found for email?
     → Actually would find no committed version, depends on schema

GC Window (default 25 hours in CockroachDB):
  After 25 hours, versions older than the window are eligible for
  deletion during compaction. This bounds storage overhead from MVCC.

Intent storage:
  /Table/users/1/name@t=0 (intent marker) → {txn_id: T1, value: "Eve"}
  Intents use timestamp 0 to sort before all committed versions.
  Any reader encountering an intent must resolve it before proceeding.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LSM Tree vs. B-Tree: Why LSM Wins for Distributed Databases
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>LSM Tree</th>
                        <th>B-Tree</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Amplification</td>
                        <td>10-30x (compaction rewrites data)</td>
                        <td>2-5x (in-place page updates)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Pattern</td>
                        <td>Sequential only (append + compaction)</td>
                        <td>Random I/O (seek to correct page)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Amplification</td>
                        <td>Higher (check multiple levels)</td>
                        <td>Lower (single tree traversal)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Space Amplification</td>
                        <td>Lower (compaction removes dead entries)</td>
                        <td>Higher (page fragmentation, 50% fill factor)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft Log Integration</td>
                        <td>Natural fit: Raft log entries are applied sequentially, matching LSM write pattern</td>
                        <td>Poor fit: Random page updates from Raft log application</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Verdict for Distributed DB</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Preferred: Sequential writes are 10-100x faster on SSDs</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Used by: PostgreSQL, MySQL (single-node optimized)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Compaction Strategies Matter</strong>
                    <br />
                    Leveled compaction (used by CockroachDB) bounds read amplification at the cost of higher
                    write amplification. Tiered compaction (used by Cassandra) minimizes write amplification at
                    the cost of higher read amplification. For an OLTP database where reads dominate, leveled
                    compaction is the right choice. The compaction strategy is not a minor tuning parameter — it
                    fundamentally determines the read/write performance trade-off of the entire system.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONSISTENCY & ISOLATION ============ */}
          <section id="consistency-isolation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Consistency and Isolation Levels
                </h2>
                <p>
                  Consistency and isolation are the hardest properties to maintain in a distributed database.
                  They determine what guarantees applications can rely on when multiple transactions execute
                  concurrently across multiple nodes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Levels Compared
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Isolation Level</th>
                        <th>Anomalies Prevented</th>
                        <th>Performance Impact</th>
                        <th>Who Uses It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Uncommitted</td>
                        <td>None (allows dirty reads, phantoms, write skew)</td>
                        <td>Fastest: no MVCC overhead</td>
                        <td>Almost never used. Not supported by CockroachDB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Committed</td>
                        <td>Dirty reads prevented</td>
                        <td>Fast: each statement sees latest committed data</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> default, Oracle default. CockroachDB added in v23.1.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snapshot Isolation (SI)</td>
                        <td>Dirty reads, non-repeatable reads, phantom reads</td>
                        <td>Moderate: one MVCC snapshot per transaction. Write skew still possible.</td>
                        <td>PostgreSQL REPEATABLE READ, MySQL InnoDB default.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serializable Snapshot Isolation (SSI)</td>
                        <td>All anomalies including write skew</td>
                        <td>Highest: must detect read-write conflicts across transactions. May force transaction retries.</td>
                        <td><TechTooltip techId="cockroachdb">CockroachDB</TechTooltip> default, Google Spanner.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  How Serializable Isolation Works
                </h3>
                <p>
                  CockroachDB achieves serializable isolation through a combination of MVCC, write intents,
                  and timestamp management. Here is how each type of conflict is handled:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '✍️',
                      title: 'Write-Write Conflicts',
                      desc: 'Two transactions writing to the same key are detected via intents. The second writer discovers the first\'s intent and enters a wait queue (or pushes the first transaction\'s timestamp forward). Only one transaction can commit with a given timestamp on a given key. This prevents lost updates.',
                    },
                    {
                      icon: '📖',
                      title: 'Read-Write Conflicts (Write Skew)',
                      desc: 'Transaction A reads rows R1 and R2, then writes R1. Transaction B reads R1 and R2, then writes R2. Both commit successfully under snapshot isolation, but the combined result may be invalid. SSI detects this by tracking read sets. If T2\'s write timestamp falls within T1\'s read span, T1 is forced to retry with a higher timestamp.',
                    },
                    {
                      icon: '👻',
                      title: 'Phantom Reads',
                      desc: 'Transaction A reads all rows matching "WHERE age > 30" and gets 5 rows. Transaction B inserts a new row with age=35. Transaction A re-reads and gets 6 rows. MVCC prevents this: A\'s snapshot is fixed at its start timestamp. B\'s insert has a higher timestamp and is invisible to A.',
                    },
                    {
                      icon: '🔄',
                      title: 'Transaction Retries',
                      desc: 'When a conflict is detected, one transaction must retry. CockroachDB uses a "retry with higher timestamp" strategy: the transaction restarts with a new, higher timestamp that sees the conflicting write. Automatic retries are invisible to the application. If a transaction has already sent results to the client, it returns a "retry transaction" error that the client driver handles automatically.',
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
                  Performance Benchmarks by Isolation Level
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Benchmark</th>
                        <th>Serializable (SSI)</th>
                        <th>Read Committed</th>
                        <th>Difference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TPC-C (throughput)</td>
                        <td>45,000 tpmC</td>
                        <td>62,000 tpmC</td>
                        <td>Read Committed is ~38% faster (fewer retries)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Point Read Latency (p99)</td>
                        <td>3.2ms</td>
                        <td>2.8ms</td>
                        <td>Minimal difference for read-only operations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contended Write (p99)</td>
                        <td>45ms</td>
                        <td>22ms</td>
                        <td>SSI forces retries on conflicting writes, doubling latency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Retry Rate</td>
                        <td>2-5% under contention</td>
                        <td>~0.1%</td>
                        <td>SSI detects more conflicts, triggering more retries</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why Default to Serializable?</strong>
                    <br />
                    Most databases default to read committed or snapshot isolation because they are faster. CockroachDB
                    defaults to serializable because <strong>correctness bugs from weak isolation are harder to find
                    and more dangerous than performance bugs</strong>. A bank application running read committed might
                    occasionally process a double-spend due to write skew — a bug that manifests intermittently under
                    production load and is nearly impossible to reproduce in testing. Serializable prevents this by
                    design. The performance cost (2-5% retry rate) is the insurance premium for correctness.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GEO-PARTITIONING ============ */}
          <section id="geo-partitioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌍</span>
                  Geo-Partitioning and Multi-Region Deployment
                </h2>
                <p>
                  Multi-region deployment is where distributed SQL databases truly differentiate from
                  sharded single-region systems. The ability to pin data to specific regions while maintaining
                  a single logical database is a killer feature for global applications subject to data
                  sovereignty regulations (GDPR, CCPA).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Topologies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Topology</th>
                        <th>How It Works</th>
                        <th>Read Latency</th>
                        <th>Write Latency</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global Tables</td>
                        <td>Data replicated to all regions. Leaseholder in closest region to the reader.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~2ms (local read)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>~200ms (cross-region Raft)</td>
                        <td>Reference data (countries, currencies, product catalog). Read-heavy, rarely written.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Regional Tables</td>
                        <td>Data pinned to the region specified by a column (e.g., user_region). All replicas in that region.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~2ms (if reading local region data)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~10ms (intra-region Raft)</td>
                        <td>User data, GDPR compliance. EU user data stays in EU data centers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Regional by Row</td>
                        <td>Each row specifies its home region via a column. Rows in the same table can live in different regions.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~2ms (local)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~10ms (local writes)</td>
                        <td>Multi-tenant SaaS: each tenant specifies their region. Data locality per row.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Follower Reads</td>
                        <td>Allow reads from follower replicas (not leaseholder) with bounded staleness.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~2ms (from local follower)</td>
                        <td>N/A (reads only)</td>
                        <td>Analytics dashboards, reporting queries where 15-second staleness is acceptable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Geo-Partitioning Example
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Geo-Partitioned Table</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Create a multi-region database
ALTER DATABASE myapp SET PRIMARY REGION "us-east1";
ALTER DATABASE myapp ADD REGION "eu-west1";
ALTER DATABASE myapp ADD REGION "ap-southeast1";

-- Create a regional-by-row table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name STRING NOT NULL,
  email STRING UNIQUE,
  region crdb_internal_region NOT NULL DEFAULT 'us-east1',
  created_at TIMESTAMPTZ DEFAULT now()
) LOCALITY REGIONAL BY ROW;

-- EU user data stays in EU
INSERT INTO users (name, email, region)
VALUES ('Hans Mueller', 'hans@example.de', 'eu-west1');

-- US user data stays in US
INSERT INTO users (name, email, region)
VALUES ('Jane Smith', 'jane@example.com', 'us-east1');

-- Create a global reference table (replicated everywhere)
CREATE TABLE currencies (
  code STRING PRIMARY KEY,
  name STRING,
  symbol STRING
) LOCALITY GLOBAL;

-- Reads from any region are fast (<2ms)
-- Writes replicate to all regions (~200ms)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Region Transaction Latency Breakdown
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Single-Region Transaction (all data local)',
                      desc: 'Client → Gateway (1ms) → Raft consensus within AZ (2-3ms) → Intent resolution (1ms) → Commit (1ms). Total: ~5-8ms. This is the fast path. The optimizer tries to route transactions to the region that holds the data to stay on this path.',
                    },
                    {
                      title: 'Cross-Region Read (follower read)',
                      desc: 'Client → Local node (1ms) → Read from local follower replica with bounded staleness (1ms). Total: ~2ms. The trade-off: data may be up to 15 seconds stale. Acceptable for dashboards and analytics, not for banking.',
                    },
                    {
                      title: 'Cross-Region Write (data pinned to another region)',
                      desc: 'Client in US writes EU-pinned data → Route to EU leaseholder (80ms RTT) → Raft consensus in EU (3ms) → Response back (80ms RTT). Total: ~165ms. This is the slow path. The optimizer warns when queries require cross-region writes.',
                    },
                    {
                      title: 'Global Table Write',
                      desc: 'Client writes to global table → Local leaseholder accepts write → Raft replicates to all regions (parallel, wait for majority). With 3 regions, wait for 2 of 3 (the closest remote region). Total: ~80-120ms depending on inter-region latency.',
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
                    <strong>GDPR Compliance Through Geo-Partitioning</strong>
                    <br />
                    GDPR requires that EU citizen data be stored in the EU (with certain exceptions). Traditional
                    approaches use separate databases per region — creating operational nightmares (schema changes
                    must be applied to each database, cross-region queries require application-level joins).
                    Geo-partitioned tables solve this: one logical database, one schema, one SQL interface. The
                    database engine enforces data placement. A query like{' '}
                    <code>SELECT * FROM users WHERE region = &apos;eu-west1&apos;</code> automatically routes to EU
                    nodes. The application does not need to know about regions.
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
                  A senior engineer anticipates where the system will break under stress. Here are the
                  most critical bottlenecks in a distributed SQL database and how production systems
                  address them.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Range (Write Hotspot)</td>
                        <td>Sequential inserts (auto-increment ID, timestamps) concentrate writes on one range</td>
                        <td>Use UUID or hash-prefixed primary keys. Enable load-based range splitting (splits at the hot key). CockroachDB supports HASH SHARDED indexes to scatter sequential keys.</td>
                        <td>One range receives all writes. Its Raft leader becomes CPU-bound. Throughput caps at single-node capacity regardless of cluster size.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft Leader Overload</td>
                        <td>One node holds too many leaseholders, concentrating read/write load</td>
                        <td>Lease rebalancing: the allocator redistributes leases evenly across nodes. Lease preferences: pin leaseholders to specific regions for locality.</td>
                        <td>One node serves 80% of traffic while others idle. Latency spikes for all ranges on that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LSM Compaction Stall</td>
                        <td>Write-heavy workload generates L0 SSTables faster than compaction can merge them</td>
                        <td>Write throttling (backpressure) when L0 files exceed threshold. Increase compaction concurrency. Use faster SSDs. Pebble (CockroachDB engine) uses parallel compaction.</td>
                        <td>Read amplification explodes (must check 50+ L0 files per read). Read latency degrades from 2ms to 200ms+. Eventually, writes stall completely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Contention</td>
                        <td>Many transactions competing for the same rows (e.g., updating a counter, inventory)</td>
                        <td>Advisory locking, SELECT FOR UPDATE (explicit locking before writes), application-level sharding of hot keys, or optimistic locking with retries. Contention-aware transaction scheduling.</td>
                        <td>Retry storms: 50%+ of transactions retry, consuming CPU without making progress. Throughput collapses under contention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Region Latency</td>
                        <td>Transactions touching data in multiple regions incur speed-of-light delays</td>
                        <td>Geo-partitioning to keep data local. Global tables for read-heavy reference data. Follower reads for stale-tolerant queries. Application design: avoid cross-region transactions.</td>
                        <td>Every write takes 200ms+ round trip. User-facing latency becomes unacceptable for interactive applications.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Change Overhead</td>
                        <td>ALTER TABLE on a billion-row table requires rewriting all rows in the background</td>
                        <td>Online schema changes: add column with default value is instant (default stored in metadata, not in each row). Index creation happens in background without blocking reads/writes.</td>
                        <td>Schema change locks the table for hours. No writes during migration. Unacceptable for 99.999% availability.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing hot ranges and contention demonstrates you have operated distributed
                    databases in production. Say: &quot;The biggest operational risk is write hotspots from sequential
                    keys. Here is how I would detect and mitigate them...&quot; This signals senior-level operational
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
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Key Decisions
                </h2>
                <p>
                  Every architectural decision in a distributed SQL database is a trade-off. The mark of
                  a senior engineer is not making the &quot;right&quot; choice — it is articulating <strong>what
                  you are giving up and why the trade-off is worth it</strong>.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serializable default</td>
                        <td>Strongest correctness guarantees. No anomalies possible.</td>
                        <td>2-5% transaction retry rate under contention. ~30% lower throughput vs. read committed.</td>
                        <td>Correctness bugs from weak isolation are silent, intermittent, and catastrophic (double-spends, data corruption). The performance cost is a small insurance premium.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Range-based over hash sharding</td>
                        <td>Efficient range scans, ORDER BY, and BETWEEN queries. Co-located JOINs for related data.</td>
                        <td>Potential write hotspots on sequential keys. More complex rebalancing (ranges vary in size).</td>
                        <td>SQL workloads are dominated by range queries. Hash sharding would make ORDER BY require a distributed sort across all nodes — prohibitively expensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft over Paxos</td>
                        <td>Understandable, auditable consensus implementation. Clear leader concept simplifies reads.</td>
                        <td>Slightly higher latency than Multi-Paxos in some configurations. Leader must handle all writes for a range.</td>
                        <td>Implementation correctness is paramount. An incorrect consensus implementation corrupts all data. Raft is easier to implement correctly and test. The latency difference is negligible in practice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LSM over B-tree</td>
                        <td>10-100x better sequential write performance. Natural fit for Raft log application.</td>
                        <td>Higher read amplification (multiple levels). Compaction uses CPU and I/O in the background.</td>
                        <td>Distributed databases receive writes through Raft log application — a sequential write pattern. LSM trees are optimized for exactly this. B-tree random I/O would be the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HLC over TrueTime</td>
                        <td>Zero hardware cost. Runs on any commodity server. No dependency on GPS/atomic clocks.</td>
                        <td>Larger uncertainty window (250ms vs. 7ms). Occasional read waits. Not truly linearizable without commit-wait.</td>
                        <td>Atomic clocks cost millions per data center and are only available to Google. HLC makes distributed SQL databases accessible to every organization. The uncertainty window rarely affects real workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedded storage engine (Pebble)</td>
                        <td>Full control over performance tuning, MVCC integration, and Raft log management.</td>
                        <td>Massive engineering investment. Must maintain a storage engine alongside the database.</td>
                        <td>RocksDB (external C++ library) has a different release cadence, bug priorities, and optimization targets than a distributed SQL database needs. An embedded engine (written in Go, like the rest of CockroachDB) allows tight integration with MVCC, GC, and Raft without FFI overhead.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem: Where Does This System Sit?</strong>
                    <br />
                    A distributed SQL database like CockroachDB is a <strong>CP system</strong> — it chooses
                    Consistency over Availability during network partitions. If a Raft group loses its majority
                    (e.g., 2 of 3 replicas are unreachable), the remaining replica <strong>refuses to serve
                    writes</strong> to prevent split-brain inconsistency. Reads from the leaseholder continue if
                    the lease has not expired. This is the correct trade-off for a database: returning stale or
                    inconsistent data is worse than temporary unavailability. Applications can retry; corrupted
                    data cannot be un-corrupted.
                    <br /><br />
                    <strong>In practice:</strong> CockroachDB achieves 99.999% availability by using 3-5 replicas
                    per range across availability zones. A single AZ failure (1 of 3 replicas down) does not
                    affect availability — the remaining 2 of 3 replicas maintain a majority. Only a catastrophic
                    multi-AZ failure (2 of 3 down) triggers the CP trade-off.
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
                  <li><span>1.</span>&quot;Spanner: Google&#39;s Globally-Distributed Database&quot; — Corbett et al., OSDI 2012 (the paper that started it all)</li>
                  <li><span>2.</span>&quot;CockroachDB: The Resilient Geo-Distributed SQL Database&quot; — Taft et al., SIGMOD 2020</li>
                  <li><span>3.</span>&quot;In Search of an Understandable Consensus Algorithm (Raft)&quot; — Ongaro and Ousterhout, USENIX ATC 2014</li>
                  <li><span>4.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann — Chapters 6-9 on partitioning, transactions, and consistency</li>
                  <li><span>5.</span>&quot;A Critique of ANSI SQL Isolation Levels&quot; — Berenson et al., SIGMOD 1995 (defines snapshot isolation formally)</li>
                  <li><span>6.</span>&quot;Logical Physical Clocks and Consistent Snapshots in Globally Distributed Databases&quot; — Kulkarni et al., OPODIS 2014 (HLC paper)</li>
                  <li><span>7.</span>&quot;Parallel Commits: An Atomic Commit Protocol for Globally Distributed Transactions&quot; — CockroachDB Engineering Blog</li>
                  <li><span>8.</span>&quot;LSM-based Storage Techniques: A Survey&quot; — Luo and Carey, VLDB Journal 2020</li>
                  <li><span>9.</span>&quot;Architecture of a Database System&quot; — Hellerstein, Stonebraker, Hamilton (Foundations and Trends in Databases)</li>
                  <li><span>10.</span>&quot;TiDB: A Raft-based HTAP Database&quot; — Huang et al., VLDB 2020</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'cockroachdb', name: 'CockroachDB', icon: '🪳' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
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

export default DistributedSQLDatabase;
