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
  { id: 'cross-modal-embedding', label: 'Cross-Modal Embedding Space' },
  { id: 'multimodal-indexing', label: 'Multi-Modal Indexing' },
  { id: 'query-processing', label: 'Query Processing' },
  { id: 'reranking-fusion', label: 'Re-Ranking & Fusion' },
  { id: 'ingestion-pipeline', label: 'Ingestion Pipeline' },
  { id: 'evaluation-metrics', label: 'Evaluation & Metrics' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MultimodalRetrieval() {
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
            <h1 className="problem-detail__title">Design a Multimodal Retrieval System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #84</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Google, OpenAI, Meta, Pinterest, Amazon</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a system that retrieves relevant results across text, image, audio, and video modalities from a single query in any modality</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ indexed items, 50K QPS, sub-200ms p99 latency, 6+ modalities</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Cross-modal embedding alignment, multi-index fusion, re-ranking heterogeneous results, real-time ingestion</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">CLIP/BLIP-2/ImageBind encoders, Pinecone/Weaviate vector DBs, Kafka, PyTorch, S3, Kubernetes</span>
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
                  A multimodal retrieval system accepts a query in one modality — text, image, audio, or video —
                  and returns the most semantically relevant results across all modalities. When a user types
                  {' '}<strong>"golden retriever playing in the snow"</strong>, the system should return matching
                  photographs, video clips, audio descriptions, and related text documents, all ranked by
                  cross-modal relevance.
                </p>
                <p>
                  This is fundamentally different from traditional unimodal search. A keyword search engine matches
                  lexical tokens. An image search engine matches visual features. A multimodal retrieval system
                  must project all modalities into a <strong>shared semantic embedding space</strong> where
                  {' '}<em>meaning</em> is the unit of comparison — not pixels, not tokens, not waveforms.
                </p>
                <p>
                  Companies like Google (Lens and Multisearch), OpenAI (CLIP and DALL-E retrieval), Meta
                  (ImageBind), Pinterest (visual discovery), and Amazon (product search across text and images)
                  have invested billions in this technology. It is one of the most challenging system design
                  problems because it sits at the intersection of ML infrastructure, distributed systems,
                  and information retrieval at massive scale.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying which modalities are in scope. A system that handles text-to-image
                    retrieval is significantly simpler than one that handles any-to-any retrieval across six
                    modalities. Ask the interviewer: "Should we support any query modality retrieving any
                    result modality, or are there specific pairs we should focus on?"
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
                  Before thinking about servers, databases, or any technology, ask: <strong>what does this
                  system actually do?</strong> A multimodal retrieval system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Accept content in any modality (images, text, audio, video), preprocess it, generate embeddings, and store them in searchable indexes.</li>
                  <li><strong>Query path:</strong> Accept a query in any modality, encode it into the shared embedding space, search across all modality indexes, fuse results, re-rank, and return.</li>
                  <li><strong>Alignment:</strong> Maintain a shared embedding space where semantically similar content across modalities maps to nearby vectors.</li>
                  <li><strong>Evaluation:</strong> Continuously measure cross-modal retrieval quality and detect embedding drift or alignment degradation.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>asymmetry between ingestion and query</strong>.
                  Ingestion can be asynchronous and batch-oriented (minutes of latency is acceptable). Query
                  must be synchronous and real-time (sub-200ms). This single observation drives the entire
                  architecture toward offline embedding precomputation and online approximate nearest neighbor search.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with "The fundamental challenge here is projecting
                    heterogeneous modalities into a shared semantic space while maintaining alignment quality
                    at scale," they immediately know you understand the core difficulty — not just the
                    infrastructure plumbing.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to allocate
                  design time correctly:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Modal Embedding Alignment</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Projecting text, image, audio, and video into a single space where semantic similarity is preserved across modalities. The modality gap problem means naive contrastive training leaves systematic offsets between modalities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Modal Re-Ranking</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Ranking a photo, a video clip, and a text document on the same results page by semantic relevance to a query. Traditional learning-to-rank features (BM25, click-through rate) are modality-specific.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Index ANN Search</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Querying multiple vector indexes (one per modality) in parallel, merging results, and staying under 200ms latency. Each index may use different quantization and sharding strategies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Processing 100M+ new items per day across modalities. Each modality requires different preprocessing (image resizing, audio resampling, video keyframe extraction) and GPU-intensive embedding generation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Rebuilding indexes when embedding models are updated without downtime. Blue-green index deployment, gradual traffic shifting, and rollback capability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Evaluation</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Measuring cross-modal recall, MRR, and NDCG requires labeled cross-modal relevance datasets that are expensive to create and maintain.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Cross-modal embedding alignment is the hardest problem.
                  Everything downstream — search quality, ranking accuracy, user experience — depends on the
                  quality of the shared embedding space. This is where 50% of our design effort should go.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our
                  architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10B indexed items at 768 dimensions</strong> — Each float32 vector is 3,072 bytes.
                    Raw storage is 30TB. With IVF-PQ quantization (128 bytes per vector), compressed storage
                    is ~1.2TB per modality index. This fits in a distributed vector database cluster but
                    not in a single machine.
                  </li>
                  <li>
                    <strong>50K QPS across all modalities</strong> — Each query fans out to 4-6 modality
                    indexes simultaneously. Effective index QPS is 200K-300K. This requires horizontal
                    sharding and read replicas per index.
                  </li>
                  <li>
                    <strong>Sub-200ms p99 query latency</strong> — Embedding the query takes 5-15ms (GPU
                    inference). ANN search takes 10-50ms per index. Re-ranking takes 20-50ms. Total budget
                    leaves minimal room for serialized operations; parallel fan-out is mandatory.
                  </li>
                  <li>
                    <strong>100M new items per day</strong> — Embedding generation requires GPU compute.
                    At 10ms per embedding on a V100, one GPU processes 8.6M items per day. We need a fleet
                    of 12+ GPUs just for embedding generation, more during reindexing.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Notice that we did not start with "let us use Pinecone" or "let us use CLIP." We started
                    with constraints (latency, throughput, storage) and derived the technology choices.
                    This is the difference between a junior engineer who lists technologies and a senior
                    engineer who justifies them. In an interview, the justification IS the answer.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we reason about architecture. We have three broad options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Unified Index</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>One index for all modalities seems simple but each modality has different embedding distributions, update frequencies, and scaling profiles. Image embeddings are dense and high-dimensional; text embeddings are sparser. A unified index forces the same quantization and sharding strategy on all modalities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fully Separate Systems</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Separate retrieval systems per modality with a fusion layer on top. Easier to build and operate independently, but the fusion layer becomes the bottleneck and cross-modal ranking quality suffers without shared context.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Embedding Space + Per-Modality Indexes</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>A shared encoder projects all modalities into one semantic space, but each modality has its own optimized ANN index. The query is encoded once and fanned out to all indexes in parallel. This combines the semantic power of unified embeddings with the operational flexibility of independent indexes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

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
                      desc: 'Draw the boxes and arrows. Identify the ingestion pipeline, encoder service, vector indexes, query router, fusion engine, and re-ranker. This gives a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Embedding Space',
                      desc: 'Zoom into CLIP, BLIP-2, and ImageBind architectures. Design the alignment training pipeline, modality gap mitigation, and embedding versioning strategy.',
                    },
                    {
                      title: 'Index Design and Query Processing',
                      desc: 'Define per-modality index structures (HNSW vs IVF-PQ), sharding strategies, and the parallel fan-out query architecture with latency budgets.',
                    },
                    {
                      title: 'Fusion and Re-Ranking Pipeline',
                      desc: 'Design the late fusion, early fusion, and cross-attention re-ranking strategies. Define how heterogeneous results are scored and merged.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the vector DB cluster have enough capacity for 10B vectors? Does the GPU fleet handle 100M embeddings per day? Numbers catch wishful thinking.',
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
                    Many candidates immediately jump to "use CLIP and Pinecone" without explaining why.
                    The interviewer wants to hear your reasoning: Why not fine-tuned BERT for text and
                    ResNet for images with separate searches? Why not a single unified transformer? The
                    thought process above ensures every component in your diagram exists for a reason
                    you can articulate.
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
                  Before diving into the design, we define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Accept queries in text, image, audio, or video modality</li>
                      <li>Return ranked results spanning all indexed modalities</li>
                      <li>Support cross-modal retrieval (e.g., text query returns images, audio returns video)</li>
                      <li>Support same-modal retrieval (e.g., image query returns similar images)</li>
                      <li>Ingest new content in any supported modality in near-real-time</li>
                      <li>Support filtering by modality, metadata, and content attributes</li>
                      <li>Provide relevance scores and confidence indicators per result</li>
                      <li>Support batch re-indexing when embedding models are updated</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Query latency under 200ms at p99</li>
                      <li>Support 50K+ queries per second</li>
                      <li>Index 10B+ items across all modalities</li>
                      <li>99.95% availability SLA</li>
                      <li>Cross-modal recall at 80%+ for top-10 results</li>
                      <li>New content searchable within 5 minutes of ingestion</li>
                      <li>Zero-downtime index updates and model deployments</li>
                      <li>Horizontally scalable per modality independently</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Cross-modal recall at 80%+"</strong> — This is the hardest non-functional requirement.
                    It means that if there are 10 truly relevant images for a text query, at least 8 must appear
                    in the top-10 results. This forces us to use state-of-the-art contrastive models (CLIP, BLIP-2)
                    rather than simpler approaches like keyword extraction from image captions.
                    <br /><br />
                    <strong>"Horizontally scalable per modality independently"</strong> — Image indexes are 100x
                    larger than audio indexes. If they shared infrastructure, scaling for images would over-provision
                    audio by 100x. This requirement forces per-modality index isolation.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on four primary modalities: text, image, audio, and video.
                    We will not cover 3D models, point clouds, or structured data modalities in detail,
                    but will note how the architecture extends to support them.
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
                    <div className="estimation-card__label">Indexed Items</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">Queries/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Daily Ingested</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">768-dim</div>
                    <div className="estimation-card__label">Embedding Size</div>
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
                        <td>10B items x 768 dims x 4 bytes</td>
                        <td><code>~30 TB</code></td>
                        <td>Cannot fit on a single machine. Must shard across a distributed vector DB cluster with 100+ nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compressed Index Size</td>
                        <td>10B x 128 bytes (IVF-PQ)</td>
                        <td><code>~1.2 TB per modality</code></td>
                        <td>Product quantization reduces storage 24x. Four modality indexes total ~5TB compressed. Fits in memory across a 50-node cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Effective Index QPS</td>
                        <td>50K queries x 4 modality indexes</td>
                        <td><code>~200K</code></td>
                        <td>Each query fans out to all modality indexes. Individual index must handle ~50K QPS. Requires sharding and read replicas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Embedding Compute</td>
                        <td>100M items x 10ms per embedding</td>
                        <td><code>~277 GPU-hours</code></td>
                        <td>Requires 12+ V100/A100 GPUs dedicated to embedding generation. Batch processing with priority queues.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Latency Budget</td>
                        <td>200ms total - 15ms encode - 20ms network</td>
                        <td><code>~165ms for search + rerank</code></td>
                        <td>ANN search (50ms) + re-ranking (50ms) must execute in parallel across indexes. Sequential execution would blow the budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Media Storage</td>
                        <td>10B items avg 5MB each</td>
                        <td><code>~50 PB</code></td>
                        <td>Original media stored in S3 with lifecycle tiering. Only embeddings and metadata in the hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reindex Time</td>
                        <td>10B items x 10ms per embedding</td>
                        <td><code>~27,777 GPU-hours</code></td>
                        <td>Full reindex takes ~2,300 GPU-hours with 12 GPUs. Must be parallelizable and resumable. Blue-green deployment is mandatory.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Compute-Heavy System</strong>
                    Unlike traditional search systems that are I/O-bound, multimodal retrieval is
                    <strong> compute-bound</strong>. The bottleneck is not disk reads or network bandwidth —
                    it is GPU cycles for embedding generation and re-ranking inference. This fundamentally
                    changes how we think about scaling: we scale GPU fleet, not disk clusters.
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
                      title: 'Why a Shared Embedding Space (not Separate Encoders)?',
                      desc: 'Constraint: Cross-modal retrieval requires comparing a text query against image results. If text and images live in separate vector spaces, cosine similarity between them is meaningless. A shared embedding space (trained via contrastive learning on paired data) maps all modalities into one space where distance equals semantic similarity. CLIP proved this works for text-image; ImageBind extends it to 6 modalities.',
                    },
                    {
                      title: 'Why Per-Modality Indexes (not One Unified Index)?',
                      desc: 'Constraint: Image embeddings (7B items) vastly outnumber audio embeddings (500M items). A unified index means image operations dominate shard balancing, and audio queries traverse image-heavy shards unnecessarily. Per-modality indexes let us optimize quantization (images benefit from PQ; audio benefits from scalar quantization), tune HNSW parameters independently, and scale each index to match its traffic pattern.',
                    },
                    {
                      title: 'Why Kafka for the Ingestion Pipeline?',
                      desc: 'Constraint: 100M items/day from heterogeneous sources (crawlers, user uploads, partner feeds). Each item triggers 3-5 downstream actions: preprocessing, embedding generation, index insertion, metadata storage, quality evaluation. If the ingestion API called each downstream service synchronously, a slow GPU inference service would block all uploads. Kafka decouples producers from consumers, provides back-pressure handling, and enables replay when a consumer crashes.',
                    },
                    {
                      title: 'Why a Dedicated Re-Ranker (not Just ANN Scores)?',
                      desc: 'Constraint: ANN search returns approximate distances in the embedding space. These distances are good for initial recall but poor for fine-grained ranking — especially across modalities. A cross-attention re-ranker takes the top-100 candidates from ANN search and applies a more expensive model that considers query-result pairs jointly. This two-stage approach (cheap recall + expensive precision) keeps latency low while maximizing relevance.',
                    },
                    {
                      title: 'Why S3 for Raw Media (not Inline in the Vector DB)?',
                      desc: 'Constraint: 50PB of raw media. Vector databases are optimized for fixed-size vectors, not variable-size blobs. Storing a 10MB video alongside a 3KB vector would destroy memory efficiency and query performance. S3 stores the raw media; the vector DB stores only the embedding and a pointer (S3 URI). This separation lets us tier old media to cheaper storage classes without affecting search performance.',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: The system has wildly different resource profiles — GPU pods for embedding generation, high-memory pods for vector indexes, CPU-only pods for the API gateway. Kubernetes lets us define resource requests per pod type, autoscale GPU inference pods based on queue depth, and perform rolling deployments of encoder model updates without downtime.',
                    },
                    {
                      title: 'Why a Fusion Engine (not Just Interleaving)?',
                      desc: 'Constraint: ANN scores from different modality indexes are not directly comparable. An image result with cosine similarity 0.85 is not necessarily more relevant than a video result with 0.72 — the score distributions differ per modality. The fusion engine normalizes scores, applies modality-specific calibration, and uses learned weights (Reciprocal Rank Fusion or a trained fusion model) to produce a unified ranking.',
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
                    Notice that we did not start with "let us use CLIP and Pinecone." We started
                    with constraints (cross-modal similarity, index isolation, latency budget) and derived
                    the technology choices. The constraint forced the choice. In an interview, the
                    justification IS the answer.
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
                  Now that we have justified every component, here is how they connect. The system uses
                  a <strong>shared embedding space with per-modality indexes</strong>, organized into an
                  offline ingestion pipeline and an online query pipeline. Data flows left-to-right for
                  indexing and top-to-bottom for queries.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 780" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 12, border: '1px solid rgba(148,163,184,0.1)' }}>
                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#10b981" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#a78bfa" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="bold">Multimodal Retrieval System — High-Level Architecture</text>

                    {/* === ONLINE QUERY PIPELINE (Top) === */}
                    <text x="30" y="75" fill="#60a5fa" fontSize="13" fontWeight="bold">ONLINE QUERY PIPELINE</text>
                    <line x1="30" y1="82" x2="1070" y2="82" stroke="#1e3a5f" strokeWidth="1" />

                    {/* Query Input */}
                    <rect x="30" y="100" width="120" height="55" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="90" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Query</text>
                    <text x="90" y="135" textAnchor="middle" fill="#94a3b8" fontSize="9">Text / Image /</text>
                    <text x="90" y="147" textAnchor="middle" fill="#94a3b8" fontSize="9">Audio / Video</text>

                    {/* Arrow */}
                    <line x1="150" y1="127" x2="180" y2="127" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Modal Encoder */}
                    <rect x="180" y="100" width="120" height="55" rx="8" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
                    <text x="240" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Modal Encoder</text>
                    <text x="240" y="133" textAnchor="middle" fill="#c4b5fd" fontSize="9">CLIP / BLIP-2 /</text>
                    <text x="240" y="145" textAnchor="middle" fill="#c4b5fd" fontSize="9">ImageBind</text>

                    {/* Arrow */}
                    <line x1="300" y1="127" x2="330" y2="127" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Embedding Space */}
                    <rect x="330" y="95" width="110" height="65" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="2" />
                    <text x="385" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Embedding</text>
                    <text x="385" y="133" textAnchor="middle" fill="#7dd3fc" fontSize="10">Space</text>
                    <text x="385" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8">768-dim shared</text>

                    {/* Fan-out arrows to 4 modality indexes */}
                    <line x1="440" y1="115" x2="480" y2="95" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="440" y1="122" x2="480" y2="120" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="440" y1="135" x2="480" y2="145" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="440" y1="142" x2="480" y2="170" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* ANN Search - Text Index */}
                    <rect x="480" y="75" width="100" height="35" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="530" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">Text Index</text>
                    <text x="530" y="102" textAnchor="middle" fill="#94a3b8" fontSize="7">HNSW / 3B items</text>

                    {/* ANN Search - Image Index */}
                    <rect x="480" y="115" width="100" height="35" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="530" y="130" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">Image Index</text>
                    <text x="530" y="142" textAnchor="middle" fill="#94a3b8" fontSize="7">IVF-PQ / 5B items</text>

                    {/* ANN Search - Audio Index */}
                    <rect x="480" y="155" width="100" height="35" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="530" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">Audio Index</text>
                    <text x="530" y="182" textAnchor="middle" fill="#94a3b8" fontSize="7">HNSW / 500M</text>

                    {/* ANN Search - Video Index */}
                    <rect x="480" y="195" width="100" height="35" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="530" y="210" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">Video Index</text>
                    <text x="530" y="222" textAnchor="middle" fill="#94a3b8" fontSize="7">IVF-PQ / 1.5B</text>

                    {/* Merge arrows from indexes to fusion */}
                    <line x1="580" y1="92" x2="620" y2="130" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="580" y1="132" x2="620" y2="140" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="580" y1="172" x2="620" y2="150" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="580" y1="212" x2="620" y2="160" stroke="#60a5fa" strokeWidth="1.5" />
                    <line x1="620" y1="145" x2="650" y2="145" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Fusion Engine */}
                    <rect x="650" y="115" width="110" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="705" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Fusion Engine</text>
                    <text x="705" y="150" textAnchor="middle" fill="#fbbf24" fontSize="9">RRF + Score</text>
                    <text x="705" y="163" textAnchor="middle" fill="#94a3b8" fontSize="8">Normalization</text>

                    {/* Arrow */}
                    <line x1="760" y1="145" x2="790" y2="145" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Re-Ranker */}
                    <rect x="790" y="115" width="110" height="60" rx="8" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
                    <text x="845" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Re-Ranker</text>
                    <text x="845" y="150" textAnchor="middle" fill="#c4b5fd" fontSize="9">Cross-Attention</text>
                    <text x="845" y="163" textAnchor="middle" fill="#94a3b8" fontSize="8">Transformer</text>

                    {/* Arrow */}
                    <line x1="900" y1="145" x2="930" y2="145" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Results */}
                    <rect x="930" y="115" width="120" height="60" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="990" y="135" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Results</text>
                    <text x="990" y="150" textAnchor="middle" fill="#6ee7b7" fontSize="9">Mixed Modalities</text>
                    <text x="990" y="163" textAnchor="middle" fill="#94a3b8" fontSize="8">Ranked + Scored</text>

                    {/* === OFFLINE INGESTION PIPELINE (Bottom) === */}
                    <text x="30" y="280" fill="#f59e0b" fontSize="13" fontWeight="bold">OFFLINE INGESTION PIPELINE</text>
                    <line x1="30" y1="287" x2="1070" y2="287" stroke="#3b2f1f" strokeWidth="1" />

                    {/* Content Sources */}
                    <rect x="30" y="310" width="120" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="90" y="330" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Content</text>
                    <text x="90" y="345" textAnchor="middle" fill="#fbbf24" fontSize="10">Sources</text>
                    <text x="90" y="358" textAnchor="middle" fill="#94a3b8" fontSize="8">Crawlers, Uploads</text>

                    {/* Arrow */}
                    <line x1="150" y1="337" x2="180" y2="337" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Kafka Queue */}
                    <rect x="180" y="310" width="110" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="235" y="330" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Ingestion</text>
                    <text x="235" y="345" textAnchor="middle" fill="#fbbf24" fontSize="10">Queue</text>
                    <text x="235" y="358" textAnchor="middle" fill="#94a3b8" fontSize="8">Kafka</text>

                    {/* Arrow */}
                    <line x1="290" y1="337" x2="320" y2="337" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Modality Router */}
                    <rect x="320" y="310" width="110" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="375" y="330" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Modality</text>
                    <text x="375" y="345" textAnchor="middle" fill="#fbbf24" fontSize="10">Router</text>
                    <text x="375" y="358" textAnchor="middle" fill="#94a3b8" fontSize="8">Detect + Dispatch</text>

                    {/* Arrow to preprocessors */}
                    <line x1="430" y1="337" x2="460" y2="337" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Modality-Specific Preprocessing */}
                    <rect x="460" y="300" width="130" height="75" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="525" y="320" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Preprocessing</text>
                    <text x="525" y="335" textAnchor="middle" fill="#fca5a5" fontSize="9">Image: Resize/Crop</text>
                    <text x="525" y="348" textAnchor="middle" fill="#fca5a5" fontSize="9">Audio: Resample</text>
                    <text x="525" y="361" textAnchor="middle" fill="#fca5a5" fontSize="9">Video: Keyframes</text>

                    {/* Arrow */}
                    <line x1="590" y1="337" x2="620" y2="337" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Embedding Generator */}
                    <rect x="620" y="310" width="120" height="55" rx="8" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
                    <text x="680" y="330" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">Embedding</text>
                    <text x="680" y="345" textAnchor="middle" fill="#c4b5fd" fontSize="10">Generator</text>
                    <text x="680" y="358" textAnchor="middle" fill="#94a3b8" fontSize="8">GPU Fleet</text>

                    {/* Arrow splits to index + storage */}
                    <line x1="740" y1="327" x2="780" y2="315" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />
                    <line x1="740" y1="347" x2="780" y2="360" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Vector Index Writer */}
                    <rect x="780" y="295" width="120" height="45" rx="8" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="840" y="313" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Index Writer</text>
                    <text x="840" y="328" textAnchor="middle" fill="#7dd3fc" fontSize="9">Pinecone / Weaviate</text>

                    {/* Metadata + Raw Storage */}
                    <rect x="780" y="350" width="120" height="45" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="840" y="368" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Storage</text>
                    <text x="840" y="383" textAnchor="middle" fill="#6ee7b7" fontSize="9">S3 + PostgreSQL</text>

                    {/* === QUALITY & EVALUATION (Bottom) === */}
                    <text x="30" y="440" fill="#10b981" fontSize="13" fontWeight="bold">QUALITY AND EVALUATION</text>
                    <line x1="30" y1="447" x2="1070" y2="447" stroke="#064e3b" strokeWidth="1" />

                    {/* Quality Evaluator */}
                    <rect x="30" y="465" width="130" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="95" y="485" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Quality</text>
                    <text x="95" y="500" textAnchor="middle" fill="#6ee7b7" fontSize="10">Evaluator</text>
                    <text x="95" y="513" textAnchor="middle" fill="#94a3b8" fontSize="8">Recall / MRR / NDCG</text>

                    {/* Arrow */}
                    <line x1="160" y1="492" x2="200" y2="492" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* CLIP Score Monitor */}
                    <rect x="200" y="465" width="130" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="265" y="485" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Alignment</text>
                    <text x="265" y="500" textAnchor="middle" fill="#6ee7b7" fontSize="10">Monitor</text>
                    <text x="265" y="513" textAnchor="middle" fill="#94a3b8" fontSize="8">CLIP Score Drift</text>

                    {/* Arrow */}
                    <line x1="330" y1="492" x2="370" y2="492" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* A/B Testing */}
                    <rect x="370" y="465" width="130" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="435" y="485" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">A/B Testing</text>
                    <text x="435" y="500" textAnchor="middle" fill="#6ee7b7" fontSize="10">Framework</text>
                    <text x="435" y="513" textAnchor="middle" fill="#94a3b8" fontSize="8">Model Comparison</text>

                    {/* Arrow */}
                    <line x1="500" y1="492" x2="540" y2="492" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Prometheus + Grafana */}
                    <rect x="540" y="465" width="140" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="610" y="485" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Observability</text>
                    <text x="610" y="500" textAnchor="middle" fill="#6ee7b7" fontSize="10">Prometheus + Grafana</text>
                    <text x="610" y="513" textAnchor="middle" fill="#94a3b8" fontSize="8">Latency / Throughput</text>

                    {/* Dashed feedback line from Evaluator up to Re-Ranker */}
                    <line x1="95" y1="465" x2="95" y2="250" stroke="#10b981" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="95" y1="250" x2="845" y2="250" stroke="#10b981" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="845" y1="250" x2="845" y2="175" stroke="#10b981" strokeWidth="1" strokeDasharray="4,4" markerEnd="url(#arrowGreen)" />
                    <text x="470" y="243" textAnchor="middle" fill="#6ee7b7" fontSize="8">feedback loop: quality signals improve re-ranking model</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Query Layer (Client)',
                      desc: 'Users submit queries via REST API or SDK. A query can be a text string, an uploaded image, an audio clip, or a video frame. The API gateway detects the input modality and routes to the appropriate encoder. Why auto-detection? Because the same endpoint handles all modalities, simplifying the client SDK and enabling multimodal queries (text + image together).',
                    },
                    {
                      title: 'Encoder Layer (Modal Encoder)',
                      desc: 'The encoder transforms the query into a 768-dimensional vector in the shared embedding space. For text queries, a text transformer is used. For images, a vision transformer. The critical property: a photo of a dog and the text "dog" should produce nearby vectors. This is achieved through contrastive pre-training on billions of paired examples.',
                    },
                    {
                      title: 'Index Layer (Per-Modality ANN Indexes)',
                      desc: 'Four independent vector indexes — one per modality. Each is optimized for its data distribution and scale. The query vector is sent to all four indexes in parallel. Each returns top-K candidates with approximate cosine similarity scores. Parallel fan-out ensures total index search time equals the slowest index, not the sum.',
                    },
                    {
                      title: 'Fusion Layer (Score Normalization + Merge)',
                      desc: 'Results from all indexes are merged using Reciprocal Rank Fusion (RRF) with modality-specific calibration weights. RRF is robust because it uses rank positions rather than raw scores, avoiding the score distribution mismatch problem across modalities.',
                    },
                    {
                      title: 'Re-Ranking Layer (Cross-Attention Transformer)',
                      desc: 'The top-100 fused results are re-ranked by a cross-attention transformer that jointly attends to the query and each candidate. This is the most expensive stage per item but operates on a small candidate set. The model was trained on human relevance judgments across modalities.',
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

          {/* ============ CROSS-MODAL EMBEDDING SPACE ============ */}
          <section id="cross-modal-embedding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  Cross-Modal Embedding Space
                </h2>
                <p>
                  The embedding space is the heart of the system. It is the shared mathematical space where
                  all modalities coexist, and <strong>distance equals semantic similarity</strong>. Getting
                  this right determines whether the system produces useful results or garbage.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Foundation Models: CLIP, BLIP-2, and ImageBind
                </h3>
                <p>
                  Three families of models enable cross-modal embeddings, each with different trade-offs:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Modalities</th>
                        <th>Training Approach</th>
                        <th>Strengths</th>
                        <th>Weaknesses</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP (OpenAI)</td>
                        <td>Text + Image</td>
                        <td>Contrastive learning on 400M image-text pairs. Dual-encoder: text and image encoders trained to maximize cosine similarity for matching pairs.</td>
                        <td>Excellent zero-shot transfer. Fast inference (separate encoders). Well-understood. Large community.</td>
                        <td>Only 2 modalities. Known modality gap (text and image embeddings cluster separately). Struggles with fine-grained spatial reasoning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BLIP-2 (Salesforce)</td>
                        <td>Text + Image</td>
                        <td>Bootstrapped from frozen image encoder and LLM via a lightweight Q-Former bridge. Three training stages: representation learning, generative learning, and instruction tuning.</td>
                        <td>State-of-the-art on image-text retrieval benchmarks. Better fine-grained understanding than CLIP. Supports both retrieval and generation.</td>
                        <td>More compute-intensive. Q-Former adds latency. Still limited to 2 modalities natively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ImageBind (Meta)</td>
                        <td>Text, Image, Audio, Video, Depth, Thermal</td>
                        <td>Binds all modalities to image embeddings. Uses image as the anchor modality and aligns others via paired data (image-text, image-audio, etc.).</td>
                        <td>Six modalities in one space. Emergent cross-modal retrieval (audio-to-text works without audio-text training data). Modular — new modalities can be added.</td>
                        <td>Alignment quality degrades for modality pairs far from the image anchor. Audio-to-text is weaker than image-to-text. Requires more fine-tuning for production quality.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Modality Gap Problem</strong>
                    <br />
                    Even in a well-trained shared embedding space, embeddings from different modalities
                    tend to cluster separately. Text embeddings occupy one region; image embeddings occupy
                    another. This "modality gap" means the nearest neighbor of a text query is often
                    another text, not the most relevant image. Solutions include:
                    <br /><br />
                    1. <strong>Post-hoc calibration:</strong> Learn a linear transform that closes the gap
                    after training.<br />
                    2. <strong>Hard negative mining:</strong> Train with cross-modal hard negatives to
                    push modalities closer together.<br />
                    3. <strong>Modality-aware scoring:</strong> Apply modality-specific bias terms during
                    retrieval to compensate for the systematic offset.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Alignment Quality: CLIP Score
                </h3>
                <p>
                  The <strong>CLIP Score</strong> measures how well a text description aligns with a visual
                  representation in the shared embedding space. It is computed as the cosine similarity between
                  the text embedding and the image embedding, scaled to a 0-100 range. A CLIP Score above 30
                  indicates strong alignment; below 20 suggests misalignment.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import torch
from transformers import CLIPModel, CLIPProcessor

model = CLIPModel.from_pretrained("openai/clip-vit-large-patch14")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-large-patch14")

def compute_clip_score(images, texts):
    """Compute CLIP alignment score between images and texts."""
    inputs = processor(text=texts, images=images, return_tensors="pt", padding=True)
    outputs = model(**inputs)

    # Normalized embeddings
    image_embeds = outputs.image_embeds / outputs.image_embeds.norm(dim=-1, keepdim=True)
    text_embeds = outputs.text_embeds / outputs.text_embeds.norm(dim=-1, keepdim=True)

    # Cosine similarity scaled to 0-100
    clip_score = (image_embeds @ text_embeds.T).diag() * 100
    return clip_score.mean().item()

# Monitor alignment quality over time
def monitor_alignment_drift(batch_scores, threshold=25.0):
    """Alert if average CLIP score drops below threshold."""
    avg_score = sum(batch_scores) / len(batch_scores)
    if avg_score < threshold:
        alert(f"Alignment degradation detected: {avg_score:.1f} < {threshold}")
    return avg_score`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Versioning and Migration
                </h3>
                <p>
                  When the embedding model is updated (e.g., CLIP ViT-B/32 to ViT-L/14), all existing embeddings
                  must be regenerated. Old and new embeddings are incompatible — they occupy different vector spaces.
                  The system supports this through a <strong>blue-green index deployment</strong> strategy:
                </p>
                <ul className="inline-list">
                  <li><strong>Phase 1 (Build):</strong> Generate new embeddings for all 10B items using the updated model. This runs as a background batch job on the GPU fleet, taking approximately 12 days with 100 GPUs.</li>
                  <li><strong>Phase 2 (Shadow):</strong> Build a new index (the "green" index) from the new embeddings. Run shadow traffic against both old ("blue") and new ("green") indexes, comparing relevance metrics.</li>
                  <li><strong>Phase 3 (Cutover):</strong> Gradually shift live traffic from blue to green (10% increments over 48 hours). If quality degrades, roll back instantly by shifting traffic back to blue.</li>
                  <li><strong>Phase 4 (Cleanup):</strong> Once green is serving 100% of traffic and quality is validated, decommission the blue index and reclaim storage.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Critical: Never Mix Embedding Versions</strong>
                    <br />
                    A query encoded with CLIP ViT-L/14 cannot be compared against items encoded with
                    CLIP ViT-B/32. The dimensionalities may match (both 768-dim) but the learned
                    representations are entirely different. This is the most common production bug in
                    embedding-based systems. Version tags must be propagated through every layer.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-MODAL INDEXING ============ */}
          <section id="multimodal-indexing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Multi-Modal Indexing
                </h2>
                <p>
                  The indexing layer determines how quickly and accurately we can find the nearest neighbors
                  for a query embedding. We use a <strong>per-modality index architecture</strong> where each
                  modality has its own optimized ANN index, stored in a managed vector database like{' '}
                  <TechTooltip techId="pinecone">Pinecone</TechTooltip> or{' '}
                  <TechTooltip techId="weaviate">Weaviate</TechTooltip>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Separate vs. Unified Indexes
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unified Index</td>
                        <td>Simpler architecture. Single query path. Natural cross-modal ranking by distance.</td>
                        <td>Cannot optimize per modality. Image-heavy index degrades audio search. Scaling tied together. Mixed data distribution hurts quantization.</td>
                        <td>Small-scale systems under 100M items with 2 modalities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate Indexes</td>
                        <td>Independent scaling. Per-modality tuning. Isolated failures. Can use different index types per modality.</td>
                        <td>Fan-out complexity. Score normalization needed. More infrastructure to operate.</td>
                        <td>Large-scale systems over 1B items with 3+ modalities. Our choice.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Unified + Separate)</td>
                        <td>Unified index for hot cross-modal queries. Separate indexes for modality-specific queries. Best of both worlds.</td>
                        <td>Triple the index storage. Complex routing logic. Data consistency across indexes.</td>
                        <td>Very high-traffic systems with both cross-modal and modality-specific query patterns.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Index Sizes and Configuration Per Modality
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Modality</th>
                        <th>Item Count</th>
                        <th>Index Type</th>
                        <th>Quantization</th>
                        <th>Compressed Size</th>
                        <th>Shards</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text</td>
                        <td>3B documents</td>
                        <td>HNSW (M=32, ef=128)</td>
                        <td>Scalar (int8)</td>
                        <td>~2.2 TB</td>
                        <td>24</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image</td>
                        <td>5B images</td>
                        <td>IVF-PQ (nlist=65536, m=96)</td>
                        <td>Product (PQ-96)</td>
                        <td>~480 GB</td>
                        <td>32</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio</td>
                        <td>500M clips</td>
                        <td>HNSW (M=24, ef=96)</td>
                        <td>Scalar (int8)</td>
                        <td>~370 GB</td>
                        <td>8</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video</td>
                        <td>1.5B segments</td>
                        <td>IVF-PQ (nlist=32768, m=64)</td>
                        <td>Product (PQ-64)</td>
                        <td>~144 GB</td>
                        <td>16</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Different Index Types Per Modality?</strong>
                    <br />
                    HNSW provides excellent recall (99%+) and fast query times but uses more memory because
                    it stores graph edges. It is ideal for smaller indexes (text, audio) where we can afford
                    the memory overhead for better accuracy.
                    <br /><br />
                    IVF-PQ provides aggressive compression (24x reduction) with acceptable recall (95%+).
                    It is ideal for massive indexes (image, video) where memory efficiency matters more than
                    the last 4% of recall. The trade-off: IVF-PQ requires an extra "probe" parameter to
                    tune recall vs. latency.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Hybrid Search: Dense + Sparse
                </h3>
                <p>
                  For text-heavy modalities, pure vector search misses exact keyword matches. A user searching
                  for "RFC 2616" expects the exact document, not semantically similar documents about HTTP.
                  We combine dense vector search with sparse keyword search using{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> BM25:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from typing import List, Tuple

def hybrid_search(
    query_text: str,
    query_embedding: List[float],
    top_k: int = 100,
    alpha: float = 0.7,  # Weight for dense vs sparse
) -> List[Tuple[str, float]]:
    """
    Hybrid search combining dense vector ANN with sparse BM25.
    alpha=1.0 means pure dense, alpha=0.0 means pure sparse.
    """
    # Dense: ANN search in vector DB
    dense_results = pinecone_index.query(
        vector=query_embedding,
        top_k=top_k,
        include_metadata=True
    )

    # Sparse: BM25 keyword search in Elasticsearch
    sparse_results = es_client.search(
        index="text_documents",
        body={
            "query": {"match": {"content": query_text}},
            "size": top_k
        }
    )

    # Reciprocal Rank Fusion (RRF) with modality weighting
    k = 60  # RRF constant
    fused_scores = {}

    for rank, result in enumerate(dense_results.matches):
        doc_id = result.id
        fused_scores[doc_id] = fused_scores.get(doc_id, 0) + alpha / (k + rank + 1)

    for rank, hit in enumerate(sparse_results["hits"]["hits"]):
        doc_id = hit["_id"]
        fused_scores[doc_id] = fused_scores.get(doc_id, 0) + (1 - alpha) / (k + rank + 1)

    # Sort by fused score descending
    ranked = sorted(fused_scores.items(), key=lambda x: -x[1])
    return ranked[:top_k]`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUERY PROCESSING ============ */}
          <section id="query-processing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Query Processing
                </h2>
                <p>
                  Query processing is the online critical path — the sequence of operations from receiving
                  a user query to returning ranked results. Every millisecond matters. The architecture
                  supports three primary retrieval patterns: text-to-image, image-to-text, and audio-to-video,
                  plus any combination of cross-modal and same-modal queries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Types and Encoding Strategies
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query Type</th>
                        <th>Input</th>
                        <th>Encoder</th>
                        <th>Target Indexes</th>
                        <th>Latency Budget</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text to Image</td>
                        <td>Natural language query</td>
                        <td>CLIP Text Encoder (5ms)</td>
                        <td>Image Index (primary), Video Index (secondary)</td>
                        <td>Encode: 5ms, Search: 40ms, Rerank: 50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image to Text</td>
                        <td>Uploaded photo</td>
                        <td>CLIP Vision Encoder (12ms)</td>
                        <td>Text Index (primary), Image Index (same-modal)</td>
                        <td>Encode: 12ms, Search: 40ms, Rerank: 50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio to Video</td>
                        <td>Audio clip or speech</td>
                        <td>ImageBind Audio Encoder (15ms)</td>
                        <td>Video Index (primary), Audio Index (same-modal)</td>
                        <td>Encode: 15ms, Search: 50ms, Rerank: 50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Any to All</td>
                        <td>Any single modality</td>
                        <td>Modality-specific encoder</td>
                        <td>All four indexes in parallel</td>
                        <td>Encode: 15ms, Search: 50ms, Rerank: 60ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multimodal Query</td>
                        <td>Text + Image together</td>
                        <td>Both encoders, weighted average</td>
                        <td>All indexes, weighted by modality affinity</td>
                        <td>Encode: 15ms, Search: 50ms, Rerank: 70ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Parallel Fan-Out Architecture
                </h3>
                <p>
                  The critical optimization is <strong>parallel fan-out</strong>. Instead of querying indexes
                  sequentially (40ms + 40ms + 50ms + 50ms = 180ms), we query all four in parallel. Total
                  search time equals the <em>slowest</em> index (50ms), not the sum. This is implemented
                  using <TechTooltip techId="grpc">gRPC</TechTooltip> streaming with per-index timeouts:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import asyncio
