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
  { id: 'feature-registry', label: 'Feature Registry & Discovery' },
  { id: 'offline-computation', label: 'Offline Feature Computation' },
  { id: 'online-serving', label: 'Online Feature Serving' },
  { id: 'feature-consistency', label: 'Feature Consistency' },
  { id: 'realtime-engineering', label: 'Real-Time Feature Engineering' },
  { id: 'monitoring', label: 'Feature Monitoring & Data Quality' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MLFeaturePlatform() {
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
            <h1 className="problem-detail__title">Design an ML Feature Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #63</span>
              <span className="problem-detail__meta-item">55 min read</span>
              <span className="problem-detail__meta-item">Uber, LinkedIn, Airbnb, Spotify, Stripe</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Data Engineering</span>
              <span className="tag tag--caching">Database</span>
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
                    <span className="summary-box__item-value">Design a centralized platform for computing, storing, serving, and discovering ML features at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K+ features, sub-10ms online serving, 100+ ML models consuming features</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Training-serving skew, point-in-time correctness, low-latency serving, feature discovery</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Spark, Flink, Redis, S3, Kafka, PostgreSQL, Airflow, Prometheus</span>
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
                  An ML Feature Platform (often called a Feature Store) is the central infrastructure that manages
                  the lifecycle of features used by machine learning models. Features are the transformed, enriched
                  signals derived from raw data that ML models consume for training and inference. Think of it as
                  the <strong>data warehouse specifically optimized for machine learning</strong>.
                </p>
                <p>
                  At companies like Uber (Michelangelo), LinkedIn (Feathr), Airbnb (Zipline), and Spotify,
                  the feature platform is one of the most critical pieces of ML infrastructure. Without it,
                  data scientists spend <strong>60-80% of their time</strong> on feature engineering plumbing
                  instead of building models. Worse, without centralized feature management, the same feature
                  gets recomputed independently by dozens of teams, wasting millions in compute costs.
                </p>
                <p>
                  The core challenge is deceptively simple: <strong>ensure that the exact same feature values
                  used during model training are available during real-time inference, with sub-10ms latency,
                  at massive scale</strong>. This requirement — called training-serving consistency — is the
                  fundamental problem that drives the entire architecture.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This is an increasingly popular interview question at ML-heavy companies. The interviewer
                    is testing whether you understand the unique challenges of ML systems: data consistency
                    across training and serving, point-in-time correctness, and the dual-compute paradigm
                    (batch for training, real-time for inference). Do not treat this as a generic data platform problem.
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
                  mental model that drives the design of an ML Feature Platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the ML Feature Lifecycle
                </h3>
                <p>
                  Before thinking about infrastructure, ask: <strong>what does a feature go through
                  from creation to consumption?</strong> A feature in an ML system has a lifecycle with
                  distinct phases, and each phase has fundamentally different requirements:
                </p>
                <ul className="inline-list">
                  <li><strong>Definition:</strong> A data scientist defines a feature transformation (e.g., &quot;average order value over 30 days&quot;).</li>
                  <li><strong>Computation:</strong> The transformation runs on raw data, producing feature values. This can be batch (nightly Spark job) or streaming (real-time Flink pipeline).</li>
                  <li><strong>Storage:</strong> Computed values are stored for both historical access (training) and real-time access (inference).</li>
                  <li><strong>Serving:</strong> When a model makes a prediction, it fetches feature values with sub-10ms latency.</li>
                  <li><strong>Monitoring:</strong> Feature distributions are tracked for drift, staleness, and quality degradation.</li>
                </ul>
                <p>
                  This lifecycle reveals a critical insight: <strong>training and serving have contradictory
                  requirements</strong>. Training needs historical, point-in-time correct data in bulk (throughput-optimized).
                  Serving needs the latest values for a single entity with minimal latency (latency-optimized).
                  No single storage system excels at both. This tension drives the dual-store architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you articulate the training-serving duality as the fundamental
                    design driver, they know you have real-world ML infrastructure experience. Most candidates
                    jump to &quot;use Redis for serving&quot; without explaining why two separate storage systems are necessary.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of the feature platform are equally difficult. We rank sub-problems
                  by complexity to know where to invest our design effort:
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
                        <td>If the feature values during training differ from serving by even 1%, model accuracy degrades silently. Detecting and preventing skew requires end-to-end consistency guarantees across two fundamentally different compute paths.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Point-in-Time Correctness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Training data must reflect what was known at prediction time — not the future. Using a feature value computed after the label event constitutes data leakage, causing models to perform well in training but fail in production.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Latency Serving</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>ML models in real-time systems (ad ranking, fraud detection) need 50+ features fetched in under 10ms. Each additional millisecond of feature serving latency directly reduces revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Features</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Some features require streaming computation (e.g., &quot;number of transactions in the last 5 minutes&quot;). This requires a streaming pipeline that is both fast and exactly-once correct.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Discovery</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>With 10K+ features, data scientists need to find, understand, and trust existing features before creating new ones. This is a metadata and search problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Monitoring</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Feature distributions shift over time (concept drift). Detecting when a feature has degraded before it silently corrupts model predictions requires statistical monitoring at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Training-serving consistency is the hardest problem. This is where
                  60% of the design effort should go. An interviewer will spend most time probing how you guarantee
                  that training and serving use identical feature values.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force
                  our architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Sub-10ms feature serving p99</strong> — This rules out any disk-based storage for
                    the online serving path. Only in-memory stores like Redis or DynamoDB DAX can meet this.
                    Network round-trips to multiple stores must be parallelized.
                  </li>
                  <li>
                    <strong>10K+ unique features</strong> — At this scale, without a registry and discovery
                    system, data scientists will unknowingly recreate existing features. A metadata catalog
                    is not optional — it is an economic necessity.
                  </li>
                  <li>
                    <strong>100+ models consuming features concurrently</strong> — Feature serving must handle
                    high fan-out reads. A single model request may fetch 50-200 features. With 10K QPS across
                    all models, that is 500K-2M individual feature lookups per second.
                  </li>
                  <li>
                    <strong>Petabytes of historical feature data</strong> — Training requires months or years
                    of historical features. This must live in cheap, columnar storage like S3 with Parquet files,
                    not in expensive in-memory stores.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Dual-Store Principle</strong>
                    The fundamental architectural pattern emerges from these constraints: a feature platform
                    requires two storage tiers. An <strong>offline store</strong> (S3/Hive) optimized for
                    bulk reads during training, and an <strong>online store</strong> (Redis/DynamoDB) optimized
                    for low-latency point lookups during inference. The platform must keep both stores consistent.
                    This is the single most important insight to convey in an interview.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  The feature platform architecture is uniquely shaped by the ML lifecycle. We evaluate
                  three broad approaches:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ad-hoc Scripts per Team</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Each team writes its own feature pipelines. Results in duplicated compute (same feature computed 10 different ways), no consistency guarantees between training and serving, and no discoverability. This is the &quot;before&quot; state at most companies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Data Warehouse</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>A data warehouse (Snowflake, BigQuery) can store features but cannot serve them at sub-10ms latency. It solves the offline training problem but not the online serving problem. You still need a separate serving layer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedicated Feature Platform</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>A purpose-built system with dual stores, unified computation, a metadata registry, and monitoring. It addresses every lifecycle phase: define, compute, store, serve, and monitor. This is what Uber, LinkedIn, and Airbnb built after outgrowing the other approaches.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The design process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the dual-pipeline architecture: batch computation feeds the offline store, streaming computation feeds the online store, and a registry ties everything together. This gives the interviewer the mental map.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into training-serving consistency. How does the same feature definition produce identical values in both batch and streaming pipelines? How do we detect and alert on skew?',
                    },
                    {
                      title: 'Feature Registry & Metadata',
                      desc: 'Define the schema for feature metadata: owner, description, data type, freshness SLA, lineage, dependencies. This is the contract that enables discovery and governance.',
                    },
                    {
                      title: 'API Design for Feature Serving',
                      desc: 'Define the contract for real-time feature retrieval. Batch feature requests, key-based lookups, and the SDK interface that ML engineers use in training and serving code.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the Redis cluster have enough memory for all online features? Does the Spark cluster have enough capacity for nightly batch jobs? Does the Flink cluster handle the streaming throughput? Numbers catch wishful thinking.',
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
                    Many candidates describe a feature platform as &quot;just a database for features.&quot; This misses
                    the core complexity: the computation layer, consistency guarantees, and monitoring are where
                    the real engineering challenges lie. The storage is the easy part.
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
                      <li>Data scientists can define features with transformation logic and metadata</li>
                      <li>Features can be computed via batch (Spark) or streaming (Flink) pipelines</li>
                      <li>Features are stored in both offline (historical) and online (low-latency) stores</li>
                      <li>ML models can fetch feature vectors in real-time with sub-10ms latency</li>
                      <li>Training pipelines can retrieve point-in-time correct historical features</li>
                      <li>A feature registry enables search, discovery, and documentation of all features</li>
                      <li>Feature lineage tracks data sources, transformations, and downstream consumers</li>
                      <li>Feature versioning supports schema evolution without breaking existing consumers</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Online feature serving p99 latency under 10ms</li>
                      <li>High availability for online serving (99.99% uptime)</li>
                      <li>Support for 10,000+ unique features across the organization</li>
                      <li>Batch computation must complete within nightly SLA windows (4-6 hours)</li>
                      <li>Streaming features must be available within seconds of the source event</li>
                      <li>Training-serving skew must be below 0.1% for critical features</li>
                      <li>Horizontal scalability for both computation and serving tiers</li>
                      <li>Feature data must be durable — no data loss for offline store</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;Sub-10ms online serving&quot;</strong> — This single constraint eliminates any
                    disk-based database for the online serving path. Even SSDs add 0.1-1ms per read, and
                    with 50+ features per request, disk I/O alone would exceed the budget. Only in-memory
                    stores (Redis, Memcached) or purpose-built caches can meet this requirement.
                    <br /><br />
                    <strong>&quot;Training-serving skew below 0.1%&quot;</strong> — This means the offline and online
                    computation pipelines must produce mathematically identical results. Even subtle differences
                    like floating-point precision between Python (training) and Java (serving) can cause skew.
                    The solution: use a single feature definition that generates both batch and streaming code.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core feature platform: feature registry, batch/streaming
                    computation, dual-store architecture, and online serving. We will not cover model training
                    infrastructure, experiment tracking, or model serving in detail, but will note how they
                    integrate with the feature platform.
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
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Unique Features</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;10ms</div>
                    <div className="estimation-card__label">Serving p99</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2M+</div>
                    <div className="estimation-card__label">Feature Lookups/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100+</div>
                    <div className="estimation-card__label">ML Models Served</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Feature Lookups</td>
                        <td>10K model QPS x 100 features/request</td>
                        <td><code>~1M-2M/sec</code></td>
                        <td>Single Redis instance handles ~100K ops/sec. Need a Redis cluster with 20+ shards for headroom.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Store Size</td>
                        <td>500M entities x 200 features x 50B avg</td>
                        <td><code>~5 TB</code></td>
                        <td>Exceeds single-node Redis memory. Requires sharded Redis cluster or DynamoDB. Hot features cached in L1 Redis, warm in L2.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Store Size</td>
                        <td>10K features x 500M entities x 365 days x 50B</td>
                        <td><code>~900 TB/year</code></td>
                        <td>Must use columnar storage on S3 (Parquet). Partitioned by feature group and date for efficient time-range scans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Computation</td>
                        <td>5K batch features x 500M entities x daily</td>
                        <td><code>~2.5T rows/day</code></td>
                        <td>Requires a Spark cluster with 500+ cores. Must complete within 4-6 hour SLA window. Parallelized by feature group.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Throughput</td>
                        <td>100K events/sec x 50 streaming features</td>
                        <td><code>~5M computations/sec</code></td>
                        <td>Requires Flink cluster with 100+ task slots. Exactly-once semantics via Flink checkpointing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Reads</td>
                        <td>50 training jobs/day x 100M rows x 200 features</td>
                        <td><code>~1 PB/day scanned</code></td>
                        <td>S3 with Parquet provides efficient columnar reads — only scan requested feature columns, not entire rows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Registry Metadata</td>
                        <td>10K features x 5KB metadata each</td>
                        <td><code>~50 MB</code></td>
                        <td>Easily fits in PostgreSQL. Not a scale challenge — the value is in the schema design and search capabilities.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Computation Cost Dominates</strong>
                    The most expensive part of a feature platform is not storage or serving — it is
                    computation. Running 5K Spark jobs nightly on 500M entities costs $10K-50K/day in
                    cloud compute. This is why feature reuse (via the registry) and incremental computation
                    (only recompute changed entities) are business-critical optimizations, not nice-to-haves.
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
                      title: 'Why a Feature Registry?',
                      desc: 'Constraint: 10K+ features across 50+ teams, with no visibility into what exists. Without a registry, a data scientist needing "user_average_order_value_30d" has no way to know if it already exists. They build it from scratch, adding a 6th redundant pipeline for the same feature. The registry is a metadata catalog: feature name, owner, description, schema, freshness SLA, data lineage, and consumer list. It turns feature engineering from a solo activity into a collaborative one.',
                    },
                    {
                      title: 'Why Dual Storage (Online + Offline)?',
                      desc: 'Constraint: Training needs to scan 100M rows across 200 features (throughput-optimized, columnar format). Serving needs 50 features for one entity in <10ms (latency-optimized, key-value format). No single storage system optimizes for both. S3 with Parquet files gives training 100+ MB/s scan throughput. Redis gives serving <1ms point lookups. The platform must write to both stores from the same computation pipeline to ensure consistency.',
                    },
                    {
                      title: 'Why Spark for Batch Computation?',
                      desc: 'Constraint: 2.5 trillion rows/day of feature computation. This is a distributed data processing problem that requires parallelism across hundreds of cores, fault tolerance (jobs that take hours must survive node failures), and integration with data lake formats (Parquet, Hive). Spark is the industry standard for exactly this workload. It natively reads from S3, processes data in-memory across a cluster, and writes partitioned Parquet output.',
                    },
                    {
                      title: 'Why Flink for Streaming Features?',
                      desc: 'Constraint: Some features must reflect events that happened seconds ago (e.g., "transaction count in last 5 minutes" for fraud detection). Batch jobs running nightly cannot provide this freshness. Flink provides exactly-once stream processing with event-time windowing — critical for features that depend on time windows. Unlike Spark Streaming (micro-batch), Flink processes events individually with true low-latency.',
                    },
                    {
                      title: 'Why Redis for Online Serving?',
                      desc: 'Constraint: 2M feature lookups/sec at <10ms p99. Redis handles 100K+ ops/sec per node with sub-millisecond latency. A cluster of 20-30 Redis nodes provides the throughput and memory needed. The trade-off is cost (RAM at $5/GB/month vs S3 at $0.023/GB/month), but the latency requirement makes it non-negotiable. We minimize Redis memory usage by only storing the latest feature values, not history.',
                    },
                    {
                      title: 'Why Kafka as the Event Backbone?',
                      desc: 'Constraint: Multiple systems need to react to feature updates (online store, offline store, monitoring, downstream services). If the batch pipeline wrote directly to Redis and S3, adding a new consumer (e.g., monitoring) would require modifying the pipeline. Kafka decouples producers from consumers. Feature updates are published to Kafka topics, and each consumer reads independently. Kafka also provides replay capability — if a new consumer is added, it can process historical feature updates.',
                    },
                    {
                      title: 'Why Airflow for Orchestration?',
                      desc: 'Constraint: 5K+ batch feature jobs with complex dependencies (feature B depends on feature A being computed first). These jobs must run on schedule, retry on failure, and alert on SLA violations. Airflow is a DAG-based workflow orchestrator designed for exactly this: define dependencies between jobs, schedule them, monitor execution, and handle retries with backoff. Without it, we would need custom cron jobs with no dependency management.',
                    },
                    {
                      title: 'Why PostgreSQL for the Registry?',
                      desc: 'Constraint: Feature metadata requires ACID transactions (feature registration must be atomic), complex queries (search by owner, data source, tag), and relational integrity (foreign keys for lineage). The dataset is small (~50MB). PostgreSQL handles all of this perfectly. Using a NoSQL store for metadata would sacrifice query flexibility for throughput we do not need.',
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
                    Notice that we did not start with &quot;use Spark and Redis.&quot; We started with constraints
                    (latency, throughput, consistency) and derived the technology choices. Every component
                    exists because a specific requirement demands it. In an interview, the justification IS
                    the answer.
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows a <strong>dual-pipeline architecture</strong> with a centralized registry. Data flows
                  from sources through batch and streaming pipelines into dual stores, with a unified
                  serving layer fronting the online store.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowheadGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowheadOrange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowheadPurple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a78bfa" />
                      </marker>
                      <linearGradient id="batchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="streamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="storeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">ML Feature Platform — High-Level Architecture</text>

                    {/* Data Sources Layer */}
                    <rect x="30" y="50" width="200" height="120" rx="10" fill="rgba(99, 102, 241, 0.1)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="130" y="72" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">DATA SOURCES</text>
                    <rect x="50" y="82" width="160" height="24" rx="4" fill="rgba(99, 102, 241, 0.15)" />
                    <text x="130" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="10">Databases (OLTP)</text>
                    <rect x="50" y="110" width="160" height="24" rx="4" fill="rgba(99, 102, 241, 0.15)" />
                    <text x="130" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10">Event Streams (Kafka)</text>
                    <rect x="50" y="138" width="160" height="24" rx="4" fill="rgba(99, 102, 241, 0.15)" />
                    <text x="130" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="10">Data Lake (S3/Hive)</text>

                    {/* Batch Pipeline */}
                    <rect x="290" y="50" width="230" height="100" rx="10" fill="url(#batchGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="405" y="72" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">BATCH PIPELINE</text>
                    <rect x="310" y="82" width="190" height="24" rx="4" fill="rgba(59, 130, 246, 0.2)" />
                    <text x="405" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="10">Apache Spark Jobs</text>
                    <rect x="310" y="110" width="190" height="24" rx="4" fill="rgba(59, 130, 246, 0.2)" />
                    <text x="405" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10">Airflow Orchestration</text>

                    {/* Stream Pipeline */}
                    <rect x="290" y="175" width="230" height="100" rx="10" fill="url(#streamGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="405" y="197" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">STREAM PIPELINE</text>
                    <rect x="310" y="207" width="190" height="24" rx="4" fill="rgba(16, 185, 129, 0.2)" />
                    <text x="405" y="223" textAnchor="middle" fill="#e2e8f0" fontSize="10">Apache Flink Jobs</text>
                    <rect x="310" y="235" width="190" height="24" rx="4" fill="rgba(16, 185, 129, 0.2)" />
                    <text x="405" y="251" textAnchor="middle" fill="#e2e8f0" fontSize="10">Windowed Aggregations</text>

                    {/* Feature Store - Online */}
                    <rect x="590" y="50" width="220" height="100" rx="10" fill="url(#storeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="700" y="72" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">ONLINE STORE</text>
                    <rect x="610" y="82" width="180" height="24" rx="4" fill="rgba(245, 158, 11, 0.2)" />
                    <text x="700" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="10">Redis Cluster (Latest)</text>
                    <rect x="610" y="110" width="180" height="24" rx="4" fill="rgba(245, 158, 11, 0.2)" />
                    <text x="700" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10">DynamoDB (Overflow)</text>

                    {/* Feature Store - Offline */}
                    <rect x="590" y="175" width="220" height="100" rx="10" fill="rgba(139, 92, 246, 0.1)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="700" y="197" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">OFFLINE STORE</text>
                    <rect x="610" y="207" width="180" height="24" rx="4" fill="rgba(139, 92, 246, 0.15)" />
                    <text x="700" y="223" textAnchor="middle" fill="#e2e8f0" fontSize="10">S3 + Parquet Files</text>
                    <rect x="610" y="235" width="180" height="24" rx="4" fill="rgba(139, 92, 246, 0.15)" />
                    <text x="700" y="251" textAnchor="middle" fill="#e2e8f0" fontSize="10">Hive Metastore</text>

                    {/* Feature Registry */}
                    <rect x="380" y="320" width="340" height="90" rx="10" fill="rgba(236, 72, 153, 0.1)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="550" y="342" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">FEATURE REGISTRY</text>
                    <rect x="400" y="352" width="130" height="24" rx="4" fill="rgba(236, 72, 153, 0.15)" />
                    <text x="465" y="368" textAnchor="middle" fill="#e2e8f0" fontSize="10">PostgreSQL Metadata</text>
                    <rect x="545" y="352" width="155" height="24" rx="4" fill="rgba(236, 72, 153, 0.15)" />
                    <text x="622" y="368" textAnchor="middle" fill="#e2e8f0" fontSize="10">Elasticsearch Discovery</text>
                    <rect x="400" y="380" width="300" height="20" rx="4" fill="rgba(236, 72, 153, 0.1)" />
                    <text x="550" y="394" textAnchor="middle" fill="#f9a8d4" fontSize="9">Schema | Lineage | Versioning | Ownership | SLAs</text>

                    {/* ML Consumers */}
                    <rect x="870" y="50" width="200" height="120" rx="10" fill="rgba(34, 211, 238, 0.1)" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="970" y="72" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">ML CONSUMERS</text>
                    <rect x="890" y="82" width="160" height="24" rx="4" fill="rgba(34, 211, 238, 0.15)" />
                    <text x="970" y="98" textAnchor="middle" fill="#e2e8f0" fontSize="10">Real-Time Inference</text>
                    <rect x="890" y="110" width="160" height="24" rx="4" fill="rgba(34, 211, 238, 0.15)" />
                    <text x="970" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10">Model Training (Spark)</text>
                    <rect x="890" y="138" width="160" height="24" rx="4" fill="rgba(34, 211, 238, 0.15)" />
                    <text x="970" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="10">Offline Analysis</text>

                    {/* Monitoring Layer */}
                    <rect x="30" y="450" width="1040" height="80" rx="10" fill="rgba(239, 68, 68, 0.08)" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="550" y="472" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">MONITORING & DATA QUALITY</text>
                    <rect x="60" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="135" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Prometheus Metrics</text>
                    <rect x="230" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="305" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Grafana Dashboards</text>
                    <rect x="400" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="475" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Drift Detection</text>
                    <rect x="570" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="645" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Skew Validation</text>
                    <rect x="740" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="815" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Freshness Alerts</text>
                    <rect x="910" y="482" width="150" height="24" rx="4" fill="rgba(239, 68, 68, 0.12)" />
                    <text x="985" y="498" textAnchor="middle" fill="#e2e8f0" fontSize="10">Quality Scores</text>

                    {/* Versioning Layer */}
                    <rect x="30" y="555" width="1040" height="50" rx="10" fill="rgba(99, 102, 241, 0.06)" stroke="#6366f1" strokeWidth="1" strokeDasharray="4 2" />
                    <text x="550" y="585" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">VERSIONING: Feature Definitions v1/v2/v3 | Schema Evolution | Backward Compatibility | Rollback Support</text>

                    {/* Arrows: Data Sources → Batch Pipeline */}
                    <line x1="230" y1="90" x2="288" y2="90" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrows: Data Sources → Stream Pipeline */}
                    <line x1="230" y1="140" x2="260" y2="140" stroke="#10b981" strokeWidth="2" />
                    <line x1="260" y1="140" x2="260" y2="220" stroke="#10b981" strokeWidth="2" />
                    <line x1="260" y1="220" x2="288" y2="220" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowheadGreen)" />

                    {/* Arrows: Batch Pipeline → Online Store */}
                    <line x1="520" y1="90" x2="588" y2="90" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowheadOrange)" />

                    {/* Arrows: Batch Pipeline → Offline Store */}
                    <line x1="520" y1="120" x2="555" y2="120" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="555" y1="120" x2="555" y2="220" stroke="#8b5cf6" strokeWidth="2" />
                    <line x1="555" y1="220" x2="588" y2="220" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowheadPurple)" />

                    {/* Arrows: Stream Pipeline → Online Store */}
                    <line x1="520" y1="210" x2="555" y2="210" stroke="#f59e0b" strokeWidth="2" />
                    <line x1="555" y1="210" x2="555" y2="120" stroke="#f59e0b" strokeWidth="2" />
                    <line x1="555" y1="120" x2="555" y2="90" stroke="#f59e0b" strokeWidth="1.5" />

                    {/* Arrows: Stream Pipeline → Offline Store */}
                    <line x1="520" y1="240" x2="588" y2="240" stroke="#8b5cf6" strokeWidth="2" markerEnd="url(#arrowheadPurple)" />

                    {/* Arrows: Online Store → ML Consumers */}
                    <line x1="810" y1="95" x2="868" y2="95" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrows: Offline Store → ML Consumers (Training) */}
                    <line x1="810" y1="220" x2="840" y2="220" stroke="#22d3ee" strokeWidth="2" />
                    <line x1="840" y1="220" x2="840" y2="130" stroke="#22d3ee" strokeWidth="2" />
                    <line x1="840" y1="130" x2="868" y2="130" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrows: Registry connections (dashed) */}
                    <line x1="550" y1="320" x2="550" y2="280" stroke="#ec4899" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="550" y1="280" x2="405" y2="155" stroke="#ec4899" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="550" y1="280" x2="700" y2="155" stroke="#ec4899" strokeWidth="1" strokeDasharray="4 3" />

                    {/* Monitoring arrows (dashed) */}
                    <line x1="550" y1="410" x2="550" y2="448" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="700" y1="275" x2="700" y2="448" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />

                    {/* Legend */}
                    <rect x="30" y="630" width="1040" height="70" rx="8" fill="rgba(30, 41, 59, 0.5)" />
                    <text x="60" y="655" fill="#94a3b8" fontSize="10" fontWeight="600">LEGEND:</text>
                    <line x1="120" y1="652" x2="155" y2="652" stroke="#3b82f6" strokeWidth="2" />
                    <text x="162" y="655" fill="#93c5fd" fontSize="10">Batch Flow</text>
                    <line x1="240" y1="652" x2="275" y2="652" stroke="#10b981" strokeWidth="2" />
                    <text x="282" y="655" fill="#6ee7b7" fontSize="10">Stream Flow</text>
                    <line x1="370" y1="652" x2="405" y2="652" stroke="#f59e0b" strokeWidth="2" />
                    <text x="412" y="655" fill="#fcd34d" fontSize="10">Online Write</text>
                    <line x1="500" y1="652" x2="535" y2="652" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="542" y="655" fill="#c4b5fd" fontSize="10">Offline Write</text>
                    <line x1="630" y1="652" x2="665" y2="652" stroke="#22d3ee" strokeWidth="2" />
                    <text x="672" y="655" fill="#67e8f9" fontSize="10">Serving</text>
                    <line x1="730" y1="652" x2="765" y2="652" stroke="#ec4899" strokeWidth="1" strokeDasharray="4 3" />
                    <text x="772" y="655" fill="#f9a8d4" fontSize="10">Registry Link</text>
                    <line x1="870" y1="652" x2="905" y2="652" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />
                    <text x="912" y="655" fill="#fca5a5" fontSize="10">Monitoring</text>
                    <text x="60" y="685" fill="#64748b" fontSize="9">Batch: Spark + Airflow | Stream: Flink | Online: Redis + DynamoDB | Offline: S3 + Hive | Registry: PostgreSQL + Elasticsearch | Monitoring: Prometheus + Grafana</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Data Sources Layer',
                      desc: 'Raw data originates from three primary sources: transactional databases (user profiles, orders, transactions), event streams via Kafka (clicks, page views, real-time activity), and the data lake on S3 (historical aggregates, third-party data). The feature platform does not own this data — it consumes it. This separation ensures the feature platform cannot corrupt source data.',
                    },
                    {
                      title: 'Computation Layer (Batch + Stream)',
                      desc: 'Two parallel pipelines process raw data into features. The batch pipeline (Spark + Airflow) runs nightly, computing features that tolerate hours-old data (user lifetime value, 30-day averages). The streaming pipeline (Flink) processes events in real-time, computing features that require freshness (transaction count in last 5 minutes, session duration). Why two pipelines? Because batch is 10x cheaper per row than streaming, so we only use streaming where freshness is critical.',
                    },
                    {
                      title: 'Feature Store Layer (Online + Offline)',
                      desc: 'Computed features are written to two stores simultaneously. The online store (Redis cluster) holds the latest value of each feature for each entity, optimized for low-latency point lookups. The offline store (S3 + Parquet) holds the complete history of all feature values, partitioned by date and feature group, optimized for bulk columnar reads. The online store serves inference; the offline store serves training.',
                    },
                    {
                      title: 'Feature Registry Layer',
                      desc: 'The metadata catalog (PostgreSQL + Elasticsearch) that ties everything together. It stores feature definitions, schemas, ownership, lineage, freshness SLAs, and quality metrics. Elasticsearch provides full-text search and discovery. The registry is the "source of truth" for what features exist, who owns them, and how they are computed. Without it, the platform is a collection of disconnected pipelines.',
                    },
                    {
                      title: 'Consumer Layer (Training + Inference)',
                      desc: 'ML models consume features through two paths. Training pipelines read from the offline store via Spark, constructing point-in-time correct training datasets. Inference services read from the online store via a low-latency gRPC API, fetching the latest feature values for real-time predictions. The SDK abstracts both paths — the same feature definition is used in training and serving code.',
                    },
                    {
                      title: 'Monitoring Layer',
                      desc: 'A cross-cutting concern that observes every other layer. Prometheus collects metrics (serving latency, feature freshness, computation job success rates). Custom jobs compute statistical metrics (feature distribution drift, training-serving skew). Grafana dashboards visualize health. Alerts fire when features are stale, drifting, or exhibiting skew beyond thresholds.',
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

          {/* ============ FEATURE REGISTRY & DISCOVERY ============ */}
          <section id="feature-registry">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📖</span>
                  Feature Registry & Discovery
                </h2>
                <p>
                  The feature registry is the <strong>metadata backbone</strong> of the entire platform. Without it,
                  a feature platform is just a collection of disconnected pipelines. The registry answers three
                  fundamental questions: &quot;What features exist?&quot; &quot;Can I trust this feature?&quot; and
                  &quot;How was this feature computed?&quot;
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Metadata Schema
                </h3>
                <p>
                  Every feature registered in the platform carries rich metadata stored in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>. This metadata is not
                  documentation for its own sake — each field serves a specific operational purpose:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metadata Field</th>
                        <th>Example</th>
                        <th>Why It Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Name</td>
                        <td><code>user_avg_order_value_30d</code></td>
                        <td>Unique identifier. Naming convention enforced (entity_metric_window) for discoverability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Entity Type</td>
                        <td><code>user</code></td>
                        <td>Defines the primary key for feature lookup (user_id, item_id, session_id). Determines sharding strategy in online store.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Value Type</td>
                        <td><code>FLOAT64</code></td>
                        <td>Enforces type safety. Prevents a model from consuming a feature that changed from float to string.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Owner</td>
                        <td><code>fraud-team</code></td>
                        <td>Accountability. When a feature breaks, the on-call engineer knows who to contact. Also used for access control.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness SLA</td>
                        <td><code>24h (batch), 30s (stream)</code></td>
                        <td>Monitoring threshold. If a batch feature is older than 24h, an alert fires. Consumers know when to expect updates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Source</td>
                        <td><code>orders_table, clickstream_kafka</code></td>
                        <td>Lineage root. If the source table schema changes, the platform identifies all downstream features affected.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transformation SQL/DSL</td>
                        <td><code>AVG(order_value) OVER 30d</code></td>
                        <td>The actual computation logic. Used to generate both Spark (batch) and Flink (streaming) code from one definition.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consumers</td>
                        <td><code>[fraud_model_v3, ranking_model_v2]</code></td>
                        <td>Impact analysis. Before deprecating a feature, the platform knows which models will break.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Score</td>
                        <td><code>0.94</code></td>
                        <td>Composite metric: completeness (% non-null), freshness, drift score. Data scientists use this to decide if a feature is trustworthy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Lineage
                </h3>
                <p>
                  Lineage tracks the complete data flow from raw source to computed feature to consuming model.
                  This is not a documentation exercise — lineage serves critical operational needs:
                </p>
                <ul className="inline-list">
                  <li><strong>Impact analysis:</strong> When the <code>orders</code> table schema changes, lineage instantly identifies all 47 features and 12 models affected.</li>
                  <li><strong>Root cause analysis:</strong> When a model's accuracy drops, lineage traces backward from model to feature to source data, pinpointing where the issue originated.</li>
                  <li><strong>Compliance:</strong> Regulations (GDPR, CCPA) require knowing which ML models use personal data. Lineage provides this audit trail automatically.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Discovery via Search
                </h3>
                <p>
                  With 10K+ features, data scientists need powerful search. The registry uses{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> to index feature metadata,
                  enabling queries like: &quot;Find all user-level features related to purchase behavior, owned by
                  the fraud team, with freshness under 1 hour.&quot; Features are indexed by name, description,
                  entity type, owner, tags, and data source. Full-text search with faceted filtering ensures
                  discovery takes seconds, not days.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Feature Definition (YAML DSL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`feature:
  name: user_avg_order_value_30d
  entity: user
  value_type: FLOAT64
  description: "Average order value for a user over the last 30 days"
  owner: fraud-team
  tags: [purchase, monetary, fraud-signal]
  freshness_sla: 24h

  source:
    table: orders
    timestamp_column: order_created_at

  transformation:
    sql: |
      SELECT user_id,
             AVG(order_total) as value,
             CURRENT_TIMESTAMP as computed_at
      FROM orders
      WHERE order_created_at >= CURRENT_DATE - INTERVAL 30 DAY
      GROUP BY user_id

  online_store:
    enabled: true
    ttl: 48h

  monitoring:
    drift_threshold: 0.05
    null_rate_threshold: 0.10`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Single Definition, Dual Execution</strong>
                    <br />
                    The YAML feature definition above is the single source of truth. The platform generates
                    both a <TechTooltip techId="spark">Spark</TechTooltip> batch job and a{' '}
                    <TechTooltip techId="flink">Flink</TechTooltip> streaming job from this one definition.
                    This is the key mechanism for preventing training-serving skew: if both pipelines
                    are generated from the same definition, they produce identical results by construction.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OFFLINE FEATURE COMPUTATION ============ */}
          <section id="offline-computation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Offline Feature Computation
                </h2>
                <p>
                  The batch pipeline is the workhorse of the feature platform. It computes the majority of
                  features (80-90%) because most features tolerate hours-old data and batch computation is
                  10x cheaper than streaming. The pipeline runs nightly, processing raw data into feature
                  values that populate both the offline and online stores.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Spark Job Architecture
                </h3>
                <p>
                  Each feature group (a set of related features for the same entity) runs as a separate{' '}
                  <TechTooltip techId="spark">Spark</TechTooltip> job. Jobs are orchestrated by{' '}
                  <TechTooltip techId="airflow">Airflow</TechTooltip> DAGs that encode dependencies
                  between feature groups. The computation pipeline follows a standard pattern:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Source Data Ingestion',
                      desc: 'Spark reads from the data lake (S3 Parquet files) or directly from source databases via JDBC connectors. Data is partitioned by date to enable incremental reads — only process data that changed since the last run. This reduces compute cost by 80-90% compared to full recomputation.',
                    },
                    {
                      title: 'Transformation Execution',
                      desc: 'The feature transformation SQL (from the YAML definition) is compiled into Spark SQL operations. Aggregations, joins, window functions, and custom UDFs execute in parallel across the Spark cluster. Each transformation is deterministic — same input always produces same output.',
                    },
                    {
                      title: 'Offline Store Write',
                      desc: 'Computed features are written to S3 as Parquet files, partitioned by feature_group/date. The Hive metastore is updated to register the new partition. This makes features immediately queryable via Spark SQL or Presto for training pipelines.',
                    },
                    {
                      title: 'Online Store Materialization',
                      desc: 'The latest feature values are written to the Redis cluster via a bulk loading pipeline. Only the most recent value per entity is stored (not history). This step uses Redis MSET for batched writes, achieving 500K+ writes/sec to minimize the materialization window.',
                    },
                    {
                      title: 'Validation & Quality Checks',
                      desc: 'After computation, automated checks verify: row count matches expected range, null rate is below threshold, value distribution has not shifted significantly from the previous run, and schema matches the registered definition. Failed checks block materialization to the online store.',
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
                  Incremental vs. Full Recomputation
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>When to Use</th>
                        <th>Cost Savings</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Recomputation</td>
                        <td>Features that aggregate over entire history (e.g., lifetime value)</td>
                        <td>None</td>
                        <td>Expensive but necessary when the window is unbounded. Schedule weekly, not daily.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Incremental</td>
                        <td>Fixed-window features (e.g., 7-day average). Only process new data since last run.</td>
                        <td>80-90%</td>
                        <td>Requires tracking watermarks (last processed timestamp). Late-arriving data may be missed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sliding Window Merge</td>
                        <td>Rolling aggregates (e.g., 30-day average). Add new day, drop oldest day.</td>
                        <td>95%+</td>
                        <td>More complex implementation. Must store intermediate state per entity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Airflow DAG (Python)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Feature computation DAG with dependencies
from airflow import DAG
from airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator

with DAG('feature_pipeline_daily', schedule='0 2 * * *') as dag:

    # Base features (no dependencies)
    user_profile_features = SparkSubmitOperator(
        task_id='user_profile_features',
        application='s3://feature-platform/jobs/user_profile.py',
        conf={'spark.executor.memory': '8g', 'spark.executor.cores': '4'},
    )

    order_features = SparkSubmitOperator(
        task_id='order_features',
        application='s3://feature-platform/jobs/order_features.py',
    )

    # Derived features (depends on base features)
    user_monetary_features = SparkSubmitOperator(
        task_id='user_monetary_features',
        application='s3://feature-platform/jobs/user_monetary.py',
    )

    # Dependency chain
    [user_profile_features, order_features] >> user_monetary_features

    # Online store materialization (after all features computed)
    materialize_online = SparkSubmitOperator(
        task_id='materialize_to_redis',
        application='s3://feature-platform/jobs/materialize_online.py',
    )

    user_monetary_features >> materialize_online`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Cost Optimization at Scale</strong>
                    <br />
                    At Uber-scale, the batch pipeline processes trillions of rows nightly. Using incremental
                    computation and Spot/Preemptible instances for <TechTooltip techId="spark">Spark</TechTooltip>{' '}
                    jobs can reduce compute costs by 60-70%. The {`platform's`} job scheduler automatically
                    retries preempted jobs, making Spot instances viable for batch workloads where a 10-minute
                    delay is acceptable.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ONLINE FEATURE SERVING ============ */}
          <section id="online-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Online Feature Serving
                </h2>
                <p>
                  Online feature serving is the most latency-critical component of the feature platform.
                  When a user triggers an ML prediction (search ranking, fraud detection, recommendation),
                  the model needs 50-200 features fetched in under 10ms. Every millisecond of feature
                  serving latency directly impacts user experience and revenue.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Serving Architecture
                </h3>
                <p>
                  The online serving layer consists of a <TechTooltip techId="grpc">gRPC</TechTooltip>{' '}
                  Feature Serving API backed by a <TechTooltip techId="redis">Redis</TechTooltip> cluster
                  as the primary store. The architecture is designed for one thing: minimize the time between
                  a model requesting features and receiving them.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Feature Request Arrives (T+0ms)',
                      desc: 'The inference service sends a gRPC request: GetFeatures(entity_id="user_123", feature_names=["avg_order_value_30d", "login_count_7d", ...]). The request includes the entity key and a list of feature names. gRPC is chosen over REST for binary serialization (protobuf) — 3-5x smaller payloads than JSON.',
                    },
                    {
                      title: 'Parallel Redis Lookups (T+1-3ms)',
                      desc: 'The serving layer maps each feature to its Redis key (e.g., "user_123:avg_order_value_30d") and issues a single MGET command to fetch all features in one round trip. Features sharded across different Redis nodes are fetched in parallel using Redis Cluster pipeline mode. This is the critical optimization: N features in 1 round trip, not N round trips.',
                    },
                    {
                      title: 'Cache Miss Handling (T+3-8ms if needed)',
                      desc: 'If any features are missing from Redis (TTL expiration, cache eviction), a fallback read goes to DynamoDB or the offline store. This is a cold path — it should happen for less than 1% of requests. The serving layer logs cache miss rates for monitoring.',
                    },
                    {
                      title: 'Feature Vector Assembly (T+3-5ms)',
                      desc: 'Raw feature values are deserialized, type-checked against the registry schema, and assembled into a feature vector. Default values are substituted for any features that could not be retrieved (graceful degradation). The complete vector is returned to the inference service.',
                    },
                    {
                      title: 'Response (T+5-8ms total)',
                      desc: 'The feature vector is serialized via protobuf and returned over gRPC. Total p99 latency: 5-8ms for 100 features. The serving layer also asynchronously logs the served feature values for later training-serving skew analysis.',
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
                  Redis Data Model for Features
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Key Design</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Option A: Key-per-feature (simple, flexible TTL)
SET "user:123:avg_order_value_30d" "45.67" EX 172800
SET "user:123:login_count_7d" "12" EX 172800

# Option B: Hash-per-entity (fewer keys, batch read)
HSET "user:123" "avg_order_value_30d" "45.67"
HSET "user:123" "login_count_7d" "12"
HMGET "user:123" "avg_order_value_30d" "login_count_7d"

# We use Option B for entities with many features:
# - Fewer Redis keys (10K features x 500M users = 5T keys in Option A)
# - HMGET fetches all features for one entity in a single command
# - Trade-off: Cannot set per-feature TTL (hash-level TTL only)
# - Solution: Background job prunes stale fields within hashes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Latency Breakdown
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>p50</th>
                        <th>p99</th>
                        <th>Optimization</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC Deserialization</td>
                        <td>0.1ms</td>
                        <td>0.3ms</td>
                        <td>Protobuf binary format, pre-compiled schemas</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis HMGET</td>
                        <td>0.5ms</td>
                        <td>2ms</td>
                        <td>Pipeline mode, connection pooling, same-AZ deployment</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Assembly</td>
                        <td>0.2ms</td>
                        <td>0.5ms</td>
                        <td>Pre-allocated buffers, zero-copy deserialization</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC Serialization</td>
                        <td>0.1ms</td>
                        <td>0.2ms</td>
                        <td>Protobuf binary format</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network (client to server)</td>
                        <td>0.5ms</td>
                        <td>2ms</td>
                        <td>Same-VPC deployment, keep-alive connections</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><strong>Total</strong></td>
                        <td><strong>1.4ms</strong></td>
                        <td><strong>5ms</strong></td>
                        <td><strong>Well within 10ms SLA</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Feature Serving at Uber Scale</strong>
                    <br />
                    Uber's Michelangelo feature store serves 10M+ feature lookups per second across
                    thousands of ML models. The key architectural insight: co-locate the feature serving
                    layer with the inference layer in the same availability zone. Cross-AZ network latency
                    adds 1-2ms — a significant fraction of the 10ms budget. At this scale, physical
                    proximity of <TechTooltip techId="redis">Redis</TechTooltip> nodes to inference
                    servers is a latency optimization, not a nice-to-have.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE CONSISTENCY ============ */}
          <section id="feature-consistency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Feature Consistency: Online-Offline Skew
                </h2>
                <p>
                  Training-serving skew is the <strong>silent killer of ML systems</strong>. It occurs when the
                  feature values a model sees during training differ from what it sees during inference. Even
                  small differences — a 2% skew in a critical feature — can degrade model accuracy by 10-20%
                  without any obvious error signal. The model does not crash; it simply makes worse predictions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Sources of Training-Serving Skew
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Skew Source</th>
                        <th>Example</th>
                        <th>Root Cause</th>
                        <th>Prevention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code Skew</td>
                        <td>Training uses Python mean(), serving uses Java average()</td>
                        <td>Different implementations for the same feature in training and serving codebases</td>
                        <td>Single feature definition generates both batch and streaming code. No manual re-implementation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Skew</td>
                        <td>Training uses yesterday&apos;s snapshot, serving uses real-time data</td>
                        <td>Training and serving read from different data sources or different time windows</td>
                        <td>Both pipelines read from the same source with the same filters. Feature store as the single point of truth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temporal Skew</td>
                        <td>Training feature includes future data (data leakage)</td>
                        <td>Point-in-time correctness not enforced during training dataset construction</td>
                        <td>Temporal join semantics: training features are looked up as-of the label timestamp, never using future data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Precision Skew</td>
                        <td>Python float64 vs. Java float32</td>
                        <td>Different numeric precision in training (Python) and serving (JVM) environments</td>
                        <td>Standardize on a single precision (float64) and serialize feature values in a common format (protobuf double).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Point-in-Time Correctness
                </h3>
                <p>
                  Point-in-time correctness ensures that when constructing training data for an event that
                  happened at time T, we only use feature values that were known at time T — not feature values
                  computed after T. This prevents <strong>data leakage</strong>, which is the most dangerous
                  form of skew because it makes models appear better during training than they actually are
                  in production.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Point-in-Time Join (Conceptual SQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- WRONG: Uses latest feature value (may include future data)
SELECT e.*, f.avg_order_value_30d
FROM events e
JOIN features f ON e.user_id = f.user_id;

-- CORRECT: Point-in-time join (feature value as-of event time)
SELECT e.*, f.avg_order_value_30d
FROM events e
ASOF JOIN features f
  ON e.user_id = f.user_id
  AND f.computed_at <= e.event_timestamp
ORDER BY f.computed_at DESC
LIMIT 1;

-- This ensures: for a fraud event at 2pm, we use the feature
-- value that was computed BEFORE 2pm, not the one computed at 3pm
-- which might already include data about the fraud event itself.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Skew Detection Pipeline
                </h3>
                <p>
                  Even with prevention measures, skew can still occur due to bugs, infrastructure issues, or
                  unexpected data changes. The platform runs a continuous skew detection pipeline:
                </p>
                <ul className="inline-list">
                  <li><strong>Feature logging:</strong> The online serving layer logs every feature vector it serves, along with the entity ID and timestamp.</li>
                  <li><strong>Offline reconstruction:</strong> A nightly batch job reconstructs what the offline store would have returned for the same entity at the same time.</li>
                  <li><strong>Statistical comparison:</strong> For each feature, the pipeline computes the distribution divergence (KL divergence or Wasserstein distance) between online-served and offline-reconstructed values.</li>
                  <li><strong>Alerting:</strong> If skew exceeds 0.1% for any critical feature, an alert fires to the feature owner and consuming model owners via <TechTooltip techId="prometheus">Prometheus</TechTooltip> and <TechTooltip techId="grafana">Grafana</TechTooltip>.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Real-World Impact of Skew</strong>
                    <br />
                    At a major ride-sharing company, a 3% skew in the &quot;driver_avg_rating&quot; feature went undetected
                    for 2 weeks. The training pipeline used a rounded value (4.7) while the serving pipeline used
                    full precision (4.723). This caused the surge pricing model to systematically underprice rides
                    in high-demand areas, costing millions in lost revenue. The fix: enforce identical serialization
                    formats in both pipelines and run the skew detection pipeline hourly, not daily.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME FEATURE ENGINEERING ============ */}
          <section id="realtime-engineering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌊</span>
                  Real-Time Feature Engineering
                </h2>
                <p>
                  While batch features cover 80-90% of use cases, some ML models require features that reflect
                  events that happened seconds ago. Fraud detection needs &quot;number of transactions in the last 5
                  minutes.&quot; Real-time recommendation needs &quot;items viewed in the current session.&quot; These
                  <strong> streaming features</strong> are computed by <TechTooltip techId="flink">Apache Flink</TechTooltip>{' '}
                  from event streams in <TechTooltip techId="kafka">Kafka</TechTooltip>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Feature Patterns
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Example Feature</th>
                        <th>Window Type</th>
                        <th>Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tumbling Window Count</td>
                        <td>Transactions in last 5 minutes</td>
                        <td>Fixed, non-overlapping</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sliding Window Average</td>
                        <td>Average transaction amount (1h window, 5m slide)</td>
                        <td>Overlapping windows</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session Window</td>
                        <td>Number of pages viewed in current session</td>
                        <td>Gap-based (session ends after 30min inactivity)</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Running Distinct Count</td>
                        <td>Unique merchants visited in last 24h</td>
                        <td>Sliding window with HyperLogLog</td>
                        <td style={{ color: '#ef4444' }}>High</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Complex Event Pattern</td>
                        <td>Rapid succession of failed logins followed by large transfer</td>
                        <td>Pattern matching across events</td>
                        <td style={{ color: '#ef4444' }}>High</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Flink Pipeline Architecture
                </h3>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Flink Streaming Feature Job (Conceptual Java)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Real-time feature: transaction count in last 5 minutes per user
