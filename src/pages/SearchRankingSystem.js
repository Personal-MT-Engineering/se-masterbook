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
  { id: 'query-understanding', label: 'Query Understanding' },
  { id: 'retrieval', label: 'Retrieval Stage' },
  { id: 'ranking-models', label: 'Ranking Models' },
  { id: 'indexing-pipeline', label: 'Indexing Pipeline' },
  { id: 'semantic-search', label: 'Semantic Search & Embeddings' },
  { id: 'click-models', label: 'Click Models & Feedback' },
  { id: 'caching', label: 'Caching Strategies' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SearchRankingSystem() {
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
            <h1 className="problem-detail__title">Design a Search Ranking System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 65 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Microsoft, Amazon, Meta</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API Design</span>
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
                    <span className="summary-box__item-value">Design a web-scale search ranking system that returns relevant results in milliseconds</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">8.5B queries/day, 100B+ indexed documents, &lt;200ms end-to-end</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Multi-stage ranking, query understanding, index freshness, relevance quality</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Inverted Index, Transformers, Vector Search, Feature Store, Kafka, Redis</span>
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
                  Search is the gateway to the world's information. Google alone processes over{' '}
                  <strong>8.5 billion queries per day</strong> — approximately 99,000 queries per second.
                  Every one of those queries must return the most relevant results from an index of over{' '}
                  <strong>100 billion web pages</strong>, and it must do so in under 200 milliseconds.
                  A 100ms increase in latency reduces search revenue by 1%, which at Google's scale translates
                  to billions of dollars annually.
                </p>
                <p>
                  But search is not just about speed — it is fundamentally about <strong>understanding intent</strong>.
                  When a user types "jaguar," do they mean the animal, the car, or the macOS version?
                  When they type "best resturant near me," the system must correct the spelling, understand the
                  local intent, determine what "best" means for this specific user, and return results
                  personalized to their location, preferences, and history — all within 200ms.
                </p>
                <p>
                  Designing a search ranking system is one of the most challenging system design problems
                  because it spans <strong>information retrieval, machine learning, distributed systems,
                  and data engineering</strong>. It tests your ability to reason about trade-offs across
                  all four dimensions simultaneously.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When asked "Design a Search Ranking System," immediately clarify the scope. Is this
                    web search (Google), e-commerce search (Amazon), enterprise search (Elasticsearch), or
                    social search (Twitter)? Each has different ranking signals and constraints. This guide
                    focuses on web-scale search, but the multi-stage ranking architecture applies universally.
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
                  mental model for reasoning about a search ranking system, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose Search into Core Stages
                </h3>
                <p>
                  Before thinking about servers or databases, ask: <strong>what does a search system actually
                  do?</strong> Strip it down to fundamental operations. A search system, at its core, does
                  four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Understand:</strong> Parse and interpret the user's query (spell check, intent classification, entity extraction).</li>
                  <li><strong>Retrieve:</strong> Find candidate documents from an index of billions (inverted index lookup, semantic matching).</li>
                  <li><strong>Rank:</strong> Order candidates by relevance using ML models (lightweight L1, deep neural L2).</li>
                  <li><strong>Present:</strong> Generate snippets, apply business rules, and return formatted results.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>funnel shape</strong> of search: 100 billion documents
                  are narrowed to ~10,000 candidates by retrieval, then to ~1,000 by L1 ranking, then to ~10
                  by L2 ranking. Each stage trades off computational cost for relevance quality. This funnel
                  is the single most important structural insight for the entire design.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When a candidate starts with "Search is a multi-stage funnel where each stage trades compute
                    for relevance quality," the interviewer knows this person understands the fundamental
                    architecture — not just the technology buzzwords.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all stages are equally hard. Rank them by complexity to know where to focus:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2 Deep Ranking</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must score 1,000 documents with a deep neural network in &lt;50ms. Each document requires 100+ features. Running BERT inference for 1,000 docs at 99K QPS means 99 million neural network forward passes per second.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retrieval at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must find the best 10,000 candidates from 100B documents in &lt;20ms. The inverted index alone is ~100TB. Must be partitioned across thousands of machines and queried in parallel.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Understanding</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must handle typos, ambiguity, multiple languages, and implicit intent in &lt;10ms. Spell correction requires a language model; intent classification requires an ML model. Both must be extremely fast.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indexing Pipeline</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must continuously crawl and index billions of pages while maintaining freshness. Breaking news should appear in results within minutes. The index must be consistent across thousands of serving nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snippet Generation</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Extract and highlight relevant text from documents. Important for UX but technically simpler — extractive summarization with query-term highlighting.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The ranking stage is the hardest problem. This is where 50% of your
                  design effort should go. An interviewer will probe how you handle the compute-latency trade-off
                  in multi-stage ranking.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~99K QPS</strong> — Each query triggers retrieval + two ranking stages. A single
                    machine handles ~100 queries/sec for ranking. We need ~1,000 ranking machines just for L2.
                    This rules out running a single large model per query.
                  </li>
                  <li>
                    <strong>100B documents, ~100TB index</strong> — No single machine has 100TB of RAM. The index
                    must be partitioned across thousands of machines using{' '}
                    <TechTooltip techId="database-sharding">sharding</TechTooltip>.
                  </li>
                  <li>
                    <strong>&lt;200ms end-to-end latency</strong> — Budget: 10ms query understanding, 20ms retrieval,
                    10ms L1 ranking, 50ms L2 ranking, 10ms blending, 100ms network overhead. Every component must
                    be ruthlessly optimized.
                  </li>
                  <li>
                    <strong>Global users across every timezone</strong> — Latency requirements (&lt;200ms) mean queries
                    must be served from the nearest data center. The full index must be replicated in each region.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a
                    multi-stage ranking funnel not because it is elegant, but because running a deep neural
                    network on 100B documents per query would take 3 years of compute time. The funnel is
                    a mathematical necessity imposed by the gap between index size and latency budget.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we reason about the serving architecture:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic Query Engine</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Retrieval needs CPU-optimized machines with large SSDs. Ranking needs GPU clusters. Combining them wastes expensive GPUs on index I/O and wastes fast SSDs on matrix multiplication. Different compute profiles require different hardware.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline of Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each stage (query understanding, retrieval, L1 ranking, L2 ranking, blending) is a separate service with independent scaling. Retrieval can scale to 5,000 shards while L2 ranking scales GPU nodes independently. Services communicate via low-latency gRPC.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless / Lambda</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Cold start latency (100-500ms) alone exceeds the entire latency budget. The index must be resident in memory or on fast SSDs — serverless functions cannot hold persistent state.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The pipeline-of-microservices pattern is chosen because each stage
                  has fundamentally different compute requirements. Retrieval is I/O-bound (reading from the inverted
                  index), L1 ranking is CPU-bound (lightweight feature scoring), and L2 ranking is GPU-bound
                  (neural network inference). Coupling them would mean every machine needs both GPUs and large SSDs —
                  an enormous waste of resources.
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
                      desc: 'Draw the query flow from user to results. Identify the funnel stages, offline systems (indexing, training), and supporting infrastructure (feature store, caching).',
                    },
                    {
                      title: 'Deep-Dive the Ranking Pipeline',
                      desc: 'Zoom into L1 and L2 ranking. Define features, model architecture, and serving infrastructure. This is where you prove depth — the ranking model IS the search engine.',
                    },
                    {
                      title: 'Query Understanding Design',
                      desc: 'Design spell correction, intent classification, query expansion, and entity recognition. These pre-processing steps can improve relevance by 20-30% before ranking even begins.',
                    },
                    {
                      title: 'Indexing and Data Pipeline',
                      desc: 'Design the offline system that crawls, processes, and indexes documents. Without fresh, high-quality indexes, even the best ranking model produces stale results.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can the GPU cluster handle 99K QPS of L2 inference? Does the index fit across the shard fleet? Numbers catch wishful thinking.',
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
                    Many candidates jump to "use Elasticsearch" without understanding why inverted indexes work,
                    why multi-stage ranking is necessary, or how query understanding improves relevance. Elasticsearch
                    is a tool — the design is about the reasoning behind when and why each component exists.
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
                  Before diving into the design, let's define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Process text queries and return ranked results</li>
                      <li>Spell correction and query suggestions</li>
                      <li>Autocomplete with type-ahead suggestions</li>
                      <li>Snippet generation with query term highlighting</li>
                      <li>Faceted search (filter by date, type, region, language)</li>
                      <li>Support for image, video, and news vertical results</li>
                      <li>Personalized ranking based on user history and context</li>
                      <li>Safe search and content filtering</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end latency &lt;200ms at p99</li>
                      <li>High relevance quality (NDCG@10 &gt; 0.7)</li>
                      <li>Index freshness: breaking news within 2 minutes</li>
                      <li>99.99% availability (52 minutes downtime/year max)</li>
                      <li>Support 100K+ queries per second globally</li>
                      <li>Graceful degradation under load spikes</li>
                      <li>Horizontal scalability for index growth</li>
                      <li>Multi-language support (100+ languages)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"&lt;200ms end-to-end latency"</strong> — This single constraint eliminates entire
                    categories of approaches. You cannot run a large language model to re-rank every result.
                    You cannot make synchronous calls to a dozen microservices in sequence. The latency budget
                    forces the multi-stage funnel: cheap fast filters first, expensive slow models last and
                    only on a small candidate set.
                    <br /><br />
                    <strong>"Index freshness within 2 minutes"</strong> — This means we cannot rely on batch
                    re-indexing alone. We need a real-time indexing pipeline running in parallel with the batch
                    system. Fresh documents must be queryable within minutes of being crawled, which requires
                    a streaming architecture alongside the batch index builder.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core search serving and ranking pipeline. We will not
                    cover the web crawler in detail (that is a separate design problem), but we will cover how
                    crawled documents flow into the indexing pipeline and become queryable.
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
                    <div className="estimation-card__value">8.5B</div>
                    <div className="estimation-card__label">Queries / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~99K</div>
                    <div className="estimation-card__label">Queries / Sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100B+</div>
                    <div className="estimation-card__label">Indexed Pages</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;200ms</div>
                    <div className="estimation-card__label">Latency Target</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average QPS</td>
                        <td>8.5B / 86,400s</td>
                        <td><code>~99,000</code></td>
                        <td>A single server handles ~100 QPS for ranking. Need ~1,000 ranking nodes minimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>99K x 3 (peak factor)</td>
                        <td><code>~300,000</code></td>
                        <td>Must auto-scale. During major events (elections, disasters), QPS triples. Pre-provisioning for peak wastes resources at off-peak.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Size (Inverted)</td>
                        <td>100B docs x ~1KB avg posting list</td>
                        <td><code>~100 TB</code></td>
                        <td>No single machine holds 100TB in memory. Must shard across thousands of machines. Each shard serves a subset of the index.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Document Store</td>
                        <td>100B docs x ~50KB avg doc</td>
                        <td><code>~5 PB</code></td>
                        <td>Stored on distributed storage. Only accessed during indexing and snippet generation, not on the hot query path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Index</td>
                        <td>100B docs x 768 dims x 4 bytes</td>
                        <td><code>~300 TB</code></td>
                        <td>Too large for a single vector DB cluster. Must shard and use quantization (reduce to 1 byte/dim = 75TB). Even then, requires dedicated GPU-accelerated serving.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2 Ranking Compute</td>
                        <td>99K QPS x 1,000 docs x 0.05ms/doc</td>
                        <td><code>~5M ms/sec of GPU time</code></td>
                        <td>Batched GPU inference is mandatory. An A100 GPU processes ~5,000 BERT inferences/sec. Need ~200 A100 GPUs minimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Bandwidth</td>
                        <td>8.5B queries x 50KB avg response</td>
                        <td><code>~425 TB/day</code></td>
                        <td>Substantial but manageable with CDN caching for popular queries (top 10K queries cover ~30% of traffic).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Funnel is a Mathematical Necessity</strong>
                    Running the L2 neural ranker on all 100B documents would require 100B x 0.05ms = 5 billion
                    milliseconds of GPU time per query — roughly <strong>58 days</strong>. The retrieval stage
                    reduces 100B to 10K candidates (10,000,000x reduction). L1 reduces 10K to 1K (10x). Only then
                    can L2 process 1K documents in ~50ms using batched GPU inference. The funnel is not a design
                    choice — it is a physical constraint imposed by the compute-latency budget.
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
                      title: 'Why an Inverted Index?',
                      desc: 'Constraint: Must find all documents containing a term from 100B documents in <20ms. A naive scan of 100B documents would take hours. An inverted index maps each term to a sorted list of document IDs (posting list). Looking up "machine learning" becomes two list intersections — O(n+m) where n and m are posting list lengths, typically completed in 1-5ms. This is the same reason a book\'s index exists: it is faster to look up "democracy → pages 42, 87, 156" than to scan every page.',
                    },
                    {
                      title: 'Why Multi-Stage Ranking (not a Single Model)?',
                      desc: 'Constraint: Must rank 100B documents per query in <200ms. No single model can score 100B documents fast enough. The solution is a cascade: Retrieval (BM25 + vector search) reduces 100B → 10K in 20ms using simple scoring. L1 (lightweight model with 50 features) reduces 10K → 1K in 10ms. L2 (deep neural model with 500+ features) ranks 1K → final ordering in 50ms. Each stage acts as a filter, only passing the most promising candidates to the more expensive next stage. This is identical to how a hiring funnel works: resume screen → phone screen → onsite.',
                    },
                    {
                      title: 'Why a Query Understanding Layer?',
                      desc: 'Constraint: Users type ambiguous, misspelled, implicit queries. Without query understanding, "appel stock price" matches zero documents (misspelling). With spell correction, it becomes "apple stock price" and matches perfectly. Query understanding can improve retrieval recall by 20-30% — a larger improvement than any ranking model upgrade. It is the highest ROI component in the entire system. It includes: spell correction (edit distance + language model), query expansion (add synonyms and related terms), intent classification (navigational vs. informational vs. transactional), and entity recognition (identify "Apple" as a company, not a fruit).',
                    },
                    {
                      title: 'Why a Caching Layer?',
                      desc: 'Constraint: 99K QPS, <200ms latency, and query distribution follows Zipf\'s law (top 1% of queries account for ~30% of traffic). "weather," "facebook," "youtube" are searched millions of times daily. Computing ranking for these from scratch every time wastes GPU cycles. A Redis query cache stores (query → result) for popular queries with a 5-minute TTL. Cache hit rate of 30-40% reduces effective QPS to 60K, cutting GPU costs by 40%. The TTL ensures results stay fresh while absorbing the most repetitive traffic.',
                    },
                    {
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: The L2 ranker uses 500+ features per document (PageRank, click-through rate, freshness, domain authority, content quality score). Computing these at query time for 1,000 documents would add 100ms+ latency. A feature store pre-computes and caches features offline, serving them with <5ms latency at query time. It also ensures training-serving consistency — the exact same feature values used during model training are served during inference, preventing training-serving skew that silently degrades model quality.',
                    },
                    {
                      title: 'Why Both Lexical AND Semantic Retrieval?',
                      desc: 'Constraint: Lexical search (BM25/inverted index) finds documents with exact term matches but misses semantic matches. "How to fix a flat tire" would miss a document titled "Changing a punctured tyre" — different words, same meaning. Semantic search (vector similarity) captures meaning but misses exact keyword matches and struggles with rare terms. Combining both gives the best of both worlds: lexical handles precise queries ("error code 0x80070005") and semantic handles conceptual queries ("how to feel less tired at work"). Google reported that adding semantic retrieval alongside lexical improved relevance by 10-15%.',
                    },
                    {
                      title: 'Why a Click Feedback Loop?',
                      desc: 'Constraint: Relevance is subjective and changes over time. Editorial judgments cannot scale to 100B documents. User clicks provide implicit relevance signals at scale: if users consistently click result #3 and skip results #1 and #2, the ranking model is wrong and should learn from this. Click data is the largest training signal for search ranking models — Google processes billions of click events daily to continuously retrain models. Without this feedback loop, the ranking model is static and degrades as content and user behavior evolve.',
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
                    Notice that we did not start with "let's use BERT" or "let's use an inverted index." We
                    started with constraints (latency, index size, query volume) and derived each component.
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
                  Now that we have justified every component, let's see how they connect. The system follows
                  a pipeline-of-<TechTooltip techId="microservices">microservices</TechTooltip> architecture
                  with a clear separation between the <strong>online serving path</strong> (query-time) and
                  the <strong>offline data path</strong> (indexing, training, feature computation).
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 680" style={{ width: '100%', maxWidth: 1000, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Search Ranking System — High-Level Architecture</text>

                    {/* User Query */}
                    <rect x="400" y="50" width="200" height="40" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="500" y="75" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">User Query</text>

                    {/* Arrow down */}
                    <line x1="500" y1="90" x2="500" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Load Balancer + API Gateway */}
                    <rect x="350" y="110" width="300" height="36" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="500" y="133" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="600">Load Balancer + API Gateway</text>

                    {/* Arrow down */}
                    <line x1="500" y1="146" x2="500" y2="166" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Query Understanding */}
                    <rect x="370" y="166" width="260" height="40" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="500" y="190" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Query Understanding Service</text>
                    <text x="500" y="202" textAnchor="middle" fill="#94a3b8" fontSize="9">Spell Check | Intent | Expansion | NER</text>

                    {/* Arrow down */}
                    <line x1="500" y1="206" x2="500" y2="226" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Retrieval - two branches */}
                    <rect x="220" y="226" width="220" height="40" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="330" y="250" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Lexical Retrieval (BM25)</text>

                    <rect x="560" y="226" width="220" height="40" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="670" y="250" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Semantic Retrieval (ANN)</text>

                    {/* Arrows from QU to both retrieval */}
                    <line x1="440" y1="206" x2="330" y2="226" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="560" y1="206" x2="670" y2="226" stroke="#60a5fa" strokeWidth="1.5" />

                    {/* Merge arrow */}
                    <line x1="330" y1="266" x2="500" y2="290" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="670" y1="266" x2="500" y2="290" stroke="#60a5fa" strokeWidth="1.5" />

                    {/* Candidate Merge */}
                    <rect x="380" y="290" width="240" height="36" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="500" y="312" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Candidate Merging (~10K docs)</text>

                    {/* Arrow down */}
                    <line x1="500" y1="326" x2="500" y2="346" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* L1 Ranking */}
                    <rect x="370" y="346" width="260" height="40" rx="8" fill="#1e293b" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="500" y="366" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="600">L1 Ranking (Lightweight)</text>
                    <text x="500" y="380" textAnchor="middle" fill="#94a3b8" fontSize="9">GBDT / Small NN — 50 features — 10K to 1K</text>

                    {/* Arrow down */}
                    <line x1="500" y1="386" x2="500" y2="406" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* L2 Ranking */}
                    <rect x="370" y="406" width="260" height="40" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="500" y="426" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">L2 Ranking (Deep Neural)</text>
                    <text x="500" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Transformer / Cross-Encoder — 500+ features — 1K to Top 10</text>

                    {/* Feature Store connection to L1 and L2 */}
                    <rect x="720" y="346" width="160" height="100" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="800" y="380" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="600">Feature Store</text>
                    <text x="800" y="395" textAnchor="middle" fill="#94a3b8" fontSize="9">PageRank, CTR,</text>
                    <text x="800" y="407" textAnchor="middle" fill="#94a3b8" fontSize="9">Quality, Freshness</text>
                    <text x="800" y="419" textAnchor="middle" fill="#94a3b8" fontSize="9">Doc Embeddings</text>
                    <text x="800" y="431" textAnchor="middle" fill="#94a3b8" fontSize="9">User Features</text>

                    <line x1="720" y1="370" x2="630" y2="370" stroke="#06b6d4" strokeWidth="1.2" strokeDasharray="4,3" />
                    <line x1="720" y1="420" x2="630" y2="420" stroke="#06b6d4" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Arrow down */}
                    <line x1="500" y1="446" x2="500" y2="466" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Blending & Presentation */}
                    <rect x="370" y="466" width="260" height="40" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="500" y="486" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Blending & Presentation</text>
                    <text x="500" y="500" textAnchor="middle" fill="#94a3b8" fontSize="9">Snippets | Verticals | Dedup | Safe Search</text>

                    {/* Arrow down */}
                    <line x1="500" y1="506" x2="500" y2="526" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Search Results */}
                    <rect x="400" y="526" width="200" height="40" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="500" y="551" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">Search Results (Top 10)</text>

                    {/* Cache - side connection */}
                    <rect x="60" y="110" width="160" height="70" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="140" y="138" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Query Cache</text>
                    <text x="140" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9">(Redis)</text>
                    <text x="140" y="170" textAnchor="middle" fill="#94a3b8" fontSize="9">30-40% hit rate</text>

                    <line x1="220" y1="145" x2="350" y2="128" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Offline Systems */}
                    <rect x="60" y="520" width="250" height="140" rx="8" fill="rgba(30, 41, 59, 0.8)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="185" y="545" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700">Offline Systems</text>
                    <text x="185" y="570" textAnchor="middle" fill="#94a3b8" fontSize="10">Indexing Pipeline (Kafka + Spark)</text>
                    <text x="185" y="588" textAnchor="middle" fill="#94a3b8" fontSize="10">Embedding Generation (GPU Cluster)</text>
                    <text x="185" y="606" textAnchor="middle" fill="#94a3b8" fontSize="10">Feature Computation</text>
                    <text x="185" y="624" textAnchor="middle" fill="#94a3b8" fontSize="10">Click Log Processing</text>
                    <text x="185" y="642" textAnchor="middle" fill="#94a3b8" fontSize="10">Model Training (LTR)</text>

                    {/* Inverted Index Store */}
                    <rect x="60" y="290" width="140" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="130" y="316" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Inverted Index</text>
                    <text x="130" y="332" textAnchor="middle" fill="#94a3b8" fontSize="9">(Sharded, ~100TB)</text>

                    <line x1="200" y1="310" x2="220" y2="246" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Vector Index Store */}
                    <rect x="780" y="226" width="140" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="850" y="252" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Vector Index</text>
                    <text x="850" y="268" textAnchor="middle" fill="#94a3b8" fontSize="9">(ANN, ~75TB quantized)</text>

                    <line x1="780" y1="246" x2="780" y2="246" stroke="#f59e0b" strokeWidth="1.2" />

                    {/* Click Logging */}
                    <rect x="700" y="530" width="200" height="60" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="800" y="555" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Click Logging</text>
                    <text x="800" y="572" textAnchor="middle" fill="#94a3b8" fontSize="9">User interactions to Kafka to Training</text>

                    <line x1="600" y1="546" x2="700" y2="546" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="4,3" />

                    {/* Arrow marker definition */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Edge Layer (Load Balancer + API Gateway + Cache)',
                      desc: <>The <TechTooltip techId="load-balancer">load balancer</TechTooltip> distributes queries across query understanding service instances. The <TechTooltip techId="api-gateway">API gateway</TechTooltip> handles authentication, rate limiting, and routing. The <TechTooltip techId="redis">Redis query cache</TechTooltip> intercepts repeated queries (30-40% of all traffic) and returns cached results in &lt;5ms. Why three components? Because the cache saves 40% of compute, the LB ensures availability, and the gateway prevents abuse — each solves a different problem.</>,
                    },
                    {
                      title: 'Query Understanding Service',
                      desc: 'Transforms the raw query into a structured, enriched query representation. Outputs: corrected query text, intent classification, extracted entities, expanded terms, and query embedding vector. This service runs CPU-only models (no GPU needed) optimized for <10ms latency. Why a separate service? Because query understanding is shared across all retrieval backends and must evolve independently of the ranking models.',
                    },
                    {
                      title: 'Retrieval Layer (Lexical + Semantic)',
                      desc: <>Two parallel retrieval paths: BM25 over the inverted index (lexical) and approximate nearest neighbor search over the <TechTooltip techId="vector-database">vector index</TechTooltip> (semantic). Results are merged and deduplicated. Why parallel? Because sequential would double latency. The two systems are complementary — lexical excels at precise keyword queries, semantic excels at conceptual queries. Running both and merging gives higher recall than either alone.</>,
                    },
                    {
                      title: 'Ranking Layer (L1 + L2)',
                      desc: <>L1 runs on CPU using a gradient-boosted decision tree (GBDT) with 50 pre-computed features. L2 runs on a <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> using a <TechTooltip techId="transformer">Transformer</TechTooltip>-based cross-encoder with 500+ features from the <TechTooltip techId="feature-store">feature store</TechTooltip>. L2 is the most expensive component but provides the highest relevance lift. Why two stages? Because running L2 on 10K docs would take 500ms (too slow). L1 reduces to 1K docs, making L2 feasible within the latency budget.</>,
                    },
                    {
                      title: 'Blending and Presentation',
                      desc: 'Merges results from different verticals (web, images, news, video), applies business rules (safe search, diversity), generates snippets, and formats the final response. This is where the "10 blue links" become a rich results page. Why a separate stage? Because blending logic changes frequently (new verticals, policy changes) and should not be coupled with the ranking models.',
                    },
                    {
                      title: 'Offline Systems (Indexing, Training, Features)',
                      desc: <>The offline path processes crawled documents through the indexing pipeline (tokenization, index building) via <TechTooltip techId="kafka">Kafka</TechTooltip> streams. The <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> generates <TechTooltip techId="embedding-model">embeddings</TechTooltip> for semantic search. Click logs are processed to generate training data for ranking models. Feature pipelines compute document-level features (PageRank, quality scores) and push them to the <TechTooltip techId="feature-store">feature store</TechTooltip>. All offline — none of this is on the query-time critical path.</>,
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

          {/* ============ QUERY UNDERSTANDING ============ */}
          <section id="query-understanding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Understanding
                </h2>
                <p>
                  Query understanding is the highest-ROI component in a search system. Google's research
                  shows that <strong>improving query interpretation lifts relevance more than improving
                  the ranking model</strong>. A perfect ranking model cannot help if the retrieval stage
                  fetches the wrong candidates due to a misspelled or misunderstood query.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Query Understanding Matters (Concrete Example)
                </h3>
                <p>
                  Consider the query <code>"python windows install"</code>. Without query understanding, the
                  retrieval stage might match documents about pythons (snakes) near windows (glass panes) in
                  some installation context. With query understanding:
                </p>
                <ul className="inline-list">
                  <li><strong>Intent classification:</strong> Technical/programming intent (not zoological).</li>
                  <li><strong>Entity recognition:</strong> "Python" = programming language, "Windows" = operating system.</li>
                  <li><strong>Query expansion:</strong> Add "Python 3", "pip install", "Windows 10/11" to retrieval terms.</li>
                  <li><strong>Result:</strong> Retrieval fetches Python installation guides for Windows OS — exactly what the user wanted.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Components of Query Understanding
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Technique</th>
                        <th>Latency Budget</th>
                        <th>Why It Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spell Correction</td>
                        <td>Edit distance + n-gram language model + neural spell checker</td>
                        <td>&lt;3ms</td>
                        <td>~10-15% of queries contain typos. A misspelled query returns zero results, destroying the user experience. Noisy channel model: P(correction|typo) = P(typo|correction) * P(correction).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Expansion</td>
                        <td>Synonym injection, pseudo-relevance feedback, knowledge graph</td>
                        <td>&lt;2ms</td>
                        <td>Users use different vocabulary than documents. "Cheap flights" should also match "affordable airfare" and "budget airlines." Expansion bridges the vocabulary gap between queries and documents.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intent Classification</td>
                        <td>Multi-class classifier (navigational, informational, transactional, local)</td>
                        <td>&lt;2ms</td>
                        <td>"Facebook" is navigational (user wants facebook.com). "How does Facebook work" is informational. "Buy Facebook stock" is transactional. Each intent type triggers different ranking strategies and SERP layouts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Recognition</td>
                        <td>Named entity recognition (NER) + knowledge graph linking</td>
                        <td>&lt;3ms</td>
                        <td>"Apple stock" — is "Apple" a fruit or company? NER links to the knowledge graph entity (Apple Inc., AAPL). This disambiguates the query and enables knowledge panel display (stock price, company info).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Embedding</td>
                        <td>Distilled BERT model (6 layers, 256 dims)</td>
                        <td>&lt;5ms</td>
                        <td>Converts the query text into a dense vector for semantic retrieval. A smaller, distilled model is used (not full BERT-large) because query encoding is on the critical path — every millisecond matters at 99K QPS.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Spell Correction: How It Works
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def spell_correct(query: str) -> str:
    """
    Noisy channel model for spell correction.

    P(correction | typo) ~ P(typo | correction) x P(correction)

    P(typo | correction): Edit distance model — how likely this
    typo was generated from the correction (keyboard proximity,
    common substitutions like 'ie' -> 'ei').

    P(correction): Language model — how likely this word/phrase
    appears in natural language. "apple" has high P, "appel" has
    near-zero P.
    """
    candidates = generate_candidates(query, max_edit_distance=2)
    scored = []
    for candidate in candidates:
        error_prob = edit_distance_model(query, candidate)
        language_prob = ngram_language_model(candidate)
        scored.append((candidate, error_prob * language_prob))
    return max(scored, key=lambda x: x[1])[0]

# Example:
# Input:  "machien lerning tutroial"
# Output: "machine learning tutorial"
# Candidates evaluated: ~50 per word, scored in <3ms total`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just Use a Transformer for Everything?</strong>
                    <br />
                    A large Transformer model could handle spell correction, intent, NER, and embedding in one
                    pass. But at 99K QPS with a 10ms budget, you need a model that completes inference in under
                    10ms on CPU. A full BERT-base model takes ~30ms on CPU for a single input. A distilled
                    6-layer model takes ~5ms. So we use specialized, lightweight models for each task in parallel
                    rather than one large model sequentially. This is another manifestation of the
                    compute-latency trade-off that governs the entire system.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RETRIEVAL STAGE ============ */}
          <section id="retrieval">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  Retrieval Stage
                </h2>
                <p>
                  The retrieval stage is the first major filter in the funnel. Its job is to reduce 100 billion
                  documents to approximately 10,000 candidates in under 20 milliseconds. Speed is paramount —
                  retrieval must be fast enough to leave headroom for the expensive ranking stages that follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Lexical Retrieval: The Inverted Index
                </h3>
                <p>
                  The inverted index is the foundational data structure of search. It maps every unique term
                  in the corpus to a sorted list of document IDs (posting list) that contain that term, along
                  with term frequency and position information.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Inverted Index Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Term            -> Posting List [DocID:TF:Positions...]
