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
  { id: 'ann-algorithms', label: 'ANN Algorithms' },
  { id: 'index-building', label: 'Index Building & Management' },
  { id: 'distributed-search', label: 'Distributed Vector Search' },
  { id: 'hybrid-search', label: 'Hybrid Search' },
  { id: 'embedding-pipeline', label: 'Embedding Pipeline' },
  { id: 'performance', label: 'Performance Optimization' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function VectorSearchInfrastructure() {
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
            Back to Problems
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
            <h1 className="problem-detail__title">Design a Vector Search Infrastructure</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #75</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Pinecone, Weaviate, Milvus, Google, Microsoft</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">AI Architecture</span>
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
                    <span className="summary-box__item-value">Design a distributed vector search engine that supports billion-scale approximate nearest neighbor queries with sub-100ms latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1B+ vectors, 768-1536 dimensions, 10K+ QPS, recall@10 above 0.95</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">ANN algorithm selection, distributed index sharding, hybrid vector+metadata filtering, embedding pipeline versioning</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">HNSW, IVF-PQ, gRPC, Kubernetes, Kafka, Redis, S3, Prometheus</span>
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
                  <span className="content-section__title-icon">Introduction</span>
                </h2>
                <p>
                  Vector search has become the backbone of modern AI applications. Every time you use semantic search,
                  ask a question to a RAG-powered chatbot, get a recommendation on Spotify, or see similar products
                  on Amazon, a vector search engine is doing the heavy lifting behind the scenes. Instead of matching
                  keywords, vector search finds items that are <strong>semantically similar</strong> by comparing
                  high-dimensional embedding vectors produced by neural networks.
                </p>
                <p>
                  The core operation is deceptively simple: given a query vector q of dimension d (typically 768 or 1536),
                  find the k nearest vectors in a corpus of N vectors. A brute-force approach computes N dot products,
                  each costing O(d) operations. For N = 1 billion and d = 1536, that is <strong>1.5 trillion floating-point
                  operations per query</strong>. At 10,000 QPS, you would need 15 quadrillion FLOPS per second, which
                  exceeds the capacity of the world&apos;s fastest supercomputer. Clearly, brute force is not an option.
                </p>
                <p>
                  This is where <strong>Approximate Nearest Neighbor (ANN)</strong> algorithms come in. They trade a small
                  amount of accuracy (typically 95-99% recall) for orders-of-magnitude speedups. Designing a production
                  vector search infrastructure requires choosing the right ANN algorithm, distributing the index across
                  machines, handling real-time updates, supporting hybrid queries (vector + metadata filters), and
                  managing the embedding pipeline that feeds the system.
                </p>

                <div className="note note--info">
                  <span className="note__icon">Info</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This is an increasingly popular system design question at AI-focused companies. Interviewers expect
                    you to understand ANN algorithm trade-offs, not just draw boxes. Be prepared to discuss HNSW vs IVF,
                    quantization techniques, and how to shard a vector index. The depth of your algorithm knowledge
                    separates you from candidates who only know high-level architecture.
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
                  <span className="content-section__title-icon">Thought Process</span>
                </h2>
                <p>
                  Designing a vector search infrastructure is not about picking Pinecone or Milvus off the shelf.
                  It is about <strong>understanding the fundamental constraints</strong> that dictate every architectural
                  decision. Here is the systematic reasoning an interviewer expects.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Core Operation
                </h3>
                <p>
                  Vector search reduces to one operation: <strong>given a query vector, find the k closest vectors
                  in a dataset</strong>. The distance metric is typically cosine similarity, Euclidean (L2) distance,
                  or inner product. This single operation has three critical properties:
                </p>
                <ul className="inline-list">
                  <li><strong>Compute-bound:</strong> Each distance computation is O(d) where d is 768-1536. This is pure floating-point math, making it amenable to SIMD and GPU acceleration.</li>
                  <li><strong>Memory-bound:</strong> 1 billion vectors at 1536 dimensions in float32 = 6 TB of raw data. The entire index must be accessible with low latency, ruling out disk-only solutions for the hot path.</li>
                  <li><strong>Embarrassingly parallel:</strong> Searching different partitions of the index is independent. This makes horizontal scaling straightforward, unlike graph queries or transactions.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">Tip</span>
                  <div className="note__content">
                    <strong>Interviewer Signal</strong>
                    When you start by characterizing the workload as compute-bound, memory-bound, and parallelizable,
                    you immediately demonstrate that you understand what makes vector search different from traditional
                    database queries. This framing drives every subsequent technology choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ANN Algorithm Selection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each algorithm has fundamentally different trade-offs in recall, latency, memory, and build time. The wrong choice means either poor accuracy or unsustainable costs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Billion-Scale Distribution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>6 TB of vectors cannot fit on one machine. Sharding strategies affect query latency, load balance, and fault tolerance. Cross-shard result merging must preserve ranking quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid Filtering</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Combining vector similarity with metadata filters (e.g., &quot;find similar images uploaded in the last 7 days&quot;) breaks standard ANN index structures. Pre-filtering wastes compute; post-filtering misses results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Updates</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>HNSW graphs are expensive to rebuild. Real-time inserts must not degrade search quality. Deletions leave tombstones that waste memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Versioning</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>When the embedding model changes, all vectors must be re-computed. You cannot mix vectors from different model versions in the same index.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the architecture. We do not choose technologies first; we let the math
                  force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>6 TB raw vectors (1B x 1536 x 4 bytes)</strong> -- No single machine has 6 TB of RAM.
                    Even with quantization (reducing to 1.5 TB with PQ), we need a distributed cluster. This
                    rules out single-node deployments.
                  </li>
                  <li>
                    <strong>10K+ QPS at sub-100ms</strong> -- Brute-force search of 1B vectors takes approximately 30 seconds.
                    Even with ANN, a single shard of 1B vectors returns results in approximately 50-200ms. We need to
                    partition the index and search shards in parallel to hit our latency target.
                  </li>
                  <li>
                    <strong>Recall@10 above 0.95</strong> -- We must return at least 9.5 of the true top-10 nearest
                    neighbors on average. Aggressive quantization (e.g., binary) achieves only approximately 0.85 recall.
                    We need HNSW or IVF with reranking to meet this target.
                  </li>
                  <li>
                    <strong>100K inserts/hour</strong> -- The index is not static. New embeddings arrive continuously
                    from the ingestion pipeline. The index must support real-time inserts without rebuilding.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">Key</span>
                  <div className="note__content">
                    <strong>The Fundamental Trade-off Triangle</strong>
                    Vector search systems operate within a three-way trade-off: <strong>Recall</strong> (accuracy),
                    <strong> Latency</strong> (speed), and <strong>Memory</strong> (cost). You can optimize any two
                    at the expense of the third. HNSW gives high recall and low latency but uses the most memory.
                    IVF-PQ gives low memory and decent recall but higher latency. Understanding this triangle is
                    the key to every design decision in this system.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Define the major components: ingestion pipeline, embedding service, index builder, query router, shard servers, metadata store, and monitoring. Draw the data flow from raw data to search results.',
                    },
                    {
                      title: 'Deep-Dive ANN Algorithms',
                      desc: 'Compare HNSW, IVF, PQ, ScaNN, and DiskANN. Choose the right algorithm for each tier: in-memory for hot data, disk-based for cold data. This is where you prove depth.',
                    },
                    {
                      title: 'Distributed Index Design',
                      desc: 'Define sharding strategy, replica placement, query routing, and cross-shard result merging. Validate that the cluster can handle the throughput and storage requirements.',
                    },
                    {
                      title: 'Hybrid Search Architecture',
                      desc: 'Design the integration of vector similarity with metadata filtering. Choose between pre-filtering, post-filtering, or single-stage filtered search. Each has different recall and latency profiles.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Verify memory per node, QPS per shard, network bandwidth for scatter-gather, and index build times. Numbers catch wishful thinking.',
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
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates jump to saying &quot;use Pinecone&quot; or &quot;use FAISS.&quot; This is like saying
                    &quot;use PostgreSQL&quot; when asked to design a database. The interviewer wants you to understand
                    <em> what is inside</em> these systems -- the ANN algorithms, sharding strategies, and
                    consistency models that make them work.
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
                  <span className="content-section__title-icon">Requirements</span>
                </h2>
                <p>
                  Before diving into the design, let us define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements shape every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>Functional</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Insert vectors with associated metadata (key-value pairs)</li>
                      <li>Search for k nearest neighbors given a query vector</li>
                      <li>Filter search results by metadata predicates (equality, range, set membership)</li>
                      <li>Delete and update vectors by ID</li>
                      <li>Support multiple collections (namespaces) with independent schemas</li>
                      <li>Batch import of millions of vectors for initial index loading</li>
                      <li>Support multiple distance metrics (cosine, L2, inner product)</li>
                      <li>Return similarity scores alongside result IDs</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>Non-Functional</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support 1 billion+ vectors per collection</li>
                      <li>Sub-100ms p99 query latency</li>
                      <li>10,000+ queries per second sustained throughput</li>
                      <li>Recall@10 of 0.95 or higher</li>
                      <li>99.99% availability (52 min downtime/year max)</li>
                      <li>Horizontal scalability -- add nodes to increase capacity linearly</li>
                      <li>Support vector dimensions from 128 to 4096</li>
                      <li>Real-time index updates (vectors searchable within 1 second of insert)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">Insight</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;Recall@10 of 0.95&quot;</strong> -- This eliminates aggressive quantization techniques like
                    binary hashing (approximately 0.85 recall) and forces us toward HNSW or well-tuned IVF indices. It also means
                    we need over-fetching and reranking: retrieve 100 candidates, rerank with exact distances, return top 10.
                    <br /><br />
                    <strong>&quot;Real-time updates within 1 second&quot;</strong> -- This rules out batch-only index rebuild
                    strategies (e.g., rebuilding an IVF index nightly). We need a write-ahead log plus an in-memory buffer
                    for fresh vectors that gets merged into the main index periodically. This is the most architecturally
                    impactful requirement.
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
                  <span className="content-section__title-icon">Capacity Estimation</span>
                </h2>
                <p>
                  Back-of-the-envelope calculations are not just an interview ritual -- they are
                  <strong> the mechanism by which we size the cluster and eliminate technology options</strong>.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B</div>
                    <div className="estimation-card__label">Total Vectors</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1536</div>
                    <div className="estimation-card__label">Dimensions</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Queries/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">sub-100ms</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Vector Storage</td>
                        <td>1B x 1536 dims x 4 bytes (float32)</td>
                        <td><code>~6 TB</code></td>
                        <td>Exceeds any single machine RAM. Must distribute across 20+ nodes or use quantization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PQ-Compressed Storage</td>
                        <td>1B x 192 bytes (PQ with 48 subquantizers x 4B)</td>
                        <td><code>~192 GB</code></td>
                        <td>Fits on 2-3 high-memory nodes. PQ reduces memory 30x but adds approximately 5-10% recall loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW Graph Overhead</td>
                        <td>1B nodes x 32 neighbors x 8 bytes (int64 pointers)</td>
                        <td><code>~256 GB</code></td>
                        <td>HNSW graph alone is 256 GB. Combined with vectors: 6.25 TB. Memory-intensive but delivers best recall.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Per Vector</td>
                        <td>1536 x 4 bytes + 256 bytes (HNSW edges) + 64 bytes (metadata)</td>
                        <td><code>~6.4 KB</code></td>
                        <td>At 6.4 KB/vector, a 256 GB node holds approximately 40M vectors. Need 25 nodes for 1B vectors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Brute-Force Latency</td>
                        <td>1B x 1536 x 2 FLOPS / 100 GFLOPS (single core)</td>
                        <td><code>~30 seconds</code></td>
                        <td>Brute force is 300x too slow. ANN algorithms reduce search from O(N) to O(log N).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW Query Cost</td>
                        <td>Approximately 1000 distance computations x 1536 x 2 FLOPS</td>
                        <td><code>~3M FLOPS (~0.03ms)</code></td>
                        <td>HNSW computes only approximately 0.0001% of brute-force comparisons. Sub-millisecond pure compute time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Overhead (Scatter-Gather)</td>
                        <td>25 shards x (6KB query + 10KB response) x 10K QPS</td>
                        <td><code>~4 Gbps</code></td>
                        <td>Manageable with 10GbE NICs. Network is not the bottleneck; memory access patterns are.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Build Time (HNSW)</td>
                        <td>1B vectors x approximately 0.5ms per insert</td>
                        <td><code>~139 hours</code></td>
                        <td>Full HNSW rebuild takes 6 days. Incremental inserts are mandatory; batch rebuilds only for version migrations.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Key Insight</span>
                  <div className="note__content">
                    <strong>Memory Is the Bottleneck, Not Compute</strong>
                    The pure compute cost of an HNSW search is approximately 0.03ms. But the approximately 1000 random memory
                    accesses to traverse the graph cost approximately 5-50ms depending on whether data is in L3 cache or
                    main RAM. This is why vector search performance is dominated by memory bandwidth and cache
                    efficiency, not raw FLOPS. Design decisions around data layout, quantization, and prefetching
                    all target this bottleneck.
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
                  <span className="content-section__title-icon">Why This Architecture</span>
                </h2>
                <p>
                  Every component in the architecture diagram exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why HNSW as the Primary Index?',
                      desc: 'Constraint: recall@10 > 0.95, sub-100ms latency. HNSW achieves 0.98+ recall at 1-5ms per query on a single shard. IVF-PQ achieves 0.92-0.95 recall but at 2-3x lower memory cost. We use HNSW for the hot tier (recent/popular data) and IVF-PQ for the cold tier (archival data). This two-tier approach balances recall and cost.',
                    },
                    {
                      title: 'Why Sharding by Hash (Not Range)?',
                      desc: 'Constraint: uniform load distribution, no hot spots. If we shard by vector ID ranges, all queries for similar vectors would hit the same shard (because similar embeddings have similar IDs in many systems). Hash-based sharding distributes vectors uniformly, ensuring each shard handles an equal portion of query load. The trade-off: range queries on IDs are impossible, but we never need them for vector search.',
                    },
                    {
                      title: 'Why a Dedicated Query Router?',
                      desc: 'Constraint: scatter-gather across 25+ shards, merge results, enforce timeouts. The query router sends the query vector to all shards in parallel, collects top-k results from each, and merges them into a global top-k. It also handles shard failures gracefully (returning partial results rather than failing entirely). Without it, clients would need to know about every shard and handle failures themselves.',
                    },
                    {
                      title: 'Why gRPC (Not REST)?',
                      desc: 'Constraint: 10K QPS, binary vector payloads, streaming results. REST with JSON would require base64-encoding every vector (33% overhead) and parsing JSON (CPU-intensive at scale). gRPC uses Protocol Buffers for binary serialization (zero-copy vector transfer) and HTTP/2 for multiplexing (one TCP connection per shard, not one per request). This reduces network overhead by 40% and CPU usage by 60% compared to REST+JSON.',
                    },
                    {
                      title: 'Why a Write-Ahead Log + Buffer?',
                      desc: 'Constraint: real-time inserts (searchable within 1 second). HNSW inserts are O(log N) per vector but require graph traversal. Writing directly to the HNSW index for every insert would cause lock contention at 100K inserts/hour. Instead, new vectors go to a WAL (durability) and an in-memory buffer (searchability). The buffer is a small HNSW or flat index that is searched alongside the main index. Periodically, the buffer is merged into the main index via background compaction.',
                    },
                    {
                      title: 'Why Kafka for the Ingestion Pipeline?',
                      desc: 'Constraint: decoupling embedding generation from index building, handling backpressure. When 100K documents/hour arrive, the embedding model may be slower than the indexer (or vice versa). Kafka provides a buffer: the ingestion service publishes raw documents, the embedding service consumes and publishes vectors, and the index builder consumes vectors. Each stage scales independently. If the embedding service falls behind, vectors accumulate in Kafka (7-day retention) without data loss.',
                    },
                    {
                      title: 'Why S3 for Vector Storage (Not Just In-Memory)?',
                      desc: 'Constraint: 6 TB of vectors, durability, disaster recovery. RAM is volatile. If a node fails, its in-memory index is lost. Storing vectors and indices in S3 provides durability (11 nines) and enables fast recovery: a new node loads its shard from S3 in minutes instead of recomputing the index from scratch (hours). S3 also serves as the source of truth when re-indexing with a new algorithm or model version.',
                    },
                    {
                      title: 'Why Redis for Metadata?',
                      desc: 'Constraint: hybrid search requires metadata lookups at query time. When a query includes a filter like "category = electronics AND price < 100," we need sub-millisecond metadata access. Redis stores metadata as hash maps keyed by vector ID. The alternative -- storing metadata alongside vectors -- bloats the vector index and breaks memory alignment, degrading SIMD performance. Separating concerns keeps the vector index cache-friendly.',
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
                  <span className="note__icon">Principle</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Notice that we did not start with &quot;let us use HNSW&quot; or &quot;let us use Kafka.&quot;
                    We started with constraints (recall, latency, throughput) and derived the technology choices.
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
                  <span className="content-section__title-icon">High-Level Architecture</span>
                </h2>
                <p>
                  The system follows a layered architecture with clear separation between ingestion (write path),
                  indexing (build path), and search (read path). Each layer scales independently based on its
                  specific bottleneck.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 20 }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <linearGradient id="gradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="gradGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="gradAmber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Vector Search Infrastructure - Architecture Overview</text>

                    {/* Data Sources */}
                    <rect x="30" y="55" width="120" height="45" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="90" y="82" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Raw Data</text>

                    {/* Arrow: Data -> Embedding Model */}
                    <line x1="150" y1="78" x2="195" y2="78" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Embedding Model */}
                    <rect x="200" y="55" width="140" height="45" rx="8" fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="270" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Embedding Model</text>
                    <text x="270" y="90" textAnchor="middle" fill="#6ee7b7" fontSize="9">(PyTorch / TF Serving)</text>

                    {/* Arrow: Embedding Model -> Kafka */}
                    <line x1="340" y1="78" x2="385" y2="78" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Kafka */}
                    <rect x="390" y="55" width="120" height="45" rx="8" fill="url(#gradAmber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="450" y="75" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Kafka</text>
                    <text x="450" y="90" textAnchor="middle" fill="#fcd34d" fontSize="9">(Vector Stream)</text>

                    {/* Arrow: Kafka -> Index Builder */}
                    <line x1="510" y1="78" x2="555" y2="78" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Index Builder */}
                    <rect x="560" y="55" width="140" height="45" rx="8" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="630" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Index Builder</text>
                    <text x="630" y="90" textAnchor="middle" fill="#c4b5fd" fontSize="9">(HNSW / IVF Build)</text>

                    {/* Arrow: Index Builder -> S3 */}
                    <line x1="700" y1="78" x2="745" y2="78" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* S3 */}
                    <rect x="750" y="55" width="120" height="45" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="810" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">S3 Storage</text>
                    <text x="810" y="90" textAnchor="middle" fill="#93c5fd" fontSize="9">(Index Snapshots)</text>

                    {/* Ingestion Path Label */}
                    <text x="450" y="48" textAnchor="middle" fill="#64748b" fontSize="10" fontStyle="italic">Ingestion + Build Path (Write)</text>

                    {/* Separator */}
                    <line x1="30" y1="120" x2="870" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="6,4" />

                    {/* Query Path Label */}
                    <text x="450" y="145" textAnchor="middle" fill="#64748b" fontSize="10" fontStyle="italic">Query Path (Read)</text>

                    {/* Client */}
                    <rect x="30" y="160" width="120" height="45" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="90" y="187" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Client App</text>

                    {/* Arrow: Client -> Query Router */}
                    <line x1="150" y1="183" x2="225" y2="183" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <text x="188" y="175" textAnchor="middle" fill="#64748b" fontSize="9">gRPC</text>

                    {/* Query Router */}
                    <rect x="230" y="155" width="160" height="55" rx="8" fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="310" y="178" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Query Router</text>
                    <text x="310" y="195" textAnchor="middle" fill="#6ee7b7" fontSize="9">(Scatter-Gather, Timeout)</text>

                    {/* Shard Search Nodes */}
                    {/* Shard 1 */}
                    <rect x="80" y="270" width="140" height="80" rx="8" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="150" y="295" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Shard 1</text>
                    <text x="150" y="310" textAnchor="middle" fill="#c4b5fd" fontSize="9">HNSW Index</text>
                    <text x="150" y="325" textAnchor="middle" fill="#c4b5fd" fontSize="9">(40M vectors)</text>
                    <text x="150" y="340" textAnchor="middle" fill="#c4b5fd" fontSize="8">+ Write Buffer</text>

                    {/* Shard 2 */}
                    <rect x="260" y="270" width="140" height="80" rx="8" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="330" y="295" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Shard 2</text>
                    <text x="330" y="310" textAnchor="middle" fill="#c4b5fd" fontSize="9">HNSW Index</text>
                    <text x="330" y="325" textAnchor="middle" fill="#c4b5fd" fontSize="9">(40M vectors)</text>
                    <text x="330" y="340" textAnchor="middle" fill="#c4b5fd" fontSize="8">+ Write Buffer</text>

                    {/* Shard N */}
                    <rect x="440" y="270" width="140" height="80" rx="8" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="510" y="295" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Shard N (25)</text>
                    <text x="510" y="310" textAnchor="middle" fill="#c4b5fd" fontSize="9">HNSW Index</text>
                    <text x="510" y="325" textAnchor="middle" fill="#c4b5fd" fontSize="9">(40M vectors)</text>
                    <text x="510" y="340" textAnchor="middle" fill="#c4b5fd" fontSize="8">+ Write Buffer</text>

                    {/* Dots between Shard 2 and Shard N */}
                    <text x="418" y="310" textAnchor="middle" fill="#64748b" fontSize="16">...</text>

                    {/* Arrows from Router to Shards */}
                    <line x1="270" y1="210" x2="150" y2="270" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="310" y1="210" x2="330" y2="270" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="350" y1="210" x2="510" y2="270" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Merge & Rerank */}
                    <rect x="630" y="270" width="160" height="80" rx="8" fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="710" y="298" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Merge & Re-rank</text>
                    <text x="710" y="315" textAnchor="middle" fill="#6ee7b7" fontSize="9">Global Top-K Selection</text>
                    <text x="710" y="332" textAnchor="middle" fill="#6ee7b7" fontSize="9">Exact Distance Recompute</text>

                    {/* Arrows from Shards to Merge */}
                    <line x1="220" y1="320" x2="630" y2="310" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />
                    <line x1="400" y1="320" x2="630" y2="310" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />
                    <line x1="580" y1="310" x2="630" y2="310" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />

                    {/* Arrow: Merge -> Results */}
                    <rect x="660" y="390" width="120" height="40" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="720" y="415" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Results</text>
                    <line x1="710" y1="350" x2="710" y2="390" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Separator */}
                    <line x1="30" y1="455" x2="870" y2="455" stroke="#334155" strokeWidth="1" strokeDasharray="6,4" />

                    {/* Infrastructure Layer Label */}
                    <text x="450" y="475" textAnchor="middle" fill="#64748b" fontSize="10" fontStyle="italic">Infrastructure Layer (Shared Services)</text>

                    {/* Metadata Store (Redis) */}
                    <rect x="30" y="490" width="150" height="50" rx="8" fill="url(#gradAmber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="105" y="513" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Metadata Store</text>
                    <text x="105" y="528" textAnchor="middle" fill="#fcd34d" fontSize="9">(Redis Cluster)</text>

                    {/* PostgreSQL (Config / Collection Registry) */}
                    <rect x="210" y="490" width="150" height="50" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="285" y="513" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Collection Registry</text>
                    <text x="285" y="528" textAnchor="middle" fill="#93c5fd" fontSize="9">(PostgreSQL)</text>

                    {/* Monitoring (Prometheus + Grafana) */}
                    <rect x="390" y="490" width="150" height="50" rx="8" fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="465" y="513" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="465" y="528" textAnchor="middle" fill="#6ee7b7" fontSize="9">(Prometheus + Grafana)</text>

                    {/* Kubernetes Orchestration */}
                    <rect x="570" y="490" width="150" height="50" rx="8" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="645" y="513" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Orchestration</text>
                    <text x="645" y="528" textAnchor="middle" fill="#c4b5fd" fontSize="9">(Kubernetes)</text>

                    {/* S3 (repeated for durability) */}
                    <rect x="750" y="490" width="120" height="50" rx="8" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="810" y="513" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Durable Store</text>
                    <text x="810" y="528" textAnchor="middle" fill="#93c5fd" fontSize="9">(S3)</text>

                    {/* Connecting lines from shards to metadata */}
                    <line x1="150" y1="350" x2="105" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="330" y1="350" x2="105" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="510" y1="350" x2="105" y2="490" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />

                    {/* Legend */}
                    <rect x="30" y="565" width="12" height="12" rx="2" fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="48" y="576" fill="#94a3b8" fontSize="9">Storage/Client</text>
                    <rect x="140" y="565" width="12" height="12" rx="2" fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1" />
                    <text x="158" y="576" fill="#94a3b8" fontSize="9">Query Processing</text>
                    <rect x="270" y="565" width="12" height="12" rx="2" fill="url(#gradPurple)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="288" y="576" fill="#94a3b8" fontSize="9">Index/Compute</text>
                    <rect x="380" y="565" width="12" height="12" rx="2" fill="url(#gradAmber)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="398" y="576" fill="#94a3b8" fontSize="9">Streaming/Metadata</text>

                    {/* Connection labels */}
                    <text x="188" y="250" textAnchor="middle" fill="#64748b" fontSize="8">parallel scatter</text>
                    <text x="620" y="295" textAnchor="middle" fill="#64748b" fontSize="8">top-k results</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Ingestion Layer (Embedding Pipeline)',
                      desc: 'Raw data (text, images, audio) enters the system and is converted to vectors by the embedding model. This is decoupled from indexing via Kafka. Why decouple? Because the embedding model (GPU-bound, 10ms per vector) and the index builder (memory-bound, 0.5ms per insert) have fundamentally different scaling profiles. Running them in the same process wastes GPU cycles waiting for index locks.',
                    },
                    {
                      title: 'Index Building Layer',
                      desc: 'Consumes vectors from Kafka and builds/updates the HNSW or IVF index. Supports two modes: (1) streaming inserts to the write buffer for real-time searchability, and (2) periodic compaction that merges the buffer into the main index and snapshots to S3. This dual-mode approach provides both freshness and efficiency.',
                    },
                    {
                      title: 'Query Layer (Router + Shards)',
                      desc: 'The query router receives search requests via gRPC, broadcasts to all shards, and merges results. Each shard searches its local HNSW index plus its write buffer. The router enforces a timeout (default 80ms) -- if a shard does not respond, results from the other shards are returned. Partial results with 24 of 25 shards are better than a timeout error.',
                    },
                    {
                      title: 'Merge and Re-rank Layer',
                      desc: 'Collects top-k candidates from each shard and performs a global merge. If Product Quantization was used for search, the reranker recomputes exact distances for the top candidates using full-precision vectors (loaded from cache or S3). This two-stage approach gives PQ-level speed with exact-distance-level accuracy.',
                    },
                    {
                      title: 'Infrastructure Layer',
                      desc: 'Redis stores metadata for hybrid filtering. PostgreSQL stores collection schemas, shard assignments, and configuration. Prometheus + Grafana track recall, latency percentiles, QPS, and memory usage per shard. Kubernetes orchestrates shard placement, auto-scaling, and rolling updates. S3 stores index snapshots for recovery and version management.',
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

          {/* ============ ANN ALGORITHMS ============ */}
          <section id="ann-algorithms">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">ANN Algorithms Deep Dive</span>
                </h2>
                <p>
                  The ANN algorithm is the engine of the vector search system. Choosing the wrong one means
                  either unacceptable recall, unsustainable memory costs, or unbearable latency. Here we compare
                  the five major algorithms used in production systems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm Comparison at Scale
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Recall@10</th>
                        <th>QPS (1M vecs, d=768)</th>
                        <th>Memory/Vector</th>
                        <th>Build Time (1B vecs)</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.98+</td>
                        <td>2,000-5,000</td>
                        <td>~6.4 KB (d=1536)</td>
                        <td>~139 hours</td>
                        <td>Highest recall, latency-critical workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>0.90-0.95</td>
                        <td>5,000-15,000</td>
                        <td>~200 bytes</td>
                        <td>~24 hours</td>
                        <td>Cost-sensitive, large-scale deployments</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ScaNN</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.95-0.98</td>
                        <td>8,000-20,000</td>
                        <td>~250 bytes</td>
                        <td>~30 hours</td>
                        <td>Google-scale, balanced recall and throughput</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DiskANN</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.95-0.98</td>
                        <td>1,000-3,000</td>
                        <td>~100 bytes (in RAM) + disk</td>
                        <td>~48 hours</td>
                        <td>Billion-scale on limited RAM budget</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pure PQ</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>0.80-0.90</td>
                        <td>15,000-30,000</td>
                        <td>~64 bytes</td>
                        <td>~8 hours</td>
                        <td>Maximum compression, rough candidate generation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  HNSW (Hierarchical Navigable Small World)
                </h3>
                <p>
                  HNSW is the gold standard for in-memory vector search. It builds a multi-layer graph where
                  each layer is a &quot;skip list&quot; over the vector space. The top layer contains a few long-range
                  connections for coarse navigation; lower layers contain more nodes with short-range connections
                  for fine-grained search. A query traverses from the top layer down, greedily moving toward
                  the nearest neighbor at each step.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HNSW Parameters</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Key HNSW hyperparameters and their effects
M = 16-64           # Max edges per node. Higher = better recall, more memory
                     # M=16: 0.95 recall, 128 bytes overhead/node
                     # M=64: 0.99 recall, 512 bytes overhead/node

ef_construction = 200-500  # Search width during build. Higher = better graph quality
                           # ef_construction=200: 0.96 recall, fast build
                           # ef_construction=500: 0.99 recall, 3x slower build

ef_search = 100-500  # Search width during query. Higher = better recall, slower
                     # ef_search=100: 0.95 recall, 1ms latency
                     # ef_search=500: 0.99 recall, 5ms latency

# Memory formula:
# Total = N * (d * 4 bytes + M * 2 * 8 bytes + overhead)
# For N=1B, d=1536, M=32:
# Total = 1B * (6144 + 512 + 64) = ~6.3 TB`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  IVF (Inverted File Index) + Product Quantization
                </h3>
                <p>
                  IVF partitions the vector space into C clusters (centroids) using k-means. At query time, the
                  system finds the nprobe closest centroids and searches only those clusters. Combined with Product
                  Quantization (PQ), which compresses each vector from d x 4 bytes to approximately m x 1 byte (where m is the
                  number of subquantizers), IVF-PQ achieves 30x memory reduction with moderate recall loss.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">IVF-PQ Parameters</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# IVF-PQ configuration for 1B vectors, d=1536
nlist = 65536       # Number of Voronoi cells (clusters)
                    # Rule of thumb: sqrt(N) to 4*sqrt(N)
                    # sqrt(1B) = 31623, so 65536 is reasonable

nprobe = 32-128     # Clusters to search at query time
                    # nprobe=32:  0.90 recall, 2ms latency
                    # nprobe=128: 0.95 recall, 8ms latency

# Product Quantization settings
m = 48              # Number of subquantizers (must divide d)
                    # 1536 / 48 = 32 dims per subquantizer
nbits = 8           # Bits per subquantizer (256 centroids each)

# Memory per vector: m * nbits/8 = 48 * 1 = 48 bytes
# Total: 1B * 48 bytes = 48 GB (vs 6 TB raw) = 125x compression
# Plus centroid table: 256 * 32 * 4 * 48 = ~1.5 MB (negligible)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  ScaNN (Scalable Nearest Neighbors)
                </h3>
                <p>
                  Developed by Google, ScaNN uses anisotropic vector quantization (AVQ), which learns a quantization
                  codebook that optimizes for inner product distance rather than reconstruction error. This subtle
                  difference gives ScaNN 10-20% better recall than standard PQ at the same compression ratio.
                  ScaNN also uses a two-phase approach: coarse quantization for candidate selection, then rescoring
                  with asymmetric distance computation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DiskANN
                </h3>
                <p>
                  Developed by Microsoft Research, DiskANN stores the graph index on SSD rather than in RAM. It keeps
                  only compressed (PQ) vectors in memory for coarse distance computation, then loads full-precision
                  vectors from SSD for reranking. With NVMe SSDs achieving 500K random reads per second with 100us
                  latency, DiskANN achieves 0.95+ recall while using 10-30x less RAM than HNSW. The trade-off is higher
                  query latency (5-20ms vs 1-5ms for HNSW) due to SSD access.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">Decision</span>
                  <div className="note__content">
                    <strong>Our Algorithm Choice: Two-Tier Architecture</strong>
                    <br />
                    <strong>Hot Tier (recent 100M vectors):</strong> HNSW with M=32, ef_search=200. Stored in RAM.
                    Delivers 0.97+ recall at approximately 3ms latency. Cost: approximately 640 GB across 3 nodes.
                    <br /><br />
                    <strong>Cold Tier (remaining 900M vectors):</strong> IVF-PQ with nlist=65536, nprobe=64, m=48.
                    Stored in RAM (compressed) + S3 (full precision). Delivers 0.93 recall at approximately 8ms latency.
                    Cost: approximately 43 GB across 5 nodes.
                    <br /><br />
                    <strong>Reranking:</strong> Top 200 candidates from both tiers are reranked using exact distances
                    (full-precision vectors loaded from Redis cache). Final recall@10: 0.96+.
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">Benchmark</span>
                  <div className="note__content">
                    <strong>Billion-Scale Benchmarks (ANN-Benchmarks, BigANN)</strong>
                    <br />
                    At 1 billion vectors (d=128, SIFT-1B dataset):
                    HNSW achieves recall@10 = 0.95 at 3,500 QPS.
                    IVF-PQ achieves recall@10 = 0.90 at 12,000 QPS.
                    DiskANN achieves recall@10 = 0.95 at 2,000 QPS with 10x less RAM.
                    ScaNN achieves recall@10 = 0.95 at 15,000 QPS but requires 2x the memory of IVF-PQ.
                    These numbers scale approximately linearly with dimension (d=1536 is approximately 12x slower than d=128).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INDEX BUILDING & MANAGEMENT ============ */}
          <section id="index-building">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Index Building and Management</span>
                </h2>
                <p>
                  Index building is the most resource-intensive operation in a vector search system. A full HNSW
                  index build for 1 billion vectors takes approximately 6 days. Efficient index management -- incremental
                  updates, compaction, and versioning -- is critical for operational sustainability.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Write Path: Real-Time Inserts
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Vector Arrives via Kafka',
                      desc: 'The embedding pipeline publishes a vector (ID, float32 array, metadata) to the Kafka topic. The partition key is the shard assignment (hash of vector ID mod number of shards). This ensures all vectors for a shard are consumed by the correct index builder.',
                    },
                    {
                      title: 'Write-Ahead Log (WAL)',
                      desc: 'The shard server appends the vector to its local WAL on disk. This provides durability -- if the server crashes after WAL write but before index insert, the vector is recovered on restart. WAL entries are also replicated to the replica shard for fault tolerance.',
                    },
                    {
                      title: 'Buffer Index Insert',
                      desc: 'The vector is inserted into a small in-memory buffer index (a mini HNSW with capacity 100K-1M vectors). This buffer is searched alongside the main index for every query, ensuring the vector is searchable within 1 second of insert. Buffer insert is O(log B) where B is buffer size -- fast because B is small.',
                    },
                    {
                      title: 'Periodic Compaction',
                      desc: 'When the buffer reaches capacity (1M vectors) or a time threshold (5 minutes), a background compaction job merges the buffer into the main HNSW index. The merge involves inserting each buffer vector into the main graph and building edges. During compaction, a new empty buffer accepts incoming vectors, so writes are never blocked.',
                    },
                    {
                      title: 'Snapshot to S3',
                      desc: 'After compaction, the updated index is serialized and uploaded to S3. This snapshot serves as the recovery point if the node fails. Snapshots are incremental (delta from last snapshot) to reduce upload time from hours to minutes.',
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
                  Handling Deletes and Updates
                </h3>
                <p>
                  Deletes in HNSW are notoriously difficult because removing a node from the graph requires
                  reconnecting its neighbors, which is expensive and can degrade graph quality. Instead, we use
                  a <strong>tombstone approach</strong>:
                </p>
                <ul className="inline-list">
                  <li><strong>Soft Delete:</strong> Mark the vector as deleted in a bitmap. During search, skip tombstoned vectors. This is O(1) and does not affect the graph structure.</li>
                  <li><strong>Periodic Rebuild:</strong> When tombstoned vectors exceed 20% of the index, trigger a background rebuild that constructs a new graph without the deleted vectors. The old index serves queries until the new one is ready (blue-green deployment).</li>
                  <li><strong>Updates:</strong> An update is a delete + insert. The old vector is tombstoned, and the new vector is inserted into the write buffer. The net effect is correct results with minimal graph disruption.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Index Build Time Estimates
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Scale</th>
                        <th>Time</th>
                        <th>Resource</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW Full Build</td>
                        <td>1B vectors, d=1536</td>
                        <td>~139 hours (5.8 days)</td>
                        <td>256 GB RAM, 32 cores</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW Per-Shard Build</td>
                        <td>40M vectors, d=1536</td>
                        <td>~5.6 hours</td>
                        <td>12 GB RAM, 8 cores</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ Training (k-means)</td>
                        <td>Sample of 10M, 65536 clusters</td>
                        <td>~2 hours</td>
                        <td>GPU (V100) recommended</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ Assignment</td>
                        <td>1B vectors to 65536 clusters</td>
                        <td>~8 hours</td>
                        <td>Embarrassingly parallel</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Buffer Compaction</td>
                        <td>1M vectors into main HNSW</td>
                        <td>~8 minutes</td>
                        <td>Background thread on shard server</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Re-index (new model)</td>
                        <td>1B vectors, re-embed + rebuild</td>
                        <td>~3-7 days</td>
                        <td>GPU cluster + build cluster</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>Graph Quality Degradation</strong>
                    As more vectors are inserted incrementally (rather than built in batch), the HNSW graph quality
                    degrades because early-inserted nodes have fewer potential neighbors to connect to. After
                    approximately 50% of the index has been incrementally inserted, recall drops by 2-5%. This is why
                    periodic full rebuilds (weekly or monthly) are necessary to maintain graph quality. Schedule
                    rebuilds during low-traffic periods and use blue-green deployment to avoid downtime.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DISTRIBUTED VECTOR SEARCH ============ */}
          <section id="distributed-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Distributed Vector Search</span>
                </h2>
                <p>
                  No single machine can hold 1 billion vectors with HNSW at 6.3 TB. Distribution is not optional --
                  it is a physical necessity. The key decisions are: how to shard, how to route queries, how to
                  merge results, and how to handle failures.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Sharding Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash-Based</td>
                        <td>shard = hash(vector_id) mod N</td>
                        <td>Uniform distribution, simple routing</td>
                        <td>All shards must be queried (no pruning)</td>
                        <td>Default choice for most workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster-Based</td>
                        <td>K-means partitions vectors; each shard holds one cluster</td>
                        <td>Query only relevant shards (prune 80%+)</td>
                        <td>Uneven shard sizes, hot spots on popular clusters</td>
                        <td>When data has clear cluster structure</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata-Based</td>
                        <td>Shard by metadata field (e.g., tenant_id, category)</td>
                        <td>Filtered queries hit one shard</td>
                        <td>Cross-shard queries for unfiltered search</td>
                        <td>Multi-tenant SaaS products</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: Hash-based sharding</strong> with 25 shards (40M vectors each) and a replication
                  factor of 2. This gives us 50 shard instances total across 25 nodes (each node hosts a primary shard
                  and a replica of a different shard). Hash-based sharding is the safest default because it guarantees
                  uniform load distribution without assumptions about data structure.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Routing and Scatter-Gather
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Client Sends Query',
                      desc: 'Client sends a gRPC SearchRequest containing: query vector (float32 array), k (number of results), metadata filters (optional), and timeout (default 80ms). The request hits the Query Router via a load balancer.',
                    },
                    {
                      title: 'Router Scatters to All Shards',
                      desc: 'The router sends the query vector to all 25 primary shards in parallel. Each shard receives the same query vector and k value. The router uses non-blocking I/O (e.g., Go goroutines or Rust async) to manage 25 concurrent RPCs efficiently. It starts a deadline timer (80ms).',
                    },
                    {
                      title: 'Each Shard Searches Locally',
                      desc: 'Each shard searches its local HNSW index for the top-k nearest neighbors. If metadata filters are specified, the shard applies post-filtering (search for more candidates, then filter). Each shard returns top-k results with distances. Typical per-shard latency: 3-10ms.',
                    },
                    {
                      title: 'Router Gathers and Merges',
                      desc: 'As shard responses arrive, the router maintains a min-heap of size k. Each shard\'s results are merged into the heap. When all shards have responded (or the deadline expires), the heap contains the global top-k. If some shards timed out, the router returns partial results with a "degraded" flag.',
                    },
                    {
                      title: 'Optional Reranking',
                      desc: 'If PQ distances were used for the initial search, the router fetches full-precision vectors for the top 200 candidates from a Redis cache and recomputes exact distances. The reranked top-k is returned to the client. This step adds approximately 5ms but improves recall by 3-5%.',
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
                  Replica Management and Fault Tolerance
                </h3>
                <p>
                  Each shard has one replica. The router sends queries to the primary by default but falls back
                  to the replica if the primary is unresponsive (detected via health checks every 1 second). During
                  rolling updates (e.g., deploying a new index version), the router drains one replica at a time,
                  ensuring at least one copy of every shard is always available.
                </p>
                <p>
                  If a node fails permanently, <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> schedules a
                  new pod. The new pod loads the shard&apos;s index snapshot from <TechTooltip techId="s3">S3</TechTooltip>{' '}
                  (approximately 5-10 minutes for 40M vectors) and replays the WAL entries written since the last
                  snapshot. The shard is back online in under 15 minutes. During this recovery period, the replica
                  serves all queries for that shard.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">Key</span>
                  <div className="note__content">
                    <strong>Why Not Over-Shard?</strong>
                    <br />
                    With hash-based sharding, every query must hit every shard. More shards means more network RPCs,
                    more merge overhead, and higher tail latency (the slowest shard determines total latency).
                    25 shards x 2 replicas = 50 instances is already significant operational complexity.
                    Only add more shards when per-shard memory or QPS limits are reached. Start with fewer,
                    larger shards and split as needed.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HYBRID SEARCH ============ */}
          <section id="hybrid-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Hybrid Search</span>
                </h2>
                <p>
                  Real-world vector search is rarely pure similarity search. Users almost always want to combine
                  semantic similarity with metadata constraints: &quot;Find articles similar to this one,
                  published in the last 30 days, in English.&quot; Implementing hybrid search efficiently is one
                  of the hardest engineering challenges in production vector databases.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Three Approaches to Filtered Vector Search
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Recall Impact</th>
                        <th>Latency Impact</th>
                        <th>When It Fails</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-Filtering</td>
                        <td>Search top-k*N candidates by vector similarity, then filter by metadata</td>
                        <td style={{ color: '#ef4444' }}>Degrades with selective filters (if only 1% match, need 100x oversampling)</td>
                        <td>Good for broad filters</td>
                        <td>Highly selective filters (e.g., filter matches 0.1% of data)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-Filtering</td>
                        <td>First get IDs matching metadata filter, then search only those vectors</td>
                        <td style={{ color: '#10b981' }}>Perfect recall within filtered set</td>
                        <td style={{ color: '#ef4444' }}>Slow -- requires building a temporary index or brute-force on filtered set</td>
                        <td>Broad filters that match millions of vectors</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Stage (Integrated)</td>
                        <td>Annotate HNSW graph with metadata; skip non-matching nodes during traversal</td>
                        <td style={{ color: '#f59e0b' }}>Can degrade if filter prunes too many graph edges</td>
                        <td style={{ color: '#10b981' }}>Best overall for moderate selectivity</td>
                        <td>Extremely selective filters that disconnect the graph</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  <strong>Our approach: Adaptive filtering</strong> that selects the strategy based on filter selectivity:
                </p>
                <ul className="inline-list">
                  <li><strong>Selectivity above 20%</strong> (filter matches more than 20% of vectors): Use post-filtering with 5x oversampling. Simple, fast, and recall loss is minimal because most candidates pass the filter.</li>
                  <li><strong>Selectivity 1-20%:</strong> Use single-stage filtered HNSW. The graph traversal skips non-matching nodes but still finds good paths because enough matching nodes exist.</li>
                  <li><strong>Selectivity below 1%:</strong> Use pre-filtering. Query <TechTooltip techId="redis">Redis</TechTooltip> for matching vector IDs, load their vectors, and perform brute-force search. For 1% of 40M vectors = 400K vectors, brute-force at d=1536 takes approximately 50ms, which is acceptable.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Vector + Keyword Hybrid Search
                </h3>
                <p>
                  Some queries benefit from combining vector similarity with traditional keyword matching.
                  For example, searching for &quot;kubernetes deployment troubleshooting&quot; should match documents
                  that are both semantically similar AND contain the exact keyword &quot;kubernetes.&quot;
                </p>
                <p>
                  We implement this using <strong>reciprocal rank fusion (RRF)</strong>:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Reciprocal Rank Fusion</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Reciprocal Rank Fusion (RRF) Algorithm
