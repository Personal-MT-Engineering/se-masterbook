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
  { id: 'ingestion', label: 'Document Ingestion Pipeline' },
  { id: 'embedding-indexing', label: 'Embedding & Indexing' },
  { id: 'hybrid-retrieval', label: 'Hybrid Retrieval' },
  { id: 're-ranking', label: 'Re-Ranking' },
  { id: 'context-assembly', label: 'Context Assembly' },
  { id: 'citation-grounding', label: 'Citation & Grounding' },
  { id: 'index-management', label: 'Index Management at Scale' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RAGAtScale() {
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
            <h1 className="problem-detail__title">Design RAG for Billions of Documents</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, OpenAI, Meta, Microsoft</span>
              <span className="problem-detail__meta-item">🏗️ ML System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Vector Database</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">ML Infrastructure</span>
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
                    <span className="summary-box__item-value">Design a Retrieval-Augmented Generation system that operates over billions of documents with sub-2-second end-to-end latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ documents, 50B+ chunks, 10K+ queries/sec, petabytes of embeddings</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Chunking at scale, hybrid retrieval, re-ranking latency, citation tracking, index freshness</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Vector Database, Embedding Models, Transformers, Kafka, Redis, GPU Clusters, gRPC</span>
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
                  Retrieval-Augmented Generation (RAG) is an architecture pattern that combines information
                  retrieval with large language model generation. Instead of relying solely on an LLM's
                  parametric knowledge (what it memorized during training), RAG <strong>retrieves relevant
                  documents from an external corpus at inference time</strong> and feeds them as context to the
                  LLM, enabling it to generate grounded, factual, and up-to-date responses.
                </p>
                <p>
                  At small scale — a few thousand documents, a handful of queries per minute — RAG is
                  straightforward. You chunk your documents, embed them, store them in a vector database,
                  and retrieve the top-K nearest neighbors at query time. Tutorials and prototypes make
                  this look trivial.
                </p>
                <p>
                  At <strong>billions of documents and thousands of queries per second</strong>, RAG becomes
                  a fundamentally different engineering challenge. Every decision — how you chunk, how you
                  embed, how you index, how you retrieve, how you re-rank, and how you assemble context —
                  has cascading implications on latency, relevance, cost, and freshness. The naive approaches
                  that work at demo scale collapse entirely.
                </p>
                <p>
                  This is one of the most important system design problems at companies building AI-powered
                  search and knowledge systems. It tests your understanding of{' '}
                  <TechTooltip techId="vector-database">vector databases</TechTooltip>,{' '}
                  <TechTooltip techId="embedding-model">embedding models</TechTooltip>,{' '}
                  <TechTooltip techId="transformer">transformer architectures</TechTooltip>, distributed
                  systems, and the nuanced trade-offs between retrieval quality and operational constraints.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    RAG system design questions are increasingly common at Google, OpenAI, Meta, Microsoft,
                    and AI-native startups. The interviewer wants to see that you understand WHY each
                    component exists — not just that you can draw boxes. Start by clarifying the document
                    types, freshness requirements, and acceptable latency before proposing any architecture.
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
                  mental model for designing RAG at billion-document scale.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand Retrieval-Augmented Generation
                </h3>
                <p>
                  Before thinking about infrastructure, reduce RAG to its fundamental operations.
                  At its core, a RAG system does three things:
                </p>
                <ul className="inline-list">
                  <li><strong>Indexing path (offline):</strong> Ingest documents, chunk them into meaningful units, generate embeddings, and store them in a searchable index.</li>
                  <li><strong>Retrieval path (online):</strong> Given a user query, find the most relevant chunks from billions of candidates in milliseconds.</li>
                  <li><strong>Generation path (online):</strong> Feed retrieved chunks as context to an LLM to produce a grounded, cited answer.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>offline/online asymmetry</strong>. Indexing is a
                  batch operation that can take hours. Retrieval and generation must happen in under 2
                  seconds. This single observation drives the entire architecture toward pre-computation
                  and caching on the indexing side, and aggressive optimization on the retrieval side.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you decompose RAG into offline indexing and online
                    retrieval+generation paths, they immediately know you understand the fundamental
                    architecture. Most candidates jump straight to "use a vector database" without
                    explaining why the system is split this way.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify Scale Challenges
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to know
                  where to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It's Hard at Billion Scale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Search at Billions</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Exact nearest-neighbor search over 50B vectors is O(n) — at 10K QPS, that is 500 trillion distance computations per second. Impossible. Must use approximate methods (ANN) that trade recall for speed, and the index itself requires terabytes of RAM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunking Strategy</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Poor chunking destroys retrieval quality regardless of how good your embedding model is. A chunk that splits a sentence in half, or combines two unrelated paragraphs, produces meaningless embeddings. At 10B documents with diverse formats (PDF, HTML, code, tables), one-size-fits-all chunking fails.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Freshness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>When a document is updated, its chunks and embeddings must be regenerated and the index updated — without disrupting ongoing queries. At billion scale, re-indexing the entire corpus takes days. Incremental updates with consistency guarantees are the real challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-Ranking Latency</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Cross-encoder re-rankers are 100x more accurate than bi-encoders but 1000x slower. Running a cross-encoder on 100 candidates at 10K QPS requires massive GPU capacity. Must balance precision vs latency budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Citation Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Users and compliance teams demand to know WHICH document and WHICH passage contributed to each claim in the generated answer. This requires careful prompt engineering and post-processing — not a solved problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Parsing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low-Medium</td>
                        <td>Well-understood problem. Libraries exist for PDF, HTML, DOCX. The challenge is handling edge cases (scanned PDFs, tables, multi-column layouts) at high throughput.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Vector search at billion scale and chunking strategy are the two
                  hardest problems. Together they determine 80% of the system's retrieval quality. An
                  interviewer will probe deeply into your vector indexing approach and chunking decisions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the Chunking and Indexing Strategy
                </h3>
                <p>
                  The numbers dictate the technology. We don't pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>50B chunks x 768 dimensions x 4 bytes = ~150TB of vectors</strong> — No single
                    machine has 150TB of RAM. The vector index must be distributed across hundreds of
                    nodes. This rules out single-node solutions like a simple FAISS index.
                  </li>
                  <li>
                    <strong>10K QPS with &lt;100ms retrieval latency</strong> — Each query must search
                    across 50B vectors in under 100ms. Exact search is O(50B) per query. We need
                    approximate nearest neighbor (ANN) algorithms that reduce this to O(log n) or O(1)
                    with acceptable recall loss.
                  </li>
                  <li>
                    <strong>100K new documents/hour freshness requirement</strong> — The index must support
                    concurrent reads and writes. Batch re-indexing every night is not sufficient. We need
                    streaming ingestion with incremental index updates.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use HNSW
                    indexes instead of brute-force search not because HNSW is "better," but because brute-force
                    over 50 billion vectors physically cannot meet a 100ms latency target. The constraint
                    forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the Retrieval Pipeline
                </h3>
                <p>
                  A single retrieval stage is not enough at this scale. We need a multi-stage pipeline
                  where each stage narrows the candidate set while increasing precision:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Candidates</th>
                        <th>Latency Budget</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sparse Retrieval (BM25)</td>
                        <td>50B &rarr; 1,000</td>
                        <td>20ms</td>
                        <td>Fast keyword matching catches exact term matches that dense retrieval might miss. Inverted indexes are decades-old technology that scales linearly with sharding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dense Retrieval (ANN)</td>
                        <td>50B &rarr; 1,000</td>
                        <td>30ms</td>
                        <td>Semantic matching catches paraphrases and conceptual matches that keyword search misses. Requires vector index but captures meaning, not just words.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fusion & Dedup</td>
                        <td>2,000 &rarr; 100</td>
                        <td>5ms</td>
                        <td>Reciprocal Rank Fusion combines sparse and dense results. Deduplication removes near-identical chunks from different versions of the same document.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Encoder Re-Rank</td>
                        <td>100 &rarr; 10</td>
                        <td>40ms</td>
                        <td>Full attention between query and each candidate. 100x more accurate than bi-encoder but too slow for 50B candidates. Applied only to the top 100.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Validate with Latency Constraints
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the boxes and arrows. Identify the ingestion pipeline, retrieval pipeline, and generation pipeline. This gives the interviewer (and you) a mental map of data flow.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into vector indexing and hybrid retrieval. Design the sharding strategy, ANN algorithm selection, and fusion logic. This is where you prove depth.',
                    },
                    {
                      title: 'Chunking Strategy & Embedding Pipeline',
                      desc: 'Define how documents are split into retrievable units. The chunking strategy has the highest impact on end-to-end quality. Bad chunks make everything downstream worse.',
                    },
                    {
                      title: 'Context Assembly & Generation',
                      desc: 'Design how retrieved chunks are assembled into a prompt, how the LLM generates a grounded answer, and how citations are tracked back to source documents.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your vector index fit in cluster memory? Can your embedding service handle the ingestion throughput? Does the end-to-end pipeline fit in 2 seconds? Numbers catch wishful thinking.',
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
                    Many candidates treat RAG as "just embed and retrieve." They skip chunking strategy,
                    ignore the difference between sparse and dense retrieval, and never mention re-ranking.
                    At billion scale, each of these omissions causes a 20-40% drop in retrieval quality.
                    The thought process above ensures every component earns its place.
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
                      <li>Ingest documents in multiple formats (PDF, HTML, Markdown, plain text, DOCX)</li>
                      <li>Chunk documents into semantically meaningful units</li>
                      <li>Generate and store vector embeddings for all chunks</li>
                      <li>Support hybrid retrieval (keyword + semantic search)</li>
                      <li>Re-rank retrieved candidates for maximum relevance</li>
                      <li>Generate grounded answers using an LLM with retrieved context</li>
                      <li>Provide citations linking each claim to source documents and passages</li>
                      <li>Support streaming generation for real-time user experience</li>
                      <li>Handle document updates and deletions with index consistency</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end latency &lt;2 seconds (time to first token &lt;800ms)</li>
                      <li>Document freshness: new/updated documents searchable within 1 hour</li>
                      <li>Retrieval precision &gt;90% (9 of 10 retrieved chunks are relevant)</li>
                      <li>Support 10B+ documents (50B+ chunks) in the corpus</li>
                      <li>Handle 10K+ queries per second at peak</li>
                      <li>High availability (99.9% uptime SLA)</li>
                      <li>Horizontally scalable across all pipeline stages</li>
                      <li>Cost-efficient: optimize GPU usage for embedding and generation</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"End-to-end latency &lt;2 seconds"</strong> — This is the tightest constraint and
                    it shapes the entire pipeline. With ~500ms for LLM generation (streaming first token),
                    we have only ~1.5 seconds for query enhancement, retrieval, re-ranking, and context
                    assembly combined. Every millisecond counts. This is why we use a multi-stage retrieval
                    funnel: we cannot afford to run expensive cross-encoder re-ranking on thousands of
                    candidates.
                    <br /><br />
                    <strong>"Freshness &lt;1 hour"</strong> — This eliminates nightly batch re-indexing as the
                    sole strategy. We need a streaming ingestion pipeline that continuously processes new
                    documents and updates the index incrementally. But we also cannot rebuild the entire
                    HNSW graph for every new document. This forces a two-tier index design: a mutable
                    real-time index for recent documents and a read-optimized bulk index for the historical corpus.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on text-based RAG (documents containing text). We will not
                    cover multi-modal RAG (images, audio, video) in detail, but will note how the
                    architecture extends to support it. We also scope to a single-tenant enterprise
                    knowledge base, though we discuss multi-tenancy implications.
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
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Total Documents</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50B</div>
                    <div className="estimation-card__label">Total Chunks</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K</div>
                    <div className="estimation-card__label">Queries/sec (Peak)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;2s</div>
                    <div className="estimation-card__label">End-to-End Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunks per Document</td>
                        <td>Avg 5 pages x ~1K tokens/page / 512 tokens/chunk</td>
                        <td><code>~5 chunks/doc</code></td>
                        <td>10B docs x 5 = 50B chunks. This is the true scale of the vector index.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Index Size</td>
                        <td>50B chunks x 768 dims x 4 bytes (float32)</td>
                        <td><code>~150 TB</code></td>
                        <td>No single machine has 150TB RAM. Must distribute across 500+ nodes (with 256GB RAM each, accounting for HNSW overhead).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Index (PQ)</td>
                        <td>50B chunks x 96 bytes (PQ-compressed)</td>
                        <td><code>~4.5 TB</code></td>
                        <td>Product Quantization reduces memory 30x. Fits in ~30 nodes with 256GB each. Trades ~5% recall for 30x memory reduction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Document Storage</td>
                        <td>10B docs x 50KB avg</td>
                        <td><code>~500 TB</code></td>
                        <td>Object storage (S3) handles this easily. Documents are write-once, read-rarely (only on cache miss for context assembly).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chunk Metadata Storage</td>
                        <td>50B chunks x 500 bytes (text + metadata)</td>
                        <td><code>~25 TB</code></td>
                        <td>Chunk text needed for context assembly. Store in distributed KV store. Accessed 10 chunks per query x 10K QPS = 100K reads/sec.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Throughput</td>
                        <td>100K new docs/hr x 5 chunks x 1ms/embedding</td>
                        <td><code>~140 embeddings/sec</code></td>
                        <td>Single GPU handles ~500 embeddings/sec with batching. 1 GPU sufficient for steady-state ingestion. Need burst capacity for backfills.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM Generation Load</td>
                        <td>10K QPS x ~500 tokens/response</td>
                        <td><code>~5M tokens/sec</code></td>
                        <td>Each H100 GPU generates ~3K tokens/sec with batching. Need ~1,700 GPUs for generation alone. This is the dominant cost.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: LLM Inference Dominates Cost</strong>
                    The capacity estimation reveals that LLM generation requires ~1,700 GPUs while retrieval
                    needs ~30 nodes. <strong>Generation is 50x more expensive than retrieval.</strong> This
                    means every optimization that reduces unnecessary LLM calls — better retrieval quality
                    (fewer retries), response caching, query deduplication — has massive cost impact. The
                    retrieval pipeline's job is not just to find relevant chunks; it is to minimize wasted
                    GPU cycles on irrelevant context.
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
                      title: 'Why Does Chunking Strategy Matter at Scale?',
                      desc: 'A chunk is the atomic unit of retrieval. If a chunk is too large (e.g., an entire page), the embedding averages over too many topics and becomes a blurry representation — it matches many queries weakly but none strongly. If a chunk is too small (e.g., a single sentence), it lacks context and the embedding is fragile. At billion scale, even a 5% improvement in chunk quality translates to 500 million better-matched retrievals per day. Chunking is the highest-leverage design decision in the entire system because it is upstream of everything else: better chunks produce better embeddings produce better retrieval produce better answers.',
                    },
                    {
                      title: 'Why Hybrid Retrieval (Sparse + Dense)?',
                      desc: 'Dense retrieval (vector search) captures semantic similarity — "automobile" matches "car." But it struggles with exact matches — a query for "error code XJ-4521" might not match a document containing "XJ-4521" because the embedding model treats it as a random token. Sparse retrieval (BM25 keyword search) excels at exact term matching but misses semantic connections. Research consistently shows that combining both with Reciprocal Rank Fusion outperforms either alone by 10-20% in recall@10. At billion scale, this 10-20% improvement affects millions of queries daily.',
                    },
                    {
                      title: 'Why a Re-Ranking Stage?',
                      desc: 'The retrieval stage uses bi-encoder models: query and documents are embedded independently, and similarity is a fast dot product. This independence enables sub-second search over billions of vectors. But it limits accuracy because the model never sees the query and document together. A cross-encoder re-ranker processes the query and each candidate document jointly through a full transformer — capturing fine-grained interactions. Cross-encoders are 100x more accurate but 1000x slower. By applying them only to the top 100 candidates (already filtered by retrieval), we get the best of both worlds: broad recall from retrieval, precise ranking from re-ranking.',
                    },
                    {
                      title: 'Why Streaming Generation?',
                      desc: 'LLM generation of a 500-token response takes 2-5 seconds. If we wait for the full response before showing anything, the user stares at a loading spinner for 5 seconds. Streaming (token-by-token delivery via Server-Sent Events) shows the first token within 500ms and progressively reveals the answer. Perceived latency drops from 5 seconds to 500ms. This is not a nice-to-have — at 10K QPS, a 5-second wall-clock time means 50,000 concurrent connections waiting for responses, which strains connection pools and memory.',
                    },
                    {
                      title: 'Why Citation Tracking?',
                      desc: 'LLMs hallucinate. Without citations, users cannot verify whether a generated answer is grounded in the actual documents or fabricated by the model. In enterprise and legal contexts, an ungrounded answer is worse than no answer. Citation tracking — linking each claim in the generated response to specific passages in specific source documents — transforms RAG from a "smart autocomplete" into a trustworthy knowledge system. The alternative (no citations) makes RAG unsuitable for any domain where accuracy matters.',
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
                    Notice that we did not start with "let's use Pinecone" or "let's use HNSW." We started
                    with constraints (latency, precision, cost) and derived the technology choices. This is
                    the difference between a junior engineer who lists technologies and a senior engineer
                    who justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, let's see how they connect. The system
                  is organized as a{' '}
                  <TechTooltip techId="microservices">microservices architecture</TechTooltip>{' '}
                  with two primary pipelines: an offline ingestion pipeline and an online query pipeline.
                  Data flows left-to-right for indexing and top-to-bottom for queries.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 12, border: '1px solid rgba(148,163,184,0.1)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="bold">RAG at Billion Scale — High-Level Architecture</text>

                    {/* === ONLINE QUERY PIPELINE (Top) === */}
                    <text x="30" y="75" fill="#60a5fa" fontSize="13" fontWeight="bold">ONLINE QUERY PIPELINE</text>
                    <line x1="30" y1="82" x2="1070" y2="82" stroke="#1e3a5f" strokeWidth="1" />

                    {/* User Query */}
                    <rect x="30" y="100" width="120" height="50" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="90" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">User Query</text>
                    <text x="90" y="138" textAnchor="middle" fill="#94a3b8" fontSize="9">"How does X work?"</text>

                    {/* Arrow */}
                    <line x1="150" y1="125" x2="180" y2="125" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Query Enhancement */}
                    <rect x="180" y="100" width="120" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="240" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Query</text>
                    <text x="240" y="135" textAnchor="middle" fill="#c4b5fd" fontSize="10">Enhancement</text>

                    {/* Arrow splits to two paths */}
                    <line x1="300" y1="125" x2="340" y2="125" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="340" y1="125" x2="340" y2="100" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="340" y1="125" x2="340" y2="155" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="340" y1="100" x2="370" y2="100" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="340" y1="155" x2="370" y2="155" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Sparse Index (BM25) */}
                    <rect x="370" y="78" width="130" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="435" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Sparse Index</text>
                    <text x="435" y="113" textAnchor="middle" fill="#7dd3fc" fontSize="9">BM25 / Elasticsearch</text>

                    {/* Dense Vector Index */}
                    <rect x="370" y="133" width="130" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="435" y="153" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Dense Vector Index</text>
                    <text x="435" y="168" textAnchor="middle" fill="#7dd3fc" fontSize="9">HNSW / IVF-PQ</text>

                    {/* Merge arrows */}
                    <line x1="500" y1="100" x2="530" y2="100" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="500" y1="155" x2="530" y2="155" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="530" y1="100" x2="530" y2="155" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="530" y1="125" x2="560" y2="125" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Fusion + Re-Ranker */}
                    <rect x="560" y="100" width="110" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="615" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">RRF Fusion</text>
                    <text x="615" y="133" textAnchor="middle" fill="#fbbf24" fontSize="10">+ Re-Ranker</text>
                    <text x="615" y="146" textAnchor="middle" fill="#94a3b8" fontSize="8">(Cross-Encoder)</text>

                    {/* Arrow */}
                    <line x1="670" y1="125" x2="700" y2="125" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Context Assembly */}
                    <rect x="700" y="100" width="120" height="50" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="760" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Context</text>
                    <text x="760" y="133" textAnchor="middle" fill="#6ee7b7" fontSize="10">Assembly</text>
                    <text x="760" y="146" textAnchor="middle" fill="#94a3b8" fontSize="8">Prompt Builder</text>

                    {/* Arrow */}
                    <line x1="820" y1="125" x2="850" y2="125" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* LLM Generation */}
                    <rect x="850" y="95" width="120" height="60" rx="8" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
                    <text x="910" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">LLM</text>
                    <text x="910" y="135" textAnchor="middle" fill="#c7d2fe" fontSize="10">Generation</text>
                    <text x="910" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8">+ Citation Tracking</text>

                    {/* Arrow to Response */}
                    <line x1="970" y1="125" x2="1000" y2="125" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Response */}
                    <rect x="1000" y="100" width="80" height="50" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="1040" y="121" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Response</text>
                    <text x="1040" y="136" textAnchor="middle" fill="#6ee7b7" fontSize="9">w/ Citations</text>
                    <text x="1040" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8">(Streaming)</text>

                    {/* === OFFLINE INGESTION PIPELINE (Bottom) === */}
                    <text x="30" y="230" fill="#f59e0b" fontSize="13" fontWeight="bold">OFFLINE INGESTION PIPELINE</text>
                    <line x1="30" y1="237" x2="1070" y2="237" stroke="#3b2f1f" strokeWidth="1" />

                    {/* Document Sources */}
                    <rect x="30" y="260" width="120" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="90" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Document</text>
                    <text x="90" y="295" textAnchor="middle" fill="#fbbf24" fontSize="10">Sources</text>
                    <text x="90" y="308" textAnchor="middle" fill="#94a3b8" fontSize="8">PDF, HTML, DOCX</text>

                    {/* Arrow */}
                    <line x1="150" y1="287" x2="180" y2="287" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Kafka Ingestion Queue */}
                    <rect x="180" y="260" width="110" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="235" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Ingestion</text>
                    <text x="235" y="295" textAnchor="middle" fill="#fbbf24" fontSize="10">Queue</text>
                    <text x="235" y="308" textAnchor="middle" fill="#94a3b8" fontSize="8">Kafka</text>

                    {/* Arrow */}
                    <line x1="290" y1="287" x2="320" y2="287" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Parser */}
                    <rect x="320" y="260" width="110" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="375" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Document</text>
                    <text x="375" y="295" textAnchor="middle" fill="#fbbf24" fontSize="10">Parser</text>
                    <text x="375" y="308" textAnchor="middle" fill="#94a3b8" fontSize="8">Extract + Clean</text>

                    {/* Arrow */}
                    <line x1="430" y1="287" x2="460" y2="287" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Chunker */}
                    <rect x="460" y="260" width="110" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="515" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Semantic</text>
                    <text x="515" y="295" textAnchor="middle" fill="#fca5a5" fontSize="10">Chunker</text>
                    <text x="515" y="308" textAnchor="middle" fill="#94a3b8" fontSize="8">Highest Impact</text>

                    {/* Arrow */}
                    <line x1="570" y1="287" x2="600" y2="287" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Embedding Service */}
                    <rect x="600" y="260" width="130" height="55" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="665" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Embedding</text>
                    <text x="665" y="295" textAnchor="middle" fill="#c4b5fd" fontSize="10">Service</text>
                    <text x="665" y="308" textAnchor="middle" fill="#94a3b8" fontSize="8">GPU Cluster</text>

                    {/* Arrow splits to two stores */}
                    <line x1="730" y1="287" x2="770" y2="287" stroke="#f59e0b" strokeWidth="1.5" />
                    <line x1="770" y1="287" x2="770" y2="262" stroke="#f59e0b" strokeWidth="1.5" />
                    <line x1="770" y1="287" x2="770" y2="312" stroke="#f59e0b" strokeWidth="1.5" />
                    <line x1="770" y1="262" x2="800" y2="262" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />
                    <line x1="770" y1="312" x2="800" y2="312" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Vector DB */}
                    <rect x="800" y="240" width="130" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="2" />
                    <text x="865" y="258" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Vector Database</text>
                    <text x="865" y="275" textAnchor="middle" fill="#7dd3fc" fontSize="9">Distributed HNSW</text>

                    {/* BM25 Index */}
                    <rect x="800" y="295" width="130" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="2" />
                    <text x="865" y="313" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Sparse Index</text>
                    <text x="865" y="330" textAnchor="middle" fill="#7dd3fc" fontSize="9">Elasticsearch / BM25</text>

                    {/* Connecting lines from indexes to retrieval pipeline */}
                    <line x1="865" y1="240" x2="865" y2="178" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,4" />
                    <text x="875" y="210" fill="#38bdf8" fontSize="8">feeds</text>

                    {/* === SHARED INFRASTRUCTURE (Bottom) === */}
                    <text x="30" y="390" fill="#10b981" fontSize="13" fontWeight="bold">SHARED INFRASTRUCTURE</text>
                    <line x1="30" y1="397" x2="1070" y2="397" stroke="#1a3a2a" strokeWidth="1" />

                    {/* Chunk Store */}
                    <rect x="30" y="415" width="150" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="105" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Chunk Store</text>
                    <text x="105" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">Cassandra / DynamoDB</text>
                    <text x="105" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Chunk text + metadata</text>

                    {/* Document Store */}
                    <rect x="210" y="415" width="150" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="285" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Document Store</text>
                    <text x="285" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">AWS S3</text>
                    <text x="285" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Raw documents</text>

                    {/* Cache */}
                    <rect x="390" y="415" width="150" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="465" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Query Cache</text>
                    <text x="465" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">Redis</text>
                    <text x="465" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Results + embeddings</text>

                    {/* Model Serving */}
                    <rect x="570" y="415" width="150" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="645" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Model Serving</text>
                    <text x="645" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">Triton / vLLM</text>
                    <text x="645" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Embedding + LLM</text>

                    {/* GPU Cluster */}
                    <rect x="750" y="415" width="150" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="825" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">GPU Cluster</text>
                    <text x="825" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">H100 / A100</text>
                    <text x="825" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Inference + Embedding</text>

                    {/* Monitoring */}
                    <rect x="930" y="415" width="140" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="1000" y="435" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="1000" y="450" textAnchor="middle" fill="#6ee7b7" fontSize="10">Metrics + Tracing</text>
                    <text x="1000" y="463" textAnchor="middle" fill="#94a3b8" fontSize="8">Latency + Quality</text>

                    {/* === LATENCY BUDGET (Bottom) === */}
                    <text x="30" y="520" fill="#94a3b8" fontSize="12" fontWeight="bold">END-TO-END LATENCY BUDGET (Target: &lt;2000ms)</text>
                    <line x1="30" y1="527" x2="1070" y2="527" stroke="#334155" strokeWidth="1" />

                    {/* Latency bars */}
                    <rect x="30" y="540" width="80" height="28" rx="4" fill="#8b5cf6" opacity="0.8" />
                    <text x="70" y="558" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">Query Enh.</text>
                    <text x="70" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">50ms</text>

                    <rect x="120" y="540" width="60" height="28" rx="4" fill="#f59e0b" opacity="0.8" />
                    <text x="150" y="558" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">Embed</text>
                    <text x="150" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">20ms</text>

                    <rect x="190" y="540" width="100" height="28" rx="4" fill="#38bdf8" opacity="0.8" />
                    <text x="240" y="558" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">Sparse Retr.</text>
                    <text x="240" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">20ms</text>

                    <rect x="300" y="540" width="110" height="28" rx="4" fill="#38bdf8" opacity="0.8" />
                    <text x="355" y="558" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">Dense Retr.</text>
                    <text x="355" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">30ms</text>

                    <rect x="420" y="540" width="50" height="28" rx="4" fill="#10b981" opacity="0.8" />
                    <text x="445" y="558" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="600">Fuse</text>
                    <text x="445" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">5ms</text>

                    <rect x="480" y="540" width="120" height="28" rx="4" fill="#ef4444" opacity="0.8" />
                    <text x="540" y="558" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="600">Re-Rank</text>
                    <text x="540" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">40ms</text>

                    <rect x="610" y="540" width="60" height="28" rx="4" fill="#10b981" opacity="0.8" />
                    <text x="640" y="558" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="600">Ctx</text>
                    <text x="640" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">10ms</text>

                    <rect x="680" y="540" width="250" height="28" rx="4" fill="#818cf8" opacity="0.8" />
                    <text x="805" y="558" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">LLM Generation (TTFT)</text>
                    <text x="805" y="580" textAnchor="middle" fill="#94a3b8" fontSize="9">500-800ms (streaming starts)</text>

                    {/* Total */}
                    <rect x="940" y="540" width="130" height="28" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="1005" y="558" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">Total: ~775ms TTFT</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0,0 8,3 0,6" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0,0 8,3 0,6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0,0 8,3 0,6" fill="#10b981" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Pipeline-by-Pipeline Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Online Query Pipeline (Top Row)',
                      desc: 'The hot path. Every user query traverses this pipeline end-to-end in under 2 seconds. Query Enhancement expands and rewrites the query for better retrieval. Hybrid Retrieval searches both sparse (BM25) and dense (vector) indexes in parallel. RRF Fusion merges results and the Cross-Encoder Re-Ranker selects the most relevant chunks. Context Assembly builds the LLM prompt. LLM Generation produces the grounded answer with citations, streamed token-by-token.',
                    },
                    {
                      title: 'Offline Ingestion Pipeline (Middle Row)',
                      desc: 'The cold path. Documents flow through Kafka for durability, are parsed and cleaned, chunked using semantic boundaries, embedded via GPU cluster, and indexed into both the vector database and sparse index. This pipeline runs continuously, processing ~100K documents/hour. Latency is minutes, not milliseconds — freshness, not speed, is the constraint.',
                    },
                    {
                      title: 'Shared Infrastructure (Bottom Row)',
                      desc: <>The foundation layer. <TechTooltip techId="cassandra">Cassandra</TechTooltip> stores chunk text and metadata for context assembly. <TechTooltip techId="aws-s3">S3</TechTooltip> stores raw documents for audit and reprocessing. <TechTooltip techId="redis">Redis</TechTooltip> caches query embeddings and recent results to avoid redundant computation. <TechTooltip techId="model-serving">Model serving infrastructure</TechTooltip> (Triton/vLLM) manages GPU allocation for both embedding and generation. <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip> provide the compute for all ML workloads.</>,
                    },
                    {
                      title: 'Latency Budget (Bottom Bar)',
                      desc: 'Every millisecond is accounted for. The diagram shows how the 2-second budget is allocated across pipeline stages. LLM generation consumes the largest share (500-800ms for time-to-first-token). The retrieval pipeline must complete in under 200ms total. This budget drives every optimization: we use gRPC instead of REST between services (saving 5-10ms per hop), cache query embeddings (saving 20ms on repeat queries), and run sparse and dense retrieval in parallel (saving 30ms vs sequential).',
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

          {/* ============ DOCUMENT INGESTION PIPELINE ============ */}
          <section id="ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Document Ingestion Pipeline
                </h2>
                <p>
                  The ingestion pipeline transforms raw documents into searchable, embeddable chunks. It is
                  the foundation of the entire RAG system — garbage in, garbage out. A poorly chunked document
                  will produce poor embeddings, which will cause poor retrieval, which will produce poor answers.
                  No amount of re-ranking or prompt engineering can fix bad chunks.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 1: Document Parsing
                </h3>
                <p>
                  Documents arrive in diverse formats. Each format requires specialized extraction:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Format</th>
                        <th>Parser</th>
                        <th>Challenge</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PDF</td>
                        <td><code>PyMuPDF / Unstructured</code></td>
                        <td>Tables, multi-column layouts, scanned pages (OCR)</td>
                        <td>PDFs are the most common enterprise format and the hardest to parse correctly. A table extracted as plain text loses its row-column structure, making the data meaningless.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HTML</td>
                        <td><code>BeautifulSoup / Trafilatura</code></td>
                        <td>Boilerplate removal (nav, footer, ads), nested elements</td>
                        <td>Raw HTML contains 60-80% boilerplate. Without removal, chunks are polluted with navigation menus and cookie banners that dilute the embedding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Markdown</td>
                        <td><code>markdown-it / remark</code></td>
                        <td>Code blocks, tables, frontmatter</td>
                        <td>Easiest format. Headings provide natural section boundaries for chunking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DOCX</td>
                        <td><code>python-docx / Unstructured</code></td>
                        <td>Embedded images, tracked changes, styles</td>
                        <td>Must handle revision history (which version is "current"?) and extract text from text boxes and headers/footers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 2: Chunking — The Most Impactful Design Decision
                </h3>
                <p>
                  Chunking is where most RAG systems succeed or fail. The chunk is the atomic unit of
                  retrieval — it is what gets embedded, indexed, retrieved, and fed to the LLM. Three
                  strategies exist, each with distinct trade-offs:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Fixed-Size Chunking (Naive)',
                      desc: 'Split text every N tokens (e.g., 512 tokens) with M-token overlap. Pros: Simple, deterministic, easy to parallelize. Cons: Splits mid-sentence, mid-paragraph, even mid-table. A chunk that starts with "...continued from previous section" is meaningless without its predecessor. At billion scale, 20-30% of chunks are semantically broken. This approach works for demos but degrades retrieval quality by 15-25% compared to semantic chunking.',
                    },
                    {
                      title: 'Recursive/Structural Chunking (Better)',
                      desc: 'Split on structural boundaries: first by section headers, then by paragraphs, then by sentences, recursing until each chunk is under the size limit. Pros: Respects document structure. A section about "Pricing" stays together. Cons: Requires format-specific logic (Markdown headers vs. PDF section detection). Chunk sizes vary significantly. Works well for well-structured documents (technical docs, articles) but struggles with unstructured text (emails, chat logs).',
                    },
                    {
                      title: 'Semantic Chunking (Best, What We Use)',
                      desc: 'Use an embedding model to measure semantic similarity between consecutive sentences. When the similarity drops below a threshold (indicating a topic boundary), insert a chunk break. Pros: Chunks are topically coherent — each chunk is "about one thing." Cons: Requires embedding every sentence during ingestion (2x compute cost). At billion scale, this 2x cost is justified because it improves retrieval precision by 20-30% (validated by ablation studies at Google and Meta). Better precision means fewer LLM calls with irrelevant context, which saves far more than the extra embedding cost.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 2 ? 'linear-gradient(135deg, #10b981, #059669)' : i === 1 ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: i === 2 ? '0.7rem' : '0.85rem',
                        }}>
                          {i === 2 ? '✓' : i === 1 ? '~' : '✗'}
                        </div>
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
                  Stage 3: Metadata Extraction
                </h3>
                <p>
                  Each chunk is enriched with metadata that enables filtered retrieval and citation tracking:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Chunk Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "chunk_id": "chunk_a1b2c3d4",
  "document_id": "doc_xyz789",
  "text": "Retrieval-Augmented Generation combines...",
  "embedding": [0.023, -0.041, 0.087, ...],  // 768 dimensions
  "metadata": {
    "source_url": "https://arxiv.org/abs/2005.11401",
    "title": "Retrieval-Augmented Generation for NLP Tasks",
    "authors": ["Lewis et al."],
    "section_heading": "3.1 Architecture Overview",
    "page_number": 4,
    "chunk_index": 12,
    "total_chunks": 47,
    "created_at": "2026-02-15T10:30:00Z",
    "document_updated_at": "2026-02-14T08:00:00Z",
    "content_type": "academic_paper",
    "language": "en",
    "token_count": 487
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Metadata Matters for Retrieval Quality</strong>
                    <br />
                    Metadata enables <strong>filtered retrieval</strong>: "Find chunks about pricing from
                    documents published after January 2026." Without metadata filters, the vector search
                    must scan all 50B chunks. With a date filter, it scans only the relevant subset —
                    faster and more precise. Metadata also enables <strong>citation tracking</strong>:
                    the <code>document_id</code>, <code>section_heading</code>, and <code>page_number</code>
                    allow us to tell the user exactly where each piece of information came from.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EMBEDDING & INDEXING ============ */}
          <section id="embedding-indexing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  Embedding & Indexing
                </h2>
                <p>
                  Once chunks are created, they must be converted to vector embeddings and stored in a
                  searchable index. At 50 billion chunks, the choices here directly determine whether the
                  system fits in memory, meets latency targets, and maintains acceptable recall.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Model Selection
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Dimensions</th>
                        <th>Quality (MTEB)</th>
                        <th>Speed</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>text-embedding-3-large</td>
                        <td>3072</td>
                        <td>Highest</td>
                        <td>Slow (API call)</td>
                        <td>Best quality but 4x storage vs 768-dim. API dependency adds latency and cost. Suitable when quality is paramount and corpus is smaller.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>E5-large-v2</td>
                        <td>1024</td>
                        <td>High</td>
                        <td>Medium</td>
                        <td>Good balance of quality and efficiency. Self-hosted — no API dependency. Our recommended choice for billion-scale systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>all-MiniLM-L6-v2</td>
                        <td>384</td>
                        <td>Medium</td>
                        <td>Very Fast</td>
                        <td>6x faster than E5-large. Acceptable for applications where latency and cost matter more than peak accuracy. Good for initial MVP.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: E5-large-v2 (768 dimensions)</strong> — Self-hosted on{' '}
                  <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip> for zero API dependency. Dimensions
                  reduced from 1024 to 768 via Matryoshka Representation Learning (truncating the embedding
                  with only 2% quality loss, but 25% memory savings at 50B scale = 37.5TB saved).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Approximate Nearest Neighbor Search is Necessary
                </h3>
                <p>
                  Exact nearest neighbor search computes the distance between the query vector and every
                  vector in the index. At 50 billion vectors, that is 50 billion distance computations per
                  query. Even at 1 nanosecond per computation (optimistic), that is 50 seconds per query.
                  At 10K QPS, we would need 500,000 seconds of compute per second. This is physically
                  impossible with exact search.
                </p>
                <p>
                  Approximate Nearest Neighbor (ANN) algorithms reduce the search space by orders of magnitude
                  at the cost of a small recall loss (typically 95-99% of exact results are still found):
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Index Type</th>
                        <th>How It Works</th>
                        <th>Recall@10</th>
                        <th>Latency</th>
                        <th>Memory</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HNSW</td>
                        <td>Multi-layer navigable graph. Starts at top layer (sparse), navigates to bottom layer (dense).</td>
                        <td>98-99%</td>
                        <td>&lt;5ms</td>
                        <td>Very High</td>
                        <td>When recall is critical and memory is available.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IVF-PQ</td>
                        <td>Clusters vectors (IVF), compresses each (PQ). Searches only relevant clusters.</td>
                        <td>90-95%</td>
                        <td>&lt;10ms</td>
                        <td>Low</td>
                        <td>Billion+ scale where memory is the bottleneck. Our primary choice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DiskANN</td>
                        <td>HNSW-like graph on SSD. In-memory navigation with disk-based vector storage.</td>
                        <td>95-97%</td>
                        <td>&lt;20ms</td>
                        <td>Very Low</td>
                        <td>When corpus is too large even for PQ-compressed in-memory storage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: IVF-PQ with HNSW for high-value segments.</strong> The bulk of the 50B
                  vectors use IVF-PQ (compressed to ~96 bytes each, total ~4.5TB in RAM). For the most
                  frequently accessed document segments (e.g., last 30 days), we maintain a full-precision
                  HNSW index (~500M vectors, ~300GB) for maximum recall. This two-tier approach mirrors
                  how databases use hot/cold storage.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Batch Embedding Pipeline
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Embedding Service</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class EmbeddingService:
    """
    Batch embedding service running on GPU cluster.
    Uses dynamic batching to maximize GPU utilization.
    """
    def __init__(self, model_name="intfloat/e5-large-v2"):
        self.model = SentenceTransformer(model_name)
        self.model.to("cuda")
        self.batch_queue = asyncio.Queue(maxsize=1000)

    async def embed_chunks(self, chunks: List[str]) -> np.ndarray:
        # Prefix with "passage: " for E5 models (instruction-tuned)
        prefixed = [f"passage: {chunk}" for chunk in chunks]

        # Dynamic batching: group requests arriving within 5ms
        # to maximize GPU utilization (batch of 1 = 30% util,
        # batch of 64 = 85% util)
        embeddings = self.model.encode(
            prefixed,
            batch_size=64,
            normalize_embeddings=True,
            show_progress_bar=False,
        )

        # Truncate from 1024 to 768 dims (Matryoshka)
        return embeddings[:, :768]

    async def embed_query(self, query: str) -> np.ndarray:
        # Prefix with "query: " (asymmetric embedding)
        prefixed = f"query: {query}"
        embedding = self.model.encode(
            [prefixed],
            normalize_embeddings=True,
        )
        return embedding[0, :768]`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Asymmetric Embedding (query: vs passage:)?</strong>
                    <br />
                    Queries and documents have different linguistic properties. Queries are short ("how does
                    HNSW work?") while passages are long explanatory text. Instruction-tuned models like E5
                    use different prefixes to encode queries and passages into the same vector space but with
                    awareness of their different roles. This improves retrieval accuracy by 3-5% compared to
                    symmetric embedding. At 10K QPS, that 3-5% prevents hundreds of queries per second from
                    returning irrelevant results.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HYBRID RETRIEVAL ============ */}
          <section id="hybrid-retrieval">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Hybrid Retrieval
                </h2>
                <p>
                  Hybrid retrieval combines sparse (keyword) and dense (semantic) search to compensate for
                  each method's weaknesses. This is not a theoretical nicety — it is a <strong>measured,
                  consistent improvement</strong> validated across every major RAG benchmark.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Hybrid Consistently Outperforms Single-Mode Retrieval
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Example</th>
                        <th>Best Retrieval Mode</th>
                        <th>Why the Other Mode Fails</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact term lookup</td>
                        <td>"error code ERR_CONNECTION_REFUSED"</td>
                        <td style={{ color: '#10b981' }}>Sparse (BM25)</td>
                        <td>Dense models treat "ERR_CONNECTION_REFUSED" as unknown tokens. The embedding is noisy. BM25 matches the exact string instantly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic / Paraphrase</td>
                        <td>"How to make a model run faster"</td>
                        <td style={{ color: '#10b981' }}>Dense (Vector)</td>
                        <td>BM25 matches "faster" and "model" individually but misses documents about "inference optimization" or "latency reduction." Dense models capture the semantic intent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mixed intent</td>
                        <td>"HNSW algorithm performance benchmarks"</td>
                        <td style={{ color: '#10b981' }}>Hybrid</td>
                        <td>Needs exact match on "HNSW" (sparse) AND semantic understanding of "performance benchmarks" (dense). Neither mode alone captures both.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Abbreviation / Jargon</td>
                        <td>"k8s pod scheduling"</td>
                        <td style={{ color: '#10b981' }}>Hybrid</td>
                        <td>BM25 matches "k8s" if it appears verbatim. Dense matches documents that say "Kubernetes" instead. Neither alone catches both forms.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Reciprocal Rank Fusion (RRF)
                </h3>
                <p>
                  After both sparse and dense retrieval return their top-K results, we need to merge them
                  into a single ranked list. Reciprocal Rank Fusion is the standard approach because it
                  is parameter-free and robust:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Reciprocal Rank Fusion</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def reciprocal_rank_fusion(
    sparse_results: List[str],   # chunk_ids from BM25
    dense_results: List[str],    # chunk_ids from vector search
    k: int = 60                  # constant to prevent rank-0 dominance
) -> List[Tuple[str, float]]:
    """
    Merge sparse and dense retrieval results using RRF.

    WHY RRF over simple score combination?
    - Sparse (BM25) scores and dense (cosine) scores are on
      different scales. BM25 scores range 0-30+; cosine 0-1.
      Normalizing is fragile (depends on score distribution).
    - RRF uses RANKS, not scores. Rank 1 in BM25 and Rank 1 in
      vector search contribute equally regardless of raw score.
    - The constant k=60 prevents the #1 result from dominating.

    Research shows RRF matches or outperforms learned fusion
    methods while requiring zero training data.
    """
    rrf_scores = defaultdict(float)

    for rank, chunk_id in enumerate(sparse_results):
        rrf_scores[chunk_id] += 1.0 / (k + rank + 1)

    for rank, chunk_id in enumerate(dense_results):
        rrf_scores[chunk_id] += 1.0 / (k + rank + 1)

    # Sort by combined RRF score (highest first)
    fused = sorted(rrf_scores.items(), key=lambda x: -x[1])

    # Deduplicate near-identical chunks
    deduped = deduplicate_chunks(fused, similarity_threshold=0.9)

    return deduped[:100]  # Top 100 for re-ranking stage`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Parallel Execution is Critical</strong>
                    <br />
                    Sparse retrieval (20ms) and dense retrieval (30ms) run in <strong>parallel</strong>, not
                    sequentially. Using <TechTooltip techId="grpc">gRPC</TechTooltip> with async calls, both complete within
                    ~30ms total instead of 50ms sequential. At 10K QPS, this saves 200 million milliseconds
                    per day — equivalent to 2.3 days of cumulative user wait time saved daily.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RE-RANKING ============ */}
          <section id="re-ranking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Re-Ranking
                </h2>
                <p>
                  Re-ranking is the stage that transforms "good enough" retrieval into "highly precise"
                  retrieval. It is the difference between returning 10 somewhat-relevant chunks and
                  returning 10 exactly-right chunks. This matters enormously because the LLM's answer
                  quality is directly proportional to the relevance of the context it receives.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Re-Ranking Dramatically Improves Precision
                </h3>
                <p>
                  The retrieval stage uses <strong>bi-encoder</strong> models: the query and each document
                  are embedded independently, and relevance is estimated via dot product. This independence
                  is what makes retrieval fast (pre-compute document embeddings, compute query embedding
                  once, compare via simple math). But it limits accuracy because the model never sees
                  the query and document together — it cannot capture fine-grained word-level interactions.
                </p>
                <p>
                  A <strong>cross-encoder</strong> re-ranker processes the query and candidate together
                  through a full{' '}
                  <TechTooltip techId="transformer">transformer</TechTooltip>. Every word in the query attends
                  to every word in the candidate. This captures interactions that bi-encoders miss:
                  negation ("NOT including deprecated"), entity relationships ("revenue of company X, not
                  company Y"), and contextual nuance.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>NDCG@10</th>
                        <th>Latency per Query</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bi-Encoder Only (No Re-Rank)</td>
                        <td>0.42</td>
                        <td>~30ms</td>
                        <td>Fast but misses fine-grained relevance. Good enough for initial filtering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Cross-Encoder Re-Rank (Top 100)</td>
                        <td>0.58 (+38%)</td>
                        <td>~70ms total</td>
                        <td>Full attention captures word interactions. 100 candidates x 0.4ms each = 40ms added.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Cross-Encoder Re-Rank (Top 1000)</td>
                        <td>0.61 (+45%)</td>
                        <td>~430ms total</td>
                        <td>Marginal gain does not justify 6x latency increase. Violates our 200ms retrieval budget.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: Re-rank top 100 candidates.</strong> The jump from 0.42 to 0.58
                  NDCG@10 is massive — it means 38% more relevant chunks in the LLM's context window.
                  Re-ranking top 1000 gains only an additional 3 points but blows the latency budget.
                </p>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Cross-Encoder Re-Ranking</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class ReRanker:
    """
    Cross-encoder re-ranker using a fine-tuned model.
    Runs on GPU for batch inference.
    """
    def __init__(self):
        self.model = CrossEncoder(
            "cross-encoder/ms-marco-MiniLM-L-12-v2",
            max_length=512,
            device="cuda"
        )

    async def rerank(
        self,
        query: str,
        candidates: List[Chunk],  # Top 100 from fusion
        top_k: int = 10
    ) -> List[ScoredChunk]:
        # Create (query, passage) pairs for cross-encoder
        pairs = [(query, chunk.text) for chunk in candidates]

        # Batch inference on GPU — 100 pairs in ~40ms
        scores = self.model.predict(
            pairs,
            batch_size=100,
            show_progress_bar=False,
        )

        # Sort by cross-encoder score
        scored = [
            ScoredChunk(chunk=c, relevance_score=s)
            for c, s in zip(candidates, scores)
        ]
        scored.sort(key=lambda x: -x.relevance_score)

        return scored[:top_k]`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>GPU Capacity for Re-Ranking at 10K QPS</strong>
                    <br />
                    Each re-ranking request processes 100 candidates in ~40ms on a single GPU. One GPU
                    handles 25 QPS (1000ms / 40ms). At 10K QPS, we need ~400 GPUs for re-ranking alone.
                    This is significant but still 4x less than the ~1,700 GPUs needed for LLM generation.
                    The cost is justified by the 38% improvement in retrieval precision, which directly
                    reduces wasted LLM computation on irrelevant context.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTEXT ASSEMBLY ============ */}
          <section id="context-assembly">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Context Assembly & Prompt Engineering
                </h2>
                <p>
                  Context assembly is the bridge between retrieval and generation. It takes the top-K
                  re-ranked chunks and constructs a prompt that enables the LLM to generate a grounded,
                  cited, and coherent answer.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Context Ordering and Selection Matter
                </h3>
                <p>
                  Research from Stanford ("Lost in the Middle," Liu et al. 2023) demonstrated that LLMs
                  pay disproportionate attention to information at the <strong>beginning and end</strong> of
                  the context window, and tend to ignore information in the middle. This means the order
                  in which we place retrieved chunks in the prompt directly affects which information the
                  LLM uses in its answer.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Strategy 1: Relevance-descending (naive):</strong> Place the most relevant chunk first.
                    Problem: the second and third most relevant chunks land in the "dead zone" (middle), where
                    LLMs tend to ignore them.
                  </li>
                  <li>
                    <strong>Strategy 2: Bookend ordering (what we use):</strong> Place the most relevant chunks at
                    positions 1, 2, and N (last). Place less relevant chunks in the middle. This exploits the
                    primacy and recency bias of transformer attention.
                  </li>
                  <li>
                    <strong>Strategy 3: Chronological ordering:</strong> When chunks are from the same document,
                    maintain their original order. This preserves narrative coherence and helps the LLM
                    follow multi-step reasoning that spans paragraphs.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Prompt Template
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Prompt Template</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`You are a knowledgeable assistant. Answer the user's question using ONLY
the information provided in the sources below. If the sources do not
contain enough information to fully answer the question, say so explicitly.

For each claim in your answer, cite the source using [Source N] format,
where N corresponds to the source number. Every factual statement MUST
have a citation.

SOURCES:

[Source 1] (Document: "HNSW Algorithm Paper", Page 4, Section 3.1)
Hierarchical Navigable Small World graphs construct a multi-layer
graph where each layer contains a subset of the nodes...

[Source 2] (Document: "Vector DB Benchmarks 2025", Page 12)
At 1 billion vectors, HNSW achieves 98.5% recall@10 with an
average query latency of 2.3ms on a single node...

[Source 3] (Document: "Scaling Vector Search", Section: Sharding)
When the index exceeds single-node memory, horizontal sharding
across N nodes with query fan-out provides linear scalability...

---

USER QUESTION: {query}

INSTRUCTIONS:
- Be precise and factual
- Cite every claim with [Source N]
- If sources disagree, mention both perspectives
- If the answer requires information not in the sources, state what is missing
- Keep the response concise but complete`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Context Window Management
                </h3>
                <p>
                  Modern LLMs support 128K+ token context windows. But filling the entire window is
                  both expensive and counterproductive:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Chunks in Context</th>
                        <th>Total Tokens</th>
                        <th>LLM Cost</th>
                        <th>Answer Quality</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3 chunks</td>
                        <td>~2K</td>
                        <td>Baseline</td>
                        <td>72%</td>
                        <td>Often misses important context. Insufficient for complex questions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7 chunks (our choice)</td>
                        <td>~5K</td>
                        <td>2.5x</td>
                        <td>89%</td>
                        <td>Sweet spot. Enough context for thorough answers without noise dilution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>15 chunks</td>
                        <td>~10K</td>
                        <td>5x</td>
                        <td>85%</td>
                        <td>Quality DECREASES. Irrelevant chunks introduce noise that confuses the LLM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30 chunks</td>
                        <td>~20K</td>
                        <td>10x</td>
                        <td>78%</td>
                        <td>Significant quality regression. "Lost in the middle" effect dominates. 10x cost for worse results.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Insight: More Context is Not Better Context</strong>
                    <br />
                    This is counterintuitive. Many engineers assume "more context = more information = better
                    answers." In practice, the signal-to-noise ratio degrades as you add more chunks. The
                    re-ranking stage exists precisely to select the 7 best chunks from 100 candidates, not
                    to dump all 100 into the prompt. Quality of context selection matters more than quantity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CITATION & GROUNDING ============ */}
          <section id="citation-grounding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📎</span>
                  Citation & Grounding
                </h2>
                <p>
                  Citation tracking is what separates a production RAG system from a prototype. Without
                  citations, the user has no way to verify whether the answer is grounded in real documents
                  or hallucinated by the LLM. In regulated industries (healthcare, legal, finance),
                  ungrounded answers are not just unhelpful — they are liability risks.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Grounding Prevents Hallucination
                </h3>
                <p>
                  LLMs hallucinate for two reasons: (1) the training data contained incorrect information
                  that was memorized, and (2) the model generates plausible-sounding text that has no
                  factual basis. RAG with citations addresses both:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Grounding constraint:</strong> The prompt instructs the LLM to ONLY use
                    information from the provided sources. If the LLM's parametric knowledge disagrees
                    with the sources, the sources win.
                  </li>
                  <li>
                    <strong>Citation verification:</strong> After generation, a post-processing step
                    verifies that each [Source N] citation actually supports the claim it is attached
                    to. If a citation is fabricated or misattributed, the system flags it.
                  </li>
                  <li>
                    <strong>Abstention:</strong> When the retrieved sources do not contain sufficient
                    information, the system explicitly says "I don't have enough information to answer
                    this" rather than hallucinating. A confident wrong answer is worse than an honest
                    "I don't know."
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Citation Verification Pipeline
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Citation Verification</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class CitationVerifier:
    """
    Post-generation verification of citations.
    Ensures every claim is actually supported by its cited source.
    """

    def verify_citations(
        self,
        generated_answer: str,
        sources: Dict[int, Chunk],
    ) -> VerificationResult:
        # 1. Extract claims and their citations
        claims = self.extract_claims_with_citations(generated_answer)

        verified = []
        for claim in claims:
            source_chunk = sources.get(claim.source_number)
            if source_chunk is None:
                # Fabricated citation — LLM cited a non-existent source
                verified.append(VerifiedClaim(
                    claim=claim,
                    status="FABRICATED",
                    confidence=0.0,
                ))
                continue

            # 2. Check if the source actually supports the claim
            # Use NLI (Natural Language Inference) model:
            # premise (source text) + hypothesis (claim)
            # classify as ENTAILS, CONTRADICTS, or NEUTRAL
            nli_result = self.nli_model.predict(
                premise=source_chunk.text,
                hypothesis=claim.text,
            )

            if nli_result.label == "ENTAILS":
                status = "VERIFIED"
            elif nli_result.label == "CONTRADICTS":
                status = "CONTRADICTED"
            else:
                status = "UNSUPPORTED"

            verified.append(VerifiedClaim(
                claim=claim,
                status=status,
                confidence=nli_result.score,
            ))

        return VerificationResult(
            claims=verified,
            overall_grounding_score=self._calc_score(verified),
        )`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Latency Trade-off: Inline vs Post-hoc Verification</strong>
                    <br />
                    Full NLI-based verification adds 50-100ms per response. For real-time applications,
                    we run verification <strong>asynchronously</strong> — the streamed response includes
                    citations inline, and verification results appear as confidence badges after the
                    response completes. For high-stakes applications (medical, legal), verification runs
                    synchronously and the response is held until verification passes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INDEX MANAGEMENT AT SCALE ============ */}
          <section id="index-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗂️</span>
                  Index Management at Scale
                </h2>
                <p>
                  Index management is the hardest operational challenge in a billion-scale RAG system.
                  Building the initial index is a one-time effort. Keeping it fresh, consistent, and
                  performant as documents are added, updated, and deleted — while serving 10K QPS
                  of queries — is the ongoing challenge that separates prototypes from production systems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Sharding Strategy
                </h3>
                <p>
                  The 50B-vector index cannot fit on a single node. We shard across hundreds of nodes
                  using <TechTooltip techId="consistent-hashing">consistent hashing</TechTooltip> on{' '}
                  <code>chunk_id</code>:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Why consistent hashing (not range-based)?</strong> When we add new nodes to handle
                    growth, only 1/N of the data needs to migrate. With range-based sharding, adding a node
                    could require reshuffling half the data — a multi-day migration during which queries see
                    stale results.
                  </li>
                  <li>
                    <strong>Query fan-out:</strong> Every query is sent to ALL shards in parallel. Each shard
                    returns its local top-K results, and a coordinator merges them into a global top-K. This
                    is the standard approach for distributed vector search (used by Milvus, Weaviate, Qdrant).
                  </li>
                  <li>
                    <strong>Replication factor: 3.</strong> Each shard is replicated to 3 nodes. If one node
                    fails, queries are served by replicas. At 10K QPS across ~100 shards, each shard handles
                    ~100 QPS — well within single-node capacity.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Incremental Index Updates
                </h3>
                <p>
                  The freshness requirement (&lt;1 hour for new documents) means we cannot rely solely on
                  periodic batch re-indexing. Our approach uses a <strong>two-tier index</strong>:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Tier 1: Real-Time Index (Mutable)',
                      desc: 'New documents are embedded and inserted into a small, mutable HNSW index. This index holds the last 24 hours of documents (~2.4M chunks). It supports fast inserts (O(log n) per insertion in HNSW) and is fully searchable within seconds of ingestion. Trade-off: HNSW on a small, frequently-modified index has slightly lower recall than a batch-optimized index.',
                    },
                    {
                      title: 'Tier 2: Bulk Index (Read-Optimized)',
                      desc: 'Every 6 hours, the real-time index is merged into the bulk IVF-PQ index. The bulk index is rebuilt with optimized cluster centroids, maximizing recall. During the merge, queries fan out to BOTH indexes. The merge is atomic — the old bulk index is swapped for the new one in a single operation, using blue-green deployment at the shard level.',
                    },
                    {
                      title: 'Deletion: Tombstone + Compaction',
                      desc: 'When a document is deleted or updated, its chunks are marked with tombstones in both indexes. Tombstoned chunks are excluded from query results at read time. During the next bulk rebuild, tombstoned chunks are physically removed. This avoids the expensive operation of removing individual vectors from a graph-based index (which can degrade HNSW graph connectivity).',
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
                    <strong>Why Two-Tier Indexing (Not Just Real-Time)?</strong>
                    <br />
                    A single mutable HNSW index at 50B scale would require constant graph maintenance as
                    vectors are inserted and deleted. HNSW inserts are O(log n) but cause cascading neighbor
                    updates that degrade query latency under high write load. By keeping the mutable index
                    small (last 24 hours) and periodically merging into a read-optimized bulk index, we
                    get fast writes AND fast reads. This is the same principle behind LSM-tree databases
                    (Cassandra, RocksDB) — small mutable memtable + large immutable SSTables.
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
                      icon: '🧬',
                      title: 'Embedding Service Scaling',
                      desc: <>The <TechTooltip techId="embedding-model">embedding service</TechTooltip> must handle two distinct workloads: (1) online query embedding at 10K QPS (latency-critical, single embedding per query, &lt;20ms) and (2) offline batch embedding during ingestion (throughput-critical, thousands of chunks per batch). We separate these into distinct pools on the <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip>. Online pool: dedicated GPUs with no batching delay. Offline pool: large batch sizes for maximum GPU utilization. Auto-scaling adds offline GPUs during ingestion spikes.</>,
                    },
                    {
                      icon: '🔢',
                      title: 'Vector DB Sharding',
                      desc: <>The <TechTooltip techId="vector-database">vector database</TechTooltip> is sharded using <TechTooltip techId="consistent-hashing">consistent hashing</TechTooltip> across ~100 shards with replication factor 3. Each query fans out to all shards via <TechTooltip techId="grpc">gRPC</TechTooltip>, and results are merged at the coordinator. Adding shards is transparent — consistent hashing ensures only 1/N data migration. We use separate read replicas for query serving and write replicas for ingestion to prevent write amplification from affecting query latency.</>,
                    },
                    {
                      icon: '🤖',
                      title: 'LLM Inference Scaling',
                      desc: <><TechTooltip techId="model-serving">Model serving</TechTooltip> for LLM generation uses vLLM with PagedAttention for 2-4x throughput vs naive serving. Continuous batching groups requests arriving within 50ms into a single batch, maximizing GPU utilization (85% vs 30% with individual requests). KV-cache sharing across similar queries reduces redundant computation. Auto-scaling based on GPU utilization and queue depth ensures capacity matches demand.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Query Result Caching',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> caches at three levels: (1) query embedding cache — identical queries skip the embedding step (saves 20ms), (2) retrieval result cache — identical queries skip the full retrieval pipeline (saves 100ms), (3) full response cache — identical queries return the cached LLM response instantly. Cache hit rates in enterprise RAG systems are typically 15-30%. At 10K QPS, a 25% cache hit rate eliminates 2,500 LLM inference calls per second — saving ~1 GPU per second of compute.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Async Ingestion Pipeline',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples document submission from processing. When a document is uploaded, it is immediately acknowledged and placed in a Kafka topic. Consumers process documents asynchronously: parsing, chunking, embedding, and indexing happen in the background. If the embedding service is temporarily overwhelmed, documents queue in Kafka (retained for 7 days) without affecting query serving. Consumer groups auto-scale based on lag.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Multi-Region Deployment',
                      desc: <>For global deployment, each region maintains a full replica of the vector index and sparse index. <TechTooltip techId="load-balancer">Load balancers</TechTooltip> route queries to the nearest region (&lt;50ms vs 200ms+ cross-continent). Document ingestion writes to a primary region and replicates to others via Kafka MirrorMaker. Replication lag is typically 5-30 seconds — acceptable for our 1-hour freshness SLA. The LLM inference pool can be region-specific to comply with data residency requirements.</>,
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
                  ask: "What would fail first if query volume doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Service Latency Spikes</td>
                        <td>Online query embedding competes with batch ingestion for GPU cycles. A large ingestion batch starves query embeddings.</td>
                        <td>Separate GPU pools for online (dedicated, never batched with ingestion) and offline (auto-scaling, lower priority). Priority queuing ensures online requests preempt offline batches.</td>
                        <td>Query latency spikes to 200ms+ during ingestion, violating the 20ms embedding budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Search Recall Degradation</td>
                        <td>As the index grows, ANN recall degrades (IVF-PQ clusters become less distinct) and query latency increases.</td>
                        <td>Periodic index rebuilding with updated centroids (every 24 hours). Adaptive nprobe parameter that increases cluster scanning when recall drops below 95%. Monitor recall via shadow evaluation against exact search on a sample.</td>
                        <td>Gradual recall degradation — users notice less relevant results over weeks. Insidious because there is no hard failure, just slow quality erosion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale Index Problem</td>
                        <td>Document updated but old chunks still in the index. User retrieves outdated information.</td>
                        <td>Tombstone-based deletion with read-time filtering. Version vector per document — at retrieval time, check if retrieved chunk's version matches current document version. Cache document versions in Redis for fast lookup.</td>
                        <td>Users receive confidently wrong answers based on outdated documents. Trust in the system erodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Window Saturation</td>
                        <td>Complex queries retrieve chunks from 10+ documents. Context fills with partial information from many sources.</td>
                        <td>Document-level deduplication: if 5 chunks from the same document appear in top-K, merge them into a single longer passage. Max 3 documents per context to ensure depth over breadth. Query decomposition for multi-part questions.</td>
                        <td>LLM generates shallow answers that touch many topics but deeply address none.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LLM GPU Exhaustion</td>
                        <td>At peak 10K QPS, all 1,700 GPUs are saturated. New requests queue, increasing latency beyond 2 seconds.</td>
                        <td>Request prioritization (paid users &gt; free). Graceful degradation: when GPU queue exceeds threshold, reduce context from 7 chunks to 3 (faster generation) or return retrieval-only results without generation. Auto-scaling with 60-second spin-up for new GPU instances.</td>
                        <td>All users experience 5-10 second latency. System appears "down" even though it is technically serving requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag (Ingestion)</td>
                        <td>Burst of 1M documents uploaded (e.g., bulk migration). Embedding service cannot keep up.</td>
                        <td>Auto-scale embedding GPU pool based on Kafka consumer lag. Backpressure: when lag exceeds 1 hour, throttle new document submissions with HTTP 429. Kafka retains messages for 7 days — no data loss, just delay.</td>
                        <td>New documents not searchable for hours or days. Freshness SLA violated.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you've built real systems. Say: "The
                    biggest operational risk in this design is stale index consistency when documents are
                    updated. Here's the version-vector approach I'd use to mitigate it..." This instantly
                    signals senior-level thinking and production experience.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Larger chunks (512 tokens) vs smaller (128 tokens)</td>
                        <td>More context per chunk, fewer chunks needed in prompt, lower storage/index costs</td>
                        <td>Coarser retrieval granularity. A 512-token chunk about two topics gets retrieved for both but is only relevant to one.</td>
                        <td>At 50B chunks, storage and index size are the binding constraint. 512-token chunks mean 4x fewer vectors. Semantic chunking mitigates the precision loss by ensuring each chunk is topically coherent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recall vs Precision in retrieval</td>
                        <td>High recall (retrieve 100 candidates) ensures we don't miss the best chunk</td>
                        <td>Lower precision in initial retrieval — many of the 100 candidates are irrelevant</td>
                        <td>The re-ranker handles the precision problem. It is cheaper to retrieve 100 and re-rank down to 10 than to build a retrieval system that directly finds the best 10 from 50B. Two-stage pipelines are the industry standard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency vs Thoroughness</td>
                        <td>Sub-2-second responses feel interactive and natural</td>
                        <td>Cannot re-rank 1000 candidates, cannot run multiple retrieval iterations, cannot self-verify every claim</td>
                        <td>Users abandon queries after 3 seconds. A thorough but slow system gets less usage than a fast, slightly-less-thorough system. We offer an "in-depth analysis" mode with relaxed latency for users who want thoroughness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost vs Quality (IVF-PQ vs HNSW)</td>
                        <td>IVF-PQ reduces memory by 30x (150TB to 4.5TB). Fits in a reasonable cluster.</td>
                        <td>~5% recall loss compared to full-precision HNSW</td>
                        <td>150TB of RAM costs ~$2M/month at cloud prices. 4.5TB costs ~$60K/month. The 5% recall loss is recovered by the re-ranking stage. Without PQ compression, the system is economically unviable at billion scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid retrieval vs Dense-only</td>
                        <td>10-20% better recall across query types</td>
                        <td>Must maintain TWO indexes (vector DB + Elasticsearch), doubling operational complexity</td>
                        <td>The 10-20% recall improvement means millions of better-answered queries daily. The operational cost of a second index is well-understood (Elasticsearch is mature technology). The quality gain justifies the operational overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming generation vs Complete response</td>
                        <td>Time-to-first-token of 500ms feels instant. Users start reading immediately.</td>
                        <td>Cannot fully verify citations before showing them. Must stream citation markers and verify post-hoc.</td>
                        <td>In practice, 98%+ of citations pass verification. The 2% that fail are flagged after streaming completes. Users strongly prefer streaming even with this small verification risk.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fundamental RAG Trade-off Triangle</strong>
                    <br />
                    Every RAG system navigates a triangle of <strong>Quality</strong> (retrieval precision +
                    answer accuracy), <strong>Latency</strong> (time to first token), and <strong>Cost</strong>
                    (GPU compute + storage). You can optimize any two at the expense of the third:
                    <br /><br />
                    High Quality + Low Latency = Very Expensive (massive GPU fleet for re-ranking + generation)
                    <br />
                    High Quality + Low Cost = Slow (batch processing, larger re-ranking windows, smaller models)
                    <br />
                    Low Latency + Low Cost = Lower Quality (skip re-ranking, smaller embedding models, fewer chunks)
                    <br /><br />
                    Our design optimizes for Quality and Latency, accepting higher cost. This is the correct
                    trade-off for an enterprise knowledge system where the cost of wrong answers (lost
                    productivity, bad decisions) far exceeds GPU costs.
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
                  <li><span>1.</span>"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" by Lewis et al. (2020) — The original RAG paper from Meta AI. Defines the architecture pattern.</li>
                  <li><span>2.</span>"Lost in the Middle: How Language Models Use Long Contexts" by Liu et al. (2023, Stanford) — Critical research on context window position effects that drives our bookend ordering strategy.</li>
                  <li><span>3.</span>"Efficient and Robust Approximate Nearest Neighbor Search Using HNSW Graphs" by Malkov & Yashunin (2018) — The foundational paper for HNSW, the most widely-used ANN index.</li>
                  <li><span>4.</span>"Product Quantization for Nearest Neighbor Search" by Jegou et al. (2011) — How PQ compression enables billion-scale vector search in limited memory.</li>
                  <li><span>5.</span>"DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node" by Jayaram Subramanya et al. (2019, Microsoft) — SSD-based ANN for when even PQ-compressed indexes exceed RAM.</li>
                  <li><span>6.</span>"Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods" by Cormack et al. (2009) — Why RRF is the standard fusion method for hybrid retrieval.</li>
                  <li><span>7.</span>"Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks" by Reimers & Gurevych (2019) — Efficient bi-encoder architecture enabling real-time dense retrieval.</li>
                  <li><span>8.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on distributed indexes, streaming, and consistency models.</li>
                  <li><span>9.</span>"LlamaIndex Documentation" — Practical patterns for document ingestion, chunking, and retrieval pipeline design.</li>
                  <li><span>10.</span>"Milvus Architecture Documentation" — Distributed vector database design, sharding, and query execution at billion scale.</li>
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
                    { id: 'gpu-cluster', name: 'GPU Cluster', icon: '🎮' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'consistent-hashing', name: 'Consistent Hashing', icon: '#️⃣' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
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

export default RAGAtScale;