from dataclasses import dataclass
from typing import List, Optional

@dataclass
class RetrievalResult:
    doc_id: str
    modality: str
    score: float
    metadata: dict

async def parallel_fanout_search(
    query_embedding: List[float],
    target_modalities: List[str],
    top_k_per_index: int = 100,
    timeout_ms: int = 80,
) -> List[RetrievalResult]:
    """
    Fan out query to multiple modality indexes in parallel.
    Returns merged results. Gracefully degrades if an index times out.
    """
    async def search_index(modality: str) -> Optional[List[RetrievalResult]]:
        try:
            index = get_index_client(modality)
            results = await asyncio.wait_for(
                index.query(vector=query_embedding, top_k=top_k_per_index),
                timeout=timeout_ms / 1000.0,
            )
            return [
                RetrievalResult(
                    doc_id=r.id,
                    modality=modality,
                    score=r.score,
                    metadata=r.metadata
                )
                for r in results.matches
            ]
        except asyncio.TimeoutError:
            # Log degradation, return empty — other modalities still return results
            log_metric("index_timeout", modality=modality)
            return []

    # Fire all searches in parallel
    tasks = [search_index(m) for m in target_modalities]
    all_results = await asyncio.gather(*tasks)

    # Flatten and return
    merged = []
    for result_list in all_results:
        if result_list:
            merged.extend(result_list)

    return merged`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Query Latency Breakdown
                </h3>
                <p>
                  Understanding where time is spent in the query path is essential for optimization.
                  Here is the p99 latency breakdown for a typical cross-modal query:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>p50 Latency</th>
                        <th>p99 Latency</th>
                        <th>Parallelized?</th>
                        <th>Optimization Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Encoding</td>
                        <td>5ms</td>
                        <td>15ms</td>
                        <td>No (single GPU)</td>
                        <td>Model distillation, TensorRT optimization, batch inference for concurrent queries</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ANN Search (all indexes)</td>
                        <td>25ms</td>
                        <td>50ms</td>
                        <td>Yes (parallel fan-out)</td>
                        <td>Tune HNSW ef_search, increase IVF nprobe, add read replicas to slow indexes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fusion + Score Normalization</td>
                        <td>2ms</td>
                        <td>5ms</td>
                        <td>No (CPU)</td>
                        <td>Pre-computed modality calibration tables, vectorized RRF computation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-Ranking (top-100)</td>
                        <td>30ms</td>
                        <td>60ms</td>
                        <td>Yes (batched GPU)</td>
                        <td>Smaller re-ranking model, reduce candidate set to top-50, early termination</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Result Assembly + Response</td>
                        <td>3ms</td>
                        <td>8ms</td>
                        <td>No</td>
                        <td>Metadata cached in Redis, pre-signed S3 URLs for thumbnails</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total End-to-End</td>
                        <td>65ms</td>
                        <td>138ms</td>
                        <td>-</td>
                        <td>Under 200ms p99 target with significant headroom</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Graceful Degradation Strategy</strong>
                    <br />
                    If any single index times out, the system returns results from the remaining indexes.
                    If the re-ranker times out, the system falls back to fusion-only ranking (lower quality
                    but still usable). If the encoder times out, the system returns an error. This cascading
                    degradation ensures the system stays available even when individual components are slow.
                    Metrics on <TechTooltip techId="prometheus">Prometheus</TechTooltip> track degradation
                    frequency per component, visualized on <TechTooltip techId="grafana">Grafana</TechTooltip>{' '}
                    dashboards.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RE-RANKING & FUSION ============ */}
          <section id="reranking-fusion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Re-Ranking and Fusion Strategies
                </h2>
                <p>
                  After ANN search returns candidates from each modality index, we must merge them into
                  a single ranked list. This is the <strong>fusion problem</strong> — combining heterogeneous
                  signals into a unified relevance score. We then apply a neural re-ranker to refine the
                  ordering. Three fusion strategies are available, each with different quality-latency trade-offs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Late Fusion (Our Primary Approach)
                </h3>
                <p>
                  In late fusion, each modality index independently retrieves and scores candidates. Scores
                  are then combined at the fusion layer using <strong>Reciprocal Rank Fusion (RRF)</strong>:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`RRF Score(d) = SUM over all indexes i:
    weight_i / (k + rank_i(d))

