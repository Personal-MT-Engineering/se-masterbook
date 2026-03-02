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
  { id: 'ingestion-ocr', label: 'Document Ingestion & OCR' },
  { id: 'text-extraction', label: 'Text Extraction & Preprocessing' },
  { id: 'ner-classification', label: 'NER & Classification' },
  { id: 'summarization', label: 'Summarization & Key Phrases' },
  { id: 'knowledge-base', label: 'Knowledge Base & Entity Linking' },
  { id: 'orchestration-qa', label: 'Pipeline Orchestration & QA' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function NLPDocumentPipeline() {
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
            <h1 className="problem-detail__title">Design an NLP Pipeline for Document Processing</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, Microsoft, Adobe, Palantir</span>
              <span className="problem-detail__meta-item">🔢 Problem #65</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design an end-to-end NLP pipeline that ingests documents (PDFs, scans, images), extracts structured information, and populates a searchable knowledge base</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ documents/day, 50+ languages, sub-60s processing latency per document</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">OCR accuracy on degraded scans, NER across domains, pipeline orchestration, quality assurance at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Tesseract/Cloud Vision, Transformer models, Kafka, Airflow, Elasticsearch, S3, Kubernetes</span>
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
                  Every large enterprise sits atop a mountain of unstructured documents: legal contracts, medical records,
                  financial reports, scientific papers, insurance claims, and government filings. These documents contain
                  critical information locked inside PDFs, scanned images, and handwritten forms. An NLP document processing
                  pipeline is the system that unlocks this information at scale, transforming raw documents into structured,
                  searchable, and actionable data.
                </p>
                <p>
                  Companies like Google (Document AI), Amazon (Textract), Microsoft (Azure Form Recognizer), Adobe
                  (Acrobat AI), and Palantir (Foundry) have invested billions in building these systems. The global
                  intelligent document processing market is projected to exceed <strong>$12 billion by 2027</strong>,
                  driven by enterprises seeking to automate manual data entry that costs an estimated{' '}
                  <strong>$2.7 trillion annually</strong> in the US alone.
                </p>
                <p>
                  Designing such a pipeline is a premier system design interview question because it tests a rare
                  combination of skills: ML model orchestration, distributed systems engineering, data quality management,
                  and the ability to handle wildly heterogeneous input. Unlike a typical web service where inputs are
                  well-formed API requests, here the input is the real world in all its messy glory — rotated pages,
                  coffee-stained scans, mixed-language documents, and tables that span multiple pages.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by asking what document types the system must handle (PDFs, scans, images, handwritten forms)
                    and what downstream consumers need (search, analytics, compliance). These constraints shape every
                    architectural decision. A pipeline for medical records looks very different from one for financial
                    filings.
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
                  Thought Process: Deriving the Pipeline Architecture
                </h2>
                <p>
                  A document processing pipeline is fundamentally different from a request-response web service.
                  It is a <strong>multi-stage data transformation system</strong> where each stage enriches the
                  data progressively. The architecture must be derived from the nature of the transformation, not
                  from a generic microservices template.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Map the Information Extraction Chain
                </h3>
                <p>
                  Before thinking about infrastructure, trace the journey of a single document from raw input to
                  structured output. Every document must pass through these logical stages:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingestion:</strong> Accept the document (PDF, image, scan) and normalize it into a processable format.</li>
                  <li><strong>OCR:</strong> Convert visual content (pixels) into machine-readable text. This is the foundation — everything downstream depends on OCR quality.</li>
                  <li><strong>Layout Analysis:</strong> Understand the document structure — headers, paragraphs, tables, figures, footnotes. A table cell is not the same as a paragraph.</li>
                  <li><strong>NLP Enrichment:</strong> Apply NER, classification, summarization, and key phrase extraction to the structured text.</li>
                  <li><strong>Knowledge Base Population:</strong> Link extracted entities to a canonical knowledge graph, resolve duplicates, and index for search.</li>
                  <li><strong>Quality Assurance:</strong> Validate outputs against confidence thresholds and route low-confidence results to human review.</li>
                </ul>
                <p>
                  This chain is <strong>strictly sequential per document</strong> (you cannot run NER before OCR)
                  but <strong>massively parallel across documents</strong> (10M documents/day can be processed
                  independently). This observation is the single most important architectural insight.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Signal</strong>
                    When you articulate that the pipeline is sequential per-document but parallel across-documents,
                    the interviewer knows you understand the fundamental concurrency model. This distinction drives
                    the choice between a streaming architecture (Kafka) versus a batch orchestrator (Airflow).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all pipeline stages are equally difficult. Ranking them by complexity tells us where to
                  invest design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR on Degraded Scans</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Skewed images, low DPI, handwriting, mixed fonts. OCR accuracy drops from 99% on clean PDFs to 70% on poor scans. Every downstream stage inherits these errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Table Extraction</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Tables can be borderless, span pages, contain merged cells, and use implicit alignment. No single algorithm handles all table types reliably.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Domain NER</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Entity types vary by domain — legal entities differ from medical entities. A single model cannot serve all domains with high F1 scores.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Linking & Deduplication</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>"J.P. Morgan", "JPMorgan", "JP Morgan Chase" must resolve to the same entity. Requires fuzzy matching plus a canonical knowledge graph.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Managing retries, dead letter queues, stage-level monitoring, and backpressure across 6+ stages at 10M docs/day. Well-understood but complex operationally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Classification</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Classifying document type (invoice, contract, report) is a standard multiclass problem. Pre-trained models achieve 95%+ accuracy with fine-tuning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Preprocessing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Tokenization, sentence splitting, language detection. Mature libraries exist (spaCy, NLTK). Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> OCR quality is the foundation of everything. If OCR produces garbage,
                  NER, classification, and summarization all produce garbage. This means OCR is not just another
                  pipeline stage — it is the <strong>single point of quality failure</strong> and deserves the most
                  engineering investment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Choose Between Streaming and Batch
                </h3>
                <p>
                  The concurrency model forces an architectural choice. We have two options:
                </p>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming (Kafka)</td>
                        <td>Low latency, real-time processing, natural backpressure</td>
                        <td>Complex error handling, harder to replay/debug</td>
                        <td>Real-time document ingestion, event-driven workflows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch (Airflow)</td>
                        <td>Easy to monitor, replay, and debug; natural checkpointing</td>
                        <td>Higher latency, resource spikes during batch windows</td>
                        <td>Nightly bulk processing, regulatory compliance batches</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Kafka + Airflow)</td>
                        <td>Streaming for ingestion, batch for heavy NLP and reprocessing</td>
                        <td>Operational complexity of two systems</td>
                        <td>Production systems at scale — the approach we will use</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Hybrid Insight</strong>
                    Use <TechTooltip techId="kafka">Kafka</TechTooltip> for real-time document ingestion and
                    stage-to-stage communication, and <TechTooltip techId="airflow">Airflow</TechTooltip> for
                    scheduled reprocessing, model retraining, and quality audit workflows. This is the pattern
                    used by Google Document AI and Amazon Textract internally.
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 20, marginBottom: 12 }}>
                  Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li>Ingest documents in multiple formats: native PDF, scanned PDF, TIFF, JPEG, PNG, DOCX</li>
                  <li>Perform OCR on scanned documents and images with 95%+ character accuracy on clean inputs</li>
                  <li>Extract document layout: headers, paragraphs, tables, lists, figures, and page numbers</li>
                  <li>Perform Named Entity Recognition (NER) for people, organizations, dates, monetary values, locations, and domain-specific entities</li>
                  <li>Classify documents by type (invoice, contract, report, correspondence, legal filing)</li>
                  <li>Generate extractive and abstractive summaries per document</li>
                  <li>Extract key phrases and topic tags from document content</li>
                  <li>Populate a knowledge base with extracted entities and their relationships</li>
                  <li>Provide a search interface over processed documents and extracted entities</li>
                  <li>Support human-in-the-loop review for low-confidence extractions</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12 }}>
                  Non-Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li><strong>Throughput:</strong> Process 10M+ documents per day (approximately 115 documents per second sustained)</li>
                  <li><strong>Latency:</strong> End-to-end processing under 60 seconds for a standard 10-page PDF; under 5 minutes for 100+ page documents</li>
                  <li><strong>Accuracy:</strong> OCR character accuracy greater than 95% on clean inputs, NER F1 score greater than 0.85, classification accuracy greater than 92%</li>
                  <li><strong>Availability:</strong> 99.9% uptime with graceful degradation (queue documents during outages)</li>
                  <li><strong>Scalability:</strong> Horizontally scale each pipeline stage independently</li>
                  <li><strong>Multi-language:</strong> Support 50+ languages with automatic language detection</li>
                  <li><strong>Auditability:</strong> Full lineage tracking from source document to every extracted entity</li>
                  <li><strong>Security:</strong> Encryption at rest and in transit; support for PII redaction</li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Clarifying Requirements</strong>
                    In an interview, always ask: "Are we optimizing for latency (real-time processing) or throughput
                    (bulk batch processing)?" The answer changes the architecture significantly. For this design,
                    we optimize for both by using a hybrid streaming/batch approach.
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
                  <span className="content-section__title-icon">🔢</span>
                  Capacity Estimation
                </h2>
                <p>
                  These numbers drive every infrastructure decision. Each metric below directly
                  constrains our technology choices and cluster sizing.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Documents / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115</div>
                    <div className="estimation-card__label">Documents / Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50TB</div>
                    <div className="estimation-card__label">Raw Storage / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;60s</div>
                    <div className="estimation-card__label">Target Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion QPS</td>
                        <td>10M / 86,400s</td>
                        <td><code>~115 docs/s</code></td>
                        <td>A single ingestion service handles this, but OCR is the bottleneck downstream.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ingestion QPS</td>
                        <td>115 x 4 (peak factor)</td>
                        <td><code>~460 docs/s</code></td>
                        <td>Kafka absorbs burst traffic; consumers auto-scale based on lag.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR Throughput Needed</td>
                        <td>115 docs/s x 10 pages avg</td>
                        <td><code>~1,150 pages/s</code></td>
                        <td>Single Tesseract instance processes ~2 pages/s. Need 600+ OCR workers or GPU-accelerated engines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NLP Model Inference</td>
                        <td>115 docs/s x 5 models per doc</td>
                        <td><code>~575 inferences/s</code></td>
                        <td>GPU inference needed. Batch requests across documents to maximize GPU utilization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Raw Storage</td>
                        <td>10M docs x 5MB avg</td>
                        <td><code>~50 TB/day</code></td>
                        <td>Object storage (S3) mandatory. Local disks cannot sustain this volume.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Extracted Text Storage</td>
                        <td>10M docs x 50KB text avg</td>
                        <td><code>~500 GB/day</code></td>
                        <td>Elasticsearch can handle this with proper sharding. Fits in a 20-node cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Records</td>
                        <td>10M docs x 25 entities avg</td>
                        <td><code>~250M entities/day</code></td>
                        <td>Knowledge graph database (Neo4j) or PostgreSQL with entity linking tables.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Yearly Storage</td>
                        <td>50TB x 365</td>
                        <td><code>~18 PB/year</code></td>
                        <td>S3 lifecycle policies move processed documents to Glacier after 90 days.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: OCR Is the Bottleneck</strong>
                    Notice that OCR is by far the most compute-intensive stage: 1,150 pages/second requires
                    600+ CPU-based Tesseract workers or 30-50 GPU workers using a deep learning OCR engine.
                    This single stage accounts for 60-70% of total compute cost. Optimizing OCR throughput and
                    accuracy is where the most engineering effort should go.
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
                  Every component in our pipeline exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major decision.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Kafka for Stage-to-Stage Communication?',
                      desc: 'Constraint: 115 docs/s with 6+ processing stages, each with different throughput characteristics. OCR processes at 2 pages/s per worker while NER processes at 50 docs/s per GPU. Without a buffer, the slowest stage would bottleneck the entire pipeline. Kafka decouples stages: each stage reads from an input topic and writes to an output topic at its own pace. Kafka also provides durability (if a consumer crashes, messages are retained) and replay capability (reprocess documents after model updates).',
                    },
                    {
                      title: 'Why S3 for Document Storage (Not a Database)?',
                      desc: 'Constraint: 50TB/day of raw documents, 18PB/year retention. No relational database handles binary blobs at this scale. S3 provides unlimited capacity, 11 nines of durability, lifecycle policies for cost optimization (move to Glacier after 90 days), and native integration with processing services. We store metadata in PostgreSQL and the actual documents in S3 — a classic data lake pattern.',
                    },
                    {
                      title: 'Why GPU-Accelerated OCR (Not Just Tesseract)?',
                      desc: 'Constraint: 1,150 pages/s throughput at 95%+ accuracy. CPU-based Tesseract processes 2 pages/s with 92% accuracy on clean scans and 70% on degraded ones. To meet our requirements, we would need 600+ CPU workers costing approximately $150K/month. GPU-based engines (PaddleOCR, EasyOCR, or Google Cloud Vision) process 30-50 pages/s per GPU with 97%+ accuracy. 40 GPUs at $80K/month deliver better throughput and accuracy at lower cost. The accuracy improvement alone justifies the GPU investment because every 1% OCR improvement cascades into 2-3% improvement in downstream NER and classification.',
                    },
                    {
                      title: 'Why a Model Ensemble for NER (Not a Single Model)?',
                      desc: 'Constraint: Different document domains (legal, medical, financial) have different entity types and different language patterns. A single NER model trained on general text achieves 0.78 F1 on legal entities. A domain-specific model achieves 0.91 F1. The ensemble approach routes documents to domain-specific models based on the classification stage output. This adds latency (two model calls instead of one) but the accuracy improvement is worth it for production use cases where extraction errors have real business cost.',
                    },
                    {
                      title: 'Why Elasticsearch for Document Search (Not PostgreSQL)?',
                      desc: 'Constraint: Full-text search across 500GB/day of extracted text with sub-200ms query latency, supporting fuzzy matching, highlighting, and faceted search. PostgreSQL full-text search works for small datasets but struggles with inverted index performance at billions of documents. Elasticsearch is purpose-built for this: distributed inverted indices, BM25 ranking, built-in analyzers for 50+ languages, and native support for nested entity queries. A 20-node cluster handles our indexing rate with room to spare.',
                    },
                    {
                      title: 'Why Airflow for Orchestration (Not Just Kafka)?',
                      desc: 'Constraint: Beyond real-time processing, we need scheduled workflows for model retraining (weekly), quality audit reports (daily), reprocessing of documents after model updates (ad-hoc), and data retention policy enforcement (monthly). Kafka handles real-time event flow well but lacks DAG-based scheduling, dependency management, and a visual monitoring UI. Airflow complements Kafka by managing the batch/scheduled workloads while Kafka handles the real-time stream.',
                    },
                    {
                      title: 'Why Kubernetes for Deployment (Not Bare EC2)?',
                      desc: 'Constraint: Each pipeline stage has different scaling characteristics — OCR needs GPU nodes, NER needs memory-heavy nodes, ingestion needs I/O-optimized nodes. During peak hours, OCR needs 50 workers; at night, 10 suffice. Kubernetes provides heterogeneous node pools (GPU, CPU, memory-optimized), horizontal pod autoscaling based on Kafka consumer lag, and rolling deployments for model updates without downtime. The operational complexity of Kubernetes is justified by the heterogeneous workload requirements.',
                    },
                    {
                      title: 'Why a Human Review Queue?',
                      desc: 'Constraint: Even the best OCR and NER models have failure modes. A confidence threshold of 0.85 means roughly 15% of extractions need verification in high-stakes domains (legal, medical). Without human review, these errors propagate silently into the knowledge base. The review queue acts as a quality gate: low-confidence extractions are routed to human reviewers whose corrections feed back into model fine-tuning, creating a virtuous improvement cycle.',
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
                    We did not start with "let us use Kafka and Kubernetes." We started with constraints
                    (throughput, accuracy, heterogeneous workloads) and derived the technology choices. Each
                    component answers a specific "why not something simpler?" question. This reasoning is
                    what separates a senior design from a junior one in an interview.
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
                  The pipeline follows a <strong>staged event-driven architecture</strong> where each stage
                  communicates through <TechTooltip techId="kafka">Kafka</TechTooltip> topics. Documents flow
                  left-to-right through processing stages, with a quality checker and human review loop providing
                  feedback. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> orchestrates all services,
                  and <TechTooltip techId="airflow">Airflow</TechTooltip> manages scheduled batch workflows.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', minWidth: 800, fontFamily: 'Inter, system-ui, sans-serif' }}>
                    <defs>
                      <marker id="nlp-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#60a5fa" />
                      </marker>
                      <marker id="nlp-arrow-green" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#34d399" />
                      </marker>
                      <marker id="nlp-arrow-orange" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#fbbf24" />
                      </marker>
                      <linearGradient id="nlp-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0f172a" />
                        <stop offset="100%" stopColor="#1e293b" />
                      </linearGradient>
                    </defs>

                    <rect width="1100" height="620" rx="16" fill="url(#nlp-bg)" stroke="#334155" strokeWidth="1" />

                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">NLP Document Processing Pipeline - High-Level Architecture</text>

                    {/* Document Sources */}
                    <rect x="30" y="70" width="120" height="100" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="90" y="95" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Documents</text>
                    <text x="90" y="115" textAnchor="middle" fill="#94a3b8" fontSize="9">PDF / Image</text>
                    <text x="90" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9">Scan / DOCX</text>
                    <text x="90" y="150" textAnchor="middle" fill="#64748b" fontSize="8">10M docs/day</text>

                    {/* Arrow: Sources -> Ingestion */}
                    <line x1="150" y1="120" x2="185" y2="120" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#nlp-arrow)" />

                    {/* Ingestion Service */}
                    <rect x="190" y="80" width="115" height="80" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="247" y="108" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Ingestion</text>
                    <text x="247" y="124" textAnchor="middle" fill="#94a3b8" fontSize="9">Format Detection</text>
                    <text x="247" y="138" textAnchor="middle" fill="#94a3b8" fontSize="9">Validation</text>

                    {/* Kafka Topic 1 */}
                    <rect x="315" y="105" width="55" height="30" rx="5" fill="#0e4429" stroke="#34d399" strokeWidth="1" />
                    <text x="342" y="124" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="600">Kafka</text>

                    {/* Arrow: Ingestion -> Kafka -> OCR */}
                    <line x1="305" y1="120" x2="315" y2="120" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#nlp-arrow-green)" />
                    <line x1="370" y1="120" x2="390" y2="120" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#nlp-arrow-green)" />

                    {/* OCR Engine */}
                    <rect x="395" y="70" width="130" height="100" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="460" y="95" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">OCR Engine</text>
                    <text x="460" y="112" textAnchor="middle" fill="#94a3b8" fontSize="9">Tesseract / PaddleOCR</text>
                    <text x="460" y="127" textAnchor="middle" fill="#94a3b8" fontSize="9">Cloud Vision API</text>
                    <text x="460" y="145" textAnchor="middle" fill="#a78bfa" fontSize="8">GPU Accelerated</text>
                    <text x="460" y="158" textAnchor="middle" fill="#64748b" fontSize="8">1,150 pages/s</text>

                    {/* Kafka Topic 2 */}
                    <rect x="535" y="105" width="55" height="30" rx="5" fill="#0e4429" stroke="#34d399" strokeWidth="1" />
                    <text x="562" y="124" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="600">Kafka</text>

                    {/* Arrow: OCR -> Kafka -> Text Extraction */}
                    <line x1="525" y1="120" x2="535" y2="120" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#nlp-arrow-green)" />
                    <line x1="590" y1="120" x2="610" y2="120" stroke="#34d399" strokeWidth="1.5" markerEnd="url(#nlp-arrow-green)" />

                    {/* Text Extraction */}
                    <rect x="615" y="75" width="125" height="90" rx="10" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="677" y="100" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Text Extraction</text>
                    <text x="677" y="116" textAnchor="middle" fill="#94a3b8" fontSize="9">Layout Analysis</text>
                    <text x="677" y="131" textAnchor="middle" fill="#94a3b8" fontSize="9">Table Detection</text>
                    <text x="677" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9">Structure Parsing</text>

                    {/* Arrow: Text Extraction -> NLP Models */}
                    <line x1="677" y1="165" x2="677" y2="210" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#nlp-arrow)" />

                    {/* NLP Models Block */}
                    <rect x="370" y="215" width="420" height="120" rx="12" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="580" y="238" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">NLP Model Ensemble</text>

                    {/* NER */}
                    <rect x="385" y="248" width="115" height="70" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
                    <text x="442" y="270" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">NER</text>
                    <text x="442" y="285" textAnchor="middle" fill="#94a3b8" fontSize="8">Persons, Orgs</text>
                    <text x="442" y="298" textAnchor="middle" fill="#94a3b8" fontSize="8">Dates, Values</text>
                    <text x="442" y="311" textAnchor="middle" fill="#64748b" fontSize="7">F1: 0.89</text>

                    {/* Classification */}
                    <rect x="515" y="248" width="115" height="70" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
                    <text x="572" y="270" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Classification</text>
                    <text x="572" y="285" textAnchor="middle" fill="#94a3b8" fontSize="8">Doc Type</text>
                    <text x="572" y="298" textAnchor="middle" fill="#94a3b8" fontSize="8">Sentiment, Topic</text>
                    <text x="572" y="311" textAnchor="middle" fill="#64748b" fontSize="7">Acc: 94%</text>

                    {/* Summarization */}
                    <rect x="645" y="248" width="130" height="70" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
                    <text x="710" y="270" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Summarization</text>
                    <text x="710" y="285" textAnchor="middle" fill="#94a3b8" fontSize="8">Extractive + Abstractive</text>
                    <text x="710" y="298" textAnchor="middle" fill="#94a3b8" fontSize="8">Key Phrases</text>
                    <text x="710" y="311" textAnchor="middle" fill="#64748b" fontSize="7">ROUGE-L: 0.42</text>

                    {/* Arrow: NLP -> Structured Output */}
                    <line x1="580" y1="335" x2="580" y2="375" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#nlp-arrow)" />

                    {/* Structured Output */}
                    <rect x="490" y="380" width="180" height="70" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="580" y="405" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Structured Output</text>
                    <text x="580" y="422" textAnchor="middle" fill="#94a3b8" fontSize="9">Entities + Summaries</text>
                    <text x="580" y="437" textAnchor="middle" fill="#94a3b8" fontSize="9">Classifications + Relations</text>

                    {/* Arrow: Structured Output -> Knowledge Base */}
                    <line x1="520" y1="450" x2="400" y2="510" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#nlp-arrow)" />
                    {/* Arrow: Structured Output -> Search Index */}
                    <line x1="640" y1="450" x2="760" y2="510" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#nlp-arrow)" />

                    {/* Knowledge Base */}
                    <rect x="280" y="510" width="160" height="70" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="360" y="535" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Knowledge Base</text>
                    <text x="360" y="552" textAnchor="middle" fill="#94a3b8" fontSize="9">Entity Graph</text>
                    <text x="360" y="567" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL + Neo4j</text>

                    {/* Search Index */}
                    <rect x="700" y="510" width="160" height="70" rx="10" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="780" y="535" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Search Index</text>
                    <text x="780" y="552" textAnchor="middle" fill="#94a3b8" fontSize="9">Full-Text + Entity</text>
                    <text x="780" y="567" textAnchor="middle" fill="#94a3b8" fontSize="9">Elasticsearch</text>

                    {/* Quality Checker - Right side */}
                    <rect x="870" y="215" width="120" height="80" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="930" y="242" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Quality Checker</text>
                    <text x="930" y="258" textAnchor="middle" fill="#94a3b8" fontSize="8">Confidence Scoring</text>
                    <text x="930" y="272" textAnchor="middle" fill="#94a3b8" fontSize="8">Anomaly Detection</text>
                    <text x="930" y="286" textAnchor="middle" fill="#64748b" fontSize="7">Threshold: 0.85</text>

                    {/* Arrow: NLP -> Quality Checker */}
                    <line x1="790" y1="275" x2="870" y2="260" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#nlp-arrow)" strokeDasharray="4,3" />

                    {/* Human Review */}
                    <rect x="870" y="330" width="120" height="70" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="930" y="355" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Human Review</text>
                    <text x="930" y="372" textAnchor="middle" fill="#94a3b8" fontSize="8">Low-Confidence Items</text>
                    <text x="930" y="386" textAnchor="middle" fill="#94a3b8" fontSize="8">Feedback Loop</text>

                    {/* Arrow: Quality -> Human Review */}
                    <line x1="930" y1="295" x2="930" y2="330" stroke="#fbbf24" strokeWidth="1.2" markerEnd="url(#nlp-arrow-orange)" />
                    {/* Arrow: Human Review -> Structured Output (feedback) */}
                    <line x1="870" y1="380" x2="670" y2="415" stroke="#fbbf24" strokeWidth="1" markerEnd="url(#nlp-arrow-orange)" strokeDasharray="4,3" />

                    {/* Pipeline Orchestrator - Bottom */}
                    <rect x="30" y="510" width="200" height="70" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="130" y="535" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Pipeline Orchestrator</text>
                    <text x="130" y="552" textAnchor="middle" fill="#94a3b8" fontSize="9">Airflow DAGs</text>
                    <text x="130" y="567" textAnchor="middle" fill="#94a3b8" fontSize="9">Monitoring + Retries</text>

                    {/* Dashed lines from orchestrator to stages */}
                    <line x1="230" y1="540" x2="280" y2="540" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="130" y1="510" x2="130" y2="180" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="130" y1="180" x2="395" y2="180" stroke="#06b6d4" strokeWidth="1" strokeDasharray="3,3" />

                    {/* S3 Storage - Left side */}
                    <rect x="30" y="250" width="110" height="65" rx="10" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="85" y="275" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">S3 Object Store</text>
                    <text x="85" y="292" textAnchor="middle" fill="#94a3b8" fontSize="8">Raw Documents</text>
                    <text x="85" y="305" textAnchor="middle" fill="#64748b" fontSize="7">50 TB/day</text>

                    {/* Arrow: Ingestion -> S3 */}
                    <line x1="247" y1="160" x2="100" y2="250" stroke="#f97316" strokeWidth="1" markerEnd="url(#nlp-arrow)" strokeDasharray="4,3" />

                    {/* Prometheus/Grafana - Bottom right */}
                    <rect x="920" y="510" width="140" height="70" rx="10" fill="#1e293b" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="990" y="535" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">Observability</text>
                    <text x="990" y="552" textAnchor="middle" fill="#94a3b8" fontSize="8">Prometheus + Grafana</text>
                    <text x="990" y="567" textAnchor="middle" fill="#94a3b8" fontSize="8">Latency + Accuracy</text>

                    {/* Legend */}
                    <rect x="30" y="595" width="8" height="8" rx="2" fill="#3b82f6" />
                    <text x="44" y="603" fill="#94a3b8" fontSize="8">Processing Stage</text>
                    <rect x="160" y="595" width="8" height="8" rx="2" fill="#34d399" />
                    <text x="174" y="603" fill="#94a3b8" fontSize="8">Kafka Topic</text>
                    <rect x="270" y="595" width="8" height="8" rx="2" fill="#fbbf24" />
                    <text x="284" y="603" fill="#94a3b8" fontSize="8">NLP Models</text>
                    <rect x="380" y="595" width="8" height="8" rx="2" fill="#ef4444" />
                    <text x="394" y="603" fill="#94a3b8" fontSize="8">Quality Gate</text>
                    <rect x="490" y="595" width="8" height="8" rx="2" fill="#06b6d4" />
                    <text x="504" y="603" fill="#94a3b8" fontSize="8">Orchestrator</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Document Source Layer',
                      desc: 'Documents arrive via API uploads, email ingestion, file system watchers, or third-party integrations (SharePoint, Google Drive). The ingestion service normalizes all inputs into a standard internal format: a document record in PostgreSQL with metadata (source, format, page count, size) and the raw file stored in S3. This layer handles format detection, virus scanning, and deduplication (content hashing to avoid reprocessing identical documents).',
                    },
                    {
                      title: 'Message Bus Layer (Kafka)',
                      desc: 'Kafka topics connect each processing stage. Topic partitioning is by document ID to ensure ordering within a single document. Key topics: raw-documents, ocr-complete, text-extracted, nlp-enriched, quality-checked, review-needed. Consumer groups per stage allow independent horizontal scaling. Dead letter topics capture failed processing attempts for investigation.',
                    },
                    {
                      title: 'OCR Layer',
                      desc: 'The most compute-intensive layer. Routes documents based on type: native PDFs skip OCR entirely (text is already extractable), clean scans go to fast CPU-based Tesseract, degraded scans go to GPU-accelerated deep learning OCR (PaddleOCR). This routing optimization reduces GPU usage by 60% since many documents are native PDFs. The layer outputs raw text with bounding box coordinates for every word.',
                    },
                    {
                      title: 'NLP Model Layer',
                      desc: 'An ensemble of specialized models processes each document: NER (domain-specific BERT variants), document classification (fine-tuned DistilBERT), summarization (BART/T5), and key phrase extraction (RAKE + BERT embeddings). Models run on GPU inference servers behind a model serving platform (TorchServe or Triton). Batching across documents maximizes GPU utilization.',
                    },
                    {
                      title: 'Output Layer',
                      desc: 'Structured outputs flow to two destinations: a knowledge base (PostgreSQL for entities and relationships, optionally Neo4j for graph queries) and a search index (Elasticsearch for full-text and faceted search). Both stores are kept consistent through the same Kafka event stream — the structured-output topic fans out to both consumers.',
                    },
                    {
                      title: 'Quality & Feedback Layer',
                      desc: 'The quality checker evaluates confidence scores from every model. Documents where any extraction falls below the confidence threshold (0.85) are routed to the human review queue. Reviewer corrections are stored and used for weekly model fine-tuning via Airflow-scheduled retraining jobs. This creates a continuous improvement loop where the system gets more accurate over time.',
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

          {/* ============ DOCUMENT INGESTION & OCR ============ */}
          <section id="ingestion-ocr">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📄</span>
                  Document Ingestion & OCR
                </h2>
                <p>
                  The ingestion and OCR layer is the foundation of the entire pipeline. Every error introduced
                  here cascades through all downstream stages. A 5% OCR error rate on a 10-page document means
                  approximately 250 incorrect characters — enough to corrupt entity names, monetary values, and dates.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Document Format Routing
                </h3>
                <p>
                  Not all documents need OCR. Smart routing based on document type saves 60%+ of compute:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Document Type</th>
                        <th>Detection Method</th>
                        <th>Processing Path</th>
                        <th>OCR Accuracy</th>
                        <th>Throughput</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Native PDF</td>
                        <td>PDF text layer extraction attempt</td>
                        <td>Direct text extraction (skip OCR)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>99.9%</td>
                        <td>500 pages/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clean Scan (300+ DPI)</td>
                        <td>DPI metadata + sharpness score</td>
                        <td>Tesseract (CPU)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>97.2%</td>
                        <td>2 pages/s per worker</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Degraded Scan (&lt;200 DPI)</td>
                        <td>DPI + noise analysis</td>
                        <td>PaddleOCR (GPU) + preprocessing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>93.5%</td>
                        <td>30 pages/s per GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Handwritten Document</td>
                        <td>Stroke variance analysis</td>
                        <td>Cloud Vision API (specialized HTR)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>82.1%</td>
                        <td>5 pages/s per request</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Camera Photo</td>
                        <td>EXIF metadata + perspective check</td>
                        <td>Deskew + PaddleOCR (GPU)</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>90.8%</td>
                        <td>20 pages/s per GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DOCX / HTML</td>
                        <td>MIME type detection</td>
                        <td>Direct parsing (python-docx, BeautifulSoup)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>99.8%</td>
                        <td>200 docs/s</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  OCR Preprocessing Pipeline
                </h3>
                <p>
                  Raw scans often need preprocessing to maximize OCR accuracy. Each step below improves
                  character accuracy by 2-5% on degraded inputs:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import cv2
import numpy as np
from PIL import Image

class OCRPreprocessor:
    """Image preprocessing pipeline to maximize OCR accuracy."""

    def __init__(self, target_dpi=300):
        self.target_dpi = target_dpi

    def preprocess(self, image: np.ndarray) -> np.ndarray:
        """Apply full preprocessing pipeline."""
        image = self.deskew(image)
        image = self.remove_noise(image)
        image = self.binarize(image)
        image = self.upscale_if_needed(image)
        return image

    def deskew(self, image: np.ndarray) -> np.ndarray:
        """Correct rotation using Hough line detection."""
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 50, 150, apertureSize=3)
        lines = cv2.HoughLinesP(edges, 1, np.pi/180, 100,
                                minLineLength=100, maxLineGap=10)
        if lines is None:
            return image

        angles = []
        for line in lines:
            x1, y1, x2, y2 = line[0]
            angle = np.degrees(np.arctan2(y2 - y1, x2 - x1))
            if abs(angle) < 45:  # Only consider near-horizontal lines
                angles.append(angle)

        if not angles:
            return image

        median_angle = np.median(angles)
        (h, w) = image.shape[:2]
        center = (w // 2, h // 2)
        M = cv2.getRotationMatrix2D(center, median_angle, 1.0)
        return cv2.warpAffine(image, M, (w, h),
                              flags=cv2.INTER_CUBIC,
                              borderMode=cv2.BORDER_REPLICATE)

    def remove_noise(self, image: np.ndarray) -> np.ndarray:
        """Remove speckle noise with bilateral filter (preserves edges)."""
        return cv2.bilateralFilter(image, 9, 75, 75)

    def binarize(self, image: np.ndarray) -> np.ndarray:
        """Adaptive thresholding for uneven lighting conditions."""
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        return cv2.adaptiveThreshold(
            gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv2.THRESH_BINARY, 11, 2
        )

    def upscale_if_needed(self, image: np.ndarray, min_dpi=200):
        """Upscale low-resolution images to target DPI."""
        h, w = image.shape[:2]
        # Estimate DPI from typical document size (8.5x11 inches)
        estimated_dpi = min(w / 8.5, h / 11)
        if estimated_dpi < min_dpi:
            scale = self.target_dpi / estimated_dpi
            return cv2.resize(image, None, fx=scale, fy=scale,
                              interpolation=cv2.INTER_CUBIC)
        return image`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  OCR Engine Selection Strategy
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class OCRRouter:
    """Routes documents to optimal OCR engine based on quality analysis."""

    def __init__(self):
        self.tesseract_engine = TesseractOCR()
        self.paddle_engine = PaddleOCREngine()    # GPU-accelerated
        self.cloud_vision = CloudVisionClient()    # For handwriting
        self.preprocessor = OCRPreprocessor()

    def process_document(self, doc: Document) -> OCRResult:
        # Native PDFs: extract text directly, no OCR needed
        if doc.has_text_layer():
            return self.extract_native_text(doc)

        quality = self.analyze_quality(doc)
        pages_results = []

        for page in doc.pages:
            image = page.to_image()

            if quality.is_handwritten:
                # Handwriting requires specialized HTR model
                result = self.cloud_vision.recognize(image)
            elif quality.dpi >= 300 and quality.noise_level < 0.1:
                # Clean scan: CPU Tesseract is sufficient and cheaper
                result = self.tesseract_engine.recognize(image)
            else:
                # Degraded input: GPU engine with preprocessing
                preprocessed = self.preprocessor.preprocess(image)
                result = self.paddle_engine.recognize(preprocessed)

            pages_results.append(result)

        return OCRResult(
            pages=pages_results,
            confidence=np.mean([p.confidence for p in pages_results]),
            engine_used=quality.recommended_engine,
            processing_time_ms=sum(p.time_ms for p in pages_results)
        )

    def analyze_quality(self, doc: Document) -> QualityMetrics:
        """Analyze first page to determine document quality."""
        sample = doc.pages[0].to_image()
        return QualityMetrics(
            dpi=self.estimate_dpi(sample),
            noise_level=self.measure_noise(sample),
            skew_angle=self.detect_skew(sample),
            is_handwritten=self.detect_handwriting(sample),
            contrast_ratio=self.measure_contrast(sample)
        )`}</pre>
                  </div>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Optimization</strong>
                    In production, approximately 40% of documents are native PDFs (no OCR needed), 35% are
                    clean scans (cheap CPU OCR), and only 25% are degraded scans requiring expensive GPU OCR.
                    This routing strategy reduces compute costs by approximately 60% compared to running GPU OCR
                    on everything. At 10M documents per day, this saves roughly $90K per month.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEXT EXTRACTION & PREPROCESSING ============ */}
          <section id="text-extraction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Text Extraction & Preprocessing
                </h2>
                <p>
                  Raw OCR output is a flat stream of characters with bounding boxes. The text extraction stage
                  transforms this into <strong>structured document content</strong> — understanding that certain
                  text blocks are headers, others are table cells, and others are footnotes. This structural
                  understanding is critical because a table cell containing "Revenue: $5.2B" must be processed
                  differently from a paragraph mentioning the same figure.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layout Analysis Architecture
                </h3>
                <p>
                  Layout analysis uses a combination of rule-based heuristics and deep learning models to
                  segment the document into structural regions:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from dataclasses import dataclass, field