DataStream<Transaction> transactions = env
    .addSource(new FlinkKafkaConsumer<>("transactions", schema, props));

DataStream<FeatureValue> txnCountFeature = transactions
    .keyBy(Transaction::getUserId)
    .window(SlidingEventTimeWindows.of(
        Time.minutes(5),    // window size
        Time.seconds(30)))  // slide interval
    .aggregate(new CountAggregator())
    .map(count -> new FeatureValue(
        "user_txn_count_5m",
        count.getUserId(),
        count.getValue(),
        count.getWindowEnd()));

// Write to online store (Redis) for real-time serving
txnCountFeature.addSink(new RedisSink<>(redisConfig));

// Write to Kafka topic for offline store backfill
txnCountFeature.addSink(new FlinkKafkaProducer<>(
    "feature-updates", serializer, props));`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Event Time vs. Processing Time
                </h3>
                <p>
                  Streaming features must use <strong>event time</strong> (when the event actually occurred),
                  not processing time (when the system processed it). Why? Because events can arrive late
                  due to network delays, mobile app buffering, or system backlogs. If we use processing time,
                  a transaction that happened at 2:00 PM but arrived at 2:05 PM would be placed in the wrong
                  window, producing incorrect feature values.
                </p>
                <p>
                  <TechTooltip techId="flink">Flink</TechTooltip> handles this with watermarks — a mechanism
                  that tracks the progress of event time across the stream. The watermark says &quot;I have seen all
                  events up to time T.&quot; Late events (arriving after the watermark has passed their window) are
                  either dropped or routed to a side output for correction. The allowed lateness is configured
                  per feature based on the source {`system's`} typical delay characteristics.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Exactly-Once Semantics</strong>
                    <br />
                    For features used in financial models (fraud detection, pricing), incorrect feature values
                    due to duplicate event processing are unacceptable. <TechTooltip techId="flink">Flink</TechTooltip>{' '}
                    provides exactly-once semantics via checkpointing: periodic snapshots of operator state to
                    durable storage (<TechTooltip techId="s3">S3</TechTooltip>). On failure, Flink restores from
                    the last checkpoint and replays events from <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                    (which retains events for 7 days). No events are lost or double-counted.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & DATA QUALITY ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Feature Monitoring & Data Quality
                </h2>
                <p>
                  Features degrade silently. A source table schema changes, a pipeline bug introduces nulls,
                  or user behavior shifts causing distribution drift. Without monitoring, these issues propagate
                  to ML models and degrade predictions for days or weeks before anyone notices. The monitoring
                  layer is the immune system of the feature platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Monitoring Dimensions
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⏱️',
                      title: 'Freshness Monitoring',
                      desc: 'Tracks the age of the latest feature value in the online store. Each feature has a freshness SLA (e.g., batch features: 24h, streaming features: 60s). Prometheus scrapes the max-age metric per feature. Grafana dashboards show freshness heatmaps. Alert fires when any feature exceeds its SLA by 2x.',
                    },
                    {
                      icon: '📉',
                      title: 'Distribution Drift Detection',
                      desc: 'Compares the current feature distribution against a reference baseline (typically last 30 days). Uses Population Stability Index (PSI) or Kolmogorov-Smirnov test. A PSI above 0.25 indicates significant drift requiring investigation. Drift can signal upstream data issues or genuine concept drift requiring model retraining.',
                    },
                    {
                      icon: '🔍',
                      title: 'Data Quality Validation',
                      desc: 'Checks run after every batch computation: null rate, value range, type conformance, uniqueness of entity keys, and row count. Quality scores are computed per feature and stored in the registry. Features dropping below a quality threshold of 0.8 are flagged and optionally blocked from online materialization.',
                    },
                    {
                      icon: '⚖️',
                      title: 'Training-Serving Skew',
                      desc: 'The skew detection pipeline runs hourly, comparing online-served values against offline-reconstructed values. Per-feature skew metrics are published to Prometheus. Features exceeding 0.1% skew trigger PagerDuty alerts to both the feature owner and consuming model owners.',
                    },
                    {
                      icon: '💰',
                      title: 'Cost Attribution',
                      desc: 'Tracks compute cost, storage cost, and serving cost per feature. Features are tagged with their owner team. Monthly cost reports show each team their feature platform spend. Unused features (no model consumer for 30+ days) are flagged for deprecation, saving compute resources.',
                    },
                    {
                      icon: '🏥',
                      title: 'Pipeline Health',
                      desc: 'Monitors Spark job success rates, Flink checkpoint completion, Kafka consumer lag, and Redis cluster health. Airflow SLA monitoring alerts when batch jobs exceed their time window. End-to-end latency from source event to online store availability is tracked for streaming features.',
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
                  Alerting Hierarchy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Severity</th>
                        <th>Condition</th>
                        <th>Response</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>P0 - Critical</td>
                        <td>Online store unavailable or serving stale data for more than 2x SLA</td>
                        <td>Page on-call engineer immediately. Auto-failover to backup store.</td>
                        <td>Redis cluster primary node down, no replica promotion in 30s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>P1 - High</td>
                        <td>Training-serving skew exceeds 0.5% for revenue-critical features</td>
                        <td>Alert feature owner and model owners. Begin root cause analysis.</td>
                        <td>Fraud model features showing 2% skew after pipeline code change</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>P2 - Medium</td>
                        <td>Feature quality score drops below 0.8 or drift PSI exceeds 0.25</td>
                        <td>Slack notification to feature owner. Auto-block online materialization if quality is below 0.6.</td>
                        <td>Null rate of user_age feature spikes from 2% to 15% after upstream migration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>P3 - Low</td>
                        <td>Batch job SLA warning (approaching deadline), unused feature detected</td>
                        <td>Daily digest email to team. No immediate action required.</td>
                        <td>Feature last consumed 45 days ago, candidate for deprecation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Monitoring as a Competitive Advantage</strong>
                    <br />
                    At LinkedIn, the Feathr feature platform detected a subtle upstream data schema change
                    (a column was silently renamed) within 15 minutes via quality validation checks. Without
                    this monitoring, 23 ML models would have started receiving null values for a critical
                    feature, degrading feed ranking for millions of users. The monitoring layer paid for
                    itself in that single incident.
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
                  <span className="content-section__title-icon">🔌</span>
                  API Design
                </h2>
                <p>
                  The feature platform exposes APIs for two distinct consumers: <strong>data scientists</strong>{' '}
                  (who define and manage features) and <strong>ML engineers</strong> (who consume features
                  in training and serving code). We use <TechTooltip techId="grpc">gRPC</TechTooltip> for
                  the latency-critical online serving API and REST for the management API.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core API Endpoints
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint / RPC</th>
                        <th>Description</th>
                        <th>Design Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/features</code></td>
                        <td>Register a new feature</td>
                        <td>Validates schema, checks for naming conflicts, stores in PostgreSQL, triggers initial pipeline generation. Idempotent — re-registering the same feature is a no-op.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/features/search</code></td>
                        <td>Search feature registry</td>
                        <td>Queries Elasticsearch with filters (entity type, owner, tags, freshness). Returns paginated results with quality scores. Powers the feature discovery UI.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>gRPC</code></td>
                        <td><code>GetOnlineFeatures</code></td>
                        <td>Fetch features for real-time inference</td>
                        <td>Accepts entity_id and feature list. Returns feature vector in sub-10ms. Uses protobuf for minimal serialization overhead. Supports batch requests (multiple entities).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>gRPC</code></td>
                        <td><code>GetHistoricalFeatures</code></td>
                        <td>Fetch point-in-time features for training</td>
                        <td>Accepts entity_id + timestamp pairs. Returns features as-of each timestamp. Used by training pipelines to construct skew-free datasets. Reads from offline store.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/features/:name/lineage</code></td>
                        <td>Get feature lineage graph</td>
                        <td>Returns DAG of source tables, transformations, and consuming models. Powers the lineage visualization in the platform UI.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/features/:name/metrics</code></td>
                        <td>Get feature health metrics</td>
                        <td>Returns freshness, quality score, drift metrics, skew metrics, and consumer count. Used by monitoring dashboards and automated quality gates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Online Serving API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Protobuf Response (JSON representation)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "features": {
    "user_avg_order_value_30d": {
      "value": 45.67,
      "type": "FLOAT64",
      "timestamp": "2026-02-16T02:00:00Z",
      "status": "FRESH"
    },
    "user_txn_count_5m": {
      "value": 3,
      "type": "INT64",
      "timestamp": "2026-02-16T14:30:15Z",
      "status": "FRESH"
    },
    "user_lifetime_value": {
      "value": 1247.89,
      "type": "FLOAT64",
      "timestamp": "2026-02-16T02:00:00Z",
      "status": "FRESH"
    },
    "user_account_age_days": {
      "value": null,
      "type": "INT64",
      "timestamp": null,
      "status": "NOT_FOUND",
      "default_value": 0
    }
  },
  "metadata": {
    "entity_id": "user_123",
    "serving_latency_ms": 3.2,
    "cache_hit_rate": 0.97,
    "features_requested": 4,
    "features_found": 3
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why gRPC for Online Serving and REST for Management</strong>
                    <br />
                    Online serving is called millions of times per second with strict latency budgets.{' '}
                    <TechTooltip techId="grpc">gRPC</TechTooltip> with protobuf serialization is 3-5x faster
                    than REST with JSON due to binary encoding, HTTP/2 multiplexing, and schema-enforced
                    contracts. Management APIs are called infrequently (10s of times per minute) by humans
                    and CI/CD pipelines — JSON readability matters more than serialization speed.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in the feature platform and how we address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Exhaustion</td>
                        <td>Too many features materialized online, or entity count grows beyond projections</td>
                        <td>Tiered storage: hot features in Redis, warm in DynamoDB. Auto-eviction of least-accessed features. Memory budgets per feature group enforced by the platform.</td>
                        <td>OOM kills Redis nodes. Feature serving returns nulls, causing model prediction failures across all consuming models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Pipeline SLA Breach</td>
                        <td>Growing data volume causes Spark jobs to exceed the nightly computation window</td>
                        <td>Incremental computation, Spark dynamic allocation (auto-scale executors), prioritized job scheduling (critical features computed first). Move to hourly micro-batches for high-priority features.</td>
                        <td>Online store serves stale features. Models make predictions on day-old data during morning peak traffic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag in Flink</td>
                        <td>Burst of events (flash sale, viral event) overwhelms Flink consumers</td>
                        <td>Auto-scale Flink task slots via Kubernetes. Increase Kafka partition count for parallelism. Back-pressure mechanism pauses upstream producers rather than dropping events.</td>
                        <td>Streaming features become minutes stale. Fraud detection misses real-time signals, allowing fraudulent transactions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Key in Online Store</td>
                        <td>Popular entities (viral users, trending items) receive disproportionate reads</td>
                        <td>Read replicas for hot keys. Local in-process cache (L1) in the serving layer with 1s TTL. Detect hot keys via access frequency monitoring and replicate them to multiple Redis shards.</td>
                        <td>Single Redis shard overwhelmed, latency spike affects all features on that shard, not just the hot entity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Store Materialization Storm</td>
                        <td>Batch job completes and attempts to bulk-write 500M feature values to Redis simultaneously</td>
                        <td>Rate-limited materialization: write at 500K keys/sec spread over 20 minutes instead of all at once. Shadow writes to a staging Redis cluster, then atomic swap (via DNS or proxy reconfiguration).</td>
                        <td>Redis write latency spikes, causing read latency degradation for in-flight serving requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Scan Cost</td>
                        <td>Expensive full-table scans of Parquet files on S3 when training jobs request historical features</td>
                        <td>Partition by date and feature group. Columnar pruning (Parquet only reads requested columns). Pre-materialized training datasets for common feature combinations. S3 Select for server-side filtering.</td>
                        <td>Training jobs take hours instead of minutes. Data scientists wait all day for training data, reducing iteration speed.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real ML systems. Say: &quot;The
                    biggest risk in this design is the batch-to-online materialization storm when Spark jobs
                    complete. Here is how I would mitigate it...&quot; This instantly signals senior-level thinking.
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
                  making the &quot;right&quot; choice — it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dual store (Redis + S3)</td>
                        <td>Optimal performance for both serving (&lt;10ms) and training (bulk scan)</td>
                        <td>Data duplication, consistency complexity, higher infrastructure cost</td>
                        <td>No single store optimizes for both access patterns. The alternative (one store) forces either slow serving (S3) or expensive training (Redis). Dual store is the universal industry pattern.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single definition, dual execution</td>
                        <td>Eliminates code skew by construction. One definition generates both batch and streaming code.</td>
                        <td>Feature definition DSL is less expressive than raw Spark/Flink code. Some complex features cannot be expressed in the DSL.</td>
                        <td>95% of features fit the DSL. The 5% that need custom code use a &quot;custom pipeline&quot; escape hatch with mandatory skew testing. Prevention is cheaper than detection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch + streaming (Lambda architecture)</td>
                        <td>Cost efficiency (batch is 10x cheaper) + freshness (streaming for time-sensitive features)</td>
                        <td>Two code paths to maintain, reconciliation complexity</td>
                        <td>Pure streaming for all features would cost 10x more. Pure batch cannot meet sub-minute freshness for fraud detection. The hybrid is an economic necessity at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized platform vs. team autonomy</td>
                        <td>Feature reuse, consistency guarantees, governance, cost optimization</td>
                        <td>Teams lose flexibility to use custom tools. Platform team becomes a bottleneck for new feature types.</td>
                        <td>At 50+ ML teams, the coordination cost of ad-hoc solutions exceeds the constraint cost of a centralized platform. Feature reuse alone saves millions in redundant compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL registry vs. NoSQL</td>
                        <td>ACID transactions, complex queries, relational integrity for lineage</td>
                        <td>Limited horizontal scalability</td>
                        <td>Registry metadata is small (~50MB) and read-heavy. PostgreSQL handles this effortlessly. We do not need NoSQL scale for metadata. The query flexibility is far more valuable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-time processing in Flink</td>
                        <td>Correct windowed aggregations despite late-arriving events</td>
                        <td>Added complexity of watermark management, state storage for late events</td>
                        <td>Processing-time semantics would produce incorrect features when events arrive late (common in mobile and IoT). For financial features, correctness is non-negotiable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Build vs. Buy Decision</strong>
                    <br />
                    Open-source options exist: <strong>Feast</strong> (feature store), <strong>Tecton</strong>{' '}
                    (managed feature platform), <strong>Hopsworks</strong> (feature store with model serving).
                    The build vs. buy trade-off depends on scale and customization needs. At Uber/LinkedIn
                    scale (10K+ features, 100+ models), custom platforms provide tighter integration with
                    internal infrastructure. At smaller scale (under 1K features), Feast or Tecton provides
                    80% of the value at 10% of the engineering cost. In an interview, acknowledge this
                    trade-off — it shows pragmatism.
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
                  <li><span>1.</span>&quot;Michelangelo: Uber&apos;s Machine Learning Platform&quot; - Uber Engineering Blog (feature store architecture at Uber scale)</li>
                  <li><span>2.</span>&quot;Zipline: Airbnb&apos;s Machine Learning Data Management Platform&quot; - Airbnb Engineering (point-in-time correctness approach)</li>
                  <li><span>3.</span>&quot;Feathr: LinkedIn&apos;s Feature Store&quot; - LinkedIn Engineering (open-source feature platform design)</li>
                  <li><span>4.</span>&quot;Feast: An Open Source Feature Store for Machine Learning&quot; - Tecton/Google (community-driven feature store)</li>
                  <li><span>5.</span>&quot;Designing Machine Learning Systems&quot; by Chip Huyen (O&apos;Reilly) — Chapters on feature engineering and data distribution shifts</li>
                  <li><span>6.</span>&quot;ML Engineering&quot; by Andriy Burkov — Training-serving skew and feature pipeline design patterns</li>
                  <li><span>7.</span>&quot;Building Machine Learning Pipelines&quot; by Hannes Hapke and Catherine Nelson (O&apos;Reilly) — End-to-end ML pipeline architecture</li>
                  <li><span>8.</span>&quot;The Feature Store for ML&quot; - Hopsworks Technical White Paper (dual-store architecture rationale)</li>
                  <li><span>9.</span>&quot;Rethinking Feature Stores&quot; - Tecton Engineering Blog (online-offline consistency patterns)</li>
                  <li><span>10.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann (O&apos;Reilly) — Chapters 10-11 on batch and stream processing</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'spark', name: 'Apache Spark', icon: '⚡' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'redis', name: 'Redis', icon: '💾' },
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌬️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default MLFeaturePlatform;
