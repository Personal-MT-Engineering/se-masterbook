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
  { id: 'inverted-index', label: 'Inverted Index Architecture' },
  { id: 'text-analysis', label: 'Text Analysis Pipeline' },
  { id: 'scoring', label: 'Scoring & Relevance' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'distributed-search', label: 'Distributed Search' },
  { id: 'nrt-indexing', label: 'Near-Real-Time Indexing' },
  { id: 'advanced-features', label: 'Advanced Features' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SearchEngine() {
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
            <h1 className="problem-detail__title">Design a Full-Text Search Engine (like Elasticsearch)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #38</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Elastic, Algolia, Amazon, Splunk, Typesense</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--data-engineering">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a distributed full-text search engine supporting sub-second queries over billions of documents</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ documents, 100TB+ index data, 50K+ queries per second</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Inverted index construction, relevance scoring (BM25), distributed scatter-gather, near-real-time indexing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Inverted indexes, segment-based storage, Kafka, distributed coordination, BM25 scoring</span>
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
                  <span className="content-section__title-icon">&#x1F50D;</span>
                  Introduction
                </h2>
                <p>
                  A full-text search engine is one of the most fundamental pieces of infrastructure in modern
                  software engineering. Every time a user types a query into a search bar — whether searching
                  logs in Splunk, products on Amazon, or documents in Confluence —{' '}
                  a search engine is translating human language into structured lookups against an
                  inverted index, scoring millions of candidate documents by relevance, and returning the
                  top results in under 100 milliseconds.
                </p>
                <p>
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>, built on top of Apache Lucene,
                  is the most widely deployed open-source search engine. It powers search at Wikipedia, GitHub,
                  Netflix, Uber, and thousands of other companies. Understanding how it works — from the
                  byte-level structure of posting lists to the distributed coordination of scatter-gather
                  queries — is essential for any senior engineer designing search infrastructure.
                </p>
                <p>
                  This problem tests your ability to reason about <strong>data structures</strong> (inverted
                  indexes, skip lists, finite state transducers), <strong>information retrieval theory</strong>{' '}
                  (TF-IDF, BM25, field boosting), and <strong>distributed systems</strong> (sharding, replication,
                  consistency vs. freshness trade-offs). It is one of the most technically deep system design
                  questions you can encounter.
                </p>

                <div className="note note--info">
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the scope with your interviewer. A search engine for log analytics
                    (append-only, time-series, exact matches) is very different from one for e-commerce
                    (structured data, facets, personalized ranking) or web search (crawling, PageRank, ads).
                    The core indexing and retrieval pipeline is the same, but the priorities change dramatically.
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
                  <span className="content-section__title-icon">&#x1F9E0;</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  Designing a search engine from first principles requires understanding why a database
                  index is not sufficient for full-text search, and how the constraints of natural language
                  force a fundamentally different data structure — the inverted index.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Why Not Just Use a Database?
                </h3>
                <p>
                  Consider searching for the word "distributed" across 10 billion documents stored in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>. A naive approach would be:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Naive full-text search (DO NOT USE AT SCALE)
SELECT * FROM documents
WHERE body LIKE '%distributed%'
ORDER BY relevance_score DESC
LIMIT 20;`}</pre>
                  </div>
                </div>
                <p>
                  This performs a <strong>full table scan</strong> — every row in the table must be read and
                  checked for the substring. With 10 billion documents averaging 5KB each, that is 50TB of
                  sequential reads per query. Even at 1GB/s disk throughput, each query takes 50,000 seconds.
                  At 50K QPS, the system would need 2.5 billion disk-seconds per second — physically impossible.
                </p>
                <p>
                  B-tree indexes (what databases use) work for exact matches and prefix queries, but they cannot
                  efficiently find a word that appears <em>anywhere</em> in a text field. The fundamental insight
                  of search engines is to <strong>flip the index</strong>: instead of mapping documents to words
                  (forward index), map words to documents (inverted index).
                </p>

                <div className="note note--tip">
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Interviewer&apos;s Perspective</strong>
                    Starting with &quot;why can&apos;t we just use PostgreSQL with LIKE?&quot; and deriving the
                    inverted index from the failure of naive approaches shows you understand the problem from
                    first principles, not just memorized solutions.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Core Sub-Problems
                </h3>
                <p>
                  A search engine must solve several interconnected problems. We rank them by difficulty
                  to focus our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It&apos;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inverted Index Construction</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must build and maintain an index structure that supports sub-millisecond lookups across billions of terms. The data structure must be compact enough to fit in memory for hot terms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relevance Scoring</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Ranking millions of matching documents by relevance requires computing BM25 scores efficiently. The scoring function depends on global statistics (document frequency) that change with every new document.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Query Execution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A single query must scatter to N shards, each returning local top-K results, then merge globally. Correctness requires careful coordination of scoring across shards.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Near-Real-Time Indexing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Users expect newly indexed documents to be searchable within 1 second, but building index segments is expensive. Balancing freshness vs. index efficiency is a key tension.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Analysis</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Tokenization, stemming, and normalization must be consistent between index time and query time. Mistakes here cause silent recall failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster Coordination</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Lower</td>
                        <td>Shard allocation, replica management, and node failure handling. Well-understood patterns from distributed databases.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: The Core Architectural Insight
                </h3>
                <p>
                  The entire design revolves around one key idea: <strong>pre-compute at index time so that
                  query time is fast</strong>. Every optimization in a search engine trades write-path cost
                  (CPU and I/O during indexing) for read-path speed (sub-second queries). This is the same
                  principle as Instagram&apos;s pre-computed feeds, but applied to text retrieval.
                </p>
                <ul className="inline-list">
                  <li><strong>At index time:</strong> Analyze text into tokens, build posting lists, compute term frequencies, construct skip lists for fast intersection. This is expensive — minutes to hours for large corpora.</li>
                  <li><strong>At query time:</strong> Look up terms in the dictionary, traverse posting lists, score matches with BM25, return top-K. This is fast — single-digit milliseconds per shard.</li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">&#x2705;</span>
                  <div className="note__content">
                    <strong>The Design Principle</strong>
                    A search engine is fundamentally a system that trades write amplification for read efficiency.
                    Every document is analyzed, tokenized, and indexed multiple times (once per field, once per
                    analyzer), but each query touches only a tiny fraction of the total index. The read-to-write
                    ratio at the data structure level can be 10,000:1 or higher.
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
                  <span className="content-section__title-icon">&#x1F4CB;</span>
                  Requirements
                </h2>
                <p>
                  Before designing, we scope the problem. A search engine for log analytics has different
                  requirements than one for e-commerce. We design for a general-purpose search engine
                  comparable to Elasticsearch.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>&#x2713;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Index documents with arbitrary JSON fields</li>
                      <li>Full-text search with boolean operators (AND, OR, NOT)</li>
                      <li>Relevance-ranked results using BM25 scoring</li>
                      <li>Phrase search and proximity queries</li>
                      <li>Fuzzy matching and typo tolerance</li>
                      <li>Faceted search and aggregations (counts, min, max, avg)</li>
                      <li>Field-level boosting and custom scoring</li>
                      <li>Autocomplete and suggestion support</li>
                      <li>Document CRUD operations (create, read, update, delete)</li>
                      <li>Near-real-time search (documents searchable within 1 second)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#x26A1;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Query latency under 100ms at p99</li>
                      <li>Index throughput of 100K+ documents per second</li>
                      <li>Support 10B+ documents across the cluster</li>
                      <li>High availability (99.99% uptime)</li>
                      <li>Horizontal scalability — add nodes to increase capacity</li>
                      <li>Fault tolerance — no data loss on node failure</li>
                      <li>Index size efficiency (index should be 30-50% of raw data size)</li>
                      <li>Support for multi-tenancy (multiple indexes on shared infrastructure)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#x1F9E0;</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Design</strong>
                    <br />
                    <strong>&quot;Near-real-time search within 1 second&quot;</strong> — This eliminates batch
                    indexing approaches. We need a segment-based architecture where small segments are created
                    every second (refresh interval) and periodically merged into larger ones. This is
                    Elasticsearch&apos;s core innovation over traditional Lucene, which required manual commits.
                    <br /><br />
                    <strong>&quot;Query latency under 100ms at p99&quot;</strong> — This means the scatter-gather
                    pattern must complete across all shards within the budget. If we have 20 shards, each shard
                    gets at most 80ms (leaving 20ms for network and merge). This constrains shard sizing: each
                    shard must be small enough that local queries complete in under 80ms.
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
                  <span className="content-section__title-icon">&#x1F9EE;</span>
                  Capacity Estimation
                </h2>
                <p>
                  The numbers here drive every technology decision. Index sizes determine memory requirements,
                  query rates determine shard counts, and document ingestion rates determine the indexing
                  pipeline architecture.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Total Documents</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K/s</div>
                    <div className="estimation-card__label">Indexing Rate</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K/s</div>
                    <div className="estimation-card__label">Query Rate</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;100ms</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Data Size</td>
                        <td>10B docs x 5KB avg</td>
                        <td><code>~50 TB</code></td>
                        <td>Cannot fit on a single machine. Must shard across nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Size</td>
                        <td>50TB x 0.4 (index ratio)</td>
                        <td><code>~20 TB</code></td>
                        <td>Inverted index is typically 30-50% of raw data. Must be stored on SSDs for latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Storage</td>
                        <td>(50 + 20) TB x 2 replicas</td>
                        <td><code>~140 TB</code></td>
                        <td>With 1 replica for HA, total storage doubles. About 70 nodes at 2TB SSD each.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shard Count</td>
                        <td>50TB / 50GB per shard</td>
                        <td><code>~1,000 shards</code></td>
                        <td>Each shard should be 30-50GB for optimal query performance. Too small wastes overhead; too large increases latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory for Hot Data</td>
                        <td>Term dictionary + freq caches</td>
                        <td><code>~5-10 TB RAM</code></td>
                        <td>OS page cache stores frequently accessed index segments in memory. 64-128GB RAM per node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Ingestion</td>
                        <td>100K/s x 5KB x 86,400s</td>
                        <td><code>~43 TB/day</code></td>
                        <td>Massive write throughput. Needs batched indexing, async segment merging, and write-ahead logs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segment Merges/Day</td>
                        <td>86,400 refreshes, tiered merging</td>
                        <td><code>~50-100 merges/node</code></td>
                        <td>Segment merging is the costliest background operation. Must be throttled to avoid impacting queries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Key Insight: The 50GB Shard Rule</strong>
                    Elasticsearch documentation recommends shards between 10-50GB. Why? A shard is a single
                    Lucene index. Queries that touch a shard must scan its term dictionary and posting lists.
                    Larger shards mean more data to scan per query, increasing latency. Smaller shards mean
                    more overhead (file handles, memory, coordination). 50GB is the sweet spot where per-shard
                    query latency stays under 50ms while minimizing cluster overhead.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INVERTED INDEX ARCHITECTURE ============ */}
          <section id="inverted-index">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F4DA;</span>
                  Inverted Index Architecture
                </h2>
                <p>
                  The inverted index is the foundational data structure of every search engine. Understanding
                  its internal mechanics — from the term dictionary to posting lists to skip pointers — is
                  essential for reasoning about query performance and storage efficiency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Forward Index vs. Inverted Index
                </h3>
                <p>
                  A traditional database uses a <strong>forward index</strong>: given a document ID, find its
                  contents. A search engine uses an <strong>inverted index</strong>: given a term, find all
                  documents containing it. This inversion is what makes full-text search possible in sub-millisecond
                  time.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Conceptual Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Forward Index (what a database stores):
  Doc1 -> "the quick brown fox jumps over the lazy dog"
  Doc2 -> "the quick brown fox"
  Doc3 -> "the lazy dog sleeps"

Inverted Index (what a search engine stores):
  "brown"  -> [Doc1, Doc2]
  "dog"    -> [Doc1, Doc3]
  "fox"    -> [Doc1, Doc2]
  "jumps"  -> [Doc1]
  "lazy"   -> [Doc1, Doc3]
  "over"   -> [Doc1]
  "quick"  -> [Doc1, Doc2]
  "sleeps" -> [Doc3]
  "the"    -> [Doc1, Doc2, Doc3]

Each entry maps: term -> posting list (sorted list of doc IDs)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Term Dictionary
                </h3>
                <p>
                  The term dictionary maps every unique term to its posting list location on disk. At scale (billions
                  of documents may produce hundreds of millions of unique terms), the dictionary itself must be
                  a compact, searchable data structure. Lucene uses a <strong>Finite State Transducer (FST)</strong> —
                  a compressed trie that maps term prefixes to file offsets. The FST is typically small enough to
                  fit entirely in memory (a few hundred MB for millions of unique terms), enabling O(k) lookups
                  where k is the length of the search term.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Term Dictionary Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Term Dictionary (FST in memory):
  "brown"  -> offset: 0x0A20, doc_freq: 2, total_term_freq: 2
  "dog"    -> offset: 0x0B44, doc_freq: 2, total_term_freq: 2
  "fox"    -> offset: 0x0C68, doc_freq: 2, total_term_freq: 2
  "jumps"  -> offset: 0x0D8C, doc_freq: 1, total_term_freq: 1
  ...

Each entry stores:
  - File offset: where the posting list starts on disk
  - Document frequency (df): how many documents contain this term
  - Total term frequency: sum of occurrences across all docs

FST compresses shared prefixes:
  "dis-" branches to: "distributed", "discovery", "display"
  Saves ~60-70% memory vs. a hash map`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Posting Lists
                </h3>
                <p>
                  A posting list is a sorted sequence of document IDs that contain a given term. For efficient
                  storage and intersection, posting lists use <strong>delta encoding</strong> and{' '}
                  <strong>variable-byte compression</strong>. Instead of storing absolute doc IDs
                  {' '}(1, 5, 100, 101, 500), we store deltas (1, 4, 95, 1, 399). Small deltas compress better
                  because they require fewer bytes.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Posting List with Positions</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Term: "distributed"
Posting List:
  DocID: 42   | TF: 3 | Positions: [5, 18, 102]
  DocID: 107  | TF: 1 | Positions: [22]
  DocID: 235  | TF: 5 | Positions: [1, 8, 45, 78, 200]
  DocID: 891  | TF: 2 | Positions: [14, 67]
  ...
  (may contain millions of entries for common terms)

Delta-encoded DocIDs: [42, 65, 128, 656, ...]
  42 = 42, 107-42 = 65, 235-107 = 128, 891-235 = 656

Storage per posting: ~4-8 bytes (with VByte encoding)
For "the" with 5 billion postings: ~20-40 GB per shard
For "zymurgy" with 100 postings: ~400 bytes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Skip Lists for Fast Intersection
                </h3>
                <p>
                  When a user searches for &quot;distributed AND systems&quot;, the engine must find
                  documents that appear in <em>both</em> posting lists. A naive approach iterates both lists
                  linearly — O(n+m) where n and m are the list lengths. Skip lists add express lanes that
                  allow jumping over blocks of irrelevant entries, reducing intersection to approximately
                  O(n * log(m/n)) where n is the shorter list.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Skip List Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Posting list for "distributed" with skip pointers (every sqrt(N) entries):

Level 2 (express):   42 ---------> 891 ---------> 3502 -------> ...
                      |              |               |
Level 1 (skip):      42 --> 235 --> 891 --> 1820 --> 3502 --> ...
                      |      |      |       |        |
Level 0 (full):      42, 107, 235, 450, 891, 1200, 1820, 2100, 3502, ...

Intersecting "distributed AND systems":
  - "systems" list: [42, 300, 891, 2100, 5000, ...]
  - At doc 42: match! Add to result.
  - Advance "systems" to 300.
  - Skip "distributed" from 42: skip pointer says next block starts at 235.
    235 < 300, advance. Skip pointer says 891.
    891 > 300, scan linearly: 450 > 300. No match for 300.
  - Advance "systems" to 891: skip in "distributed" jumps directly to 891. Match!

Without skips: O(n+m) = O(millions)
With skips: O(n * sqrt(m)) = O(thousands) for typical queries`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Segment-Based Architecture
                </h3>
                <p>
                  Rather than maintaining a single monolithic index, Lucene (and Elasticsearch) use an
                  <strong> immutable segment</strong> model. Each segment is a self-contained mini-index with
                  its own term dictionary, posting lists, stored fields, and norms. Documents are indexed
                  into an in-memory buffer, which is periodically flushed to disk as a new segment.
                </p>
                <ul className="inline-list">
                  <li><strong>Immutability advantage:</strong> No locking required for reads. Multiple threads can search the same segment concurrently without coordination. This is critical for high query throughput.</li>
                  <li><strong>Deletes are tombstones:</strong> When a document is deleted, it is not physically removed. A bitmap marks it as deleted, and it is filtered out at query time. Physical removal happens during segment merging.</li>
                  <li><strong>Updates are delete + re-add:</strong> Updating a document marks the old version as deleted and adds the new version to the newest segment. This means updates have write amplification equal to the entire document, not just the changed field.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Why Immutable Segments?</strong>
                    <br />
                    Mutable indexes require complex locking strategies: a writer modifying a posting list must
                    coordinate with readers scanning the same list. This serializes access and limits throughput.
                    Immutable segments eliminate this entirely — once written, a segment never changes. New data
                    goes to new segments. This is the same principle behind Log-Structured Merge trees (LSM-trees)
                    used in <TechTooltip techId="cassandra">Cassandra</TechTooltip> and RocksDB.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEXT ANALYSIS PIPELINE ============ */}
          <section id="text-analysis">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F52C;</span>
                  Text Analysis Pipeline
                </h2>
                <p>
                  Before a document can be indexed or a query can be executed, raw text must be transformed
                  into a sequence of normalized tokens. This process — called <strong>analysis</strong> — is
                  where search relevance is won or lost. The same analyzer must be applied at both index time
                  and query time; a mismatch causes silent search failures.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Analysis Chain
                </h3>
                <p>
                  An analyzer is a pipeline of three stages: character filters, a tokenizer, and token filters.
                  Each stage transforms the text further toward a normalized form.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Analysis Pipeline Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Input: "The Quick-Brown FOX's jumped over 2 lazy dogs!"

Stage 1: Character Filters
  - HTML Strip: (no HTML in this example)
  - Mapping: replace special chars
  Result: "The Quick-Brown FOX's jumped over 2 lazy dogs!"

Stage 2: Tokenizer (Standard Tokenizer)
  - Splits on whitespace and punctuation
  - Handles contractions and hyphens
  Result: ["The", "Quick", "Brown", "FOX's", "jumped", "over", "2", "lazy", "dogs"]

Stage 3: Token Filters (applied in order)
  1. Lowercase:       ["the", "quick", "brown", "fox's", "jumped", "over", "2", "lazy", "dogs"]
  2. Possessive:      ["the", "quick", "brown", "fox", "jumped", "over", "2", "lazy", "dogs"]
  3. Stop words:      ["quick", "brown", "fox", "jumped", "lazy", "dogs"]  (removed "the", "over", "2")
  4. Stemming (Porter): ["quick", "brown", "fox", "jump", "lazi", "dog"]

Final indexed tokens: ["quick", "brown", "fox", "jump", "lazi", "dog"]

These tokens are what get added to the inverted index.
A search for "jumping" -> stem("jumping") -> "jump" -> matches Doc!`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Common Tokenizers
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tokenizer</th>
                        <th>Strategy</th>
                        <th>Best For</th>
                        <th>Example Input / Output</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standard</td>
                        <td>Unicode text segmentation (UAX #29)</td>
                        <td>General text, most languages</td>
                        <td><code>&quot;quick-brown&quot;</code> {'->'} <code>[&quot;quick&quot;, &quot;brown&quot;]</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Whitespace</td>
                        <td>Split only on whitespace</td>
                        <td>Structured data, log messages</td>
                        <td><code>&quot;error:404&quot;</code> {'->'} <code>[&quot;error:404&quot;]</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>N-gram</td>
                        <td>Sliding window of N characters</td>
                        <td>Autocomplete, substring matching</td>
                        <td><code>&quot;search&quot;</code> (bigrams) {'->'} <code>[&quot;se&quot;, &quot;ea&quot;, &quot;ar&quot;, &quot;rc&quot;, &quot;ch&quot;]</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge N-gram</td>
                        <td>N-grams anchored to start</td>
                        <td>Search-as-you-type, prefix matching</td>
                        <td><code>&quot;search&quot;</code> {'->'} <code>[&quot;s&quot;, &quot;se&quot;, &quot;sea&quot;, &quot;sear&quot;, &quot;searc&quot;, &quot;search&quot;]</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Keyword</td>
                        <td>Entire input as single token</td>
                        <td>Exact match fields (IDs, enums)</td>
                        <td><code>&quot;user-123&quot;</code> {'->'} <code>[&quot;user-123&quot;]</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stemming vs. Lemmatization
                </h3>
                <p>
                  Both reduce words to a root form, but they differ in approach and accuracy:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Method</th>
                        <th>Speed</th>
                        <th>Accuracy</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Porter Stemmer</td>
                        <td>Rule-based suffix stripping</td>
                        <td>Very fast (no lookups)</td>
                        <td>Good (occasional over-stemming)</td>
                        <td>&quot;running&quot;, &quot;runs&quot;, &quot;ran&quot; all become &quot;run&quot;</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snowball Stemmer</td>
                        <td>Improved algorithmic stemming</td>
                        <td>Fast</td>
                        <td>Better than Porter</td>
                        <td>Multi-language support (15+ languages)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lemmatization</td>
                        <td>Dictionary + POS tagging</td>
                        <td>Slower (requires NLP)</td>
                        <td>Highest accuracy</td>
                        <td>&quot;better&quot; becomes &quot;good&quot;; &quot;went&quot; becomes &quot;go&quot;</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>The Analysis Mismatch Trap</strong>
                    <br />
                    If you index with stemming (&quot;running&quot; becomes &quot;run&quot;) but query without stemming
                    (searching for &quot;running&quot; literally), the search will fail because &quot;running&quot; does
                    not exist in the index — only &quot;run&quot; does. This is the most common source of
                    &quot;why can&apos;t I find this document?&quot; bugs. The same analyzer must be used at both
                    index time and query time.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCORING & RELEVANCE ============ */}
          <section id="scoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F3AF;</span>
                  Scoring and Relevance
                </h2>
                <p>
                  Given a query with multiple terms, thousands or millions of documents may match. The scoring
                  model determines which documents appear first. The industry standard is <strong>BM25</strong>{' '}
                  (Best Matching 25), an evolution of TF-IDF that better handles document length normalization
                  and term frequency saturation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  From TF-IDF to BM25
                </h3>
                <p>
                  <strong>TF-IDF</strong> (Term Frequency - Inverse Document Frequency) captures two intuitions:
                  a term that appears frequently in a document is likely relevant (TF), and a term that appears
                  in many documents is less discriminative (IDF). However, raw TF-IDF has a flaw: doubling a
                  term&apos;s frequency doubles its score, even though the 10th occurrence of &quot;database&quot;
                  in a document is not twice as meaningful as the 5th.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">BM25 Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`BM25 Score for a query Q with terms q1, q2, ..., qn against document D:

  score(D, Q) = SUM over each qi in Q of:
    IDF(qi) * [ f(qi, D) * (k1 + 1) ] / [ f(qi, D) + k1 * (1 - b + b * |D| / avgdl) ]

Where:
  f(qi, D)  = frequency of term qi in document D (term frequency)
  |D|       = length of document D (in terms)
  avgdl     = average document length across the corpus
  k1        = term frequency saturation parameter (default: 1.2)
  b         = length normalization parameter (default: 0.75)
  IDF(qi)   = ln(1 + (N - n(qi) + 0.5) / (n(qi) + 0.5))
  N         = total number of documents
  n(qi)     = number of documents containing term qi

Key behaviors:
  - k1 controls TF saturation: higher k1 = more weight to repeated terms
    k1=0: binary (term present or not). k1=infinity: raw TF.
    k1=1.2: reasonable middle ground — 3 occurrences score ~2.5x one occurrence (not 3x)

  - b controls length normalization:
    b=0: no length normalization (long docs treated same as short docs)
    b=1: full normalization (long docs penalized proportionally)
    b=0.75: mild penalty for longer docs — a 1000-word doc with 5 mentions of "database"
            scores lower than a 100-word doc with 5 mentions

Example:
  Query: "distributed database"
  Document D: 500 words, contains "distributed" 3x, "database" 7x
  Corpus: 10M docs, avgdl=400, "distributed" in 50K docs, "database" in 500K docs

  IDF("distributed") = ln(1 + (10M - 50K + 0.5) / (50K + 0.5)) = 5.30
  IDF("database")    = ln(1 + (10M - 500K + 0.5) / (500K + 0.5)) = 2.94

  Score_distributed = 5.30 * (3 * 2.2) / (3 + 1.2 * (1 - 0.75 + 0.75 * 500/400))
                    = 5.30 * 6.6 / (3 + 1.2 * 1.1875)
                    = 5.30 * 6.6 / 4.425 = 7.91

  Score_database    = 2.94 * (7 * 2.2) / (7 + 1.2 * 1.1875)
                    = 2.94 * 15.4 / 8.425 = 5.37

  Total BM25 = 7.91 + 5.37 = 13.28`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Field Boosting
                </h3>
                <p>
                  Documents typically have multiple fields (title, body, tags). A match in the title should
                  score higher than the same match in the body. Field boosting multiplies the per-field score
                  by a configurable weight:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Multi-field Scoring</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Query: "distributed systems"

Field boosts:
  title:   boost = 3.0
  body:    boost = 1.0
  tags:    boost = 2.0

Document scoring per field:
  title_score = BM25("distributed systems", title_field)  * 3.0
  body_score  = BM25("distributed systems", body_field)   * 1.0
  tags_score  = BM25("distributed systems", tags_field)   * 2.0

Final score = max(title_score, body_score, tags_score)
  -- or --
Final score = sum(title_score, body_score, tags_score)
  -- strategy is configurable (max is default in Elasticsearch's "best_fields") --`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Scoring in a Distributed Context
                </h3>
                <p>
                  BM25 requires global statistics: N (total docs) and df (document frequency). In a sharded
                  system, each shard only knows its local statistics. If shard A has 1M docs and shard B has
                  500K docs, the IDF calculation will differ between shards, leading to inconsistent scoring.
                </p>
                <p>
                  Two approaches to handle this:
                </p>
                <ul className="inline-list">
                  <li><strong>Shard-local scoring (default):</strong> Each shard uses its own N and df. This is fast but slightly inaccurate. For large, evenly distributed indexes, the error is negligible (&lt;1% difference in IDF).</li>
                  <li><strong>DFS (Distributed Frequency Statistics):</strong> A pre-query phase gathers df from all shards, computes global statistics, then distributes them for scoring. Adds one network round-trip but guarantees consistent ranking. Used when precision matters (e.g., &lt;10 results displayed).</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>Why BM25 Over TF-IDF?</strong>
                    <br />
                    The key improvement is <strong>term frequency saturation</strong>. In TF-IDF, a document
                    mentioning &quot;database&quot; 100 times scores 10x higher than one mentioning it 10 times.
                    But a document spamming a keyword is not 10x more relevant. BM25&apos;s saturation curve
                    means going from 1 to 5 occurrences matters a lot, but going from 50 to 100 barely changes
                    the score. This makes BM25 resistant to keyword stuffing and produces more intuitive rankings.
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
                  <span className="content-section__title-icon">&#x1F3D7;&#xFE0F;</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we understand the foundational data structures (inverted indexes, posting lists)
                  and algorithms (BM25 scoring, text analysis), we can assemble the full system architecture.
                  The design follows a <strong>shared-nothing architecture</strong> where each node operates
                  independently on its assigned shards.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 780" style={{ width: '100%', maxWidth: 1000, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="500" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Full-Text Search Engine -- High-Level Architecture</text>

                    {/* Clients */}
                    <rect x="380" y="55" width="240" height="38" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="500" y="79" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">Clients (REST / gRPC)</text>

                    {/* Arrow down */}
                    <line x1="500" y1="93" x2="500" y2="120" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Load Balancer */}
                    <rect x="380" y="120" width="240" height="38" rx="8" fill="#8b5cf6" opacity="0.85" />
                    <text x="500" y="144" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">Load Balancer</text>

                    {/* Arrow down */}
                    <line x1="500" y1="158" x2="500" y2="185" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Coordinator Node */}
                    <rect x="340" y="185" width="320" height="44" rx="8" fill="#f59e0b" opacity="0.9" />
                    <text x="500" y="207" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="700">Query Coordinator Node</text>
                    <text x="500" y="222" textAnchor="middle" fill="#1e293b" fontSize="10">(Route, Scatter, Gather, Merge Results)</text>

                    {/* Arrows from Coordinator to Data Nodes */}
                    <line x1="400" y1="229" x2="180" y2="290" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />
                    <line x1="500" y1="229" x2="500" y2="290" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />
                    <line x1="600" y1="229" x2="820" y2="290" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Scatter label */}
                    <text x="295" y="265" textAnchor="middle" fill="#fbbf24" fontSize="10" fontStyle="italic">scatter</text>
                    <text x="500" y="265" textAnchor="middle" fill="#fbbf24" fontSize="10" fontStyle="italic">scatter</text>
                    <text x="710" y="265" textAnchor="middle" fill="#fbbf24" fontSize="10" fontStyle="italic">scatter</text>

                    {/* Data Node 1 */}
                    <rect x="70" y="290" width="220" height="160" rx="8" fill="none" stroke="#10b981" strokeWidth="2" />
                    <text x="180" y="312" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Data Node 1</text>
                    <rect x="90" y="322" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="180" y="340" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard P0 (Primary)</text>
                    <rect x="90" y="356" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="180" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard R1 (Replica)</text>
                    <rect x="90" y="390" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="180" y="408" textAnchor="middle" fill="#6ee7b7" fontSize="10">Segments: S0, S1, S2, S3</text>
                    <rect x="90" y="422" width="180" height="20" rx="4" fill="#1e293b" />
                    <text x="180" y="436" textAnchor="middle" fill="#94a3b8" fontSize="9">Inverted Index + Stored Fields</text>

                    {/* Data Node 2 */}
                    <rect x="390" y="290" width="220" height="160" rx="8" fill="none" stroke="#10b981" strokeWidth="2" />
                    <text x="500" y="312" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Data Node 2</text>
                    <rect x="410" y="322" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="500" y="340" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard P1 (Primary)</text>
                    <rect x="410" y="356" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="500" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard R2 (Replica)</text>
                    <rect x="410" y="390" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="500" y="408" textAnchor="middle" fill="#6ee7b7" fontSize="10">Segments: S0, S1, S2</text>
                    <rect x="410" y="422" width="180" height="20" rx="4" fill="#1e293b" />
                    <text x="500" y="436" textAnchor="middle" fill="#94a3b8" fontSize="9">Inverted Index + Stored Fields</text>

                    {/* Data Node 3 */}
                    <rect x="710" y="290" width="220" height="160" rx="8" fill="none" stroke="#10b981" strokeWidth="2" />
                    <text x="820" y="312" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="700">Data Node 3</text>
                    <rect x="730" y="322" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="820" y="340" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard P2 (Primary)</text>
                    <rect x="730" y="356" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="820" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10">Shard R0 (Replica)</text>
                    <rect x="730" y="390" width="180" height="28" rx="4" fill="#1e293b" />
                    <text x="820" y="408" textAnchor="middle" fill="#6ee7b7" fontSize="10">Segments: S0, S1, S2, S3, S4</text>
                    <rect x="730" y="422" width="180" height="20" rx="4" fill="#1e293b" />
                    <text x="820" y="436" textAnchor="middle" fill="#94a3b8" fontSize="9">Inverted Index + Stored Fields</text>

                    {/* Gather arrows back to Coordinator */}
                    <line x1="180" y1="290" x2="400" y2="229" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />
                    <line x1="500" y1="290" x2="500" y2="229" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />
                    <line x1="820" y1="290" x2="600" y2="229" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Indexing Pipeline - Left Side */}
                    <text x="500" y="485" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">--- Indexing Pipeline ---</text>

                    {/* Documents Input */}
                    <rect x="50" y="510" width="160" height="38" rx="8" fill="#3b82f6" opacity="0.85" />
                    <text x="130" y="534" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Documents (JSON)</text>

                    {/* Arrow */}
                    <line x1="210" y1="529" x2="260" y2="529" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Analyzer */}
                    <rect x="260" y="510" width="140" height="38" rx="8" fill="#8b5cf6" opacity="0.85" />
                    <text x="330" y="528" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Text Analyzer</text>
                    <text x="330" y="541" textAnchor="middle" fill="#ddd6fe" fontSize="9">(Tokenize, Stem, Filter)</text>

                    {/* Arrow */}
                    <line x1="400" y1="529" x2="445" y2="529" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Indexer */}
                    <rect x="445" y="510" width="140" height="38" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="515" y="528" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="600">Indexer</text>
                    <text x="515" y="541" textAnchor="middle" fill="#451a03" fontSize="9">(Build Posting Lists)</text>

                    {/* Arrow */}
                    <line x1="585" y1="529" x2="630" y2="529" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* In-Memory Buffer */}
                    <rect x="630" y="510" width="140" height="38" rx="8" fill="#ef4444" opacity="0.85" />
                    <text x="700" y="528" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Memory Buffer</text>
                    <text x="700" y="541" textAnchor="middle" fill="#fecaca" fontSize="9">(In-memory segment)</text>

                    {/* Arrow down */}
                    <line x1="700" y1="548" x2="700" y2="580" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Flush to Segment */}
                    <rect x="630" y="580" width="140" height="38" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="700" y="598" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Flush to Disk</text>
                    <text x="700" y="611" textAnchor="middle" fill="#d1fae5" fontSize="9">(New immutable segment)</text>

                    {/* Arrow down to Segment Merge */}
                    <line x1="700" y1="618" x2="700" y2="650" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Segment Merge */}
                    <rect x="580" y="650" width="240" height="38" rx="8" fill="#06b6d4" opacity="0.85" />
                    <text x="700" y="668" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Segment Merge (Background)</text>
                    <text x="700" y="681" textAnchor="middle" fill="#cffafe" fontSize="9">(Compact, remove deletes, optimize)</text>

                    {/* Kafka for write-ahead */}
                    <rect x="50" y="580" width="160" height="38" rx="8" fill="#ec4899" opacity="0.85" />
                    <text x="130" y="598" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Kafka (WAL)</text>
                    <text x="130" y="611" textAnchor="middle" fill="#fbcfe8" fontSize="9">(Write-ahead log for durability)</text>

                    {/* Arrow from Documents to Kafka */}
                    <line x1="130" y1="548" x2="130" y2="580" stroke="#ec4899" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Translog label */}
                    <rect x="50" y="650" width="160" height="38" rx="8" fill="#64748b" opacity="0.7" />
                    <text x="130" y="668" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">Translog (per shard)</text>
                    <text x="130" y="681" textAnchor="middle" fill="#e2e8f0" fontSize="9">(Replay after crash)</text>
                    <line x1="130" y1="618" x2="130" y2="650" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Cluster Manager */}
                    <rect x="50" y="720" width="900" height="38" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="500" y="744" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Cluster Manager (Master Node): Shard Allocation, Node Discovery, Index Metadata, Cluster State</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Coordinator Node',
                      desc: 'Receives queries, determines which shards to query (based on routing), scatters the request to each shard, gathers results, and performs a global merge-sort by score. The coordinator does NOT hold any data — it is stateless and horizontally scalable. Any node can act as coordinator.',
                    },
                    {
                      title: 'Data Nodes',
                      desc: 'Hold the actual index data (segments, inverted indexes, stored fields). Each data node hosts one or more shards. A shard is a single Lucene index — the unit of parallelism and replication. Data nodes perform local query execution: term lookup, posting list traversal, BM25 scoring, and top-K selection.',
                    },
                    {
                      title: 'Master Node (Cluster Manager)',
                      desc: 'Manages cluster-wide metadata: which shards live on which nodes, index settings and mappings, cluster health status. Uses a consensus protocol (Raft-like) for master election. Does NOT participate in indexing or search — keeping it lightweight ensures cluster stability.',
                    },
                    {
                      title: 'Indexing Pipeline',
                      desc: 'Documents flow through: text analysis (tokenization, filtering, stemming), posting list construction, and buffering in an in-memory segment. The buffer is flushed to disk every 1 second (refresh interval) creating a new searchable segment. A transaction log (translog) provides durability between flushes.',
                    },
                    {
                      title: 'Segment Merge Process',
                      desc: 'Background threads periodically merge small segments into larger ones. This reclaims space from deleted documents, reduces the number of segments (improving query speed), and optimizes the index structure. Merging is I/O-intensive and must be throttled to avoid impacting query latency.',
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

          {/* ============ DISTRIBUTED SEARCH ============ */}
          <section id="distributed-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F310;</span>
                  Distributed Search: Scatter-Gather
                </h2>
                <p>
                  When a query arrives, it must be executed across all shards that hold relevant data. This
                  is the <strong>scatter-gather</strong> pattern: the coordinator scatters the query to each
                  shard, each shard returns its local top-K results, and the coordinator gathers and merges
                  them into a global top-K.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Two-Phase Query Process
                </h3>
                <p>
                  Elasticsearch uses a two-phase approach to minimize data transfer:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Query Phase (Lightweight)',
                      desc: 'Coordinator sends the query to all shards. Each shard executes the query locally: looks up terms in its dictionary, traverses posting lists, scores documents with BM25, and returns only the doc IDs and scores of its local top-K results. No document content is transferred in this phase — just IDs and scores (about 20 bytes per result).',
                    },
                    {
                      title: 'Phase 2: Fetch Phase (Selective)',
                      desc: 'Coordinator merges all shard results by score, selects the global top-K (e.g., top 20), and sends a multi-get request ONLY to the shards that hold those specific documents. Those shards return the full document content (stored fields, highlights, etc.). This avoids transferring full documents from every shard — only the winning documents are fetched.',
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
                    <span className="code-block__language">Scatter-Gather Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Query: "distributed systems" (top 10 results, index has 5 shards)

Phase 1 — Query Phase:
  Coordinator -> Shard 0: "distributed systems", return top 10
  Coordinator -> Shard 1: "distributed systems", return top 10
  Coordinator -> Shard 2: "distributed systems", return top 10
  Coordinator -> Shard 3: "distributed systems", return top 10
  Coordinator -> Shard 4: "distributed systems", return top 10

  Shard 0 returns: [(doc42, 13.2), (doc89, 11.8), (doc12, 9.4), ...]
  Shard 1 returns: [(doc301, 14.1), (doc455, 10.2), ...]
  Shard 2 returns: [(doc712, 12.9), (doc800, 8.7), ...]
  Shard 3 returns: [(doc999, 15.0), (doc1001, 11.1), ...]
  Shard 4 returns: [(doc1500, 10.5), (doc1602, 9.8), ...]

  Total data transferred: 50 entries x 20 bytes = ~1 KB

Phase 2 — Fetch Phase:
  Global top 10 by score: [doc999, doc301, doc42, doc712, doc89,
                            doc1001, doc455, doc1500, doc1602, doc12]

  Coordinator -> Shard 3: fetch doc999, doc1001
  Coordinator -> Shard 1: fetch doc301, doc455
  Coordinator -> Shard 0: fetch doc42, doc89, doc12
  Coordinator -> Shard 2: fetch doc712, doc1602
  Coordinator -> Shard 4: fetch doc1500

  Only 10 full documents fetched (not 50). Saves ~80% bandwidth.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Shard Routing Strategies
                </h3>
                <p>
                  How documents are assigned to shards determines query efficiency and data distribution:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Routing Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash-based (Default)</td>
                        <td><code>shard = hash(doc_id) % num_shards</code></td>
                        <td>Even distribution, simple, deterministic</td>
                        <td>Queries must scatter to ALL shards (no query routing optimization)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom Routing</td>
                        <td><code>shard = hash(tenant_id) % num_shards</code></td>
                        <td>All docs for a tenant on one shard — queries only hit one shard</td>
                        <td>Risk of hot shards if tenants are uneven. One large tenant can overwhelm a shard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-based</td>
                        <td>One index per time window (daily, weekly)</td>
                        <td>Old data easily deleted (drop entire index). Queries can target specific time ranges.</td>
                        <td>Recent indexes are hot, old ones are cold — uneven load unless managed.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Replication and Failover
                </h3>
                <p>
                  Each primary shard has one or more replica shards on different nodes. Replicas serve two purposes:
                </p>
                <ul className="inline-list">
                  <li><strong>High availability:</strong> If a node holding a primary shard fails, its replica is promoted to primary. No data loss, no downtime (assuming at least one replica). This is why the default replica count is 1.</li>
                  <li><strong>Read scaling:</strong> Search queries can be served by either the primary or any replica. With 1 primary and 2 replicas, search throughput triples because queries are load-balanced across all 3 copies.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x2705;</span>
                  <div className="note__content">
                    <strong>Shard Sizing Best Practices</strong>
                    <br />
                    - Each shard should be 10-50GB. Below 10GB, the overhead per shard (file descriptors, memory, thread pools) outweighs the parallelism benefit. Above 50GB, per-shard query latency increases and recovery after failure takes too long (a 50GB shard takes ~5 minutes to recover vs. ~50 minutes for a 500GB shard).
                    <br /><br />
                    - A node should hold no more than 20 shards per GB of heap memory. With 30GB heap (common), that is 600 shards max per node.
                    <br /><br />
                    - For time-series data, use Index Lifecycle Management (ILM) to roll over indexes daily and delete old ones automatically.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NEAR-REAL-TIME INDEXING ============ */}
          <section id="nrt-indexing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x23F1;&#xFE0F;</span>
                  Near-Real-Time Indexing
                </h2>
                <p>
                  One of Elasticsearch&apos;s key innovations is <strong>near-real-time (NRT) search</strong>:
                  documents become searchable within 1 second of being indexed, without requiring an expensive
                  full commit. This is achieved through a combination of in-memory buffers, periodic refresh,
                  and a transaction log (translog) for durability.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Write Path: Refresh, Flush, and Merge
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Document Received',
                      desc: 'A document arrives via the indexing API. It is analyzed (tokenized, filtered, stemmed) and added to an in-memory buffer (the "indexing buffer"). Simultaneously, the raw document is appended to the translog — a write-ahead log on disk that provides durability. If the node crashes before the buffer is flushed, the translog is replayed to recover the data.',
                    },
                    {
                      title: 'Step 2: Refresh (every 1 second by default)',
                      desc: 'The in-memory buffer is written to a new segment in the filesystem cache (NOT fsynced to disk). This segment is now searchable — queries can see its contents. The refresh creates a new "search context" that includes the new segment. This is why search is "near-real-time" (1 second delay) rather than truly real-time.',
                    },
                    {
                      title: 'Step 3: Flush (every 30 minutes or when translog reaches 512MB)',
                      desc: 'The filesystem cache segments are fsynced to disk (durable write). The translog is truncated because the data is now safely on disk. This is the expensive operation — fsync can take hundreds of milliseconds. The 30-minute interval means we amortize this cost across millions of documents.',
                    },
                    {
                      title: 'Step 4: Segment Merge (background, continuous)',
                      desc: 'Over time, many small segments accumulate (one per refresh). Too many segments slow queries because each query must search every segment. The merge policy selects groups of small segments and merges them into larger ones. During merge, deleted documents are physically removed, reclaiming disk space.',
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
                  Segment Merge Policies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Merge Policy</th>
                        <th>Strategy</th>
                        <th>When to Use</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiered Merge (Default)</td>
                        <td>Groups segments by size tier; merges within tiers</td>
                        <td>General purpose workloads</td>
                        <td>Balances write amplification (each byte is merged ~10-15 times over its lifetime) with query speed</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log Byte Size</td>
                        <td>Merges segments when total size exceeds a threshold</td>
                        <td>Heavy indexing with fewer queries</td>
                        <td>Lower write amplification but may leave more segments (slower queries)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Force Merge</td>
                        <td>Manually merge all segments into N segments</td>
                        <td>Read-only indexes (historical data)</td>
                        <td>Extremely I/O intensive during merge. Perfect query performance after. Never use on actively written indexes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Index Freshness vs. Query Latency
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Refresh Interval</th>
                        <th>Freshness</th>
                        <th>Segments Created/Hour</th>
                        <th>Query Impact</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>100ms</td>
                        <td style={{ color: '#10b981' }}>Near-instant</td>
                        <td>36,000</td>
                        <td style={{ color: '#ef4444' }}>Severe degradation</td>
                        <td>Never recommended — too many segments</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1 second (default)</td>
                        <td style={{ color: '#10b981' }}>Excellent</td>
                        <td>3,600</td>
                        <td style={{ color: '#f59e0b' }}>Moderate (merge pressure)</td>
                        <td>Interactive search (e-commerce, CMS)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30 seconds</td>
                        <td style={{ color: '#f59e0b' }}>Good</td>
                        <td>120</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                        <td>Log analytics, monitoring dashboards</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Disabled (-1)</td>
                        <td style={{ color: '#ef4444' }}>Manual only</td>
                        <td>On-demand</td>
                        <td style={{ color: '#10b981' }}>Minimal</td>
                        <td>Bulk re-indexing, initial data load</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>Segment Merge Cost: The Hidden Tax</strong>
                    <br />
                    With the default tiered merge policy, each byte of indexed data is rewritten approximately
                    10-15 times over its lifetime due to merges. If you index 43TB/day, the total I/O from
                    merging can reach 430-645TB/day — 10-15x write amplification. This is why search clusters
                    need fast SSDs and why merge throttling is critical. Unthrottled merges can consume 100%
                    of disk I/O, starving queries of bandwidth.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ADVANCED FEATURES ============ */}
          <section id="advanced-features">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F9E9;</span>
                  Advanced Features
                </h2>
                <p>
                  Beyond basic full-text search, a production search engine must support fuzzy matching,
                  faceted navigation, aggregations, and autocomplete. Each of these features has distinct
                  implementation strategies and performance characteristics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Fuzzy Matching (Typo Tolerance)
                </h3>
                <p>
                  Users frequently misspell queries. &quot;elasticsearh&quot; should still match documents
                  about &quot;elasticsearch&quot;. Fuzzy matching uses <strong>Levenshtein edit distance</strong>{' '}
                  — the minimum number of single-character edits (insertions, deletions, substitutions) to
                  transform one string into another.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Fuzzy Matching</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Query: "elasticsearh" (typo: missing 'c')