from enum import Enum
from typing import List, Optional

class RegionType(Enum):
    TITLE = "title"
    HEADER = "header"
    PARAGRAPH = "paragraph"
    TABLE = "table"
    LIST = "list"
    FIGURE = "figure"
    CAPTION = "caption"
    FOOTNOTE = "footnote"
    PAGE_NUMBER = "page_number"

@dataclass
class BoundingBox:
    x1: float
    y1: float
    x2: float
    y2: float

@dataclass
class DocumentRegion:
    region_type: RegionType
    bbox: BoundingBox
    text: str
    confidence: float
    page_number: int
    children: List['DocumentRegion'] = field(default_factory=list)

class LayoutAnalyzer:
    """Hybrid layout analysis combining rules and ML."""

    def __init__(self):
        # LayoutLMv3 for visual document understanding
        self.layout_model = LayoutLMv3ForTokenClassification.from_pretrained(
            "microsoft/layoutlmv3-base"
        )
        self.table_detector = TableTransformer()  # DETR-based table detection

    def analyze(self, ocr_result: OCRResult) -> List[DocumentRegion]:
        regions = []

        for page in ocr_result.pages:
            # Step 1: ML-based region detection
            ml_regions = self.layout_model.predict(
                words=page.words,
                bboxes=page.bounding_boxes,
                image=page.image
            )

            # Step 2: Table-specific detection (higher accuracy)
            table_regions = self.table_detector.detect(page.image)

            # Step 3: Merge ML regions with table detections
            merged = self.merge_regions(ml_regions, table_regions)

            # Step 4: Apply rule-based refinements
            refined = self.apply_heuristics(merged, page)
            regions.extend(refined)

        # Step 5: Cross-page table merging
        regions = self.merge_cross_page_tables(regions)

        return regions

    def merge_cross_page_tables(self, regions):
        """Detect and merge tables that span multiple pages."""
        tables = [r for r in regions if r.region_type == RegionType.TABLE]

        for i in range(len(tables) - 1):
            current = tables[i]
            next_table = tables[i + 1]

            # Check if next table starts at top of next page
            # and has same column structure
            if (next_table.page_number == current.page_number + 1
                and next_table.bbox.y1 < 0.15  # Top 15% of page
                and self.columns_match(current, next_table)):
                current.children.append(next_table)
                regions.remove(next_table)

        return regions`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Table Extraction Deep Dive
                </h3>
                <p>
                  Table extraction is one of the hardest sub-problems. Tables can be bordered, borderless,
                  have merged cells, span pages, and contain nested tables. Our approach uses a three-stage pipeline:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Technique</th>
                        <th>Purpose</th>
                        <th>Accuracy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1. Detection</td>
                        <td>DETR-based Table Transformer</td>
                        <td>Locate table regions in the page image</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>96.2% mAP</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2. Structure Recognition</td>
                        <td>Row/column line detection + cell clustering</td>
                        <td>Identify rows, columns, and cell boundaries</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>89.7% cell accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3. Cell Content Extraction</td>
                        <td>OCR within cell bounding boxes</td>
                        <td>Extract text per cell with proper reading order</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>94.1% text accuracy</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Text Preprocessing for NLP
                </h3>
                <p>
                  After layout analysis, text undergoes preprocessing to prepare for NLP model consumption:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TextPreprocessor:
    """Prepares extracted text for downstream NLP models."""

    def __init__(self):
        self.lang_detector = FastTextLangDetector()
        self.sentence_splitter = SentenceSplitter()
        self.unicode_normalizer = UnicodeNormalizer()

    def preprocess(self, regions: List[DocumentRegion]) -> ProcessedDocument:
        # Step 1: Language detection on first 500 characters
        sample_text = " ".join(r.text for r in regions[:5])
        language = self.lang_detector.detect(sample_text)

        # Step 2: Unicode normalization (NFKC form)
        for region in regions:
            region.text = self.unicode_normalizer.normalize(region.text)

        # Step 3: OCR error correction (common substitutions)
        for region in regions:
            region.text = self.correct_ocr_errors(region.text)

        # Step 4: Sentence segmentation (respects region boundaries)
        sentences = []
        for region in regions:
            if region.region_type in (RegionType.PARAGRAPH, RegionType.TITLE):
                region_sentences = self.sentence_splitter.split(
                    region.text, language=language
                )
                sentences.extend([
                    Sentence(text=s, source_region=region)
                    for s in region_sentences
                ])

        # Step 5: De-hyphenation (rejoin words split across lines)
        sentences = self.dehyphenate(sentences)

        return ProcessedDocument(
            regions=regions,
            sentences=sentences,
            language=language,
            total_tokens=sum(len(s.text.split()) for s in sentences)
        )

    def correct_ocr_errors(self, text: str) -> str:
        """Fix common OCR misrecognitions."""
        corrections = {
            'rn': 'm',     # "rn" often misread for "m"
            'cl': 'd',     # "cl" often misread for "d"
            '0': 'O',      # Context-dependent: only in word context
            '1': 'l',      # Context-dependent: only in word context
        }
        # Apply context-aware corrections using language model
        return self.context_correct(text, corrections)`}</pre>
                  </div>
                </div>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight</strong>
                    When discussing text extraction, always mention that the output is not just flat text but
                    a <strong>structured document tree</strong>: title, sections, paragraphs, tables, lists.
                    This structure is essential metadata for downstream NLP — a NER model performs differently
                    on table cells versus free-form paragraphs. Interviewers value this level of awareness.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NER & CLASSIFICATION ============ */}
          <section id="ner-classification">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏷️</span>
                  Named Entity Recognition & Classification
                </h2>
                <p>
                  NER and document classification are the core intelligence of the pipeline. NER extracts
                  structured entities (people, organizations, dates, monetary values) from unstructured text,
                  while classification categorizes the entire document by type and topic. Together, they transform
                  raw text into actionable, queryable data.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Model Ensemble Strategy
                </h3>
                <p>
                  A single NER model cannot serve all domains effectively. Our ensemble routes documents to
                  domain-specific models based on the classification output:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Domain</th>
                        <th>NER Model</th>
                        <th>Entity Types</th>
                        <th>F1 Score</th>
                        <th>Latency (p95)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>General</td>
                        <td>BERT-NER (base)</td>
                        <td>PER, ORG, LOC, DATE, MONEY</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.89</td>
                        <td>45ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Legal</td>
                        <td>LegalBERT-NER</td>
                        <td>PARTY, COURT, CASE_NUM, STATUTE, JURISDICTION</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.91</td>
                        <td>52ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medical</td>
                        <td>BioBERT-NER</td>
                        <td>DISEASE, DRUG, PROCEDURE, ANATOMY, GENE</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.87</td>
                        <td>48ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Financial</td>
                        <td>FinBERT-NER</td>
                        <td>COMPANY, TICKER, AMOUNT, DATE, METRIC, CURRENCY</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.92</td>
                        <td>50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scientific</td>
                        <td>SciBERT-NER</td>
                        <td>CHEMICAL, MATERIAL, METHOD, DATASET, METRIC</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>0.85</td>
                        <td>55ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  NER Pipeline Implementation
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from transformers import AutoTokenizer, AutoModelForTokenClassification
import torch
from typing import List, Dict