where:
  k = 60 (smoothing constant, standard value)
  rank_i(d) = rank of document d in index i (1-indexed)
  weight_i = learned modality weight (e.g., image=1.2, text=1.0, audio=0.8, video=1.0)

If document d does not appear in index i, its contribution is 0.

Example: Document appears at rank 3 in image index and rank 7 in text index:
  RRF = 1.2 / (60 + 3) + 1.0 / (60 + 7) = 0.019 + 0.015 = 0.034`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why RRF Over Raw Score Averaging?</strong>
                    <br />
                    Raw cosine similarity scores from different indexes are not calibrated. An image index
                    might produce scores in the 0.6-0.9 range while an audio index produces 0.3-0.7.
                    Averaging would systematically over-weight image results. RRF uses rank positions
                    (ordinal, not cardinal), which are naturally normalized regardless of score distribution.
                    This is why RRF has become the industry standard for multi-source fusion.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Early Fusion
                </h3>
                <p>
                  In early fusion, features from different modalities are concatenated <em>before</em> the
                  search step. The query embedding is augmented with modality-specific features and searched
                  against a combined feature space. This produces better cross-modal understanding but requires
                  a unified index and is more expensive computationally.
                </p>
                <ul className="inline-list">
                  <li><strong>Use case:</strong> When query contains multiple modalities simultaneously (e.g., text + image).</li>
                  <li><strong>Advantage:</strong> The search itself considers cross-modal interactions, not just post-hoc merging.</li>
                  <li><strong>Disadvantage:</strong> Requires a unified index (cannot fan-out to separate indexes). Does not scale independently per modality.</li>
                  <li><strong>When to use:</strong> For multimodal queries only. Fall back to late fusion for single-modality queries.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Attention Re-Ranking
                </h3>
                <p>
                  The re-ranker is the final quality gate. It takes the top-100 candidates from fusion and
                  applies a <strong>cross-attention transformer</strong> that jointly attends to the query
                  and each candidate. Unlike the bi-encoder used for initial retrieval (which encodes query
                  and candidate independently), the cross-encoder sees both together, enabling fine-grained
                  interaction modeling.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import torch
import torch.nn as nn

class CrossModalReRanker(nn.Module):
    """
    Cross-attention re-ranker for multimodal retrieval.
    Takes query embedding + candidate embedding and outputs relevance score.
    """
    def __init__(self, embed_dim=768, n_heads=12, n_layers=4):
        super().__init__()
        self.modality_embed = nn.Embedding(4, embed_dim)  # 4 modalities
        self.cross_attn_layers = nn.ModuleList([
            nn.TransformerDecoderLayer(
                d_model=embed_dim,
                nhead=n_heads,
                dim_feedforward=embed_dim * 4,
                batch_first=True,
            )
            for _ in range(n_layers)
        ])
        self.score_head = nn.Sequential(
            nn.Linear(embed_dim, 256),
            nn.GELU(),
            nn.Linear(256, 1),
            nn.Sigmoid(),
        )

    def forward(self, query_embed, candidate_embeds, candidate_modalities):
        """
        query_embed: (batch, 1, 768) - query embedding
        candidate_embeds: (batch, N, 768) - N candidate embeddings
        candidate_modalities: (batch, N) - modality IDs for each candidate
        Returns: (batch, N) relevance scores in [0, 1]
        """
        # Add modality-specific positional information
        modality_offsets = self.modality_embed(candidate_modalities)
        candidates = candidate_embeds + modality_offsets

        # Cross-attention: query attends to all candidates
        x = query_embed
        for layer in self.cross_attn_layers:
            x = layer(x, candidates)

        # Score each candidate
        scores = self.score_head(candidates).squeeze(-1)
        return scores`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Re-Ranking Strategy Comparison
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Latency Impact</th>
                        <th>Quality Impact</th>
                        <th>Compute Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>No Re-Ranking (Fusion Only)</td>
                        <td style={{ color: '#10b981' }}>+0ms</td>
                        <td style={{ color: '#ef4444' }}>Baseline</td>
                        <td style={{ color: '#10b981' }}>None</td>
                        <td>Latency-critical paths, fallback when re-ranker is overloaded</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lightweight MLP Re-Ranker</td>
                        <td style={{ color: '#f59e0b' }}>+10ms</td>
                        <td style={{ color: '#f59e0b' }}>+8% NDCG</td>
                        <td style={{ color: '#f59e0b' }}>CPU only</td>
                        <td>High-QPS scenarios where GPU budget is limited</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Attention Transformer</td>
                        <td style={{ color: '#ef4444' }}>+50ms</td>
                        <td style={{ color: '#10b981' }}>+18% NDCG</td>
                        <td style={{ color: '#ef4444' }}>GPU required</td>
                        <td>Quality-sensitive queries, product search, research applications</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascade (MLP then Transformer)</td>
                        <td style={{ color: '#ef4444' }}>+35ms</td>
                        <td style={{ color: '#10b981' }}>+16% NDCG</td>
                        <td style={{ color: '#f59e0b' }}>Mixed</td>
                        <td>Our default: MLP filters top-100 to top-30, then transformer re-ranks top-30</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cascade Re-Ranking: The Best Trade-Off</strong>
                    <br />
                    The cascade approach uses a cheap MLP model to quickly filter from 100 to 30 candidates,
                    then applies the expensive cross-attention transformer only to those 30. This reduces
                    GPU inference cost by 70% while retaining 89% of the quality gain. The MLP runs on CPU
                    in 10ms; the transformer processes 30 items on GPU in 25ms. Total: 35ms — well within
                    our latency budget.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INGESTION PIPELINE ============ */}
          <section id="ingestion-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Ingestion Pipeline
                </h2>
                <p>
                  The ingestion pipeline transforms raw multimodal content into searchable embeddings.
                  It is a fully asynchronous, event-driven pipeline built on{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> that processes 100M+ items per day
                  across all modalities. Each modality requires different preprocessing steps before
                  embedding generation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Modality-Specific Preprocessing
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Modality</th>
                        <th>Raw Input</th>
                        <th>Preprocessing Steps</th>
                        <th>Output Format</th>
                        <th>Avg Processing Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text</td>
                        <td>HTML, PDF, DOCX, plain text</td>
                        <td>Extract text, remove boilerplate, chunk into 512-token segments, language detection</td>
                        <td>Clean text chunks with metadata</td>
                        <td>50ms per document</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image</td>
                        <td>JPEG, PNG, WebP, TIFF (1-50MB)</td>
                        <td>Resize to 224x224 (CLIP input), center crop, normalize pixel values, EXIF metadata extraction</td>
                        <td>Tensor (3, 224, 224) float32</td>
                        <td>20ms per image</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio</td>
                        <td>MP3, WAV, FLAC, AAC (1-300s)</td>
                        <td>Resample to 16kHz mono, compute mel-spectrogram, segment into 10s windows, voice activity detection</td>
                        <td>Mel-spectrogram frames (128, 1024)</td>
                        <td>100ms per clip</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video</td>
                        <td>MP4, MOV, AVI (1s-60min)</td>
                        <td>Extract keyframes (1 per 2s), resize frames to 224x224, extract audio track separately, scene boundary detection</td>
                        <td>Frame sequence + audio stream</td>
                        <td>500ms per video</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Architecture
                </h3>
                <p>
                  The pipeline is structured as a series of <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                  topics with dedicated consumer groups per stage. This provides natural back-pressure,
                  dead-letter queues for failed items, and independent scaling per stage:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Pipeline Configuration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Ingestion Pipeline - Kafka Topic Chain
pipeline:
  stage_1_intake:
    topic: "raw-content-intake"
    partitions: 128
    consumers: "modality-router"
    throughput: "100M msgs/day"

  stage_2_preprocess:
    topics:
      - "preprocess-text"      # 64 partitions, 32 consumers
      - "preprocess-image"     # 128 partitions, 64 consumers
      - "preprocess-audio"     # 32 partitions, 16 consumers
      - "preprocess-video"     # 64 partitions, 32 consumers (GPU)

  stage_3_embed:
    topic: "embedding-generation"
    partitions: 256
    consumers: "gpu-embedding-fleet"
    consumer_count: 48  # Each consumer has 1 GPU
    batch_size: 64      # Batch inference for throughput

  stage_4_index:
    topics:
      - "index-write-text"
      - "index-write-image"
      - "index-write-audio"
      - "index-write-video"

  stage_5_metadata:
    topic: "metadata-store"
    consumers: "postgres-writer"

  dead_letter:
    topic: "ingestion-dlq"
    retention: "7d"
    alert_threshold: "0.1%"  # Alert if >0.1% items fail`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Generation at Scale
                </h3>
                <p>
                  Embedding generation is the most GPU-intensive stage. Each item must pass through a large
                  neural network (CLIP ViT-L/14 has 428M parameters). We use{' '}
                  <TechTooltip techId="pytorch">PyTorch</TechTooltip> with{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>-orchestrated GPU pods:
                </p>

                <ul className="inline-list">
                  <li><strong>Batch inference:</strong> Group 64 items per batch to maximize GPU utilization. A single A100 GPU processes ~8,640 items per minute with batch size 64.</li>
                  <li><strong>Model sharding:</strong> For larger models (BLIP-2 with 2.7B parameters), use tensor parallelism across 2-4 GPUs per inference pod.</li>
                  <li><strong>Priority queues:</strong> User-uploaded content gets priority over crawler content. A priority Kafka consumer ensures user content is searchable within 5 minutes.</li>
                  <li><strong>Deduplication:</strong> Compute a perceptual hash before embedding. If the hash matches an existing item, skip embedding generation and reuse the existing vector. This saves 15-20% of GPU compute.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Optimization: Embedding Caching</strong>
                    <br />
                    Store generated embeddings in <TechTooltip techId="redis">Redis</TechTooltip> with a
                    TTL of 24 hours keyed by content hash. If the same image is uploaded by multiple users,
                    the embedding is computed once and reused. At Pinterest scale, this reduces GPU costs
                    by approximately 30% due to the high volume of duplicate and near-duplicate pins.
                    Raw media is stored in <TechTooltip techId="s3">S3</TechTooltip> with lifecycle
                    policies tiering cold data to S3 Glacier after 90 days.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVALUATION & METRICS ============ */}
          <section id="evaluation-metrics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Evaluation and Relevance Metrics
                </h2>
                <p>
                  Measuring retrieval quality in a multimodal system is significantly harder than in
                  unimodal search. We cannot simply count keyword matches. Instead, we use a combination
                  of offline metrics (computed on labeled datasets) and online metrics (computed from
                  user interactions in production).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core Retrieval Metrics
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Definition</th>
                        <th>Target</th>
                        <th>Cross-Modal Variant</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recall@K</td>
                        <td>Fraction of relevant items found in the top-K results</td>
                        <td>Recall@10 greater than or equal to 80%</td>
                        <td>Measured separately per modality pair (text-to-image recall, image-to-text recall, etc.) and averaged</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MRR (Mean Reciprocal Rank)</td>
                        <td>Average of 1/rank of the first relevant result</td>
                        <td>MRR greater than or equal to 0.65</td>
                        <td>Cross-modal MRR: how quickly does the first relevant result from a different modality appear?</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NDCG@K</td>
                        <td>Normalized Discounted Cumulative Gain — penalizes relevant items ranked lower</td>
                        <td>NDCG@10 greater than or equal to 0.70</td>
                        <td>Uses graded relevance labels (0-3) where cross-modal exact matches score 3, same-modal near-duplicates score 2</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP Score (Alignment)</td>
                        <td>Cosine similarity between text and image embeddings, scaled 0-100</td>
                        <td>Average CLIP Score greater than or equal to 28</td>
                        <td>Primary metric for embedding alignment quality. Monitored in real-time. Drop below 25 triggers alert.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Modality Coverage@K</td>
                        <td>Number of distinct modalities represented in top-K results</td>
                        <td>Coverage@10 greater than or equal to 3 modalities</td>
                        <td>Ensures results are truly multimodal, not dominated by one modality</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Online vs. Offline Evaluation
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Evaluation Type</th>
                        <th>Method</th>
                        <th>Frequency</th>
                        <th>Metrics</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline (Benchmark)</td>
                        <td>Run on curated datasets (COCO, Flickr30k, AudioCaps) with human-labeled relevance judgments</td>
                        <td>Every model update, weekly regression</td>
                        <td>Recall@K, NDCG@K, MRR, CLIP Score</td>
                        <td>Datasets may not reflect production query distribution. Limited to text-image pairs in most benchmarks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online (Live Traffic)</td>
                        <td>A/B testing with live users. Measure click-through rate, dwell time, query refinement rate.</td>
                        <td>Continuous</td>
                        <td>CTR, engagement rate, zero-result rate, query abandonment</td>
                        <td>Click bias — users click on top results regardless of relevance. Position debiasing needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Evaluation</td>
                        <td>Trained raters score query-result pairs on a 0-3 relevance scale across modalities</td>
                        <td>Monthly, or before major model launches</td>
                        <td>Inter-annotator agreement, graded relevance</td>
                        <td>Expensive, slow, subjective. Cross-modal relevance judgments are especially subjective (is a sound of barking relevant to a photo of a dog?).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Alignment Monitoring Dashboard
                </h3>
                <p>
                  We continuously monitor embedding quality in production using{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics exported to{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards. Key signals include:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Prometheus Metrics</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Embedding alignment quality
multimodal_clip_score_avg{modality_pair="text_to_image"} 31.2
multimodal_clip_score_avg{modality_pair="text_to_video"} 27.8
multimodal_clip_score_avg{modality_pair="audio_to_image"} 24.1

# Cross-modal recall in production (sampled)
multimodal_recall_at_10{query_modality="text", result_modality="image"} 0.83
multimodal_recall_at_10{query_modality="image", result_modality="text"} 0.79
multimodal_recall_at_10{query_modality="audio", result_modality="video"} 0.71

# Index health
vector_index_size_total{modality="image"} 5.2e9
vector_index_size_total{modality="text"} 3.1e9
vector_index_query_latency_p99{modality="image"} 0.042
vector_index_query_latency_p99{modality="audio"} 0.028

# Ingestion pipeline throughput
ingestion_items_processed_total{modality="image", status="success"} 68432891
ingestion_items_processed_total{modality="image", status="failed"} 12847
embedding_generation_gpu_utilization 0.87`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Embedding Drift Detection</strong>
                    <br />
                    Over time, the distribution of ingested content changes (new topics, new visual styles,
                    new audio formats). This causes <strong>embedding drift</strong> — the model performs
                    well on old content but poorly on new content. We detect this by comparing CLIP scores
                    on the most recent 24 hours of content against the historical baseline. A sustained
                    drop of more than 2 points triggers an investigation and potential model retraining.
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
                  Scaling a multimodal retrieval system requires different strategies for different components.
                  The query path scales differently from the ingestion path, and each modality index has its
                  own scaling profile.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Component-Level Scaling
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Bottleneck</th>
                        <th>Scaling Strategy</th>
                        <th>Auto-Scale Trigger</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Encoder</td>
                        <td>GPU compute for embedding inference</td>
                        <td>Horizontal: add GPU pods. Model distillation for 3x throughput. TensorRT compilation for 2x speedup. Use <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> HPA on GPU utilization.</td>
                        <td>GPU utilization above 75% for 5 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Indexes</td>
                        <td>Memory for HNSW graphs, QPS capacity</td>
                        <td>Shard-based: add shards to distribute index segments. Read replicas for QPS. Managed by <TechTooltip techId="pinecone">Pinecone</TechTooltip> or <TechTooltip techId="weaviate">Weaviate</TechTooltip>.</td>
                        <td>Query latency p99 above 60ms or QPS above 80% capacity</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-Ranker</td>
                        <td>GPU compute for cross-attention inference</td>
                        <td>Horizontal GPU scaling. Reduce candidate set size under load. Switch to MLP-only re-ranking at extreme load.</td>
                        <td>Re-ranking queue depth above 1000, or latency above 80ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion Pipeline</td>
                        <td>Kafka consumer lag, GPU embedding throughput</td>
                        <td>Add Kafka partitions and consumers. Scale GPU embedding fleet. Batch size tuning. Deploy on <TechTooltip techId="docker">Docker</TechTooltip> containers for fast scaling.</td>
                        <td>Consumer lag above 10 minutes or queue depth above 1M</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Store</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> connection limits, read throughput</td>
                        <td>Read replicas for query path. Connection pooling with PgBouncer. Shard by content_id hash.</td>
                        <td>Connection pool utilization above 80%, query latency above 10ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Deployment
                </h3>
                <p>
                  For global latency requirements, we deploy the query path in multiple regions while
                  keeping the ingestion pipeline centralized:
                </p>
                <ul className="inline-list">
                  <li><strong>Query path (replicated):</strong> Encoder models, vector index replicas, re-ranker models, and <TechTooltip techId="redis">Redis</TechTooltip> metadata caches deployed in US-East, EU-West, and AP-Southeast. Each region serves local users with sub-100ms latency.</li>
                  <li><strong>Ingestion path (centralized):</strong> Kafka cluster, GPU embedding fleet, and primary index writer in US-East. New embeddings are replicated to other regions asynchronously (2-5 minute delay).</li>
                  <li><strong>Why centralized ingestion?</strong> GPU fleets are expensive. Replicating the entire embedding generation pipeline to 3 regions would triple GPU costs. The 2-5 minute replication delay is acceptable — users do not expect their upload to be searchable in another continent within seconds.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Cost Optimization at Scale</strong>
                    <br />
                    GPU costs dominate this system — approximately 60% of total infrastructure spend. Key
                    optimizations: (1) Use spot/preemptible GPU instances for batch embedding generation
                    (50% cost reduction, retry on preemption). (2) Quantize encoder models to INT8 for
                    query-path inference (2x throughput, minimal quality loss). (3) Cache frequently
                    queried embeddings in <TechTooltip techId="redis">Redis</TechTooltip> to avoid
                    redundant encoder invocations.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every distributed system has failure modes. Proactively identifying bottlenecks and
                  designing mitigations is what separates a production-grade design from a whiteboard sketch.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Impact if Unmitigated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Starvation for Encoding</td>
                        <td>Traffic spike: 100K QPS (2x normal). All GPU pods at 100% utilization. New queries queue.</td>
                        <td>Pre-warmed GPU pod pool. Model distillation to smaller encoders as fallback. Queue with priority (premium users first). Shed low-priority traffic gracefully.</td>
                        <td>Query latency spikes to 500ms+. Timeouts cascade through the system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Index Hot Spots</td>
                        <td>Viral content causes millions of queries for semantically similar items, overloading specific index shards.</td>
                        <td>Result caching — cache top-K results for popular query embeddings (cosine similarity to cache keys above 0.98). Spread hot vectors across multiple shards via replication.</td>
                        <td>Specific shards become overloaded while others sit idle. Tail latency explodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Model Regression</td>
                        <td>New model version deployed with a bug. CLIP scores drop 15%. All new embeddings are low quality.</td>
                        <td>Shadow deployment with automatic quality gate — new model must match or beat old model on benchmark suite before serving live traffic. Instant rollback to previous model version.</td>
                        <td>Retrieval quality degrades across all modalities. Users see irrelevant results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>GPU embedding fleet scales down overnight. Morning traffic creates 10M item backlog. New content not searchable.</td>
                        <td>Predictive autoscaling based on historical ingestion patterns. Pre-warm GPU fleet before expected traffic increases. Alert when lag exceeds 30 minutes.</td>
                        <td>New content invisible in search for hours. User-uploaded items appear stale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Modal Score Miscalibration</td>
                        <td>After model update, image results systematically outscore text results due to shifted embedding distributions.</td>
                        <td>Per-modality score calibration layer with isotonic regression. Recalibrate after every model update using a held-out validation set.</td>
                        <td>Results become modality-biased — only images appear in top results regardless of query intent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reindex Failure Mid-Way</td>
                        <td>Full reindex of 10B items fails at item 6B due to GPU node failure. 6B items have new embeddings, 4B have old.</td>
                        <td>Checkpoint-based reindexing — write progress markers every 10M items. Resume from last checkpoint on failure. Never mix old and new embeddings in the same index.</td>
                        <td>Mixed embedding versions in the same index. Search quality becomes unpredictable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is embedding model regression silently degrading search quality.
                    Here is how I would detect it within minutes and roll back automatically..." This instantly
                    signals senior-level thinking.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate indexes per modality</td>
                        <td>Independent scaling, per-modality optimization, isolated failures</td>
                        <td>Fan-out complexity, score calibration overhead, more infrastructure to operate</td>
                        <td>Image index is 10x larger than audio. Coupling them wastes resources and creates operational risk. The calibration overhead is a one-time engineering cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Approximate NN over exact NN</td>
                        <td>50ms query latency (vs. 5000ms for exact), 24x compression with PQ</td>
                        <td>5-10% recall loss — some relevant items are missed</td>
                        <td>Users cannot distinguish 95% recall from 100% recall. They absolutely notice 50ms vs. 5000ms latency. Speed wins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CLIP over fine-tuned domain models</td>
                        <td>Zero-shot transfer to new domains, single embedding space for all modalities, less training data needed</td>
                        <td>Domain-specific accuracy lower than fine-tuned specialists (e.g., medical imaging retrieval)</td>
                        <td>For general-purpose retrieval, CLIP is 90% as good as specialists with 10% of the engineering effort. Fine-tuning can be layered on for critical domains.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascade re-ranking</td>
                        <td>70% GPU cost reduction vs. full cross-attention on 100 candidates</td>
                        <td>2% NDCG loss compared to full cross-attention re-ranking</td>
                        <td>At 50K QPS, the GPU cost difference is approximately $200K/month. The 2% quality loss is imperceptible to users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async ingestion (5-min SLA)</td>
                        <td>Decoupled pipeline, batch GPU efficiency, natural back-pressure handling</td>
                        <td>New content not immediately searchable — 5-minute delay</td>
                        <td>Real-time indexing (sub-second) would require always-hot GPU capacity and streaming index updates, tripling infrastructure costs. Most use cases tolerate 5 minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized ingestion, distributed query</td>
                        <td>Single GPU fleet to manage, no cross-region embedding consistency issues</td>
                        <td>2-5 minute index replication lag between regions</td>
                        <td>GPU fleets in 3 regions would cost 3x. Content freshness at 5-minute granularity is acceptable for search — unlike chat, users do not expect millisecond-fresh search results.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Modality Gap Trade-Off</strong>
                    <br />
                    The most fundamental trade-off in multimodal retrieval: <strong>shared embedding space
                    quality vs. number of supported modalities</strong>. Adding a new modality (e.g., 3D
                    models) to the shared space degrades alignment quality for all existing modalities
                    because the model must now distribute its representational capacity across more
                    modalities. ImageBind handles 6 modalities but with lower per-pair accuracy than CLIP
                    (2 modalities). The decision depends on whether breadth of modality support or depth
                    of retrieval quality matters more for your use case.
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
                  <li><span>1.</span>"Learning Transferable Visual Models From Natural Language Supervision" (CLIP) — Radford et al., OpenAI, 2021</li>
                  <li><span>2.</span>"BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and Large Language Models" — Li et al., Salesforce, 2023</li>
                  <li><span>3.</span>"ImageBind: One Embedding Space To Bind Them All" — Girdhar et al., Meta, 2023</li>
                  <li><span>4.</span>"Efficient and Robust Approximate Nearest Neighbor Search Using HNSW Graphs" — Malkov and Yashunin, 2020</li>
                  <li><span>5.</span>"Product Quantization for Nearest Neighbor Search" — Jegou et al., INRIA/Meta, 2011</li>
                  <li><span>6.</span>"Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods" — Cormack et al., 2009</li>
                  <li><span>7.</span>"Mind the Gap: Understanding the Modality Gap in Multi-modal Contrastive Representation Learning" — Liang et al., 2022</li>
                  <li><span>8.</span>"Scaling Data-Constrained Language Models" — Muennighoff et al., 2023 — Relevant for embedding model training at scale</li>
                  <li><span>9.</span>"Vector Database Management Systems" — Survey of Pinecone, Weaviate, Milvus, Qdrant architectures</li>
                  <li><span>10.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on distributed indexes and stream processing</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'pinecone', name: 'Pinecone', icon: '🌲' },
                    { id: 'weaviate', name: 'Weaviate', icon: '🔷' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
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

export default MultimodalRetrieval;