Edit distance to "elasticsearch": 1 (insert 'c')

Implementation:
  1. Build a Levenshtein automaton for the query term with max distance 2
  2. Traverse the FST (term dictionary) with the automaton
  3. The automaton accepts all terms within edit distance 2:
     - "elasticsearch" (distance 1) -> MATCH
     - "elastic" (distance 6) -> REJECT
     - "elasticsearches" (distance 2) -> MATCH

  Time complexity: O(k * |dictionary|) where k = max edit distance
  In practice, the FST prunes most of the dictionary, so it's fast.

Default rules (Elasticsearch):
  - 0-2 characters:  exact match required
  - 3-5 characters:  1 edit allowed ("fox" matches "fax")
  - 6+ characters:   2 edits allowed ("database" matches "databse")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Faceted Search
                </h3>
                <p>
                  Faceted search lets users narrow results by categories. When searching for &quot;laptop&quot;
                  on an e-commerce site, the sidebar shows counts: &quot;Brand: Dell (42), HP (38), Lenovo (29)&quot;
                  and &quot;Price: under $500 (23), $500-$1000 (55), over $1000 (31)&quot;. These are
                  computed as aggregations alongside the search query.
                </p>
                <p>
                  Internally, faceted search relies on <strong>doc values</strong> — a columnar, on-disk data
                  structure that maps document IDs to field values. Unlike the inverted index (term-to-docs),
                  doc values provide docs-to-terms mapping, making it efficient to iterate over all matching
                  documents and count by category.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Doc Values Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Inverted Index (for searching):
  "dell"   -> [doc1, doc5, doc8, ...]
  "hp"     -> [doc2, doc3, doc9, ...]
  "lenovo" -> [doc4, doc6, doc7, ...]