class NERPipeline:
    """Domain-aware NER using model ensemble."""

    def __init__(self):
        self.models = {
            "general": self.load_model("bert-base-NER"),
            "legal": self.load_model("nlpaueb/legal-bert-base-uncased"),
            "medical": self.load_model("dmis-lab/biobert-base-cased-v1.2"),
            "financial": self.load_model("yiyanghkust/finbert-tone"),
            "scientific": self.load_model("allenai/scibert_scivocab_uncased"),
        }
        self.classifier = DocumentClassifier()

    def extract_entities(self, doc: ProcessedDocument) -> List[Entity]:
        # Step 1: Classify document domain
        domain = self.classifier.predict(doc)

        # Step 2: Select domain-specific NER model
        model = self.models.get(domain, self.models["general"])

        # Step 3: Run NER on each sentence with batching
        all_entities = []
        batch_size = 32
        sentences = [s.text for s in doc.sentences]

        for i in range(0, len(sentences), batch_size):
            batch = sentences[i:i + batch_size]
            batch_entities = model.predict_batch(batch)

            for j, entities in enumerate(batch_entities):
                sentence_idx = i + j
                for entity in entities:
                    all_entities.append(Entity(
                        text=entity["word"],
                        label=entity["entity"],
                        confidence=entity["score"],
                        start_char=entity["start"],
                        end_char=entity["end"],
                        sentence_index=sentence_idx,
                        source_region=doc.sentences[sentence_idx].source_region
                    ))

        # Step 4: Post-processing
        all_entities = self.merge_subword_entities(all_entities)
        all_entities = self.resolve_overlapping(all_entities)
        all_entities = self.apply_business_rules(all_entities, domain)

        return all_entities

    def merge_subword_entities(self, entities: List[Entity]) -> List[Entity]:
        """Merge B-/I- tagged subword tokens into complete entities."""
        merged = []
        current = None

        for entity in entities:
            if entity.label.startswith("B-"):
                if current:
                    merged.append(current)
                current = entity.copy()
                current.label = entity.label[2:]  # Remove B- prefix
            elif entity.label.startswith("I-") and current:
                if entity.label[2:] == current.label:
                    current.text += " " + entity.text
                    current.end_char = entity.end_char
                    current.confidence = min(current.confidence,
                                             entity.confidence)
            else:
                if current:
                    merged.append(current)
                    current = None

        if current:
            merged.append(current)
        return merged

    def apply_business_rules(self, entities, domain):
        """Domain-specific post-processing rules."""
        if domain == "financial":
            # Normalize monetary values to standard format
            for e in entities:
                if e.label == "AMOUNT":
                    e.normalized_value = self.normalize_currency(e.text)
        elif domain == "legal":
            # Validate case numbers against known patterns
            for e in entities:
                if e.label == "CASE_NUM":
                    e.confidence *= self.validate_case_number(e.text)
        return entities`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Document Classification
                </h3>
                <p>
                  Classification determines both the document type (invoice, contract, report) and routes
                  it to the appropriate NER model. We use a hierarchical classification approach:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class DocumentClassifier:
    """Hierarchical document classification."""

    def __init__(self):
        # Level 1: Domain (legal, medical, financial, scientific, general)
        self.domain_classifier = DistilBERTClassifier(
            model_name="distilbert-base-uncased",
            num_labels=5,
            fine_tuned_path="models/domain_classifier_v3"
        )
        # Level 2: Document type (within domain)
        self.type_classifiers = {
            "legal": DistilBERTClassifier(num_labels=8),    # contract, brief, motion...
            "medical": DistilBERTClassifier(num_labels=6),   # discharge, lab, rx...
            "financial": DistilBERTClassifier(num_labels=7),  # 10-K, invoice, statement...
        }

    def classify(self, doc: ProcessedDocument) -> Classification:
        # Use first 512 tokens for efficiency
        text = " ".join(s.text for s in doc.sentences[:20])[:2048]

        # Level 1: Domain classification
        domain_pred = self.domain_classifier.predict(text)

        # Level 2: Type classification (if domain-specific classifier exists)
        type_pred = None
        if domain_pred.label in self.type_classifiers:
            type_pred = self.type_classifiers[domain_pred.label].predict(text)

        return Classification(
            domain=domain_pred.label,
            domain_confidence=domain_pred.confidence,
            document_type=type_pred.label if type_pred else "unknown",
            type_confidence=type_pred.confidence if type_pred else 0.0
        )`}</pre>
                  </div>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Domain-Specific Models Beat General Models</strong>
                    A general NER model trained on OntoNotes achieves F1 of 0.78 on legal entities and 0.73 on
                    medical entities. Domain-specific models (LegalBERT, BioBERT) achieve 0.91 and 0.87 respectively.
                    The 13-18% improvement justifies the added complexity of the ensemble routing. In production,
                    the classification step adds only 15ms overhead — negligible compared to the accuracy gain.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SUMMARIZATION & KEY PHRASES ============ */}
          <section id="summarization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Document Summarization & Key Phrase Extraction
                </h2>
                <p>
                  Summarization and key phrase extraction serve the downstream consumers: analysts who need
                  quick document overviews, search systems that need rich metadata, and dashboards that aggregate
                  information across thousands of documents. We use a dual approach combining extractive and
                  abstractive summarization.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Extractive vs Abstractive Summarization
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Model</th>
                        <th>ROUGE-L</th>
                        <th>Latency</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Extractive</td>
                        <td>TextRank + BERT embeddings</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.38</td>
                        <td>25ms per doc</td>
                        <td>Faithful snippets, legal compliance (no hallucination risk)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Abstractive</td>
                        <td>BART-large / T5-base</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.42</td>
                        <td>180ms per doc</td>
                        <td>Fluent summaries for human consumption, search snippets</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid</td>
                        <td>Extract top-K sentences, then abstractive</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>0.45</td>
                        <td>200ms per doc</td>
                        <td>Best quality; extract first to fit long docs into model context window</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from transformers import BartForConditionalGeneration, BartTokenizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