---------------------------------------------------
"machine"       -> [(doc_1, 3, [5,12,89]), (doc_7, 1, [42]), (doc_15, 2, [1,67]), ...]
"learning"      -> [(doc_1, 4, [6,13,45,90]), (doc_3, 1, [23]), (doc_15, 2, [2,68]), ...]
"tutorial"      -> [(doc_1, 1, [91]), (doc_22, 3, [1,15,80]), ...]

Query: "machine learning tutorial"
Step 1: Fetch posting lists for "machine", "learning", "tutorial"
Step 2: Intersect lists -> docs containing ALL terms: [doc_1, ...]
Step 3: Score using BM25:
  BM25(doc, query) = SUM( IDF(term) * (TF * (k1+1)) / (TF + k1 * (1 - b + b * |D|/avgDL)) )
  where: IDF = log((N - DF + 0.5) / (DF + 0.5))
         TF  = term frequency in document
         |D| = document length, avgDL = average doc length
         k1  = 1.2, b = 0.75 (tunable parameters)`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Why BM25 and not TF-IDF?</strong> BM25 has two critical improvements over raw TF-IDF:
                  (1) <strong>term frequency saturation</strong> — a document mentioning "machine" 100 times is not
                  100x more relevant than one mentioning it once; BM25 applies a logarithmic cap via the k1
                  parameter, and (2) <strong>document length normalization</strong> — a 10,000-word page mentioning
                  "machine" twice is less relevant than a 500-word page mentioning it twice; BM25 normalizes
                  via the b parameter.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Semantic Retrieval: Dense Vector Search
                </h3>
                <p>
                  Lexical retrieval misses semantic matches. The query "how to reduce stress" would not match
                  a document about "relaxation techniques for anxiety" because there is no term overlap. Semantic
                  retrieval solves this using <TechTooltip techId="embedding-model">embedding models</TechTooltip>{' '}
                  and <TechTooltip techId="vector-database">vector databases</TechTooltip>.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Semantic Retrieval Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Offline: Pre-compute document embeddings
for doc in all_documents:
    doc.embedding = encoder_model.encode(doc.title + " " + doc.body[:512])
    vector_index.add(doc.id, doc.embedding)  # Add to ANN index (HNSW)

# Online: Query-time retrieval
query_embedding = query_encoder.encode("how to reduce stress")  # 5ms
results = vector_index.search(
    query_embedding,
    k=5000,              # Top 5K nearest neighbors
    metric="cosine"      # Cosine similarity
)  # ~10ms using HNSW with ef_search=200

# Results include semantically similar docs even without term overlap:
# "relaxation techniques for anxiety" -> cosine_sim = 0.87
# "stress management meditation"     -> cosine_sim = 0.83
# "how to calm down quickly"         -> cosine_sim = 0.79`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Why We Need Both Lexical AND Semantic Retrieval
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Lexical (BM25)</th>
                        <th>Semantic (ANN)</th>
                        <th>Hybrid Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>"error code 0x80070005"</td>
                        <td style={{ color: '#10b981' }}>Excellent — exact string match</td>
                        <td style={{ color: '#ef4444' }}>Poor — embeddings collapse rare tokens</td>
                        <td>Lexical dominates, as it should</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>"how to feel less tired"</td>
                        <td style={{ color: '#f59e0b' }}>Moderate — misses "fatigue remedies"</td>
                        <td style={{ color: '#10b981' }}>Excellent — captures meaning</td>
                        <td>Semantic fills in what lexical misses</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>"best Italian restaurant NYC"</td>
                        <td style={{ color: '#10b981' }}>Good — matches "Italian restaurant"</td>
                        <td style={{ color: '#10b981' }}>Good — matches similar concepts</td>
                        <td>Union of both gives best coverage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>"python decorators explained"</td>
                        <td style={{ color: '#10b981' }}>Good — matches keywords</td>
                        <td style={{ color: '#10b981' }}>Excellent — also retrieves "function wrappers"</td>
                        <td>Semantic adds unique relevant results</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Merging Strategy</strong>
                    <br />
                    We use Reciprocal Rank Fusion (RRF) to merge lexical and semantic results:
                    <code> RRF_score(doc) = 1/(k + rank_lexical) + 1/(k + rank_semantic)</code> where k=60.
                    RRF is robust because it does not require score normalization between the two systems
                    (BM25 scores and cosine similarities are on different scales). A document ranked highly
                    by both systems gets a strong boost. A document ranked highly by only one still appears
                    but lower in the merged list.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RANKING MODELS ============ */}
          <section id="ranking-models">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Ranking Models
                </h2>
                <p>
                  The ranking stage is the brain of the search engine. It determines the final order of results
                  the user sees. The multi-stage design is a careful balance between computational cost and
                  relevance quality — each stage applies more expensive but more accurate scoring.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  L1: Lightweight Ranker (10K to 1K documents)
                </h3>
                <p>
                  L1 is the first ML-based ranking stage. It processes all ~10K candidates from retrieval
                  and must complete in under 10ms. This demands a model that is fast to evaluate — typically
                  a gradient-boosted decision tree (GBDT) like LambdaMART or a shallow neural network.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>L1 Feature Category</th>
                        <th>Examples</th>
                        <th>Why This Category Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query-Document Match</td>
                        <td>BM25 score, query term coverage, title match ratio</td>
                        <td>Basic relevance signal — does the document actually discuss the query topic?</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Quality</td>
                        <td>PageRank, domain authority, spam score, content length</td>
                        <td>Filters out low-quality results. A relevant but spammy page should rank below a relevant, authoritative one.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness</td>
                        <td>Document age, last modified date, crawl recency</td>
                        <td>For time-sensitive queries ("election results 2026"), freshness is critical. Stale results are irrelevant results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Click Signals</td>
                        <td>Historical CTR for query-document pair, dwell time average</td>
                        <td>If users consistently click and stay on a result, it is probably relevant. Click signals are the strongest feature in L1.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Similarity</td>
                        <td>Cosine similarity between query and document embeddings</td>
                        <td>Captures semantic relevance beyond keyword matching. Pre-computed offline, fetched from the feature store at query time.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (L1 Scoring)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# L1 uses LambdaMART (GBDT-based Learning to Rank)