Doc Values (for aggregations — columnar):
  doc1 -> brand: "dell",   price: 799,  ram: 16
  doc2 -> brand: "hp",     price: 549,  ram: 8
  doc3 -> brand: "hp",     price: 1299, ram: 32
  doc4 -> brand: "lenovo", price: 899,  ram: 16
  ...

Aggregation query: "search 'laptop', facet by brand"
  1. Execute search -> matching doc set: {doc1, doc2, doc3, doc4, ...}
  2. For each matching doc, read brand from doc values
  3. Count: {"dell": 42, "hp": 38, "lenovo": 29}
  4. Return counts alongside search results

Storage: doc values use dictionary encoding + bit packing
  For "brand" with 50 unique values: ~1 byte per doc (vs 8 bytes for raw string offset)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Aggregations
                </h3>
                <p>
                  Aggregations compute analytics over the search result set. They are the search engine&apos;s
                  equivalent of SQL GROUP BY with aggregate functions. In a distributed system, aggregations
                  follow the same scatter-gather pattern as queries.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aggregation Type</th>
                        <th>Description</th>
                        <th>Example</th>
                        <th>Distributed Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Terms</td>
                        <td>Count documents per unique value</td>
                        <td>Top 10 categories by count</td>
                        <td>Each shard returns local counts; coordinator sums them. Approximate for high-cardinality fields.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Histogram</td>
                        <td>Bucket documents by numeric range</td>
                        <td>Price ranges: $0-100, $100-200, etc.</td>
                        <td>Each shard returns bucket counts; coordinator sums per bucket.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stats</td>
                        <td>Min, max, avg, sum, count</td>
                        <td>Average product rating</td>
                        <td>Each shard returns partial stats (count, sum); coordinator computes global average.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Percentiles</td>
                        <td>Approximate percentile values</td>
                        <td>p50, p95, p99 response times</td>
                        <td>Uses T-Digest or HDR histograms for approximate merging across shards.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Nested</td>
                        <td>Sub-aggregations within buckets</td>
                        <td>Average price per brand</td>
                        <td>Shard computes full nesting locally; coordinator merges at each level.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Autocomplete and Suggestions
                </h3>
                <p>
                  Search-as-you-type requires returning results as the user types each character. At 50ms
                  per keystroke, the search must complete in under 50ms. Two implementation approaches:
                </p>
                <ul className="inline-list">
                  <li><strong>Edge N-gram index:</strong> At index time, generate prefixes (&quot;ela&quot;, &quot;elas&quot;, &quot;elast&quot;, ...) and index them. At query time, a simple term lookup finds all completions. Fast but increases index size 5-10x for that field.</li>
                  <li><strong>Completion Suggester:</strong> A specialized in-memory data structure (FST with weights) that returns the top-K completions for a prefix in O(k) time. Extremely fast (&lt;1ms) but requires all suggestions to fit in memory and cannot run complex queries (just prefix matching with weights).</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F4A1;</span>
                  <div className="note__content">
                    <strong>When to Use Which Approach</strong>
                    <br />
                    Use the <strong>Completion Suggester</strong> for autocomplete dropdowns where speed is
                    critical and you have a fixed vocabulary (product names, user names, city names).
                    Use <strong>edge N-grams</strong> when you need full-text search capabilities combined
                    with prefix matching (searching within document bodies as the user types). The Completion
                    Suggester is 10-100x faster but less flexible.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F50C;</span>
                  API Design
                </h2>
                <p>
                  The search engine exposes a RESTful API for indexing, searching, and managing indexes.
                  The API design follows Elasticsearch&apos;s conventions, which have become the de facto
                  standard for search APIs.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Endpoints
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                        <th>Design Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>PUT</code></td>
                        <td><code>/indexes/&#123;index&#125;</code></td>
                        <td>Create an index with mappings and settings</td>
                        <td>PUT is idempotent — creating an index that already exists returns the existing one. Settings include shard count, replica count, and analyzer configuration.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/indexes/&#123;index&#125;/docs</code></td>
                        <td>Index a single document</td>
                        <td>Document ID can be auto-generated or client-specified. Returns immediately after translog write — document is durable but not yet searchable (until next refresh).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/indexes/&#123;index&#125;/_bulk</code></td>
                        <td>Bulk index many documents</td>
                        <td>Batches 1000-5000 documents per request. Reduces HTTP overhead by 100x compared to single-doc indexing. Each action in the batch is independent — one failure does not affect others.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/indexes/&#123;index&#125;/_search</code></td>
                        <td>Execute a search query</td>
                        <td>Accepts a query DSL in the request body. Supports boolean queries, filters, aggregations, highlighting, and pagination. Response includes hits, scores, and aggregation results.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DELETE</code></td>
                        <td><code>/indexes/&#123;index&#125;/docs/&#123;id&#125;</code></td>
                        <td>Delete a document by ID</td>
                        <td>Marks the document as deleted (tombstone). Physical removal happens during segment merge. Searches immediately exclude deleted docs.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/indexes/&#123;index&#125;/_refresh</code></td>
                        <td>Force a refresh (make recent docs searchable)</td>
                        <td>Normally automatic every 1 second. Explicit refresh is useful in tests or when indexing a batch and needing immediate searchability.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search Query DSL Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Search Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /indexes/articles/_search
{
  "query": {
    "bool": {
      "must": [
        {
          "multi_match": {
            "query": "distributed systems",
            "fields": ["title^3", "body", "tags^2"],
            "type": "best_fields",
            "fuzziness": "AUTO"
          }
        }
      ],
      "filter": [
        { "range": { "published_at": { "gte": "2025-01-01" } } },
        { "term": { "status": "published" } }
      ]
    }
  },
  "aggregations": {
    "by_category": {
      "terms": { "field": "category", "size": 10 }
    },
    "avg_reading_time": {
      "avg": { "field": "reading_time_minutes" }
    }
  },
  "highlight": {
    "fields": { "body": { "fragment_size": 150, "number_of_fragments": 3 } }
  },
  "from": 0,
  "size": 20,
  "sort": [
    { "_score": "desc" },
    { "published_at": "desc" }
  ]
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Search Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "took": 23,
  "timed_out": false,
  "shards": { "total": 5, "successful": 5, "failed": 0 },
  "hits": {
    "total": { "value": 4832, "relation": "eq" },
    "max_score": 14.72,
    "hits": [
      {
        "_index": "articles",
        "_id": "art_892",
        "_score": 14.72,
        "_source": {
          "title": "Designing Distributed Systems at Scale",
          "body": "...",
          "category": "engineering",
          "published_at": "2025-11-15T10:30:00Z"
        },
        "highlight": {
          "body": [
            "...the challenges of <em>distributed</em> <em>systems</em> at scale...",
            "...a <em>distributed</em> architecture requires careful consideration..."
          ]
        }
      }
    ]
  },
  "aggregations": {
    "by_category": {
      "buckets": [
        { "key": "engineering", "doc_count": 1823 },
        { "key": "databases", "doc_count": 1204 },
        { "key": "devops", "doc_count": 891 }
      ]
    },
    "avg_reading_time": { "value": 8.4 }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Why &quot;filter&quot; vs. &quot;must&quot;?</strong>
                    <br />
                    Items in the <code>must</code> clause contribute to scoring — they affect document ranking.
                    Items in the <code>filter</code> clause are binary (match or not) and do NOT affect scoring.
                    Filters are also cached: if many queries filter by{' '}
                    <code>status: &quot;published&quot;</code>, the result bitmap is computed once and reused.
                    This can improve query performance by 10-100x for common filters. Always use{' '}
                    <code>filter</code> for conditions that should not influence ranking (dates, statuses, categories).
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
                  <span className="content-section__title-icon">&#x1F525;</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Understanding where a search engine breaks under stress is critical for production
                  operations. Each bottleneck below has been observed in real Elasticsearch deployments
                  at scale.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segment Merge Storm</td>
                        <td>Heavy indexing creates many small segments; merge threads cannot keep up</td>
                        <td>Throttle merge I/O to 50% of disk bandwidth. Increase refresh interval during bulk loads. Use dedicated hot/warm/cold architecture.</td>
                        <td>Query latency spikes from 50ms to 5s+ as queries must search hundreds of tiny segments. Eventually, the node runs out of file descriptors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Heap Pressure (GC Storms)</td>
                        <td>Large aggregations, many concurrent queries, or oversized fielddata caches exhaust JVM heap</td>
                        <td>Limit aggregation cardinality. Use doc values (off-heap) instead of fielddata (on-heap). Set circuit breakers (max 40% heap for requests).</td>
                        <td>Full GC pauses of 30+ seconds. Node becomes unresponsive. Master marks it as failed and starts shard recovery — which adds MORE heap pressure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Shard</td>
                        <td>Uneven data distribution or a popular search term concentrated in one shard</td>
                        <td>Use hash-based routing for even distribution. Add replicas for read-heavy shards. Reindex with more shards to spread load.</td>
                        <td>One node at 100% CPU while others idle at 10%. P99 latency dominated by the slowest shard (scatter-gather is only as fast as the slowest participant).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Slow Query Cascades</td>
                        <td>A wildcard query like &quot;*distributed*&quot; expands to millions of terms, consuming all query threads</td>
                        <td>Set max_clause_count limit. Reject leading wildcards. Use query timeout. Implement query cost estimation and reject expensive queries before execution.</td>
                        <td>All query threads blocked by one expensive query. Every subsequent query queues and eventually times out. System appears completely unresponsive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cluster State Bloat</td>
                        <td>Too many indexes or shards (e.g., one index per user). Cluster state (metadata about all indexes/shards) grows to hundreds of MB.</td>
                        <td>Limit total shards to under 1000 per node. Use index templates and ILM. Consolidate small indexes.</td>
                        <td>Master node spends all its time publishing cluster state updates. New nodes cannot join the cluster because state transfer times out.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Saturation on Fetch Phase</td>
                        <td>Queries with large result sizes or highlight fields transfer significant data from data nodes to coordinator</td>
                        <td>Limit <code>_source</code> fields returned. Use source filtering. Paginate with search_after instead of deep from/size.</td>
                        <td>Coordinator node network bandwidth saturated. All queries slow down, not just the offending one.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#x1F3AF;</span>
                  <div className="note__content">
                    <strong>Interview Gold: Proactive Bottleneck Discussion</strong>
                    Say: &quot;The most common production issue with search engines is segment merge storms during
                    peak indexing. Here is how I would monitor and mitigate it...&quot; This signals that you have
                    operated search infrastructure, not just designed it on a whiteboard.
                    Use <TechTooltip techId="prometheus">Prometheus</TechTooltip> to track merge rates and{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards showing segment counts
                    per shard over time.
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
                  <span className="content-section__title-icon">&#x2696;&#xFE0F;</span>
                  Trade-offs and Key Decisions
                </h2>
                <p>
                  Every architectural decision in a search engine involves a trade-off. The mark of a senior
                  engineer is articulating <strong>what you gain, what you give up, and why the trade-off
                  is acceptable</strong> for the specific use case.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&apos;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Immutable segments</td>
                        <td>Lock-free reads, simple concurrency, crash recovery</td>
                        <td>Write amplification from merges (10-15x). Deletes leave dead space until merge.</td>
                        <td>Search is read-heavy (50K QPS reads vs 100K/s writes). Optimizing reads at the cost of writes is the right trade-off. Merges run in background without blocking queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Near-real-time (1s refresh)</td>
                        <td>Documents searchable within 1 second of indexing</td>
                        <td>Creates a new segment every second — merge pressure, more file handles</td>
                        <td>Users expect near-instant searchability. The alternative (batch indexing every hour) is unacceptable for interactive use cases. Merge policies handle the segment proliferation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shard-local BM25 scoring</td>
                        <td>No pre-query coordination phase — lower latency</td>
                        <td>Slightly inconsistent scoring across shards (different local IDF values)</td>
                        <td>With evenly distributed data and 5+ shards, the IDF error is less than 1%. DFS mode (global stats) is available when precision matters but adds 5-10ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Denormalized storage (stored fields + doc values + inverted index)</td>
                        <td>Each access pattern has an optimized data structure</td>
                        <td>3-4x storage overhead: the same data is stored multiple times in different formats</td>
                        <td>Storage is cheap ($0.10/GB/month on SSD). Query latency is expensive (user abandonment). Storing data in multiple formats lets each query type use the optimal structure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scatter-gather over all shards</td>
                        <td>Correct results — every shard is queried, no data missed</td>
                        <td>Query latency = max(shard latencies) + merge time. One slow shard slows everything.</td>
                        <td>Custom routing can target specific shards for known access patterns (e.g., per-tenant). For general search, completeness is more important than avoiding the slowest-shard problem. Replicas provide redundancy against slow shards.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stemming enabled by default</td>
                        <td>Higher recall — &quot;running&quot; matches &quot;run&quot;, &quot;runs&quot;, &quot;runner&quot;</td>
                        <td>Lower precision — &quot;universal&quot; might match &quot;university&quot; due to over-stemming</td>
                        <td>For most search use cases, missing relevant results (low recall) is worse than including some irrelevant ones (low precision). Users can refine with additional terms. For exact-match fields (IDs, codes), stemming is disabled per-field.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single master node for coordination</td>
                        <td>Simple cluster state management, strong consistency for metadata</td>
                        <td>Master is a potential single point of failure</td>
                        <td>Dedicated master-eligible nodes (3 minimum) with automatic leader election via Raft consensus. Failover takes 10-30 seconds. Master failure does not affect in-flight queries — only cluster state changes (shard rebalancing) are paused.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#x26A0;&#xFE0F;</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Search Engines</strong>
                    <br />
                    A search engine is an <strong>AP system</strong> for reads: during a network partition,
                    each partition continues serving queries from its local replicas (availability), but some
                    results may be stale or incomplete (consistency is relaxed). For writes, it is closer to{' '}
                    <strong>CP</strong>: a document write must reach the primary shard and at least one replica
                    (configurable) before being acknowledged. If the primary shard is unreachable, writes to that
                    shard fail (availability is sacrificed for consistency).
                    <br /><br />
                    This asymmetry is intentional: it is better for a search query to return slightly stale
                    results than to be unavailable. But it is unacceptable for a write to succeed and then
                    lose the data.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling Strategies
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '&#x2696;&#xFE0F;',
                      title: 'Horizontal Shard Scaling',
                      desc: 'Add more shards to distribute data and query load. Each shard is an independent Lucene index that can be placed on any node. However, shard count is fixed at index creation — to reshard, you must reindex into a new index with more shards.',
                    },
                    {
                      icon: '&#x1F4CB;',
                      title: 'Read Replica Scaling',
                      desc: 'Add replicas to increase query throughput. With 2 replicas per shard, search capacity triples. Replicas also provide fault tolerance. Adding replicas is dynamic — no reindexing needed.',
                    },
                    {
                      icon: '&#x1F321;&#xFE0F;',
                      title: 'Hot-Warm-Cold Architecture',
                      desc: 'Recent data on fast SSD nodes (hot tier), older data on HDD nodes (warm tier), archived data on object storage (cold tier). Reduces cost by 5-10x for time-series data where recent data is queried most.',
                    },
                    {
                      icon: '&#x1F504;',
                      title: 'Index Lifecycle Management',
                      desc: 'Automatically roll over indexes (create new index when size or age threshold reached), transition between tiers, and delete old indexes. Essential for log analytics where data has a retention period.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#x1F4DA;</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>&quot;Elasticsearch: The Definitive Guide&quot; by Clinton Gormley and Zachary Tong (O&apos;Reilly) — Comprehensive coverage of indexing, search, and aggregations</li>
                  <li><span>2.</span>&quot;Introduction to Information Retrieval&quot; by Manning, Raghavan, and Schutze (Cambridge) — The academic foundation: inverted indexes, scoring, and evaluation</li>
                  <li><span>3.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann (O&apos;Reilly) — Chapter 3 on storage engines and indexing structures</li>
                  <li><span>4.</span>Apache Lucene Architecture Documentation — The underlying search library that powers Elasticsearch, Solr, and many other search engines</li>
                  <li><span>5.</span>&quot;The BM25 Weighting Scheme&quot; — Original paper by Robertson and Walker on probabilistic relevance ranking</li>
                  <li><span>6.</span>Elasticsearch Engineering Blog — Deep dives on segment merging, cluster coordination, and performance tuning</li>
                  <li><span>7.</span>&quot;System Design Interview Vol. 2&quot; by Alex Xu — Chapter on search autocomplete and type-ahead systems</li>
                  <li><span>8.</span>&quot;Relevant Search&quot; by Doug Turnbull and John Berryman (Manning) — Practical guide to search relevance tuning</li>
                  <li><span>9.</span>&quot;Lucene in Action&quot; by McCandless, Hatcher, and Gospodnetic — In-depth coverage of Lucene internals including FST, skip lists, and codec architecture</li>
                  <li><span>10.</span>Algolia Engineering Blog — Alternative search engine architecture: in-memory indexes, typo tolerance, and instant search at scale</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '&#x1F50D;' },
                    { id: 'kafka', name: 'Kafka', icon: '&#x1F4E8;' },
                    { id: 'redis', name: 'Redis', icon: '&#x26A1;' },
                    { id: 'cassandra', name: 'Cassandra', icon: '&#x1F441;&#xFE0F;' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '&#x1F418;' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '&#x2699;&#xFE0F;' },
                    { id: 'prometheus', name: 'Prometheus', icon: '&#x1F4CA;' },
                    { id: 'grafana', name: 'Grafana', icon: '&#x1F4C8;' },
                    { id: 's3', name: 'S3 (Cold Storage)', icon: '&#x1FAA3;' },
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

export default SearchEngine;