class DocumentSummarizer:
    """Hybrid extractive + abstractive summarization pipeline."""

    def __init__(self):
        self.sentence_encoder = SentenceBERT("all-MiniLM-L6-v2")
        self.abstractive_model = BartForConditionalGeneration.from_pretrained(
            "facebook/bart-large-cnn"
        )
        self.tokenizer = BartTokenizer.from_pretrained("facebook/bart-large-cnn")
        self.max_input_tokens = 1024  # BART context window

    def summarize(self, doc: ProcessedDocument, max_sentences=5) -> Summary:
        sentences = [s.text for s in doc.sentences]

        # Step 1: Extractive - select most important sentences
        extractive_indices = self.textrank_select(sentences, top_k=max_sentences)
        extractive_summary = [sentences[i] for i in sorted(extractive_indices)]

        # Step 2: Abstractive - generate fluent summary from extracted sentences
        input_text = " ".join(extractive_summary)
        abstractive_summary = self.generate_abstractive(input_text)

        # Step 3: Key phrase extraction
        key_phrases = self.extract_key_phrases(sentences)

        return Summary(
            extractive=extractive_summary,
            abstractive=abstractive_summary,
            key_phrases=key_phrases,
            extractive_indices=sorted(extractive_indices)
        )

    def textrank_select(self, sentences, top_k=5):
        """TextRank with BERT embeddings for sentence importance."""
        if len(sentences) <= top_k:
            return list(range(len(sentences)))

        # Encode all sentences
        embeddings = self.sentence_encoder.encode(sentences)

        # Build similarity matrix
        sim_matrix = cosine_similarity(embeddings)
        np.fill_diagonal(sim_matrix, 0)

        # Power iteration for PageRank scores
        scores = np.ones(len(sentences)) / len(sentences)
        damping = 0.85

        for _ in range(30):  # Converges quickly
            new_scores = (1 - damping) / len(sentences) + \\
                damping * sim_matrix.T @ (scores / (sim_matrix.sum(axis=1) + 1e-8))
            if np.abs(new_scores - scores).sum() < 1e-6:
                break
            scores = new_scores

        # Select top-K by score, preserving diversity
        return self.diverse_select(scores, embeddings, top_k)

    def extract_key_phrases(self, sentences, top_k=15):
        """RAKE + embedding-based key phrase extraction."""
        # RAKE for candidate generation
        from rake_nltk import Rake
        rake = Rake(min_length=1, max_length=4)
        full_text = " ".join(sentences)
        rake.extract_keywords_from_text(full_text)
        candidates = rake.get_ranked_phrases_with_scores()[:50]

        # Re-rank candidates by semantic relevance to document
        doc_embedding = self.sentence_encoder.encode([full_text])[0]
        phrase_embeddings = self.sentence_encoder.encode(
            [c[1] for c in candidates]
        )

        relevance_scores = cosine_similarity(
            [doc_embedding], phrase_embeddings
        )[0]

        # Combine RAKE score and semantic relevance
        combined = [
            (0.4 * rake_score / max(c[0] for c in candidates) +
             0.6 * relevance_scores[i],
             phrase)
            for i, (rake_score, phrase) in enumerate(candidates)
        ]

        combined.sort(reverse=True, key=lambda x: x[0])
        return [phrase for _, phrase in combined[:top_k]]`}</pre>
                  </div>
                </div>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Long Document Strategy</strong>
                    BART and T5 have context windows of 1024 tokens — far smaller than most documents. The hybrid
                    approach solves this: extractive summarization first selects the top-K most important sentences
                    (which fits within the context window), then abstractive summarization generates a fluent summary
                    from those sentences. For documents exceeding 10,000 tokens, this two-stage approach is not just
                    an optimization — it is a necessity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ KNOWLEDGE BASE & ENTITY LINKING ============ */}
          <section id="knowledge-base">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Knowledge Base Population & Entity Linking
                </h2>
                <p>
                  The knowledge base is the crown jewel of the pipeline. While search gives you documents,
                  the knowledge base gives you <strong>answers</strong>. It stores canonical entities, their
                  attributes, and their relationships — enabling queries like "Show me all contracts where
                  Acme Corp is a party with a value exceeding $10M signed in 2025."
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Entity Linking Architecture
                </h3>
                <p>
                  Entity linking resolves extracted mentions to canonical entities. "J.P. Morgan",
                  "JPMorgan Chase", and "JP Morgan" must all resolve to the same entity. This requires
                  a combination of string similarity, embedding similarity, and knowledge graph lookups.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class EntityLinker:
    """Links extracted entity mentions to canonical KB entities."""

    def __init__(self):
        self.kb = KnowledgeBaseClient()  # PostgreSQL + Neo4j backend
        self.encoder = SentenceBERT("all-MiniLM-L6-v2")
        self.alias_index = ElasticsearchClient(index="entity_aliases")
        self.similarity_threshold = 0.82

    def link_entities(self, entities: List[Entity],
                      doc: ProcessedDocument) -> List[LinkedEntity]:
        linked = []

        for entity in entities:
            # Step 1: Exact match in alias index
            exact_match = self.alias_index.exact_search(entity.text)
            if exact_match and exact_match.score > 0.95:
                linked.append(self.create_linked(entity, exact_match.kb_id))
                continue

            # Step 2: Fuzzy match in alias index
            fuzzy_matches = self.alias_index.fuzzy_search(
                entity.text, fuzziness="AUTO", max_results=10
            )

            # Step 3: Re-rank by contextual embedding similarity
            if fuzzy_matches:
                # Encode entity mention with surrounding context
                context = self.get_context_window(entity, doc, window=100)
                mention_embedding = self.encoder.encode(
                    f"{entity.text}: {context}"
                )

                # Encode candidate descriptions
                candidate_texts = [
                    f"{m.canonical_name}: {m.description}"
                    for m in fuzzy_matches
                ]
                candidate_embeddings = self.encoder.encode(candidate_texts)

                similarities = cosine_similarity(
                    [mention_embedding], candidate_embeddings
                )[0]

                best_idx = similarities.argmax()
                best_score = similarities[best_idx]

                if best_score >= self.similarity_threshold:
                    linked.append(self.create_linked(
                        entity,
                        fuzzy_matches[best_idx].kb_id,
                        confidence=float(best_score)
                    ))
                    continue

            # Step 4: Create new entity if no match found
            new_kb_id = self.kb.create_entity(
                name=entity.text,
                entity_type=entity.label,
                source_document=doc.document_id
            )
            linked.append(self.create_linked(entity, new_kb_id,
                                             confidence=0.5,
                                             is_new=True))

        return linked

    def create_linked(self, entity, kb_id, confidence=1.0, is_new=False):
        return LinkedEntity(
            mention=entity,
            kb_entity_id=kb_id,
            linking_confidence=confidence,
            is_new_entity=is_new
        )`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Knowledge Graph Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Core entity table in PostgreSQL
