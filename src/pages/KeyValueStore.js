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
  { id: 'data-structures', label: 'Data Structures' },
  { id: 'memory-management', label: 'Memory Management' },
  { id: 'persistence', label: 'Persistence Strategies' },
  { id: 'architecture', label: 'Cluster Architecture' },
  { id: 'replication', label: 'Replication & HA' },
  { id: 'pubsub', label: 'Pub/Sub & Streams' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function KeyValueStore() {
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
            <h1 className="problem-detail__title">Design a Key-Value Store (like Redis)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Redis Labs, Amazon, Google, Memcached, Meta</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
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
                    <span className="summary-box__item-value">Design a distributed in-memory key-value store with sub-millisecond latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100K+ ops/sec per node, TB-scale datasets, 16384 hash slots across cluster</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Memory management, persistence vs. performance, cluster coordination, data partitioning</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">In-memory hash tables, RDB/AOF persistence, gossip protocol, consistent hashing</span>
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
                  A key-value store is one of the most fundamental building blocks in modern distributed
                  systems. At its core, it is a non-relational database that stores data as a collection of
                  key-value pairs, where each unique key maps to exactly one value. The simplicity of its
                  interface — GET, SET, DELETE — belies the extraordinary engineering required to make it
                  fast, durable, and scalable.
                </p>
                <p>
                  <TechTooltip techId="redis">Redis</TechTooltip> (Remote Dictionary Server) is the most widely adopted
                  key-value store, serving as the backbone of caching, session management, real-time analytics,
                  leaderboards, and message brokering at companies like Twitter, GitHub, Snapchat, and Stack Overflow.
                  Redis processes over <strong>100,000 operations per second</strong> per node with{' '}
                  <strong>sub-millisecond latency</strong>, making it the de facto choice when speed matters more
                  than anything else.
                </p>
                <p>
                  Designing a key-value store is a classic system design interview question at top companies
                  because it tests your understanding of memory management, data structures, persistence strategies,
                  distributed consensus, and the fundamental trade-offs between consistency, availability, and
                  performance. Unlike designing a social media platform, this problem demands deep knowledge of
                  systems internals — how data lives in memory, how it survives crashes, and how it scales
                  horizontally without losing its speed advantage.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Clarify the scope immediately. "Design a key-value store" can range from a simple in-memory
                    hash map to a fully distributed cluster with persistence, replication, and pub/sub. Ask your
                    interviewer whether they want a single-node design or a distributed system. This page covers
                    both, starting from single-node and building up to a full Redis-like cluster.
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
                  Before thinking about servers, clusters, or any technology, ask: <strong>what does a
                  key-value store actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> Accept a key-value pair and store it for later retrieval (SET key value).</li>
                  <li><strong>Read path:</strong> Given a key, return its associated value in constant time (GET key).</li>
                  <li><strong>Delete path:</strong> Remove a key and its value from the store (DEL key).</li>
                  <li><strong>Expiration:</strong> Automatically evict keys after a time-to-live (TTL) expires.</li>
                </ul>
                <p>
                  This decomposition reveals two critical observations. First, the <strong>read/write ratio is
                  roughly balanced</strong> — unlike Instagram where reads dominate 50:1, a cache sees both heavy
                  reads and writes. Second, <strong>latency is the primary constraint</strong>, not throughput.
                  A key-value store that takes 10ms per operation is useless; the entire value proposition is
                  sub-millisecond access. This single observation drives every design decision toward in-memory
                  storage, efficient data structures, and single-threaded event loops.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you say "the core constraint is latency, not throughput, and that
                    forces us to keep data in memory," they know you understand why key-value stores exist in the
                    first place — not as a replacement for databases, but as a speed layer where every microsecond
                    matters.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects are equally challenging. We rank sub-problems by complexity to know
                  where to invest our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Partitioning (Clustering)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must distribute keys across nodes with minimal data movement during resharding. Consistent hashing with 16384 hash slots. Gossip protocol for cluster state. Split-brain detection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Persistence vs. Performance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must survive crashes without losing data, but disk writes are 1000x slower than memory access. RDB snapshots block the event loop; AOF logs consume disk bandwidth. The fundamental tension of the entire design.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Memory fragmentation degrades performance over time. Every key has metadata overhead (56+ bytes in Redis). Eviction policies must balance recency, frequency, and TTL without scanning every key.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication & Failover</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Async replication risks data loss on master failure. Sentinel must detect failures without false positives. Promoting a replica requires consensus among sentinels.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Basic GET/SET Operations</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>A hash table with O(1) lookups. Well-understood problem. The challenge is everything around it.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The hardest problem is not the key-value operations themselves —
                  it is making them <strong>durable, distributed, and highly available</strong> without sacrificing
                  the sub-millisecond latency that makes a key-value store worth using in the first place.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Sub-millisecond latency requirement</strong> — Disk access takes 0.1-1ms for SSD,
                    5-10ms for HDD. Memory access takes 100 nanoseconds. To guarantee sub-millisecond
                    responses, data <em>must</em> live in RAM. This is not a preference — it is physics.
                  </li>
                  <li>
                    <strong>100K+ operations per second per node</strong> — Network I/O becomes the bottleneck,
                    not CPU. A single-threaded event loop with I/O multiplexing (epoll/kqueue) handles 100K+
                    connections efficiently. Multi-threading would add lock contention overhead that erases
                    the speed advantage.
                  </li>
                  <li>
                    <strong>Memory overhead of 56+ bytes per key</strong> — With 100 million keys, the metadata
                    alone consumes 5.6GB. The actual data might only be 1GB. Memory-efficient encodings
                    (ziplist, intset, listpack) are not optional — they are essential for cost control.
                  </li>
                  <li>
                    <strong>Cluster size limits</strong> — 16384 hash slots means a maximum practical cluster
                    size of approximately 1000 nodes (with at least 16 slots per node). This is sufficient for
                    petabyte-scale deployments but imposes an upper bound on horizontal scaling.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use an
                    in-memory hash table not because hash tables are "fast," but because the latency requirement
                    physically eliminates disk-based storage. We use a single-threaded event loop not because
                    threading is bad, but because lock-free data structures in a single thread outperform
                    lock-contended multi-threaded access for our workload. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Bottom-Up from Single Node to Cluster
                </h3>
                <p>
                  Unlike most system designs that go top-down, a key-value store is best designed bottom-up:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Single-Node In-Memory Engine',
                      desc: 'Design the core data structures, memory layout, and event loop. This is the foundation — everything else is built on top of a fast single-node store.',
                    },
                    {
                      title: 'Persistence Layer',
                      desc: 'Add durability without destroying performance. RDB snapshots for fast recovery, AOF for minimal data loss. Understand the trade-offs of each.',
                    },
                    {
                      title: 'Replication',
                      desc: 'Add master-replica replication for read scaling and fault tolerance. Async replication accepts data loss risk for speed. Sentinel monitors and orchestrates failover.',
                    },
                    {
                      title: 'Clustering',
                      desc: 'Distribute data across multiple nodes using hash slots. Gossip protocol for cluster state propagation. Client-side routing for multi-key operations.',
                    },
                    {
                      title: 'Advanced Features',
                      desc: 'Add pub/sub messaging, streams for event sourcing, Lua scripting for atomic operations, and transactions. These are built on top of the solid foundation.',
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
                    Many candidates jump straight to discussing clustering and replication without first
                    explaining the single-node data model. The interviewer wants to see that you understand
                    why a hash table in memory is O(1), what happens during hash collisions, and how TTL
                    expiration works. Without this foundation, your distributed design is hand-waving.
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
                      <li>PUT(key, value) — store a key-value pair</li>
                      <li>GET(key) — retrieve value by key</li>
                      <li>DELETE(key) — remove a key-value pair</li>
                      <li>Support TTL (time-to-live) for automatic key expiration</li>
                      <li>Support multiple data types: strings, hashes, lists, sets, sorted sets</li>
                      <li>Atomic operations (INCR, LPUSH, SADD) without explicit locking</li>
                      <li>Pub/Sub messaging for real-time event delivery</li>
                      <li>Streams for persistent, ordered event logs with consumer groups</li>
                      <li>Transaction support (MULTI/EXEC) for batched atomic operations</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-millisecond latency for GET/SET operations (p99 &lt; 1ms)</li>
                      <li>100K+ operations per second per node</li>
                      <li>High availability (99.99% uptime with automatic failover)</li>
                      <li>Horizontal scalability via clustering</li>
                      <li>Data durability through configurable persistence</li>
                      <li>Support for datasets larger than single-node memory</li>
                      <li>Tunable consistency (strong for single-node, eventual for cluster)</li>
                      <li>Memory-efficient encoding for small data types</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-millisecond latency"</strong> — This single requirement eliminates disk-based
                    storage entirely. It forces the entire dataset to live in RAM. It also rules out
                    multi-threaded designs where lock contention could spike latency to 2-5ms under load.
                    Redis chose a single-threaded event loop precisely because of this constraint.
                    <br /><br />
                    <strong>"Configurable persistence"</strong> — Some users want pure speed (no persistence),
                    others want durability guarantees. Making persistence pluggable means the core engine
                    must be designed to work with or without a persistence layer. This leads to the
                    RDB/AOF/hybrid architecture where persistence is a background concern, never blocking
                    the main event loop for reads and writes.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will cover the full spectrum: single-node data structures, persistence,
                    replication, clustering, and pub/sub. We will not cover Lua scripting internals, module
                    system implementation, or the specifics of ACL (access control lists), but will note
                    where they fit into the architecture.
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
                  directly informs a design decision.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;1ms</div>
                    <div className="estimation-card__label">P99 Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K+</div>
                    <div className="estimation-card__label">Ops/Sec/Node</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">16384</div>
                    <div className="estimation-card__label">Hash Slots</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~56B</div>
                    <div className="estimation-card__label">Overhead/Key</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory per 100M keys</td>
                        <td>100M keys x 56B overhead + avg 100B value</td>
                        <td><code>~14.5 GB</code></td>
                        <td>Fits in a single node with 32GB RAM. Metadata overhead is 36% of total — memory-efficient encodings are critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory per 1B keys</td>
                        <td>1B x 156B avg per key-value</td>
                        <td><code>~145 GB</code></td>
                        <td>Exceeds single-node memory. Must shard across cluster. With 16 nodes x 16GB usable, each node holds ~62.5M keys.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network throughput</td>
                        <td>100K ops/s x 1KB avg payload</td>
                        <td><code>~100 MB/s</code></td>
                        <td>Well within 10Gbps NIC capacity (1.25 GB/s). Network is not the bottleneck for typical workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RDB snapshot time</td>
                        <td>10GB dataset / 500MB/s SSD write</td>
                        <td><code>~20 seconds</code></td>
                        <td>Fork-based snapshotting uses copy-on-write. During snapshot, writes cause page duplication — memory usage can temporarily double.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AOF rewrite throughput</td>
                        <td>100K writes/s x 100B avg command</td>
                        <td><code>~10 MB/s</code></td>
                        <td>AOF file grows at 10MB/s. Without rewriting, a day produces 864GB of AOF log. Background rewrite compaction is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster gossip overhead</td>
                        <td>100 nodes x 10 messages/s x 2KB</td>
                        <td><code>~2 MB/s</code></td>
                        <td>Gossip protocol overhead is negligible. Cluster state convergence takes O(log N) rounds, so 100 nodes converge in ~7 gossip cycles.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication bandwidth</td>
                        <td>100K writes/s x avg 100B per write</td>
                        <td><code>~10 MB/s</code></td>
                        <td>Each replica consumes 10MB/s of master bandwidth. With 2 replicas, the master needs 20MB/s spare bandwidth — easily achievable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Memory is the Constraint, Not CPU or Network</strong>
                    A single Redis node can process 100K+ operations per second because the CPU only needs to
                    do hash table lookups (nanoseconds) and the network can handle the bandwidth. The real
                    constraint is <strong>how much data fits in RAM</strong>. At $5/GB/month for cloud memory,
                    a 100GB dataset costs $500/month per node. This is why memory-efficient data structures
                    (ziplist, intset, listpack) are not micro-optimizations — they are cost-reduction strategies
                    that can cut memory usage by 5-10x for small values.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA STRUCTURES ============ */}
          <section id="data-structures">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗂️</span>
                  Data Structures
                </h2>
                <p>
                  The power of a key-value store like <TechTooltip techId="redis">Redis</TechTooltip> lies not
                  in storing simple strings, but in supporting <strong>rich data types</strong> that map
                  directly to application data models. Each data type uses a carefully chosen internal
                  encoding that balances speed and memory efficiency. Understanding these internals is what
                  separates a surface-level answer from a deep one in interviews.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core Data Types and Their Internal Encodings
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Small Encoding</th>
                        <th>Large Encoding</th>
                        <th>Use Case</th>
                        <th>Time Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>String</td>
                        <td>int (for numbers), embstr (&lt;44 bytes)</td>
                        <td>raw (SDS - Simple Dynamic String)</td>
                        <td>Caching, counters, session tokens</td>
                        <td>GET/SET: O(1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash</td>
                        <td>listpack (&lt;128 fields, &lt;64B values)</td>
                        <td>hash table (dict)</td>
                        <td>User profiles, object attributes</td>
                        <td>HGET/HSET: O(1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>List</td>
                        <td>listpack (&lt;128 elements, &lt;64B each)</td>
                        <td>quicklist (linked list of listpacks)</td>
                        <td>Message queues, activity feeds, timelines</td>
                        <td>LPUSH/RPOP: O(1), LINDEX: O(N)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Set</td>
                        <td>intset (all integers, &lt;512 elements)</td>
                        <td>hash table (dict)</td>
                        <td>Tags, unique visitors, mutual friends</td>
                        <td>SADD/SISMEMBER: O(1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sorted Set</td>
                        <td>listpack (&lt;128 elements, &lt;64B each)</td>
                        <td>skip list + hash table</td>
                        <td>Leaderboards, rate limiters, priority queues</td>
                        <td>ZADD: O(log N), ZRANGE: O(log N + M)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream</td>
                        <td>rax tree (radix tree of listpacks)</td>
                        <td>rax tree (radix tree of listpacks)</td>
                        <td>Event sourcing, log aggregation, IoT data</td>
                        <td>XADD: O(1), XREAD: O(N)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Dual Encodings? The Memory-Speed Trade-off
                </h3>
                <p>
                  Every data type has two internal representations: a <strong>compact encoding</strong> for
                  small datasets and a <strong>performance encoding</strong> for large datasets. This is the
                  single most important design decision in the data layer.
                </p>
                <p>
                  A hash table with 3 fields wastes enormous memory on pointers, hash buckets, and
                  allocation headers. A listpack (contiguous byte array) stores the same 3 fields in
                  approximately 80% less memory — but accessing the Nth element requires scanning from
                  the start (O(N)). For 3 fields, this scan takes nanoseconds. For 10,000 fields, it
                  would take microseconds. The threshold (128 fields by default) is the point where
                  the scanning cost exceeds the memory savings benefit.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Memory Comparison</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Hash with 5 fields, each value < 64 bytes
# Using listpack encoding:
#   Header: 7 bytes + 5 entries x ~20 bytes = ~107 bytes total
#
# Using hash table encoding:
#   dictEntry: 3 pointers x 8 bytes = 24 bytes per entry
#   Key SDS: 16 bytes header + key length
#   Value SDS: 16 bytes header + value length
#   dict overhead: 2 hash tables x 8 bytes per bucket
#   Total: ~350+ bytes for same 5 fields
#
# Savings: ~70% less memory with listpack for small hashes

# When to convert (configurable thresholds):
# hash-max-listpack-entries 128   # Switch at 128 fields
# hash-max-listpack-value 64     # Switch if any value > 64 bytes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Deep Dive: The Skip List (Sorted Sets)
                </h3>
                <p>
                  The sorted set is the most sophisticated data structure in the key-value store. It must
                  support O(log N) insertion by score <em>and</em> O(1) lookup by member name. No single
                  data structure does both, so Redis uses <strong>two data structures in tandem</strong>:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Skip list:</strong> A probabilistic alternative to balanced trees. Each element has
                    a random number of "levels" (like express lanes on a highway). Searching skips over elements
                    on higher levels, achieving O(log N) average-case performance. Unlike AVL/Red-Black trees,
                    skip lists are simpler to implement, easier to reason about concurrently, and have similar
                    performance characteristics.
                  </li>
                  <li>
                    <strong>Hash table:</strong> Maps member names to scores for O(1) ZSCORE lookups. Without
                    this, finding a member's score would require O(log N) traversal of the skip list.
                  </li>
                </ul>
                <p>
                  The trade-off is memory: storing each member in two data structures doubles the pointer
                  overhead. But sorted sets are used for leaderboards and ranking where both access patterns
                  (range queries by score AND point lookups by member) are equally critical.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Deep Dive: Streams
                </h3>
                <p>
                  Streams are the most recent major data type, designed for <strong>event sourcing and
                  message brokering</strong>. Unlike pub/sub (fire-and-forget), streams provide persistence,
                  consumer groups, and acknowledgment — making them suitable for building
                  reliable message queues directly inside the key-value store.
                </p>
                <p>
                  Internally, streams use a <strong>radix tree (rax)</strong> where each node contains a
                  listpack of entries. The radix tree is keyed by entry ID (timestamp-sequence), providing
                  efficient range queries. Consumer groups track the last delivered ID per consumer,
                  enabling exactly-once processing semantics with XACK.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Stream Operations</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Add event to stream
XADD mystream * sensor_id 1234 temperature 72.5 timestamp 1708100000

# Create consumer group starting from latest
XGROUP CREATE mystream analytics-group $ MKSTREAM

# Consumer reads new messages (blocks up to 5000ms)
XREADGROUP GROUP analytics-group consumer-1 COUNT 10 BLOCK 5000 STREAMS mystream >

# Acknowledge processed message
XACK mystream analytics-group 1708100000-0

# Claim messages from dead consumers (pending > 60 seconds)
XAUTOCLAIM mystream analytics-group consumer-2 60000 0-0 COUNT 10`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Streams vs. Kafka</strong>
                    <br />
                    Redis Streams and <TechTooltip techId="kafka">Kafka</TechTooltip> both provide persistent,
                    ordered event logs with consumer groups. The key difference: Kafka is optimized for
                    <strong> high-throughput, disk-based durability</strong> (millions of messages/sec across
                    partitions), while Redis Streams are optimized for <strong>low-latency, in-memory
                    processing</strong> (sub-millisecond delivery). Use Kafka when you need to replay terabytes
                    of events; use Redis Streams when you need real-time processing with acknowledgment
                    semantics and the dataset fits in memory.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MEMORY MANAGEMENT ============ */}
          <section id="memory-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Memory Management
                </h2>
                <p>
                  Memory is the most precious resource in a key-value store. Unlike disk-based databases
                  where you can always add more storage, RAM is expensive and finite. Every byte wasted
                  on fragmentation, overhead, or stale data is a byte that could hold a cache entry
                  saving a database query. This section covers how a production key-value store squeezes
                  maximum utility from every megabyte.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Memory Allocator: jemalloc
                </h3>
                <p>
                  <TechTooltip techId="redis">Redis</TechTooltip> uses <strong>jemalloc</strong> as its memory
                  allocator instead of the default libc malloc. This is not an arbitrary choice — jemalloc
                  was designed specifically for multi-threaded, long-running servers where memory
                  fragmentation is the primary enemy. Key properties:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Size-class allocation:</strong> jemalloc rounds allocations up to the nearest
                    size class (8, 16, 32, 48, 64, 80, ..., 4096 bytes). This reduces external fragmentation
                    because freed blocks of the same size class can be reused by future allocations of the
                    same class.
                  </li>
                  <li>
                    <strong>Thread-local caches:</strong> Each thread has its own allocation cache, reducing
                    lock contention. Even though Redis is single-threaded for data operations, background
                    threads (persistence, lazy freeing) benefit from this.
                  </li>
                  <li>
                    <strong>Fragmentation ratio:</strong> Redis reports <code>mem_fragmentation_ratio</code> =
                    RSS / used_memory. A healthy ratio is 1.0-1.5. Above 1.5, the allocator is holding
                    significantly more memory than Redis actually uses. Above 2.0, consider active defragmentation.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Eviction Policies
                </h3>
                <p>
                  When memory reaches the configured <code>maxmemory</code> limit, the key-value store must
                  decide which keys to evict. The eviction policy determines application behavior under
                  memory pressure — choosing the wrong policy can cause cache stampedes or data loss.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Policy</th>
                        <th>Behavior</th>
                        <th>Best For</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>noeviction</td>
                        <td>Return errors on write when memory is full</td>
                        <td>Primary data store (not just cache)</td>
                        <td>Writes fail when full. Application must handle OOM errors gracefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>allkeys-lru</td>
                        <td>Evict least recently used key across all keys</td>
                        <td>General-purpose caching</td>
                        <td>May evict frequently-accessed keys that happen to not be accessed recently during a burst of new data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>allkeys-lfu</td>
                        <td>Evict least frequently used key across all keys</td>
                        <td>Caching with power-law access patterns</td>
                        <td>Better hit rate than LRU for most workloads. New keys start with a frequency counter of 5 to avoid premature eviction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>volatile-lru</td>
                        <td>Evict least recently used key among keys with TTL set</td>
                        <td>Mixed workload: some persistent, some cached</td>
                        <td>Keys without TTL are never evicted. Risk: if too few keys have TTL, eviction has limited candidates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>volatile-ttl</td>
                        <td>Evict keys with the shortest remaining TTL</td>
                        <td>Session stores where stale sessions should go first</td>
                        <td>Does not consider access patterns. A key accessed 1 second ago might be evicted if its TTL is shortest.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>allkeys-random</td>
                        <td>Evict a random key</td>
                        <td>Uniform access distribution (rare)</td>
                        <td>Worst hit rate for non-uniform workloads. Only makes sense when all keys are accessed equally.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Approximated LRU: Why Not Exact?</strong>
                    <br />
                    Exact LRU requires maintaining a doubly-linked list of all keys ordered by access time —
                    this would consume 16 bytes per key (two pointers) and require updating the list on every
                    access (cache line invalidation). With 100M keys, that is 1.6GB of overhead just for LRU
                    tracking. Instead, Redis uses <strong>approximated LRU</strong>: it samples 5 random keys
                    (configurable via <code>maxmemory-samples</code>) and evicts the one with the oldest access
                    time. With a sample size of 10, the approximation is nearly indistinguishable from true
                    LRU in practice, at zero memory overhead.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Expiration: Lazy + Active
                </h3>
                <p>
                  Keys with TTL are expired using a <strong>dual strategy</strong> that balances CPU usage
                  and memory reclamation:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Lazy expiration:</strong> When a key is accessed, check if it has expired. If yes,
                    delete it and return nil. Cost: zero CPU when keys are not accessed. Risk: expired keys
                    that are never accessed again waste memory indefinitely.
                  </li>
                  <li>
                    <strong>Active expiration:</strong> A background task runs 10 times per second. It randomly
                    samples 20 keys with TTL set. If more than 25% are expired, it samples 20 more. This
                    adaptive loop ensures expired keys are cleaned up within seconds, even if never accessed.
                    The 25% threshold prevents the expiration loop from consuming too much CPU.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Memory Optimization Techniques
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📦',
                      title: 'Compact Encodings',
                      desc: 'Use listpack for small hashes/lists/sorted sets, intset for small integer sets. These save 60-80% memory compared to their full-featured counterparts. Configure thresholds based on your data size distribution.',
                    },
                    {
                      icon: '🔑',
                      title: 'Short Key Names',
                      desc: 'Every key is an SDS (Simple Dynamic String) with a header. "user:session:abc123" (22 bytes) is better than "user_session_token_for_authentication_abc123" (43 bytes). With 100M keys, this saves 2.1GB.',
                    },
                    {
                      icon: '📐',
                      title: 'Hash Packing',
                      desc: 'Instead of 1000 top-level keys, group related data into hashes: HSET user:1 name "Alice" age 30 city "NYC". One hash with listpack encoding uses far less memory than 3 separate string keys.',
                    },
                    {
                      icon: '🗜️',
                      title: 'Value Compression',
                      desc: 'Application-level compression (snappy, lz4) for large string values. A 10KB JSON blob compresses to ~2KB. The CPU cost of decompression (microseconds) is negligible compared to the memory savings.',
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

          {/* ============ PERSISTENCE STRATEGIES ============ */}
          <section id="persistence">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Persistence Strategies
                </h2>
                <p>
                  The fundamental paradox of an in-memory store: data in RAM disappears on power loss,
                  but writing to disk on every operation would destroy the sub-millisecond latency that
                  justifies using an in-memory store. The persistence layer must resolve this tension
                  with configurable trade-offs between durability and performance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 1: RDB Snapshots (Point-in-Time Dumps)
                </h3>
                <p>
                  RDB creates a complete binary snapshot of the entire dataset at configured intervals.
                  The snapshot is written to disk as a single compact file that can be used to reconstruct
                  the entire database state.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">RDB Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Trigger RDB snapshot when:
save 900 1       # 900 seconds (15 min) if at least 1 key changed
save 300 10      # 300 seconds (5 min) if at least 10 keys changed
save 60 10000    # 60 seconds (1 min) if at least 10000 keys changed

# How it works:
# 1. Parent process calls fork() — creates child with identical memory
# 2. Child process writes entire dataset to temp RDB file
# 3. OS uses copy-on-write: child sees frozen snapshot, parent continues serving
# 4. Child completes write, atomically replaces old RDB file
# 5. Parent memory grows only for pages modified during snapshot

# Risk: Data written after last snapshot and before crash is LOST
# With "save 60 10000": up to 60 seconds of data loss`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>RDB Advantage</th>
                        <th>RDB Disadvantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recovery Speed</td>
                        <td>Very fast — load binary file directly into memory. 10GB dataset loads in ~10 seconds.</td>
                        <td>No incremental restore. Must load entire snapshot even if only 1 key changed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Loss Window</td>
                        <td>Configurable interval (1 min to 15 min typical).</td>
                        <td>All changes since last snapshot are lost on crash. Unacceptable for financial data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Runtime Performance</td>
                        <td>Zero impact on reads/writes — snapshot happens in a forked child process.</td>
                        <td>fork() can cause latency spike (10-100ms for large datasets). Copy-on-write can temporarily double memory usage under heavy writes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File Size</td>
                        <td>Compact binary format. 10GB in-memory dataset produces ~5-8GB RDB file.</td>
                        <td>Cannot do incremental backups. Each snapshot is the full dataset.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 2: AOF (Append-Only File)
                </h3>
                <p>
                  AOF logs every write command to an append-only file. On restart, the server replays
                  the log to reconstruct state. This provides much stronger durability guarantees than
                  RDB at the cost of larger files and slightly lower write throughput.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">AOF Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Enable AOF
appendonly yes

# Fsync policies (the durability vs. performance knob):
# appendfsync always    # Fsync after every write. Safest. ~1000 ops/sec (100x slower)
# appendfsync everysec  # Fsync once per second. DEFAULT. Lose 1 sec of data max.
appendfsync everysec
# appendfsync no        # Let OS decide when to flush. Fastest. Risk: 30+ sec data loss.

# AOF rewriting (compaction):
# Over time, AOF grows unbounded. Rewriting compacts it:
# Before rewrite: SET x 1, SET x 2, SET x 3, DEL x, SET x 4  (5 commands)
# After rewrite:  SET x 4                                       (1 command)
auto-aof-rewrite-percentage 100   # Rewrite when AOF is 2x last rewrite size
auto-aof-rewrite-min-size 64mb    # Don't rewrite if AOF < 64MB`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 3: Hybrid Persistence (RDB + AOF)
                </h3>
                <p>
                  The hybrid approach combines the fast recovery of RDB with the minimal data loss of AOF.
                  During AOF rewrite, instead of writing the full command log, the rewriter produces an
                  <strong> RDB preamble followed by AOF tail</strong>. On restart, the server loads the RDB
                  portion (fast binary load), then replays only the AOF commands appended after the RDB was
                  generated.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Hybrid Persistence</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Enable hybrid persistence
aof-use-rdb-preamble yes

# Resulting AOF file structure:
# [RDB binary data ... ]  ← Fast to load (seconds)
# [AOF commands since RDB] ← Small, replayed after RDB load
#
# Recovery time comparison (10GB dataset, 30 sec of post-snapshot writes):
# Pure RDB:     ~10 sec load  |  30 sec data loss window
# Pure AOF:     ~120 sec load |  1 sec data loss window
# Hybrid:       ~12 sec load  |  1 sec data loss window  ← Best of both`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Production Recommendation</strong>
                    <br />
                    Use hybrid persistence (<code>aof-use-rdb-preamble yes</code>) with{' '}
                    <code>appendfsync everysec</code>. This gives you fast recovery (RDB speed), minimal
                    data loss (at most 1 second), and reasonable disk I/O overhead. The only scenario where
                    pure RDB is acceptable is a pure cache layer where data loss is tolerable. The only
                    scenario where <code>appendfsync always</code> is justified is financial transaction
                    logging where every operation must survive a crash.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The fork() Problem</strong>
                    <br />
                    Both RDB snapshots and AOF rewrites use <code>fork()</code> to create a child process.
                    On Linux, fork() is cheap for small processes but can take <strong>10-100ms for a 10GB+
                    Redis instance</strong> because the OS must copy the page table (not the data, thanks to
                    copy-on-write, but the table itself). During this time, the main thread is blocked —
                    all client requests are queued. For latency-sensitive workloads, schedule persistence
                    during off-peak hours or use replicas for persistence (let the replica fork while
                    the master serves traffic uninterrupted).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CLUSTER ARCHITECTURE ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  Cluster Architecture
                </h2>
                <p>
                  A single <TechTooltip techId="redis">Redis</TechTooltip> node, no matter how powerful,
                  eventually hits the limits of a single machine: 256-512GB of RAM and 100-200K ops/sec.
                  Clustering distributes data across multiple nodes, enabling <strong>linear horizontal
                  scaling</strong> — doubling nodes roughly doubles capacity and throughput.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'var(--bg-secondary)', borderRadius: 16, padding: '32px 16px', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="kvGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="kvClientGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>
                      <linearGradient id="kvProxyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#7c3aed" />
                      </linearGradient>
                      <linearGradient id="kvNodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <linearGradient id="kvReplicaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <linearGradient id="kvSentinelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="kvMemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#0891b2" />
                      </linearGradient>
                      <marker id="kvArrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#94a3b8" />
                      </marker>
                      <marker id="kvArrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#60a5fa" />
                      </marker>
                      <marker id="kvArrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#34d399" />
                      </marker>
                    </defs>
                    <rect width="900" height="620" fill="url(#kvGrid)" rx="12" />

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Key-Value Store Cluster Architecture</text>

                    {/* Clients */}
                    <rect x="50" y="55" width="100" height="40" rx="8" fill="url(#kvClientGrad)" opacity="0.9" />
                    <text x="100" y="80" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Client 1</text>
                    <rect x="180" y="55" width="100" height="40" rx="8" fill="url(#kvClientGrad)" opacity="0.9" />
                    <text x="230" y="80" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Client 2</text>
                    <rect x="310" y="55" width="100" height="40" rx="8" fill="url(#kvClientGrad)" opacity="0.9" />
                    <text x="360" y="80" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Client 3</text>
                    <text x="450" y="73" textAnchor="middle" fill="#94a3b8" fontSize="10">...</text>
                    <rect x="490" y="55" width="100" height="40" rx="8" fill="url(#kvClientGrad)" opacity="0.9" />
                    <text x="540" y="80" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Client N</text>

                    {/* Arrows from clients to proxy */}
                    <line x1="100" y1="95" x2="350" y2="135" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#kvArrow)" strokeDasharray="4,3" />
                    <line x1="230" y1="95" x2="370" y2="135" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#kvArrow)" strokeDasharray="4,3" />
                    <line x1="360" y1="95" x2="400" y2="135" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#kvArrow)" strokeDasharray="4,3" />
                    <line x1="540" y1="95" x2="450" y2="135" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#kvArrow)" strokeDasharray="4,3" />

                    {/* Redis Proxy / Smart Client */}
                    <rect x="280" y="135" width="250" height="48" rx="10" fill="url(#kvProxyGrad)" opacity="0.9" />
                    <text x="405" y="157" textAnchor="middle" fill="white" fontSize="12" fontWeight="700">Redis Proxy / Smart Client</text>
                    <text x="405" y="173" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">CRC16(key) mod 16384 = slot routing</text>

                    {/* Arrow from proxy to hash slot routing */}
                    <line x1="405" y1="183" x2="405" y2="210" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#kvArrow)" />

                    {/* Hash Slot Routing */}
                    <rect x="250" y="210" width="310" height="40" rx="8" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="405" y="226" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Hash Slot Routing (16384 slots)</text>
                    <text x="405" y="242" textAnchor="middle" fill="#a78bfa" fontSize="9">Slots 0-5460 → Node A | 5461-10922 → Node B | 10923-16383 → Node C</text>

                    {/* Arrows from routing to nodes */}
                    <line x1="330" y1="250" x2="150" y2="300" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#kvArrow)" />
                    <line x1="405" y1="250" x2="405" y2="300" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#kvArrow)" />
                    <line x1="480" y1="250" x2="660" y2="300" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#kvArrow)" />

                    {/* Node A */}
                    <rect x="50" y="300" width="200" height="100" rx="10" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="150" y="320" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Redis Node A (Master)</text>
                    <text x="150" y="338" textAnchor="middle" fill="#f87171" fontSize="9">Slots 0-5460</text>
                    {/* Memory + Persistence inside node */}
                    <rect x="65" y="348" width="80" height="22" rx="4" fill="url(#kvMemGrad)" opacity="0.8" />
                    <text x="105" y="363" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">Memory</text>
                    <rect x="155" y="348" width="80" height="22" rx="4" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" strokeWidth="0.5" />
                    <text x="195" y="363" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="600">RDB + AOF</text>
                    <text x="150" y="390" textAnchor="middle" fill="#94a3b8" fontSize="8">100K+ ops/sec | &lt;1ms</text>

                    {/* Node B */}
                    <rect x="305" y="300" width="200" height="100" rx="10" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="405" y="320" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Redis Node B (Master)</text>
                    <text x="405" y="338" textAnchor="middle" fill="#f87171" fontSize="9">Slots 5461-10922</text>
                    <rect x="320" y="348" width="80" height="22" rx="4" fill="url(#kvMemGrad)" opacity="0.8" />
                    <text x="360" y="363" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">Memory</text>
                    <rect x="410" y="348" width="80" height="22" rx="4" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" strokeWidth="0.5" />
                    <text x="450" y="363" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="600">RDB + AOF</text>
                    <text x="405" y="390" textAnchor="middle" fill="#94a3b8" fontSize="8">100K+ ops/sec | &lt;1ms</text>

                    {/* Node C */}
                    <rect x="560" y="300" width="200" height="100" rx="10" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="660" y="320" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Redis Node C (Master)</text>
                    <text x="660" y="338" textAnchor="middle" fill="#f87171" fontSize="9">Slots 10923-16383</text>
                    <rect x="575" y="348" width="80" height="22" rx="4" fill="url(#kvMemGrad)" opacity="0.8" />
                    <text x="615" y="363" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">Memory</text>
                    <rect x="665" y="348" width="80" height="22" rx="4" fill="rgba(148,163,184,0.2)" stroke="#94a3b8" strokeWidth="0.5" />
                    <text x="705" y="363" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontWeight="600">RDB + AOF</text>
                    <text x="660" y="390" textAnchor="middle" fill="#94a3b8" fontSize="8">100K+ ops/sec | &lt;1ms</text>

                    {/* Cluster Bus between nodes */}
                    <line x1="250" y1="335" x2="305" y2="335" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3,3" markerEnd="url(#kvArrowGreen)" />
                    <line x1="505" y1="335" x2="560" y2="335" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3,3" markerEnd="url(#kvArrowGreen)" />
                    <text x="277" y="330" textAnchor="middle" fill="#6ee7b7" fontSize="7">Gossip</text>
                    <text x="533" y="330" textAnchor="middle" fill="#6ee7b7" fontSize="7">Gossip</text>

                    {/* Replication arrows */}
                    <line x1="150" y1="400" x2="150" y2="445" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#kvArrow)" />
                    <text x="170" y="430" fill="#fbbf24" fontSize="8">Async Repl.</text>
                    <line x1="405" y1="400" x2="405" y2="445" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#kvArrow)" />
                    <text x="425" y="430" fill="#fbbf24" fontSize="8">Async Repl.</text>
                    <line x1="660" y1="400" x2="660" y2="445" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#kvArrow)" />
                    <text x="680" y="430" fill="#fbbf24" fontSize="8">Async Repl.</text>

                    {/* Replicas */}
                    <rect x="70" y="445" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.7" />
                    <text x="150" y="470" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica A1 (Read)</text>
                    <rect x="325" y="445" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.7" />
                    <text x="405" y="470" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica B1 (Read)</text>
                    <rect x="580" y="445" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.7" />
                    <text x="660" y="470" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica C1 (Read)</text>

                    {/* Second set of replicas */}
                    <rect x="70" y="495" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.5" />
                    <text x="150" y="520" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica A2 (Read)</text>
                    <rect x="325" y="495" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.5" />
                    <text x="405" y="520" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica B2 (Read)</text>
                    <rect x="580" y="495" width="160" height="40" rx="8" fill="url(#kvReplicaGrad)" opacity="0.5" />
                    <text x="660" y="520" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Replica C2 (Read)</text>

                    {/* Sentinel cluster */}
                    <rect x="720" y="135" width="160" height="105" rx="10" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="800" y="155" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Sentinel Cluster</text>
                    <rect x="735" y="165" width="56" height="26" rx="4" fill="url(#kvSentinelGrad)" opacity="0.8" />
                    <text x="763" y="182" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">S1</text>
                    <rect x="799" y="165" width="56" height="26" rx="4" fill="url(#kvSentinelGrad)" opacity="0.8" />
                    <text x="827" y="182" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">S2</text>
                    <rect x="767" y="198" width="56" height="26" rx="4" fill="url(#kvSentinelGrad)" opacity="0.8" />
                    <text x="795" y="215" textAnchor="middle" fill="white" fontSize="8" fontWeight="600">S3</text>
                    <text x="800" y="234" textAnchor="middle" fill="#94a3b8" fontSize="8">Monitors + Failover</text>

                    {/* Sentinel monitoring arrows */}
                    <line x1="720" y1="200" x2="250" y2="330" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="720" y1="200" x2="505" y2="330" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="750" y1="220" x2="660" y2="300" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Cluster Bus label */}
                    <rect x="270" y="555" width="360" height="38" rx="8" fill="rgba(52,211,153,0.08)" stroke="#34d399" strokeWidth="1" />
                    <text x="450" y="573" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Cluster Bus (Port + 10000) — Gossip Protocol</text>
                    <text x="450" y="587" textAnchor="middle" fill="#94a3b8" fontSize="9">Heartbeat, failure detection, config propagation, slot migration</text>

                    {/* Arrows from replicas area to cluster bus */}
                    <line x1="150" y1="535" x2="310" y2="555" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="405" y1="535" x2="405" y2="555" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="660" y1="535" x2="590" y2="555" stroke="#34d399" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Legend */}
                    <rect x="20" y="560" width="8" height="8" rx="2" fill="#3b82f6" />
                    <text x="34" y="568" fill="#94a3b8" fontSize="8">Client</text>
                    <rect x="75" y="560" width="8" height="8" rx="2" fill="#8b5cf6" />
                    <text x="89" y="568" fill="#94a3b8" fontSize="8">Proxy</text>
                    <rect x="120" y="560" width="8" height="8" rx="2" fill="#ef4444" />
                    <text x="134" y="568" fill="#94a3b8" fontSize="8">Master</text>
                    <rect x="175" y="560" width="8" height="8" rx="2" fill="#f59e0b" />
                    <text x="189" y="568" fill="#94a3b8" fontSize="8">Replica</text>
                    <rect x="230" y="560" width="8" height="8" rx="2" fill="#10b981" />
                    <text x="244" y="568" fill="#94a3b8" fontSize="8">Sentinel</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Hash Slot Partitioning
                </h3>
                <p>
                  The cluster divides the keyspace into <strong>16384 hash slots</strong>. Each key is
                  mapped to a slot using the formula: <code>SLOT = CRC16(key) mod 16384</code>. Each
                  master node is responsible for a subset of slots. This design was chosen over consistent
                  hashing for several reasons:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Fixed slot count:</strong> 16384 slots is small enough that the full slot-to-node
                    mapping fits in approximately 2KB of cluster state (16384 bits = 2KB bitmap). This is
                    exchanged between nodes via gossip and stored in every client's routing table.
                  </li>
                  <li>
                    <strong>Explicit assignment:</strong> Unlike consistent hashing where slots are determined by
                    hash position, Redis Cluster allows manual slot assignment. This enables operators to balance
                    load by moving specific slots between nodes, accounting for key access patterns that hash
                    functions cannot predict.
                  </li>
                  <li>
                    <strong>Hash tags:</strong> Keys containing curly braces are hashed on the content within
                    braces only. <code>{"user:{1234}:profile"}</code> and <code>{"user:{1234}:settings"}</code> map
                    to the same slot, enabling multi-key operations that would otherwise be impossible in a
                    sharded cluster.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Gossip Protocol and Cluster State
                </h3>
                <p>
                  Redis Cluster uses a <strong>gossip protocol</strong> on a dedicated cluster bus (node
                  port + 10000) for decentralized state management. Every node periodically sends PING
                  messages to random nodes, containing:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Node state:</strong> The sender's view of which nodes are up, down, or suspected
                    of failure. Each node maintains a <code>currentEpoch</code> (logical clock) to order
                    cluster configuration changes.
                  </li>
                  <li>
                    <strong>Slot ownership:</strong> The sender's bitmap of which slots it owns. If a node
                    receives conflicting slot ownership claims, the one with the higher epoch wins.
                  </li>
                  <li>
                    <strong>Failure detection:</strong> If a node does not respond to PING within
                    the <code>cluster-node-timeout</code> (default 15 seconds), the sender marks it as
                    PFAIL (probable fail). When a majority of master nodes report the same node as PFAIL,
                    it transitions to FAIL and failover begins.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Resharding: Live Slot Migration
                </h3>
                <p>
                  When adding or removing nodes, slots must be migrated between nodes <strong>without
                  downtime</strong>. The resharding process works as follows:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Mark Slot as Migrating/Importing',
                      desc: 'Source node sets slot state to MIGRATING; destination sets to IMPORTING. During migration, both nodes can serve requests for that slot with special redirect handling.',
                    },
                    {
                      title: 'Migrate Keys One by One',
                      desc: 'For each key in the migrating slot, the source sends MIGRATE command to the destination. MIGRATE is atomic: it serializes the key, transmits it, waits for confirmation, then deletes the local copy. During migration, if a client requests a key that has already moved, the source replies with ASK redirect to the destination.',
                    },
                    {
                      title: 'Update Slot Ownership',
                      desc: 'Once all keys are migrated, the destination node broadcasts a new configuration epoch claiming ownership of the slot. All nodes update their routing tables via gossip within milliseconds.',
                    },
                    {
                      title: 'Client Routing Table Update',
                      desc: 'Clients receive MOVED redirects for any requests to the old node. Smart clients cache the new routing table and update immediately. Proxy-based setups absorb this transparently.',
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
                    <strong>Why 16384 Slots?</strong>
                    <br />
                    Redis creator Salvatore Sanfilippo explained this choice: the gossip protocol exchanges
                    a bitmap of slot ownership in every PING/PONG message. With 16384 slots, this bitmap is
                    exactly 2KB — small enough to include in every heartbeat without bandwidth concerns.
                    With 65536 slots, it would be 8KB, and with 1 million slots, 122KB per message. At 10
                    heartbeats/second across 100 nodes, the gossip overhead would become significant. The
                    16384 number is a balance between granularity (enough slots for fine-grained distribution)
                    and overhead (small enough for efficient gossip).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REPLICATION & HIGH AVAILABILITY ============ */}
          <section id="replication">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Replication and High Availability
                </h2>
                <p>
                  A single master node is a single point of failure. If it crashes, all data for its hash
                  slots becomes unavailable. Replication solves this by maintaining one or more copies of
                  each master's data on replica nodes, enabling automatic failover when a master dies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Asynchronous Replication
                </h3>
                <p>
                  <TechTooltip techId="redis">Redis</TechTooltip> uses <strong>asynchronous replication</strong> by default.
                  The master does not wait for replicas to acknowledge writes before responding to the
                  client. This is a deliberate trade-off:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Async Replication</th>
                        <th>Sync Replication (Hypothetical)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Latency</td>
                        <td>Sub-millisecond (master only)</td>
                        <td>Network RTT to replica (0.5-2ms added)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Safety</td>
                        <td>Acknowledged writes may be lost if master crashes before replicating</td>
                        <td>No data loss — replica has every acknowledged write</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput</td>
                        <td>100K+ ops/sec (unaffected by replica count)</td>
                        <td>Decreases linearly with replica count and network latency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability</td>
                        <td>Replica failure does not affect master. Master serves normally.</td>
                        <td>Replica failure blocks master writes until failover completes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  Redis provides <code>WAIT numreplicas timeout</code> for applications that need stronger
                  guarantees on specific writes. This blocks the client until the specified number of
                  replicas acknowledge the write or the timeout expires. It is not full synchronous
                  replication — the replicas acknowledge receipt, not persistence — but it significantly
                  reduces the data loss window.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Full Resynchronization vs. Partial Resync
                </h3>
                <p>
                  When a replica connects to a master (initially or after disconnection), it must
                  synchronize:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Initial Full Sync',
                      desc: 'Master triggers BGSAVE (RDB snapshot). While snapshotting, all new writes are buffered in a replication backlog (circular buffer, default 1MB). Once snapshot completes, master sends the RDB file to the replica, followed by the buffered writes. Replica discards its old data and loads the snapshot.',
                    },
                    {
                      title: 'Ongoing Replication Stream',
                      desc: 'After initial sync, the master streams every write command to the replica in real time. Each command has a replication offset (monotonically increasing). The replica tracks its offset to know how far behind it is.',
                    },
                    {
                      title: 'Partial Resync (After Brief Disconnect)',
                      desc: 'If a replica disconnects briefly and reconnects, it sends its last known replication offset and master replication ID. If the offset is still within the replication backlog, the master sends only the missed commands (partial resync) — far cheaper than a full re-snapshot. This is why the backlog size matters: too small and any brief outage triggers a full resync.',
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
                  Sentinel: Automated Failover
                </h3>
                <p>
                  Redis Sentinel is a separate process that monitors master and replica nodes, detects
                  failures, and orchestrates automatic failover. A Sentinel deployment uses an odd number
                  of instances (typically 3 or 5) to achieve quorum-based consensus.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Sentinel Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# sentinel.conf
sentinel monitor mymaster 192.168.1.10 6379 2
# "2" = quorum — minimum sentinels that must agree on failure

sentinel down-after-milliseconds mymaster 5000
# Mark master as subjectively down after 5 seconds of no response

sentinel failover-timeout mymaster 60000
# Abort failover if not complete within 60 seconds

sentinel parallel-syncs mymaster 1
# Number of replicas to resync simultaneously after failover
# Higher = faster recovery, but more bandwidth during transition

# Failover sequence:
# 1. Sentinel detects master is not responding (SDOWN - subjective down)
# 2. Sentinel asks other sentinels — if quorum agrees → ODOWN (objective down)
# 3. A sentinel is elected as leader (Raft-like leader election)
# 4. Leader selects best replica (most data, lowest replication offset)
# 5. Leader promotes replica to master (SLAVEOF NO ONE)
# 6. Other replicas are reconfigured to replicate from new master
# 7. Sentinel publishes new master address — clients update connections`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Data Loss During Failover</strong>
                    <br />
                    Because replication is asynchronous, the promoted replica may be missing the most recent
                    writes that the old master accepted but did not replicate before crashing. The data loss
                    window equals the replication lag at the moment of failure — typically milliseconds under
                    normal load, but potentially seconds during network partitions. For use cases where this
                    is unacceptable (e.g., financial transactions), use <code>WAIT</code> on critical writes
                    or consider a CP system like etcd or ZooKeeper instead.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cluster-Integrated Failover (Redis Cluster Mode)
                </h3>
                <p>
                  In Redis Cluster mode, failover is handled by the cluster itself without separate
                  Sentinel processes. When a master is marked as FAIL by the majority of masters, the
                  master's replica with the lowest replication offset initiates an election. Other masters
                  vote, and if a majority approves, the replica is promoted and broadcasts its new
                  configuration epoch. This is simpler operationally (no separate Sentinel deployment)
                  but requires a cluster of at least 3 masters to maintain quorum.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Production Topology</strong>
                    <br />
                    For a production Redis Cluster, the recommended minimum is <strong>3 masters + 3 replicas</strong>{' '}
                    (6 nodes total), spread across 3 availability zones. Each master has one replica in a
                    different AZ. This survives the loss of any single AZ without data unavailability. For
                    higher read throughput, add additional replicas (up to 2-3 per master). For higher
                    capacity, add more master nodes and rebalance hash slots.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PUB/SUB & STREAMS ============ */}
          <section id="pubsub">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Pub/Sub and Streams
                </h2>
                <p>
                  Beyond key-value storage, a modern key-value store serves as a <strong>real-time
                  message broker</strong>. Redis provides two messaging primitives with fundamentally
                  different semantics: Pub/Sub (fire-and-forget) and Streams (persistent, replayable logs).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pub/Sub: Fire-and-Forget Messaging
                </h3>
                <p>
                  Pub/Sub is the simplest messaging model. Publishers send messages to channels;
                  subscribers receive messages from channels they have subscribed to. There is no
                  persistence — if a subscriber is offline when a message is published, it misses the
                  message permanently.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pub/Sub Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Subscriber (Client 1):
SUBSCRIBE notifications:user:1234
# Blocks and waits for messages...

# Publisher (Client 2):
PUBLISH notifications:user:1234 '{"type":"new_follower","from":"user:5678"}'
# Returns: (integer) 1  ← number of subscribers who received it

# Pattern-based subscription:
PSUBSCRIBE notifications:user:*
# Receives messages from ALL user notification channels

# In Redis Cluster:
# Pub/Sub is broadcast to ALL nodes — not routed by slot
# Every node forwards PUBLISH to every other node
# This means Pub/Sub does NOT scale with cluster size for throughput`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Pub/Sub</th>
                        <th>Streams</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Persistence</td>
                        <td style={{ color: '#ef4444' }}>No — messages are lost if no subscriber is connected</td>
                        <td style={{ color: '#10b981' }}>Yes — messages are stored and can be replayed</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consumer Groups</td>
                        <td style={{ color: '#ef4444' }}>No — every subscriber gets every message</td>
                        <td style={{ color: '#10b981' }}>Yes — messages are distributed across group members</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Acknowledgment</td>
                        <td style={{ color: '#ef4444' }}>No — fire-and-forget</td>
                        <td style={{ color: '#10b981' }}>Yes — XACK confirms processing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ordering</td>
                        <td>Per-channel FIFO</td>
                        <td>Global FIFO with timestamp-based IDs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Backpressure</td>
                        <td style={{ color: '#ef4444' }}>No — slow subscribers may miss messages</td>
                        <td style={{ color: '#10b981' }}>Yes — MAXLEN caps stream size, consumers read at own pace</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Real-time notifications, chat, live updates</td>
                        <td>Event sourcing, job queues, audit logs, IoT telemetry</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Streams: Persistent Event Logs with Consumer Groups
                </h3>
                <p>
                  Streams are Redis's answer to <TechTooltip techId="kafka">Kafka</TechTooltip>-style
                  event streaming within the key-value store. Each stream is an append-only log of
                  field-value pairs, identified by a unique ID (timestamp-sequence). Consumer groups
                  enable distributed processing where each message is delivered to exactly one consumer
                  in the group.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Stream Consumer Group Pattern</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# === Event Producer (e.g., API Server) ===
# Add order event to stream (auto-generate ID with *)
XADD orders * order_id "ORD-9876" user_id "U-1234" amount "49.99" status "created"
# Returns: "1708100000000-0" (timestamp-sequence ID)

# Cap stream length to prevent unbounded memory growth
XADD orders MAXLEN ~ 1000000 * order_id "ORD-9877" ...
# "~" means approximate trimming (more efficient than exact)

# === Create Consumer Groups ===
XGROUP CREATE orders payment-processors $ MKSTREAM
XGROUP CREATE orders inventory-updaters $ MKSTREAM
XGROUP CREATE orders analytics-pipeline $ MKSTREAM

# === Consumer (e.g., Payment Worker) ===
# Read new messages assigned to this consumer
XREADGROUP GROUP payment-processors worker-1 COUNT 10 BLOCK 2000 STREAMS orders >
# ">" means: only deliver messages not yet assigned to any consumer

# Process payment...then acknowledge
XACK orders payment-processors 1708100000000-0

# === Dead Letter Handling ===
# Claim messages stuck with crashed consumers (pending > 5 minutes)
XAUTOCLAIM orders payment-processors worker-2 300000 0-0 COUNT 25
# Transfers ownership from dead consumer to worker-2

# === Monitoring ===
XINFO GROUPS orders
# Shows: pending messages, last-delivered-id, consumers per group
XINFO CONSUMERS orders payment-processors
# Shows: pending count, idle time per consumer`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>When to Use Streams vs. External Message Queues</strong>
                    <br />
                    Use Redis Streams when: the event volume fits in memory (millions, not billions, of events),
                    you need sub-millisecond delivery latency, your consumers are fast enough to keep up in
                    real time, and you want operational simplicity (no separate Kafka/RabbitMQ cluster to manage).
                    <br /><br />
                    Use <TechTooltip techId="kafka">Kafka</TechTooltip> when: you need to retain terabytes of
                    events on disk, replay events from days or weeks ago, handle millions of events per second
                    per partition, or need cross-datacenter replication of event logs. The key difference is
                    that Kafka is disk-optimized for throughput while Redis Streams is memory-optimized for latency.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pub/Sub in Cluster Mode: The Broadcast Problem
                </h3>
                <p>
                  In Redis Cluster, Pub/Sub messages are <strong>broadcast to every node</strong>. When a
                  client publishes to a channel, the message is forwarded across the cluster bus to all
                  master and replica nodes. This means Pub/Sub throughput does not scale with cluster
                  size — adding more nodes actually increases the broadcast overhead.
                </p>
                <p>
                  Redis 7.0 introduced <strong>Sharded Pub/Sub</strong>, which routes channel messages
                  to the specific node that owns the channel's hash slot. This provides scalable Pub/Sub
                  where adding nodes increases total message throughput, at the cost of requiring channel
                  names to map to predictable slots.
                </p>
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
                  The key-value store uses the <strong>RESP (Redis Serialization Protocol)</strong> — a
                  simple, human-readable, binary-safe protocol that is one of the reasons for Redis's
                  widespread adoption. Every client library in every language implements RESP, making the
                  store language-agnostic. Here we define the core API surface.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Operations
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Command</th>
                        <th>Syntax</th>
                        <th>Time Complexity</th>
                        <th>Design Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>SET</code></td>
                        <td><code>SET key value [EX sec] [PX ms] [NX|XX]</code></td>
                        <td>O(1)</td>
                        <td>NX = set only if not exists (distributed lock primitive). XX = set only if exists. EX/PX sets TTL atomically — no race between SET and EXPIRE.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>GET key</code></td>
                        <td>O(1)</td>
                        <td>Returns nil for non-existent or expired keys. Single-threaded model means GET never reads partial writes — always consistent.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DEL</code></td>
                        <td><code>DEL key [key ...]</code></td>
                        <td>O(1) per string key, O(N) for collections</td>
                        <td>For large collections (millions of elements), use UNLINK instead — it frees memory in a background thread without blocking.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>INCR</code></td>
                        <td><code>INCR key</code></td>
                        <td>O(1)</td>
                        <td>Atomic increment. No race conditions because of single-threaded model. Foundation for rate limiters and counters.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>HSET</code></td>
                        <td><code>HSET key field value [field value ...]</code></td>
                        <td>O(1) per field</td>
                        <td>Hash fields can be updated independently. Memory-efficient for objects with many small fields (uses listpack under threshold).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>ZADD</code></td>
                        <td><code>ZADD key [NX|XX] [GT|LT] score member</code></td>
                        <td>O(log N)</td>
                        <td>GT = only update if new score is greater. Used for leaderboards where you only care about high scores.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Distributed Lock Pattern (SET NX)
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Distributed Lock with SET NX</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Acquire lock (atomic SET + TTL)
SET resource:lock <unique-token> NX EX 30
# NX = only set if key doesn't exist (mutex semantics)
# EX 30 = auto-expire after 30 seconds (prevents deadlocks from crashed holders)
# <unique-token> = random UUID — prevents releasing someone else's lock

# If SET returns OK → lock acquired
# If SET returns nil → lock held by another client, retry with backoff

# Release lock (must verify ownership first)
# Use Lua script for atomicity:
EVAL "if redis.call('GET', KEYS[1]) == ARGV[1] then
        return redis.call('DEL', KEYS[1])
      else
        return 0
      end" 1 resource:lock <unique-token>
# Why Lua? Because GET + DEL is not atomic — another client could acquire
# the lock between our GET and DEL. Lua scripts run atomically.

# For multi-node safety, use Redlock algorithm:
# Acquire lock on majority (N/2+1) of independent Redis nodes
# This survives single-node failures but adds latency and complexity`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Pipeline and Transaction Patterns
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pipelining and MULTI/EXEC</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# === PIPELINING (batch commands to reduce round trips) ===
# Without pipeline: 100 commands x 0.5ms RTT = 50ms total
# With pipeline: 100 commands in 1 round trip = 0.5ms + processing

PIPELINE
  SET user:1:name "Alice"
  SET user:1:email "alice@example.com"
  INCR page:views:home
  EXPIRE session:abc123 3600
EXEC
# All 4 commands sent in one TCP packet, responses returned together

# === MULTI/EXEC (atomic transaction) ===
MULTI                          # Start transaction
  DEBIT account:A 100          # These commands are QUEUED, not executed
  CREDIT account:B 100
  XADD transfers * from A to B amount 100
EXEC                           # All 3 execute atomically (all or none)
# No other client sees intermediate state (A debited but B not credited)

# WATCH for optimistic locking:
WATCH account:A               # Monitor key for changes
balance = GET account:A       # Read current balance
MULTI
  SET account:A (balance - 100)
EXEC
# If another client modified account:A between WATCH and EXEC,
# the transaction is ABORTED (returns nil) — client retries`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Pipelining vs. MULTI/EXEC</strong>
                    <br />
                    Pipelining is a <strong>network optimization</strong> — it batches commands to reduce
                    round-trip latency but provides no atomicity guarantees. Commands in a pipeline can be
                    interleaved with commands from other clients. MULTI/EXEC is an <strong>atomicity
                    guarantee</strong> — all commands in the transaction execute without interruption. In
                    practice, combine both: pipeline your MULTI/EXEC block for both network efficiency and
                    atomic execution.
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
                  Here are the most likely bottlenecks in a distributed key-value store and how to
                  address each one. Interviewers often ask: "What would fail first if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Exhaustion</td>
                        <td>Dataset grows beyond maxmemory limit. No eviction policy set or all keys are non-volatile.</td>
                        <td>Set <code>maxmemory</code> with <code>allkeys-lfu</code> eviction. Monitor <code>used_memory</code> vs <code>maxmemory</code> with <TechTooltip techId="prometheus">Prometheus</TechTooltip> alerts at 80% threshold.</td>
                        <td>OOM errors on writes. If no eviction policy, all writes fail. If OS kills the process, total data loss for that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Key</td>
                        <td>A single key (e.g., viral counter, popular session) receives disproportionate traffic, saturating one node.</td>
                        <td>Read replicas for read-heavy hot keys. Client-side caching (Redis 6+ server-assisted invalidation). Key splitting: shard a counter across N sub-keys and sum on read.</td>
                        <td>Single node becomes bottleneck. p99 latency spikes from &lt;1ms to 10-50ms. Other keys on the same node suffer collateral latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large Key (Big Key)</td>
                        <td>A single key holds millions of elements (e.g., a sorted set with 10M members). DEL blocks the event loop.</td>
                        <td>Use UNLINK instead of DEL (async free). Set <code>lazyfree-lazy-eviction yes</code>. Design data models to avoid big keys: shard a 10M-member set across 100 keys of 100K members each.</td>
                        <td>DEL of a 10M-element key blocks the event loop for 1-2 seconds. All 100K+ concurrent clients experience a latency spike.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fork Latency (Persistence)</td>
                        <td>RDB/AOF rewrite calls fork() on a large dataset. Page table copy takes 10-100ms, blocking the main thread.</td>
                        <td>Offload persistence to replicas (let the replica fork while master serves). Schedule BGSAVE during off-peak. Use instance sizes of 25GB or less to keep fork time under 50ms.</td>
                        <td>All clients blocked during fork. At 100K ops/sec, a 100ms fork means 10,000 operations are delayed. SLA violations if p99 target is &lt;1ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Saturation</td>
                        <td>Bulk operations (MGET with 10K keys, large SCAN results) saturate the NIC bandwidth.</td>
                        <td>Limit batch sizes. Use client-side connection pooling. Enable TCP_NODELAY for small-payload workloads. Use RESP3 protocol for reduced overhead.</td>
                        <td>All clients on the same node experience increased latency. Packet loss causes TCP retransmissions, further amplifying delays.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster Slot Migration Storm</td>
                        <td>Resharding too many slots simultaneously during scaling events.</td>
                        <td>Migrate slots incrementally (1-2 at a time). Use <code>cluster-migration-barrier</code> to prevent all replicas from migrating simultaneously. Monitor with <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards.</td>
                        <td>Excessive ASK/MOVED redirects degrade client performance. Cross-node bandwidth saturated by migration traffic.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the hot key problem demonstrates you have operated key-value stores
                    in production. Say: "The biggest risk in this design is a hot key saturating a single
                    node. I would mitigate it with read replicas and client-side caching, and design the data
                    model to avoid single-key bottlenecks." This signals senior-level operational experience.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-memory storage</td>
                        <td>Sub-millisecond latency, 100K+ ops/sec, predictable performance</td>
                        <td>Limited by RAM capacity, 10-50x more expensive per GB than disk</td>
                        <td>The entire value proposition of a key-value store is speed. If we traded memory for disk, we would just have a slow database. Applications choose Redis specifically because it is in-memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-threaded event loop</td>
                        <td>No lock contention, no race conditions, atomic operations for free, simpler codebase</td>
                        <td>Cannot utilize multiple CPU cores for data operations. CPU-bound commands (KEYS *, SORT on large sets) block everything.</td>
                        <td>At 100K ops/sec, a single core is not the bottleneck — network I/O is. The lock-free model provides lower and more predictable latency than multi-threaded alternatives. Redis 6+ uses I/O threads for network parsing while keeping data operations single-threaded.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous replication</td>
                        <td>Write latency unaffected by replica count, master availability not dependent on replicas</td>
                        <td>Potential data loss on master failure (uncommitted writes to replicas)</td>
                        <td>For a cache layer, losing a few milliseconds of writes on failover is acceptable — the source of truth is in the database. For critical data, WAIT provides per-operation synchronous guarantees without penalizing all writes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash slots (not consistent hashing)</td>
                        <td>Explicit control over data distribution, manual rebalancing, hash tags for co-location</td>
                        <td>Fixed slot count (16384) limits maximum cluster granularity</td>
                        <td>Consistent hashing auto-balances but gives operators no control over hotspot mitigation. Hash slots let operators move specific hot slots to beefier nodes. The 16384 limit supports up to ~1000 nodes, which handles petabyte-scale deployments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RDB + AOF hybrid persistence</td>
                        <td>Fast recovery (RDB load speed) with minimal data loss (AOF durability)</td>
                        <td>Disk I/O overhead, fork latency for snapshots, more complex recovery logic</td>
                        <td>Pure RDB risks minutes of data loss. Pure AOF has slow recovery (replaying millions of commands). The hybrid gives the best of both: ~10 second recovery with at most 1 second of data loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Approximated LRU/LFU eviction</td>
                        <td>Zero memory overhead for eviction tracking, O(1) per eviction decision</td>
                        <td>Not perfectly optimal — occasionally evicts a slightly more useful key than true LRU/LFU would</td>
                        <td>With a sample size of 10, approximated LRU achieves 99%+ of the hit rate of true LRU. True LRU would cost 16 bytes per key (two pointers for doubly-linked list) = 1.6GB overhead for 100M keys. The 1% hit rate difference is not worth 1.6GB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gossip protocol (not centralized coordinator)</td>
                        <td>No single point of failure for cluster management, simple peer-to-peer protocol</td>
                        <td>Eventual consistency of cluster state, O(log N) convergence time, potential for split-brain during network partitions</td>
                        <td>A centralized coordinator (like ZooKeeper) adds operational complexity and is itself a SPOF. Gossip converges quickly (log N rounds for N nodes), and split-brain is mitigated by requiring majority agreement for failover.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    A Redis Cluster is an <strong>AP system</strong> (Availability + Partition Tolerance).
                    During a network partition, the majority partition continues serving reads and writes.
                    The minority partition becomes read-only (or unavailable, depending on configuration).
                    After the partition heals, the minority's data may be overwritten by the majority's state.
                    <br /><br />
                    Exception: Single-node <TechTooltip techId="redis">Redis</TechTooltip> with no replication
                    is technically a <strong>CP system</strong> — it is perfectly consistent (single-threaded,
                    no replicas to diverge) but unavailable during crashes. Adding async replicas shifts it
                    toward AP, as replicas may serve stale reads during failover.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Redis vs. Memcached: Why Not Simpler?</strong>
                    <br />
                    Memcached is a simpler key-value store: strings only, no persistence, no replication, no
                    pub/sub. If your use case is pure caching of string values with LRU eviction, Memcached
                    is lighter-weight and uses less memory per key. Redis wins when you need: rich data
                    structures (sorted sets for leaderboards, lists for queues), persistence (survive restarts),
                    pub/sub (real-time messaging), or Lua scripting (complex atomic operations). The additional
                    memory overhead (56B vs ~48B per key in Memcached) is the cost of this flexibility.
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
                  <li><span>1.</span>"Redis Internals" - Redis Official Documentation (redis.io/docs)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 5-6 on replication and partitioning</li>
                  <li><span>3.</span>"System Design Interview Vol. 1" by Alex Xu — Chapter 6: Design a Key-Value Store</li>
                  <li><span>4.</span>"Redis in Action" by Josiah Carlson (Manning) — Practical patterns and data modeling</li>
                  <li><span>5.</span>"Redis Cluster Specification" - redis.io/docs/reference/cluster-spec</li>
                  <li><span>6.</span>"Dynamo: Amazon's Highly Available Key-value Store" - Amazon (consistent hashing, eventual consistency)</li>
                  <li><span>7.</span>"The Redis Sentinel Documentation" - redis.io/docs/management/sentinel</li>
                  <li><span>8.</span>"jemalloc: A Scalable Concurrent malloc Implementation" by Jason Evans — Memory allocator design</li>
                  <li><span>9.</span>"An Introduction to Redis Streams" by Salvatore Sanfilippo — Design rationale for Streams</li>
                  <li><span>10.</span>"How Twitter Uses Redis at Scale" — Real-world usage patterns for timelines and caching</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology referenced in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default KeyValueStore;
