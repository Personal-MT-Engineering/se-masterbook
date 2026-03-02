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
  { id: 'data-collection', label: 'Data Collection & Ingestion' },
  { id: 'data-cleaning', label: 'Data Cleaning & Validation' },
  { id: 'feature-transformation', label: 'Feature Transformation & Engineering' },
  { id: 'data-versioning', label: 'Data Versioning & Lineage' },
  { id: 'training-serving', label: 'Training-Serving Consistency' },
  { id: 'data-catalog', label: 'Data Catalog & Discovery' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIDataPipeline() {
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
            <h1 className="problem-detail__title">Design an AI-Powered Data Pipeline</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #82</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Databricks, Snowflake, Google, Amazon, dbt Labs</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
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
                    <span className="summary-box__item-value">Design an end-to-end data pipeline that ingests, transforms, validates, and serves data for ML training and real-time inference</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">5TB+ raw data/day, 50K+ feature computations/sec, 10M+ records ingested/min</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Training-serving skew, data quality at scale, feature consistency, versioning across petabytes</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Spark, Flink, Delta Lake, Feature Store, Airflow, Great Expectations</span>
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
                  An AI-powered data pipeline is the backbone of every modern machine learning system. It is the infrastructure
                  that transforms raw, messy, heterogeneous data from dozens of sources into clean, versioned, feature-rich
                  datasets that ML models can consume for both training and real-time inference. Without a robust data pipeline,
                  even the most sophisticated model architecture is useless — garbage in, garbage out.
                </p>
                <p>
                  Companies like <strong>Databricks</strong>, <strong>Snowflake</strong>, <strong>Google</strong>, and{' '}
                  <strong>Amazon</strong> have invested billions in data infrastructure because they understand a fundamental
                  truth: <strong>data quality and availability are the single largest bottleneck in ML productivity</strong>.
                  Research from Google and other organizations consistently shows that ML engineers spend 60-80% of their time
                  on data preparation, not model development.
                </p>
                <p>
                  This system design problem tests your ability to architect a pipeline that handles batch and streaming
                  ingestion, enforces data quality contracts, performs feature engineering at scale, tracks data lineage
                  across transformations, and ensures consistency between training and serving environments — all while
                  processing terabytes of data daily with sub-second latency requirements for serving.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    When asked to design a data pipeline, resist the urge to immediately draw boxes. Start by asking:
                    What types of data sources? What latency requirements for downstream consumers? Is this for batch
                    training, real-time inference, or both? The answers to these questions fundamentally change the
                    architecture. A batch-only pipeline is 10x simpler than a unified batch-and-streaming pipeline.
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
                  Designing an AI data pipeline is not about picking a stack of tools. It is about understanding the
                  fundamental data flows, identifying where quality degrades, and engineering guarantees at every stage.
                  Here is the systematic framework a senior data engineer or ML platform engineer follows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Map the Data Lifecycle End-to-End
                </h3>
                <p>
                  Before thinking about technologies, trace the journey of a single data point from source to model
                  prediction. Every AI data pipeline, regardless of industry, follows this lifecycle:
                </p>
                <ul className="inline-list">
                  <li><strong>Collection:</strong> Raw data arrives from databases, APIs, event streams, file drops, and third-party feeds.</li>
                  <li><strong>Ingestion:</strong> Data is pulled (batch) or pushed (streaming) into a central landing zone.</li>
                  <li><strong>Validation:</strong> Schema enforcement, null checks, range validation, anomaly detection — data that fails quality gates is quarantined.</li>
                  <li><strong>Transformation:</strong> Raw data is cleaned, joined, aggregated, and engineered into features that ML models consume.</li>
                  <li><strong>Storage:</strong> Transformed data lands in a feature store (for serving) and a data lake (for training).</li>
                  <li><strong>Serving:</strong> Training jobs read historical features in batch; inference services read real-time features with sub-millisecond latency.</li>
                </ul>
                <p>
                  This lifecycle reveals the core tension: <strong>batch processing is simpler and cheaper, but real-time
                  inference demands streaming</strong>. The architecture must support both without duplicating logic —
                  the infamous "lambda architecture" problem.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate maps the full data lifecycle before drawing architecture boxes, the interviewer
                    knows they understand that a data pipeline is not a technology problem — it is a data quality
                    and consistency problem. The tools are just implementation details.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all stages of the pipeline are equally difficult. Ranking by complexity tells us where to focus:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training-Serving Skew</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Features computed offline for training must produce identical results when computed online for serving. Different code paths, different runtimes, different data freshness — all conspire to create subtle divergence that silently degrades model accuracy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Quality at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>With 5TB/day from 50+ sources, data quality issues are not exceptions — they are the norm. Schema drift, missing fields, upstream bugs, timezone mismatches, encoding errors. Every issue that passes validation corrupts downstream models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming + Batch Unification</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Running identical transformations in both Spark (batch) and Flink (streaming) means maintaining two codebases. Any divergence between them creates training-serving skew. The "write once, run anywhere" promise of frameworks is aspirational, not reality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Versioning</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>ML models are only reproducible if the exact training data can be reconstructed. But data changes daily. Versioning petabytes is not like versioning code — git does not work for TB-scale datasets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lineage Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>When a model prediction is wrong, you need to trace back: which features? Which raw data? Which transformation? The lineage graph can have thousands of nodes and complex dependency chains.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Catalog</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low-Medium</td>
                        <td>Well-understood problem. Standard metadata management with search and access control. Important for productivity but not architecturally complex.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Training-serving consistency is the hardest problem. This is where 40% of
                  production ML bugs originate. An interviewer will probe deeply into how you ensure feature parity between
                  offline and online environments.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the architecture. We do not pick technologies and hope they fit; we calculate
                  requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>5TB/day raw ingestion</strong> — A single PostgreSQL instance handles maybe 100GB comfortably.
                    We need distributed storage (Delta Lake on S3) and distributed compute (Spark) designed for this scale.
                  </li>
                  <li>
                    <strong>10M records/min streaming</strong> — Standard message queues (RabbitMQ) top out around 100K msg/sec.
                    We need Kafka, which handles 1M+ msg/sec per broker with built-in partitioning.
                  </li>
                  <li>
                    <strong>Sub-10ms feature serving latency</strong> — Reading features from a data lake at query time adds
                    100ms+. We need an online feature store backed by Redis or a low-latency key-value store.
                  </li>
                  <li>
                    <strong>50+ data sources with different schemas</strong> — Manual schema mapping does not scale. We need
                    automated schema registry, inference, and evolution support.
                  </li>
                  <li>
                    <strong>Petabyte-scale versioning</strong> — Git LFS and DVC work for GB-scale. At PB-scale, we need
                    Delta Lake time travel or Apache Iceberg snapshot isolation.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Principle</strong>
                    Every technology choice must answer: "Why this and not something simpler?" We use Kafka instead of
                    a simple REST API for ingestion not because Kafka is trendy, but because 10M records/min with
                    durability guarantees and replay capability physically cannot be achieved with synchronous HTTP calls.
                    The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Pattern Based on Requirements
                </h3>
                <p>
                  With constraints defined, we evaluate architecture patterns:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Separate batch and speed layers solve the latency problem but create code duplication. Two codebases for the same logic inevitably diverge, causing training-serving skew. Maintenance cost is 2x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kappa Architecture</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Everything through streaming eliminates duplication, but reprocessing TB-scale historical data through a streaming engine is inefficient. Batch processing is 5-10x cheaper for large backfills.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unified Lakehouse</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Delta Lake / Iceberg provides ACID transactions on data lakes. Single storage layer serves both batch and streaming. Feature definitions are written once and executed in both contexts. This is the modern answer to the Lambda vs Kappa debate.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the pipeline stages, data stores, and communication patterns. Identify the ingestion layer, processing layer, storage layer, and serving layer. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive: Training-Serving Consistency',
                      desc: 'Zoom into the feature store architecture. Design how features are computed once and served in both batch (training) and online (inference) contexts. This is where you prove depth.',
                    },
                    {
                      title: 'Data Quality Framework',
                      desc: 'Define validation rules, quality gates, anomaly detection, and quarantine workflows. Quality enforcement is not optional — it is the difference between a pipeline that works and one that silently corrupts models.',
                    },
                    {
                      title: 'Versioning and Lineage',
                      desc: 'Design how data is versioned at each stage, how lineage is tracked across transformations, and how any model prediction can be traced back to its source data.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your Spark cluster process 5TB in the batch window? Does your Kafka cluster handle 10M msg/min? Does the feature store Redis cluster fit all online features in memory? Numbers catch wishful thinking.',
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
                    Many candidates design the ingestion and transformation layers in detail but completely ignore
                    the serving layer. In production, 90% of data pipeline issues manifest at serving time — stale
                    features, missing keys, latency spikes. If you do not design the serving path, your pipeline
                    design is incomplete.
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
                  Before diving into the design, we define functional and non-functional requirements. In an interview,
                  these would be discussed with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest data from 50+ heterogeneous sources (databases, APIs, event streams, file drops)</li>
                      <li>Support both batch (hourly/daily) and real-time streaming ingestion</li>
                      <li>Validate data against schemas and quality rules with automated quarantine</li>
                      <li>Transform raw data into ML-ready features with complex aggregations</li>
                      <li>Version datasets and features with full reproducibility</li>
                      <li>Track data lineage from source through every transformation to model consumption</li>
                      <li>Serve features for both offline training and online inference</li>
                      <li>Provide a searchable data catalog with access control and documentation</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Process 5TB+ of raw data per day across all sources</li>
                      <li>Streaming ingestion latency under 500ms end-to-end</li>
                      <li>Feature serving latency under 10ms at p99 for online inference</li>
                      <li>Data quality SLA: less than 0.01% of records pass validation with errors</li>
                      <li>99.9% pipeline availability (8.7 hours max downtime/year)</li>
                      <li>Support for schema evolution without breaking downstream consumers</li>
                      <li>Data versioning with time-travel queries up to 90 days</li>
                      <li>Horizontal scalability for both compute and storage</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Feature serving latency under 10ms"</strong> — This single requirement eliminates reading
                    features from the data lake at inference time. Delta Lake queries take 100ms+ even with caching.
                    We must have a separate online feature store backed by an in-memory store like Redis. This doubles
                    our storage infrastructure but is non-negotiable for real-time ML.
                    <br /><br />
                    <strong>"Schema evolution without breaking consumers"</strong> — This means we cannot use rigid
                    Parquet schemas alone. We need a schema registry (Confluent or AWS Glue) that enforces backward
                    compatibility: new fields can be added, existing fields cannot be removed or have their types
                    changed. This is the Avro forward/backward compatibility guarantee.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the data pipeline infrastructure — ingestion, transformation,
                    validation, feature serving, versioning, and lineage. We will not cover the ML model training
                    infrastructure itself (distributed training, hyperparameter tuning), but will note where the
                    pipeline interfaces with training systems.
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
                  Back-of-the-envelope calculations are not an interview ritual — they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5 TB</div>
                    <div className="estimation-card__label">Daily Raw Ingestion</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Records/Min (Stream)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">Feature Lookups/Sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1.8 PB</div>
                    <div className="estimation-card__label">Yearly Storage (w/ versions)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Ingestion</td>
                        <td>50 sources x 100GB avg/day</td>
                        <td><code>5 TB/day</code></td>
                        <td>Single-machine ETL impossible. Requires distributed processing (Spark cluster with 50+ executors).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Throughput</td>
                        <td>10M records/min / 60s</td>
                        <td><code>~167K msg/sec</code></td>
                        <td>Standard message queues cap at 50-100K msg/sec. Kafka with 12+ partitions per topic handles this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store (Online)</td>
                        <td>50K lookups/sec x 50 features x 200B</td>
                        <td><code>~500 MB/sec reads</code></td>
                        <td>Redis cluster with 6+ nodes handles this. Each node serves ~10K QPS at sub-ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Memory</td>
                        <td>100M entities x 50 features x 200B</td>
                        <td><code>~1 TB</code></td>
                        <td>Fits in Redis cluster (8 nodes x 128GB). Online store only holds latest feature values, not history.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Lake Storage (1 yr)</td>
                        <td>5TB/day x 365 days</td>
                        <td><code>~1.8 PB/year</code></td>
                        <td>Object storage (S3) is mandatory. Storage tiering: hot (30 days, S3 Standard), warm (90 days, S3 IA), cold (1yr+, Glacier).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Versioning Overhead</td>
                        <td>1.8PB x 1.3 (30% delta overhead)</td>
                        <td><code>~2.3 PB/year</code></td>
                        <td>Delta Lake stores only changed partitions per version. Copy-on-write for full snapshots would be 5-10x more expensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lineage Graph Nodes</td>
                        <td>50 sources x 200 tables x 500 columns</td>
                        <td><code>~5M nodes</code></td>
                        <td>Graph database or specialized lineage store (OpenLineage). Relational DB struggles with recursive traversals at this scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Two-Speed System</strong>
                    The pipeline fundamentally operates at two speeds: batch (minutes-to-hours latency, TB-scale)
                    and streaming (sub-second latency, KB-per-record scale). No single technology excels at both.
                    This is why we need a unified architecture with specialized engines for each speed —{' '}
                    <TechTooltip techId="spark">Spark</TechTooltip> for batch and{' '}
                    <TechTooltip techId="flink">Flink</TechTooltip> for streaming — sharing the same
                    feature definitions and quality rules.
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
                  Here we trace the logical chain from problem to solution for each major piece.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Kafka for Ingestion?',
                      desc: 'Constraint: 167K msg/sec streaming throughput, exactly-once delivery, replay capability. REST APIs lose messages if the receiver is down. Message queues like RabbitMQ top out at 50-100K msg/sec. Kafka handles 1M+ msg/sec per broker, provides persistent log (messages retained for days), and supports consumer groups for parallel processing. Critically, Kafka enables replay — if a transformation bug corrupts data, we rewind the offset and reprocess. No other ingestion system offers this combination at this scale.',
                    },
                    {
                      title: 'Why Spark for Batch Processing?',
                      desc: 'Constraint: 5TB/day of data must be joined, aggregated, and transformed within a 4-hour batch window. Single-machine tools (pandas, dbt on warehouse) cannot process 5TB in memory. Spark distributes work across 50+ executor nodes, handles shuffle-heavy operations (joins across billion-row tables), and integrates natively with Delta Lake. The alternative — pushing all transformations into the data warehouse (Snowflake) — costs 3-5x more in compute credits at this scale.',
                    },
                    {
                      title: 'Why Flink for Stream Processing?',
                      desc: 'Constraint: Sub-second latency for streaming features, exactly-once semantics, stateful aggregations (sliding windows). Spark Structured Streaming has a minimum latency of 100ms per micro-batch — fine for some use cases, but true streaming features (e.g., "number of clicks in the last 60 seconds") need continuous processing. Flink processes events as they arrive with true event-time semantics, watermarks for late data handling, and built-in state management for windowed aggregations.',
                    },
                    {
                      title: 'Why Delta Lake (not raw Parquet)?',
                      desc: 'Constraint: ACID transactions on data lake, time-travel for versioning, schema enforcement. Raw Parquet on S3 has no transaction support — a failed write can leave partial, corrupted data. Delta Lake wraps Parquet with a transaction log, enabling atomic writes, snapshot isolation, and time-travel queries ("show me the data as it was 7 days ago"). This eliminates an entire class of data corruption bugs and provides free versioning through its transaction log.',
                    },
                    {
                      title: 'Why a Feature Store (not direct DB reads)?',
                      desc: 'Constraint: Training-serving consistency. Without a feature store, training code computes features with Spark SQL and serving code computes features with application code (Python/Java). Two different implementations of the same logic inevitably diverge. A feature store defines features once (declaratively) and materializes them to both offline storage (for training) and online storage (for serving). This eliminates training-serving skew by construction.',
                    },
                    {
                      title: 'Why Redis for Online Feature Serving?',
                      desc: 'Constraint: 50K lookups/sec at sub-10ms p99 latency. DynamoDB can handle the throughput but adds 5-10ms latency. PostgreSQL at 50K QPS would need 5-10 replicas and still hit 10-20ms. Redis stores features in memory with sub-millisecond reads. The trade-off is cost (RAM is 10x more expensive than SSD), but the latency requirement for real-time inference makes it non-negotiable.',
                    },
                    {
                      title: 'Why Airflow for Orchestration?',
                      desc: 'Constraint: Complex DAG of interdependent pipeline stages. Stage B cannot start until Stage A completes. If Stage A fails, all downstream stages must be paused, alerts sent, and automatic retry attempted. Cron jobs have no dependency management — if job A is late, job B reads stale data silently. Airflow models the pipeline as a DAG with explicit dependencies, retries, SLA monitoring, and backfill support. The alternative (Prefect, Dagster) offers similar capabilities — Airflow wins on ecosystem maturity and hiring pool.',
                    },
                    {
                      title: 'Why Great Expectations for Validation?',
                      desc: 'Constraint: Automated data quality gates that catch schema drift, null spikes, distribution shifts, and range violations before corrupted data reaches models. Writing custom validation scripts does not scale across 50+ sources — each source needs dozens of rules. Great Expectations provides a declarative framework: define expectations ("column X is never null," "values in column Y are between 0 and 1"), run them automatically, and fail the pipeline if any expectation is violated. It is the pytest of data quality.',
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
                    Notice that we did not start with "let us use Kafka and Spark." We started with constraints
                    (throughput, latency, consistency) and derived the technology choices. This is the difference
                    between a junior engineer who lists technologies and a senior engineer who justifies them.
                    In an interview, the justification IS the answer.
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
                  Now that we have justified every component, let us see how they connect. The system follows a{' '}
                  <strong>unified lakehouse architecture</strong> with separate batch and streaming paths that
                  converge on a shared feature store and data lake. Data flows left-to-right through ingestion,
                  processing, storage, and serving layers.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1200 780" style={{ width: '100%', minWidth: 900, height: 'auto', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(56, 189, 248, 0.1)' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="pipeline-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56, 189, 248, 0.04)" strokeWidth="1" />
                      </pattern>
                      <marker id="pipeline-arrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#38bdf8" />
                      </marker>
                      <marker id="pipeline-arrow-green" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="pipeline-arrow-amber" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="pipeline-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.15)" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0.05)" />
                      </linearGradient>
                      <linearGradient id="pipeline-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(16, 185, 129, 0.15)" />
                        <stop offset="100%" stopColor="rgba(16, 185, 129, 0.05)" />
                      </linearGradient>
                      <linearGradient id="pipeline-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(168, 85, 247, 0.15)" />
                        <stop offset="100%" stopColor="rgba(168, 85, 247, 0.05)" />
                      </linearGradient>
                      <linearGradient id="pipeline-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(245, 158, 11, 0.15)" />
                        <stop offset="100%" stopColor="rgba(245, 158, 11, 0.05)" />
                      </linearGradient>
                    </defs>
                    <rect width="1200" height="780" fill="url(#pipeline-grid)" />

                    {/* Title */}
                    <text x="600" y="32" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">AI-Powered Data Pipeline Architecture</text>

                    {/* === DATA SOURCES (Left) === */}
                    <text x="70" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA SOURCES</text>
                    <rect x="20" y="85" width="100" height="40" rx="6" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="70" y="109" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">Databases</text>
                    <rect x="20" y="135" width="100" height="40" rx="6" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="70" y="159" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">REST APIs</text>
                    <rect x="20" y="185" width="100" height="40" rx="6" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="70" y="209" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">Event Streams</text>
                    <rect x="20" y="235" width="100" height="40" rx="6" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="70" y="259" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">File Drops (S3)</text>
                    <rect x="20" y="285" width="100" height="40" rx="6" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="70" y="309" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="600">CDC Logs</text>

                    {/* === INGESTION LAYER === */}
                    <text x="250" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">INGESTION</text>
                    <rect x="185" y="100" width="130" height="55" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="250" y="123" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Kafka</text>
                    <text x="250" y="140" textAnchor="middle" fill="#94a3b8" fontSize="9">Streaming Ingestion</text>
                    <rect x="185" y="175" width="130" height="55" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="250" y="198" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Batch Connectors</text>
                    <text x="250" y="215" textAnchor="middle" fill="#94a3b8" fontSize="9">Airbyte / Fivetran</text>
                    <rect x="185" y="250" width="130" height="55" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="250" y="273" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Schema Registry</text>
                    <text x="250" y="290" textAnchor="middle" fill="#94a3b8" fontSize="9">Avro / Protobuf</text>

                    {/* === PROCESSING LAYER === */}
                    <text x="450" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">PROCESSING</text>
                    <rect x="375" y="85" width="150" height="60" rx="8" fill="url(#pipeline-grad-purple)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="450" y="110" textAnchor="middle" fill="#a855f7" fontSize="12" fontWeight="700">Apache Spark</text>
                    <text x="450" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch Transforms</text>
                    <rect x="375" y="165" width="150" height="60" rx="8" fill="url(#pipeline-grad-purple)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="450" y="190" textAnchor="middle" fill="#a855f7" fontSize="12" fontWeight="700">Apache Flink</text>
                    <text x="450" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Stream Transforms</text>

                    {/* Quality Monitor box */}
                    <rect x="375" y="250" width="150" height="55" rx="8" fill="url(#pipeline-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="450" y="273" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">Quality Monitor</text>
                    <text x="450" y="290" textAnchor="middle" fill="#94a3b8" fontSize="9">Great Expectations</text>

                    {/* === FEATURE STORE === */}
                    <text x="660" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">FEATURE STORE</text>
                    <rect x="585" y="85" width="150" height="60" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="660" y="110" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Offline Store</text>
                    <text x="660" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9">Delta Lake / Parquet</text>
                    <rect x="585" y="165" width="150" height="60" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="660" y="190" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">Online Store</text>
                    <text x="660" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis Cluster</text>

                    {/* === DATA LAKE === */}
                    <text x="660" y="260" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">DATA LAKE</text>
                    <rect x="585" y="275" width="150" height="60" rx="8" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x="660" y="300" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700">Delta Lake</text>
                    <text x="660" y="318" textAnchor="middle" fill="#94a3b8" fontSize="9">S3 + ACID Transactions</text>

                    {/* === SERVING (Right) === */}
                    <text x="900" y="70" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">SERVING</text>
                    <rect x="825" y="85" width="150" height="60" rx="8" fill="url(#pipeline-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="900" y="110" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">ML Training</text>
                    <text x="900" y="130" textAnchor="middle" fill="#94a3b8" fontSize="9">Batch Feature Reads</text>
                    <rect x="825" y="165" width="150" height="60" rx="8" fill="url(#pipeline-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="900" y="190" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">Real-Time Inference</text>
                    <text x="900" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Online Feature Reads</text>

                    {/* === CROSS-CUTTING SERVICES (Bottom) === */}
                    <text x="380" y="380" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">CROSS-CUTTING SERVICES</text>

                    <rect x="150" y="400" width="140" height="55" rx="8" fill="url(#pipeline-grad-blue)" stroke="#38bdf8" strokeWidth="1" />
                    <text x="220" y="423" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700">Airflow</text>
                    <text x="220" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Orchestration</text>

                    <rect x="310" y="400" width="140" height="55" rx="8" fill="url(#pipeline-grad-purple)" stroke="#a855f7" strokeWidth="1" />
                    <text x="380" y="423" textAnchor="middle" fill="#a855f7" fontSize="10" fontWeight="700">Data Catalog</text>
                    <text x="380" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Metadata + Search</text>

                    <rect x="470" y="400" width="140" height="55" rx="8" fill="url(#pipeline-grad-green)" stroke="#10b981" strokeWidth="1" />
                    <text x="540" y="423" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">Lineage Tracker</text>
                    <text x="540" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">OpenLineage</text>

                    <rect x="630" y="400" width="140" height="55" rx="8" fill="url(#pipeline-grad-amber)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="700" y="423" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700">Monitoring</text>
                    <text x="700" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>

                    {/* === ARROWS: Sources to Ingestion === */}
                    <line x1="120" y1="105" x2="183" y2="120" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.6" />
                    <line x1="120" y1="155" x2="183" y2="135" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.6" />
                    <line x1="120" y1="205" x2="183" y2="125" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.6" />
                    <line x1="120" y1="255" x2="183" y2="200" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.6" />
                    <line x1="120" y1="305" x2="183" y2="277" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.6" />

                    {/* === ARROWS: Ingestion to Processing === */}
                    <line x1="315" y1="127" x2="373" y2="115" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#pipeline-arrow-green)" opacity="0.7" />
                    <line x1="315" y1="127" x2="373" y2="195" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#pipeline-arrow-green)" opacity="0.7" />
                    <line x1="315" y1="200" x2="373" y2="115" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#pipeline-arrow-green)" opacity="0.7" />

                    {/* === ARROWS: Processing to Feature Store / Data Lake === */}
                    <line x1="525" y1="115" x2="583" y2="115" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" opacity="0.7" />
                    <line x1="525" y1="195" x2="583" y2="195" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#pipeline-arrow)" opacity="0.7" />
                    <line x1="525" y1="115" x2="583" y2="305" stroke="#a855f7" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.4" />
                    <line x1="525" y1="195" x2="583" y2="305" stroke="#a855f7" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.4" />

                    {/* === ARROWS: Feature Store / Lake to Serving === */}
                    <line x1="735" y1="115" x2="823" y2="115" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#pipeline-arrow-green)" opacity="0.7" />
                    <line x1="735" y1="195" x2="823" y2="195" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#pipeline-arrow-green)" opacity="0.7" />
                    <line x1="735" y1="305" x2="823" y2="115" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#pipeline-arrow)" opacity="0.5" />

                    {/* === ARROWS: Quality Monitor connections === */}
                    <line x1="450" y1="250" x2="450" y2="227" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="450" y1="250" x2="450" y2="147" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />

                    {/* === Dashed lines to cross-cutting === */}
                    <line x1="250" y1="307" x2="220" y2="398" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,3" opacity="0.3" />
                    <line x1="450" y1="307" x2="380" y2="398" stroke="#a855f7" strokeWidth="1" strokeDasharray="4,3" opacity="0.3" />
                    <line x1="450" y1="307" x2="540" y2="398" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" opacity="0.3" />
                    <line x1="660" y1="337" x2="700" y2="398" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" opacity="0.3" />

                    {/* Legend */}
                    <rect x="20" y="490" width="1160" height="55" rx="8" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(56, 189, 248, 0.1)" strokeWidth="1" />
                    <text x="40" y="512" fill="#94a3b8" fontSize="10" fontWeight="600">LEGEND:</text>
                    <line x1="110" y1="510" x2="150" y2="510" stroke="#38bdf8" strokeWidth="2" />
                    <text x="160" y="514" fill="#94a3b8" fontSize="10">Data Flow</text>
                    <line x1="250" y1="510" x2="290" y2="510" stroke="#10b981" strokeWidth="2" />
                    <text x="300" y="514" fill="#94a3b8" fontSize="10">Feature Flow</text>
                    <line x1="410" y1="510" x2="450" y2="510" stroke="#a855f7" strokeWidth="2" />
                    <text x="460" y="514" fill="#94a3b8" fontSize="10">Transformation</text>
                    <line x1="580" y1="510" x2="620" y2="510" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4,3" />
                    <text x="630" y="514" fill="#94a3b8" fontSize="10">Quality / Monitoring</text>

                    <text x="40" y="532" fill="#94a3b8" fontSize="9">Data Volume: 5TB/day batch + 167K msg/sec streaming | Feature Serving: 50K lookups/sec at sub-10ms | Storage: 1.8PB/year (w/ versions ~2.3PB)</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Data Sources Layer',
                      desc: 'Heterogeneous sources: relational databases (PostgreSQL, MySQL), NoSQL stores (MongoDB, DynamoDB), REST APIs, event streams (clickstream, IoT sensors), file drops (CSV, JSON on S3), and CDC logs (Debezium). Why enumerate sources explicitly? Because each source type requires a different connector and has different reliability characteristics. Database CDC is near-real-time and reliable; API pulls can fail with rate limits; file drops arrive on unpredictable schedules.',
                    },
                    {
                      title: 'Ingestion Layer (Kafka + Batch Connectors + Schema Registry)',
                      desc: 'Three components work together: Kafka handles streaming data (events, CDC logs) with persistent, replayable log. Batch connectors (Airbyte/Fivetran) handle periodic pulls from databases and APIs. Schema Registry enforces contracts — producers and consumers agree on data shapes, and schema evolution is governed by compatibility rules. Why three separate components? Because streaming and batch ingestion have fundamentally different patterns. Kafka is pull-based (consumers control pace); batch connectors are push-based (scheduled extraction).',
                    },
                    {
                      title: 'Processing Layer (Spark + Flink + Quality Monitor)',
                      desc: 'Spark handles batch transformations: daily aggregations, complex joins across TB-scale tables, feature backfills. Flink handles streaming transformations: real-time feature computation, windowed aggregations, event enrichment. Great Expectations sits between processing and storage, validating every batch before it lands. Why two processing engines? Because no single engine excels at both batch (throughput-optimized) and streaming (latency-optimized). Spark batch is 3x cheaper per record than Spark Streaming for historical reprocessing.',
                    },
                    {
                      title: 'Feature Store + Data Lake',
                      desc: 'The feature store has two tiers: offline (Delta Lake on S3) for training and online (Redis) for inference. The data lake stores raw and transformed data with Delta Lake ACID transactions and time-travel. Why separate feature store from data lake? The feature store is an abstraction over the data lake — it adds feature metadata, versioning, point-in-time-correct joins for training, and materialization to the online store. The data lake stores everything; the feature store curates what models need.',
                    },
                    {
                      title: 'Serving Layer (ML Training + Real-Time Inference)',
                      desc: 'Training jobs read from the offline feature store using point-in-time joins (preventing data leakage). Inference services read from the online feature store via low-latency key-value lookups. Why two separate serving paths? Training needs TB-scale reads with historical correctness; inference needs KB-scale reads with sub-10ms latency. Optimizing for both in one system is a contradiction — one path optimizes for throughput, the other for latency.',
                    },
                    {
                      title: 'Cross-Cutting Services (Airflow, Catalog, Lineage, Monitoring)',
                      desc: 'Airflow orchestrates the DAG of pipeline stages with dependency management, retries, and SLA monitoring. The Data Catalog provides metadata search and access control. OpenLineage tracks data from source through every transformation. Prometheus and Grafana monitor pipeline health, data quality metrics, and feature freshness. These are shared infrastructure — every pipeline stage interacts with them.',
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

          {/* ============ DATA COLLECTION & INGESTION ============ */}
          <section id="data-collection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Data Collection and Ingestion
                </h2>
                <p>
                  Ingestion is the front door of the pipeline. Every data quality problem that passes through this
                  layer propagates downstream, corrupting features, training data, and ultimately model predictions.
                  The ingestion layer must handle three distinct patterns: batch extraction, streaming events, and
                  change data capture (CDC).
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Batch Ingestion
                </h3>
                <p>
                  Batch ingestion pulls data from source systems on a schedule — hourly, daily, or triggered by
                  upstream completion signals. This is the workhorse for relational databases, data warehouses,
                  and API-based sources where real-time is not required.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Source Type</th>
                        <th>Connector</th>
                        <th>Extraction Strategy</th>
                        <th>Failure Handling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Airbyte / Custom JDBC</td>
                        <td>Incremental with cursor (updated_at column). Full refresh weekly for reconciliation.</td>
                        <td>Checkpoint cursor position. On failure, resume from last successful cursor. Idempotent writes to landing zone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>REST APIs</td>
                        <td>Custom Python extractors</td>
                        <td>Pagination with rate limit backoff. Incremental via API-specific cursors or timestamps.</td>
                        <td>Exponential backoff with jitter. Dead letter queue for permanently failed requests. Alert on 3+ consecutive failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="s3">S3 File Drops</TechTooltip></td>
                        <td>S3 event notifications + Lambda</td>
                        <td>Event-driven: S3 PutObject triggers processing. No polling — eliminates delay.</td>
                        <td>S3 events go to SQS for durability. Failed processing retries from queue. Files moved to /failed/ prefix after 3 retries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Warehouses</td>
                        <td><TechTooltip techId="snowflake">Snowflake</TechTooltip> connector / UNLOAD</td>
                        <td>Export to S3 in Parquet format. Partitioned by date for efficient incremental reads.</td>
                        <td>Atomic export — partial exports are discarded. Warehouse query timeout set to 2x expected duration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Streaming Ingestion
                </h3>
                <p>
                  Streaming ingestion handles real-time events: clickstream data, sensor readings, application logs,
                  and any source where latency matters. <TechTooltip techId="kafka">Apache Kafka</TechTooltip> is the
                  backbone of the streaming ingestion layer.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Kafka Topic Configuration</span>
                  </div>
                  <pre className="code-block__body">
{`# High-throughput ingestion topic
Topic: raw-events
  Partitions: 24          # 24 partitions for parallelism
  Replication Factor: 3   # 3 replicas for durability
  Retention: 7 days       # 7-day replay window
  Compression: lz4        # Fast compression, 2x space savings
  Min ISR: 2              # At least 2 replicas must ack

# CDC topic (from Debezium)
Topic: cdc.postgres.users
  Partitions: 12
  Replication Factor: 3
  Retention: 3 days
  Key: user_id            # Ensures ordering per user
  Cleanup Policy: compact # Keep latest state per key`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Change Data Capture (CDC)
                </h3>
                <p>
                  CDC captures row-level changes from source databases in real-time without impacting the source
                  system's performance. This is critical for keeping the data lake in sync with operational databases
                  without running expensive full-table scans.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Debezium</strong> reads the database write-ahead log (WAL in PostgreSQL, binlog in MySQL)
                    and publishes change events to Kafka. Each event contains the before and after state of the row,
                    the operation type (INSERT, UPDATE, DELETE), and the transaction timestamp.
                  </li>
                  <li>
                    <strong>Why CDC over batch extraction?</strong> Batch extraction queries the source database,
                    adding load. At 5TB/day, full-table scans every hour would consume 25-50% of the source
                    database's capacity. CDC reads only the WAL — zero impact on query performance.
                  </li>
                  <li>
                    <strong>Ordering guarantees:</strong> CDC events for the same primary key are published to
                    the same Kafka partition (key-based partitioning). This ensures that INSERT followed by UPDATE
                    is consumed in order. Cross-key ordering is not guaranteed — and not needed, because
                    transformations operate on individual entities.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Ingestion SLAs</strong>
                    <br />
                    Batch sources: data available in landing zone within 30 minutes of scheduled extraction time.
                    Streaming sources: end-to-end latency from event generation to Kafka topic under 500ms.
                    CDC sources: change events published within 2 seconds of database commit. These SLAs are
                    monitored by <TechTooltip techId="prometheus">Prometheus</TechTooltip> with alerts via PagerDuty
                    when breached.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA CLEANING & VALIDATION ============ */}
          <section id="data-cleaning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧹</span>
                  Data Cleaning and Validation
                </h2>
                <p>
                  Data validation is the immune system of the pipeline. Without it, upstream bugs, schema drift,
                  and data corruption silently propagate into ML models, causing degraded predictions that are
                  nearly impossible to debug after the fact. The validation layer enforces three types of checks:
                  schema enforcement, statistical validation, and anomaly detection.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Schema Enforcement
                </h3>
                <p>
                  Every dataset has a contract — a set of expectations about its structure and content. Schema
                  enforcement ensures that contract is honored before data enters the processing layer.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Great Expectations Suite</span>
                  </div>
                  <pre className="code-block__body">
{`# expectations/user_events.json
{
  "expectation_suite_name": "user_events_validation",
  "expectations": [
    {
      "expectation_type": "expect_table_columns_to_match_set",
      "kwargs": {
        "column_set": ["user_id", "event_type", "timestamp",
                       "properties", "session_id"],
        "exact_match": false
      }
    },
    {
      "expectation_type": "expect_column_values_to_not_be_null",
      "kwargs": { "column": "user_id" }
    },
    {
      "expectation_type": "expect_column_values_to_be_between",
      "kwargs": {
        "column": "timestamp",
        "min_value": "2020-01-01T00:00:00Z",
        "max_value": "{{ current_date }}T23:59:59Z"
      }
    },
    {
      "expectation_type": "expect_column_values_to_be_in_set",
      "kwargs": {
        "column": "event_type",
        "value_set": ["click", "view", "purchase",
                      "add_to_cart", "search"]
      }
    },
    {
      "expectation_type": "expect_table_row_count_to_be_between",
      "kwargs": {
        "min_value": 1000000,
        "max_value": 50000000
      }
    }
  ]
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Statistical Validation and Anomaly Detection
                </h3>
                <p>
                  Schema checks catch structural issues, but they cannot detect semantic anomalies — a column of
                  prices where every value is suddenly zero, a timestamp column where all dates are in 1970, or
                  a user_id column where 90% of values are the same ID. These require statistical checks:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Check Type</th>
                        <th>Implementation</th>
                        <th>Threshold</th>
                        <th>Action on Failure</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Null Rate Spike</td>
                        <td>Compare null rate per column vs 7-day rolling average</td>
                        <td>Greater than 3 standard deviations from mean</td>
                        <td>Quarantine batch, alert on-call, block downstream processing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Volume Anomaly</td>
                        <td>Compare row count vs expected range (historical +/- 30%)</td>
                        <td>Outside expected range</td>
                        <td>Soft alert (warning). Hard block if outside 50% range.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distribution Shift</td>
                        <td>Kolmogorov-Smirnov test on numeric columns vs reference distribution</td>
                        <td>KS statistic greater than 0.1 (p-value under 0.05)</td>
                        <td>Flag for review. Auto-block if shift persists for 3+ consecutive batches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardinality Change</td>
                        <td>Track distinct value count per categorical column</td>
                        <td>New unseen category or 20%+ change in cardinality</td>
                        <td>Alert data team. May indicate schema evolution or upstream bug.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness Check</td>
                        <td>Max timestamp in batch vs current wall clock</td>
                        <td>Data older than 2x expected batch interval</td>
                        <td>Hard block. Stale data in features causes training-serving skew.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Quarantine Workflow
                </h3>
                <p>
                  When validation fails, data is not discarded — it is quarantined. This preserves the original
                  data for investigation while preventing contamination of downstream systems:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Step 1: Isolate</strong> — Failed batch is moved from <code>s3://lake/raw/</code> to{' '}
                    <code>s3://lake/quarantine/</code> with failure metadata (which checks failed, severity).
                  </li>
                  <li>
                    <strong>Step 2: Alert</strong> — PagerDuty notification with failure summary, affected source,
                    and severity. Critical failures page the on-call engineer; warnings go to Slack.
                  </li>
                  <li>
                    <strong>Step 3: Investigate</strong> — Engineer reviews quarantined data, identifies root cause
                    (upstream schema change, data provider issue, bug in extraction code).
                  </li>
                  <li>
                    <strong>Step 4: Resolve</strong> — Either fix the source issue and re-extract, or add a data
                    cleaning transformation to handle the new pattern, then re-run validation.
                  </li>
                  <li>
                    <strong>Step 5: Release</strong> — Validated data is moved from quarantine back to the raw
                    landing zone and downstream processing is triggered.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Data Quality SLA: Less Than 0.01% Error Rate</strong>
                    <br />
                    This means fewer than 1 in 10,000 records should contain validation errors in production
                    feature tables. At 5TB/day (approximately 50B records), that is a maximum of 5M bad records
                    per day. This sounds lenient, but consider: if a model trains on 100M records and 50K are
                    corrupted (0.05%), the noise can shift decision boundaries enough to degrade accuracy by
                    1-2%. For a recommendation system serving billions of impressions, that is millions of
                    dollars in lost revenue.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE TRANSFORMATION & ENGINEERING ============ */}
          <section id="feature-transformation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Feature Transformation and Engineering
                </h2>
                <p>
                  Feature engineering transforms raw data into the signals that ML models actually consume. This
                  is where domain knowledge meets data engineering — the quality of features determines the ceiling
                  of model performance. The transformation layer must handle both batch and streaming contexts
                  using <TechTooltip techId="spark">Apache Spark</TechTooltip> and{' '}
                  <TechTooltip techId="flink">Apache Flink</TechTooltip> respectively.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Batch Transformations (Spark)
                </h3>
                <p>
                  Batch features are computed over historical data windows and typically refresh on hourly or daily
                  schedules. These are the backbone of training datasets.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">PySpark Feature Transformations</span>
                  </div>
                  <pre className="code-block__body">
{`from pyspark.sql import functions as F
from pyspark.sql.window import Window

# Feature: user purchase behavior (last 30 days)
user_purchase_features = (
    transactions
    .filter(F.col("event_date") >= F.date_sub(F.current_date(), 30))
    .groupBy("user_id")
    .agg(
        F.count("*").alias("purchase_count_30d"),
        F.sum("amount").alias("total_spend_30d"),
        F.avg("amount").alias("avg_order_value_30d"),
        F.max("event_date").alias("last_purchase_date"),
        F.countDistinct("product_category")
            .alias("distinct_categories_30d"),
        F.stddev("amount").alias("spend_volatility_30d"),
    )
    .withColumn(
        "days_since_last_purchase",
        F.datediff(F.current_date(), F.col("last_purchase_date"))
    )
    .withColumn(
        "is_high_value",
        F.when(F.col("total_spend_30d") > 500, True)
         .otherwise(False)
    )
)

# Feature: user engagement (sliding window aggregations)
engagement_window = Window.partitionBy("user_id") \\
    .orderBy(F.col("event_timestamp").cast("long")) \\
    .rangeBetween(-7 * 86400, 0)  # 7-day sliding window

user_engagement_features = (
    events
    .withColumn("click_count_7d",
        F.count("*").over(engagement_window))
    .withColumn("unique_pages_7d",
        F.approx_count_distinct("page_id").over(engagement_window))
    .withColumn("avg_session_duration_7d",
        F.avg("session_duration_sec").over(engagement_window))
)`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Streaming Transformations (Flink)
                </h3>
                <p>
                  Streaming features are computed in real-time and must be available within seconds of the
                  triggering event. These are critical for real-time personalization and fraud detection.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Flink SQL Streaming Features</span>
                  </div>
                  <pre className="code-block__body">
{`-- Real-time feature: clicks in last 5 minutes (tumbling window)
CREATE TABLE user_click_features (
    user_id STRING,
    window_start TIMESTAMP(3),
    window_end TIMESTAMP(3),
    click_count_5m BIGINT,
    distinct_items_5m BIGINT,
    avg_dwell_time_ms DOUBLE
) WITH (
    'connector' = 'upsert-kafka',
    'topic' = 'features.user-clicks-5m',
    'key.format' = 'json',
    'value.format' = 'json'
);

INSERT INTO user_click_features
SELECT
    user_id,
    TUMBLE_START(event_time, INTERVAL '5' MINUTE),
    TUMBLE_END(event_time, INTERVAL '5' MINUTE),
    COUNT(*),
    COUNT(DISTINCT item_id),
    AVG(dwell_time_ms)
FROM clickstream_events
GROUP BY
    user_id,
    TUMBLE(event_time, INTERVAL '5' MINUTE);

-- Real-time feature: session-level aggregations
-- Uses session windows that gap after 30 min of inactivity
INSERT INTO user_session_features
SELECT
    user_id,
    SESSION_START(event_time, INTERVAL '30' MINUTE),
    COUNT(*) AS events_in_session,
    MAX(event_time) - MIN(event_time) AS session_duration,
    COUNT(DISTINCT page_id) AS pages_visited
FROM clickstream_events
GROUP BY
    user_id,
    SESSION(event_time, INTERVAL '30' MINUTE);`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Feature Computation Costs
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature Type</th>
                        <th>Engine</th>
                        <th>Compute Time</th>
                        <th>Cost/Day</th>
                        <th>Freshness</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User purchase aggregates</td>
                        <td>Spark (50 executors)</td>
                        <td>~45 min</td>
                        <td>~$120 (cloud compute)</td>
                        <td>Daily refresh</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product embeddings</td>
                        <td>Spark + GPU</td>
                        <td>~2 hours</td>
                        <td>~$400 (GPU instances)</td>
                        <td>Daily refresh</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-time click counts</td>
                        <td>Flink (8 task managers)</td>
                        <td>Continuous</td>
                        <td>~$200 (always-on)</td>
                        <td>Sub-second</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session features</td>
                        <td>Flink (4 task managers)</td>
                        <td>Continuous</td>
                        <td>~$100 (always-on)</td>
                        <td>On session close</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-entity joins</td>
                        <td>Spark (100 executors)</td>
                        <td>~90 min</td>
                        <td>~$250 (shuffle-heavy)</td>
                        <td>Hourly refresh</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Feature Computation Budget</strong>
                    <br />
                    Total daily compute cost for feature engineering: approximately $1,070/day or $32K/month.
                    At first glance this seems expensive, but consider: these features power models that drive
                    millions of dollars in revenue per day. The ROI of good features is 100x+ the compute cost.
                    The real optimization opportunity is not in reducing compute — it is in eliminating features
                    that do not improve model performance. Feature importance analysis should prune the feature
                    set quarterly.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA VERSIONING & LINEAGE ============ */}
          <section id="data-versioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Versioning and Lineage
                </h2>
                <p>
                  ML reproducibility requires that any model prediction can be traced back to the exact data
                  it was trained on. This means every dataset, every feature table, and every transformation must
                  be versioned and linked. At PB-scale, this is a non-trivial infrastructure challenge.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Delta Lake Time Travel
                </h3>
                <p>
                  Delta Lake provides built-in versioning through its transaction log. Every write operation
                  (INSERT, UPDATE, DELETE, MERGE) creates a new version. Previous versions are accessible via
                  time-travel queries without maintaining separate copies of the data.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Delta Lake Time Travel Queries</span>
                  </div>
                  <pre className="code-block__body">
{`-- Query data as it was at a specific version
SELECT * FROM feature_store.user_features VERSION AS OF 142;

-- Query data as it was at a specific timestamp
SELECT * FROM feature_store.user_features
TIMESTAMP AS OF '2025-12-15T08:00:00Z';

-- Compare two versions to understand what changed
SELECT
    v2.user_id,
    v1.total_spend_30d AS prev_spend,
    v2.total_spend_30d AS curr_spend,
    v2.total_spend_30d - v1.total_spend_30d AS spend_delta
FROM feature_store.user_features VERSION AS OF 142 v2
JOIN feature_store.user_features VERSION AS OF 141 v1
    ON v2.user_id = v1.user_id
WHERE ABS(v2.total_spend_30d - v1.total_spend_30d) > 100;

-- View version history (transaction log)
DESCRIBE HISTORY feature_store.user_features LIMIT 20;
-- Shows: version, timestamp, operation, operationParameters,
--        num_added_files, num_removed_files, user_name`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Versioning Storage Costs
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Storage Overhead</th>
                        <th>Monthly Cost (1PB base)</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Copy per Version</td>
                        <td>N copies x full dataset size</td>
                        <td>~$230K+ (per 90 versions)</td>
                        <td>Simplest to query. Extremely expensive. Only viable for small datasets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta Lake (Copy-on-Write)</td>
                        <td>~20-30% overhead for 90-day retention</td>
                        <td>~$29K</td>
                        <td>Only changed Parquet files are new. Old files are retained until VACUUM. Best balance of cost and queryability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DVC (Data Version Control)</td>
                        <td>~5-10% (deduplication with content hashing)</td>
                        <td>~$15K</td>
                        <td>Git-like workflow for data. Excellent for experiment tracking. Slower time-travel queries (must reconstruct).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Iceberg (Snapshot Isolation)</td>
                        <td>~15-25% overhead</td>
                        <td>~$25K</td>
                        <td>Similar to Delta Lake. Better partition evolution support. Growing ecosystem adoption.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Lineage Tracking
                </h3>
                <p>
                  Data lineage answers: "Where did this data come from, what transformations were applied, and
                  what downstream systems consume it?" At scale, the lineage graph has approximately 5M nodes
                  and 20M edges — a complexity that requires dedicated infrastructure.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>OpenLineage Standard:</strong> An open specification for lineage metadata. Spark and
                    Flink jobs emit OpenLineage events (run start, run complete, dataset read, dataset write) that
                    are captured by a lineage backend (Marquez, DataHub, or Atlan).
                  </li>
                  <li>
                    <strong>Column-Level Lineage:</strong> Not just table-to-table, but column-to-column tracking.
                    "Feature X in the model was derived from columns A, B, C in source table Y via transformation Z."
                    This enables impact analysis: if column A in the source changes, which features and models are affected?
                  </li>
                  <li>
                    <strong>Lineage Graph Complexity:</strong> 50 sources x 200 tables x 500 columns = ~5M nodes.
                    With transformations creating edges between nodes, the graph has ~20M edges. Traversing this
                    graph (e.g., "find all downstream consumers of table X") requires a graph database or
                    specialized index. Relational databases with recursive CTEs are too slow at this scale.
                  </li>
                  <li>
                    <strong>Automated Lineage Capture:</strong> Manual lineage documentation is always incomplete
                    and always stale. Lineage must be captured automatically from job metadata — Spark query plans,
                    Flink job graphs, Airflow DAG dependencies. The lineage system subscribes to execution events
                    and builds the graph incrementally.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Versioning + Lineage = Reproducibility</strong>
                    <br />
                    Together, versioning and lineage solve the reproducibility problem: given model version V that
                    was trained on feature version F, lineage traces F back to raw data versions R1, R2, R3.
                    Time-travel queries reconstruct the exact state of R1, R2, R3. The entire training dataset
                    can be reproduced bit-for-bit, even months later. This is not just good practice — it is
                    a regulatory requirement in finance and healthcare (model auditability).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING-SERVING DATA CONSISTENCY ============ */}
          <section id="training-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Training-Serving Data Consistency
                </h2>
                <p>
                  Training-serving skew is the silent killer of ML systems. It occurs when the features a model
                  sees at inference time differ from what it saw during training — even subtly. A model trained
                  on features computed with Spark SQL that are served by features computed with Python will
                  inevitably diverge due to different NULL handling, different floating-point precision, or
                  different join semantics.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Sources of Training-Serving Skew
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Skew Type</th>
                        <th>Cause</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code Skew</td>
                        <td>Feature computed by different code in training (Spark) vs serving (Python)</td>
                        <td>Systematic bias. Model accuracy drops 2-15% depending on feature importance.</td>
                        <td>Single feature definition compiled to both Spark and Flink/Python. Feature store enforces this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Skew</td>
                        <td>Training data includes future information not available at serving time (data leakage)</td>
                        <td>Model appears accurate in training but fails in production. Common with time-series features.</td>
                        <td>Point-in-time-correct joins in the feature store. Feature values are looked up as-of the event timestamp, not current time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness Skew</td>
                        <td>Training uses features with hourly freshness; serving provides features with daily freshness (or vice versa)</td>
                        <td>Model expects recent signals but receives stale data. Particularly damaging for time-sensitive features.</td>
                        <td>Feature metadata includes refresh cadence. Serving layer validates freshness before returning features. Stale features trigger fallback values.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Skew</td>
                        <td>Feature schema changes between training and serving (new categories, renamed columns)</td>
                        <td>Missing features cause null errors or default value substitution. Silently degrades predictions.</td>
                        <td>Schema registry with versioned feature schemas. Serving layer maps feature versions. Backward compatibility enforced.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  The Feature Store Solution
                </h3>
                <p>
                  The feature store is the architectural answer to training-serving skew. It provides a single
                  source of truth for feature definitions, with materialization to both offline and online stores:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Feature Store Definition (Feast)</span>
                  </div>
                  <pre className="code-block__body">
{`from feast import Entity, Feature, FeatureView, ValueType
from feast import FileSource, RedisOnlineStore
from datetime import timedelta

# Entity definition
user = Entity(
    name="user_id",
    value_type=ValueType.STRING,
    description="Unique user identifier"
)

# Offline source (Delta Lake on S3)
user_purchase_source = FileSource(
    path="s3://feature-store/user_purchase_features/",
    file_format="delta",
    timestamp_field="feature_timestamp",
    created_timestamp_column="created_at"
)

# Feature view: single definition, dual materialization
user_purchase_fv = FeatureView(
    name="user_purchase_features",
    entities=["user_id"],
    ttl=timedelta(days=1),  # Features expire after 1 day
    features=[
        Feature("purchase_count_30d", ValueType.INT64),
        Feature("total_spend_30d", ValueType.DOUBLE),
        Feature("avg_order_value_30d", ValueType.DOUBLE),
        Feature("days_since_last_purchase", ValueType.INT32),
        Feature("distinct_categories_30d", ValueType.INT32),
        Feature("is_high_value", ValueType.BOOL),
    ],
    online=True,    # Materialize to Redis
    source=user_purchase_source,
    tags={"team": "ml-platform", "sla": "tier-1"}
)

# Training: point-in-time correct feature retrieval
training_df = store.get_historical_features(
    entity_df=training_events,  # events with user_id + timestamp
    features=[
        "user_purchase_features:purchase_count_30d",
        "user_purchase_features:total_spend_30d",
        "user_purchase_features:avg_order_value_30d",
    ]
).to_df()

# Serving: online feature retrieval (sub-10ms)
online_features = store.get_online_features(
    features=[
        "user_purchase_features:purchase_count_30d",
        "user_purchase_features:total_spend_30d",
    ],
    entity_rows=[{"user_id": "user_12345"}]
).to_dict()`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Offline-Online Feature Parity Monitoring
                </h3>
                <p>
                  Even with a feature store, skew can creep in through bugs in materialization, stale online
                  features, or race conditions. Continuous monitoring compares offline and online feature values:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Shadow Mode Comparison:</strong> For a sample of inference requests (1%), compute
                    features using both the online store (production path) and the offline store (batch recompute).
                    Compare results. Any divergence above 0.1% triggers an alert.
                  </li>
                  <li>
                    <strong>Feature Distribution Monitoring:</strong>{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> tracks the distribution of each
                    online feature (mean, p50, p95, p99). If the distribution shifts significantly from the
                    training distribution, it indicates potential skew.
                  </li>
                  <li>
                    <strong>Staleness Tracking:</strong> Every online feature has a "last updated" timestamp.
                    The monitoring system tracks the age of features being served. If the median feature age
                    exceeds the expected refresh cadence by 2x, an alert fires. Dashboards in{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> visualize feature freshness across
                    all feature views.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost of Ignoring Training-Serving Skew</strong>
                    <br />
                    Google's paper "Monitoring Machine Learning Models in Production" reports that training-serving
                    skew is responsible for 60% of ML production incidents. Netflix estimates that a 1% accuracy
                    drop in their recommendation model costs $100M+ per year in lost engagement. The feature store
                    and monitoring infrastructure described here costs $50-100K/year to operate — a trivial investment
                    compared to the cost of undetected skew.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA CATALOG & DISCOVERY ============ */}
          <section id="data-catalog">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  Data Catalog and Discovery
                </h2>
                <p>
                  A data catalog is the "search engine for data" — it helps data scientists and ML engineers
                  find, understand, and access the datasets they need. Without a catalog, teams waste hours
                  asking colleagues "where is the user purchase data?" or "what does the column ltv_score mean?"
                  At organizations with 50+ data sources and thousands of tables, discoverability is a first-class
                  infrastructure concern.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Catalog Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Technology</th>
                        <th>Purpose</th>
                        <th>Scale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Store</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Stores table metadata, column descriptions, owners, tags, quality scores</td>
                        <td>~10M metadata records. Fits in single PostgreSQL instance with read replicas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                        <td>Full-text search over table names, column names, descriptions, tags</td>
                        <td>~10M documents. 3-node Elasticsearch cluster handles search QPS with sub-100ms latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Control</td>
                        <td>Apache Ranger / Lake Formation</td>
                        <td>Row-level and column-level access policies. GDPR/PII masking.</td>
                        <td>Policy evaluation at query time. Cached policies in application layer for sub-ms overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lineage Integration</td>
                        <td>OpenLineage API</td>
                        <td>Lineage graph embedded in catalog UI. Click a table to see upstream/downstream.</td>
                        <td>~5M lineage nodes, ~20M edges. Pre-computed graph traversals for common queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Scores</td>
                        <td>Custom scoring engine</td>
                        <td>Each dataset gets a quality score (0-100) based on completeness, freshness, accuracy, documentation</td>
                        <td>Scores recomputed daily. Displayed prominently in catalog to guide data selection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Metadata Collection
                </h3>
                <p>
                  Metadata is collected automatically from three sources, minimizing manual documentation burden:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Technical Metadata (Automated):</strong> Schema information, column types, partition
                    keys, row counts, data size, freshness timestamps. Crawlers scan Delta Lake tables, Kafka
                    topics, and database catalogs on a schedule and sync to the metadata store.
                  </li>
                  <li>
                    <strong>Operational Metadata (Automated):</strong> Query frequency (which tables are most
                    accessed), job dependencies (which Airflow DAGs read this table), data quality history
                    (failure rates over time). Collected from <TechTooltip techId="airflow">Airflow</TechTooltip>{' '}
                    logs, Spark query plans, and quality monitoring reports.
                  </li>
                  <li>
                    <strong>Business Metadata (Semi-Automated):</strong> Human-written descriptions, data
                    ownership, PII classification, business glossary terms. Augmented by ML-based suggestions:
                    the catalog uses NLP to suggest descriptions based on column names and sample values, and
                    classifies PII columns automatically using pattern detection.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Access Control Model
                </h3>
                <p>
                  Data access is governed by a three-tier model that balances security with productivity:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Access Level</th>
                        <th>Approval</th>
                        <th>Examples</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Open</td>
                        <td>Any authenticated employee</td>
                        <td>None required</td>
                        <td>Product analytics, aggregated metrics, public feature tables</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Restricted</td>
                        <td>Team-level access</td>
                        <td>Data owner approval</td>
                        <td>User-level behavioral data, A/B test results, financial data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Sensitive</td>
                        <td>Named individuals only</td>
                        <td>Security team + legal approval</td>
                        <td>PII (names, emails, addresses), payment data, health data</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Catalog ROI</strong>
                    <br />
                    Surveys consistently show that data scientists spend 30-40% of their time searching for and
                    understanding data. In a 100-person data team, that is 30-40 FTE-equivalents wasted on data
                    discovery. A well-implemented catalog reduces this to 10-15%, freeing 15-25 FTE-equivalents
                    for productive work. At $200K fully-loaded cost per data scientist, that is $3-5M/year in
                    recovered productivity. The catalog infrastructure costs $200-500K/year to operate.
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
                  The pipeline must scale horizontally across every layer. Here we detail the scaling strategy
                  for each component, including the specific bottlenecks that trigger scaling and the mechanisms
                  used.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Scaling Mechanism</th>
                        <th>Trigger</th>
                        <th>Ceiling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="kafka">Kafka</TechTooltip></td>
                        <td>Add partitions + brokers. Consumer groups auto-rebalance.</td>
                        <td>Consumer lag exceeds 1 minute or broker CPU above 70%</td>
                        <td>Practically unlimited. LinkedIn runs 7M+ partitions across 4000+ brokers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="spark">Spark</TechTooltip></td>
                        <td>Auto-scaling executor pool. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> dynamic allocation.</td>
                        <td>Job duration exceeds 2x expected time or pending tasks queue grows</td>
                        <td>Limited by cluster size. <TechTooltip techId="databricks">Databricks</TechTooltip> auto-scales to 1000+ nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="flink">Flink</TechTooltip></td>
                        <td>Reactive scaling: adjust parallelism based on backpressure metrics</td>
                        <td>Backpressure ratio above 50% sustained for 5 minutes</td>
                        <td>Task manager slots x cluster size. Checkpoint size increases with state — monitor carefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="redis">Redis</TechTooltip> (Online Store)</td>
                        <td>Redis Cluster: add shards. Hash slot rebalancing is automatic.</td>
                        <td>Memory usage above 75% or p99 latency above 5ms</td>
                        <td>~100 nodes per cluster. Beyond that, consider DynamoDB as overflow for cold features.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="s3">S3</TechTooltip> (Data Lake)</td>
                        <td>Infinite scaling (managed service). Partition design affects query performance.</td>
                        <td>Partition pruning inefficiency: queries scanning too many files</td>
                        <td>No storage ceiling. Optimize via Z-ordering, compaction, and partition evolution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="airflow">Airflow</TechTooltip></td>
                        <td>CeleryExecutor with auto-scaling workers. KubernetesExecutor for burst.</td>
                        <td>Task queue depth exceeds 100 or task start delay above 60 seconds</td>
                        <td>Airflow scheduler is single-threaded (bottleneck). At 1000+ DAGs, consider splitting into multiple Airflow instances.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Data Partitioning Strategy
                </h3>
                <p>
                  Effective partitioning is the single most impactful optimization for query performance on the
                  data lake. Poorly partitioned data causes full table scans on TB-scale tables; well-partitioned
                  data enables sub-second queries through partition pruning:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Time Partitioning:</strong> All fact tables are partitioned by date (daily granularity).
                    A query for "last 7 days" scans 7 partitions instead of the entire table. This reduces I/O
                    by 50-100x for time-bounded queries.
                  </li>
                  <li>
                    <strong>Entity Partitioning:</strong> Feature tables are additionally partitioned by entity
                    type (user, product, session). Point lookups read one partition file instead of scanning all.
                  </li>
                  <li>
                    <strong>Z-Ordering:</strong> Within partitions, data is Z-ordered (multi-dimensional clustering)
                    on frequently filtered columns. This co-locates related records physically on disk, enabling
                    data skipping at the file level. Delta Lake and Iceberg both support this.
                  </li>
                  <li>
                    <strong>Compaction:</strong> Streaming writes create many small files (1-10MB each). Small files
                    degrade read performance because each file has metadata overhead. A scheduled compaction job
                    (via <TechTooltip techId="airflow">Airflow</TechTooltip>) merges small files into optimal-size
                    files (128-256MB) every 6 hours.
                  </li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Scaling Budget</strong>
                    <br />
                    At 5TB/day ingestion, the total infrastructure cost is approximately $80-120K/month across
                    all components (compute, storage, managed services). This breaks down to: Kafka cluster ($8K),
                    Spark compute ($15K), Flink streaming ($10K), S3 storage ($25K), Redis online store ($12K),
                    orchestration and monitoring ($5K), and networking/data transfer ($10-15K). The largest cost
                    driver is S3 storage, which grows linearly with data retention. Storage tiering (moving data
                    older than 90 days to S3 Infrequent Access) saves 40% on storage costs.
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
                  Every distributed system has bottlenecks. The goal is not to eliminate them — that is
                  impossible — but to identify them before they cause outages and have mitigation strategies ready.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Symptom</th>
                        <th>Root Cause</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Streaming features are stale. Real-time inference uses outdated data.</td>
                        <td>Consumer processing slower than producer rate. Often caused by slow external calls in consumer logic.</td>
                        <td>Increase consumer parallelism (more partitions + consumers). Move slow operations to async processing. Monitor with consumer_lag metric in <TechTooltip techId="prometheus">Prometheus</TechTooltip>.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spark Shuffle Bottleneck</td>
                        <td>Batch jobs take 5x longer than expected. Executors run out of disk.</td>
                        <td>Large joins causing data shuffle across all executors. Skewed keys (one key has 1M rows).</td>
                        <td>Broadcast join for small tables. Salting technique for skewed keys. Increase executor disk. Pre-aggregate before joining.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Pressure</td>
                        <td>Feature serving latency increases from 1ms to 50ms+. Evictions start.</td>
                        <td>Online feature store exceeds Redis cluster memory. Feature proliferation without cleanup.</td>
                        <td>Feature TTL enforcement — features not accessed in 30 days are evicted. Feature importance scoring to prune unused features. Add Redis nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small Files Problem</td>
                        <td>Spark batch reads slow down progressively. S3 LIST operations become expensive.</td>
                        <td>Streaming writes create millions of small files (1-5MB each) instead of optimal 128MB files.</td>
                        <td>Scheduled compaction job every 6 hours. Delta Lake OPTIMIZE command. Auto-compaction in newer Delta Lake versions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Airflow Scheduler Overload</td>
                        <td>Tasks queued but not executing. DAG parsing takes minutes instead of seconds.</td>
                        <td>Too many DAGs (1000+) or complex DAG definitions with dynamic generation. Scheduler is single-threaded.</td>
                        <td>Split DAGs across multiple Airflow instances by domain. Simplify DAG definitions. Use Airflow 2.x with multiple schedulers. Consider Dagster for complex orchestration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema Evolution Cascade</td>
                        <td>Upstream schema change breaks 20+ downstream tables. Incident takes days to resolve.</td>
                        <td>Schema change in source database propagated without backward compatibility check.</td>
                        <td>Schema registry enforces backward compatibility. CDC connector validates schema before publishing. Impact analysis via lineage graph before any schema change.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Freshness Degradation</td>
                        <td>Model accuracy drops. Features served are hours old instead of minutes.</td>
                        <td>Batch pipeline delayed (upstream dependency failure). Streaming pipeline checkpointing too frequently.</td>
                        <td>Feature freshness SLA monitoring. Automatic fallback to last-known-good feature values. Circuit breaker on stale features — serve default values rather than old values.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring Dashboard</strong>
                    <br />
                    The pipeline health dashboard in <TechTooltip techId="grafana">Grafana</TechTooltip> tracks
                    four golden signals: (1) <strong>Throughput</strong> — records processed per minute by stage.
                    (2) <strong>Latency</strong> — end-to-end processing time per record (p50, p95, p99).
                    (3) <strong>Error Rate</strong> — validation failures, transformation errors, serving errors
                    as a percentage. (4) <strong>Saturation</strong> — Kafka consumer lag, Spark queue depth,
                    Redis memory utilization, S3 request rates. Alert thresholds are set at 70% saturation
                    to give the on-call team time to react before issues impact production.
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
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every architectural decision involves trade-offs. Here we make each trade-off explicit,
                  explain what we gain, what we sacrifice, and why the trade-off is worth it for this system.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Sacrifice</th>
                        <th>Why It Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lakehouse over Lambda</td>
                        <td>Single storage layer, unified batch/streaming, ACID transactions, time-travel</td>
                        <td>Vendor lock-in to Delta Lake/Iceberg ecosystem. Learning curve for the team.</td>
                        <td>Lambda architecture requires maintaining two codebases (batch + streaming) that inevitably diverge. The maintenance cost and skew risk of Lambda far outweigh the learning curve of a lakehouse. This is the modern industry consensus.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store with dual materialization</td>
                        <td>Training-serving consistency by construction. Single feature definition.</td>
                        <td>2x storage cost (offline + online). Materialization lag for online features. Infrastructure complexity.</td>
                        <td>Without the feature store, training-serving skew causes 60% of ML production incidents (per Google). The 2x storage cost ($15K/month) is trivial compared to the revenue impact of degraded model accuracy. The feature store is the single highest-ROI investment in the pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka over REST for ingestion</td>
                        <td>Durability, replay, decoupled producers/consumers, exactly-once semantics</td>
                        <td>Operational complexity (Zookeeper/KRaft, topic management). Latency added by serialization.</td>
                        <td>REST ingestion loses data if the receiver is down. At 167K msg/sec, even 1 minute of downtime loses 10M records. Kafka's persistent log makes data loss a non-event — consumers replay missed messages. The operational complexity is manageable with managed Kafka (Confluent, MSK).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spark + Flink over single engine</td>
                        <td>Optimal performance for each processing paradigm. Batch is 3-5x cheaper with Spark.</td>
                        <td>Two engines to operate, monitor, and staff. Potential for logic divergence between Spark and Flink transformations.</td>
                        <td>A single streaming engine (pure Kappa) works for simple pipelines but reprocessing 5TB of historical data through Flink is 3-5x more expensive than Spark. The cost savings at scale ($30K+/month) justify the operational overhead. Feature definitions shared via the feature store mitigate divergence risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delta Lake over raw Parquet</td>
                        <td>ACID transactions, time-travel, schema enforcement, small file compaction</td>
                        <td>Write latency overhead (transaction log sync). Vendor ecosystem considerations.</td>
                        <td>Raw Parquet on S3 has no atomicity — a failed write leaves partial data that silently corrupts downstream reads. At 5TB/day, write failures are not rare — they happen daily. Delta Lake's transaction log makes writes atomic. The 5-10% latency overhead is insignificant compared to the data integrity guarantee.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Great Expectations over custom validation</td>
                        <td>Declarative rules, community-maintained expectations, built-in reporting</td>
                        <td>Framework overhead. Limited flexibility for truly custom checks. Python runtime dependency.</td>
                        <td>Custom validation scripts across 50+ sources means 50+ bespoke implementations, each with different error handling and reporting. Great Expectations standardizes the interface: every source has an expectation suite, every run produces a validation report, every failure follows the same quarantine workflow. Consistency at scale matters more than flexibility for edge cases.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Complexity Tax</strong>
                    <br />
                    This architecture has 10+ major components (Kafka, Spark, Flink, Delta Lake, Redis, Airflow,
                    Great Expectations, Feature Store, Schema Registry, Lineage Tracker). Each adds operational
                    burden. For a team of fewer than 5 data engineers, this is over-engineered. The right approach
                    is to start with a simpler stack (e.g., just Airflow + Spark + Delta Lake) and add components
                    as specific pain points emerge. The architecture described here is for a mature organization
                    processing 5TB+/day with 20+ data engineers and ML engineers.
                    <br /><br />
                    <strong>Start simple. Add complexity only when the constraint demands it.</strong> If you
                    do not have a training-serving skew problem yet, you do not need a feature store. If all your
                    data is batch, you do not need Flink. If you have 3 data sources, you do not need a data
                    catalog. The architecture is a target state, not a day-one deployment.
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
                  <li><span>1.</span>"Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics" - Databricks Research (CIDR 2021)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O Reilly) - Chapters 10-12 on batch and stream processing</li>
                  <li><span>3.</span>"Feast: Feature Store for Machine Learning" - Feast Documentation and Architecture Guide</li>
                  <li><span>4.</span>"Delta Lake: High-Performance ACID Table Storage over Cloud Object Stores" - Databricks (VLDB 2020)</li>
                  <li><span>5.</span>"Monitoring Machine Learning Models in Production" - Google AI (patterns for detecting training-serving skew)</li>
                  <li><span>6.</span>"The Data Engineering Cookbook" - Andreas Kretz - Practical patterns for building data pipelines</li>
                  <li><span>7.</span>"Great Expectations: Always Know What to Expect From Your Data" - Official Documentation</li>
                  <li><span>8.</span>"Apache Flink: Stream and Batch Processing in a Single Engine" - Flink Architecture Papers</li>
                  <li><span>9.</span>"OpenLineage: An Open Standard for Data Lineage" - OpenLineage Specification</li>
                  <li><span>10.</span>"Building a Feature Store" - Uber Engineering Blog (Michelangelo) - Real-world feature store architecture at scale</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'spark', name: 'Apache Spark', icon: '⚡' },
                    { id: 'flink', name: 'Apache Flink', icon: '🔄' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌬️' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'databricks', name: 'Databricks', icon: '🧱' },
                    { id: 'snowflake', name: 'Snowflake', icon: '❄️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          →
                        </span>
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

export default AIDataPipeline;
