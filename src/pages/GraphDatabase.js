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
  { id: 'storage-model', label: 'Graph Storage Model' },
  { id: 'property-vs-rdf', label: 'Property Graph vs RDF' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'query-engine', label: 'Query Language & Traversal' },
  { id: 'algorithms', label: 'Graph Algorithms' },
  { id: 'partitioning', label: 'Partitioning & Distribution' },
  { id: 'caching', label: 'Caching & Query Optimization' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function GraphDatabase() {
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
            <h1 className="problem-detail__title">Design a Graph Database (like Neo4j)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Neo4j, Amazon, TigerGraph, Meta, LinkedIn</span>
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
                    <span className="summary-box__item-value">Design a distributed graph database engine with native graph storage, efficient traversals, and horizontal scalability</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Billions of nodes, tens of billions of edges, sub-millisecond single-hop traversals</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Index-free adjacency, graph partitioning, multi-hop traversal performance, distributed query planning</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Native graph storage, Cypher query engine, vertex-cut partitioning, traversal cache, WAL, B+ tree indexes</span>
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
                  A graph database is a storage engine purpose-built for data whose relationships are as
                  important as the data itself. Unlike relational databases where relationships are computed
                  at query time via JOIN operations, a graph database stores relationships as first-class
                  citizens alongside the data, enabling constant-time traversal regardless of dataset size.
                </p>
                <p>
                  <TechTooltip techId="neo4j">Neo4j</TechTooltip>, the most widely adopted graph database,
                  was first released in 2007 and has since become the industry standard for use cases
                  involving social networks, fraud detection, recommendation engines, knowledge graphs,
                  and network topology analysis. It pioneered the concept of <strong>native graph storage</strong>{' '}
                  with <strong>index-free adjacency</strong> — each node physically points to its neighbors,
                  eliminating the need for index lookups during traversal.
                </p>
                <p>
                  Designing a graph database tests deep understanding of storage engine internals, query
                  optimization for recursive traversals, graph theory algorithms, and the notoriously
                  difficult problem of partitioning highly connected data across distributed nodes.
                  This is one of the most technically demanding system design problems you will encounter.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Graph database design is less about web-scale request handling and more about storage
                    engine internals and query execution. Focus on how data is physically laid out on disk,
                    how traversals achieve O(1) per hop, and how you partition a graph without destroying
                    traversal locality. These are the areas interviewers probe deeply.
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
                  Step 1: Understand What Makes Graph Databases Different
                </h3>
                <p>
                  Before thinking about implementation, ask: <strong>why does a graph database exist at all?</strong>{' '}
                  What problem does it solve that relational databases cannot? The answer lies in one
                  fundamental operation: <strong>multi-hop traversal</strong>.
                </p>
                <ul className="inline-list">
                  <li><strong>Relational approach:</strong> To find friends-of-friends in a relational DB, you JOIN the
                    friendship table with itself. A 3-hop query (friends of friends of friends) requires 3 self-JOINs.
                    Each JOIN scans an index, and cost grows multiplicatively with depth. At 1 billion edges, a 4-hop
                    query can take minutes.</li>
                  <li><strong>Graph approach:</strong> Each node stores direct pointers to its neighbors. Traversing
                    one hop is a pointer dereference — O(1) regardless of total graph size. A 4-hop traversal
                    touches only the local neighborhood, not the entire dataset. This is the fundamental insight
                    that justifies a dedicated graph storage engine.</li>
                  <li><strong>The key metric:</strong> In a relational database, query time grows with dataset size.
                    In a graph database with index-free adjacency, query time grows with result size. This is
                    a paradigm shift.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When an interviewer hears you explain the O(1) per-hop traversal guarantee and contrast
                    it with the O(log N) index lookup per JOIN in relational databases, they know you
                    understand the fundamental reason graph databases exist — not just as a trendy technology,
                    but as a solution to a specific computational problem.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of building a graph database are equally difficult. We rank sub-problems
                  by complexity to know where to spend our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graph Partitioning</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Graphs have no natural partition boundaries. Cutting a dense social graph inevitably
                          separates highly connected nodes, causing cross-partition traversals that destroy
                          performance. This is an NP-hard optimization problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Native Storage Engine</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Achieving O(1) per-hop traversal requires a custom storage layout with fixed-size
                          records and direct physical pointers. You cannot layer this on top of a generic
                          key-value store without losing the performance guarantee.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Planning for Traversals</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Graph query optimization is fundamentally different from SQL optimization. The
                          planner must estimate traversal cardinality at each hop and choose between
                          breadth-first, depth-first, and bidirectional strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graph Algorithms at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Algorithms like PageRank and community detection are inherently iterative and
                          require full-graph scans. Running them on a distributed graph without excessive
                          network communication is challenging.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>ACID transactions on graph mutations are complex because a single logical operation
                          (e.g., deleting a node) requires modifying all adjacent relationships atomically.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Graph partitioning and the storage engine are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer will spend most of the time
                  probing your storage layout and partitioning strategy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the Data Model from Access Patterns
                </h3>
                <p>
                  The core access patterns of a graph database determine everything about its storage layout:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Single-hop traversal:</strong> Given node A, find all neighbors — must be O(1) per
                    neighbor. This mandates that each node stores a pointer to its relationship chain, and each
                    relationship stores pointers to the next relationship. No index consultation needed.
                  </li>
                  <li>
                    <strong>Multi-hop traversal:</strong> Given node A, find all nodes within K hops — must be
                    O(d^K) where d is average degree, NOT O(N) where N is total nodes. This requires
                    locality-preserving storage so traversal stays in nearby memory pages.
                  </li>
                  <li>
                    <strong>Property lookups:</strong> Find all nodes where name equals "Alice" — requires secondary
                    indexes (B+ trees or hash indexes) on property values. This is the one place we need indexes.
                  </li>
                  <li>
                    <strong>Pattern matching:</strong> Find all triangles (A-B-C-A) in the graph — requires the query
                    planner to decompose patterns into efficient traversal sequences, choosing starting nodes
                    that minimize intermediate result sets.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Design Principle</strong>
                    Every storage decision in our graph database serves one goal: make traversal a
                    pointer chase, not an index lookup. Indexes are used to find starting nodes.
                    Once you have a starting node, every subsequent hop is a direct memory/disk
                    pointer dereference. This is index-free adjacency — the defining characteristic
                    of a native graph database.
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
                      title: 'Storage Engine Design',
                      desc: 'Define the on-disk layout: fixed-size node records, relationship records, and property records. Each with direct physical pointers. This is the foundation everything else builds on.',
                    },
                    {
                      title: 'Query Language & Traversal Engine',
                      desc: 'Design the Cypher-like query parser, planner, and execution engine. The planner transforms declarative patterns into imperative traversal plans. The executor performs the actual pointer-chasing traversal.',
                    },
                    {
                      title: 'Graph Algorithms Layer',
                      desc: 'Build the computational engine for PageRank, shortest path, community detection. These require bulk-synchronous processing across the full graph, a fundamentally different access pattern from OLTP traversals.',
                    },
                    {
                      title: 'Distributed Architecture',
                      desc: 'Partition the graph across machines. Choose between vertex-cut and edge-cut strategies. Design the coordinator that routes traversals across partitions with minimal network hops.',
                    },
                    {
                      title: 'Validate with Performance Math',
                      desc: 'Can a single node store 100M nodes with our record format? Can a 4-hop traversal complete in under 10ms? Does our partitioning strategy keep 80% of traversals within a single partition? Numbers catch wishful thinking.',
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
                    Many candidates try to build a graph database on top of a relational database or a
                    key-value store. While this works functionally, it eliminates the O(1) traversal
                    guarantee — every hop becomes an index lookup. The entire point of a graph database
                    is native storage with direct pointers. If you are just putting adjacency lists in
                    a hash map, you have built a graph library, not a graph database.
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
                      <li>Store nodes with typed properties (key-value pairs)</li>
                      <li>Store directed, typed relationships between nodes with properties</li>
                      <li>Support traversal queries: find neighbors, paths, patterns</li>
                      <li>Provide a declarative query language (Cypher-like)</li>
                      <li>Support CRUD operations on nodes and relationships</li>
                      <li>Execute graph algorithms: shortest path, PageRank, community detection</li>
                      <li>Secondary indexes on node and relationship properties</li>
                      <li>ACID transactions for graph mutations</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-millisecond single-hop traversal latency</li>
                      <li>Support billions of nodes and tens of billions of edges</li>
                      <li>Horizontal scalability via graph partitioning</li>
                      <li>High availability (99.99% uptime)</li>
                      <li>Durable storage with write-ahead logging</li>
                      <li>Efficient memory utilization with page cache</li>
                      <li>Support concurrent read and write operations</li>
                      <li>Multi-hop traversals complete in under 100ms for depth 4</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Sub-millisecond single-hop traversal\""}</strong> — This single requirement eliminates
                    all non-native graph storage approaches. If each hop requires an index lookup (B+ tree with
                    3-4 disk seeks), single-hop latency is 3-12ms on SSD. To achieve sub-millisecond, you need
                    direct physical pointers — the node record contains the disk offset of its first relationship.
                    No index consultation. One seek, one read.
                    <br /><br />
                    <strong>{"\"Billions of nodes\""}</strong> — At 15 bytes per node record, 1 billion nodes is 15GB.
                    This fits in memory on a modern server (128GB+ RAM). But with 10 billion relationships at
                    34 bytes each, that is 340GB — exceeding single-server memory. This forces a two-tier
                    architecture: hot data in page cache, warm data on SSD, with intelligent prefetching
                    during traversals.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the core engine: storage layout, traversal engine,
                    query planning, partitioning, and graph algorithms. We will not cover full SQL
                    compatibility, stored procedures, or GUI tooling — these are product features,
                    not architectural challenges.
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
                  Back-of-the-envelope calculations for a graph database are different from web applications.
                  Instead of request QPS, we care about <strong>storage layout sizes, traversal depth costs,
                  and memory-to-disk ratios</strong>. Each number below directly constrains our storage engine design.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B</div>
                    <div className="estimation-card__label">Nodes</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Relationships</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"<1ms"}</div>
                    <div className="estimation-card__label">Per-Hop Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~50K</div>
                    <div className="estimation-card__label">Traversal QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node Store Size</td>
                        <td>1B nodes x 15 bytes/record</td>
                        <td><code>~15 GB</code></td>
                        <td>Fits entirely in RAM on a single machine. Node lookups can be pure memory operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relationship Store Size</td>
                        <td>10B relationships x 34 bytes/record</td>
                        <td><code>~340 GB</code></td>
                        <td>Exceeds single-server RAM. Requires page cache with LRU eviction. Hot relationships in memory, cold on SSD.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Property Store Size</td>
                        <td>1B nodes x avg 5 props x 40 bytes + 10B rels x avg 2 props x 40 bytes</td>
                        <td><code>~1 TB</code></td>
                        <td>Properties are accessed after traversal (lazy loading). Stored separately from node/rel records to keep traversal records compact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2-Hop Traversal Result</td>
                        <td>Avg degree 10, 2 hops: 10 x 10</td>
                        <td><code>~100 nodes</code></td>
                        <td>100 pointer dereferences. At 0.1ms each (in cache), total is ~10ms. Acceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4-Hop Traversal Result</td>
                        <td>Avg degree 10, 4 hops: 10^4</td>
                        <td><code>~10K nodes</code></td>
                        <td>10K pointer dereferences. Without locality optimization, this could hit disk thousands of times. Page cache and prefetching are mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Throughput</td>
                        <td>Each node creation: 1 node record + avg 5 property records + WAL entry</td>
                        <td><code>~50K writes/s</code></td>
                        <td>Write-ahead log is the bottleneck (sequential I/O). Group commit batching is essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Size</td>
                        <td>B+ tree on 1B nodes, avg key 20 bytes</td>
                        <td><code>~30 GB</code></td>
                        <td>Fits in memory. Secondary indexes on properties enable fast starting-node lookups.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Traversal is Memory-Bound, Not CPU-Bound</strong>
                    The bottleneck in graph traversal is not computation — it is memory access latency.
                    Each hop is a pointer dereference. If the target record is in L1 cache (0.5ns), a
                    4-hop traversal of 10K nodes takes 5 microseconds. If every hop hits SSD (100 microseconds),
                    the same traversal takes 1 second. The entire storage engine design is an exercise in
                    maximizing cache hit rates for traversal patterns.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GRAPH STORAGE MODEL ============ */}
          <section id="storage-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Graph Storage Model
                </h2>
                <p>
                  The storage engine is the heart of a graph database. The fundamental question is:
                  <strong> how do we physically lay out graph data on disk so that traversal is a pointer chase,
                  not an index lookup?</strong> This is the difference between a native and non-native graph database.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Native vs Non-Native Graph Storage
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Traversal Cost per Hop</th>
                        <th>Examples</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Native Graph Storage</td>
                        <td>Custom storage engine with fixed-size records and direct physical pointers between nodes and relationships</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>O(1) — single pointer dereference</td>
                        <td>Neo4j, TigerGraph</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Non-Native (over Relational)</td>
                        <td>Graph abstraction over SQL tables. Nodes table, edges table, JOIN to traverse</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>O(log N) — B+ tree index lookup per hop</td>
                        <td>Amazon Neptune (over RocksDB), AgensGraph (over PostgreSQL)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Non-Native (over KV Store)</td>
                        <td>Adjacency lists serialized as values in a key-value store. Key = node ID, Value = list of neighbor IDs</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>O(1) amortized, but deserialization overhead and no pointer stability</td>
                        <td>JanusGraph (over Cassandra/HBase), DGraph (over Badger)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Index-Free Adjacency: The Core Innovation
                </h3>
                <p>
                  Index-free adjacency means that each node record physically contains a pointer (disk offset)
                  to its first relationship record. Each relationship record contains pointers to the next
                  relationship for both the start and end nodes, forming a doubly-linked list. To traverse
                  from node A to its neighbors, you:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Read Node A Record (15 bytes at known offset)',
                      desc: 'The node record contains: in-use flag (1 byte), first relationship ID (4 bytes), first property ID (4 bytes), label pointer (5 bytes), extra flags (1 byte). The first relationship ID gives us the disk offset of the first relationship in the chain.',
                    },
                    {
                      title: 'Follow Pointer to First Relationship Record',
                      desc: 'Jump directly to the disk offset. No index consultation. The relationship record (34 bytes) contains: start node ID, end node ID, relationship type, next relationship ID for start node, next relationship ID for end node, first property ID.',
                    },
                    {
                      title: 'Walk the Relationship Chain',
                      desc: 'Each relationship record points to the next relationship for the same node (doubly-linked list). Walk the chain to enumerate all of node A\'s relationships. Each step is one pointer dereference.',
                    },
                    {
                      title: 'Reach Neighbor Nodes',
                      desc: 'Each relationship record contains the ID of the other node. To continue the traversal, jump to that node\'s record and repeat. The total cost is proportional to the number of relationships traversed, not the total size of the graph.',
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
                  Physical Record Layouts
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Store File</th>
                        <th>Record Size</th>
                        <th>Fields</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node Store</td>
                        <td><code>15 bytes</code></td>
                        <td>in_use(1) + first_rel_id(4) + first_prop_id(4) + labels(5) + flags(1)</td>
                        <td>Fixed-size enables O(1) lookup: offset = node_id x 15. No hash table needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relationship Store</td>
                        <td><code>34 bytes</code></td>
                        <td>start_node(4) + end_node(4) + rel_type(4) + start_prev(4) + start_next(4) + end_prev(4) + end_next(4) + first_prop(4) + flags(2)</td>
                        <td>Doubly-linked list per node. Enables bidirectional traversal without separate incoming/outgoing stores.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Property Store</td>
                        <td><code>40 bytes</code></td>
                        <td>key_index(4) + type(1) + value_or_pointer(32) + next_prop(4)</td>
                        <td>Linked list of properties per node/relationship. Supports variable-length values via overflow to dynamic string/array stores.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Store</td>
                        <td><code>variable</code></td>
                        <td>Bitmap of label IDs assigned to each node</td>
                        <td>Enables fast label-based filtering during traversal without reading properties.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Storage Layout (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Node Store File (neostore.nodestore.db)
// Fixed 15 bytes per record. Node ID = file offset / 15.
//
// +--------+---------------+----------------+--------+-------+
// | in_use | first_rel_id  | first_prop_id  | labels | flags |
// | 1 byte | 4 bytes       | 4 bytes        | 5 bytes| 1 byte|
// +--------+---------------+----------------+--------+-------+
//
// Relationship Store File (neostore.relationshipstore.db)
// Fixed 34 bytes per record. Rel ID = file offset / 34.
//
// +----------+----------+----------+-----------+-----------+
// | start_id | end_id   | rel_type | start_prev| start_next|
// | 4 bytes  | 4 bytes  | 4 bytes  | 4 bytes   | 4 bytes   |
// +----------+----------+----------+-----------+-----------+
// | end_prev | end_next | first_prop| flags               |
// | 4 bytes  | 4 bytes  | 4 bytes  | 2 bytes              |
// +----------+----------+----------+-----------+-----------+
//
// Example traversal: Node 42 -> all neighbors
//   1. Read bytes [42*15 .. 42*15+14] from node store
//   2. Extract first_rel_id = 1087
//   3. Read bytes [1087*34 .. 1087*34+33] from relationship store
//   4. Extract end_node = 99 (this is a neighbor)
//   5. Extract start_next = 1092 (next relationship of node 42)
//   6. Repeat from step 3 with rel_id = 1092
//   Total: one disk seek per relationship, zero index lookups`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Fixed-Size Records Matter</strong>
                    <br />
                    Fixed-size records enable O(1) random access: to read node N, seek to byte offset N x 15.
                    No B+ tree traversal, no hash computation, no collision resolution. This is the fastest
                    possible lookup — a single multiplication and a file seek. Variable-size records would
                    require an index to map IDs to offsets, adding latency to every operation. The trade-off
                    is wasted space (deleted records leave holes), mitigated by a free-list that tracks
                    reusable slots.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PROPERTY GRAPH VS RDF ============ */}
          <section id="property-vs-rdf">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Property Graph vs RDF Triple Store
                </h2>
                <p>
                  Two competing data models dominate the graph database landscape. The choice between them
                  is not arbitrary — it depends on the types of queries your system must support and the
                  nature of the data being modeled.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Property Graph</th>
                        <th>RDF Triple Store</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Unit</td>
                        <td>Nodes and relationships, each with typed key-value properties</td>
                        <td>Subject-Predicate-Object triples (e.g., Alice-knows-Bob)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema</td>
                        <td>Schema-optional (labels and property keys are flexible)</td>
                        <td>Ontology-driven (OWL/RDFS define class hierarchies and constraints)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relationships</td>
                        <td>First-class entities with their own properties. A WORKS_AT relationship can have a start_date property.</td>
                        <td>Predicates only — to add properties to a relationship, you need reification (turning the relationship itself into a node), which is verbose</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Language</td>
                        <td>Cypher (Neo4j), Gremlin (Apache TinkerPop)</td>
                        <td>SPARQL (W3C standard)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Application databases: social networks, fraud detection, recommendations, network/IT ops</td>
                        <td>Knowledge graphs: Wikidata, biomedical ontologies, semantic web, data integration across organizations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traversal Model</td>
                        <td>Pattern matching with variable-length paths. MATCH (a)-[:KNOWS*1..3]-(b) finds paths up to 3 hops.</td>
                        <td>SPARQL property paths with regex-like syntax. Powerful for recursive queries but harder to optimize.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standards</td>
                        <td>Emerging: GQL (ISO standard in progress, based on Cypher)</td>
                        <td>Mature: W3C RDF, SPARQL 1.1, OWL 2 — decades of standardization</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Property Graph (Cypher)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Find friends-of-friends who work at the same company
MATCH (me:Person {name: "Alice"})-[:KNOWS]->(friend)-[:KNOWS]->(fof)
WHERE (fof)-[:WORKS_AT]->(:Company {name: "Acme"})
  AND NOT (me)-[:KNOWS]->(fof)
  AND me <> fof
RETURN fof.name, count(friend) AS mutual_friends
ORDER BY mutual_friends DESC
LIMIT 10`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">RDF Triple Store (SPARQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Same query in SPARQL — more verbose, triple-oriented
PREFIX foaf: <http://xmlns.com/foaf/0.1/>
PREFIX org: <http://example.org/org/>

SELECT ?fofName (COUNT(?friend) AS ?mutualFriends)
WHERE {
  ?me foaf:name "Alice" .
  ?me foaf:knows ?friend .
  ?friend foaf:knows ?fof .
  ?fof org:worksAt ?company .
  ?company org:name "Acme" .
  FILTER NOT EXISTS { ?me foaf:knows ?fof }
  FILTER (?me != ?fof)
  ?fof foaf:name ?fofName .
}
GROUP BY ?fofName
ORDER BY DESC(?mutualFriends)
LIMIT 10`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Our Design Choice: Property Graph</strong>
                    <br />
                    We choose the property graph model because our target use cases (social networks, fraud
                    detection, recommendations) require rich relationship properties, flexible schemas, and
                    deep traversal queries. The property graph model maps more naturally to how application
                    developers think about connected data. RDF excels in academic and semantic web contexts
                    where global data integration and formal ontologies are priorities — a different problem space.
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
                  Now that we have justified the storage model and data representation, let us see how the
                  full system connects. The architecture follows the layered design of a database engine:
                  client interface at the top, storage engine at the bottom, with query processing in between.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 720" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    {/* Background */}
                    <defs>
                      <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="engineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.7" />
                      </linearGradient>
                      <linearGradient id="storageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.7" />
                      </linearGradient>
                      <linearGradient id="cacheGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.7" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Graph Database Engine Architecture</text>

                    {/* Client Layer */}
                    <rect x="300" y="50" width="300" height="45" rx="8" fill="url(#headerGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="77" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Client (Cypher / Gremlin / Bolt Protocol)</text>

                    {/* Arrow: Client -> Query Parser */}
                    <line x1="450" y1="95" x2="450" y2="120" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Query Processing Layer - Box */}
                    <rect x="50" y="120" width="800" height="170" rx="10" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="70" y="140" fill="#94a3b8" fontSize="11" fontWeight="600">QUERY PROCESSING LAYER</text>

                    {/* Query Parser */}
                    <rect x="310" y="150" width="280" height="40" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="175" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Query Parser (Lexer + AST Builder)</text>

                    {/* Arrow: Parser -> Planner */}
                    <line x1="450" y1="190" x2="450" y2="210" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Planner/Optimizer */}
                    <rect x="310" y="210" width="280" height="40" rx="6" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="235" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Planner / Optimizer (Cost-Based)</text>

                    {/* Index Manager - side box */}
                    <rect x="680" y="180" width="150" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="755" y="205" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Index Manager</text>
                    <line x1="680" y1="200" x2="590" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Planner -> Traversal Engine */}
                    <line x1="450" y1="250" x2="450" y2="270" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Statistics Manager - side box */}
                    <rect x="70" y="180" width="160" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="150" y="205" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Statistics Collector</text>
                    <line x1="230" y1="200" x2="310" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Traversal Engine Layer */}
                    <rect x="50" y="310" width="800" height="75" rx="10" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="70" y="330" fill="#94a3b8" fontSize="11" fontWeight="600">EXECUTION LAYER</text>

                    <rect x="120" y="340" width="230" height="35" rx="6" fill="url(#engineGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="235" y="362" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Traversal Engine (BFS/DFS)</text>

                    <rect x="380" y="340" width="200" height="35" rx="6" fill="url(#engineGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="480" y="362" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Algorithm Engine</text>

                    <rect x="610" y="340" width="220" height="35" rx="6" fill="url(#engineGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="720" y="362" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Transaction Manager (MVCC)</text>

                    {/* Arrows to storage */}
                    <line x1="235" y1="375" x2="235" y2="420" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="480" y1="375" x2="480" y2="420" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="720" y1="375" x2="720" y2="420" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Storage Engine Layer */}
                    <rect x="50" y="420" width="800" height="200" rx="10" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="70" y="440" fill="#94a3b8" fontSize="11" fontWeight="600">STORAGE ENGINE LAYER</text>

                    {/* Page Cache */}
                    <rect x="560" y="450" width="270" height="40" rx="6" fill="url(#cacheGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="695" y="475" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Page Cache (Memory-Mapped I/O)</text>

                    {/* Store Files */}
                    <rect x="80" y="455" width="130" height="35" rx="6" fill="url(#storageGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="145" y="477" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Node Store</text>

                    <rect x="225" y="455" width="150" height="35" rx="6" fill="url(#storageGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="300" y="477" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Relationship Store</text>

                    <rect x="390" y="455" width="150" height="35" rx="6" fill="url(#storageGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="465" y="477" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Property Store</text>

                    {/* Transaction Log */}
                    <rect x="80" y="520" width="200" height="35" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="180" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Transaction Log (WAL)</text>

                    {/* ID Allocator */}
                    <rect x="310" y="520" width="170" height="35" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="395" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">ID Allocator / Free List</text>

                    {/* B+ Tree Indexes */}
                    <rect x="510" y="520" width="170" height="35" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="595" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">B+ Tree Indexes</text>

                    {/* Schema Store */}
                    <rect x="710" y="520" width="120" height="35" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="770" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Schema Store</text>

                    {/* Connection lines from stores to page cache */}
                    <line x1="145" y1="455" x2="620" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="300" y1="455" x2="650" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="465" y1="455" x2="680" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Disk Layer */}
                    <rect x="50" y="640" width="800" height="55" rx="10" fill="none" stroke="#475569" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="70" y="660" fill="#94a3b8" fontSize="11" fontWeight="600">PERSISTENCE</text>

                    <rect x="150" y="650" width="200" height="35" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="250" y="672" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">SSD / NVMe Storage</text>

                    <rect x="400" y="650" width="200" height="35" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="500" y="672" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Replication Log Shipping</text>

                    <rect x="650" y="650" width="170" height="35" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="735" y="672" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Snapshot Backups</text>

                    {/* Arrows from storage layer to disk */}
                    <line x1="180" y1="555" x2="250" y2="650" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="395" y1="555" x2="395" y2="600" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="395" y1="600" x2="500" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer (Bolt Protocol)',
                      desc: 'Clients connect via the Bolt binary protocol (Neo4j\'s custom protocol) or HTTP/REST. Bolt is a binary, connection-oriented protocol optimized for streaming result sets. Why not just HTTP? Because graph queries can return millions of records — streaming them over a persistent TCP connection avoids the overhead of HTTP request/response framing per record. The client layer also handles authentication and connection pooling.',
                    },
                    {
                      title: 'Query Processing Layer (Parser + Planner + Optimizer)',
                      desc: 'The query parser converts Cypher text into an abstract syntax tree (AST). The planner transforms the AST into a logical plan (a tree of relational-like operators: Expand, Filter, Project). The optimizer applies cost-based rules: which node label has fewer instances? Start the traversal there. Should we use an index scan or a label scan? The statistics collector provides cardinality estimates for each label, relationship type, and property value distribution.',
                    },
                    {
                      title: 'Execution Layer (Traversal + Algorithms + Transactions)',
                      desc: 'The traversal engine executes the physical plan by performing actual pointer-chasing across the storage layer. It supports BFS and DFS strategies, with the planner choosing based on query type (shortest path uses BFS, pattern matching uses DFS with backtracking). The algorithm engine runs graph-global computations (PageRank, community detection) using bulk-synchronous processing. The transaction manager implements MVCC (Multi-Version Concurrency Control) for isolation.',
                    },
                    {
                      title: 'Storage Engine Layer',
                      desc: 'Four store files (node, relationship, property, label) provide the raw data. The page cache maps frequently accessed pages into memory (similar to PostgreSQL\'s buffer pool). The WAL (Write-Ahead Log) ensures durability — all mutations are logged before being applied to store files. The ID allocator manages fixed-size record slots, maintaining a free list of deleted record positions for reuse. B+ tree indexes provide fast property-based lookups for finding starting nodes.',
                    },
                    {
                      title: 'Persistence Layer',
                      desc: 'NVMe SSDs provide the underlying storage with ~100 microsecond random read latency. Replication uses log shipping — the WAL is streamed to replica instances which replay it to maintain identical copies. Snapshot backups are periodic consistent copies of all store files for disaster recovery. The separation of WAL from store files enables the classic checkpoint-and-recover pattern.',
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

          {/* ============ QUERY LANGUAGE & TRAVERSAL ENGINE ============ */}
          <section id="query-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Language and Traversal Engine
                </h2>
                <p>
                  The query engine is what transforms a declarative pattern description into an imperative
                  sequence of pointer-chasing operations across the storage layer. Three major query languages
                  compete in the graph database space, each with different philosophies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Language Comparison
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Language</th>
                        <th>Paradigm</th>
                        <th>Strengths</th>
                        <th>Weaknesses</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cypher (Neo4j)</td>
                        <td>Declarative, pattern-matching</td>
                        <td>ASCII-art syntax is intuitive: (a)-[:KNOWS]-&gt;(b). Easy to learn. Excellent for OLTP pattern queries.</td>
                        <td>Limited procedural control. Complex algorithms require APOC plugin or custom procedures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gremlin (TinkerPop)</td>
                        <td>Imperative, step-based traversal</td>
                        <td>Fine-grained traversal control. g.V().has("name","Alice").out("knows").out("knows") — each step is explicit. Vendor-agnostic.</td>
                        <td>Verbose for complex patterns. Harder to optimize because the user specifies execution order.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SPARQL (W3C)</td>
                        <td>Declarative, triple-pattern</td>
                        <td>W3C standard. Excellent for RDF data, federated queries across endpoints, and reasoning.</td>
                        <td>Designed for triple stores, not property graphs. Limited path traversal capabilities compared to Cypher.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Execution Pipeline
                </h3>
                <p>
                  When a user submits a Cypher query, the engine processes it through a multi-stage pipeline.
                  Each stage transforms the query into a more concrete representation:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Lexing and Parsing',
                      desc: 'The raw Cypher text is tokenized (MATCH, WHERE, RETURN become tokens) and parsed into an Abstract Syntax Tree (AST). The AST captures the structural relationships between clauses. Syntax errors are caught here. Example: MATCH (a:Person)-[:KNOWS]->(b) WHERE a.age > 30 RETURN b.name parses into a tree with MatchClause -> Pattern -> NodePattern + RelPattern, WhereClause -> Comparison, ReturnClause -> PropertyAccess.',
                    },
                    {
                      title: 'Semantic Analysis',
                      desc: 'The AST is validated against the schema. Do labels "Person" and relationship type "KNOWS" exist? Is "age" a valid property of Person nodes? Variable scoping is resolved — "a" in WHERE refers to the same "a" in MATCH. Type checking ensures comparisons are between compatible types (you cannot compare a string to an integer).',
                    },
                    {
                      title: 'Logical Planning',
                      desc: 'The validated AST is converted into a logical plan — a tree of operators. Scan(Person) -> Expand(KNOWS) -> Filter(age > 30) -> Project(b.name). Multiple logically equivalent plans exist. The planner generates several candidates: Should we scan Person nodes first and then filter by age, or use an index on age to find starting nodes directly? Each plan is annotated with estimated cardinality.',
                    },
                    {
                      title: 'Cost-Based Optimization',
                      desc: 'Each candidate plan is assigned a cost based on statistics: number of Person nodes, selectivity of age > 30, average degree of KNOWS relationships. The cheapest plan wins. Key optimizations: (1) Push filters before expansions to reduce intermediate results. (2) Choose the smaller label as the starting scan. (3) Use indexes when selectivity < 10%. (4) For bidirectional traversals, start from both ends and meet in the middle.',
                    },
                    {
                      title: 'Physical Plan Generation',
                      desc: 'The optimized logical plan is compiled into physical operators that directly invoke the storage engine. LogicalExpand becomes PhysicalChasePointers (follow relationship chain). LogicalFilter becomes PhysicalPropertyCheck (read property store, compare). This is where the index-free adjacency pays off — Expand operations compile to simple pointer-following loops.',
                    },
                    {
                      title: 'Execution (Volcano Model)',
                      desc: 'The physical plan executes using the Volcano (iterator) model: each operator implements next() which pulls one record from its child operator. This enables pipelined execution — we start returning results before the entire query is complete. For LIMIT queries, execution stops as soon as enough results are produced, even if the full traversal would touch millions of nodes.',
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
                  Traversal Strategies
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>When Used</th>
                        <th>Time Complexity</th>
                        <th>Space Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Depth-First (DFS)</td>
                        <td>Pattern matching, variable-length paths, EXISTS subqueries</td>
                        <td>O(V + E) worst case, but pruning cuts this significantly</td>
                        <td>O(depth) — only stores current path on stack</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Breadth-First (BFS)</td>
                        <td>Shortest path queries, MATCH with minimum hops</td>
                        <td>O(V + E) worst case, but finds shortest path first</td>
                        <td>O(branching_factor ^ depth) — stores entire frontier</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bidirectional BFS</td>
                        <td>Point-to-point shortest path between two known nodes</td>
                        <td>O(branching_factor ^ (depth/2)) — exponentially faster than unidirectional</td>
                        <td>2 x O(branching_factor ^ (depth/2)) — two frontiers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A* Search</td>
                        <td>Weighted shortest path with a heuristic (e.g., geographic distance)</td>
                        <td>O(E) with good heuristic, O(V + E) worst case</td>
                        <td>O(V) — priority queue of candidates</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Query Complexity Analysis</strong>
                    <br />
                    A critical insight for interviews: the complexity of a graph query depends not on the total
                    graph size (N nodes, E edges) but on the <strong>local neighborhood size</strong> at each
                    traversal step. A 3-hop query on a node with average degree d touches d + d^2 + d^3 nodes.
                    For d=10, that is 1,110 nodes — regardless of whether the graph has 1 million or 1 billion
                    total nodes. This is the fundamental performance promise of index-free adjacency. The
                    exception is graph-global algorithms (PageRank, connected components) which inherently
                    must touch the entire graph.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GRAPH ALGORITHMS ============ */}
          <section id="algorithms">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  Graph Algorithms
                </h2>
                <p>
                  Beyond OLTP traversal queries, a production graph database must support analytical graph
                  algorithms. These algorithms operate on the entire graph or large subgraphs and are
                  fundamentally different from local traversals — they are iterative, memory-intensive,
                  and often require custom execution strategies.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🛤️',
                      title: 'Shortest Path (Dijkstra / A*)',
                      desc: 'Finds the minimum-weight path between two nodes. Dijkstra explores outward from the source, maintaining a priority queue ordered by cumulative cost. A* adds a heuristic to guide the search toward the target. Used in navigation, network routing, and social distance computation. Complexity: O((V + E) log V) with a binary heap. In our engine, this is implemented as a special traversal mode that maintains a visited set and priority queue, using the storage engine\'s pointer-chasing for neighbor enumeration.',
                    },
                    {
                      icon: '📊',
                      title: 'PageRank',
                      desc: 'Iteratively computes a "importance" score for each node based on the scores of nodes pointing to it. At each iteration, each node distributes its score equally among its outgoing neighbors. After 20-30 iterations, scores converge. Used in search ranking, influence detection, and fraud scoring. Implementation requires full-graph iteration — every node must be visited per iteration. We use a bulk-synchronous parallel (BSP) model: compute locally, synchronize globally, repeat.',
                    },
                    {
                      icon: '🏘️',
                      title: 'Community Detection (Louvain / Label Propagation)',
                      desc: 'Identifies clusters of densely connected nodes. Louvain optimizes modularity: it greedily merges nodes into communities, then collapses communities into super-nodes and repeats. Label Propagation is simpler: each node adopts the most frequent label among its neighbors, iterating until stable. Used in social group discovery, market segmentation, and anomaly detection. Challenge: these algorithms are inherently sequential in their convergence — parallelizing them requires careful coordination.',
                    },
                    {
                      icon: '🔗',
                      title: 'Connected Components (Union-Find)',
                      desc: 'Identifies all disconnected subgraphs. Uses Union-Find with path compression and union-by-rank for near-linear time. Each node starts as its own component; for each edge, merge the components of its endpoints. After processing all edges, the component ID of each node is the root of its Union-Find tree. Used in data quality analysis and network topology mapping. Highly parallelizable — edges can be processed in any order.',
                    },
                    {
                      icon: '📐',
                      title: 'Triangle Counting / Clustering Coefficient',
                      desc: 'Counts the number of triangles (A-B, B-C, A-C all exist) each node participates in. The clustering coefficient is triangles / possible_triangles for each node. Used in social network analysis (how cliquey is this network?) and fraud detection (fraudsters tend to form sparse, non-triangulated networks). Naive implementation is O(V * d^2) where d is max degree. Optimized versions sort neighbors and use set intersection.',
                    },
                    {
                      icon: '🌊',
                      title: 'Betweenness Centrality',
                      desc: 'Measures how often a node lies on the shortest path between other pairs of nodes. High betweenness nodes are "bridges" whose removal would disconnect parts of the graph. Used in critical infrastructure analysis, influence maximization, and network vulnerability assessment. Exact computation is O(V * E) — prohibitively expensive for large graphs. Approximate versions sample a subset of source nodes.',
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
                  Algorithm Execution Architecture
                </h3>
                <p>
                  Graph algorithms operate differently from OLTP queries. Rather than traversing from a
                  starting node, they process the entire graph iteratively. Our engine uses a separate
                  execution model for algorithms:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Algorithm Execution (PageRank Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// PageRank implementation in the graph database engine
// Uses Bulk-Synchronous Parallel (BSP) model

function pageRank(graph, damping = 0.85, iterations = 20, tolerance = 1e-6) {
    N = graph.nodeCount()
    scores = new Array(N).fill(1.0 / N)  // Initial uniform distribution

    for (iter = 0; iter < iterations; iter++) {
        newScores = new Array(N).fill((1 - damping) / N)  // Teleport probability

        // Phase 1: COMPUTE — each node distributes its score
        parallelForEach(graph.nodes(), node => {
            outDegree = node.degree(OUTGOING)
            if (outDegree > 0) {
                contribution = damping * scores[node.id] / outDegree
                for (neighbor in node.neighbors(OUTGOING)) {
                    atomicAdd(newScores[neighbor.id], contribution)
                }
            }
        })

        // Phase 2: SYNCHRONIZE — check convergence
        delta = sum(abs(newScores[i] - scores[i]) for i in 0..N)
        scores = newScores

        if (delta < tolerance * N) break  // Converged
    }

    return scores
}

// Memory: O(2N) for two score arrays
// Time: O(iterations * (V + E))
// Disk I/O: Full scan of node + relationship stores per iteration
// Optimization: Keep working set in page cache across iterations`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>OLTP vs OLAP: Two Execution Modes</strong>
                    <br />
                    Our engine supports two fundamentally different workloads. <strong>OLTP traversals</strong>{' '}
                    start from a specific node and explore local neighborhoods — they benefit from index-free
                    adjacency and random-access patterns. <strong>OLAP algorithms</strong> scan the entire graph
                    iteratively — they benefit from sequential I/O and bulk processing. A production graph
                    database must optimize for both, typically by running algorithms on read replicas to avoid
                    impacting OLTP performance on the primary.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PARTITIONING & DISTRIBUTED GRAPHS ============ */}
          <section id="partitioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Partitioning and Distributed Graphs
                </h2>
                <p>
                  Distributing a graph database across multiple machines is the hardest problem in graph
                  database design. Unlike relational data (which can be cleanly sharded by a partition key),
                  graphs have no natural boundaries. Every partitioning decision creates cross-partition
                  edges that require network communication during traversals.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Edge-Cut vs Vertex-Cut Partitioning
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge-Cut</td>
                        <td>Each node lives on exactly one partition. Edges that connect nodes on different partitions are "cut" and require remote communication.</td>
                        <td>Simple to implement. Node data is not duplicated. Easy to reason about data ownership.</td>
                        <td>High-degree nodes (celebrities) create massive cross-partition traffic. Power-law degree distributions make balanced partitioning nearly impossible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vertex-Cut</td>
                        <td>Each edge lives on exactly one partition. High-degree nodes are split across multiple partitions (replicated). Each replica stores a subset of the node{"'"}s edges.</td>
                        <td>Handles power-law distributions well. Edges are evenly distributed. Cross-partition communication is reduced because traversals along any single edge are local.</td>
                        <td>Node state must be synchronized across replicas. Updates to a node{"'"}s properties require multi-partition coordination. More complex implementation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Partitioning Visualization</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Edge-Cut Partitioning:
┌─────────────────┐    ┌─────────────────┐
│   Partition 1   │    │   Partition 2   │
│                 │    │                 │
│  (A)──(B)       │    │       (D)──(E)  │
│   │    │        │    │        │        │
│  (C)   │        │    │       (F)       │
│        │        │    │        │        │
└────────┼────────┘    └────────┼────────┘
         │      CUT EDGES       │
         └──────────────────────┘
         B ─── D (cross-partition, requires RPC)

Vertex-Cut Partitioning (node D has degree 5, split across partitions):
┌─────────────────┐    ┌─────────────────┐
│   Partition 1   │    │   Partition 2   │
│                 │    │                 │
│  (A)──(B)──(D') │    │  (D'')──(E)     │
│   │         │   │    │    │            │
│  (C)       (F)  │    │   (G)──(H)      │
│                 │    │                 │
└─────────────────┘    └─────────────────┘
D' and D'' are replicas of the same node D.
D' owns edges D-B and D-F. D'' owns edges D-E and D-G.
Local traversals on each partition — no RPC needed for single hops.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Our Partitioning Strategy: Hybrid Vertex-Cut
                </h3>
                <p>
                  We choose vertex-cut as the primary strategy because real-world graphs follow power-law
                  degree distributions (a few nodes have millions of edges, most have fewer than 100). With
                  edge-cut, a node with 10 million edges would live on one partition, making that partition a
                  bottleneck. Vertex-cut splits such nodes across partitions, distributing the load.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Hash-Based Edge Assignment',
                      desc: 'Each edge is assigned to a partition by hashing: partition = hash(source_id, target_id) mod P. This ensures edges are evenly distributed regardless of degree distribution. The hash function is deterministic, so any node can compute which partition owns a given edge without a lookup table.',
                    },
                    {
                      title: 'Vertex Replica Table',
                      desc: 'Each partition maintains a "vertex replica table" mapping node IDs to the set of partitions that hold their edges. When a traversal reaches a node, the table tells the executor which partitions to contact for that node\'s edges. For low-degree nodes (degree < P), typically only one partition holds all edges — no replication needed.',
                    },
                    {
                      title: 'Master-Mirror Architecture',
                      desc: 'Each node has one "master" partition (chosen by hash(node_id) mod P) that owns the canonical copy of the node\'s properties. Other partitions holding edges for that node have "mirror" copies. Property updates go to the master and are lazily propagated to mirrors. This avoids distributed consensus for every property update.',
                    },
                    {
                      title: 'Locality-Aware Traversal',
                      desc: 'When traversing from node A, the executor first explores edges on the local partition. If the query requires all neighbors, it then contacts remote partitions in parallel (scatter-gather). For queries with LIMIT, the local-first strategy often satisfies the limit without any network calls, dramatically reducing latency.',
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
                  Distributed Query Execution
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Execution Pattern</th>
                        <th>Network Hops</th>
                        <th>Latency Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1-Hop Local</td>
                        <td>All edges on local partition</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0</td>
                        <td>No impact — same as single-server</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1-Hop Distributed</td>
                        <td>Scatter to partitions holding edges, gather results</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>1 round-trip</td>
                        <td>+0.5-2ms per partition contacted (intra-datacenter)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Hop</td>
                        <td>Each hop may fan out to multiple partitions; pipeline hops</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Up to K round-trips for K hops</td>
                        <td>+0.5-2ms x K in the worst case. Pipelining reduces this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full-Graph Algorithm</td>
                        <td>BSP: local computation + global synchronization per iteration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>1 synchronization per iteration</td>
                        <td>Network bandwidth limited. Compress messages with delta encoding.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fundamental Partitioning Challenge</strong>
                    <br />
                    Graph partitioning is NP-hard in the general case. No algorithm can guarantee minimal
                    cross-partition communication for an arbitrary graph. Heuristic approaches (METIS,
                    streaming partitioning) provide good-but-not-optimal solutions. In practice, many
                    production graph databases (including Neo4j until version 5.x) avoided automatic
                    partitioning entirely, instead using replication for read scaling and relying on a
                    single-writer architecture. Our design uses vertex-cut because it provides reasonable
                    load balancing with acceptable overhead, but we must accept that some queries will
                    require multi-partition coordination.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CACHING & QUERY OPTIMIZATION ============ */}
          <section id="caching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Caching and Query Optimization
                </h2>
                <p>
                  Performance in a graph database is determined by how many traversal operations hit
                  in-memory data versus requiring disk I/O. The caching strategy and query optimizer
                  work together to maximize cache hit rates and minimize unnecessary work.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Level Cache Architecture
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🧠',
                      title: 'Page Cache (OS-Level)',
                      desc: 'Memory-mapped store files. The OS page cache automatically keeps frequently accessed pages in RAM. Node store (15GB) fits entirely in memory. Relationship store (340GB) is partially cached — the hot working set (frequently traversed neighborhoods) stays in RAM while cold regions are evicted. We advise allocating 70% of available RAM to page cache.',
                    },
                    {
                      icon: '📋',
                      title: 'Query Plan Cache',
                      desc: 'Compiled query plans are cached by query template (parameterized queries). A query like MATCH (n:Person {name: $name}) compiles once and is reused for different $name values. This eliminates parsing and planning overhead for repeated queries. Cache eviction uses LRU with a typical capacity of 1000-10000 plans.',
                    },
                    {
                      icon: '🔢',
                      title: 'Relationship Group Cache',
                      desc: 'For high-degree nodes, relationship chains can be very long. We cache "relationship groups" — pre-computed arrays of neighbor IDs grouped by relationship type. Instead of walking a linked list of 10,000 relationships, the executor reads a single cached array. This transforms O(degree) traversal into O(1) array access per type.',
                    },
                    {
                      icon: '📊',
                      title: 'Statistics Cache',
                      desc: 'The query optimizer relies on cardinality estimates: how many Person nodes exist? What is the average KNOWS degree? These statistics are sampled periodically (every 1000 mutations or every 5 minutes) and cached in memory. Stale statistics can cause the optimizer to choose suboptimal plans, so the refresh interval is tunable.',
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
                  Query Optimization Techniques
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>How It Works</th>
                        <th>Performance Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predicate Pushdown</td>
                        <td>Move WHERE filters as early as possible in the plan. Filter nodes before expanding relationships, not after.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>10x-100x reduction in intermediate results for selective filters</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Join Ordering</td>
                        <td>For multi-pattern MATCH queries, determine the optimal order to match patterns. Start with the most selective pattern (fewest matching nodes) to reduce the search space early.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Exponential improvement for complex patterns with multiple variable bindings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Intersection</td>
                        <td>When a query filters on multiple properties, intersect the results of multiple index lookups instead of scanning all nodes matching one predicate.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Significant for conjunctive filters (WHERE a.age &gt; 30 AND a.city = "NYC")</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lazy Property Loading</td>
                        <td>Only read property store records when a property is actually needed (in WHERE or RETURN). During traversal, only node and relationship store records are read.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Reduces I/O by 60-80% for traversal-heavy queries that filter on few properties</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Morsel-Driven Parallelism</td>
                        <td>Divide the starting node set into "morsels" (chunks of 1000 nodes). Each worker thread processes one morsel independently. Work-stealing balances load across threads.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Near-linear speedup with core count for queries scanning many starting nodes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traversal Pruning</td>
                        <td>For variable-length path queries (e.g., 1..5 hops), prune branches that cannot lead to valid results. If we need paths ending at nodes with label X, prune branches that enter regions with no X-labeled nodes.</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Up to 1000x speedup for deep traversals on sparse subgraphs</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Query Plan Optimization Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Original Cypher query:
// MATCH (a:Person)-[:KNOWS]->(b:Person)-[:WORKS_AT]->(c:Company {name: "Acme"})
// WHERE a.age > 30
// RETURN a.name, b.name

// UNOPTIMIZED PLAN (naive):
//   AllNodesScan(a)           // 1B nodes scanned
//   Filter(a:Person)          // 500M survive
//   Expand(a-[:KNOWS]->b)    // 5B traversals
//   Filter(b:Person)          // 4B survive
//   Expand(b-[:WORKS_AT]->c) // 400M traversals
//   Filter(c.name = "Acme")  // 5000 survive
//   Filter(a.age > 30)       // 3000 survive
//   Project(a.name, b.name)  // Return 3000 rows
//   Total estimated cost: ~10 billion operations

// OPTIMIZED PLAN (cost-based optimizer):
//   IndexSeek(c:Company, name = "Acme")  // 1 node (Acme company)
//   Expand(c<-[:WORKS_AT]-b)             // 50K employees
//   Filter(b:Person)                      // 50K survive
//   Expand(b<-[:KNOWS]-a)                // 500K friends
//   Filter(a:Person AND a.age > 30)      // 150K survive
//   Project(a.name, b.name)              // Return 150K rows
//   Total estimated cost: ~600K operations

// Speedup: ~16,000x by reversing traversal direction
// Key insight: start from the most selective endpoint (1 company)
// instead of the least selective (1B people)`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Optimizer Is the Difference Between Seconds and Milliseconds</strong>
                    <br />
                    The example above shows a 16,000x speedup from a single optimization: reversing the
                    traversal direction. In practice, the cost-based optimizer combines dozens of rules
                    (predicate pushdown, join reordering, index selection, traversal direction) to find
                    plans that are often millions of times faster than naive execution. This is why
                    declarative query languages (Cypher) outperform imperative ones (Gremlin) for complex
                    queries — the optimizer has freedom to restructure the entire execution plan.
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
                  Here are the most likely bottlenecks in a graph database and how we address each one.
                  Interviewers often ask: "What would fail first under increasing load?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Supernode Traversal (High-Degree Nodes)</td>
                        <td>Some nodes have millions of relationships (e.g., a celebrity in a social graph). Walking a linked list of 10M relationships is O(10M).</td>
                        <td>Relationship group cache pre-materializes neighbor lists by type. Degree-aware query planning avoids expanding supernodes when possible. LIMIT clauses short-circuit traversal early.</td>
                        <td>Single traversal query takes minutes instead of milliseconds, blocking the executor thread and cascading to other queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Page Cache Thrashing</td>
                        <td>When the working set exceeds available RAM, traversals evict each other{"'"}s pages. Random access patterns across a 340GB relationship store with 64GB RAM cause constant SSD reads.</td>
                        <td>Increase RAM (most cost-effective optimization). Use relationship grouping to improve spatial locality. Pin frequently traversed subgraphs in memory. Partition hot and cold data to separate store files.</td>
                        <td>Traversal latency jumps from sub-millisecond to 100+ microseconds per hop. 4-hop queries go from 10ms to 10+ seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL Write Bottleneck</td>
                        <td>Every mutation must be durably logged before acknowledgment. Sequential WAL writes are fast (~200K ops/s on NVMe), but burst writes during bulk imports can saturate I/O.</td>
                        <td>Group commit: batch multiple transactions into a single WAL flush (1-5ms batching window). Reduces the number of fsync calls by 10-100x. Dedicated WAL disk separate from store files.</td>
                        <td>Write throughput drops to single-digit thousands per second during bursts, causing transaction queue buildup and eventual client timeouts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Partition Traversal Latency</td>
                        <td>In distributed mode, each hop that crosses a partition boundary adds 0.5-2ms of network latency. A 4-hop query touching 4 partitions adds 2-8ms.</td>
                        <td>Locality-aware partitioning (place densely connected subgraphs on the same partition). Prefetch remote neighbors asynchronously. Cache frequently accessed remote vertex mirrors locally.</td>
                        <td>Distributed traversals are 10-100x slower than local traversals. Users see inconsistent performance depending on graph topology.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cartesian Product in Pattern Matching</td>
                        <td>Poorly written queries with disconnected patterns (MATCH (a:Person), (b:Company)) create Cartesian products: 500M x 100K = 50 trillion combinations.</td>
                        <td>Query planner detects disconnected patterns and warns or rejects them. Runtime memory limits abort queries that exceed configurable thresholds. Query timeout kills long-running queries.</td>
                        <td>Single query consumes all available memory, causing OOM and potential server crash affecting all concurrent queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Long-Running Algorithms</td>
                        <td>Graph algorithms (PageRank, community detection) scan the entire graph and compete with OLTP queries for page cache and CPU.</td>
                        <td>Run algorithms on dedicated read replicas. Implement resource governance (memory limits, CPU affinity per query type). Schedule algorithms during off-peak hours.</td>
                        <td>OLTP query latency spikes during algorithm execution. Page cache is evicted by sequential algorithm scans, causing cache misses for random-access OLTP traversals.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the supernode problem demonstrates you have thought about real-world
                    graph data. Say: "The biggest risk in this design is supernode traversal. In a social graph,
                    1% of nodes have 90% of the relationships. Here is how I would mitigate it..." This
                    instantly signals practical experience with graph workloads.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Native graph storage over KV-backed</td>
                        <td>O(1) traversal per hop, predictable latency, no deserialization overhead</td>
                        <td>Custom storage engine to build and maintain. Cannot leverage existing KV store ecosystems.</td>
                        <td>The entire value proposition of a graph database is traversal performance. If we build on top of RocksDB, we get O(log N) per hop — might as well use a relational database. Native storage is non-negotiable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fixed-size records</td>
                        <td>O(1) record lookup via arithmetic (offset = ID x record_size). No index needed for primary access.</td>
                        <td>Wasted space for deleted records (holes in the file). Properties that exceed inline size require overflow records.</td>
                        <td>The space overhead is 5-15% in practice (typical deletion rate). The performance gain of arithmetic-based access vs hash-table lookup is significant at millions of lookups per second during deep traversals.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Property graph model over RDF</td>
                        <td>Rich relationship properties (metadata on edges). Intuitive for application developers. Flexible schema.</td>
                        <td>No W3C standard (yet — GQL is in progress). Cannot federate queries with RDF endpoints. No built-in reasoning engine.</td>
                        <td>Our target users are application developers building social networks, fraud detection, and recommendations. They think in terms of entities and relationships with properties, not subject-predicate-object triples. Developer ergonomics drive adoption.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vertex-cut partitioning</td>
                        <td>Even load distribution for power-law graphs. Cross-partition edges minimized.</td>
                        <td>Node properties replicated across partitions. Property updates require multi-partition coordination. Higher storage footprint.</td>
                        <td>Real-world graphs have power-law degree distributions (Zipf). Edge-cut partitioning would place all of a supernode{"'"}s edges on one partition, creating hotspots. Vertex-cut distributes the load. The storage overhead (2-3x for high-degree nodes) is acceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MVCC for concurrency</td>
                        <td>Readers never block writers. Consistent snapshots for long-running queries. No read locks.</td>
                        <td>Version chain maintenance overhead. Old versions must be garbage collected. Memory usage increases during long transactions.</td>
                        <td>Graph traversals can touch millions of records. If each record required a read lock, deadlocks would be constant. MVCC allows read-only traversals to execute against a consistent snapshot without any locking. The GC overhead is manageable with periodic background cleanup.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Declarative query language (Cypher)</td>
                        <td>Optimizer can rewrite queries for better performance. Pattern-matching syntax is expressive and concise.</td>
                        <td>Users lose control over execution order. Some queries are hard to express declaratively (custom graph algorithms).</td>
                        <td>The query optimizer routinely finds plans that are 1000-10000x faster than what a human would write imperatively (as shown in the traversal reversal example). For the rare cases where manual control is needed, we provide stored procedures.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem Applied to Graph Databases</strong>
                    <br />
                    In distributed mode, our graph database is a <strong>CP system</strong> (Consistency +
                    Partition Tolerance) for write operations — we use Raft consensus to ensure all replicas
                    agree on the order of mutations. During a network partition, write availability is
                    sacrificed (only the majority partition can accept writes). For read-only traversals,
                    we offer configurable consistency: strong reads go to the leader, eventual reads can
                    be served by any replica with a staleness bound.
                    <br /><br />
                    This differs from AP systems like{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> because graph mutations are
                    inherently multi-record (creating a relationship modifies 2 node records + 1 relationship
                    record + potentially 2 relationship chain updates). Eventual consistency would risk
                    dangling pointers — a relationship record pointing to a node that does not exist yet.
                    Strong consistency for writes prevents this.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Relationship Density and Performance</strong>
                    <br />
                    The performance characteristics of a graph database change dramatically with
                    relationship density. For sparse graphs (avg degree 2-5, like file system trees),
                    traversals are fast but algorithms like PageRank converge slowly. For dense graphs
                    (avg degree 100+, like social networks), traversals can explode combinatorially
                    (4 hops = 100M nodes) but algorithms converge quickly. Our storage engine and
                    query planner must handle both extremes. The key lever is the relationship group
                    cache, which pre-materializes adjacency lists for high-degree nodes while using
                    the standard linked-list traversal for low-degree nodes.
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
                  <li><span>1.</span>"Graph Databases" by Ian Robinson, Jim Webber, and Emil Eifrem (O'Reilly) — The foundational book on property graph databases and Neo4j internals</li>
                  <li><span>2.</span>"Neo4j Internals: How the Native Graph Database Works" — Neo4j Engineering Blog — Deep dive into store files and index-free adjacency</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapter 2: Data Models and Query Languages (graph data models section)</li>
                  <li><span>4.</span>"TAO: Facebook's Distributed Data Store for the Social Graph" — USENIX ATC 2013 — How Meta stores and queries a trillion-edge social graph</li>
                  <li><span>5.</span>"PowerGraph: Distributed Graph-Parallel Computation on Natural Graphs" — OSDI 2012 — Vertex-cut partitioning for power-law graphs</li>
                  <li><span>6.</span>"Pregel: A System for Large-Scale Graph Processing" — SIGMOD 2010 — Google's BSP model for distributed graph algorithms</li>
                  <li><span>7.</span>"The Neo4j Cypher Manual" — Official reference for the Cypher query language, including optimization rules</li>
                  <li><span>8.</span>"An Overview of Query Optimization in Relational Systems" — Chaudhuri, PODS 1998 — Foundations of cost-based optimization applicable to graph query planning</li>
                  <li><span>9.</span>"Benchmarking Graph Databases" — LDBC Social Network Benchmark — Standard benchmark for comparing graph database performance</li>
                  <li><span>10.</span>"The Ubiquity of Large Graphs and Surprising Challenges of Graph Processing" — Sahu et al., VLDB 2017 — Survey of graph processing challenges at scale</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'neo4j', name: 'Neo4j', icon: '🔗' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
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

export default GraphDatabase;