# Trained on click data with position bias correction

def l1_score(query_features, doc_features, pair_features):
    """
    Score a single query-document pair with ~50 features.
    LambdaMART evaluates a tree ensemble — each tree is a
    series of if-else conditions, no matrix multiplication needed.
    Time per document: ~0.001ms (1 microsecond)
    Time for 10K docs: ~10ms total
    """
    features = concat(query_features, doc_features, pair_features)
    # features shape: [50] — query match, doc quality, freshness, CTR, etc.
    score = lambdamart_model.predict(features)
    return score

# After scoring all 10K candidates, return top 1K for L2
candidates_sorted = sorted(candidates, key=l1_score, reverse=True)
top_1000 = candidates_sorted[:1000]`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  L2: Deep Neural Ranker (1K to Top 10 results)
                </h3>
                <p>
                  L2 is the heavy hitter. It uses a <TechTooltip techId="transformer">Transformer</TechTooltip>-based
                  cross-encoder that jointly processes the query and document text, enabling deep semantic understanding
                  that L1 cannot achieve. L2 runs on{' '}
                  <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip> via{' '}
                  <TechTooltip techId="model-serving">model serving infrastructure</TechTooltip>.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>L1 (Lightweight)</th>
                        <th>L2 (Deep Neural)</th>
                        <th>Why Both Are Needed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Type</td>
                        <td>GBDT (LambdaMART)</td>
                        <td>Transformer Cross-Encoder</td>
                        <td>L1 is fast but cannot capture deep semantic interactions. L2 is slow but produces the highest quality ranking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Features</td>
                        <td>~50 pre-computed features</td>
                        <td>500+ features + raw text</td>
                        <td>L2 uses raw query-document text (via cross-attention) which captures nuances that pre-computed features miss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hardware</td>
                        <td>CPU</td>
                        <td>GPU (A100/H100)</td>
                        <td>Cross-encoders require matrix multiplication at scale — GPUs provide 100x speedup over CPUs for this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency per doc</td>
                        <td>~0.001ms</td>
                        <td>~0.05ms (batched)</td>
                        <td>50x slower per doc, but only scoring 1K docs (not 10K), so total time is acceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Input Docs</td>
                        <td>10,000</td>
                        <td>1,000</td>
                        <td>The 10x reduction by L1 makes L2 feasible within the latency budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NDCG@10 Lift</td>
                        <td>Baseline</td>
                        <td>+15-20% over L1</td>
                        <td>L2 provides the single largest relevance improvement in the entire pipeline.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Learning to Rank (LTR): How Ranking Models Are Trained
                </h3>
                <p>
                  Ranking models are trained using <strong>Learning to Rank</strong> approaches, which
                  optimize for ranking quality rather than classification accuracy or regression error.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>LTR Approach</th>
                        <th>Optimization Target</th>
                        <th>Used In</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pointwise</td>
                        <td>Predict relevance score per document</td>
                        <td>Simple regression models</td>
                        <td>Ignores relative ordering — treats ranking as independent scoring</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pairwise</td>
                        <td>Predict which of two documents is more relevant</td>
                        <td>RankNet, LambdaRank</td>
                        <td>Better than pointwise at ordering, but O(n^2) pairs per query</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Listwise</td>
                        <td>Optimize entire ranked list quality (NDCG directly)</td>
                        <td>LambdaMART, SoftRank</td>
                        <td>Best quality, most complex training. LambdaMART is the industry standard for L1.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight: Why Not One Big Model?</strong>
                    <br />
                    Candidates often ask: "Why not just run one big Transformer model on all documents?"
                    The answer is cost. Running a 12-layer BERT cross-encoder on 10K documents takes ~500ms
                    on a GPU. Running it on 100B documents is computationally impossible. The multi-stage funnel
                    is not about preference — it is about physics. You <em>cannot</em> run a large model on
                    the full corpus within any reasonable time budget. The stages exist to progressively narrow
                    the candidate set until the most expensive model becomes feasible.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INDEXING PIPELINE ============ */}
          <section id="indexing-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Indexing Pipeline
                </h2>
                <p>
                  The indexing pipeline is the offline system that transforms raw crawled documents into
                  queryable index structures. Without a robust indexing pipeline, the search engine serves
                  stale, incomplete, or corrupt results — no ranking model can compensate for a bad index.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Near-Real-Time Indexing Matters
                </h3>
                <p>
                  Imagine a major earthquake occurs. Users immediately search "earthquake magnitude location."
                  If the indexing pipeline only runs in nightly batches, those search results will show
                  yesterday's data — completely useless. News queries account for ~15% of all searches,
                  and freshness is the #1 ranking signal for these queries. The indexing pipeline must
                  support <strong>two modes</strong>:
                </p>
                <ul className="inline-list">
                  <li><strong>Batch indexing:</strong> Full re-index of the corpus, run weekly. Ensures comprehensive coverage and optimal index structure. Takes hours to days.</li>
                  <li><strong>Real-time indexing:</strong> Incremental updates via <TechTooltip techId="kafka">Kafka</TechTooltip> streams. New or updated documents are indexed within 1-2 minutes of being crawled. Handles ~100K documents/second.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Indexing Pipeline Stages
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Document Ingestion',
                      desc: <>Crawler fetches web pages and publishes raw HTML to a <TechTooltip techId="kafka">Kafka</TechTooltip> topic. Each message contains: URL, HTML content, crawl timestamp, HTTP headers. Kafka provides durability (no documents lost if a downstream processor crashes) and backpressure (if processing falls behind, messages queue up rather than being dropped).</>,
                    },
                    {
                      title: 'Document Processing',
                      desc: 'HTML is parsed to extract clean text, title, meta description, headings (H1-H6), image alt text, and outbound links. Boilerplate (navigation, ads, footers) is removed using content extraction algorithms (e.g., readability-based or ML-based). Language is detected. Duplicate and near-duplicate documents are identified and filtered using SimHash or MinHash.',
                    },
                    {
                      title: 'Tokenization & Analysis',
                      desc: 'Clean text is tokenized into terms. Analysis chain: lowercase, remove stop words (optional, query-dependent), stemming (Porter or Snowball), synonym expansion (offline). For multi-language support, language-specific analyzers are applied (e.g., CJK bigram tokenizer for Chinese/Japanese/Korean). The output is a stream of (term, document_id, position, frequency) tuples.',
                    },
                    {
                      title: 'Index Building',
                      desc: 'Tokenized terms are inserted into the inverted index. Posting lists are sorted by document ID for efficient intersection. Term frequency and position data are stored for BM25 scoring and phrase matching. The index is built as immutable segments (similar to LSM-tree architecture) — new documents create new segments, which are periodically merged for query performance.',
                    },
                    {
                      title: 'Embedding Generation',
                      desc: <>Document embeddings are generated by a <TechTooltip techId="embedding-model">BERT-based model</TechTooltip> running on <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip>. Each document's title + first 512 tokens of body are encoded into a 768-dimensional vector. These vectors are added to the <TechTooltip techId="vector-database">vector index</TechTooltip> (HNSW) for semantic retrieval. At 100B documents, this is the most compute-intensive step — requiring thousands of GPU-hours.</>,
                    },
                    {
                      title: 'Feature Computation',
                      desc: <>Document-level features are computed and written to the <TechTooltip techId="feature-store">feature store</TechTooltip>: PageRank (from link graph analysis), content quality score (ML model trained on human judgments), spam probability, domain authority, freshness score, and pre-computed embedding similarity for common query clusters. These features are used by L1 and L2 ranking at query time.</>,
                    },
                    {
                      title: 'Index Deployment',
                      desc: 'The new index segments are distributed to serving nodes. For batch indexes, this is a rolling deployment — new segments replace old ones shard-by-shard, ensuring zero-downtime. For real-time updates, new segments are appended to existing shards and become queryable immediately. Stale segments are garbage collected after verification.',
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
                    <strong>Why Immutable Index Segments (LSM-tree Style)?</strong>
                    <br />
                    Mutable indexes require locking during writes, which slows down both indexing and query
                    serving. Immutable segments are written once and never modified — queries read from all
                    active segments in parallel. When a document is updated, a new version is written to a
                    new segment, and a deletion marker is added for the old version. Periodic compaction merges
                    small segments into larger ones, removing deleted entries. This is the same architecture
                    used by Lucene (Elasticsearch), Cassandra, and LevelDB — it maximizes both write throughput
                    and read concurrency.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEMANTIC SEARCH & EMBEDDINGS ============ */}
          <section id="semantic-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  Semantic Search & Embeddings
                </h2>
                <p>
                  Semantic search represents the most significant advancement in search technology since
                  the inverted index. It enables understanding <strong>meaning</strong> rather than just
                  matching <strong>words</strong>. Google's introduction of BERT for search in 2019 was
                  described as "the biggest leap forward in five years, and one of the biggest in the history
                  of Search."
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Semantic Understanding Changed Search
                </h3>
                <p>
                  Consider the query <code>"can you get medicine for someone at a pharmacy"</code>. The word
                  "for" is critical — it changes the meaning from getting medicine yourself to picking it up
                  on behalf of someone else. Pre-BERT keyword models would ignore this preposition. A{' '}
                  <TechTooltip techId="transformer">Transformer</TechTooltip> model captures this nuance through
                  its self-attention mechanism, which weights the relationship between every pair of words.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Two-Tower vs. Cross-Encoder Architecture
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture</th>
                        <th>How It Works</th>
                        <th>Latency</th>
                        <th>Where Used</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Two-Tower (Bi-Encoder)</td>
                        <td>Query and document encoded independently. Similarity = dot product.</td>
                        <td>~5ms (query encoding only; doc vectors pre-computed)</td>
                        <td>Retrieval stage</td>
                        <td>Doc embeddings are pre-computed offline. At query time, only the query needs encoding. Enables sub-10ms ANN search over 100B vectors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Encoder</td>
                        <td>Query and document concatenated and processed jointly. Attention between query and doc tokens.</td>
                        <td>~0.05ms/doc (batched on GPU)</td>
                        <td>L2 ranking stage</td>
                        <td>Cross-attention captures fine-grained query-document interactions that two-tower misses. 15-20% more accurate but 10x slower per document.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Why not use cross-encoders for retrieval?</strong> Because cross-encoders must process
                  the query-document pair together — you cannot pre-compute document representations independently.
                  At retrieval time, you would need to run the cross-encoder on all 100B documents for every query.
                  Even at 0.05ms per document (batched GPU), that is 5 billion milliseconds = <strong>58 days
                  per query</strong>. The two-tower architecture solves this by pre-computing document vectors
                  offline, reducing query-time computation to a single vector encoding + ANN lookup.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Vector Index at Scale
                </h3>
                <p>
                  Storing 100B document embeddings (768 dimensions, 4 bytes each) requires ~300TB. Even with
                  Product Quantization (compressing to 1 byte/dimension), the index is ~75TB. This is served
                  across a sharded <TechTooltip techId="vector-database">vector database</TechTooltip> cluster.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Vector Index Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# HNSW Index Configuration for 100B documents
{
    "index_type": "HNSW",
    "dimension": 768,
    "metric": "cosine",
    "M": 32,                    # Max connections per node in graph
    "ef_construction": 400,     # Build-time search depth (higher = better recall, slower build)
    "ef_search": 200,           # Query-time search depth (higher = better recall, slower query)
    "num_shards": 5000,         # 100B docs / 20M docs per shard
    "replicas_per_shard": 3,    # For availability and load balancing
    "quantization": "PQ64",     # Product Quantization: 768 dims -> 64 sub-vectors x 1 byte = 64 bytes/doc
    "total_memory": "~75TB",    # After quantization (down from 300TB)
    "query_latency_p99": "10ms" # Per-shard latency; fan-out across shards adds merge overhead
}

# Query flow:
# 1. Query embedding (768-dim) sent to all 5000 shards in parallel
# 2. Each shard returns top-K candidates (K=10 per shard) in ~10ms
# 3. Merge 50,000 candidates, deduplicate, return top 5,000
# Total latency: ~15ms (dominated by slowest shard + merge)`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Product Quantization: Trading Accuracy for Memory</strong>
                    <br />
                    PQ compresses a 768-dimensional float vector (3,072 bytes) into a 64-byte representation
                    by dividing the vector into 64 sub-vectors, clustering each in a 256-centroid codebook,
                    and storing only the centroid ID (1 byte). This 48x compression trades ~5-10% recall
                    for massive memory savings. At 100B documents, PQ saves 225TB of RAM — approximately
                    $2.25M/year in hardware costs at $10/GB/year. The recall loss is acceptable because
                    retrieval only needs to find good candidates; the ranking stages correct any retrieval errors.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CLICK MODELS & FEEDBACK LOOPS ============ */}
          <section id="click-models">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖱️</span>
                  Click Models & Feedback Loops
                </h2>
                <p>
                  User interaction data is the most valuable signal for improving search relevance. At scale,
                  editorial relevance judgments cannot cover the long tail of queries — humans can label thousands
                  of query-document pairs per day, but there are billions of unique queries. Click data provides
                  <strong> implicit relevance labels at a scale no human effort can match</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Click Data is Gold for Ranking
                </h3>
                <p>
                  Every search query generates a natural experiment. The user sees 10 results and chooses
                  to click some and skip others. If result #3 gets clicked 60% of the time while result #1
                  gets clicked only 10%, the ranking model is wrong — #3 should probably be ranked higher.
                  Aggregated across billions of queries, click patterns reveal true user preferences that no
                  static feature (PageRank, BM25) can capture.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Position Bias: The Core Challenge
                </h3>
                <p>
                  Raw click data is biased: result #1 always gets more clicks than result #5, regardless of
                  relevance, simply because users examine results top-to-bottom. This is <strong>position bias</strong>.
                  If we train on raw clicks, the model learns "higher position = more relevant" — a
                  self-reinforcing loop that never improves.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Position</th>
                        <th>Avg CTR (Raw)</th>
                        <th>Examination Probability</th>
                        <th>CTR (Debiased)</th>
                        <th>Interpretation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>#1</td>
                        <td>32%</td>
                        <td>98%</td>
                        <td>32.7%</td>
                        <td>Almost everyone sees position #1, so raw and debiased CTR are similar</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>#2</td>
                        <td>18%</td>
                        <td>85%</td>
                        <td>21.2%</td>
                        <td>Position #2 is examined 85% of the time — debiased CTR is higher than raw</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>#5</td>
                        <td>5%</td>
                        <td>40%</td>
                        <td>12.5%</td>
                        <td>Position #5 is only examined 40% of the time — the actual relevance is much higher than raw CTR suggests</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>#10</td>
                        <td>1%</td>
                        <td>15%</td>
                        <td>6.7%</td>
                        <td>Very few users scroll to #10, but those who do click it relatively often — this result is probably underranked</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  The Click Feedback Loop
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Click Logging',
                      desc: <>User interactions (clicks, dwell time, back-button presses, scrolls) are logged and published to a <TechTooltip techId="kafka">Kafka</TechTooltip> click log topic. Each event includes: query, session_id, result_position, document_id, click_timestamp, dwell_time. This generates ~100B events/day.</>,
                    },
                    {
                      title: 'Position Bias Correction',
                      desc: 'A position bias model estimates examination probability per position. The Inverse Propensity Weighting (IPW) method divides each click by the examination probability: a click on position #5 (40% examined) is weighted 2.5x more than a click on position #1 (98% examined). This debiases the click signal.',
                    },
                    {
                      title: 'Training Data Generation',
                      desc: 'Debiased click data is aggregated into (query, document, relevance_label) training examples. Labels are derived from: clicked + long dwell (>30s) = highly relevant, clicked + short dwell (<5s) = somewhat relevant (pogo-sticking), skipped = not relevant. These labels are noisy but at billion-scale, noise averages out.',
                    },
                    {
                      title: 'Model Retraining',
                      desc: <>L1 and L2 ranking models are retrained on fresh click data weekly. New model versions are validated on a held-out test set (editorial labels) before deployment. <TechTooltip techId="ab-testing">A/B testing</TechTooltip> compares the new model against the current production model on live traffic: 5% of users see model v2, 95% see model v1. If v2 wins on NDCG and engagement metrics, it is rolled out to 100%.</>,
                    },
                    {
                      title: 'Continuous Improvement Loop',
                      desc: 'The new model produces different rankings, users generate new click data on different rankings, and the next training iteration learns from this updated data. This creates a virtuous cycle where the model continuously adapts to changing user preferences and content. Without this loop, ranking quality degrades within weeks as content evolves.',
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
                    <strong>The Feedback Loop Danger: Popularity Bias</strong>
                    <br />
                    If not carefully managed, the click feedback loop can create a popularity trap: popular
                    documents get more clicks, leading to higher ranking, more exposure, and more clicks. New, potentially
                    better content never gets seen. Mitigation: (1) Exploration — randomly boost a small
                    percentage of lower-ranked results to collect unbiased data, (2) Freshness boost — give
                    new documents a temporary ranking bonus, (3) Diversity injection — ensure results cover
                    multiple subtopics and sources.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CACHING STRATEGIES ============ */}
          <section id="caching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Caching Strategies
                </h2>
                <p>
                  Caching is not optional in a search system — it is a <strong>structural requirement</strong>.
                  At 99K QPS, every cache hit that avoids a full ranking pipeline saves approximately 150ms
                  of compute time across retrieval, L1, and L2. With a 30-40% cache hit rate, caching
                  effectively reduces the load on the ranking infrastructure by 40%.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Multi-Level Cache Architecture
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cache Layer</th>
                        <th>What It Stores</th>
                        <th>TTL</th>
                        <th>Hit Rate</th>
                        <th>Why This Layer Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L0: CDN Edge Cache</td>
                        <td>Static SERP pages for trending queries</td>
                        <td>30-60s</td>
                        <td>~5%</td>
                        <td>During viral events ("Super Bowl score"), millions of identical queries arrive. <TechTooltip techId="cdn">CDN</TechTooltip> serves cached HTML without hitting any backend. Absorbs traffic spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L1: Query Result Cache</td>
                        <td>(normalized_query, ranked_results)</td>
                        <td>5 min</td>
                        <td>~30%</td>
                        <td>The main cache. Stores full ranking output in <TechTooltip techId="redis">Redis</TechTooltip>. Queries are normalized (lowercased, trimmed, canonicalized) before cache lookup. "Machine Learning" and "machine learning" hit the same entry.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2: Retrieval Cache</td>
                        <td>(query_terms, candidate_doc_ids)</td>
                        <td>15 min</td>
                        <td>~20%</td>
                        <td>Even on a result cache miss, the retrieval results may be cached. Similar queries ("python tutorial" then "python tutorial for beginners") share retrieval candidates. Saves the expensive index lookup.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L3: Embedding Cache</td>
                        <td>(query_text, query_embedding_vector)</td>
                        <td>1 hour</td>
                        <td>~40%</td>
                        <td>Query embedding computation takes 5ms. For repeated queries, this is wasted compute. Caching embeddings avoids re-running the neural encoder. Higher TTL because embeddings change only when the model is updated.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L4: Feature Cache</td>
                        <td>(doc_id, feature_vector)</td>
                        <td>1 hour</td>
                        <td>~80%</td>
                        <td>Document features (PageRank, quality score) are stable across queries. The same document appearing in different queries' results uses the same cached features. Avoids feature store lookups for popular documents.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Cache Invalidation: The Hard Problem
                </h3>
                <p>
                  "There are only two hard things in Computer Science: cache invalidation and naming things."
                  In search, stale cached results are worse than no cache — imagine showing yesterday's
                  election results from cache. Our invalidation strategy:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>TTL-based expiry:</strong> Short TTLs (5 min for results) ensure worst-case staleness
                    is bounded. This is sufficient for 95% of queries where freshness is not critical.
                  </li>
                  <li>
                    <strong>Event-driven invalidation:</strong> When the indexing pipeline processes a breaking
                    news document, it publishes an invalidation event to <TechTooltip techId="kafka">Kafka</TechTooltip>.
                    The cache service listens and purges cached results for related queries. This ensures
                    breaking news queries always get fresh results.
                  </li>
                  <li>
                    <strong>Freshness-aware caching:</strong> Queries classified as "news" or "trending" by the
                    intent classifier bypass the result cache entirely. Only evergreen queries ("how to tie a tie")
                    benefit from longer cache TTLs.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cache Economics</strong>
                    <br />
                    A <TechTooltip techId="redis">Redis</TechTooltip> cluster storing 100M cached query results
                    (avg 10KB each = 1TB) costs approximately $10K/month. Without this cache, we would need
                    40% more GPU capacity for L2 ranking at ~$500K/month. The cache provides a 50x ROI. This
                    is why caching is not an optimization — it is a core architectural component with direct
                    cost implications.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCALING STRATEGIES ============ */}
          <section id="scaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Scaling Strategies
                </h2>
                <p>
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. We don't apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔀',
                      title: 'Index Partitioning (Sharding)',
                      desc: <>The 100TB inverted index is <TechTooltip techId="database-sharding">sharded</TechTooltip> across ~5,000 machines using document-based partitioning. Each shard holds ~20M documents. A query is broadcast to all shards in parallel; each returns its local top-K results; a coordinator merges them. Why document-based (not term-based) sharding? Because term-based sharding requires every query to hit every shard (since any shard might hold a relevant term's posting list), while document-based sharding allows the coordinator to skip shards for localized queries.</>,
                    },
                    {
                      icon: '📋',
                      title: 'Replica Management',
                      desc: <>Each index shard has 3 replicas. At 99K QPS with 5,000 shards, each shard receives ~20 QPS — easily handled by one machine. But during peak (300K QPS), each shard needs ~60 QPS, requiring multiple replicas. Replicas also provide fault tolerance: if one machine dies, queries automatically route to another replica. <TechTooltip techId="consistent-hashing">Consistent hashing</TechTooltip> ensures minimal disruption when replicas are added or removed.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-Tier Caching',
                      desc: <>Four cache layers (CDN, result, retrieval, embedding) each absorb a significant portion of traffic. By the time a query reaches L2 ranking, 40% were served from cache, 20% had retrieval cache hits, and most document features were cached. Total compute savings: 50-60% of what a zero-cache system would require. <TechTooltip techId="redis">Redis Cluster</TechTooltip> handles the in-memory caching with automatic failover.</>,
                    },
                    {
                      icon: '🎮',
                      title: 'GPU Cluster Scaling',
                      desc: <>L2 ranking requires ~200 <TechTooltip techId="gpu-cluster">A100 GPUs</TechTooltip>. Dynamic batching groups incoming ranking requests into GPU-optimal batch sizes (32-128 documents per batch). This increases GPU utilization from ~30% (single-request serving) to ~80% (batched serving). <TechTooltip techId="model-serving">Model serving infrastructure</TechTooltip> (NVIDIA Triton) handles request queuing, batching, and GPU memory management.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'The full index is replicated across 5+ geographic regions (US-East, US-West, EU, Asia-Pacific, South America). Users are routed to the nearest region via DNS-based routing. Each region serves independently — a failure in one region does not affect others. Index updates are propagated to all regions within minutes. Why full replication (not partitioning by region)? Because users search for global content, not just local content.',
                    },
                    {
                      icon: '📊',
                      title: 'Tiered Storage',
                      desc: <>Not all index data is equally hot. The inverted index for the most popular 1B documents fits in memory (~1TB) and serves 80% of queries. The remaining 99B documents are stored on NVMe SSDs with slightly higher latency. Cold documents (rarely queried, old) are stored on cheaper HDDs. <TechTooltip techId="aws-s3">S3</TechTooltip> stores raw document content and embeddings for offline processing. This tiered approach reduces memory costs by 90% while keeping p50 latency unchanged.</>,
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

          {/* ============ BOTTLENECKS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer doesn't just design a system — they anticipate where it will break.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tail Latency in Retrieval</td>
                        <td>A query fans out to 5,000 shards. The overall latency is determined by the slowest shard (tail latency). One slow shard makes the entire query slow.</td>
                        <td>Hedged requests: if a shard does not respond within p50 latency, send a duplicate request to a replica. Return whichever responds first. Google reports this reduces p99 latency by 40%.</td>
                        <td>Frequent timeout spikes: 5-10% of queries exceed 500ms, causing user frustration and reduced engagement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion (L2)</td>
                        <td>Large Transformer models (1-2GB each) fill GPU memory. During traffic spikes, request queues build up faster than GPUs can process.</td>
                        <td>Model quantization (FP16 to INT8 halves memory). Dynamic batching to maximize GPU utilization. Overflow routing to CPU-based L1-only ranking (graceful degradation).</td>
                        <td>GPU OOM errors leading to L2 ranking becoming unavailable, with results quality dropping significantly for all users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Freshness Lag</td>
                        <td>Real-time indexing pipeline falls behind during breaking news events (sudden surge in new documents).</td>
                        <td>Priority queues in <TechTooltip techId="kafka">Kafka</TechTooltip>: news-classified documents are indexed with higher priority. Dedicated "fast lane" indexing workers for time-sensitive content.</td>
                        <td>Breaking news queries return stale results for 30+ minutes. Users switch to competitors (Twitter, news sites) for fresh information.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Spike (Trending Event)</td>
                        <td>A single trending event (celebrity death, natural disaster) causes 10x normal QPS for specific queries, overwhelming the cache and ranking infrastructure.</td>
                        <td>CDN-level caching for trending queries (30s TTL). Auto-scaling with pre-warmed instances. Circuit breaker pattern: if L2 is overloaded, serve L1-only results (lower quality but available).</td>
                        <td>System-wide latency increase. All users experience slow search, not just those searching the trending topic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Latency</td>
                        <td>Feature store lookup adds 5-10ms per query. During peak load, the feature store becomes a bottleneck for the entire ranking pipeline.</td>
                        <td>Aggressive feature caching (L4 cache with 80% hit rate). Batch feature fetching (fetch features for all 1K L2 candidates in one request). Feature store replicas across regions.</td>
                        <td>Ranking pipeline stalls waiting for features, causing end-to-end latency to exceed the 200ms budget and cache hit rate to drop further.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Deployment Failures</td>
                        <td>A new ranking model version deployed to production has a bug or regression that degrades relevance for certain query types.</td>
                        <td><TechTooltip techId="ab-testing">A/B testing</TechTooltip> with gradual rollout (1% to 5% to 25% to 100%). Automatic rollback if key metrics (NDCG, CTR, query abandonment rate) regress by &gt;1%. Shadow serving: new model scores in parallel without serving, for offline comparison.</td>
                        <td>Relevance drops for all users. Revenue loss (1% relevance drop is approximately 1% revenue drop at Google scale = billions of dollars annually).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you've built real systems. Say: "The
                    biggest risk in this design is tail latency from the fan-out to 5,000 index shards.
                    Here's how I'd mitigate it with hedged requests..." This instantly signals senior-level
                    thinking and operational awareness.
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
                  Trade-offs & Key Decisions
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the "right" choice — it's being able to <strong>articulate what you're giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It's Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relevance vs. Freshness</td>
                        <td>Cached results serve 40% of queries with &lt;5ms latency</td>
                        <td>Cached results may be up to 5 minutes stale</td>
                        <td>For 85% of queries (evergreen topics), 5-minute staleness is imperceptible. For the 15% that need freshness (news), we bypass the cache entirely. Selective freshness is better than universal staleness or universal slowness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recall vs. Precision</td>
                        <td>Retrieving 10K candidates gives high recall — unlikely to miss any truly relevant document</td>
                        <td>Processing 10K candidates through L1 costs more compute than processing 1K</td>
                        <td>A relevant document that's never retrieved can never be ranked correctly. Over-retrieval is cheaper than under-retrieval. The ranking stages will filter out irrelevant candidates; they cannot add back missed relevant ones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency vs. Ranking Quality</td>
                        <td>Multi-stage funnel completes in &lt;200ms</td>
                        <td>L2 only scores 1K documents (might miss relevant docs ranked 1001-5000 by L1)</td>
                        <td>Running L2 on all 10K candidates would take 500ms — unacceptable. The 1K cutoff is calibrated so that 99.5% of the eventual top-10 results are within the top 1K of L1 scoring. The 0.5% miss rate is acceptable given the 3x latency savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lexical + Semantic (vs. one approach)</td>
                        <td>Best of both worlds — high recall for all query types</td>
                        <td>2x retrieval infrastructure cost, more complex merging logic</td>
                        <td>Semantic-only retrieval fails on rare/technical terms. Lexical-only misses conceptual matches. The 10-15% relevance improvement from hybrid justifies the infrastructure cost. Search quality directly drives revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Quantization for Vectors</td>
                        <td>48x memory compression (300TB to ~75TB), massive cost savings</td>
                        <td>5-10% recall loss from approximation errors</td>
                        <td>The recall loss is in the retrieval stage, which over-retrieves by design (10K candidates for 10 final results). Even with PQ, the truly relevant documents are very likely in the top 10K. The $2.25M/year savings in RAM costs far outweighs the marginal recall loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Click-based Training (vs. editorial labels only)</td>
                        <td>Billions of training examples daily, continuous model improvement</td>
                        <td>Noisy labels (position bias, adversarial clicks), risk of popularity bias</td>
                        <td>Editorial labels provide ~10K high-quality examples/day. Clicks provide ~10B noisy examples/day. At scale, noise averages out, and the signal is invaluable for long-tail queries that editors never label. Position bias correction makes clicks usable as training data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Latency-Quality Frontier</strong>
                    <br />
                    The fundamental tension in search system design is between <strong>ranking quality</strong>
                    (better models, more features, more candidates) and <strong>latency</strong> (faster response,
                    fewer computations, smaller models). Every improvement to one axis typically costs the other.
                    The multi-stage funnel is the primary mechanism for navigating this frontier: it applies
                    cheap, fast methods broadly and expensive, slow methods narrowly. The cutoff thresholds
                    (10K to 1K to 10) are the key tuning knobs — they define where you sit on the latency-quality
                    curve and should be tuned empirically using <TechTooltip techId="ab-testing">A/B tests</TechTooltip>,
                    not set arbitrarily.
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
                  References & Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"The Anatomy of a Large-Scale Hypertextual Web Search Engine" — Brin & Page (Stanford, 1998) — The original Google paper describing PageRank and inverted index architecture</li>
                  <li><span>2.</span>"BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding" — Devlin et al. (Google, 2018) — The model that revolutionized search ranking</li>
                  <li><span>3.</span>"From RankNet to LambdaRank to LambdaMART" — Burges (Microsoft Research) — The definitive guide to Learning to Rank</li>
                  <li><span>4.</span>"Efficient and Effective Passage Search via Contextualized Late Interaction over BERT" (ColBERT) — Efficient semantic retrieval at scale</li>
                  <li><span>5.</span>"Approximate Nearest Neighbor Search in High Dimensions" — Andoni & Indyk — Mathematical foundations of ANN search (HNSW, LSH)</li>
                  <li><span>6.</span>"Introduction to Information Retrieval" by Manning, Raghavan & Schutze (Stanford) — The textbook on inverted indexes, BM25, and retrieval fundamentals</li>
                  <li><span>7.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on partitioning, replication, and stream processing</li>
                  <li><span>8.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on search autocomplete and web crawler design</li>
                  <li><span>9.</span>"Click Models for Web Search" — Chuklin, Markov & de Rijke — Comprehensive survey of position bias correction and click modeling</li>
                  <li><span>10.</span>"Elasticsearch: The Definitive Guide" — Gormley & Tong — Practical guide to building search systems with Lucene-based technology</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'vector-database', name: 'Vector Database', icon: '🔢' },
                    { id: 'embedding-model', name: 'Embedding Models', icon: '🧬' },
                    { id: 'transformer', name: 'Transformer', icon: '🤖' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'feature-store', name: 'Feature Store', icon: '🏪' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'gpu-cluster', name: 'GPU Cluster', icon: '🎮' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'consistent-hashing', name: 'Consistent Hashing', icon: '#️⃣' },
                    { id: 'cdn', name: 'CDN', icon: '🌐' },
                    { id: 'ab-testing', name: 'A/B Testing', icon: '🧪' },
                    { id: 'database-sharding', name: 'DB Sharding', icon: '🔀' },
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

export default SearchRankingSystem;