# Combines rankings from vector search and keyword search

def reciprocal_rank_fusion(vector_results, keyword_results, k=60):
    """
    vector_results: [(doc_id, vector_score), ...]  # from HNSW
    keyword_results: [(doc_id, bm25_score), ...]   # from Elasticsearch
    k: smoothing constant (default 60, per original RRF paper)
    """
    rrf_scores = {}

    for rank, (doc_id, _) in enumerate(vector_results):
        rrf_scores[doc_id] = rrf_scores.get(doc_id, 0) + 1.0 / (k + rank + 1)

    for rank, (doc_id, _) in enumerate(keyword_results):
        rrf_scores[doc_id] = rrf_scores.get(doc_id, 0) + 1.0 / (k + rank + 1)

    # Sort by combined RRF score
    return sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)

# Example: doc appears rank 3 in vector, rank 5 in keyword
# RRF score = 1/(60+4) + 1/(60+6) = 0.0156 + 0.0152 = 0.0308
# A doc appearing in both lists gets a significant boost`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  The vector search runs against our HNSW index. The keyword search runs against an{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> cluster that indexes the original
                  text. Both searches execute in parallel, and results are fused using RRF. This adds approximately 10ms
                  of latency (the slower of the two searches plus merge time) but significantly improves result
                  quality for queries that have both semantic and lexical intent.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Insight</span>
                  <div className="note__content">
                    <strong>When to Use Hybrid vs Pure Vector Search</strong>
                    <br />
                    Pure vector search excels for conceptual queries (&quot;how to handle errors in distributed systems&quot;).
                    Keyword search excels for exact matches (&quot;error code 503&quot;).
                    Hybrid search excels when you do not know which type the query is. In practice, 60-70% of production
                    queries benefit from hybrid search. The overhead is minimal (one additional parallel query to
                    Elasticsearch), and the recall improvement is 5-15% for mixed-intent queries.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EMBEDDING PIPELINE INTEGRATION ============ */}
          <section id="embedding-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Embedding Pipeline Integration</span>
                </h2>
                <p>
                  The embedding pipeline is the upstream system that converts raw data (text, images, audio) into
                  vectors. It is tightly coupled to the vector search system because <strong>vectors from different
                  model versions are incompatible</strong>. You cannot mix GPT-3 embeddings with GPT-4 embeddings
                  in the same index -- the vector spaces are different, and nearest-neighbor results would be
                  meaningless.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Ingestion Flow
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Data Ingestion',
                      desc: 'Raw documents (text, images, structured data) arrive via API or batch upload. Each document is assigned a unique ID and stored in S3 as the source of truth. A Kafka message is published to the "documents" topic with the document ID and storage location.',
                    },
                    {
                      title: 'Chunking and Preprocessing',
                      desc: 'A preprocessing service consumes from Kafka, retrieves the document from S3, and splits it into chunks (512-2048 tokens for text). Each chunk inherits the parent document\'s metadata plus chunk-specific metadata (position, section). Chunks are published to the "chunks" Kafka topic.',
                    },
                    {
                      title: 'Embedding Generation',
                      desc: <>The embedding service consumes chunks and generates vectors using the current model version. For text, this is typically an encoder model like E5-large (1024d) or OpenAI text-embedding-3-large (3072d truncated to 1536d). Models are served via <TechTooltip techId="pytorch">PyTorch</TechTooltip> or <TechTooltip techId="tensorflow">TensorFlow</TechTooltip> Serving on GPU instances. Throughput: approximately 1000 chunks per second per GPU.</>,
                    },
                    {
                      title: 'Vector Publication',
                      desc: 'Generated vectors are published to the "vectors" Kafka topic with the chunk ID, vector, model version, and metadata. The model version tag is critical -- it ensures that during a model migration, old and new vectors are routed to the correct index.',
                    },
                    {
                      title: 'Index Ingestion',
                      desc: 'The index builder consumes from the "vectors" topic and inserts into the appropriate shard\'s write buffer. The vector becomes searchable within 1 second. The total end-to-end latency from document upload to searchability is typically 5-30 seconds, depending on queue depth and GPU utilization.',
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
                  Model Versioning and Re-indexing
                </h3>
                <p>
                  When the embedding model is upgraded (e.g., from E5-base to E5-large, or from v1 to v2 of a
                  fine-tuned model), <strong>every vector in the index must be recomputed</strong>. This is the most
                  operationally complex event in the system&apos;s lifecycle.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>Duration</th>
                        <th>Resource</th>
                        <th>Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-embedding</td>
                        <td>1B chunks / 1000 per second per GPU = 11.6 days (1 GPU)</td>
                        <td>Scale to 100 GPUs: approximately 3 hours</td>
                        <td>Batch job reading from S3, writing to new Kafka topic</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Building</td>
                        <td>5.6 hours per shard (HNSW)</td>
                        <td>25 shards built in parallel: approximately 6 hours</td>
                        <td>Build new index alongside old; no downtime</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Validation</td>
                        <td>1-2 hours</td>
                        <td>Evaluation dataset with known relevance labels</td>
                        <td>Compare recall@10, NDCG@10 between old and new index</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic Cutover</td>
                        <td>5 minutes</td>
                        <td>Config change in query router</td>
                        <td>Blue-green: route 1% traffic to new index, then 10%, then 100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>The Shadow Index Pattern</strong>
                    <br />
                    During model migration, both old and new indices must coexist. New documents are dual-written
                    (embedded with both old and new models). Queries hit the old index until validation confirms
                    the new index is superior. This &quot;shadow index&quot; pattern prevents any degradation during
                    migration but doubles compute and storage costs for the migration period. Budget for this in
                    your capacity planning.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dimension Considerations
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Dimensions</th>
                        <th>Memory (1B vectors, float32)</th>
                        <th>Quality (MTEB Benchmark)</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MiniLM-L6</td>
                        <td>384</td>
                        <td>~1.5 TB</td>
                        <td>Moderate (MTEB avg: 0.63)</td>
                        <td>Low-latency, cost-sensitive</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>E5-large-v2</td>
                        <td>1024</td>
                        <td>~4 TB</td>
                        <td>High (MTEB avg: 0.71)</td>
                        <td>General-purpose semantic search</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OpenAI text-embedding-3-large</td>
                        <td>1536 (or 3072)</td>
                        <td>~6 TB (or ~12 TB)</td>
                        <td>Very High (MTEB avg: 0.74)</td>
                        <td>Maximum quality, RAG systems</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cohere embed-v3</td>
                        <td>1024</td>
                        <td>~4 TB</td>
                        <td>Very High (MTEB avg: 0.73)</td>
                        <td>Multilingual search</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PERFORMANCE OPTIMIZATION ============ */}
          <section id="performance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">Performance Optimization</span>
                </h2>
                <p>
                  After the architecture is in place, the difference between a good vector search system and a
                  great one lies in performance optimization. These techniques can improve throughput by 2-10x
                  and reduce latency by 50-80% without changing the core architecture.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: 'Quantization',
                      title: 'Scalar and Product Quantization',
                      desc: 'Scalar quantization (SQ8) reduces float32 to int8, cutting memory 4x with minimal recall loss (approximately 0.5%). Product quantization (PQ) compresses vectors 30x+ by encoding subvectors as codebook indices. Use SQ8 for the hot tier (recall-critical) and PQ for the cold tier (cost-critical). Combined: 6 TB becomes approximately 400 GB.',
                    },
                    {
                      icon: 'Caching',
                      title: 'Multi-Level Caching',
                      desc: <>L1: Query result cache in <TechTooltip techId="redis">Redis</TechTooltip> (cache exact query+filter combinations, TTL 60s). L2: Full-precision vector cache in Redis (for reranking, avoids S3 reads). L3: HNSW graph pages in OS page cache (mmap the index file). L1 absorbs 30% of queries (repeated searches). L2 reduces reranking latency from 20ms to 2ms.</>,
                    },
                    {
                      icon: 'SIMD',
                      title: 'SIMD Vectorization',
                      desc: 'Modern CPUs support AVX-512, which computes 16 float32 operations in a single instruction. A 1536-dimension dot product takes 96 AVX-512 instructions instead of 3072 scalar operations. FAISS, Hnswlib, and other libraries use SIMD automatically when compiled with the right flags. This gives a 4-8x speedup on distance computations.',
                    },
                    {
                      icon: 'GPU',
                      title: 'GPU Acceleration',
                      desc: 'For IVF-PQ, the coarse quantizer search (finding the nearest centroids) is embarrassingly parallel and maps perfectly to GPU architecture. FAISS-GPU achieves 50-100x throughput improvement for IVF-PQ search. HNSW is less GPU-friendly due to its inherently sequential graph traversal, but batched queries can achieve 5-10x improvement.',
                    },
                    {
                      icon: 'Prefetch',
                      title: 'Memory Prefetching',
                      desc: 'HNSW graph traversal is dominated by random memory access latency (approximately 100ns per cache miss). By prefetching the next node\'s neighbors while computing the current distance, we overlap compute and memory access. This technique reduces effective per-hop latency by 30-50%. Hnswlib implements this with __builtin_prefetch.',
                    },
                    {
                      icon: 'Batching',
                      title: 'Query Batching',
                      desc: 'Processing queries individually wastes memory bandwidth (each query traverses different graph paths, causing cache thrashing). Batching 8-32 queries together allows sequential memory access patterns and SIMD parallelism across the batch. This improves throughput by 2-4x at the cost of approximately 5ms additional latency per query (waiting for batch to fill).',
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
                  Performance Benchmarks by Configuration
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Configuration</th>
                        <th>QPS (40M vectors, d=1536)</th>
                        <th>p50 Latency</th>
                        <th>p99 Latency</th>
                        <th>Recall@10</th>
                        <th>Memory/Shard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW float32</td>
                        <td>800</td>
                        <td>3ms</td>
                        <td>12ms</td>
                        <td style={{ color: '#10b981' }}>0.98</td>
                        <td>256 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW + SQ8</td>
                        <td>1,200</td>
                        <td>2ms</td>
                        <td>8ms</td>
                        <td style={{ color: '#10b981' }}>0.97</td>
                        <td>72 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ (nprobe=64)</td>
                        <td>3,000</td>
                        <td>5ms</td>
                        <td>18ms</td>
                        <td style={{ color: '#f59e0b' }}>0.93</td>
                        <td>8 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ + Rerank</td>
                        <td>2,000</td>
                        <td>8ms</td>
                        <td>25ms</td>
                        <td style={{ color: '#10b981' }}>0.96</td>
                        <td>8 GB + cache</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DiskANN (NVMe SSD)</td>
                        <td>500</td>
                        <td>8ms</td>
                        <td>30ms</td>
                        <td style={{ color: '#10b981' }}>0.96</td>
                        <td>4 GB RAM + SSD</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW + SQ8 + GPU batch</td>
                        <td>6,000</td>
                        <td>5ms</td>
                        <td>15ms</td>
                        <td style={{ color: '#10b981' }}>0.97</td>
                        <td>72 GB + 1x A100</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">Monitoring</span>
                  <div className="note__content">
                    <strong>Key Metrics to Track with <TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></strong>
                    <br />
                    <strong>Recall@k (sampled):</strong> Periodically run brute-force queries on a sample and compare with
                    ANN results. Alert if recall drops below 0.93. This catches index degradation from incremental inserts.
                    <br />
                    <strong>p99 latency per shard:</strong> Identifies slow shards before they become a cluster-wide bottleneck.
                    <br />
                    <strong>QPS per shard:</strong> Detects load imbalance. If one shard handles 2x the queries, the hashing
                    function may need rebalancing.
                    <br />
                    <strong>Write buffer size:</strong> If the buffer grows faster than compaction drains it, search quality
                    degrades (searching a large flat buffer is slow). Alert at 80% capacity.
                    <br />
                    <strong>Memory usage vs provisioned:</strong> Vectors in memory should stay below 85% of allocated RAM to
                    leave room for OS page cache (which speeds up mmap-based index access).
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
                  <span className="content-section__title-icon">Bottlenecks and Mitigations</span>
                </h2>
                <p>
                  A senior engineer does not just design a system -- they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Exhaustion on Shard Nodes</td>
                        <td>HNSW graph + vectors exceed provisioned RAM as data grows</td>
                        <td>Auto-shard splitting: when a shard exceeds 80% memory, split it into two shards and redistribute vectors. Also use SQ8 quantization to reduce memory 4x.</td>
                        <td>OOM kills, cascading failures as traffic redirects to remaining shards which also OOM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tail Latency from Slow Shards</td>
                        <td>One shard is slow (GC pause, compaction, noisy neighbor) and all queries wait for it</td>
                        <td>Hedged requests: after 50ms, send a duplicate request to the replica. Return whichever responds first. Also, enforce strict 80ms timeout and return partial results.</td>
                        <td>p99 latency spikes to 500ms+, SLA violations, cascading timeouts upstream.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Index builder cannot keep up with ingestion rate during bulk imports</td>
                        <td>Scale consumer group horizontally. Kafka retains messages for 7 days. Add backpressure signaling so the ingestion API returns 429 when lag exceeds threshold.</td>
                        <td>Fresh vectors not searchable for minutes/hours. Users see stale results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Degradation from Incremental Inserts</td>
                        <td>HNSW graph quality drops after many incremental inserts (poor neighbor connections)</td>
                        <td>Monitor recall@10 continuously. Trigger background rebuild when recall drops below 0.94. Blue-green deployment for zero-downtime rebuild.</td>
                        <td>Recall gradually drops from 0.97 to 0.90 over weeks. Users notice worse search quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Vectors</td>
                        <td>Some vectors are retrieved disproportionately (popular products, trending content)</td>
                        <td>Result cache in <TechTooltip techId="redis">Redis</TechTooltip> with TTL. Cache entire query results, not individual vectors. Hit rate of 30-50% for popular queries.</td>
                        <td>Same computation repeated millions of times. Wasted CPU and increased latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Model Latency Spikes</td>
                        <td>GPU contention or model serving issues cause embedding generation to slow down</td>
                        <td>Pre-computed embedding cache for frequent queries. Fallback to a smaller model (MiniLM) if primary model latency exceeds 100ms. Circuit breaker pattern.</td>
                        <td>End-to-end search latency exceeds 200ms because query embedding takes 150ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Recovery Time</td>
                        <td>Loading a 40M-vector HNSW index from S3 takes 10+ minutes</td>
                        <td>Keep warm standby nodes with pre-loaded indices. Use S3 Transfer Acceleration for faster downloads. Stream index loading (start serving partial results while loading continues).</td>
                        <td>Node failure causes 10-15 minutes of degraded capacity. If multiple nodes fail, SLA violation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">Interview</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: &quot;The biggest
                    risk in this design is tail latency from the scatter-gather pattern. With 25 shards, the p99
                    latency is approximately the p99.96 of a single shard (1 - 0.99^25 = 0.22 probability of at
                    least one slow shard per query). Here is how I would mitigate it with hedged requests...&quot;
                    This instantly signals senior-level thinking.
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
                  <span className="content-section__title-icon">Trade-offs and Key Decisions</span>
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making the
                  &quot;right&quot; choice -- it is being able to <strong>articulate what you are giving up and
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW over IVF for hot tier</td>
                        <td>0.98 recall, 3ms latency, incremental inserts</td>
                        <td>6.4 KB per vector (vs 200 bytes for IVF-PQ), 30x more expensive</td>
                        <td>The recall@10 requirement of 0.95 is non-negotiable. HNSW exceeds it comfortably. IVF-PQ barely meets it. The cost of serving wrong results (user dissatisfaction, lost revenue) exceeds the cost of extra RAM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash sharding over cluster sharding</td>
                        <td>Uniform load distribution, simple operations</td>
                        <td>Must query all shards for every search (no pruning)</td>
                        <td>Cluster-based sharding sounds attractive (query fewer shards) but creates operational nightmares: uneven shard sizes, hot spots on popular clusters, complex rebalancing. The extra network cost of querying all 25 shards (approximately 2ms overhead) is worth the operational simplicity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Approximate over exact search</td>
                        <td>1000x faster queries, tractable memory usage</td>
                        <td>5% recall loss (miss 0.5 of true top-10 on average)</td>
                        <td>For semantic search, the difference between the 10th and 15th nearest neighbor is imperceptible to humans. The embedding model itself has noise that exceeds the ANN approximation error. Exact search would require 30 seconds per query -- unusable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC over REST</td>
                        <td>40% less bandwidth, 60% less CPU, streaming support</td>
                        <td>Harder to debug (binary protocol), fewer tools, steeper learning curve</td>
                        <td>At 10K QPS with 1536-dimension vectors, the bandwidth savings alone save approximately 4 Gbps. REST+JSON would require base64-encoding vectors, inflating payloads by 33%. The debugging inconvenience is mitigated by gRPC reflection and tools like grpcurl.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL + Buffer over direct index writes</td>
                        <td>Real-time searchability, crash recovery, no write locks on main index</td>
                        <td>Slightly slower search (must check buffer), compaction overhead</td>
                        <td>Without the buffer, concurrent inserts and searches would require locks on the HNSW graph, limiting QPS to approximately 50% of read-only throughput. The buffer isolates writes from reads, achieving near-full read throughput at all times.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Two-tier (hot/cold) over single tier</td>
                        <td>80% cost reduction for older vectors while maintaining recall for recent ones</td>
                        <td>Implementation complexity, two code paths, query merging overhead</td>
                        <td>90% of queries target recent data (last 30 days = approximately 100M vectors). Storing all 1B vectors in HNSW at $15/GB/month for RAM costs $94K/month. Two-tier reduces this to approximately $20K/month. The 5x cost savings justifies the complexity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">Warning</span>
                  <div className="note__content">
                    <strong>The Accuracy-Cost Frontier</strong>
                    <br />
                    At billion-scale, the cost difference between approaches is enormous.
                    Full HNSW float32 for 1B vectors: approximately $94K/month in RAM costs alone.
                    IVF-PQ for 1B vectors: approximately $3K/month. DiskANN: approximately $5K/month (SSDs).
                    The &quot;right&quot; choice depends entirely on the business value of recall. For a medical
                    search engine where missing a relevant document could endanger lives, pay for HNSW. For a
                    product recommendation engine where showing the 12th-best result instead of the 10th-best
                    has negligible revenue impact, use IVF-PQ and save $91K/month. Always quantify the
                    business value of recall before choosing the algorithm.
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
                  <span className="content-section__title-icon">References and Further Reading</span>
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>&quot;Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs&quot; -- Malkov &amp; Yashunin, 2018 (original HNSW paper)</li>
                  <li><span>2.</span>&quot;Billion-Scale Similarity Search with GPUs&quot; -- Johnson, Douze, Jegou (Facebook FAISS), 2019</li>
                  <li><span>3.</span>&quot;DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node&quot; -- Subramanya et al., Microsoft Research, 2019</li>
                  <li><span>4.</span>&quot;Accelerating Large-Scale Inference with Anisotropic Vector Quantization&quot; -- Guo et al. (Google ScaNN), 2020</li>
                  <li><span>5.</span>&quot;Milvus: A Purpose-Built Vector Data Management System&quot; -- Wang et al., SIGMOD 2021</li>
                  <li><span>6.</span>&quot;Product Quantization for Nearest Neighbor Search&quot; -- Jegou, Douze, Schmid, 2011 (foundational PQ paper)</li>
                  <li><span>7.</span>&quot;ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms&quot; -- Aumller et al.</li>
                  <li><span>8.</span>&quot;Pinecone Architecture: Building a Vector Database from the Ground Up&quot; -- Pinecone Engineering Blog</li>
                  <li><span>9.</span>&quot;Weaviate: An Open-Source Vector Search Engine&quot; -- SeMI Technologies</li>
                  <li><span>10.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann -- Chapters on indexing and distributed data</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'pinecone', name: 'Pinecone', icon: 'VDB' },
                    { id: 'weaviate', name: 'Weaviate', icon: 'VDB' },
                    { id: 'redis', name: 'Redis', icon: 'Cache' },
                    { id: 'kafka', name: 'Kafka', icon: 'Stream' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: 'Search' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: 'DB' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: 'Orch' },
                    { id: 'grpc', name: 'gRPC', icon: 'RPC' },
                    { id: 's3', name: 'AWS S3', icon: 'Store' },
                    { id: 'prometheus', name: 'Prometheus', icon: 'Mon' },
                    { id: 'grafana', name: 'Grafana', icon: 'Viz' },
                    { id: 'pytorch', name: 'PyTorch', icon: 'ML' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#60a5fa', background: 'rgba(96,165,250,0.12)', padding: '4px 8px', borderRadius: 6 }}>{tech.icon}</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                          {tech.name}
                        </span>
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>-&gt;</span>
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

export default VectorSearchInfrastructure;