CREATE TABLE entities (
    entity_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    canonical_name  VARCHAR(512) NOT NULL,
    entity_type     VARCHAR(64) NOT NULL,  -- PERSON, ORG, LOCATION, etc.
    description     TEXT,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Alias table for fuzzy matching
CREATE TABLE entity_aliases (
    alias_id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_id   UUID REFERENCES entities(entity_id),
    alias_text  VARCHAR(512) NOT NULL,
    alias_type  VARCHAR(32) DEFAULT 'variant',  -- variant, abbreviation, misspelling
    UNIQUE(entity_id, alias_text)
);

-- Entity mentions (provenance tracking)
CREATE TABLE entity_mentions (
    mention_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_id       UUID REFERENCES entities(entity_id),
    document_id     UUID NOT NULL,
    mention_text    VARCHAR(512),
    context_snippet TEXT,
    confidence      FLOAT NOT NULL,
    page_number     INT,
    char_offset     INT,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Relationships between entities
CREATE TABLE entity_relationships (
    relationship_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_entity   UUID REFERENCES entities(entity_id),
    target_entity   UUID REFERENCES entities(entity_id),
    relation_type   VARCHAR(64) NOT NULL,  -- WORKS_FOR, SIGNED_BY, LOCATED_IN
    confidence      FLOAT NOT NULL,
    document_id     UUID NOT NULL,
    evidence_text   TEXT,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Indices for common query patterns
CREATE INDEX idx_entities_type ON entities(entity_type);
CREATE INDEX idx_aliases_text ON entity_aliases(alias_text);
CREATE INDEX idx_mentions_doc ON entity_mentions(document_id);
CREATE INDEX idx_mentions_entity ON entity_mentions(entity_id);
CREATE INDEX idx_relationships_source ON entity_relationships(source_entity);
CREATE INDEX idx_relationships_target ON entity_relationships(target_entity);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search Index Design
                </h3>
                <p>
                  The <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> index stores both the
                  full document text and structured entity metadata, enabling hybrid queries that combine
                  full-text search with entity-based filtering:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "mappings": {
    "properties": {
      "document_id": { "type": "keyword" },
      "title": { "type": "text", "analyzer": "standard" },
      "full_text": { "type": "text", "analyzer": "standard" },
      "summary": { "type": "text", "analyzer": "standard" },
      "key_phrases": { "type": "keyword" },
      "document_type": { "type": "keyword" },
      "domain": { "type": "keyword" },
      "language": { "type": "keyword" },
      "page_count": { "type": "integer" },
      "entities": {
        "type": "nested",
        "properties": {
          "text": { "type": "text" },
          "label": { "type": "keyword" },
          "kb_entity_id": { "type": "keyword" },
          "confidence": { "type": "float" }
        }
      },
      "tables": {
        "type": "nested",
        "properties": {
          "headers": { "type": "text" },
          "content": { "type": "text" },
          "page_number": { "type": "integer" }
        }
      },
      "processing_metadata": {
        "properties": {
          "ocr_engine": { "type": "keyword" },
          "ocr_confidence": { "type": "float" },
          "processing_time_ms": { "type": "integer" },
          "model_versions": { "type": "object", "enabled": false }
        }
      },
      "ingested_at": { "type": "date" },
      "source_path": { "type": "keyword" }
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Entity Deduplication Challenge</strong>
                    At 250M entity mentions per day, deduplication is critical. Without it, the knowledge base
                    would contain thousands of near-duplicate entities within weeks. Our approach uses a
                    combination of exact alias matching (fast, handles known variants), embedding similarity
                    (handles unseen variants), and periodic batch deduplication jobs (catches entities that
                    should have been merged). The batch job runs nightly via{' '}
                    <TechTooltip techId="airflow">Airflow</TechTooltip> and uses agglomerative clustering on
                    entity embeddings.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PIPELINE ORCHESTRATION & QA ============ */}
          <section id="orchestration-qa">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Pipeline Orchestration & Quality Assurance
                </h2>
                <p>
                  Orchestration and quality assurance are what separate a prototype from a production system.
                  At 10M documents per day, even a 0.1% failure rate means 10,000 failed documents daily.
                  Without robust orchestration, these failures accumulate silently and erode trust in the
                  entire system.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Kafka-Based Real-Time Orchestration
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from kafka import KafkaConsumer, KafkaProducer
import json
import logging

class PipelineStageWorker:
    """Base class for all pipeline stage workers."""

    def __init__(self, input_topic: str, output_topic: str,
                 dlq_topic: str, consumer_group: str):
        self.consumer = KafkaConsumer(
            input_topic,
            bootstrap_servers=["kafka-1:9092", "kafka-2:9092", "kafka-3:9092"],
            group_id=consumer_group,
            auto_offset_reset="earliest",
            enable_auto_commit=False,
            max_poll_records=10,
            session_timeout_ms=30000
        )
        self.producer = KafkaProducer(
            bootstrap_servers=["kafka-1:9092", "kafka-2:9092", "kafka-3:9092"],
            acks="all",
            retries=3,
            value_serializer=lambda v: json.dumps(v).encode("utf-8")
        )
        self.output_topic = output_topic
        self.dlq_topic = dlq_topic
        self.max_retries = 3
        self.logger = logging.getLogger(self.__class__.__name__)

    def run(self):
        for message in self.consumer:
            doc_event = json.loads(message.value)
            retry_count = doc_event.get("retry_count", 0)

            try:
                # Process the document
                result = self.process(doc_event)

                # Emit to output topic
                self.producer.send(
                    self.output_topic,
                    key=doc_event["document_id"].encode(),
                    value={
                        **doc_event,
                        **result,
                        "stage": self.__class__.__name__,
                        "processed_at": datetime.utcnow().isoformat()
                    }
                )
                self.consumer.commit()

                # Emit metrics
                self.emit_metrics(doc_event, result, success=True)

            except RetryableError as e:
                if retry_count < self.max_retries:
                    # Re-enqueue with incremented retry count
                    doc_event["retry_count"] = retry_count + 1
                    doc_event["last_error"] = str(e)
                    self.producer.send(
                        message.topic,  # Same input topic
                        key=doc_event["document_id"].encode(),
                        value=doc_event
                    )
                else:
                    self.send_to_dlq(doc_event, e)
                self.consumer.commit()

            except NonRetryableError as e:
                self.send_to_dlq(doc_event, e)
                self.consumer.commit()

    def send_to_dlq(self, doc_event, error):
        """Send failed document to dead letter queue."""
        self.producer.send(
            self.dlq_topic,
            value={
                **doc_event,
                "error": str(error),
                "error_type": type(error).__name__,
                "failed_at": datetime.utcnow().isoformat()
            }
        )
        self.logger.error(f"Document {doc_event['document_id']} "
                          f"sent to DLQ: {error}")

    def process(self, doc_event: dict) -> dict:
        raise NotImplementedError


class OCRWorker(PipelineStageWorker):
    def __init__(self):
        super().__init__(
            input_topic="raw-documents",
            output_topic="ocr-complete",
            dlq_topic="ocr-dlq",
            consumer_group="ocr-workers"
        )
        self.ocr_router = OCRRouter()

    def process(self, doc_event):
        doc = self.load_document(doc_event["s3_path"])
        result = self.ocr_router.process_document(doc)
        return {
            "ocr_text": result.to_dict(),
            "ocr_confidence": result.confidence,
            "ocr_engine": result.engine_used,
            "page_count": len(result.pages)
        }`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Airflow DAGs for Batch Workflows
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime, timedelta

# DAG 1: Nightly quality audit and model retraining
quality_dag = DAG(
    dag_id="nlp_pipeline_quality_audit",
    schedule_interval="0 2 * * *",  # 2 AM daily
    start_date=datetime(2026, 1, 1),
    catchup=False,
    default_args={
        "retries": 2,
        "retry_delay": timedelta(minutes=10),
        "execution_timeout": timedelta(hours=4)
    }
)

# Task 1: Aggregate quality metrics from past 24h
aggregate_metrics = PythonOperator(
    task_id="aggregate_quality_metrics",
    python_callable=aggregate_daily_metrics,
    dag=quality_dag
)

# Task 2: Run entity deduplication batch
dedup_entities = PythonOperator(
    task_id="deduplicate_entities",
    python_callable=run_entity_deduplication,
    dag=quality_dag
)

# Task 3: Evaluate model accuracy against human-reviewed samples
evaluate_models = PythonOperator(
    task_id="evaluate_model_accuracy",
    python_callable=evaluate_model_performance,
    dag=quality_dag
)

# Task 4: Retrain models if accuracy has degraded
retrain_if_needed = PythonOperator(
    task_id="conditional_model_retrain",
    python_callable=retrain_models_if_degraded,
    dag=quality_dag
)

# Task 5: Generate quality report
generate_report = PythonOperator(
    task_id="generate_quality_report",
    python_callable=generate_daily_report,
    dag=quality_dag
)

# DAG dependency chain
aggregate_metrics >> evaluate_models >> retrain_if_needed >> generate_report
aggregate_metrics >> dedup_entities >> generate_report`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Quality Assurance Framework
                </h3>
                <p>
                  Quality assurance operates at three levels: per-extraction confidence scoring, per-document
                  aggregate quality, and system-wide statistical monitoring.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Quality Level</th>
                        <th>Metric</th>
                        <th>Threshold</th>
                        <th>Action if Below Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Extraction</td>
                        <td>Model confidence score</td>
                        <td>0.85</td>
                        <td>Flag for human review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Document</td>
                        <td>Mean OCR confidence</td>
                        <td>0.90</td>
                        <td>Re-route through GPU OCR with preprocessing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Document</td>
                        <td>Entity density (entities per page)</td>
                        <td>1.0 (min)</td>
                        <td>Flag as potentially failed OCR or unsupported format</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System-Wide</td>
                        <td>Daily NER F1 on review sample</td>
                        <td>0.85</td>
                        <td>Trigger model retraining via Airflow</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System-Wide</td>
                        <td>DLQ growth rate</td>
                        <td>0.5% of volume</td>
                        <td>Page on-call engineer</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System-Wide</td>
                        <td>P95 processing latency</td>
                        <td>60 seconds</td>
                        <td>Auto-scale worker pools</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Human Review Loop
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class QualityChecker:
    """Evaluates pipeline outputs and routes to human review if needed."""

    def __init__(self, confidence_threshold=0.85):
        self.threshold = confidence_threshold
        self.review_queue = ReviewQueueClient()
        self.metrics = PrometheusMetrics()

    def check(self, doc_result: PipelineResult) -> QualityDecision:
        issues = []

        # Check OCR confidence
        if doc_result.ocr_confidence < 0.90:
            issues.append(QualityIssue(
                stage="ocr",
                severity="high",
                message=f"OCR confidence {doc_result.ocr_confidence:.2f} "
                        f"below threshold 0.90"
            ))

        # Check NER confidence per entity
        low_conf_entities = [
            e for e in doc_result.entities
            if e.confidence < self.threshold
        ]
        if low_conf_entities:
            issues.append(QualityIssue(
                stage="ner",
                severity="medium",
                message=f"{len(low_conf_entities)} entities below "
                        f"confidence {self.threshold}",
                details=low_conf_entities
            ))

        # Check entity density (too few entities may indicate OCR failure)
        entity_density = len(doc_result.entities) / max(doc_result.page_count, 1)
        if entity_density < 1.0 and doc_result.page_count > 2:
            issues.append(QualityIssue(
                stage="ner",
                severity="high",
                message=f"Entity density {entity_density:.1f}/page is "
                        f"suspiciously low"
            ))

        # Determine disposition
        if any(i.severity == "high" for i in issues):
            self.review_queue.enqueue(doc_result, issues, priority="high")
            self.metrics.review_routed.inc(labels={"priority": "high"})
            return QualityDecision.NEEDS_REVIEW
        elif issues:
            self.review_queue.enqueue(doc_result, issues, priority="low")
            self.metrics.review_routed.inc(labels={"priority": "low"})
            return QualityDecision.NEEDS_REVIEW
        else:
            self.metrics.auto_approved.inc()
            return QualityDecision.APPROVED`}</pre>
                  </div>
                </div>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Virtuous Improvement Cycle</strong>
                    Human review is not just a quality gate — it is a training data factory. Every correction
                    a reviewer makes becomes a labeled training example for the next model retraining cycle.
                    Over 3-6 months, this feedback loop typically improves NER F1 by 3-5 points and reduces
                    the percentage of documents needing review from 15% to 5%. The system gets cheaper to
                    operate as it gets more accurate.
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
                  Scaling an NLP pipeline is fundamentally different from scaling a web service. The bottleneck
                  is not request routing but <strong>compute-intensive model inference</strong>. Each pipeline
                  stage has different resource profiles, and scaling must be heterogeneous.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pipeline Stage</th>
                        <th>Resource Profile</th>
                        <th>Scaling Dimension</th>
                        <th>Auto-Scale Trigger</th>
                        <th>Workers at 10M docs/day</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingestion</td>
                        <td>I/O bound (S3 upload)</td>
                        <td>Horizontal (more pods)</td>
                        <td>Kafka consumer lag &gt; 1000</td>
                        <td>10 pods</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR (CPU)</td>
                        <td>CPU bound</td>
                        <td>Horizontal (more workers)</td>
                        <td>Kafka consumer lag &gt; 500</td>
                        <td>200 workers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR (GPU)</td>
                        <td>GPU bound</td>
                        <td>Horizontal (more GPUs)</td>
                        <td>GPU utilization &gt; 80%</td>
                        <td>40 GPUs (A100)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Text Extraction</td>
                        <td>CPU + memory</td>
                        <td>Horizontal</td>
                        <td>Kafka consumer lag &gt; 500</td>
                        <td>30 pods</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NLP Models</td>
                        <td>GPU bound</td>
                        <td>Horizontal + batching</td>
                        <td>Inference queue depth &gt; 100</td>
                        <td>60 GPUs (T4/A10)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Linking</td>
                        <td>Memory + I/O (ES queries)</td>
                        <td>Horizontal</td>
                        <td>Kafka consumer lag &gt; 1000</td>
                        <td>20 pods</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Checker</td>
                        <td>CPU light</td>
                        <td>Horizontal</td>
                        <td>Kafka consumer lag &gt; 2000</td>
                        <td>5 pods</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  GPU Inference Optimization
                </h3>
                <p>
                  GPU utilization is the largest cost driver. Without optimization, each model inference
                  uses less than 20% of GPU capacity. Key strategies to maximize GPU utilization:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Dynamic Batching:</strong> Accumulate requests for up to 50ms before running
                    inference. A batch of 32 documents processes only 2x slower than a single document,
                    giving 16x throughput improvement. <TechTooltip techId="pytorch">PyTorch</TechTooltip>{' '}
                    TorchServe and NVIDIA Triton both support this natively.
                  </li>
                  <li>
                    <strong>Model Quantization:</strong> INT8 quantization reduces model size by 4x and
                    increases inference speed by 2-3x with less than 1% accuracy degradation. Critical
                    for fitting multiple models on a single GPU.
                  </li>
                  <li>
                    <strong>Multi-Model Serving:</strong> A single A100 GPU (80GB VRAM) can serve 4 quantized
                    BERT models simultaneously using NVIDIA MPS (Multi-Process Service), maximizing GPU
                    memory utilization.
                  </li>
                  <li>
                    <strong>Async Pipeline:</strong> While GPU runs NER on batch N, CPU prepares batch N+1.
                    This hides the CPU preprocessing latency behind GPU compute time.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Kafka Partition Strategy
                </h3>
                <p>
                  Kafka topic partitioning directly affects parallelism. Each consumer in a group reads from
                  at most one partition, so the number of partitions sets the maximum parallelism:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Kafka topic configuration for NLP pipeline
TOPIC_CONFIG = {
    "raw-documents": {
        "partitions": 64,       # Match max ingestion workers
        "replication_factor": 3,
        "retention_ms": 7 * 24 * 3600 * 1000,  # 7 days
        "max_message_bytes": 10 * 1024 * 1024   # 10MB (for large docs)
    },
    "ocr-complete": {
        "partitions": 256,      # Match max OCR workers (GPU + CPU)
        "replication_factor": 3,
        "retention_ms": 3 * 24 * 3600 * 1000    # 3 days
    },
    "text-extracted": {
        "partitions": 64,
        "replication_factor": 3,
        "retention_ms": 3 * 24 * 3600 * 1000
    },
    "nlp-enriched": {
        "partitions": 128,      # Match max NLP GPU workers
        "replication_factor": 3,
        "retention_ms": 3 * 24 * 3600 * 1000
    },
    "structured-output": {
        "partitions": 64,
        "replication_factor": 3,
        "retention_ms": 7 * 24 * 3600 * 1000
    },
    "review-needed": {
        "partitions": 16,       # Lower volume (15% of total)
        "replication_factor": 3,
        "retention_ms": 30 * 24 * 3600 * 1000   # 30 days
    }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Breakdown at Scale</strong>
                    At 10M documents/day, approximate monthly infrastructure costs: GPU cluster (OCR + NLP) at
                    $180K (65% of total), <TechTooltip techId="kafka">Kafka</TechTooltip> cluster at $25K,{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> cluster at $30K,{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> storage at $20K, CPU workers at $15K,{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> management at $10K. Total
                    approximately $280K/month. GPU optimization (batching, quantization, routing) can reduce
                    this by 40% to approximately $170K/month.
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
                  <span className="content-section__title-icon">⚠️</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Every distributed pipeline has bottlenecks. The key is identifying them before they become
                  incidents and having mitigation strategies ready. Here are the primary bottlenecks in our
                  NLP document processing pipeline.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Detection</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR GPU saturation</td>
                        <td style={{ color: '#ef4444' }}>Pipeline stall — all downstream stages starve</td>
                        <td>GPU utilization &gt; 95% for 5+ minutes, Kafka consumer lag growing</td>
                        <td>Auto-scale GPU nodes (Karpenter), degrade gracefully to CPU OCR for clean scans</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka consumer lag spike</td>
                        <td style={{ color: '#f59e0b' }}>Latency SLA breach — documents processed late</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> alert on lag &gt; threshold per topic</td>
                        <td>HPA scales consumer pods, temporary partition reassignment for hot partitions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch indexing backpressure</td>
                        <td style={{ color: '#f59e0b' }}>Search index falls behind, stale results</td>
                        <td>ES bulk rejection rate &gt; 0, indexing lag &gt; 1 hour</td>
                        <td>Increase refresh interval, add data nodes, use index lifecycle management</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large document processing</td>
                        <td style={{ color: '#f59e0b' }}>Single 500-page document blocks worker for minutes</td>
                        <td>P99 processing time &gt; 5 minutes</td>
                        <td>Split large documents into page-level chunks, process in parallel, reassemble</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model memory leak</td>
                        <td style={{ color: '#ef4444' }}>OOM kills on GPU workers, cascading failures</td>
                        <td>GPU memory usage growing over time, periodic OOM events</td>
                        <td>Worker recycling (restart after N documents), memory profiling, CUDA cache clearing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 throughput limits</td>
                        <td style={{ color: '#10b981' }}>Ingestion slowdown during peak</td>
                        <td>S3 503 SlowDown errors in logs</td>
                        <td>Prefix-based partitioning (random prefix per document), multi-bucket strategy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge base write contention</td>
                        <td style={{ color: '#f59e0b' }}>Entity dedup races, duplicate entities created</td>
                        <td>Duplicate entity count growing, linking confidence dropping</td>
                        <td>Write-through cache with <TechTooltip techId="redis">Redis</TechTooltip> lock on entity creation, batch dedup job</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Observability Stack
                </h3>
                <p>
                  Comprehensive monitoring is essential for a multi-stage pipeline. We track metrics at
                  every stage boundary and use <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards
                  for real-time visibility:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Pipeline Throughput Dashboard:</strong> Documents processed per second at each stage,
                    with Kafka consumer lag overlay. Instantly shows which stage is the bottleneck.
                  </li>
                  <li>
                    <strong>Quality Metrics Dashboard:</strong> Rolling OCR confidence, NER F1 (sampled), classification
                    accuracy, and human review rate. Tracks model degradation over time.
                  </li>
                  <li>
                    <strong>Infrastructure Dashboard:</strong> GPU utilization, CPU usage, memory, disk I/O per node pool.
                    Correlates resource usage with pipeline throughput.
                  </li>
                  <li>
                    <strong>Error & DLQ Dashboard:</strong> Error rates per stage, DLQ depth, retry counts.
                    Alerts when error rate exceeds 0.5% for any stage.
                  </li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Distributed Tracing</strong>
                    Each document gets a trace ID at ingestion that propagates through every Kafka message
                    and every service call. This enables end-to-end latency analysis per document — critical
                    for debugging why a specific document took 5 minutes instead of 60 seconds. Use OpenTelemetry
                    with Jaeger for trace storage and visualization.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs & Decisions
                </h2>
                <p>
                  Every architectural decision involves trade-offs. In an interview, demonstrating that you
                  understand the trade-offs is more valuable than claiming your design is perfect. Here are
                  the key trade-offs in our pipeline design.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A (Chosen)</th>
                        <th>Option B (Rejected)</th>
                        <th>Why A Over B</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR Engine</td>
                        <td style={{ color: '#10b981' }}>Hybrid (CPU + GPU routing)</td>
                        <td>GPU-only</td>
                        <td>60% cost reduction; native PDFs and clean scans do not need GPU accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NER Approach</td>
                        <td style={{ color: '#10b981' }}>Domain-specific ensemble</td>
                        <td>Single general model</td>
                        <td>13-18% F1 improvement per domain; added latency (15ms) is acceptable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Summarization</td>
                        <td style={{ color: '#10b981' }}>Hybrid extractive + abstractive</td>
                        <td>Abstractive only</td>
                        <td>Handles long documents beyond model context window; extractive provides faithful snippets</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Communication</td>
                        <td style={{ color: '#10b981' }}>Kafka (async)</td>
                        <td>gRPC (sync)</td>
                        <td>Decouples stages, provides buffering and replay; sync would cascade failures</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge Store</td>
                        <td style={{ color: '#10b981' }}>PostgreSQL + Elasticsearch</td>
                        <td>Neo4j graph DB only</td>
                        <td>PostgreSQL handles ACID for entity writes; ES handles search. Neo4j optional for complex graph queries</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestration</td>
                        <td style={{ color: '#10b981' }}>Kafka + Airflow (hybrid)</td>
                        <td>Kafka-only or Airflow-only</td>
                        <td>Kafka for real-time flow, Airflow for scheduled batch jobs; each excels at its pattern</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Gate</td>
                        <td style={{ color: '#10b981' }}>Confidence threshold + human review</td>
                        <td>Fully automated (no human review)</td>
                        <td>15% of documents need verification in high-stakes domains; human corrections improve models over time</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Document Storage</td>
                        <td style={{ color: '#10b981' }}>S3 with lifecycle policies</td>
                        <td>HDFS</td>
                        <td>S3 is cheaper, more durable (11 nines), and requires no cluster management; HDFS needed only for Spark-native workloads</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Accuracy vs Latency Trade-off Curve
                </h3>
                <p>
                  There is a fundamental tension between accuracy and latency in NLP pipelines. Larger
                  models are more accurate but slower. Here is the trade-off for NER specifically:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Parameters</th>
                        <th>NER F1</th>
                        <th>Latency (p50)</th>
                        <th>GPU Memory</th>
                        <th>Cost per 1M docs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DistilBERT-NER</td>
                        <td>66M</td>
                        <td>0.84</td>
                        <td>12ms</td>
                        <td>0.5 GB</td>
                        <td>$18</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BERT-base-NER</td>
                        <td>110M</td>
                        <td>0.89</td>
                        <td>28ms</td>
                        <td>1.2 GB</td>
                        <td>$35</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BERT-large-NER</td>
                        <td>340M</td>
                        <td>0.91</td>
                        <td>65ms</td>
                        <td>2.8 GB</td>
                        <td>$78</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DeBERTa-v3-NER</td>
                        <td>304M</td>
                        <td>0.93</td>
                        <td>72ms</td>
                        <td>3.1 GB</td>
                        <td>$85</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPT-4 (few-shot)</td>
                        <td>~1.8T</td>
                        <td>0.88</td>
                        <td>1200ms</td>
                        <td>N/A (API)</td>
                        <td>$4,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Our choice:</strong> BERT-base for real-time processing (best F1-per-dollar ratio)
                  with DeBERTa-v3 for the reprocessing pipeline where latency is not critical. Note that
                  GPT-4 few-shot NER actually scores <strong>lower</strong> than fine-tuned BERT models on
                  structured extraction tasks while costing 100x more — a common misconception corrected here.
                </p>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Interview Closing Strategy</strong>
                    End your design by summarizing the three most impactful trade-offs and explicitly stating
                    what you would change if requirements shifted. For example: "If latency requirements relaxed
                    to 5 minutes, I would swap BERT-base for DeBERTa-v3, gaining 4 F1 points. If we needed to
                    support 100M documents per day, I would add a Spark-based batch processing tier alongside
                    the streaming pipeline." This shows you understand the design is not fixed — it is tuned
                    to specific requirements.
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
                <p>
                  Deepen your understanding of the technologies and techniques discussed in this design
                  with these resources.
                </p>

                <ul className="inline-list">
                  <li>
                    <strong>Google Document AI Whitepaper</strong> — Architecture behind Google Cloud Document AI,
                    including the DocAI Workbench for custom model training.
                  </li>
                  <li>
                    <strong>Amazon Textract Deep Dive</strong> — AWS re:Invent talks on table extraction at scale
                    and the ML models behind Textract.
                  </li>
                  <li>
                    <strong>LayoutLMv3 Paper (Microsoft Research)</strong> — The multimodal transformer architecture
                    for visual document understanding that powers many document AI systems.
                  </li>
                  <li>
                    <strong>PaddleOCR Documentation</strong> — Open-source OCR engine from Baidu with GPU acceleration,
                    supporting 80+ languages.
                  </li>
                  <li>
                    <strong>BERT for NER (Devlin et al., 2019)</strong> — Foundational paper on using pre-trained
                    transformers for named entity recognition.
                  </li>
                  <li>
                    <strong>BART: Denoising Sequence-to-Sequence Pre-training (Lewis et al., 2020)</strong> — Architecture
                    behind the abstractive summarization model.
                  </li>
                  <li>
                    <strong>Designing Data-Intensive Applications (Kleppmann)</strong> — Chapters on stream processing
                    and batch processing are directly applicable to pipeline design.
                  </li>
                  <li>
                    <strong>Apache Kafka Documentation</strong> — Definitive guide to Kafka architecture, consumer
                    groups, and exactly-once semantics.
                  </li>
                  <li>
                    <strong>NVIDIA Triton Inference Server</strong> — Production model serving with dynamic batching,
                    multi-model support, and GPU scheduling.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Related Technologies
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: 12,
                    marginTop: 16,
                  }}
                >
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌀' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 's3', name: 'Amazon S3', icon: '🪣' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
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

export default NLPDocumentPipeline;
