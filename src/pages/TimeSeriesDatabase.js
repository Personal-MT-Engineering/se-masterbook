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
  { id: 'data-model', label: 'Time-Series Data Model' },
  { id: 'write-path', label: 'Write Path & Ingestion' },
  { id: 'compression', label: 'Compression & Encoding' },
  { id: 'query-engine', label: 'Query Engine' },
  { id: 'downsampling', label: 'Downsampling & Retention' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'clustering', label: 'Clustering & Replication' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function TimeSeriesDatabase() {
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
            <h1 className="problem-detail__title">Design a Time-Series Database (like InfluxDB)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 InfluxData, TimescaleDB, Amazon, Datadog, Grafana Labs</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--distributed">Data Engineering</span>
              <span className="tag tag--cloud">Monitoring</span>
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
                    <span className="summary-box__item-value">Design a purpose-built database optimized for time-stamped data ingestion and querying</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Millions of writes/sec, petabytes of storage, sub-second query latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">High cardinality, compression efficiency, retention management, write amplification</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">LSM Trees, WAL, Gorilla Compression, TSM Files, Columnar Storage, Raft Consensus</span>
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
                  A time-series database (TSDB) is a database system specifically designed for storing,
                  retrieving, and processing data points that are indexed by time. Unlike general-purpose
                  databases, TSDBs exploit the unique characteristics of time-stamped data: it is almost
                  always appended (never updated), queries are overwhelmingly time-range based, and older
                  data naturally decreases in value and can be downsampled or deleted.
                </p>
                <p>
                  Time-series data is everywhere. Infrastructure monitoring systems like{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> rely on TSDBs to track
                  CPU usage, memory consumption, and request latencies across thousands of servers.
                  IoT platforms ingest billions of sensor readings per day from devices spanning smart
                  factories to autonomous vehicles. Financial systems record tick-by-tick market data
                  at microsecond granularity. In every case, general-purpose databases like PostgreSQL
                  or MongoDB fall short at scale because they were not designed for the access patterns
                  that dominate time-series workloads.
                </p>
                <p>
                  InfluxDB, the most widely deployed open-source TSDB, processes over{' '}
                  <strong>millions of writes per second</strong> per cluster and achieves{' '}
                  <strong>10-20x compression ratios</strong> using specialized encoding algorithms. Designing
                  a system like InfluxDB tests your understanding of storage engines, compression theory,
                  write-optimized data structures, and distributed systems fundamentals.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When asked "Design a Time-Series Database," clarify scope immediately. Are we designing
                    the storage engine, the query engine, the clustering layer, or the full system? Most
                    interviewers want the full system but will spend 60% of time on the storage engine
                    (write path and compression) since that is where time-series databases fundamentally
                    differ from general-purpose databases.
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
                  Designing a time-series database is not about memorizing InfluxDB internals. It is about
                  understanding <strong>why general-purpose databases fail for time-series workloads</strong> and
                  deriving purpose-built solutions from first principles.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand What Makes Time-Series Data Special
                </h3>
                <p>
                  Before designing anything, we must identify the properties of time-series data that
                  differentiate it from general relational or document data:
                </p>
                <ul className="inline-list">
                  <li><strong>Append-only:</strong> Data points are almost never updated or deleted individually. A CPU reading at 14:30:05 is a historical fact. This eliminates the need for in-place update mechanisms (B-tree page splits, row-level locking).</li>
                  <li><strong>Time-ordered:</strong> Data naturally arrives in chronological order. This means we can optimize storage layout for sequential writes instead of random I/O.</li>
                  <li><strong>High write volume, bursty reads:</strong> A monitoring system may ingest 2 million data points per second but only query dashboards 100 times per second. The write-to-read ratio can be 10,000:1.</li>
                  <li><strong>Temporal locality:</strong> Queries almost always filter by time range: "Show me CPU for the last 6 hours." This means data should be physically co-located by time, not by primary key.</li>
                  <li><strong>Diminishing value:</strong> Second-level granularity matters for the last hour, but only hourly averages matter for data from 6 months ago. This enables aggressive downsampling and tiered storage.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate starts with "Time-series data is append-only and time-ordered, which
                    means we can use a write-optimized storage engine like an LSM tree instead of a B-tree,"
                    the interviewer knows this candidate understands the fundamental design constraints.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify Why General-Purpose Databases Fail
                </h3>
                <p>
                  Understanding failure modes of existing solutions justifies building a purpose-built system:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Database</th>
                        <th>Failure Mode for Time-Series</th>
                        <th>Root Cause</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Write throughput collapses at scale</td>
                        <td>B-tree indexes require random I/O for every insert. At 1M inserts/sec, the B-tree index becomes the bottleneck. MVCC creates dead tuples that need vacuuming. Row-oriented storage means reading one column (e.g., temperature) reads all columns from disk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MongoDB</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Storage bloat, poor compression</td>
                        <td>Document-oriented storage repeats field names in every document. A point with 10 tags stores 10 field-name strings per point. WiredTiger compression helps but cannot match columnar encoding. No native time-based partitioning or retention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Better, but not optimized</td>
                        <td>LSM-tree engine handles writes well, but lacks time-series-specific compression (delta-of-delta, XOR encoding). No built-in downsampling or retention policies. Wide rows with high-cardinality tag combinations lead to unbounded partition growth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Cost-prohibitive at scale</td>
                        <td>In-memory storage at $10/GB/month. A monitoring system generating 1TB/day would cost $300K/month in Redis alone. No compression, no retention, no downsampling. Only viable as a write buffer, not primary storage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the Core Design Principles
                </h3>
                <p>
                  From the properties of time-series data and the failures of general-purpose databases,
                  we derive five design principles that will guide every decision:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Write-Optimized Storage Engine',
                      desc: 'Use an LSM-tree (Log-Structured Merge-tree) instead of a B-tree. LSM trees convert random writes into sequential I/O by buffering in memory and flushing sorted runs to disk. This gives us 10-50x better write throughput than B-trees at the cost of slightly higher read latency (mitigated by bloom filters and time-based indexing).',
                    },
                    {
                      title: 'Columnar Data Layout',
                      desc: 'Store each field (temperature, cpu_usage, latency) in a separate column on disk. When a query asks for "average cpu_usage over 24 hours," we read only the cpu_usage column, skipping all other fields. This reduces I/O by 5-20x compared to row-oriented storage.',
                    },
                    {
                      title: 'Time-Series-Specific Compression',
                      desc: 'Timestamps are nearly sequential (e.g., 1000ms apart). Store delta-of-delta: first delta is 1000, second delta is 0, which compresses to 1-2 bits per timestamp. Float values from sensors change slowly — XOR encoding (Gorilla compression) encodes only the changed bits. Together, these achieve 10-20x compression ratios.',
                    },
                    {
                      title: 'Time-Based Partitioning',
                      desc: 'Partition data into fixed time ranges (called "shards" in InfluxDB). Each shard covers, say, 7 days. This makes retention trivial (drop old shards as whole files), queries efficient (only scan shards overlapping the query range), and compaction bounded (compact within a shard, never across).',
                    },
                    {
                      title: 'Built-in Lifecycle Management',
                      desc: 'Downsampling (aggregate 1-second data into 1-minute averages), retention policies (auto-delete data older than 90 days), and continuous queries (pre-compute common aggregations) are first-class features, not afterthoughts. This keeps storage costs bounded as data volume grows.',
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
                    Many candidates describe a "time-series database" as "PostgreSQL with a timestamp column and an index."
                    This misses the entire point. A TSDB differs from a general-purpose database at the storage engine level:
                    different data structures, different compression algorithms, different memory management. The timestamp
                    is not just a column — it is the organizing principle of the entire storage layout.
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
                  Requirements for a time-series database differ fundamentally from a general OLTP or OLAP
                  system. The write path is the hot path, not the read path. Clarifying these requirements
                  early shapes every subsequent design decision.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest millions of data points per second with nanosecond timestamps</li>
                      <li>Support a flexible data model: measurements, tags (indexed metadata), and fields (values)</li>
                      <li>Query data by time range, tag filters, and field aggregations</li>
                      <li>Support aggregation functions: mean, sum, count, percentile, derivative, moving average</li>
                      <li>Automatically downsample high-resolution data into lower-resolution summaries</li>
                      <li>Enforce retention policies to auto-delete data after configurable durations</li>
                      <li>Support continuous queries that pre-compute aggregations in the background</li>
                      <li>Provide a SQL-like or functional query language for interactive analysis</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Write throughput: sustain 2+ million points per second per node</li>
                      <li>Query latency: sub-second for recent data (last 24h), seconds for historical ranges</li>
                      <li>Compression ratio: 10-20x over raw data to minimize storage costs</li>
                      <li>High availability: 99.99% uptime with automatic failover</li>
                      <li>Horizontal scalability: add nodes to increase throughput linearly</li>
                      <li>Durability: zero data loss even during node failures (WAL + replication)</li>
                      <li>Handle high cardinality: support millions of unique time series without degradation</li>
                      <li>Efficient storage tiering: hot data on SSD, warm data on HDD, cold data on object storage</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>"2M+ writes/sec per node"</strong> -- This immediately eliminates B-tree-based storage engines.
                    A B-tree on SSD handles approximately 50-100K random writes/sec. To reach 2M writes/sec, we need
                    sequential I/O patterns, which means an LSM-tree or similar append-only structure.
                    <br /><br />
                    <strong>"10-20x compression"</strong> -- This is only achievable with domain-specific compression.
                    General-purpose compression (gzip, zstd) achieves 3-5x on time-series data. To reach 10-20x, we
                    need delta-of-delta for timestamps and XOR/Gorilla encoding for floating-point values.
                    <br /><br />
                    <strong>"High cardinality"</strong> -- This is the silent killer of many TSDBs. If every unique
                    combination of tags creates a new time series, and you have host x container x endpoint
                    (1000 x 100 x 500 = 50 million series), your inverted index must be carefully designed to
                    avoid memory exhaustion.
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
                  Capacity estimation for a TSDB directly determines the storage engine design,
                  memory requirements, and cluster size. Every number below maps to a specific
                  architectural decision.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2M</div>
                    <div className="estimation-card__label">Writes/sec/node</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Unique Series</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">15x</div>
                    <div className="estimation-card__label">Compression Ratio</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">Query P99 (24h)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data Rate</td>
                        <td>2M points/sec x 50 bytes/point</td>
                        <td><code>~100 MB/sec raw</code></td>
                        <td>Without compression, that is 8.6 TB/day per node. SSDs top out at 500 GB/day sustained writes. Compression is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Data Rate</td>
                        <td>100 MB/sec / 15 (compression)</td>
                        <td><code>~6.7 MB/sec</code></td>
                        <td>~575 GB/day on disk. Well within SSD write endurance and capacity. Compression makes the design viable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL Throughput</td>
                        <td>100 MB/sec sequential writes</td>
                        <td><code>~100 MB/sec</code></td>
                        <td>WAL writes are sequential and uncompressed. A single NVMe SSD handles 3+ GB/sec sequential writes. WAL is not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memtable Size</td>
                        <td>Buffer 10 sec of data in RAM</td>
                        <td><code>~1 GB</code></td>
                        <td>Each memtable flush creates one TSM file. 10-second windows balance memory usage against flush frequency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Series Index Size</td>
                        <td>10M series x 256 bytes/entry</td>
                        <td><code>~2.5 GB in RAM</code></td>
                        <td>The inverted index mapping tags to series IDs must fit in memory for fast lookups. At 100M series, this grows to 25 GB, approaching single-node limits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30-Day Storage</td>
                        <td>575 GB/day x 30 days</td>
                        <td><code>~17 TB per node</code></td>
                        <td>Fits on a single NVMe SSD (available in 15+ TB capacities). Beyond 30 days, data moves to HDD or object storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster Size (10M w/sec)</td>
                        <td>10M writes/sec / 2M per node</td>
                        <td><code>5 data nodes</code></td>
                        <td>Plus 3 meta nodes for consensus. Horizontal scaling is linear -- double the writes, double the nodes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Compression is the Enabler</strong>
                    Without compression, 2M writes/sec generates 8.6 TB/day -- unsustainable even on enterprise SSDs.
                    With 15x compression, it drops to 575 GB/day. The entire viability of a high-throughput TSDB
                    hinges on domain-specific compression. This is why we spend significant design effort on
                    encoding algorithms in the Compression section.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TIME-SERIES DATA MODEL ============ */}
          <section id="data-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Time-Series Data Model
                </h2>
                <p>
                  The data model is the foundation of every TSDB. Getting it right determines query
                  performance, compression ratios, and cardinality limits. We follow the InfluxDB model
                  with measurements, tags, fields, and timestamps.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core Concepts
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📏',
                      title: 'Measurement',
                      desc: 'The logical container for related data points, analogous to a table in SQL. Examples: "cpu", "http_requests", "temperature". A measurement groups all data points that represent the same kind of observation.',
                    },
                    {
                      icon: '🏷️',
                      title: 'Tags (Indexed Metadata)',
                      desc: 'Key-value string pairs that identify the source or context of a data point. Tags are indexed and used for filtering. Examples: host=server01, region=us-east, container=nginx-3a. Tags are stored in the inverted index.',
                    },
                    {
                      icon: '📐',
                      title: 'Fields (Values)',
                      desc: 'Key-value pairs containing the actual measured data. Fields are NOT indexed. Examples: cpu_usage=72.5, free_memory=4096, response_time=23.4. Fields can be integers, floats, strings, or booleans.',
                    },
                    {
                      icon: '⏱️',
                      title: 'Timestamp',
                      desc: 'Nanosecond-precision Unix timestamp. Every data point must have a timestamp. If not provided, the server assigns the current time. Timestamps are the primary ordering key for all storage and queries.',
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
                  Line Protocol: The Wire Format
                </h3>
                <p>
                  Data is ingested using a compact line protocol. Each line represents one data point:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Line Protocol</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Format: measurement,tag_key=tag_val field_key=field_val timestamp

cpu,host=server01,region=us-east usage_idle=72.5,usage_system=12.3 1609459200000000000
cpu,host=server02,region=eu-west usage_idle=85.1,usage_system=8.7 1609459200000000000
http_requests,method=GET,endpoint=/api/users count=1523,latency_ms=23.4 1609459200000000000
temperature,sensor=TH-42,building=HQ value=22.7 1609459200000000000`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Series Cardinality: The Critical Constraint
                </h3>
                <p>
                  A <strong>time series</strong> is the unique combination of measurement + tag set.
                  For example, <code>cpu,host=server01,region=us-east</code> is one time series.
                  The total number of unique time series in the database is the <strong>series cardinality</strong>,
                  and it is the single most important metric for TSDB performance.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cardinality Level</th>
                        <th>Example</th>
                        <th>Series Count</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low</td>
                        <td>50 hosts x 10 metrics</td>
                        <td><code>500</code></td>
                        <td style={{ color: '#10b981' }}>Trivial. Entire index fits in L2 cache. Any TSDB handles this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium</td>
                        <td>5,000 hosts x 100 metrics</td>
                        <td><code>500K</code></td>
                        <td style={{ color: '#10b981' }}>Comfortable. Index fits in RAM (~128 MB). Standard InfluxDB territory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High</td>
                        <td>5,000 hosts x 100 containers x 50 metrics</td>
                        <td><code>25M</code></td>
                        <td style={{ color: '#f59e0b' }}>Index is 6+ GB. Requires careful memory management. Queries on tag combinations may slow down.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unbounded</td>
                        <td>Tags include user_id, request_id, or trace_id</td>
                        <td><code>Infinite</code></td>
                        <td style={{ color: '#ef4444' }}>Index grows without bound. Memory exhaustion, OOM kills, system crashes. This is the number one TSDB anti-pattern.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cardinality Bomb</strong>
                    <br />
                    Never use high-cardinality values as tags. If you tag data with <code>user_id</code> and have
                    10 million users, each with 50 metrics, you create 500 million time series. The inverted
                    index alone would consume 128+ GB of RAM. Instead, high-cardinality identifiers should be
                    stored as fields (not indexed) or in a separate relational database. InfluxDB enforces a
                    configurable series cardinality limit (default: 1 million per database) specifically to prevent this.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Tags vs. Fields: The Design Decision
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Characteristic</th>
                        <th>Tags</th>
                        <th>Fields</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indexed?</td>
                        <td style={{ color: '#10b981' }}>Yes (inverted index in memory)</td>
                        <td style={{ color: '#ef4444' }}>No (stored on disk only)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Used in WHERE clauses?</td>
                        <td>Yes, fast lookups</td>
                        <td>Yes, but requires full scan of matching series</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Used in GROUP BY?</td>
                        <td>Yes (primary grouping mechanism)</td>
                        <td>No</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data type</td>
                        <td>Strings only</td>
                        <td>Float, integer, string, boolean</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality impact</td>
                        <td style={{ color: '#ef4444' }}>Each unique value increases series count</td>
                        <td style={{ color: '#10b981' }}>No impact on series count</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best for</td>
                        <td>Dimensions you filter/group by: host, region, service</td>
                        <td>The actual measured values: cpu_usage, temperature, count</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WRITE PATH & INGESTION ============ */}
          <section id="write-path">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✍️</span>
                  Write Path and Ingestion Engine
                </h2>
                <p>
                  The write path is the most performance-critical component of a TSDB. It must convert
                  millions of incoming data points per second into durable, compressed, queryable storage.
                  We use a modified LSM-tree architecture inspired by InfluxDB's TSM (Time-Structured Merge tree) engine.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Write Path Architecture
                </h3>

                {/* SVG Architecture Diagram */}
                <div style={{ width: '100%', overflowX: 'auto', margin: '24px 0' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    {/* Background */}
                    <rect width="900" height="620" rx="12" fill="#0f172a" />

                    {/* Title */}
                    <text x="450" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Time-Series Database Architecture</text>

                    {/* Data Sources */}
                    <rect x="30" y="55" width="120" height="45" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="90" y="75" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">IoT Devices</text>
                    <text x="90" y="90" textAnchor="middle" fill="#64748b" fontSize="9">Sensors, GPS</text>

                    <rect x="170" y="55" width="120" height="45" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="230" y="75" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">App Metrics</text>
                    <text x="230" y="90" textAnchor="middle" fill="#64748b" fontSize="9">CPU, Memory, Disk</text>

                    <rect x="310" y="55" width="120" height="45" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="370" y="75" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Events</text>
                    <text x="370" y="90" textAnchor="middle" fill="#64748b" fontSize="9">Logs, Traces</text>

                    {/* Arrow from sources to Write API */}
                    <line x1="90" y1="100" x2="450" y2="130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="230" y1="100" x2="450" y2="130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="370" y1="100" x2="450" y2="130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Write API */}
                    <rect x="370" y="125" width="160" height="45" rx="8" fill="#1a2744" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="450" y="145" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">Write API</text>
                    <text x="450" y="160" textAnchor="middle" fill="#64748b" fontSize="9">Line Protocol Parser</text>

                    {/* Arrow to WAL */}
                    <line x1="450" y1="170" x2="300" y2="210" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowhead-yellow)" />
                    {/* Arrow to Memtable */}
                    <line x1="450" y1="170" x2="600" y2="210" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* WAL */}
                    <rect x="200" y="205" width="200" height="55" rx="8" fill="#2d1b0e" stroke="#f59e0b" strokeWidth="2" />
                    <text x="300" y="228" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">WAL (Write-Ahead Log)</text>
                    <text x="300" y="248" textAnchor="middle" fill="#92400e" fontSize="9">Sequential append, fsync per batch</text>

                    {/* Memtable */}
                    <rect x="500" y="205" width="200" height="55" rx="8" fill="#0d2818" stroke="#10b981" strokeWidth="2" />
                    <text x="600" y="228" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Memtable (In-Memory)</text>
                    <text x="600" y="248" textAnchor="middle" fill="#065f46" fontSize="9">Sorted by series + timestamp</text>

                    {/* Arrow from Memtable to flush */}
                    <line x1="600" y1="260" x2="600" y2="300" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />
                    <text x="620" y="285" fill="#6ee7b7" fontSize="9">Flush threshold</text>

                    {/* TSM File write */}
                    <rect x="450" y="300" width="300" height="60" rx="8" fill="#1a1a2e" stroke="#6366f1" strokeWidth="2" />
                    <text x="600" y="323" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">TSM File Writer</text>
                    <text x="600" y="340" textAnchor="middle" fill="#4338ca" fontSize="9">Compress + columnar encode + write to disk</text>

                    {/* Arrow to TSM files on disk */}
                    <line x1="600" y1="360" x2="600" y2="400" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrowhead-indigo)" />

                    {/* TSM Files on Disk */}
                    <rect x="400" y="395" width="400" height="60" rx="8" fill="#0f172a" stroke="#6366f1" strokeWidth="2" strokeDasharray="6,3" />
                    <text x="600" y="418" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">TSM Files (On-Disk Storage)</text>
                    <text x="600" y="438" textAnchor="middle" fill="#64748b" fontSize="9">Columnar blocks: timestamps | floats | integers | strings</text>

                    {/* Compaction */}
                    <rect x="100" y="395" width="180" height="55" rx="8" fill="#2e1065" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="190" y="418" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Compaction Engine</text>
                    <text x="190" y="436" textAnchor="middle" fill="#7c3aed" fontSize="9">Merge + re-compress TSM files</text>
                    <line x1="280" y1="425" x2="400" y2="425" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead-purple)" />

                    {/* Query Engine */}
                    <rect x="450" y="480" width="300" height="55" rx="8" fill="#1a2744" stroke="#3b82f6" strokeWidth="2" />
                    <text x="600" y="503" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">Query Engine</text>
                    <text x="600" y="520" textAnchor="middle" fill="#1e40af" fontSize="9">Flux / InfluxQL parser + executor</text>
                    <line x1="600" y1="455" x2="600" y2="480" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Dashboard */}
                    <rect x="500" y="560" width="200" height="45" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="600" y="580" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Dashboard / Grafana</text>
                    <text x="600" y="595" textAnchor="middle" fill="#64748b" fontSize="9">Visualization + Alerting</text>
                    <line x1="600" y1="535" x2="600" y2="560" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Retention Manager */}
                    <rect x="100" y="480" width="180" height="55" rx="8" fill="#2d0a0a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="190" y="503" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Retention Manager</text>
                    <text x="190" y="520" textAnchor="middle" fill="#991b1b" fontSize="9">Drop expired shards, enforce policies</text>
                    <line x1="280" y1="507" x2="400" y2="440" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead-red)" />

                    {/* Replication */}
                    <rect x="100" y="305" width="180" height="50" rx="8" fill="#1a2744" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="190" y="325" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Replication (Raft)</text>
                    <text x="190" y="342" textAnchor="middle" fill="#0e7490" fontSize="9">Replicate WAL to followers</text>
                    <line x1="280" y1="240" x2="280" y2="305" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="arrowhead-yellow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-indigo" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
                      </marker>
                      <marker id="arrowhead-purple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a855f7" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Step-by-Step Write Path
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: '1. Parse and Validate',
                      desc: 'The Write API receives a batch of data points in line protocol format. Each line is parsed into measurement, tag set, field set, and timestamp. Invalid lines are rejected with specific error codes. Tags are sorted alphabetically to ensure consistent series key generation (host=a,region=b always produces the same series key regardless of input order).',
                    },
                    {
                      title: '2. Series Key Lookup',
                      desc: 'For each data point, compute the series key: measurement + sorted tag set. Look up the series key in the in-memory inverted index. If the series is new, assign a numeric series ID and update the index. This step is where high cardinality causes problems -- every new series requires an index entry that persists in RAM.',
                    },
                    {
                      title: '3. WAL Append (Durability)',
                      desc: 'The entire batch is appended to the Write-Ahead Log as a single sequential write. The WAL is fsync\'d per batch (not per point) to balance durability with throughput. If the process crashes after WAL write but before memtable update, recovery replays the WAL on restart. WAL segments are rotated at 10 MB or 10 seconds, whichever comes first.',
                    },
                    {
                      title: '4. Memtable Insert (Speed)',
                      desc: 'Simultaneously, data points are inserted into the in-memory sorted structure (memtable). The memtable is organized by series key, then by timestamp within each series. This means all data for a given time series is contiguous in memory, enabling efficient compression when flushed. The memtable uses a skip list or red-black tree for O(log n) inserts.',
                    },
                    {
                      title: '5. Flush to TSM File',
                      desc: 'When the memtable reaches a size threshold (e.g., 25 MB) or a time limit (e.g., 10 seconds), it is flushed to disk as a TSM (Time-Structured Merge) file. During flush, data is columnar-encoded: all timestamps for a series go into one block, all float values into another. Each block is compressed using type-specific algorithms. The flush creates an immutable file.',
                    },
                    {
                      title: '6. WAL Truncation',
                      desc: 'After a successful flush, the corresponding WAL segments are truncated (deleted). The WAL only needs to retain data that has not yet been flushed to TSM files. This keeps WAL size bounded to approximately the memtable size.',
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
                  LSM Tree vs. B-Tree: Why LSM Wins for Time-Series
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>B-Tree (PostgreSQL)</th>
                        <th>LSM Tree (TSDB)</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Pattern</td>
                        <td>Random I/O (update pages in-place)</td>
                        <td style={{ color: '#10b981' }}>Sequential I/O (append to WAL + memtable flush)</td>
                        <td>SSDs handle 500K random IOPS but 3 GB/sec sequential. At 2M writes/sec, sequential I/O is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Amplification</td>
                        <td>10-30x (page splits, WAL, index updates)</td>
                        <td style={{ color: '#10b981' }}>2-10x (WAL + compaction)</td>
                        <td>Lower write amplification means less SSD wear and higher sustained throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read Pattern</td>
                        <td style={{ color: '#10b981' }}>O(log n) point lookups</td>
                        <td>May read multiple levels</td>
                        <td>Time-series queries are range scans (good for both), not point lookups. LSM's weakness is irrelevant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compression</td>
                        <td>Per-page compression only</td>
                        <td style={{ color: '#10b981' }}>Columnar blocks with type-specific encoding</td>
                        <td>LSM files are immutable, allowing optimal compression. B-tree pages must allow in-place updates, limiting compression.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deletion</td>
                        <td>Row-level delete + vacuum</td>
                        <td style={{ color: '#10b981' }}>Drop entire shard files (instant)</td>
                        <td>Retention policy deletes are O(1) file removes, not row-by-row deletions that require vacuuming.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Batching: The Throughput Multiplier</strong>
                    <br />
                    Individual point writes would require one syscall per point. At 2M points/sec,
                    that is 2M syscalls/sec -- impossible. Instead, the client batches 5,000-10,000
                    points into a single HTTP POST. The server further batches WAL writes with a 1ms
                    coalescing window. This reduces syscalls from 2M/sec to 200-400/sec while adding
                    only 1ms of latency. Batching is not optional -- it is the foundation of high-throughput ingestion.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMPRESSION & ENCODING ============ */}
          <section id="compression">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗜️</span>
                  Compression and Encoding
                </h2>
                <p>
                  Compression is not an optimization in a TSDB -- it is a <strong>fundamental design requirement</strong>.
                  Without it, storage costs are 10-20x higher and I/O bandwidth becomes the bottleneck.
                  We use domain-specific encoding that exploits the statistical properties of time-series data.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Timestamp Compression: Delta-of-Delta Encoding
                </h3>
                <p>
                  Timestamps in time-series data are nearly periodic. If a sensor reports every 10 seconds,
                  consecutive timestamps differ by approximately 10,000 milliseconds. The delta between
                  consecutive deltas (the "delta-of-delta") is often zero or very small.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Encoding Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Raw timestamps (8 bytes each = 32 bytes for 4 values)
t0 = 1609459200000   (Jan 1, 2021 00:00:00.000)
t1 = 1609459210000   (Jan 1, 2021 00:00:10.000)
t2 = 1609459220000   (Jan 1, 2021 00:00:20.000)
t3 = 1609459230000   (Jan 1, 2021 00:00:30.000)

# Step 1: Compute deltas
d0 = t1 - t0 = 10000
d1 = t2 - t1 = 10000
d2 = t3 - t2 = 10000

# Step 2: Compute delta-of-deltas
dd0 = d1 - d0 = 0
dd1 = d2 - d1 = 0

# Storage: header (t0 + d0) = 12 bytes, then 0-bit per delta-of-delta = ~0 bytes
# Compression: 32 bytes -> ~12 bytes = 2.7x just for timestamps
# With 1000 points: 8000 bytes -> ~14 bytes = 571x compression!`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  The encoding uses variable-length bit packing. If the delta-of-delta is zero, store a single
                  0 bit. If it fits in 7 bits, store "10" prefix + 7 bits. If it fits in 9 bits, store "110" + 9 bits.
                  And so on up to 32 bits for rare large jumps. For perfectly periodic data, the entire timestamp
                  column compresses to approximately <strong>1 bit per data point</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Float Compression: Gorilla / XOR Encoding
                </h3>
                <p>
                  The Gorilla compression algorithm, published by Facebook in 2015, exploits the fact that
                  consecutive floating-point values from the same sensor change slowly. The XOR of consecutive
                  IEEE 754 float representations shares many leading and trailing zeros.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Gorilla XOR Encoding</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# CPU usage readings (64-bit IEEE 754 floats)
v0 = 72.50  -> binary: 0100000001010010001000000000000000000000000000000000000000000000
v1 = 72.48  -> binary: 0100000001010010001111010111000010100011110101110000101000111101

# XOR of v1 with v0:
xor = 0000000000000000000111010111000010100011110101110000101000111101

# Leading zeros: 18,  Trailing zeros: 0,  Meaningful bits: 46
# Store: [18 leading zeros] [46 meaningful bits]
# Size: 5 + 6 + 46 = 57 bits vs 64 bits raw

# But often the XOR has MANY more zeros:
v2 = 72.48 (same value)
xor = 0000...0000  (all zeros)
# Store: single 0 bit! (value unchanged)

# Typical compression: 64 bits/value -> 1.37 bits/value average
# = 46x compression for slowly-changing float values`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Encoding Strategy by Data Type
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Type</th>
                        <th>Encoding Algorithm</th>
                        <th>Compression Ratio</th>
                        <th>How It Works</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timestamps</td>
                        <td>Delta-of-delta + variable-length bit packing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>100-500x</td>
                        <td>Exploits periodicity. For 10-second intervals, stores ~1 bit per timestamp instead of 64 bits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Floats</td>
                        <td>Gorilla XOR encoding</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>10-50x</td>
                        <td>XOR consecutive values, store only the changed bits. Slowly-changing values compress extremely well.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Integers</td>
                        <td>Delta encoding + ZigZag + Simple8b</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>5-20x</td>
                        <td>Delta encoding converts values to small differences. ZigZag maps signed to unsigned. Simple8b packs multiple small integers into a single 64-bit word.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Strings</td>
                        <td>Dictionary encoding + Snappy</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>5-10x</td>
                        <td>Assign integer IDs to unique strings. Store IDs instead of repeated string bytes. Apply general-purpose compression on top.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Booleans</td>
                        <td>Bit packing (run-length encoded)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>8-64x</td>
                        <td>Pack 8 booleans per byte. For constant values (e.g., is_healthy=true for 1000 points), RLE stores in 2 bytes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  TSM File Format
                </h3>
                <p>
                  The on-disk file format stores data in immutable, compressed, columnar blocks:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">TSM File Layout</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`+--------------------------------------------------+
| TSM File                                         |
+--------------------------------------------------+
| Header (magic bytes + version)          4 bytes  |
+--------------------------------------------------+
| Block 1: series_key_A, timestamps      (compressed) |
| Block 2: series_key_A, field "cpu"     (compressed) |
| Block 3: series_key_A, field "mem"     (compressed) |
| Block 4: series_key_B, timestamps      (compressed) |
| Block 5: series_key_B, field "cpu"     (compressed) |
| ...                                               |
+--------------------------------------------------+
| Index Section                                    |
|   series_key -> [(min_time, max_time, offset,    |
|                   size, compression_type)]        |
+--------------------------------------------------+
| Footer (index offset + checksum)        8 bytes  |
+--------------------------------------------------+

Block internal structure:
+-------+-------+--------+---------+
| CRC32 | Length | Encode | Payload |
| 4B    | 4B    | 1B     | var     |
+-------+-------+--------+---------+`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Columnar Storage Matters</strong>
                    <br />
                    In a row-oriented layout, reading the "cpu_usage" field for 1 million points
                    would read ALL fields (cpu, memory, disk, network) for every point -- 4x the I/O.
                    In columnar layout, each field is stored in a separate block. The query engine
                    reads only the "cpu_usage" blocks, skipping all other fields entirely. For a
                    measurement with 20 fields, this is a 20x I/O reduction. Combined with
                    type-specific compression (which works better on homogeneous data), columnar
                    storage is the key to sub-second query performance on petabytes of data.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY ENGINE ============ */}
          <section id="query-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Engine
                </h2>
                <p>
                  The query engine translates human-readable queries into efficient execution plans that
                  minimize disk I/O. It must handle both real-time queries on recent data (served from
                  memtable and cache) and historical queries spanning months of compressed TSM files.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Languages: InfluxQL and Flux
                </h3>
                <p>
                  We support two query interfaces: a SQL-like language (InfluxQL) for familiarity, and a
                  functional pipeline language (Flux) for complex transformations.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">InfluxQL (SQL-like)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Average CPU usage per host over the last 6 hours, in 5-minute windows
SELECT MEAN("usage_idle")
FROM "cpu"
WHERE "region" = 'us-east' AND time > now() - 6h
GROUP BY time(5m), "host"
FILL(none)

-- 99th percentile response time for the API service
SELECT PERCENTILE("latency_ms", 99)
FROM "http_requests"
WHERE "service" = 'api-gateway' AND time > now() - 1h
GROUP BY time(1m)

-- Rate of change (derivative) for network bytes
SELECT DERIVATIVE("bytes_sent", 1s) AS "bytes_per_sec"
FROM "network"
WHERE "host" = 'web-server-01' AND time > now() - 24h
GROUP BY time(10s)`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Flux (Functional Pipeline)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Same query in Flux: pipeline-based, composable transformations
from(bucket: "metrics")
  |> range(start: -6h)
  |> filter(fn: (r) => r._measurement == "cpu" and r.region == "us-east")
  |> filter(fn: (r) => r._field == "usage_idle")
  |> aggregateWindow(every: 5m, fn: mean)
  |> group(columns: ["host"])
  |> yield(name: "cpu_by_host")

// Advanced: detect anomalies using moving standard deviation
from(bucket: "metrics")
  |> range(start: -24h)
  |> filter(fn: (r) => r._measurement == "http_requests")
  |> filter(fn: (r) => r._field == "latency_ms")
  |> aggregateWindow(every: 1m, fn: mean)
  |> movingAverage(n: 60)
  |> map(fn: (r) => ({r with _value: r._value * 1.5}))  // threshold
  |> yield(name: "anomaly_threshold")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Query Execution Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Parse and Plan',
                      desc: 'The query is parsed into an AST (Abstract Syntax Tree). The planner identifies which shards overlap the time range, which series match the tag filters, and which fields are needed. For "WHERE time > now() - 6h", only the 1-2 most recent shards need to be read.',
                    },
                    {
                      title: 'Shard Pruning',
                      desc: 'Each shard has a known min/max time range. Shards outside the query range are immediately skipped. For a 6-hour query against 90 days of data, this eliminates 99.7% of shards. This is why time-based partitioning exists -- it makes every time-range query a shard pruning opportunity.',
                    },
                    {
                      title: 'Series Filtering (Inverted Index)',
                      desc: 'Within matching shards, the inverted index maps tag filter conditions to series IDs. For WHERE region=us-east AND host=server01, the index intersects the postings lists for both tags. Result: a set of series IDs to scan. This avoids scanning series that do not match.',
                    },
                    {
                      title: 'Block-Level Reads',
                      desc: 'For each matching series, the TSM file index provides the byte offset and size of the relevant blocks. The query engine reads only the needed blocks (timestamps + requested fields). Blocks for non-requested fields are never touched. Block reads are sequential within a file for cache-friendly I/O.',
                    },
                    {
                      title: 'Decompress and Aggregate',
                      desc: 'Compressed blocks are decompressed into in-memory column vectors. Aggregation functions (MEAN, SUM, PERCENTILE) are applied using SIMD-optimized routines. For GROUP BY time(5m), the engine uses a window-based aggregation that processes points in sorted timestamp order.',
                    },
                    {
                      title: 'Merge and Return',
                      desc: 'Results from memtable (recent data) and TSM files (historical data) are merged. The merger handles overlapping time ranges from multiple compaction levels. Final results are streamed to the client in a chunked format for large result sets.',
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
                  Query Performance Characteristics
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Time Range</th>
                        <th>Expected Latency</th>
                        <th>Why This Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Last value</td>
                        <td>Single point</td>
                        <td style={{ color: '#10b981' }}>&lt;5ms</td>
                        <td>Served directly from memtable (in-memory). No disk I/O required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recent dashboard</td>
                        <td>Last 1-6 hours</td>
                        <td style={{ color: '#10b981' }}>&lt;50ms</td>
                        <td>1-2 shards, data mostly in OS page cache. Decompression is CPU-bound but fast.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Historical analysis</td>
                        <td>Last 7-30 days</td>
                        <td style={{ color: '#f59e0b' }}>100ms - 2s</td>
                        <td>Multiple shards, some data on disk. Shard pruning limits reads. Downsampled data is faster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full range scan</td>
                        <td>Last 1 year</td>
                        <td style={{ color: '#ef4444' }}>5-30s</td>
                        <td>Many shards, significant disk I/O. Use pre-computed downsampled data for dashboards. Raw data scans reserved for ad-hoc investigation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Query Optimization: Read Path Shortcuts</strong>
                    <br />
                    The query engine maintains several caches and shortcuts to avoid unnecessary work.
                    A <strong>bloom filter</strong> per TSM file quickly rejects files that do not contain
                    a queried series (false positive rate ~1%). A <strong>time range index</strong> per block
                    eliminates blocks whose time range does not overlap the query. A <strong>field existence
                    bitmap</strong> skips series that do not have the requested field. Together, these
                    shortcuts reduce actual disk reads to 1-5% of the total data in the queried time range.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DOWNSAMPLING & RETENTION ============ */}
          <section id="downsampling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📉</span>
                  Downsampling and Retention Policies
                </h2>
                <p>
                  Without lifecycle management, time-series data grows unbounded. A system ingesting
                  2M points/sec generates 575 GB/day compressed. In one year, that is 210 TB per node.
                  Downsampling and retention policies keep storage costs bounded while preserving the
                  analytical value of historical data.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Retention Policies
                </h3>
                <p>
                  A retention policy defines how long data is kept before automatic deletion. Each database
                  (or bucket in InfluxDB 2.x) has one or more retention policies. Data older than the
                  retention duration is deleted by dropping entire shard files -- an O(1) filesystem operation.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Create retention policies for tiered storage
CREATE RETENTION POLICY "realtime" ON "metrics" DURATION 7d REPLICATION 3 DEFAULT
CREATE RETENTION POLICY "short_term" ON "metrics" DURATION 30d REPLICATION 2
CREATE RETENTION POLICY "long_term" ON "metrics" DURATION 365d REPLICATION 1

-- The "realtime" policy is default: all incoming data goes here
-- Data is downsampled into "short_term" and "long_term" via continuous queries`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Continuous Queries (Pre-computed Downsampling)
                </h3>
                <p>
                  Continuous queries run periodically in the background, reading high-resolution data and
                  writing pre-aggregated summaries into a lower-resolution retention policy. This is the
                  mechanism that enables fast queries over long time ranges.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Downsample 10-second raw data into 5-minute averages
CREATE CONTINUOUS QUERY "cq_5m" ON "metrics"
BEGIN
  SELECT MEAN("usage_idle") AS "mean_usage_idle",
         MAX("usage_idle") AS "max_usage_idle",
         MIN("usage_idle") AS "min_usage_idle",
         COUNT("usage_idle") AS "count"
  INTO "short_term"."cpu_5m"
  FROM "realtime"."cpu"
  GROUP BY time(5m), *
END

-- Downsample 5-minute data into 1-hour averages
CREATE CONTINUOUS QUERY "cq_1h" ON "metrics"
BEGIN
  SELECT MEAN("mean_usage_idle") AS "mean_usage_idle",
         MAX("max_usage_idle") AS "max_usage_idle",
         MIN("min_usage_idle") AS "min_usage_idle",
         SUM("count") AS "count"
  INTO "long_term"."cpu_1h"
  FROM "short_term"."cpu_5m"
  GROUP BY time(1h), *
END`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Storage Impact of Downsampling
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Resolution</th>
                        <th>Retention</th>
                        <th>Points/Series/Day</th>
                        <th>Storage/Series/Day</th>
                        <th>Total (10M series)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw</td>
                        <td>10 seconds</td>
                        <td>7 days</td>
                        <td>8,640</td>
                        <td>~1.2 KB</td>
                        <td>12 GB/day x 7 = 84 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5-minute</td>
                        <td>5 minutes</td>
                        <td>30 days</td>
                        <td>288</td>
                        <td>~80 bytes</td>
                        <td>800 MB/day x 30 = 24 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hourly</td>
                        <td>1 hour</td>
                        <td>365 days</td>
                        <td>24</td>
                        <td>~8 bytes</td>
                        <td>80 MB/day x 365 = 29 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Without downsampling:</strong> 12 GB/day x 365 days = 4.38 TB per 10M series.
                  <br />
                  <strong>With downsampling:</strong> 84 GB + 24 GB + 29 GB = 137 GB total.
                  <br />
                  <strong>Savings: 32x reduction in total storage for 1 year of data.</strong>
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Compaction: Background Optimization
                </h3>
                <p>
                  As memtable flushes create many small TSM files, the compaction engine merges them
                  into larger, more efficiently compressed files in the background. Compaction has
                  multiple levels:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '1️⃣',
                      title: 'Level 1 (Snapshot)',
                      desc: 'Flushes memtable to disk as a small TSM file (25-50 MB). Occurs every 10 seconds. These files have suboptimal compression because blocks are small.',
                    },
                    {
                      icon: '2️⃣',
                      title: 'Level 2 (Minor)',
                      desc: 'Merges 4-8 Level 1 files into a single Level 2 file. Larger blocks enable better compression. Runs when Level 1 file count exceeds a threshold.',
                    },
                    {
                      icon: '3️⃣',
                      title: 'Level 3 (Major)',
                      desc: 'Merges multiple Level 2 files into optimally-sized Level 3 files (250 MB - 1 GB). Achieves maximum compression. Deduplicates overlapping time ranges.',
                    },
                    {
                      icon: '4️⃣',
                      title: 'Level 4 (Full)',
                      desc: 'Rewrites an entire shard into a single optimized file. Run on cold (rarely written) shards. Reclaims space from deleted series and applies optimal encoding.',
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
                    <strong>Compaction Rate Limiting</strong>
                    <br />
                    Compaction consumes CPU and disk I/O. Without throttling, a compaction storm
                    can starve write and query paths. The compaction scheduler limits itself to
                    50% of available disk bandwidth and 2 CPU cores. It prioritizes compacting
                    recent shards (hot data) over old shards (cold data) because query performance
                    matters most for dashboards showing real-time metrics.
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
                  Now that we have justified the storage engine, compression layer, query engine, and
                  lifecycle management independently, let us see how they fit together into a complete
                  system. The architecture follows a layered approach where each layer has a clear responsibility.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🌐',
                      title: 'Ingestion Layer',
                      desc: 'HTTP and gRPC write endpoints that accept line protocol, OpenTelemetry, and Prometheus remote-write formats. Includes authentication, rate limiting, and schema validation. Load balanced across all data nodes using consistent hashing on the measurement+tag combination.',
                    },
                    {
                      icon: '📝',
                      title: 'WAL Layer',
                      desc: 'Provides write durability before data reaches the memtable. Each data node maintains its own WAL on local NVMe SSD. WAL entries are also replicated to follower nodes via Raft consensus for fault tolerance. WAL is the single source of truth during crash recovery.',
                    },
                    {
                      icon: '🧠',
                      title: 'Memory Layer (Memtable)',
                      desc: 'In-memory sorted buffer holding the most recent data. Serves "last value" and "last N minutes" queries directly without disk I/O. Organized by series key with sorted timestamps. Flushed to TSM files when size or time threshold is reached.',
                    },
                    {
                      icon: '💾',
                      title: 'Storage Layer (TSM Engine)',
                      desc: 'Manages TSM files on disk. Handles reads (block lookups, decompression), writes (memtable flush), and compaction (merge + re-compress). Maintains per-file bloom filters and time range indexes for efficient query routing.',
                    },
                    {
                      icon: '🔍',
                      title: 'Query Layer',
                      desc: 'Parses InfluxQL/Flux queries, generates execution plans, coordinates reads across shards and nodes. Supports push-down predicates (filter at storage level), parallel execution across shards, and streaming results for large queries.',
                    },
                    {
                      icon: '🔄',
                      title: 'Lifecycle Layer',
                      desc: 'Manages retention policy enforcement, continuous query execution, and compaction scheduling. Runs as background tasks with rate limiting to avoid interfering with write and query performance. Handles shard creation and deletion.',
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
                  Component Interaction Map
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Receives From</th>
                        <th>Sends To</th>
                        <th>Failure Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write API</td>
                        <td>External clients (HTTP/gRPC)</td>
                        <td>WAL + Memtable</td>
                        <td>Writes rejected. Clients retry with backoff. No data loss (client-side buffering).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL</td>
                        <td>Write API</td>
                        <td>Crash recovery, Raft replication</td>
                        <td>If WAL disk fails, node is demoted. Raft elects a new leader from replicas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memtable</td>
                        <td>Write API</td>
                        <td>Query Engine, TSM Writer</td>
                        <td>If node crashes, memtable is lost but recovered from WAL on restart.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TSM Engine</td>
                        <td>Memtable flush, Compaction</td>
                        <td>Query Engine</td>
                        <td>If TSM file is corrupted, CRC32 checksum detects it. File is rebuilt from replicas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Engine</td>
                        <td>External clients</td>
                        <td>Memtable + TSM Engine</td>
                        <td>Query fails and returns error. Clients retry on a different node. No data impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retention Manager</td>
                        <td>Scheduler (cron)</td>
                        <td>TSM Engine (shard deletion)</td>
                        <td>Delayed cleanup. Storage grows temporarily. No data loss or query impact.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Single-Node vs. Clustered Architecture</strong>
                    <br />
                    The architecture described above works for a single node. In a clustered deployment,
                    there are two additional node types. <strong>Meta nodes</strong> (3, running Raft consensus)
                    store cluster metadata: which data nodes exist, shard-to-node mappings, retention policies,
                    and continuous query definitions. <strong>Data nodes</strong> (N, for horizontal scaling) store
                    the actual time-series data, each owning a subset of shards. The meta nodes coordinate
                    shard placement and rebalancing, while data nodes handle reads and writes independently.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CLUSTERING & REPLICATION ============ */}
          <section id="clustering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌍</span>
                  Clustering and Replication
                </h2>
                <p>
                  A single-node TSDB handles millions of writes per second, but production systems
                  require fault tolerance and horizontal scaling. The clustering layer distributes
                  data across nodes, replicates for durability, and coordinates queries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Cluster Topology
                </h3>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🧭',
                      title: 'Meta Nodes (3 nodes, Raft)',
                      desc: 'Store cluster metadata: node membership, shard groups, retention policies, continuous queries, and user permissions. Use Raft consensus for strong consistency. Odd number (3 or 5) to maintain quorum during node failures. Low resource requirements (2 CPU, 8 GB RAM).',
                    },
                    {
                      icon: '💾',
                      title: 'Data Nodes (N nodes)',
                      desc: 'Store and query the actual time-series data. Each node owns a subset of shard groups. Scaling is linear: double the data nodes to double write throughput and storage capacity. High resource requirements (16+ CPU, 64+ GB RAM, NVMe SSD).',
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
                  Shard Placement and Distribution
                </h3>
                <p>
                  Data distribution uses a two-level hashing strategy:
                </p>
                <ul className="inline-list">
                  <li><strong>Level 1 -- Time-based sharding:</strong> Data is partitioned into shard groups by time interval (e.g., 7-day windows). All data with timestamps in the same 7-day window belongs to the same shard group. This enables retention (drop entire shard group) and query pruning (skip shard groups outside query range).</li>
                  <li><strong>Level 2 -- Hash-based distribution:</strong> Within a shard group, data is distributed across data nodes using consistent hashing on the series key (measurement + tags). This ensures all points for a given series land on the same node, enabling efficient per-series queries without cross-node coordination.</li>
                </ul>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Shard Placement Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Cluster: 3 data nodes (D1, D2, D3), replication factor = 2

Shard Group: Jan 1-7, 2026
  Shard 1: series hash 0-511    -> Primary: D1, Replica: D2
  Shard 2: series hash 512-1023 -> Primary: D2, Replica: D3

Shard Group: Jan 8-14, 2026
  Shard 3: series hash 0-511    -> Primary: D3, Replica: D1
  Shard 4: series hash 512-1023 -> Primary: D1, Replica: D2

Write path for "cpu,host=server01 usage=72.5 1704412800":
  1. Timestamp -> Shard Group "Jan 1-7"
  2. hash("cpu,host=server01") = 342 -> Shard 1
  3. Write to D1 (primary) + D2 (replica)
  4. Return success after both acknowledge (quorum write)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Replication Strategies
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Consistency</th>
                        <th>Availability</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous (Raft WAL)</td>
                        <td style={{ color: '#10b981' }}>Strong</td>
                        <td>Requires quorum (N/2+1 nodes)</td>
                        <td>Critical metrics where data loss is unacceptable. Higher write latency (+5-10ms for consensus round trip).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous (WAL shipping)</td>
                        <td style={{ color: '#f59e0b' }}>Eventual</td>
                        <td style={{ color: '#10b981' }}>High (single-node writes)</td>
                        <td>High-throughput monitoring data where losing a few seconds of data on node failure is acceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anti-entropy repair</td>
                        <td>Periodic reconciliation</td>
                        <td>N/A (background process)</td>
                        <td>Catches and repairs divergence from async replication. Uses Merkle trees to efficiently compare shards between replicas.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Distributed Query Execution
                </h3>
                <p>
                  When a query spans multiple shards on different nodes, the query coordinator
                  (any data node can be the coordinator) executes a scatter-gather pattern:
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'Query Planning',
                      desc: 'The coordinator consults the meta nodes to determine which shard groups overlap the time range and which data nodes own the matching shards. It builds a distributed execution plan.',
                    },
                    {
                      title: 'Scatter (Fan-out)',
                      desc: 'The coordinator sends sub-queries to each relevant data node in parallel. Each sub-query includes the time range, tag filters, and aggregation function. Data nodes execute locally against their shards.',
                    },
                    {
                      title: 'Local Execution',
                      desc: 'Each data node executes the sub-query against its local shards. Shard pruning, series filtering, block reads, decompression, and aggregation all happen locally. The node returns partial results (e.g., partial sums and counts for a MEAN calculation).',
                    },
                    {
                      title: 'Gather (Merge)',
                      desc: 'The coordinator collects partial results from all data nodes and performs a final merge. For MEAN, it sums the partial sums and divides by the total count. For PERCENTILE, it uses a merge-friendly algorithm (t-digest). The final result is returned to the client.',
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
                    <strong>The Rebalancing Challenge</strong>
                    <br />
                    When adding a new data node, existing shards must be redistributed. Unlike{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> which rebalances automatically,
                    TSDB rebalancing is complex because shards are large (hundreds of GB) and immutable.
                    The strategy is: new shard groups are created on the new node (forward-looking distribution),
                    while old shard groups remain on their original nodes until they expire via retention policy.
                    This avoids costly data migration at the expense of temporarily uneven distribution.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Failure Handling
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Failure Scenario</th>
                        <th>Detection</th>
                        <th>Recovery</th>
                        <th>Data Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data node crash</td>
                        <td>Heartbeat timeout (10s)</td>
                        <td>Raft elects new leader for affected shards. Writes redirect to remaining replicas. Failed node rejoins and catches up from WAL.</td>
                        <td style={{ color: '#10b981' }}>Zero loss (Raft quorum write)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Meta node crash</td>
                        <td>Raft heartbeat (1s)</td>
                        <td>Remaining meta nodes continue with quorum. Failed node recovers from Raft log on restart.</td>
                        <td style={{ color: '#10b981' }}>Zero impact (Raft consensus)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Disk failure</td>
                        <td>I/O error detection</td>
                        <td>Node marked as unhealthy. Shards rebuilt from replica nodes. New disk provisioned automatically.</td>
                        <td style={{ color: '#10b981' }}>Zero loss (replicated shards)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network partition</td>
                        <td>Raft vote timeout</td>
                        <td>Partitioned nodes become read-only (cannot achieve write quorum). Clients failover to reachable nodes.</td>
                        <td style={{ color: '#f59e0b' }}>Writes rejected on minority side</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A TSDB operates under constant high-throughput pressure. Understanding where it will
                  break allows us to build mitigations proactively. These are the most common failure
                  modes observed in production deployments.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Series Cardinality Explosion</td>
                        <td>Developers tag data with high-cardinality values (user_id, trace_id, IP address)</td>
                        <td>Enforce per-database cardinality limits (default 1M). Warn when cardinality exceeds 80% of limit. Provide documentation on tag vs. field best practices.</td>
                        <td>Inverted index grows to tens of GB, OOM kills, all writes fail.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compaction Starvation</td>
                        <td>Write rate is so high that compaction cannot keep up, leading to thousands of small TSM files</td>
                        <td>Dedicate compaction threads with guaranteed I/O bandwidth. Implement write-back-pressure when L0 file count exceeds threshold (slow down writes rather than crash).</td>
                        <td>Query performance degrades (must merge reads from 1000+ files). Eventually: "too many open files" errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Pressure (Memtable)</td>
                        <td>Burst writes exceed flush rate, memtable grows beyond allocated RAM</td>
                        <td>Configurable memtable size limit. When exceeded, writes block until flush completes (back-pressure). Multiple memtable instances allow flushes to overlap with writes.</td>
                        <td>OOM kill, process crash, unclean shutdown requiring full WAL replay.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Shard Problem</td>
                        <td>Uneven series distribution causes one shard to receive disproportionate writes</td>
                        <td>Monitor per-shard write rates. Implement shard splitting: divide a hot shard's hash range into two smaller ranges, each on a different node.</td>
                        <td>One node at 100% CPU/disk while others idle. Write latency spikes for hot series.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query of Death</td>
                        <td>A query with no time filter or extremely wide time range scans all shards, consuming all memory</td>
                        <td>Mandatory time range in all queries (reject queries without it). Query timeout (30s default). Memory limit per query (256 MB). Kill queries exceeding limits.</td>
                        <td>Single query consumes all available RAM, OOM kills the process, all other queries fail.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clock Skew Between Nodes</td>
                        <td>Data nodes have slightly different system clocks, causing out-of-order writes within shards</td>
                        <td>Use NTP with tight synchronization (chrony, sub-millisecond accuracy). Accept out-of-order writes within a configurable window (e.g., 1 minute). Reject writes with timestamps too far in the future.</td>
                        <td>Data appears in wrong shards. Queries miss data or return duplicates at shard boundaries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Cardinality Problem</strong>
                    <br />
                    If you can explain why high cardinality is the biggest operational challenge for TSDBs,
                    you immediately signal real-world experience. Say: "The single most common production
                    incident with time-series databases is a cardinality explosion caused by a developer
                    adding a high-cardinality tag. I would mitigate this with hard cardinality limits,
                    per-write cardinality checks, and monitoring dashboards that alert at 80% of limit."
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
                  Every design decision in a TSDB involves an explicit trade-off. The mark of a senior
                  engineer is articulating what is gained and what is sacrificed for each choice, given
                  the specific requirements of time-series workloads.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LSM tree over B-tree</td>
                        <td>10-50x better write throughput (sequential I/O)</td>
                        <td>Higher read amplification (may read multiple levels), compaction overhead</td>
                        <td>Time-series is write-heavy (10,000:1 write-to-read ratio). Optimizing writes is the correct priority. Read amplification is mitigated by bloom filters and shard pruning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Columnar over row-oriented</td>
                        <td>5-20x better compression, 5-20x less I/O for single-field queries</td>
                        <td>Writes must decompose each point into separate column buffers. Point lookups (single timestamp) read multiple column files.</td>
                        <td>Time-series queries are aggregations over single fields across time ranges, not point lookups. Columnar layout matches the dominant access pattern perfectly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom compression over gzip/zstd</td>
                        <td>10-20x compression vs. 3-5x for general-purpose</td>
                        <td>Implementation complexity. Must maintain type-specific encoders for timestamps, floats, integers, strings.</td>
                        <td>At 575 GB/day compressed, general-purpose compression would yield 2-3 TB/day. Custom compression saves 1.5-2.5 TB/day of storage per node -- significant cost savings at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-based sharding over hash-based</td>
                        <td>O(1) retention (drop shard files), efficient time-range queries (shard pruning)</td>
                        <td>Hot shard problem: all writes go to the current shard group. Historical shards are cold but still consume storage.</td>
                        <td>Retention is the most common lifecycle operation in a TSDB. Making it O(1) eliminates the expensive "DELETE WHERE time &lt; X" operations that cripple general-purpose databases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tags indexed, fields not indexed</td>
                        <td>Fast filtering on dimensions (host, region) without indexing every value</td>
                        <td>Queries filtering by field values require full series scan (cannot use index). This makes field-filtered queries slower.</td>
                        <td>Time-series queries filter by dimensions (tags) 95% of the time. Indexing fields would explode index size (millions of unique float values) and slow down writes (more index entries per point).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Immutable files + compaction</td>
                        <td>Simpler concurrency (no locks on reads), better compression (rewrite entire blocks), crash safety (files are complete or not)</td>
                        <td>Write amplification from compaction (data rewritten 2-5x). Temporary space overhead during compaction (old + new files coexist).</td>
                        <td>Time-series data is append-only -- immutability is natural. The compaction overhead is bounded and amortized. The simplicity of "no in-place updates" eliminates entire classes of concurrency bugs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem Applied to TSDB</strong>
                    <br />
                    Our TSDB defaults to a <strong>CP configuration</strong> (Consistency + Partition Tolerance)
                    with Raft consensus for writes. During a network partition, the minority side cannot accept writes
                    (availability is sacrificed). This is the correct trade-off for metrics systems where data
                    accuracy matters more than write availability -- you would rather reject a metric than record
                    it with incorrect metadata. However, we offer an <strong>AP mode</strong> for high-throughput
                    scenarios where eventual consistency is acceptable: writes succeed on any reachable node and
                    are reconciled via anti-entropy repair after the partition heals.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Comparison with Existing TSDBs
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Our Design</th>
                        <th>InfluxDB</th>
                        <th>TimescaleDB</th>
                        <th>Prometheus</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Engine</td>
                        <td>Custom LSM (TSM)</td>
                        <td>TSM Engine</td>
                        <td>PostgreSQL (B-tree + hypertables)</td>
                        <td>Custom (chunks + WAL)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compression</td>
                        <td>Delta-of-delta + Gorilla</td>
                        <td>Delta-of-delta + Gorilla</td>
                        <td>PostgreSQL TOAST + columnar</td>
                        <td>Gorilla + delta encoding</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clustering</td>
                        <td>Raft + hash distribution</td>
                        <td>Raft (Enterprise)</td>
                        <td>PostgreSQL streaming replication</td>
                        <td>Federation (no native cluster)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Language</td>
                        <td>InfluxQL + Flux</td>
                        <td>InfluxQL + Flux</td>
                        <td>Full SQL</td>
                        <td>PromQL</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High Cardinality</td>
                        <td>Configurable limits</td>
                        <td>TSI (Time Series Index)</td>
                        <td style={{ color: '#10b981' }}>Excellent (B-tree indexes)</td>
                        <td style={{ color: '#ef4444' }}>Poor (inverted index in memory)</td>
                      </tr>
                    </tbody>
                  </table>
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
                  <li><span>1.</span>"Gorilla: A Fast, Scalable, In-Memory Time Series Database" -- Facebook (Pelkonen et al., 2015). The foundational paper for XOR float compression used in nearly every modern TSDB.</li>
                  <li><span>2.</span>"The Design of the InfluxDB Storage Engine" -- InfluxData Technical Documentation. Describes the TSM engine, WAL, compaction, and series index in detail.</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) -- Chapters 3 (Storage Engines) and 7 (Transactions) for LSM trees vs. B-trees.</li>
                  <li><span>4.</span>"Writing a Time Series Database from Scratch" -- Fabian Reinartz (Prometheus maintainer). Detailed walkthrough of TSDB design decisions in the Prometheus storage engine.</li>
                  <li><span>5.</span>"TimescaleDB vs. InfluxDB: Purpose-Built vs. General-Purpose" -- Timescale Blog. Comparison of architectural approaches: extending PostgreSQL vs. building from scratch.</li>
                  <li><span>6.</span>"The Log-Structured Merge-Tree (LSM-Tree)" -- O'Neil et al. (1996). The original LSM-tree paper that forms the theoretical foundation of all write-optimized storage engines.</li>
                  <li><span>7.</span>"In Search of an Understandable Consensus Algorithm (Raft)" -- Ongaro and Ousterhout (2014). The consensus protocol used for TSDB cluster metadata and write replication.</li>
                  <li><span>8.</span>"ClickHouse: Real-Time Analytics at Scale" -- ClickHouse Documentation. Columnar storage and compression techniques applicable to time-series analytics.</li>
                  <li><span>9.</span>"Prometheus: Monitoring and Alerting Toolkit" -- CNCF Documentation. PromQL query language design and time-series data model.</li>
                  <li><span>10.</span>"Time Series Compression Algorithms: An Overview" -- Blalock et al. (2018). Survey of compression techniques for time-series data.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'influxdb', name: 'InfluxDB', icon: '📊' },
                    { id: 'prometheus', name: 'Prometheus', icon: '🔥' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'clickhouse', name: 'ClickHouse', icon: '🏎️' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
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

export default TimeSeriesDatabase;
