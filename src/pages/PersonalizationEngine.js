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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'user-embeddings', label: 'User Embeddings & Profiles' },
  { id: 'contextual-bandits', label: 'Contextual Bandits' },
  { id: 'feature-serving', label: 'Real-Time Feature Serving' },
  { id: 'ranking-pipeline', label: 'Ranking & Re-Ranking' },
  { id: 'multi-surface', label: 'Multi-Surface Personalization' },
  { id: 'cold-start', label: 'Cold Start Handling' },
  { id: 'ab-testing', label: 'A/B Testing Framework' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function PersonalizationEngine() {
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
            <h1 className="problem-detail__title">Design an AI-Powered Personalization Engine</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Netflix, Spotify, Amazon, TikTok, Pinterest</span>
              <span className="problem-detail__meta-item">🏗️ Problem #72</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--ai">AI Architecture</span>
              <span className="tag tag--caching">Caching</span>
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
                    <span className="summary-box__item-value">Design a real-time personalization engine that tailors content, recommendations, and experiences to hundreds of millions of users</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500M+ users, 200K+ QPS, 50ms latency budget, billions of items</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Real-time feature serving, explore-exploit trade-off, cold start, multi-surface ranking</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Embedding models, Kafka, Redis, Flink, PyTorch, Kubernetes, Cassandra</span>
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
                  A personalization engine is the invisible brain behind every modern digital experience. When Netflix
                  shows you a row of movies you actually want to watch, when Spotify crafts a Discover Weekly playlist
                  that feels hand-picked, when Amazon surfaces products you did not know you needed, and when TikTok
                  serves an eerily accurate For You Page — a personalization engine is at work.
                </p>
                <p>
                  At its core, personalization is about <strong>predicting user preferences</strong> from a combination
                  of explicit signals (ratings, likes, saves) and implicit signals (dwell time, scroll velocity, skip
                  rate) and using those predictions to <strong>rank, filter, and curate content</strong> across every
                  surface the user interacts with: homepage, search results, email digests, push notifications, and
                  in-app recommendations.
                </p>
                <p>
                  The engineering challenge is immense. Netflix processes over <strong>500 billion events per day</strong>{' '}
                  to train its recommendation models. Spotify computes embeddings for <strong>100 million+ tracks</strong>{' '}
                  and <strong>600 million+ users</strong>. Amazon generates personalized pages for{' '}
                  <strong>300 million+ customers</strong> with a latency budget of under 50 milliseconds. This is not
                  just a machine learning problem — it is a full-stack systems engineering challenge spanning real-time
                  data pipelines, feature stores, model serving infrastructure, and continuous experimentation.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests the intersection of ML systems and distributed systems. Interviewers want to see
                    that you understand not just the ML algorithms (embeddings, bandits, ranking models) but also how to
                    serve them at scale with sub-50ms latency. The system design matters as much as the model design.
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
                  A personalization engine is a multi-layered system. Before drawing any architecture diagram, we must
                  decompose the problem into its fundamental operations and understand the constraints that drive
                  every technology choice.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the brand name and reduce personalization to its fundamental operations. The engine does
                  four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Observe:</strong> Collect user actions — clicks, views, purchases, skips, dwell time, scroll depth — in real time.</li>
                  <li><strong>Understand:</strong> Build a representation (embedding) of each user and each item that captures preferences, affinities, and context.</li>
                  <li><strong>Decide:</strong> Given a user and a context (homepage visit, search query, email open), select and rank the best items from a catalog of millions.</li>
                  <li><strong>Learn:</strong> Measure engagement outcomes and feed them back to continuously improve predictions.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: the system is a <strong>continuous feedback loop</strong>.
                  Unlike a traditional request-response service, a personalization engine must learn and adapt in
                  real time. The action a user takes on a recommendation immediately influences the next recommendation.
                  This loop latency (observe → understand → decide → learn) determines how responsive the system feels.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you frame the problem as a feedback loop rather than a static pipeline, the interviewer sees
                    that you understand the fundamental difference between a recommendation system and a search engine.
                    Search is stateless (same query, same results). Personalization is stateful (same user, evolving results).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank them by complexity to allocate our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Feature Serving</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must assemble 200+ features per request from multiple sources (user profile, session context, item metadata) in under 10ms. Features must be consistent between training and serving (training-serving skew is the #1 cause of ML failures).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ranking at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Scoring millions of candidate items per request is computationally infeasible. Must use a multi-stage funnel (candidate generation → scoring → re-ranking) with strict latency budgets at each stage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Explore-Exploit Balance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Pure exploitation (always show what the model predicts is best) creates filter bubbles and misses new content. Must balance exploration (showing novel items) with exploitation (showing known-good items) without degrading user experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>New users have no history. New items have no engagement data. The system must make reasonable predictions from zero or minimal data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Collection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Billions of events per day from heterogeneous sources. Must guarantee at-least-once delivery and support both real-time and batch processing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Testing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Well-understood statistically but must integrate deeply with the serving layer without adding latency. Experiment assignment must be deterministic and consistent.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Feature serving and the ranking pipeline are the hardest problems.
                  This is where 70% of our design effort should go. An interviewer will probe deeply into how you
                  serve features at sub-10ms latency and how you score millions of items within a 50ms latency budget.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>200K+ personalization QPS</strong> — Each page load triggers a personalization request.
                    500M DAU with an average of 35 sessions/day means ~200K QPS sustained, 600K+ at peak. A single
                    model server handles ~5K QPS with batch inference. We need 40-120 model servers.
                  </li>
                  <li>
                    <strong>50ms end-to-end latency budget</strong> — Feature assembly: 5-10ms. Candidate retrieval:
                    5-10ms. Model scoring: 10-15ms. Re-ranking and business rules: 5-10ms. Network overhead: 5-10ms.
                    Every millisecond is accounted for. There is no room for database round-trips in the hot path.
                  </li>
                  <li>
                    <strong>500 billion events/day</strong> — At ~6M events/second, a single Kafka cluster handles
                    this with partitioning. But processing these events into features requires a distributed stream
                    processing framework (Flink or Spark Streaming).
                  </li>
                  <li>
                    <strong>100M+ item catalog</strong> — Cannot score all 100M items per request. Must use
                    approximate nearest neighbor (ANN) retrieval to narrow candidates to ~1000, then score with a
                    heavier model.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Latency Budget Principle</strong>
                    In a personalization engine, the latency budget is the single most important constraint. Every
                    architectural decision is made to stay within that budget. You choose Redis over PostgreSQL not
                    because Redis is "better" but because PostgreSQL's 5ms query time consumes 10% of your entire
                    budget for a single feature lookup. The constraint forced the choice.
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
                      title: 'High-Level Architecture',
                      desc: 'Define the data flow from user events through feature pipelines to model serving. Identify the major services and data stores.',
                    },
                    {
                      title: 'Deep-Dive: Feature Store & Serving',
                      desc: 'Design the real-time and batch feature pipelines. Solve the training-serving skew problem. This is the foundation everything else depends on.',
                    },
                    {
                      title: 'Deep-Dive: Ranking Pipeline',
                      desc: 'Design the multi-stage funnel: candidate generation with ANN, scoring with neural networks, re-ranking with business rules and diversity constraints.',
                    },
                    {
                      title: 'Exploration Strategy',
                      desc: 'Implement contextual bandits or Thompson sampling to balance exploration and exploitation without degrading engagement metrics.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Verify that the Redis cluster can store all user embeddings, that the model servers can handle peak QPS, and that the feature pipeline latency stays within budget.',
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
                    Many candidates focus exclusively on the ML model ("I'll use a two-tower model with dot-product
                    scoring"). The model is important, but the serving infrastructure, feature engineering, and
                    experimentation framework are what make or break a personalization engine in production.
                    Netflix has stated that 80% of the engineering effort is in infrastructure, not modeling.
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
                  Before diving into the design, we define functional and non-functional requirements. In an
                  interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Generate personalized content rankings for each user in real time</li>
                      <li>Collect and process user interaction events (clicks, views, purchases, dwell time)</li>
                      <li>Build and maintain user profiles and embeddings from behavioral data</li>
                      <li>Support multi-surface personalization (homepage, search, email, push, in-app)</li>
                      <li>Handle cold-start users and items with graceful fallback strategies</li>
                      <li>Support contextual signals (time of day, device type, location, session intent)</li>
                      <li>Integrate A/B testing for model and algorithm experiments</li>
                      <li>Apply business rules and content policies as post-ranking filters</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end personalization latency under 50ms (p99)</li>
                      <li>High availability (99.99% uptime for the serving path)</li>
                      <li>Support 500M+ daily active users at 200K+ QPS</li>
                      <li>Feature freshness: user actions reflected in features within 1 minute</li>
                      <li>Model freshness: retrained daily, deployed without downtime</li>
                      <li>Horizontally scalable across all components</li>
                      <li>Training-serving consistency (no feature skew)</li>
                      <li>Graceful degradation under load (fallback to cached or popularity-based results)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Feature freshness within 1 minute"</strong> — This single requirement forces us to build
                    a real-time streaming pipeline (Flink/Kafka) rather than relying solely on batch processing. If we
                    only needed daily freshness, a nightly Spark job would suffice. But users expect that clicking
                    "Not interested" immediately affects their recommendations, not 24 hours later.
                    <br /><br />
                    <strong>"50ms p99 latency"</strong> — This means all feature lookups, model inference, and
                    re-ranking must complete within 50ms for 99% of requests. This rules out any synchronous
                    database queries in the serving path. Everything must be pre-computed and cached.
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
                  <strong> the mechanism by which we size infrastructure and validate feasibility</strong>. Each
                  number below directly informs technology choices and cluster sizing.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Daily Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">200K</div>
                    <div className="estimation-card__label">Personalization QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M+</div>
                    <div className="estimation-card__label">Item Catalog Size</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;50ms</div>
                    <div className="estimation-card__label">Latency Budget (p99)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Personalization QPS</td>
                        <td>500M users x 35 requests / 86,400s</td>
                        <td><code>~200K</code></td>
                        <td>Single model server handles ~5K QPS. Need 40+ servers minimum with auto-scaling to 120+ at peak.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>200K x 3 (peak factor)</td>
                        <td><code>~600K</code></td>
                        <td>Must pre-provision or auto-scale model serving fleet. Cannot afford cold-start on new GPU instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Events Ingested/Day</td>
                        <td>500M x 1000 events/user/day</td>
                        <td><code>~500B</code></td>
                        <td>Kafka cluster with 500+ partitions. Flink cluster for real-time feature aggregation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Embedding Storage</td>
                        <td>500M users x 256 dims x 4 bytes (float32)</td>
                        <td><code>~512 GB</code></td>
                        <td>Fits in a Redis cluster (8-10 nodes, 64GB each). Must be in-memory for sub-ms retrieval.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Embedding Storage</td>
                        <td>100M items x 256 dims x 4 bytes</td>
                        <td><code>~102 GB</code></td>
                        <td>Fits in memory. Used for ANN index (FAISS/ScaNN) for candidate retrieval. Index must be replicated across serving nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Size</td>
                        <td>500M users x 200 features x 8 bytes avg</td>
                        <td><code>~800 GB</code></td>
                        <td>Online feature store in Redis (12-15 nodes). Offline store in S3/Parquet for training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Size (per replica)</td>
                        <td>Ranking model with 100M parameters</td>
                        <td><code>~400 MB</code></td>
                        <td>Fits on CPU for inference. GPU needed only for batch scoring of large candidate sets (&gt;10K items).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Latency is the Bottleneck, Not Throughput</strong>
                    Unlike Instagram (where storage is the bottleneck) or Twitter (where fan-out is), the
                    personalization engine is <strong>latency-bound</strong>. We have enough total compute, but we
                    must organize it so that every request completes within 50ms. This drives the architecture toward
                    pre-computation, aggressive caching, and multi-stage ranking funnels that progressively narrow
                    the candidate set.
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
                  The personalization engine follows a <strong>lambda-style architecture</strong> with a real-time
                  serving path and parallel batch/streaming data pipelines. Every component exists because a
                  specific constraint demands it.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 1000 700" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
                    {/* Background grid */}
                    <defs>
                      <linearGradient id="pe-flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="pe-data-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="pe-ml-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                      </linearGradient>
                      <linearGradient id="pe-serve-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.8" />
                      </linearGradient>
                      <filter id="pe-glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                      </filter>
                    </defs>

                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Personalization Engine Architecture</text>

                    {/* Client Layer */}
                    <rect x="380" y="50" width="240" height="40" rx="8" fill="url(#pe-flow-gradient)" opacity="0.9" />
                    <text x="500" y="75" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">Client (Web / Mobile / Email)</text>

                    {/* Arrow down */}
                    <line x1="500" y1="90" x2="500" y2="120" stroke="#6366f1" strokeWidth="2" markerEnd="url(#pe-arrow)" />
                    <defs><marker id="pe-arrow" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="#6366f1"/></marker></defs>

                    {/* User Events */}
                    <rect x="60" y="130" width="180" height="40" rx="8" fill="url(#pe-data-gradient)" opacity="0.9" />
                    <text x="150" y="155" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">User Events (Clicks, Views)</text>

                    {/* Event Stream - Kafka */}
                    <rect x="280" y="130" width="160" height="40" rx="8" fill="url(#pe-data-gradient)" opacity="0.9" />
                    <text x="360" y="155" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Event Stream (Kafka)</text>

                    {/* API Gateway */}
                    <rect x="480" y="130" width="160" height="40" rx="8" fill="url(#pe-flow-gradient)" opacity="0.9" />
                    <text x="560" y="155" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">API Gateway</text>

                    {/* A/B Test Assignment */}
                    <rect x="680" y="130" width="180" height="40" rx="8" fill="url(#pe-ml-gradient)" opacity="0.9" />
                    <text x="770" y="155" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">A/B Test Assignment</text>

                    {/* Arrows */}
                    <line x1="240" y1="150" x2="280" y2="150" stroke="#10b981" strokeWidth="2" />
                    <line x1="440" y1="150" x2="480" y2="150" stroke="#6366f1" strokeWidth="2" />
                    <line x1="640" y1="150" x2="680" y2="150" stroke="#f59e0b" strokeWidth="2" />
                    <line x1="500" y1="90" x2="150" y2="130" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,4" />
                    <line x1="500" y1="90" x2="560" y2="130" stroke="#6366f1" strokeWidth="1.5" />

                    {/* Feature Pipeline */}
                    <rect x="80" y="210" width="200" height="50" rx="8" fill="url(#pe-data-gradient)" opacity="0.85" />
                    <text x="180" y="232" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Feature Pipeline (Flink)</text>
                    <text x="180" y="248" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">Real-time aggregation</text>
                    <line x1="360" y1="170" x2="180" y2="210" stroke="#10b981" strokeWidth="1.5" />

                    {/* Feature Store */}
                    <rect x="80" y="300" width="200" height="50" rx="8" fill="url(#pe-data-gradient)" opacity="0.85" />
                    <text x="180" y="322" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Feature Store (Redis)</text>
                    <text x="180" y="338" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">Online: Redis | Offline: S3</text>
                    <line x1="180" y1="260" x2="180" y2="300" stroke="#10b981" strokeWidth="2" />

                    {/* User Embeddings */}
                    <rect x="80" y="390" width="200" height="50" rx="8" fill="url(#pe-ml-gradient)" opacity="0.85" />
                    <text x="180" y="412" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">User Embeddings</text>
                    <text x="180" y="428" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">256-dim vectors, updated hourly</text>
                    <line x1="180" y1="350" x2="180" y2="390" stroke="#f59e0b" strokeWidth="1.5" />

                    {/* Item Embeddings */}
                    <rect x="330" y="390" width="200" height="50" rx="8" fill="url(#pe-ml-gradient)" opacity="0.85" />
                    <text x="430" y="412" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Item Embeddings</text>
                    <text x="430" y="428" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">256-dim, ANN index (FAISS)</text>

                    {/* Candidate Generation */}
                    <rect x="330" y="300" width="200" height="50" rx="8" fill="url(#pe-serve-gradient)" opacity="0.85" />
                    <text x="430" y="322" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Candidate Generation</text>
                    <text x="430" y="338" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">ANN retrieval → ~1000 items</text>
                    <line x1="560" y1="170" x2="430" y2="300" stroke="#ef4444" strokeWidth="1.5" />

                    {/* Ranking Model */}
                    <rect x="580" y="300" width="200" height="50" rx="8" fill="url(#pe-serve-gradient)" opacity="0.85" />
                    <text x="680" y="322" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Ranking Model (PyTorch)</text>
                    <text x="680" y="338" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">Score ~1000 → top 100</text>
                    <line x1="530" y1="325" x2="580" y2="325" stroke="#ef4444" strokeWidth="2" />

                    {/* Re-Ranker */}
                    <rect x="580" y="390" width="200" height="50" rx="8" fill="url(#pe-serve-gradient)" opacity="0.85" />
                    <text x="680" y="412" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Re-Ranker</text>
                    <text x="680" y="428" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">Diversity, freshness, business rules</text>
                    <line x1="680" y1="350" x2="680" y2="390" stroke="#ef4444" strokeWidth="2" />

                    {/* Feature Store to Ranking */}
                    <line x1="280" y1="325" x2="330" y2="325" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />
                    <line x1="280" y1="325" x2="580" y2="315" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,4" />

                    {/* Embeddings to Candidate Gen */}
                    <line x1="280" y1="415" x2="330" y2="415" stroke="#f59e0b" strokeWidth="1.5" />
                    <line x1="430" y1="390" x2="430" y2="350" stroke="#f59e0b" strokeWidth="1.5" />

                    {/* Cold Start Handler */}
                    <rect x="830" y="300" width="150" height="50" rx="8" fill="rgba(99, 102, 241, 0.3)" stroke="#6366f1" strokeWidth="1" />
                    <text x="905" y="322" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Cold Start Handler</text>
                    <text x="905" y="338" textAnchor="middle" fill="#a5b4fc" fontSize="10" opacity="0.8">Popularity fallback</text>
                    <line x1="780" y1="325" x2="830" y2="325" stroke="#6366f1" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Personalized Content Output */}
                    <rect x="480" y="480" width="240" height="45" rx="8" fill="url(#pe-flow-gradient)" opacity="0.9" />
                    <text x="600" y="507" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">Personalized Content</text>
                    <line x1="680" y1="440" x2="600" y2="480" stroke="#6366f1" strokeWidth="2" />

                    {/* Client at bottom */}
                    <rect x="480" y="560" width="240" height="40" rx="8" fill="url(#pe-flow-gradient)" opacity="0.9" />
                    <text x="600" y="585" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">Client Renders Content</text>
                    <line x1="600" y1="525" x2="600" y2="560" stroke="#6366f1" strokeWidth="2" />

                    {/* Feedback Loop */}
                    <path d="M 480 580 Q 40 580 40 150 L 60 150" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="30" y="400" textAnchor="middle" fill="#94a3b8" fontSize="10" transform="rotate(-90, 30, 400)">Feedback Loop</text>

                    {/* Batch Training Pipeline */}
                    <rect x="80" y="500" width="200" height="50" rx="8" fill="url(#pe-ml-gradient)" opacity="0.7" />
                    <text x="180" y="522" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Batch Training (Spark)</text>
                    <text x="180" y="538" textAnchor="middle" fill="white" fontSize="10" opacity="0.8">Daily model retraining</text>
                    <line x1="180" y1="440" x2="180" y2="500" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Model Registry */}
                    <rect x="80" y="590" width="200" height="40" rx="8" fill="url(#pe-ml-gradient)" opacity="0.6" />
                    <text x="180" y="615" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Model Registry (MLflow)</text>
                    <line x1="180" y1="550" x2="180" y2="590" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="280" y1="610" x2="580" y2="325" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Legend */}
                    <rect x="680" y="530" width="12" height="12" rx="2" fill="url(#pe-data-gradient)" />
                    <text x="698" y="541" fill="#94a3b8" fontSize="10">Data Pipeline</text>
                    <rect x="680" y="550" width="12" height="12" rx="2" fill="url(#pe-ml-gradient)" />
                    <text x="698" y="561" fill="#94a3b8" fontSize="10">ML / Training</text>
                    <rect x="680" y="570" width="12" height="12" rx="2" fill="url(#pe-serve-gradient)" />
                    <text x="698" y="581" fill="#94a3b8" fontSize="10">Serving Path</text>
                    <rect x="680" y="590" width="12" height="12" rx="2" fill="url(#pe-flow-gradient)" />
                    <text x="698" y="601" fill="#94a3b8" fontSize="10">Request Flow</text>

                    {/* Latency annotations */}
                    <text x="490" y="215" fill="#94a3b8" fontSize="9" fontStyle="italic">~5ms</text>
                    <text x="540" y="290" fill="#94a3b8" fontSize="9" fontStyle="italic">~8ms</text>
                    <text x="750" y="365" fill="#94a3b8" fontSize="9" fontStyle="italic">~12ms</text>
                    <text x="650" y="470" fill="#94a3b8" fontSize="9" fontStyle="italic">~8ms</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Event Collection Layer',
                      desc: 'User interactions (clicks, views, purchases, dwell time, scroll depth, skips) are captured client-side and streamed to Kafka. Why Kafka? Because we need at-least-once delivery, replay capability for reprocessing, and the ability to fan-out to multiple consumers (real-time features, batch training, analytics) from a single event stream. Kafka handles 500B+ events/day at companies like Netflix and LinkedIn.',
                    },
                    {
                      title: 'Feature Pipeline Layer',
                      desc: 'Two parallel pipelines: a real-time pipeline (Flink) computes streaming features (last-5-minute click rate, session-level engagement) and writes to Redis. A batch pipeline (Spark) computes historical features (30-day genre affinity, lifetime purchase history) and writes to S3/Parquet. Why two pipelines? Because some features require windows of data that are too expensive to maintain in real-time, while others must be fresh within seconds.',
                    },
                    {
                      title: 'Feature Store',
                      desc: 'A unified abstraction over Redis (online serving) and S3 (offline training). The same feature definitions are used in both contexts, eliminating training-serving skew. Redis stores the hot features (user profile, recent behavior, item popularity) with sub-millisecond access. S3 stores the full historical feature dataset for model training.',
                    },
                    {
                      title: 'Embedding Layer',
                      desc: 'User and item embeddings are dense vector representations trained via collaborative filtering (matrix factorization) or deep learning (two-tower models). User embeddings are updated hourly from the latest features. Item embeddings are updated daily when new items are added. Both are stored in Redis for fast lookup and indexed in FAISS for approximate nearest neighbor retrieval.',
                    },
                    {
                      title: 'Serving Layer (Ranking Pipeline)',
                      desc: 'The hot path: Candidate Generation (ANN retrieval, 100M → 1000 items, ~5ms) → Ranking Model (neural network scoring, 1000 → 100 items, ~12ms) → Re-Ranker (diversity, freshness, business rules, 100 → 30 items, ~8ms). Each stage has a strict latency budget. The total must not exceed 50ms.',
                    },
                    {
                      title: 'Experimentation Layer',
                      desc: 'Every request is assigned to an experiment variant via deterministic hashing (user_id + experiment_id). This allows concurrent A/B tests without interference. The experiment framework logs all assignments and outcomes for statistical analysis. Models, features, and ranking strategies can all be independently experimented on.',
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

          {/* ============ USER EMBEDDINGS & PROFILE CONSTRUCTION ============ */}
          <section id="user-embeddings">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  User Embeddings & Profile Construction
                </h2>
                <p>
                  A user embedding is a dense vector (typically 128-512 dimensions) that encodes a user's
                  preferences, interests, and behavioral patterns into a fixed-size representation. The quality
                  of this embedding determines the quality of every downstream recommendation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Signal Types: Explicit vs. Implicit
                </h3>
                <p>
                  Personalization relies on two categories of signals. The critical insight is that{' '}
                  <strong>implicit signals are 100x more abundant and often more predictive</strong> than explicit ones.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Signal Type</th>
                        <th>Examples</th>
                        <th>Volume</th>
                        <th>Reliability</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Explicit</td>
                        <td>Ratings, likes, saves, "not interested" clicks, preference settings</td>
                        <td style={{ color: '#f59e0b' }}>Low</td>
                        <td style={{ color: '#10b981' }}>High</td>
                        <td>Direct user intent. But only 1-5% of users actively rate or configure preferences.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Implicit - Positive</td>
                        <td>Dwell time, completion rate, re-watches, shares, add to playlist/cart</td>
                        <td style={{ color: '#10b981' }}>Very High</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                        <td>Users "vote with their attention." A 30-second dwell on a 15-second video = strong positive signal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Implicit - Negative</td>
                        <td>Skips, quick bounces, hide actions, unsubscribes, scroll-past without pause</td>
                        <td style={{ color: '#10b981' }}>Very High</td>
                        <td style={{ color: '#f59e0b' }}>Low-Medium</td>
                        <td>Absence of engagement is ambiguous — did the user dislike it, or simply not see it? Must weight carefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contextual</td>
                        <td>Time of day, day of week, device type, location, network speed</td>
                        <td style={{ color: '#10b981' }}>Always Available</td>
                        <td style={{ color: '#10b981' }}>High</td>
                        <td>Same user behaves differently at 8am (commute = short content) vs 9pm (couch = long content).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Architecture: Two-Tower Model
                </h3>
                <p>
                  The industry standard for embedding generation is the <strong>two-tower model</strong> (also called
                  dual-encoder). One tower encodes user features into a user embedding. The other tower encodes item
                  features into an item embedding. The model is trained so that the dot product (or cosine similarity)
                  between a user and item embedding predicts the probability of engagement.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (PyTorch)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TwoTowerModel(nn.Module):
    def __init__(self, user_feat_dim, item_feat_dim, embed_dim=256):
        super().__init__()
        # User tower: maps user features to embedding space
        self.user_tower = nn.Sequential(
            nn.Linear(user_feat_dim, 512),
            nn.ReLU(),
            nn.BatchNorm1d(512),
            nn.Linear(512, 256),
            nn.ReLU(),
            nn.Linear(256, embed_dim),
            nn.functional.normalize  # L2 normalize for cosine similarity
        )
        # Item tower: maps item features to same embedding space
        self.item_tower = nn.Sequential(
            nn.Linear(item_feat_dim, 512),
            nn.ReLU(),
            nn.BatchNorm1d(512),
            nn.Linear(512, 256),
            nn.ReLU(),
            nn.Linear(256, embed_dim),
            nn.functional.normalize
        )

    def forward(self, user_features, item_features):
        user_embed = self.user_tower(user_features)   # (batch, 256)
        item_embed = self.item_tower(item_features)    # (batch, 256)
        # Dot product = similarity score
        score = torch.sum(user_embed * item_embed, dim=1)
        return score, user_embed, item_embed`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Two Towers Instead of One?</strong>
                    <br />
                    In a single-tower model, user and item features are concatenated and scored together. This is
                    more expressive (captures feature interactions) but requires running the model for every
                    user-item pair. At 500M users x 100M items, that is 50 quadrillion evaluations — impossible.
                    <br /><br />
                    The two-tower design allows <strong>decoupled computation</strong>: item embeddings are
                    pre-computed offline and indexed in FAISS. At serving time, we only compute the user embedding
                    (one forward pass) and retrieve the nearest items via ANN search. This reduces the online
                    computation from O(N_items) to O(1) for the user tower + O(log N) for ANN retrieval.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Embedding Dimensions: 256 and Why
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Storage (500M users)</th>
                        <th>ANN Recall</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>64</td>
                        <td>~128 GB</td>
                        <td style={{ color: '#ef4444' }}>Low — too few dimensions to capture nuanced preferences</td>
                        <td>Underfits for diverse catalogs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>128</td>
                        <td>~256 GB</td>
                        <td style={{ color: '#f59e0b' }}>Good — suitable for medium catalogs (1M items)</td>
                        <td>Spotify uses 128 for podcast embeddings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 700 }}>256</td>
                        <td>~512 GB</td>
                        <td style={{ color: '#10b981' }}>Excellent — captures fine-grained preferences</td>
                        <td>Best trade-off for 100M+ item catalogs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>512</td>
                        <td>~1 TB</td>
                        <td style={{ color: '#10b981' }}>Marginal improvement over 256</td>
                        <td>Diminishing returns; doubles storage and compute</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Production Reality</strong>
                    Netflix uses 256-dimensional embeddings for video recommendations. YouTube uses 256 for their
                    candidate generation model. Pinterest uses 256 for PinSage. The convergence on 256 is not
                    coincidence — it represents the empirical sweet spot where adding more dimensions does not
                    measurably improve engagement metrics but does increase infrastructure costs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTEXTUAL BANDITS & EXPLORE-EXPLOIT ============ */}
          <section id="contextual-bandits">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎰</span>
                  Contextual Bandits & Explore-Exploit
                </h2>
                <p>
                  A pure exploitation strategy (always show the highest-predicted item) leads to{' '}
                  <strong>filter bubbles</strong> — the system reinforces existing preferences and never discovers
                  new interests. A pure exploration strategy (show random items) destroys user experience.
                  The explore-exploit trade-off is one of the hardest challenges in production personalization.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Three Approaches Compared
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Epsilon-Greedy</td>
                        <td>With probability epsilon (e.g., 5%), show a random item. Otherwise, show the highest-scored item.</td>
                        <td>Simple to implement. Easy to tune.</td>
                        <td>Exploration is uniform — wastes exploration budget on clearly bad items. Does not use context.</td>
                        <td>Early-stage startups, simple systems</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Upper Confidence Bound (UCB)</td>
                        <td>Score = predicted_reward + confidence_bonus. Items with high uncertainty get a higher bonus, encouraging exploration of under-sampled items.</td>
                        <td>Principled exploration — explores where the model is most uncertain. No wasted exploration.</td>
                        <td>Harder to implement at scale. Confidence bounds are expensive to maintain per user-item pair.</td>
                        <td>Netflix, content recommendation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 700 }}>Thompson Sampling</td>
                        <td>Maintain a posterior distribution over each item's reward. Sample from the posterior and pick the item with the highest sample. High-uncertainty items are naturally explored.</td>
                        <td>Near-optimal regret bounds. Naturally adapts exploration rate. Works well with contextual features.</td>
                        <td>Requires maintaining and sampling from distributions at serving time. Computational overhead.</td>
                        <td>Spotify, TikTok, Amazon</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Thompson Sampling in Practice
                </h3>
                <p>
                  We use Thompson Sampling because it provides the best regret bounds while being implementable
                  at scale. Here is the serving-time algorithm:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def thompson_sampling_rank(user, candidates, context):
    """
    Rank candidates using Thompson Sampling for explore-exploit.
    Each item has a Beta(alpha, beta) posterior for its CTR.
    """
    scored_items = []
    for item in candidates:
        # Get model's predicted score (exploitation component)
        predicted_score = ranking_model.score(user, item, context)

        # Get uncertainty estimate from the item's engagement history
        alpha = item.positive_engagements + 1  # successes + prior
        beta = item.total_impressions - item.positive_engagements + 1

        # Sample from Beta posterior (exploration component)
        sampled_ctr = np.random.beta(alpha, beta)

        # Blend: model score provides personalization,
        # Thompson sample provides exploration
        final_score = 0.7 * predicted_score + 0.3 * sampled_ctr
        scored_items.append((item, final_score))

    # Sort by final score (descending)
    scored_items.sort(key=lambda x: x[1], reverse=True)
    return [item for item, score in scored_items]`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Position Bias in Exploration</strong>
                    <br />
                    Items shown in position 1 get 10x more clicks than position 10, regardless of quality. If we
                    naively measure engagement, popular items appear better simply because they were shown in
                    better positions. We must apply <strong>inverse propensity scoring (IPS)</strong> to correct for
                    this bias, or use position-aware models that explicitly model the position effect.
                    Without this correction, the bandit converges to a suboptimal policy.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Exploration Budget Allocation
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Surface</th>
                        <th>Exploration Budget</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Homepage Top Row</td>
                        <td>3-5%</td>
                        <td>High visibility, high user expectation. Exploration must be subtle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Homepage Lower Rows</td>
                        <td>10-15%</td>
                        <td>Lower stakes — users scrolling deep are more tolerant of novelty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Email Recommendations</td>
                        <td>5-8%</td>
                        <td>Batch context — can optimize for discovery. Wrong picks do not cause immediate churn.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Results</td>
                        <td>1-2%</td>
                        <td>High intent — users expect precision. Exploration must be extremely targeted.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>New Item Boost</td>
                        <td>10-20%</td>
                        <td>Dedicated exploration for items with insufficient engagement data. Addresses item cold start.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME FEATURE SERVING ============ */}
          <section id="feature-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Real-Time Feature Serving
                </h2>
                <p>
                  The feature store is the backbone of the personalization engine. It must assemble 200+
                  features per request from multiple sources in under 10ms while ensuring consistency between
                  training and serving. <strong>Training-serving skew is the #1 cause of ML model failures
                  in production.</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Categories
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Examples</th>
                        <th>Freshness</th>
                        <th>Storage</th>
                        <th>Compute Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Profile</td>
                        <td>Age bucket, country, account age, subscription tier, preferred language</td>
                        <td>Daily</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>Low — simple lookups</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Behavioral (Short-term)</td>
                        <td>Last 5 clicked items, session duration, current genre affinity, scroll velocity</td>
                        <td>Real-time (seconds)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>Medium — streaming aggregation via <TechTooltip techId="flink">Flink</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Behavioral (Long-term)</td>
                        <td>30-day genre distribution, lifetime engagement rate, purchase frequency</td>
                        <td>Hourly/Daily</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> + <TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>High — large window aggregations via <TechTooltip techId="spark">Spark</TechTooltip></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Features</td>
                        <td>Category, tags, popularity score, freshness score, content quality score</td>
                        <td>Hourly</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>Medium — pre-computed item statistics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Features</td>
                        <td>Time of day, day of week, device type, network speed, referral source</td>
                        <td>Real-time (per request)</td>
                        <td>Computed on-the-fly</td>
                        <td>Very Low — extracted from request headers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross Features</td>
                        <td>User-genre affinity x item-genre, user-price-range x item-price, user-brand-affinity x item-brand</td>
                        <td>Hourly</td>
                        <td>Computed at serving time</td>
                        <td>Medium — feature crosses computed in ranking model</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Serving Architecture
                </h3>
                <p>
                  The feature serving path is the most latency-critical component. Here is how we assemble
                  features within the 10ms budget:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Parallel Feature Fetch (0-5ms)',
                      desc: 'On receiving a personalization request, the feature server issues parallel Redis lookups for user features, item features (for the candidate set), and pre-computed cross features. All lookups use Redis pipeline (batch command) to amortize network round-trips. A single pipeline fetches 200+ keys in one round-trip (~2ms).',
                    },
                    {
                      title: 'Context Feature Extraction (0-1ms)',
                      desc: 'Context features (time, device, location) are extracted directly from the HTTP request headers. No external lookup needed. These are combined with the cached features in the feature vector.',
                    },
                    {
                      title: 'Feature Vector Assembly (1-2ms)',
                      desc: 'The raw feature values are transformed into the model-ready format: categorical features are hashed or looked up in an embedding table, numerical features are normalized using pre-computed statistics (mean, std), and missing features are imputed with defaults. This transformation logic is identical between training and serving.',
                    },
                    {
                      title: 'Feature Logging (Async, 0ms on hot path)',
                      desc: 'The assembled feature vector is asynchronously logged to Kafka for training data generation. This ensures that the model is trained on exactly the same features it will see at serving time, eliminating training-serving skew.',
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

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Training-Serving Skew: The Silent Killer</strong>
                    <br />
                    At Netflix, a 1% feature skew between training and serving was found to degrade recommendation
                    quality by 5-10% in engagement metrics. The solution is <strong>feature logging</strong>: at
                    serving time, log the exact feature vector used for scoring. Use these logged features
                    (not recomputed features) as training data. This guarantees that the model trains on exactly
                    what it will see in production.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RANKING & RE-RANKING PIPELINE ============ */}
          <section id="ranking-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Ranking & Re-Ranking Pipeline
                </h2>
                <p>
                  Scoring every item in a 100M+ catalog for every request is computationally impossible within
                  a 50ms budget. The solution is a <strong>multi-stage funnel</strong> that progressively
                  narrows the candidate set while applying increasingly sophisticated (and expensive) models
                  at each stage.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Multi-Stage Funnel
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Input Size</th>
                        <th>Output Size</th>
                        <th>Latency Budget</th>
                        <th>Model Complexity</th>
                        <th>Technique</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Candidate Generation</td>
                        <td>100M+ items</td>
                        <td>~1,000</td>
                        <td>5-8ms</td>
                        <td>Light (dot product)</td>
                        <td>ANN retrieval via FAISS/ScaNN. Multiple retrieval sources (collaborative filtering, content-based, trending).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scoring</td>
                        <td>~1,000</td>
                        <td>~100</td>
                        <td>10-15ms</td>
                        <td>Heavy (deep neural network)</td>
                        <td>Cross-feature interactions, user-item feature crosses. Batch inference on GPU or optimized CPU (ONNX Runtime).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Re-Ranking</td>
                        <td>~100</td>
                        <td>~30</td>
                        <td>5-8ms</td>
                        <td>Medium (rules + lightweight model)</td>
                        <td>Diversity injection, freshness boost, business rules (promoted content, content policy filters).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Final Assembly</td>
                        <td>~30</td>
                        <td>~20</td>
                        <td>2-3ms</td>
                        <td>None (deterministic)</td>
                        <td>Layout optimization, ad slot insertion, A/B test variant application.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 1: Candidate Generation Deep Dive
                </h3>
                <p>
                  Candidate generation uses <strong>multiple retrieval sources</strong> to ensure diversity
                  and coverage. Each source contributes a subset of candidates, and the union forms the
                  input to the scoring stage.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔍',
                      title: 'Collaborative Filtering Retrieval',
                      desc: 'Use the user embedding to find the nearest 500 items via ANN search (FAISS IVF-PQ index). This captures "users like you also liked" patterns. Accounts for ~60% of candidates.',
                    },
                    {
                      icon: '📝',
                      title: 'Content-Based Retrieval',
                      desc: 'Use the user\'s recent interaction history to find similar items by content features (genre, tags, attributes). This captures "items similar to what you liked" patterns. Accounts for ~20% of candidates.',
                    },
                    {
                      icon: '🔥',
                      title: 'Trending/Popular Retrieval',
                      desc: 'Include globally trending items and items popular in the user\'s demographic segment. This prevents filter bubbles and surfaces viral content. Accounts for ~10% of candidates.',
                    },
                    {
                      icon: '🆕',
                      title: 'Freshness Retrieval',
                      desc: 'Include recently added items that match the user\'s interest profile. This ensures new items get exposure and addresses the item cold-start problem. Accounts for ~10% of candidates.',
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
                  Stage 2: Scoring Model Architecture
                </h3>
                <p>
                  The scoring model is a <strong>deep cross network</strong> (DCN-v2) that captures both
                  explicit feature interactions (via cross layers) and implicit patterns (via deep layers).
                  Unlike the two-tower model used for candidate generation, this model sees the full
                  user-item feature vector and can model fine-grained interactions.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Model Architecture</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Input Features (200+ features)
├── User features (50): demographics, behavioral stats, embeddings
├── Item features (80): metadata, popularity, quality scores, embeddings
├── Context features (20): time, device, location
└── Cross features (50+): user-item interactions, affinity scores

Model: DCN-v2 (Deep & Cross Network)
├── Embedding Layer: Categorical features → dense vectors
├── Cross Network (3 layers): Explicit feature interactions
│   └── x_{l+1} = x_0 * (W_l * x_l + b_l) + x_l
├── Deep Network (4 layers, 1024→512→256→128): Implicit patterns
│   └── ReLU activation, BatchNorm, Dropout(0.1)
├── Concatenation: [cross_output, deep_output]
└── Output: sigmoid(linear(concat)) → P(engagement)

Training: Binary cross-entropy loss
Optimization: AdaGrad with learning rate 0.01
Features: Logged from serving (no training-serving skew)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 3: Re-Ranking for Diversity and Business Rules
                </h3>
                <p>
                  The scoring model optimizes for individual item relevance, but a list of the top-100
                  highest-scored items may be monotonous (all from the same genre) or violate business
                  constraints. The re-ranker addresses this:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Re-Ranking Rule</th>
                        <th>What It Does</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Diversity Injection</td>
                        <td>Uses Maximal Marginal Relevance (MMR) to penalize items too similar to already-selected items.</td>
                        <td>A page of 20 action movies is worse than 15 action + 3 comedy + 2 documentary, even if all 20 action movies scored higher.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness Boost</td>
                        <td>Applies a time-decay multiplier that boosts newer items: boost = 1 + 0.2 * exp(-age_hours/24).</td>
                        <td>Users expect to see new content. Without a freshness boost, evergreen popular items dominate permanently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business Rules</td>
                        <td>Promoted content is inserted at fixed positions. Blocked/reported items are removed. Category quotas are enforced.</td>
                        <td>Revenue from promoted content. Legal compliance with content policies. Editorial curation for brand consistency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deduplication</td>
                        <td>Removes items the user has already seen in the current session or recently engaged with.</td>
                        <td>Showing the same item repeatedly degrades trust in the recommendation quality.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Latency Budget Breakdown (50ms total)</strong>
                    <br />
                    Network ingress: 3ms. Feature assembly: 5ms. Candidate generation (ANN): 7ms. Scoring
                    (batch inference, 1000 items): 12ms. Re-ranking: 8ms. Response serialization: 3ms.
                    Network egress: 3ms. Overhead/buffer: 9ms. <strong>Total: 50ms.</strong>
                    Every optimization (batch inference, Redis pipelining, ANN indexing) exists to stay
                    within this budget.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-SURFACE PERSONALIZATION ============ */}
          <section id="multi-surface">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📱</span>
                  Multi-Surface Personalization
                </h2>
                <p>
                  A modern personalization engine does not serve a single surface. The same user expects
                  personalized experiences across the homepage, search results, email digests, push notifications,
                  and in-app discovery modules. Each surface has different constraints, latency budgets, and
                  optimization objectives.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Surface</th>
                        <th>Latency Budget</th>
                        <th>Optimization Goal</th>
                        <th>Candidate Pool</th>
                        <th>Special Constraints</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Homepage</td>
                        <td>50ms (real-time)</td>
                        <td>Engagement (clicks, dwell time, session depth)</td>
                        <td>Full catalog (100M+ items)</td>
                        <td>Must load above-the-fold content first. Progressive loading for lower rows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search</td>
                        <td>30ms (real-time)</td>
                        <td>Relevance to query + personalization</td>
                        <td>Query-filtered subset (1K-100K items)</td>
                        <td>Query intent must dominate over user history. Personalization is a secondary signal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Email Digest</td>
                        <td>Hours (batch)</td>
                        <td>Open rate, click-through rate</td>
                        <td>Pre-selected top 20-50 items per user</td>
                        <td>Batch generated for all users. Must select send time per user. Limited real estate (5-10 items).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push Notification</td>
                        <td>Minutes (near-real-time)</td>
                        <td>Tap rate, opt-out minimization</td>
                        <td>Single best item</td>
                        <td>Extremely limited budget (1-3 per day). Wrong notification = user disables push. Highest stakes per impression.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-App Modules</td>
                        <td>50ms (real-time)</td>
                        <td>Cross-category discovery</td>
                        <td>Category-specific subsets</td>
                        <td>"Because you watched X" rows. Must explain the recommendation logic to build trust.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Unified vs. Surface-Specific Models
                </h3>
                <p>
                  A key architectural decision: do we train one model for all surfaces or separate models per surface?
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shared Embedding Layer (Unified)',
                      desc: 'User and item embeddings are shared across all surfaces. This ensures a consistent understanding of user preferences regardless of where the recommendation appears. Training data from all surfaces contributes to embedding quality.',
                    },
                    {
                      title: 'Surface-Specific Ranking Heads (Specialized)',
                      desc: 'Each surface has its own ranking head (final layers) that optimizes for surface-specific objectives. The homepage head optimizes for engagement. The email head optimizes for open rates. The push head optimizes for tap rates while penalizing opt-outs.',
                    },
                    {
                      title: 'Surface Context as Input Feature',
                      desc: 'The surface type (homepage, search, email, push) is an input feature to the model, not a separate model. This allows the shared layers to learn cross-surface patterns (e.g., "items that are clicked on homepage are also opened in email") while the surface-specific heads specialize.',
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
                    <strong>Cross-Surface Consistency</strong>
                    <br />
                    If a user marks an item as "not interested" on the homepage, that signal must propagate to
                    email, push, and search within seconds. This requires a shared feature store and real-time
                    event propagation via <TechTooltip techId="kafka">Kafka</TechTooltip>. Without this, a user
                    who dislikes an item on the homepage receives a push notification for the same item — a
                    terrible experience that erodes trust in the product.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COLD START & NEW USER HANDLING ============ */}
          <section id="cold-start">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧊</span>
                  Cold Start & New User Handling
                </h2>
                <p>
                  Cold start is the chicken-and-egg problem: the personalization engine needs user behavior to
                  make good recommendations, but users need good recommendations to generate behavior. Every
                  platform faces this for both <strong>new users</strong> (no history) and{' '}
                  <strong>new items</strong> (no engagement data).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  New User Cold Start Strategy
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Popularity Fallback (0 interactions)',
                      desc: 'Show globally popular items segmented by the user\'s available context: country, language, device type, and referral source. If a user signed up from a gaming ad, bias toward gaming content. This works because popular items have a higher base rate of engagement — the "safe bet."',
                    },
                    {
                      title: 'Phase 2: Onboarding Signals (1-5 interactions)',
                      desc: 'Present an explicit preference selector: "Pick 3 categories you\'re interested in." This costs a few seconds of user time but provides high-quality signal. TikTok uses this to bootstrap its algorithm. The selected categories initialize a sparse user embedding.',
                    },
                    {
                      title: 'Phase 3: Rapid Adaptation (5-20 interactions)',
                      desc: 'After a handful of clicks, the real-time feature pipeline has enough signal to build a preliminary behavioral profile. Use a content-based model (items similar to what they clicked) to personalize. The collaborative filtering model is not yet reliable with so few data points.',
                    },
                    {
                      title: 'Phase 4: Full Personalization (20+ interactions)',
                      desc: 'The collaborative filtering model has sufficient data to generate meaningful user embeddings. The full ranking pipeline engages. Thompson sampling exploration rate is elevated (15-20%) for the first few weeks to accelerate preference discovery.',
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
                  New Item Cold Start Strategy
                </h3>
                <p>
                  New items lack engagement data, making collaborative filtering useless for them. Our strategy:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>When It Applies</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-Based Embedding</td>
                        <td>Generate the item embedding from its content features (title, description, category, tags) using the item tower of the two-tower model. No engagement data needed.</td>
                        <td>All new items from moment of creation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exploration Boost</td>
                        <td>New items receive a 2-3x score multiplier that decays over 48-72 hours. This guarantees minimum exposure to collect engagement data.</td>
                        <td>First 48-72 hours after item creation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Similar Item Priors</td>
                        <td>Initialize the new item's engagement statistics using the average statistics of similar existing items (same category, same creator).</td>
                        <td>Items from known creators or well-defined categories</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedicated Exploration Slots</td>
                        <td>Reserve 10-15% of recommendation slots specifically for items with fewer than 1000 impressions.</td>
                        <td>All surfaces, continuously</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Matthew Effect</strong>
                    <br />
                    Without active cold-start mitigation, popular items get more exposure, which generates more
                    engagement data, which makes the model recommend them even more — a rich-get-richer feedback
                    loop. New items never get enough exposure to prove their quality. This is why dedicated
                    exploration slots and freshness boosts are not optional — they are essential for a healthy
                    content ecosystem.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ A/B TESTING FRAMEWORK ============ */}
          <section id="ab-testing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  A/B Testing Framework
                </h2>
                <p>
                  Without rigorous experimentation, you cannot know if a model change actually improves
                  recommendations or just appears to in offline evaluation. The A/B testing framework is
                  the scientific backbone of the personalization engine.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Experiment Assignment
                </h3>
                <p>
                  Users are assigned to experiment variants via deterministic hashing:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def get_experiment_variant(user_id: str, experiment_id: str,
                           num_variants: int = 2) -> int:
    """
    Deterministic experiment assignment.
    Same user always gets same variant for a given experiment.
    Different experiments are independent (no cross-contamination).
    """
    hash_input = f"{user_id}:{experiment_id}"
    hash_value = hashlib.md5(hash_input.encode()).hexdigest()
    bucket = int(hash_value[:8], 16) % 1000  # 0-999

    # Traffic allocation: e.g., 50/50 split
    variant = bucket % num_variants
    return variant  # 0 = control, 1 = treatment`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Engagement Metrics
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Definition</th>
                        <th>Why It Matters</th>
                        <th>Guardrail?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Click-Through Rate (CTR)</td>
                        <td>Clicks / Impressions</td>
                        <td>Primary measure of recommendation relevance</td>
                        <td>No — optimization target</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Engagement Time</td>
                        <td>Total dwell time on recommended items per session</td>
                        <td>Captures depth of engagement beyond shallow clicks</td>
                        <td>No — optimization target</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conversion Rate</td>
                        <td>Purchases / Visits (for e-commerce)</td>
                        <td>Direct revenue impact</td>
                        <td>No — optimization target</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session Depth</td>
                        <td>Number of items viewed per session</td>
                        <td>Indicates user satisfaction and content discovery</td>
                        <td>No — secondary metric</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Retention (7-day)</td>
                        <td>Users returning within 7 days / Total users</td>
                        <td>Long-term health metric. Short-term engagement can harm long-term retention.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes — guardrail</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Diversity</td>
                        <td>Unique categories/genres in recommendations</td>
                        <td>Prevents filter bubbles. Low diversity = stale experience.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes — guardrail</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Negative Feedback Rate</td>
                        <td>"Not interested" clicks + hides / Impressions</td>
                        <td>Direct signal of bad recommendations. Must not increase with any model change.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes — guardrail</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Guardrail Metrics: The Unsung Heroes</strong>
                    <br />
                    Guardrail metrics are constraints that must not degrade, even if the primary metric improves.
                    A model that increases CTR by 5% but decreases 7-day retention by 1% is a <strong>net negative</strong>.
                    The retention impact represents millions of lost users. Every experiment must pass all guardrail
                    checks before being promoted to production. Netflix calls these "do not harm" metrics.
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
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Latency Spike</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> cluster experiences hot keys (popular user profiles accessed by millions of concurrent sessions)</td>
                        <td>Client-side caching of hot features. Redis read replicas. Feature pre-fetching for predicted next-page items.</td>
                        <td>Feature assembly exceeds 10ms budget, cascading to total latency beyond 50ms. Degraded recommendations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Serving Overload</td>
                        <td>Peak QPS (600K) exceeds model server fleet capacity. GPU/CPU inference saturated.</td>
                        <td>Auto-scaling on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with predictive scaling (scale up before peak, not during). Model distillation for lighter inference. Batch inference with dynamic batching.</td>
                        <td>Ranking latency exceeds budget. Fallback to cached rankings or popularity-based results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ANN Index Staleness</td>
                        <td>FAISS index rebuilt hourly. New items added in the last hour are invisible to candidate generation.</td>
                        <td>Real-time index append via streaming updates. Dedicated "new items" retrieval source that bypasses ANN. Dual-index strategy (stable + incremental).</td>
                        <td>New items get zero exposure for up to 1 hour. Severe cold-start amplification.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="kafka">Kafka</TechTooltip> Consumer Lag</td>
                        <td>Feature pipeline consumers fall behind during event spikes (viral events, major releases).</td>
                        <td>Increase consumer parallelism. Prioritize recent events over old ones. Feature freshness degrades gracefully (use last-known-good features instead of failing).</td>
                        <td>Features become stale (minutes-old instead of seconds-old). Recommendations reflect old behavior, not current session.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training-Serving Skew</td>
                        <td>Feature transformation code diverges between training (Python/Spark) and serving (Java/C++) over time as engineers modify one without updating the other.</td>
                        <td>Single source of truth for feature transformations. Use feature logging: train on served features, not recomputed ones. Continuous monitoring of feature distribution drift.</td>
                        <td>Model accuracy degrades silently. Engagement metrics drop 5-15% before anyone notices. The hardest bug to diagnose.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Staleness</td>
                        <td>User embeddings updated hourly but user behavior changes within a session (e.g., user shifts from browsing comedy to horror).</td>
                        <td>Session-level embedding adjustment: blend the pre-computed embedding with a lightweight real-time session embedding computed from the last N interactions.</td>
                        <td>Recommendations lag behind user intent. "I just watched 3 horror movies but the homepage still shows comedies."</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing training-serving skew demonstrates real production ML experience. Say:
                    "The biggest risk in this design is silent degradation from feature skew. Here is how I would
                    detect and prevent it..." This instantly signals senior-level thinking that goes beyond
                    textbook system design.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making
                  the "right" choice — it is <strong>articulating what you are giving up and why the trade-off
                  is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Two-tower over single-tower for candidate gen</td>
                        <td>Decoupled computation: pre-compute item embeddings offline, only compute user embedding online</td>
                        <td>Cannot model fine-grained user-item feature interactions at the retrieval stage</td>
                        <td>Scoring all 100M items with a cross-feature model is computationally impossible in 50ms. The two-tower + ANN approach is the only feasible path at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-stage funnel over single-stage ranking</td>
                        <td>Each stage can use an appropriately complex model. Total compute stays within budget.</td>
                        <td>Good items may be filtered out by the simpler candidate generation stage (recall loss).</td>
                        <td>A single model scoring 100M items at 12ms per 1000 items would take 20 minutes. The funnel reduces this to 50ms by trading a small amount of recall for massive latency savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-time features via Flink over batch-only</td>
                        <td>Feature freshness within seconds. User actions immediately influence recommendations.</td>
                        <td>Operational complexity of maintaining a streaming pipeline. Flink is harder to debug than Spark.</td>
                        <td>Users expect "not interested" to take immediate effect. A 24-hour delay in feature updates is unacceptable for session-level signals. The operational cost is justified by user experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thompson Sampling over epsilon-greedy</td>
                        <td>Near-optimal regret. Principled exploration that focuses on uncertain items, not random ones.</td>
                        <td>Computational overhead of maintaining and sampling from posterior distributions at serving time.</td>
                        <td>Epsilon-greedy wastes 5% of impressions on truly random items (many of which are clearly bad). Thompson Sampling explores intelligently — only items where the model is uncertain. This translates to 2-3% better engagement in A/B tests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="redis">Redis</TechTooltip> for feature store over <TechTooltip techId="cassandra">Cassandra</TechTooltip></td>
                        <td>Sub-millisecond feature lookups. Pipeline support for batch fetching 200+ keys.</td>
                        <td>Higher cost per GB (RAM vs. SSD). Limited to ~2TB per cluster.</td>
                        <td>Feature assembly has a 10ms budget. Cassandra's 5ms per query would consume half the budget for a single feature. Redis at 0.5ms per pipeline allows 200+ features in 2ms. The cost difference is ~$50K/month — trivial compared to the revenue impact of recommendation quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unified model with surface-specific heads over separate models per surface</td>
                        <td>Shared embeddings leverage data from all surfaces. Consistent user understanding.</td>
                        <td>Model complexity increases. Training pipeline is more complex. A bug in shared layers affects all surfaces.</td>
                        <td>Separate models per surface would require 5x the training infrastructure and fragment the data. Shared embeddings trained on all interaction data produce 10-15% better representations than surface-specific embeddings trained on less data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Offline-Online Metric Gap</strong>
                    <br />
                    A model that shows 5% improvement in offline AUC may show 0% or even negative improvement
                    in online A/B tests. This is because offline evaluation cannot capture position bias, feedback
                    loops, or user fatigue. <strong>Never ship a model based on offline metrics alone.</strong>{' '}
                    Every change must pass an online A/B test with guardrail metric checks. This is why the
                    experimentation framework is as important as the model itself.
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
                  <li><span>1.</span>"Deep Neural Networks for YouTube Recommendations" - Google (2016) — The foundational paper on two-stage candidate generation + ranking</li>
                  <li><span>2.</span>"Wide & Deep Learning for Recommender Systems" - Google (2016) — Combining memorization and generalization in ranking models</li>
                  <li><span>3.</span>"DCN V2: Improved Deep & Cross Network" - Google (2021) — State-of-the-art cross-feature interaction modeling</li>
                  <li><span>4.</span>"System Design for Recommendations at Netflix" - Netflix Tech Blog — Real-time personalization infrastructure</li>
                  <li><span>5.</span>"Scaling Recommendation Engine at Spotify" - Spotify Engineering — Embedding-based discovery at scale</li>
                  <li><span>6.</span>"PinSage: A New Graph Convolutional Neural Network" - Pinterest (2018) — Graph-based item embeddings for 3B+ nodes</li>
                  <li><span>7.</span>"Monolith: Real Time Recommendation System With Collisionless Embedding Table" - TikTok/ByteDance (2022)</li>
                  <li><span>8.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Feature stores, training-serving skew, ML infrastructure</li>
                  <li><span>9.</span>"Practical Recommendations for Gradient-Based Training of Deep Architectures" - Yoshua Bengio — Hyperparameter tuning and training best practices</li>
                  <li><span>10.</span>"A Survey of Exploration Methods in Reinforcement Learning" — Thompson Sampling, UCB, and contextual bandits in recommendation systems</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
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

export default PersonalizationEngine;
