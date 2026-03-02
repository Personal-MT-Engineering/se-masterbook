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
  { id: 'data-model', label: 'Data Model' },
  { id: 'candidate-generation', label: 'Candidate Generation' },
  { id: 'ranking-model', label: 'Ranking Model' },
  { id: 'realtime-batch', label: 'Real-Time vs Batch Pipeline' },
  { id: 'feature-store', label: 'Feature Store Design' },
  { id: 'ab-testing', label: 'A/B Testing & Experimentation' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RecommendationSystem() {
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
            <h1 className="problem-detail__title">Design a Recommendation System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 Netflix, YouTube, Spotify, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design + ML Systems</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a personalized recommendation engine at the scale of Netflix, YouTube, or Spotify</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500M+ users, 100M+ items, 10B+ interactions/day, &lt;200ms serving latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Multi-stage pipeline, cold start, feature freshness, exploration vs exploitation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Feature Store, Vector DB, Embedding Models, Kafka, Redis, GPU Clusters, A/B Testing</span>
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
                  A recommendation system is the engine behind personalized content delivery. When Netflix
                  suggests a movie you end up loving, when YouTube auto-plays a video that keeps you watching,
                  or when Spotify creates a Discover Weekly playlist that feels handpicked — a recommendation
                  system made that decision. These systems are responsible for <strong>driving 80% of content
                  consumed on Netflix</strong>, <strong>70% of watch time on YouTube</strong>, and{' '}
                  <strong>over 30% of revenue at Amazon</strong>.
                </p>
                <p>
                  The core problem sounds simple: given a user and a catalog of items, predict which items
                  the user will enjoy most. But at scale — <strong>500 million users</strong>,{' '}
                  <strong>100 million items</strong>, and <strong>10 billion interactions per day</strong> — this
                  becomes one of the most challenging system design problems in the industry. You cannot score
                  every item for every user in real time. You cannot store a full user-item matrix (50 petabytes).
                  You must balance quality with latency, personalization with diversity, and exploitation of
                  known preferences with exploration of new content.
                </p>
                <p>
                  Designing a recommendation system is a favorite interview question at Netflix, Google (YouTube),
                  Spotify, Amazon, TikTok, and LinkedIn. It uniquely tests your ability to combine system design
                  fundamentals (scalability, caching, data pipelines) with machine learning infrastructure
                  (feature stores, model serving, experimentation). This is not a pure backend problem or a pure
                  ML problem — it lives at the intersection.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Clarify the domain with your interviewer early. A Netflix-style recommendation system
                    (long-form video, limited catalog, subscription model) has fundamentally different constraints
                    than a TikTok-style system (short-form video, infinite catalog, ad-supported). The domain
                    determines the trade-offs. In this design, we build a general-purpose recommendation
                    system and note where domain-specific decisions diverge.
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
                  A recommendation system interview is not about reciting model architectures. It is about
                  demonstrating a <strong>structured mental framework</strong> that derives the design from
                  first principles. Here is the five-step process a senior ML infrastructure engineer follows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Domain
                </h3>
                <p>
                  Before drawing any boxes, understand what makes recommendations fundamentally different from
                  other systems. A recommendation system has three unique properties:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>No single correct answer:</strong> Unlike a search engine (where the user tells
                    you what they want), recommendations must infer intent from implicit signals. A user
                    watching 80% of a movie might love it or might have fallen asleep. This ambiguity is
                    the core ML challenge.
                  </li>
                  <li>
                    <strong>Feedback loop:</strong> The system's output (what you recommend) directly influences
                    its input (what users interact with). This creates a self-reinforcing loop that can amplify
                    bias. If you only recommend popular items, you only get data on popular items, making them
                    appear even more popular.
                  </li>
                  <li>
                    <strong>Massive search space:</strong> With 100M items and 500M users, the potential
                    user-item matrix has 50 quadrillion cells. You cannot score every item for every user.
                    This forces a multi-stage funnel approach to progressively narrow the candidate set.
                  </li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When a candidate starts with "Let me understand the domain constraints before proposing
                    an architecture," the interviewer knows they are dealing with someone who builds systems
                    that actually work in production — not someone who memorized a diagram.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Core Challenges
                </h3>
                <p>
                  Not all parts of a recommendation system are equally hard. Rank the sub-problems by
                  difficulty to know where to focus:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Candidate Generation at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must reduce 100M items to ~1000 candidates in under 50ms. Brute-force scoring is impossible. Requires approximate nearest neighbor search over learned embeddings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ranking Model Serving</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must score ~1000 candidates with a deep neural network in under 100ms. Requires GPU-accelerated inference with dynamic batching. Model has hundreds of features needing real-time assembly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Freshness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A user who just watched 3 horror movies in a row should get horror recommendations NOW, not after tomorrow's batch job. Requires dual real-time + batch feature computation pipelines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>New users have no interaction history. New items have no engagement data. Must bootstrap recommendations from contextual signals (device, location, time) and content features.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Testing Infrastructure</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must simultaneously run 100+ experiments across different model versions, features, and business rules without experiments interfering with each other.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The multi-stage pipeline (candidate generation + ranking) is
                  the hardest problem. This is where 60% of your interview answer should focus. The pipeline
                  design determines latency, quality, and scalability — everything else supports it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Requirements from the Domain
                </h3>
                <p>
                  The domain constraints force specific technical requirements. We do not pick requirements
                  arbitrarily — they are derived from how users interact with recommendations:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>&lt;200ms end-to-end latency</strong> — Users perceive delays above 200ms as
                    "laggy." Netflix measures this obsessively. At 500ms, engagement drops 5%. At 1 second,
                    users start browsing elsewhere. This latency budget must cover: feature assembly (30ms) +
                    candidate generation (50ms) + ranking (80ms) + re-ranking (20ms) + network (20ms).
                  </li>
                  <li>
                    <strong>Recommendations must update within minutes of new user activity</strong> — If a
                    user binge-watches a new genre, stale recommendations from yesterday's batch job feel
                    broken. This forces a real-time feature pipeline alongside the batch pipeline.
                  </li>
                  <li>
                    <strong>Every recommendation must be traceable for A/B testing</strong> — When a new
                    model shows a 2% drop in engagement, engineers must trace which features or model changes
                    caused it. This requires full lineage from features to model version to business rules.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Map Requirements to Architecture Components
                </h3>
                <p>
                  Each requirement maps to one or more architectural components. This is the bridge from
                  "what we need" to "how we build it":
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Requirement</th>
                        <th>Architectural Component</th>
                        <th>Why This Component</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>&lt;200ms latency</td>
                        <td>Multi-stage pipeline, Feature Store, GPU serving</td>
                        <td>Cannot score 100M items in 200ms. Multi-stage pipeline reduces to 1000 candidates. Feature Store pre-computes features for &lt;5ms assembly. GPU batching scores 1000 items in ~50ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-time updates</td>
                        <td>Kafka streaming pipeline, online Feature Store</td>
                        <td>Kafka processes user events in real-time. Online Feature Store (Redis-backed) serves the latest features to the model at inference time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>500M user scale</td>
                        <td>Sharded services, Vector DB, distributed cache</td>
                        <td>No single machine handles 500M user profiles. Embedding lookups sharded across Vector DB clusters. Redis cache absorbs read-heavy recommendation requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Experimentation</td>
                        <td>A/B Testing platform, model registry</td>
                        <td>Must route users deterministically to experiment variants. Model registry tracks which model version each user saw for attribution.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Validate with Trade-offs
                </h3>
                <p>
                  Every architectural choice has a trade-off. The final step is to verify that the trade-offs
                  we are accepting are aligned with the business requirements:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Accuracy vs Latency',
                      desc: 'A larger, deeper ranking model produces better recommendations but takes longer to run. We cap the model at ~100ms inference time and accept that a slightly simpler model is worth the latency savings. Netflix found that going from 50ms to 200ms ranking time improved quality by only 2% but increased page load by 150ms.',
                    },
                    {
                      title: 'Personalization vs Privacy',
                      desc: 'More user data means better recommendations. But GDPR, CCPA, and user trust impose limits. We design the feature store to support data deletion (right to be forgotten) and feature anonymization, even though this adds engineering complexity.',
                    },
                    {
                      title: 'Freshness vs Cost',
                      desc: 'Recomputing all features in real-time would require 10x more Kafka consumers and Feature Store writes. We use a tiered approach: session features update in real-time, user profile features update hourly, item features update daily. This reduces cost by 8x with minimal quality impact.',
                    },
                    {
                      title: 'Exploration vs Exploitation',
                      desc: 'Always showing what the model thinks is best (exploitation) leads to filter bubbles and misses new content. We allocate 10-15% of recommendation slots to exploration (items the model is uncertain about), even though this slightly reduces short-term engagement metrics.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Does the Redis cluster have enough memory for 500M user feature vectors? Does the GPU cluster handle 50K inference QPS? Can Kafka process 10B events/day? Numbers catch wishful thinking before it reaches production.',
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
                    Many candidates jump straight to "we use collaborative filtering and a neural network."
                    Without first establishing WHY a multi-stage pipeline is needed (latency budget), WHY
                    a feature store exists (training-serving skew), and WHY we need both batch and real-time
                    pipelines (feature freshness), the design lacks the reasoning that interviewers evaluate.
                    The thought process IS the answer.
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
                      <li>Generate personalized recommendations for each user across multiple surfaces (homepage, detail page, search results)</li>
                      <li>Support real-time updates — recommendations reflect recent user activity within minutes</li>
                      <li>Handle multi-modal content (videos, music, articles, products depending on domain)</li>
                      <li>Solve cold start for new users (no history) and new items (no engagement data)</li>
                      <li>Support A/B testing to compare model versions and algorithmic changes</li>
                      <li>Apply business rules: content diversity, freshness boosting, promotional slots, parental controls</li>
                      <li>Provide explanation signals ("Because you watched X", "Trending in your area")</li>
                      <li>Handle explicit feedback (ratings, likes) and implicit feedback (watch time, scroll depth, skips)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end serving latency &lt;200ms at p99</li>
                      <li>Support 500M+ daily active users with 50K+ recommendation QPS</li>
                      <li>Feature freshness: session-level features update in &lt;1 minute</li>
                      <li>System availability of 99.99% (recommendations are the primary user experience)</li>
                      <li>Model training pipeline processes 10B+ daily interactions within 24 hours</li>
                      <li>Support 100+ concurrent A/B experiments without interference</li>
                      <li>Graceful degradation: serve cached or popularity-based fallbacks during outages</li>
                      <li>GDPR/CCPA compliant: support data deletion and feature anonymization</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"&lt;200ms end-to-end latency"</strong> — This single constraint eliminates
                    any design that scores all 100M items per request. Even at 1 microsecond per item,
                    scoring 100M items takes 100 seconds. This forces the multi-stage funnel architecture:
                    candidate generation (reduce to ~1000 items) then ranking (score ~1000 items with a
                    complex model). The latency budget IS the architecture.
                    <br /><br />
                    <strong>"Graceful degradation"</strong> — If the ML ranking service goes down, users
                    must still see content. This means we cache the most recent recommendations per user
                    in <TechTooltip techId="redis">Redis</TechTooltip> and maintain a popularity-based
                    fallback that requires no ML inference. This redundancy adds complexity but prevents
                    blank screens — the worst user experience.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core recommendation pipeline: candidate generation,
                    ranking, and serving infrastructure. We will not deep-dive into the ML model internals
                    (loss functions, training tricks) but will cover the system infrastructure that enables
                    model training and serving at scale. The system design aspects — feature stores, serving
                    infrastructure, experimentation — are what interviewers evaluate.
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
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Daily Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Items in Catalog</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Interactions / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~50K</div>
                    <div className="estimation-card__label">Recommendation QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation QPS</td>
                        <td>500M users x 8 sessions / 86,400s</td>
                        <td><code>~46,000</code></td>
                        <td>No single model server handles this. Need a fleet of GPU servers behind a load balancer with auto-scaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>46K x 3 (peak factor, evenings)</td>
                        <td><code>~138,000</code></td>
                        <td>Must provision for peak. Auto-scaling GPU instances takes minutes, so pre-warming is critical during ramp-up periods.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Ingestion Rate</td>
                        <td>10B events / 86,400s</td>
                        <td><code>~115,000 events/s</code></td>
                        <td>Standard message queue cannot handle this. Kafka with partitioned topics is required for this throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Size (Online)</td>
                        <td>500M users x 2KB features + 100M items x 1KB</td>
                        <td><code>~1.1 TB</code></td>
                        <td>Fits in a Redis cluster (10-15 nodes with 128GB each). Validates the online feature store approach.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Size (Offline)</td>
                        <td>500M users x 365 days x 5KB daily features</td>
                        <td><code>~912 TB/year</code></td>
                        <td>Requires columnar storage (Parquet on S3). No traditional DB handles near-petabyte analytical workloads economically.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Index Size</td>
                        <td>100M items x 256-dim x 4 bytes</td>
                        <td><code>~100 GB</code></td>
                        <td>Fits in a single Vector DB node's memory. For redundancy and throughput, shard across 3-5 nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Training Data</td>
                        <td>10B interactions x ~500 bytes each</td>
                        <td><code>~5 TB/day</code></td>
                        <td>Training pipeline must process 5TB daily. Distributed training on GPU cluster required. Single-machine training would take days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Servers for Inference</td>
                        <td>138K peak QPS / 3000 QPS per GPU</td>
                        <td><code>~46 GPUs</code></td>
                        <td>Approximately 6-12 multi-GPU servers. Dynamic batching is critical — without it, GPU utilization drops to ~20%, requiring 5x more machines.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Funnel Economics</strong>
                    Scoring 100M items per request at 50K QPS means 5 trillion model inferences per second.
                    Even at 1 microsecond per inference, this requires 5 million GPUs. Obviously impossible.
                    The multi-stage funnel reduces this: candidate generation retrieves ~1000 items (via cheap
                    ANN search, not model inference), then the expensive ranking model only scores 1000 items.
                    This reduces GPU needs from 5 million to ~50. <strong>The funnel is not an optimization
                    — it is a mathematical necessity.</strong>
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
                      title: 'Why a Feature Store?',
                      desc: 'Constraint: The ranking model uses 200+ features (user watch history, item popularity, time-of-day, device type). Computing these features at inference time from raw data would add 500ms+ of latency — blowing the 200ms budget. A Feature Store pre-computes features and serves them in <5ms. But more critically, it eliminates training-serving skew. If the training pipeline computes "average_watch_time" differently from the serving pipeline, the model performs poorly in production despite great offline metrics. The Feature Store is a single source of truth for feature definitions used by BOTH training and inference.',
                    },
                    {
                      title: 'Why a Vector Database for Candidate Generation?',
                      desc: 'Constraint: Must retrieve ~1000 relevant items from 100M in <50ms. SQL queries with WHERE clauses cannot do this — "find items similar to what this user likes" is not a structured query. Embedding models convert users and items into vectors in a shared space. A Vector Database uses ANN (Approximate Nearest Neighbor) algorithms like HNSW to find the 1000 closest item vectors to a user vector in ~10ms. The "approximate" in ANN is key: exact nearest neighbor over 100M vectors takes seconds. ANN sacrifices ~5% recall for 100x speed improvement — an acceptable trade-off.',
                    },
                    {
                      title: 'Why GPU Clusters for Model Serving?',
                      desc: 'Constraint: The ranking model is a deep neural network with ~100M parameters. Scoring 1000 candidates through this model on a CPU takes ~500ms. On a GPU with dynamic batching, the same operation takes ~50ms — 10x faster. At 50K QPS, we need this speedup to stay within the latency budget. GPUs are expensive ($98/hour for H100 instances), but the alternative (10x more CPU servers) costs more and uses more power. Dynamic batching is the key optimization: instead of processing each request individually, the model server groups 16-64 concurrent requests into a single GPU batch, increasing utilization from ~20% to ~80%.',
                    },
                    {
                      title: 'Why Kafka for the Event Pipeline?',
                      desc: 'Constraint: 115,000 user events per second (clicks, watches, skips, ratings) must flow to multiple consumers: the real-time feature pipeline, the training data pipeline, the analytics pipeline, and the A/B testing metrics pipeline. If the event producer called each consumer synchronously, a slow analytics pipeline would delay real-time features. Kafka decouples producers from consumers — each consumer reads at its own pace. Kafka also provides durability: if the training pipeline crashes, events are retained (configurable retention) and replayed. Without Kafka, lost events mean missing training data, which means a worse model.',
                    },
                    {
                      title: 'Why Redis for Caching Recommendations?',
                      desc: 'Constraint: 50K QPS for recommendations, and 80% of users return to the same page within minutes. Running the full ML pipeline for every request wastes GPU compute. Redis caches the most recent recommendations per user with <1ms read latency and a TTL of 5-15 minutes. Cache hit rate of ~60% reduces GPU QPS from 50K to ~20K — cutting GPU costs by 60%. Redis also serves as the fallback: if the ML pipeline is unavailable (deployment, outage), the last cached recommendations are served, maintaining availability.',
                    },
                    {
                      title: 'Why a Separate Re-ranking Stage?',
                      desc: 'Constraint: The ML ranking model optimizes for engagement (predicted click-through rate, watch time). But business needs are broader: content diversity (don\'t show 10 horror movies in a row), freshness (boost newly released content), promotions (contractual obligations to feature certain content), and parental controls. These rules change frequently — sometimes daily. Embedding them in the ML model would require retraining on every rule change. A separate re-ranking stage applies business rules as post-processing filters, decoupling ML optimization from business logic. This separation means product managers can update rules without ML engineer involvement.',
                    },
                    {
                      title: 'Why an A/B Testing Platform?',
                      desc: 'Constraint: A new ranking model shows +5% CTR in offline evaluation. But offline metrics often do not correlate with online metrics (a famous problem in recommendation systems). The only reliable way to validate changes is online A/B testing with real users. The A/B testing platform deterministically assigns users to experiment variants, tracks metrics per variant, and computes statistical significance. Without it, every model deployment is a gamble. Netflix runs 250+ concurrent A/B tests — this is not optional infrastructure, it is the decision-making backbone.',
                    },
                    {
                      title: 'Why an API Gateway?',
                      desc: 'Constraint: The recommendation pipeline spans multiple microservices (Feature Store, Candidate Generation, Ranking, Re-ranking). The client should not need to know about or call each service individually. The API Gateway provides a single entry point, handles authentication, rate limiting, and request routing. It also implements the experimentation routing layer — directing users to different model versions based on their A/B test assignment. Without it, experiment routing logic would be duplicated across every client application.',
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
                    Notice that we did not start with "let's use a feature store" or "let's use vector databases."
                    We started with constraints (latency, throughput, freshness, experimentation) and derived the
                    technology choices. This is the difference between a junior engineer who lists ML buzzwords
                    and a senior engineer who justifies every component. In an interview, the justification IS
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
                  Now that we have justified every component, let's see how they connect. The system
                  follows a <TechTooltip techId="microservices">microservices architecture</TechTooltip>{' '}
                  with a multi-stage ML pipeline at its core. Data flows through the system in two paths:
                  the <strong>serving path</strong> (user request to recommendation response, &lt;200ms) and the{' '}
                  <strong>training path</strong> (user interactions to improved models, hours to days).
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="500" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Recommendation System — High-Level Architecture</text>

                    {/* User / Client */}
                    <rect x="410" y="55" width="180" height="40" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="500" y="80" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">User / Client App</text>

                    {/* Arrow down */}
                    <line x1="500" y1="95" x2="500" y2="115" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* API Gateway */}
                    <rect x="380" y="115" width="240" height="40" rx="8" fill="#8b5cf6" opacity="0.9" />
                    <text x="500" y="140" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">API Gateway + A/B Router</text>

                    {/* Arrow down */}
                    <line x1="500" y1="155" x2="500" y2="180" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Serving Pipeline Box */}
                    <rect x="140" y="180" width="720" height="200" rx="12" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="6,4" />
                    <text x="160" y="200" fill="#94a3b8" fontSize="11" fontWeight="600">SERVING PIPELINE (&lt;200ms)</text>

                    {/* Candidate Generation */}
                    <rect x="160" y="215" width="200" height="55" rx="8" fill="#059669" opacity="0.85" />
                    <text x="260" y="237" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Candidate Generation</text>
                    <text x="260" y="255" textAnchor="middle" fill="#d1fae5" fontSize="10">100M → ~1000 items | ~50ms</text>

                    {/* Arrow right */}
                    <line x1="360" y1="242" x2="390" y2="242" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Ranking Model */}
                    <rect x="390" y="215" width="200" height="55" rx="8" fill="#d97706" opacity="0.85" />
                    <text x="490" y="237" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Ranking Model (GPU)</text>
                    <text x="490" y="255" textAnchor="middle" fill="#fef3c7" fontSize="10">Score ~1000 items | ~80ms</text>

                    {/* Arrow right */}
                    <line x1="590" y1="242" x2="620" y2="242" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Re-ranking */}
                    <rect x="620" y="215" width="220" height="55" rx="8" fill="#dc2626" opacity="0.8" />
                    <text x="730" y="237" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Re-ranking / Business Rules</text>
                    <text x="730" y="255" textAnchor="middle" fill="#fecaca" fontSize="10">Diversity, freshness | ~20ms</text>

                    {/* Feature Store (connected to both candidate gen and ranking) */}
                    <rect x="300" y="300" width="200" height="50" rx="8" fill="#0ea5e9" opacity="0.85" />
                    <text x="400" y="322" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Feature Store (Online)</text>
                    <text x="400" y="337" textAnchor="middle" fill="#e0f2fe" fontSize="10">Redis-backed | &lt;5ms lookups</text>

                    {/* Lines from Feature Store to Candidate Gen and Ranking */}
                    <line x1="350" y1="300" x2="260" y2="270" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="450" y1="300" x2="490" y2="270" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Vector DB */}
                    <rect x="160" y="300" width="120" height="50" rx="8" fill="#7c3aed" opacity="0.8" />
                    <text x="220" y="322" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Vector DB</text>
                    <text x="220" y="337" textAnchor="middle" fill="#ede9fe" fontSize="10">ANN Search</text>

                    {/* Line from Vector DB to Candidate Gen */}
                    <line x1="220" y1="300" x2="240" y2="270" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Redis Cache */}
                    <rect x="560" y="300" width="140" height="50" rx="8" fill="#ef4444" opacity="0.75" />
                    <text x="630" y="322" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Redis Cache</text>
                    <text x="630" y="337" textAnchor="middle" fill="#fecaca" fontSize="10">Cached results</text>

                    {/* Line from Cache to Re-ranking */}
                    <line x1="630" y1="300" x2="700" y2="270" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Response arrow */}
                    <rect x="720" y="300" width="120" height="50" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="780" y="322" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Response</text>
                    <text x="780" y="337" textAnchor="middle" fill="#d1fae5" fontSize="10">Top N recs</text>

                    {/* Line from Reranking to Response */}
                    <line x1="760" y1="270" x2="770" y2="300" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Divider */}
                    <line x1="50" y1="400" x2="950" y2="400" stroke="#1e293b" strokeWidth="1" />

                    {/* Training & Data Pipeline Box */}
                    <rect x="50" y="410" width="900" height="290" rx="12" fill="none" stroke="#1e293b" strokeWidth="2" strokeDasharray="6,4" />
                    <text x="70" y="432" fill="#94a3b8" fontSize="11" fontWeight="600">TRAINING & DATA PIPELINE (hours to days)</text>

                    {/* User Events */}
                    <rect x="70" y="450" width="160" height="45" rx="8" fill="#f59e0b" opacity="0.8" />
                    <text x="150" y="473" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">User Events</text>
                    <text x="150" y="487" textAnchor="middle" fill="#fef3c7" fontSize="10">Clicks, watches, skips</text>

                    {/* Arrow right */}
                    <line x1="230" y1="472" x2="260" y2="472" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Kafka */}
                    <rect x="260" y="450" width="160" height="45" rx="8" fill="#6366f1" opacity="0.85" />
                    <text x="340" y="473" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Kafka Event Bus</text>
                    <text x="340" y="487" textAnchor="middle" fill="#e0e7ff" fontSize="10">115K events/sec</text>

                    {/* Arrows from Kafka */}
                    <line x1="420" y1="460" x2="480" y2="460" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <line x1="340" y1="495" x2="340" y2="535" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <line x1="420" y1="480" x2="680" y2="530" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Real-time Feature Pipeline */}
                    <rect x="480" y="440" width="180" height="45" rx="8" fill="#0ea5e9" opacity="0.8" />
                    <text x="570" y="463" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Real-time Feature Pipeline</text>
                    <text x="570" y="477" textAnchor="middle" fill="#e0f2fe" fontSize="10">Stream processing</text>

                    {/* Arrow from RT pipeline to Feature Store Online */}
                    <line x1="660" y1="462" x2="730" y2="462" stroke="#0ea5e9" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Feature Store (Online) - in training section */}
                    <rect x="730" y="440" width="180" height="45" rx="8" fill="#0ea5e9" opacity="0.6" />
                    <text x="820" y="463" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Feature Store (Online)</text>
                    <text x="820" y="477" textAnchor="middle" fill="#e0f2fe" fontSize="10">Syncs to serving layer</text>

                    {/* Batch Feature Pipeline */}
                    <rect x="200" y="535" width="200" height="45" rx="8" fill="#0d9488" opacity="0.8" />
                    <text x="300" y="558" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Batch Feature Pipeline</text>
                    <text x="300" y="572" textAnchor="middle" fill="#ccfbf1" fontSize="10">Spark / Daily aggregations</text>

                    {/* Arrow from batch to offline store */}
                    <line x1="400" y1="557" x2="470" y2="557" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Feature Store (Offline) */}
                    <rect x="470" y="535" width="180" height="45" rx="8" fill="#0ea5e9" opacity="0.6" />
                    <text x="560" y="558" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Feature Store (Offline)</text>
                    <text x="560" y="572" textAnchor="middle" fill="#e0f2fe" fontSize="10">S3 / Parquet / Training</text>

                    {/* Arrow from offline store to training */}
                    <line x1="560" y1="580" x2="560" y2="620" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* ML Training Pipeline */}
                    <rect x="420" y="620" width="280" height="55" rx="8" fill="#ec4899" opacity="0.8" />
                    <text x="560" y="643" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">ML Training Pipeline (GPU Cluster)</text>
                    <text x="560" y="660" textAnchor="middle" fill="#fce7f3" fontSize="10">Embedding + Ranking model training</text>

                    {/* Arrow from training to model registry */}
                    <line x1="700" y1="647" x2="750" y2="647" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Model Registry */}
                    <rect x="750" y="620" width="170" height="55" rx="8" fill="#8b5cf6" opacity="0.8" />
                    <text x="835" y="643" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Model Registry</text>
                    <text x="835" y="660" textAnchor="middle" fill="#ede9fe" fontSize="10">Versioning + deployment</text>

                    {/* A/B Testing */}
                    <rect x="680" y="535" width="150" height="45" rx="8" fill="#f97316" opacity="0.8" />
                    <text x="755" y="558" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">A/B Testing</text>
                    <text x="755" y="572" textAnchor="middle" fill="#fff7ed" fontSize="10">Metrics + Analysis</text>

                    {/* Feedback arrow from A/B to Kafka */}
                    <path d="M 680 557 Q 550 510 420 472" fill="none" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowhead-orange)" />

                    {/* Arrowhead definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                      <marker id="arrowhead-orange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f97316" />
                      </marker>
                    </defs>

                    {/* Legend */}
                    <rect x="70" y="620" width="12" height="12" rx="2" fill="#059669" opacity="0.85" />
                    <text x="88" y="631" fill="#94a3b8" fontSize="10">Serving path</text>
                    <rect x="70" y="640" width="12" height="12" rx="2" fill="#ec4899" opacity="0.8" />
                    <text x="88" y="651" fill="#94a3b8" fontSize="10">Training path</text>
                    <rect x="70" y="660" width="12" height="12" rx="2" fill="#0ea5e9" opacity="0.8" />
                    <text x="88" y="671" fill="#94a3b8" fontSize="10">Feature flow</text>
                    <rect x="200" y="620" width="12" height="12" rx="2" fill="#f97316" opacity="0.8" />
                    <text x="218" y="631" fill="#94a3b8" fontSize="10">Feedback loop</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Mobile apps, web, smart TVs, and embedded devices. Each surface (homepage, detail page, search) calls the recommendation API with context: user_id, surface_type, session_context. Why a single API for all surfaces? Because the multi-stage pipeline is shared — only the final re-ranking stage applies surface-specific rules (e.g., homepage shows rows of genres, detail page shows "more like this"). Sharing the pipeline avoids duplicating infrastructure.',
                    },
                    {
                      title: 'Edge Layer (API Gateway + A/B Router)',
                      desc: 'The API Gateway handles authentication, rate limiting, and routes requests to the correct model version based on A/B test assignment. Why combine A/B routing with the gateway? Because experiment assignment must happen BEFORE any ML computation. If the gateway assigns user X to experiment variant B (new model), the entire downstream pipeline uses model B. Splitting this into a separate service would add a network hop and 5-10ms of latency.',
                    },
                    {
                      title: 'Serving Pipeline (3-Stage Funnel)',
                      desc: 'Candidate Generation narrows 100M items to ~1000 using cheap retrieval (embedding similarity via Vector DB). Ranking scores ~1000 candidates with an expensive deep model on GPUs. Re-ranking applies business rules and diversity constraints. Why three stages instead of one? Latency budget allocation: 50ms + 80ms + 20ms = 150ms for ML, leaving 50ms for feature assembly and network. A single model scoring all 100M items would need 100,000ms — 500x over budget.',
                    },
                    {
                      title: 'Feature Layer (Online + Offline Feature Store)',
                      desc: 'The Feature Store serves pre-computed features to the ranking model in <5ms. The online store (Redis-backed) holds the latest features. The offline store (S3/Parquet) holds historical features for training. Why two stores? Because training and serving have different access patterns. Training reads billions of historical rows in bulk (column-scan). Serving reads a single user\'s features in real-time (key-value lookup). No single storage system optimizes for both.',
                    },
                    {
                      title: 'Event Pipeline (Kafka + Stream Processing)',
                      desc: 'Kafka ingests all user events and fans them out to multiple consumers: real-time feature computation, training data logging, A/B test metrics, and analytics. Why Kafka and not a simple message queue like RabbitMQ? At 115K events/second, we need partitioned topics for parallel consumption, durable retention for replay, and exactly-once semantics to avoid duplicate training data. Kafka provides all three. RabbitMQ\'s per-message acknowledgment model would bottleneck at ~30K messages/second.',
                    },
                    {
                      title: 'Training Pipeline (GPU Cluster + Model Registry)',
                      desc: 'The GPU cluster trains embedding models (for candidate generation) and ranking models (for scoring). Trained models are versioned in the Model Registry and deployed via model serving infrastructure. Why not train on CPUs? The ranking model has ~100M parameters trained on 5TB of daily data. CPU training would take 72+ hours. GPU distributed training completes in 4-8 hours, enabling daily model refreshes. Fresh models capture recent trends (a viral show, a new album release) that yesterday\'s model missed.',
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

          {/* ============ DATA MODEL ============ */}
          <section id="data-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Data Model
                </h2>
                <p>
                  The data model for a recommendation system is structured around four primary entities:
                  user profiles, item catalog, interaction events, and computed features. Each serves a
                  distinct purpose in the pipeline, and the storage technology is chosen based on access
                  pattern — not convenience.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  User Profile Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — User Profile (PostgreSQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "user_id": "u_8f4e2a1b",
  "created_at": "2024-03-15T10:00:00Z",
  "country": "US",
  "language": "en",
  "subscription_tier": "premium",
  "age_bucket": "25-34",           // Bucketed for privacy
  "onboarding_genres": ["sci-fi", "documentary", "comedy"],
  "device_types": ["smart_tv", "mobile"],
  "total_interactions": 14523,
  "days_since_last_active": 0,
  "is_new_user": false              // < 7 days or < 10 interactions
}`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why PostgreSQL for user profiles?</strong> User data requires strong consistency
                  (subscription tier changes must be immediately visible for content access control). The
                  dataset is relatively small (~500M rows, ~100GB). ACID transactions protect against
                  race conditions in concurrent profile updates. PostgreSQL handles this comfortably
                  with <TechTooltip techId="database-sharding">sharding</TechTooltip> by user_id.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Item Catalog Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Item Catalog (Cassandra)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "item_id": "i_7c3d9e2f",
  "item_type": "movie",
  "title": "Interstellar",
  "genres": ["sci-fi", "drama", "adventure"],
  "release_date": "2014-11-07",
  "duration_minutes": 169,
  "content_rating": "PG-13",
  "language": "en",
  "available_regions": ["US", "UK", "DE", "JP"],
  "tags": ["space", "time-travel", "emotional", "christopher-nolan"],
  "avg_rating": 4.6,
  "total_views": 45200000,
  "freshness_score": 0.12,          // Decays over time
  "content_embedding": [0.23, -0.41, ...],  // 256-dim vector
  "thumbnail_url": "https://cdn.example.com/thumbs/i_7c3d9e2f.jpg",
  "updated_at": "2026-02-15T08:00:00Z"
}`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why <TechTooltip techId="cassandra">Cassandra</TechTooltip> for the item catalog?</strong>{' '}
                  100M items with frequent metadata updates (view counts update continuously). Access pattern
                  is almost exclusively key-value: "get item by item_id." Cassandra's partition key model
                  makes this a single-partition O(1) read. We also need multi-region replication for serving
                  recommendations globally — Cassandra's peer-to-peer replication handles this natively
                  without a single point of failure.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Interaction Events Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Interaction Event (Kafka → S3 Data Lake)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "event_id": "evt_a1b2c3d4",
  "user_id": "u_8f4e2a1b",
  "item_id": "i_7c3d9e2f",
  "event_type": "watch",            // click, watch, skip, rate, search, add_to_list
  "timestamp": "2026-02-16T20:15:30Z",
  "session_id": "sess_x9y8z7",
  "surface": "homepage_row_3",       // Where the rec was shown
  "position": 2,                     // Position in the recommendation list
  "engagement": {
    "watch_duration_seconds": 6420,  // 107 minutes of 169 total
    "watch_percentage": 0.63,
    "completed": false,
    "rated": null,
    "added_to_list": true
  },
  "context": {
    "device": "smart_tv",
    "time_of_day": "evening",
    "day_of_week": "sunday"
  },
  "experiment": {
    "experiment_id": "exp_ranking_v47",
    "variant": "treatment_b",
    "model_version": "ranking_2026_02_15_v2"
  }
}`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why this event schema?</strong> Every field serves the ML pipeline. The{' '}
                  <code>surface</code> and <code>position</code> fields enable position-bias correction
                  in training (items shown in position 1 get more clicks regardless of relevance). The{' '}
                  <code>experiment</code> fields link every interaction to the model version that generated
                  the recommendation, enabling causal attribution in A/B tests. The <code>context</code>{' '}
                  fields become real-time features: "user watches more documentaries on weekday evenings
                  and action movies on weekend afternoons."
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Feature Table Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Feature Table (Feature Store)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// User Features (Online Store - Redis)
{
  "user_id": "u_8f4e2a1b",
  "features": {
    "user_embedding": [0.15, -0.32, ...],        // 128-dim, updated daily
    "genre_affinity": {                           // Updated hourly
      "sci-fi": 0.85, "drama": 0.72, "comedy": 0.45, "horror": 0.12
    },
    "avg_session_duration_7d": 4200,              // seconds
    "items_consumed_24h": ["i_abc", "i_def"],     // Updated real-time
    "current_session_items": ["i_xyz"],            // Updated real-time
    "time_since_last_session_hours": 2.5,
    "preferred_content_length": "long",           // >90 min
    "active_hour_distribution": [0.0, 0.0, ..., 0.3, 0.5, 0.2],
    "churn_risk_score": 0.15                       // Updated daily
  },
  "ttl": 86400,
  "last_updated": "2026-02-16T20:15:30Z"
}

// Item Features (Online Store - Redis)
{
  "item_id": "i_7c3d9e2f",
  "features": {
    "item_embedding": [0.23, -0.41, ...],         // 256-dim
    "popularity_score_7d": 0.87,                   // Normalized 0-1
    "trending_velocity": 0.34,                     // Rate of popularity change
    "avg_completion_rate": 0.71,
    "genre_encoded": [1, 0, 0, 1, 0, ...],        // Multi-hot encoding
    "freshness_days": 4380,                         // Days since release
    "quality_score": 0.92,                          // Aggregated from ratings
    "content_maturity": "pg-13"
  },
  "ttl": 3600,
  "last_updated": "2026-02-16T18:00:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Feature Tiering Strategy & Why</strong>
                    <br />
                    Not all features need the same freshness. We tier them by update frequency to
                    balance cost and quality:
                    <br /><br />
                    <strong>Real-time (seconds):</strong> <code>current_session_items</code>,{' '}
                    <code>items_consumed_24h</code> — These capture in-session intent. If a user just
                    watched 3 horror movies, the model should know NOW, not tomorrow.
                    <br />
                    <strong>Near-real-time (hourly):</strong> <code>genre_affinity</code>,{' '}
                    <code>popularity_score_7d</code> — These change gradually. Hourly updates capture
                    trends without the cost of per-event computation.
                    <br />
                    <strong>Batch (daily):</strong> <code>user_embedding</code>,{' '}
                    <code>churn_risk_score</code> — These require expensive computation (full embedding
                    retraining, churn ML model). Daily is sufficient because these represent long-term
                    preferences, not session-level intent.
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data Entity</th>
                        <th>Storage</th>
                        <th>Volume</th>
                        <th>Access Pattern</th>
                        <th>Why This Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Profiles</td>
                        <td><code>PostgreSQL</code></td>
                        <td>500M rows, ~100GB</td>
                        <td>Read by ID, update profile</td>
                        <td>ACID consistency for auth/subscriptions. Small enough for sharded RDBMS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Catalog</td>
                        <td><code>Cassandra</code></td>
                        <td>100M rows, ~500GB</td>
                        <td>Read by ID, bulk scan for training</td>
                        <td>High-throughput writes for metadata updates. Multi-region replication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Interaction Events</td>
                        <td><code>Kafka → S3</code></td>
                        <td>10B/day, ~5TB/day</td>
                        <td>Append-only stream, bulk reads for training</td>
                        <td>Kafka for real-time fanout. S3/Parquet for cost-effective long-term storage and training reads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Features</td>
                        <td><code>Redis</code></td>
                        <td>~1.1TB</td>
                        <td>Key-value lookup by user_id/item_id</td>
                        <td>Sub-millisecond latency required for serving path. In-memory is the only option.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Features</td>
                        <td><code>S3 (Parquet)</code></td>
                        <td>~912TB/year</td>
                        <td>Bulk columnar scans for training</td>
                        <td>Parquet's columnar format enables reading only needed columns. S3 is 50x cheaper than Redis per GB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Embeddings</td>
                        <td><code>Vector DB</code></td>
                        <td>100M vectors, ~100GB</td>
                        <td>ANN search: top-K similar items</td>
                        <td>HNSW index enables &lt;10ms nearest-neighbor search. No traditional DB supports this natively.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CANDIDATE GENERATION ============ */}
          <section id="candidate-generation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Candidate Generation
                </h2>
                <p>
                  Candidate generation is the first and most critical stage of the recommendation pipeline.
                  Its job: reduce the full catalog of 100M items to approximately 1,000 candidates — a
                  99.999% reduction — in under 50 milliseconds. The quality of this stage sets the ceiling
                  for the entire system. If a relevant item is not retrieved here, no amount of ranking
                  sophistication can surface it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why a Multi-Source Approach
                </h3>
                <p>
                  No single retrieval method captures all types of relevance. A user who loves Christopher
                  Nolan films needs collaborative filtering (similar users also watched X). A user exploring
                  a new genre needs content-based retrieval (items with similar attributes). A user looking
                  for trending content needs popularity-based retrieval. We combine multiple sources to
                  maximize recall — the probability that a relevant item makes it into the candidate set.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Retrieval Source</th>
                        <th>How It Works</th>
                        <th>Candidates</th>
                        <th>Why We Need It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collaborative Filtering (Two-Tower)</td>
                        <td>User + Item <TechTooltip techId="embedding-model">embeddings</TechTooltip> in shared space. ANN search in <TechTooltip techId="vector-database">Vector DB</TechTooltip> finds closest items.</td>
                        <td>~400</td>
                        <td>Captures "users like you also enjoyed" patterns. The most powerful signal for engaged users. WHY two-tower? User and item embeddings can be pre-computed independently — only the similarity computation happens at serving time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-Based Filtering</td>
                        <td>Item content embeddings (genre, tags, description). Find items similar to user's recently consumed items.</td>
                        <td>~300</td>
                        <td>Captures "more like this" patterns. Essential for new items (cold start) with no engagement data. WHY embeddings instead of tag matching? Embeddings capture semantic similarity ("space opera" is close to "sci-fi") that keyword matching misses.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Knowledge Graph</td>
                        <td>Traverse relationships: same director, same actor, same franchise, sequel/prequel.</td>
                        <td>~100</td>
                        <td>Captures explicit relationships that embeddings might miss. A user who watched "The Dark Knight" should see "The Dark Knight Rises" regardless of embedding distance. WHY a separate source? Graph relationships are deterministic facts, not statistical patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Popularity / Trending</td>
                        <td>Items with highest engagement velocity in user's region/demographic in the past 24 hours.</td>
                        <td>~100</td>
                        <td>Captures zeitgeist. When a new season of a hit show drops, everyone should see it. WHY include popularity when we have personalization? Popularity is a strong quality signal — a globally trending item is likely relevant to most users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exploration / Random</td>
                        <td>Random sampling from categories the user has not engaged with, weighted by item quality.</td>
                        <td>~100</td>
                        <td>Breaks filter bubbles and gathers signal on user preferences for unknown categories. WHY intentionally add "noise"? Without exploration, the system only reinforces existing preferences and never discovers new ones.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Two-Tower Model Architecture
                </h3>
                <p>
                  The two-tower (or dual encoder) model is the workhorse of candidate generation at Netflix,
                  YouTube, and Spotify. It learns to map users and items into the same embedding space such
                  that a user's vector is close to items they would enjoy.
                </p>

                {/* Two-Tower SVG Diagram */}
                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 800 350" style={{ width: '100%', maxWidth: 800, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
                    <text x="400" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">Two-Tower Embedding Model</text>

                    {/* User Tower */}
                    <rect x="60" y="50" width="250" height="250" rx="10" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="6,4" />
                    <text x="185" y="72" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">User Tower</text>

                    <rect x="85" y="85" width="200" height="35" rx="6" fill="#1e3a5f" />
                    <text x="185" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">User Features (age, country...)</text>

                    <rect x="85" y="130" width="200" height="35" rx="6" fill="#1e3a5f" />
                    <text x="185" y="152" textAnchor="middle" fill="#93c5fd" fontSize="11">Watch History Embedding</text>

                    <rect x="85" y="175" width="200" height="35" rx="6" fill="#1e3a5f" />
                    <text x="185" y="197" textAnchor="middle" fill="#93c5fd" fontSize="11">Genre Affinity Vector</text>

                    <line x1="185" y1="210" x2="185" y2="235" stroke="#3b82f6" strokeWidth="2" />
                    <rect x="105" y="235" width="160" height="35" rx="6" fill="#3b82f6" opacity="0.8" />
                    <text x="185" y="257" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Dense Layers (DNN)</text>

                    <line x1="185" y1="270" x2="185" y2="310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrow-blue)" />

                    {/* Item Tower */}
                    <rect x="490" y="50" width="250" height="250" rx="10" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="6,4" />
                    <text x="615" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Item Tower</text>

                    <rect x="515" y="85" width="200" height="35" rx="6" fill="#14332a" />
                    <text x="615" y="107" textAnchor="middle" fill="#6ee7b7" fontSize="11">Item Metadata (genre, tags...)</text>

                    <rect x="515" y="130" width="200" height="35" rx="6" fill="#14332a" />
                    <text x="615" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="11">Content Embedding (NLP/CV)</text>

                    <rect x="515" y="175" width="200" height="35" rx="6" fill="#14332a" />
                    <text x="615" y="197" textAnchor="middle" fill="#6ee7b7" fontSize="11">Engagement Statistics</text>

                    <line x1="615" y1="210" x2="615" y2="235" stroke="#10b981" strokeWidth="2" />
                    <rect x="535" y="235" width="160" height="35" rx="6" fill="#10b981" opacity="0.8" />
                    <text x="615" y="257" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Dense Layers (DNN)</text>

                    <line x1="615" y1="270" x2="615" y2="310" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-green)" />

                    {/* Embedding outputs */}
                    <rect x="105" y="310" width="160" height="30" rx="6" fill="#3b82f6" />
                    <text x="185" y="330" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">User Embedding (128-d)</text>

                    <rect x="535" y="310" width="160" height="30" rx="6" fill="#10b981" />
                    <text x="615" y="330" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">Item Embedding (128-d)</text>

                    {/* Dot product arrow */}
                    <line x1="265" y1="325" x2="535" y2="325" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5,3" />
                    <text x="400" y="318" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700">cosine similarity</text>

                    <defs>
                      <marker id="arrow-blue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <p>
                  <strong>Why two separate towers instead of one joint model?</strong> The critical insight:
                  item embeddings can be <strong>pre-computed offline</strong> and indexed in a{' '}
                  <TechTooltip techId="vector-database">Vector Database</TechTooltip>. At serving time,
                  only the user embedding needs to be computed (one forward pass through the user tower, ~5ms).
                  Then the Vector DB returns the nearest items via ANN search (~10ms). If we used a single
                  model that takes both user AND item features, we would need to run the model once for every
                  item — 100M forward passes per request, which is impossible within the latency budget.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Deduplication and Filtering</strong>
                    After merging candidates from all sources (~1000 items), we apply hard filters:
                    remove items the user has already consumed, items unavailable in their region, items
                    violating parental controls, and duplicates across sources. This typically reduces
                    the set to 700-900 unique candidates that proceed to ranking. These filters are cheap
                    (set lookups against a user's watch history cached in <TechTooltip techId="redis">Redis</TechTooltip>)
                    and add less than 5ms.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RANKING MODEL ============ */}
          <section id="ranking-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Ranking Model
                </h2>
                <p>
                  The ranking model is the quality engine of the recommendation system. While candidate
                  generation uses cheap retrieval to find "roughly relevant" items, the ranking model
                  applies an expensive deep neural network to precisely score each candidate. It answers:
                  "Of these 1000 candidates, which will this specific user enjoy most?"
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Deep Models Outperform Traditional Approaches
                </h3>
                <p>
                  Before deep learning, recommendation ranking used gradient-boosted trees (XGBoost, LightGBM)
                  with hand-engineered features. These models are fast and interpretable, but they have a
                  fundamental limitation: they cannot learn feature interactions automatically. If "user
                  age" and "genre preference" jointly predict engagement (young users prefer action, older
                  users prefer drama), an engineer must manually create an "age x genre" cross-feature.
                  With hundreds of features, the number of potential interactions is combinatorial.
                </p>
                <p>
                  Deep neural networks learn feature interactions automatically through their hidden layers.
                  A <TechTooltip techId="transformer">Transformer</TechTooltip>-based ranking model can
                  attend to the user's entire interaction history and learn complex patterns like "users who
                  watched Inception AND liked it AND watched it on a weekend evening are 3x more likely to
                  engage with mind-bending sci-fi." This pattern would require a human to enumerate
                  three-way feature crosses — impractical at scale.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Strengths</th>
                        <th>Limitations</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gradient Boosted Trees</td>
                        <td>Fast inference (0.1ms), interpretable, works well with sparse features</td>
                        <td>Cannot learn cross-features automatically, plateaus with more data</td>
                        <td>Good for cold-start fallback or initial system before investing in deep models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Wide & Deep (Google)</td>
                        <td>Combines memorization (wide) with generalization (deep)</td>
                        <td>Wide component still needs manual feature engineering</td>
                        <td>YouTube's initial production model. Good balance of engineering effort and quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DCN v2 (Deep & Cross Network)</td>
                        <td>Automatically learns explicit feature crosses up to any order</td>
                        <td>More complex to train, needs careful regularization</td>
                        <td>Current state-of-the-art for feature interaction learning. Used at Google and Meta.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transformer-based (SASRec, BERT4Rec)</td>
                        <td>Models sequential user behavior, captures long-range dependencies in watch history</td>
                        <td>Expensive inference, requires <TechTooltip techId="gpu-cluster">GPU</TechTooltip>, needs lots of training data</td>
                        <td>Best for platforms with strong sequential patterns (YouTube, TikTok). Highest quality but highest cost.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Categories for the Ranking Model
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature Category</th>
                        <th>Examples</th>
                        <th>Update Frequency</th>
                        <th>Why This Feature Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Profile</td>
                        <td>age_bucket, country, subscription_tier, account_age_days</td>
                        <td>Rarely changes</td>
                        <td>Demographic-level priors. New users in Japan prefer anime — this baseline guides cold-start predictions before interaction data accumulates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Behavioral</td>
                        <td>genre_affinity_vector, avg_watch_completion, hours_watched_7d, binge_score</td>
                        <td>Hourly batch</td>
                        <td>Aggregated behavioral patterns. A user with 0.85 sci-fi affinity and 0.92 avg completion rate is highly engaged and loves sci-fi — strong signal for ranking sci-fi content higher.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Sequential</td>
                        <td>last_10_items_watched, current_session_items, time_since_last_interaction</td>
                        <td>Real-time</td>
                        <td>Captures in-session intent. The most recent items watched are the strongest signal for what the user wants RIGHT NOW. This is why real-time features matter.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Static</td>
                        <td>genre, duration, release_year, content_rating, cast, director</td>
                        <td>Rarely changes</td>
                        <td>Content attributes enable content-based matching and explainability ("Because this is a Christopher Nolan film").</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Item Engagement</td>
                        <td>avg_completion_rate, like_ratio, trending_velocity, num_reviews</td>
                        <td>Hourly</td>
                        <td>Quality signals. An item with 85% completion rate is objectively better content than one with 30%. This prevents recommending low-quality items even if they match user preferences.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross Features</td>
                        <td>user_genre_affinity x item_genre, user_preferred_length x item_duration</td>
                        <td>Computed at inference</td>
                        <td>Interaction features that the deep model learns automatically, but pre-computing important ones reduces model complexity and improves convergence speed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context</td>
                        <td>time_of_day, day_of_week, device_type, session_duration_so_far</td>
                        <td>Real-time</td>
                        <td>Same user wants different content at different times. Evening on a smart TV: long movie. Lunch break on mobile: short episode. Context features capture this.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Training Pipeline
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Conceptual Training Pipeline)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Simplified ranking model training pipeline
# Runs daily on GPU cluster, processes 10B+ interactions

class RankingModelTrainer:
    def prepare_training_data(self):
        """
        Read from offline Feature Store (S3/Parquet).
        Join user features + item features + interaction labels.
        Apply point-in-time correctness: features as they were
        at the TIME of the interaction, not their current values.
        WHY: Using current features to predict past interactions
        is data leakage - the model sees the future.
        """
        interactions = feature_store.read_offline(
            entity="interactions",
            start_date="2026-02-09",  # Last 7 days
            end_date="2026-02-16"
        )
        # Label: 1 if watch_percentage > 0.7, else 0
        # WHY this threshold? Completion > 70% correlates with
        # user satisfaction (validated via survey data).
        interactions["label"] = (
            interactions.watch_pct > 0.7
        ).astype(int)
        return interactions

    def train(self, data):
        """
        Multi-objective ranking model.
        Primary objective: P(watch > 70%)
        Secondary objectives: P(add_to_list), P(rate >= 4)
        WHY multi-objective? Optimizing only for clicks leads
        to clickbait. Multi-objective ensures recommendations
        drive deep engagement, not just superficial clicks.
        """
        model = DCNv2(
            num_features=200,
            cross_layers=3,
            deep_layers=[512, 256, 128],
            num_objectives=3
        )
        model.fit(
            data, epochs=5, batch_size=8192,
            learning_rate=1e-3,
            distributed=True, gpu_count=8
        )
        return model

    def evaluate_and_deploy(self, model):
        """
        Offline evaluation on held-out test set.
        If metrics improve, register and trigger A/B test.
        WHY not deploy directly? Offline metrics often do
        not correlate with online metrics. A/B testing is
        the only reliable validation.
        """
        metrics = evaluate(model, test_set)
        if metrics.auc > production_model.auc * 1.01:
            model_registry.register(model, version="v47")
            ab_platform.create_experiment(
                name="ranking_v47_vs_v46",
                control="v46", treatment="v47",
                traffic_split=0.5
            )`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Position Bias Correction — A Critical Detail</strong>
                    <br />
                    Items shown in position 1 of a recommendation list get 5-10x more clicks than items
                    in position 10, regardless of relevance. If you train on raw click data, the model
                    learns "items shown in position 1 are good" — a self-fulfilling prophecy.
                    <br /><br />
                    The fix: include <code>position</code> as a feature during training but SET IT TO
                    A CONSTANT (e.g., position=1) during inference. This teaches the model to decouple
                    item quality from display position. YouTube and Netflix both use this technique,
                    and it typically improves ranking quality by 5-10%.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME VS BATCH PIPELINE ============ */}
          <section id="realtime-batch">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Real-Time vs Batch Pipeline
                </h2>
                <p>
                  A recommendation system needs both real-time and batch processing — a pattern known as
                  the <strong>Lambda Architecture</strong>. Neither pipeline alone is sufficient. Batch
                  processing handles the heavy computation (model training, embedding generation, aggregate
                  feature computation) but is stale by hours. Real-time processing captures in-session
                  behavior but cannot handle computationally expensive operations. Together, they provide
                  both freshness and depth.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why We Need Both: A Concrete Example
                </h3>
                <p>
                  Consider a user who normally watches comedies. Their batch-computed user embedding is
                  in the "comedy" region of the vector space. On a Sunday evening, they start watching
                  three thriller movies in a row. With batch-only processing, the system would not know
                  about this genre shift until the next day's batch job. For the rest of the evening, the
                  user would see comedy recommendations while clearly wanting thrillers.
                </p>
                <p>
                  The real-time pipeline detects these three thriller watches within seconds, updates the
                  session-level features (<code>current_session_items</code>, <code>session_genre_distribution</code>),
                  and the next recommendation request incorporates these fresh signals. The ranking model
                  sees both the user's long-term comedy affinity (batch) AND the current thriller session
                  (real-time), and intelligently blends them.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Batch Pipeline</th>
                        <th>Real-Time Pipeline</th>
                        <th>Why Both Are Needed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency</td>
                        <td>Hours (scheduled jobs)</td>
                        <td>Seconds (stream processing)</td>
                        <td>Batch captures long-term trends. Real-time captures in-session intent. Both are critical signals for the ranking model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Computation</td>
                        <td>Complex: model training, embedding recomputation, aggregates over billions of rows</td>
                        <td>Simple: windowed counts, recent item lists, session statistics</td>
                        <td>Training a model on 10B interactions cannot be done in real-time. But counting "items watched in last hour" does not need a batch job.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Source</td>
                        <td>S3 data lake (Parquet)</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> event streams</td>
                        <td>Batch reads historical data in bulk for completeness. Real-time reads the live stream for freshness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Output</td>
                        <td>User/item embeddings, aggregate features, trained models</td>
                        <td>Session features, trending scores, real-time engagement signals</td>
                        <td>Batch outputs are the foundation (model weights, embeddings). Real-time outputs are the seasoning (current context).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Failure Mode</td>
                        <td>Stale data (hours old) if job fails; retry next cycle</td>
                        <td>Lost events if consumer crashes; Kafka retention enables replay</td>
                        <td>Batch failure means slightly stale features (acceptable). Real-time failure means lost session context (noticeable but not catastrophic with cached fallbacks).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Real-Time Pipeline (Flink / Kafka Streams)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Real-time feature computation via stream processing
// Processes 115K events/second with sub-second latency

stream("user_events")
  .filter(event => event.type in ["watch", "click", "skip", "rate"])
  .keyBy(event => event.user_id)
  .window(SlidingWindow(size=1h, slide=1min))
  .aggregate({
    // Session-level features (update per event)
    "current_session_items": collectList(event.item_id, limit=20),
    "session_genre_distribution": countByGenre(event.item_id),
    "session_duration_seconds": sum(event.watch_duration),

    // Windowed features (update every minute)
    "items_watched_1h": count(),
    "avg_watch_pct_1h": avg(event.watch_percentage),
    "skip_rate_1h": countIf(event.type == "skip") / count(),
  })
  .writeTo(featureStore.online)  // Redis, <5ms write latency

// WHY sliding window instead of tumbling window?
// Tumbling windows create sharp boundaries - at minute 61,
// all 1-hour features reset to zero. Sliding windows provide
// smooth transitions: every minute, the oldest events drop off
// and new ones enter. This prevents the model from seeing
// jarring feature discontinuities.`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Training-Serving Skew: The Silent Killer</strong>
                    <br />
                    The number one cause of ML model degradation in production is training-serving skew:
                    features computed differently in training vs serving. Example: the batch pipeline
                    computes <code>avg_watch_duration</code> using a 7-day window, but the real-time
                    pipeline uses a 1-hour window. The model was trained on 7-day averages but receives
                    1-hour averages at serving time — the predictions become unreliable.
                    <br /><br />
                    The <TechTooltip techId="feature-store">Feature Store</TechTooltip> solves this by
                    enforcing a single feature definition that both pipelines use. Feature transformations
                    are defined once in code and applied consistently everywhere.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE STORE DESIGN ============ */}
          <section id="feature-store">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏪</span>
                  Feature Store Design
                </h2>
                <p>
                  The <TechTooltip techId="feature-store">Feature Store</TechTooltip> is the most
                  under-appreciated component in a recommendation system — and arguably the most critical.
                  It is the centralized system that manages the entire lifecycle of ML features: definition,
                  computation, storage, serving, and monitoring. Every major recommendation system
                  (Netflix, Uber, Spotify, LinkedIn) has invested heavily in building one.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Feature Stores Are Critical
                </h3>
                <p>
                  Without a feature store, every ML team re-implements feature computation independently.
                  Team A computes "user_watch_count_7d" in Python with one definition. Team B computes
                  the same feature in Scala with a slightly different definition (e.g., counting distinct
                  vs total watches). Both train models that work offline but diverge in production.
                  Debugging this is nearly impossible — the model's predictions are subtly wrong, but
                  no single metric flags it.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Technology</th>
                        <th>Purpose</th>
                        <th>Why This Technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Store</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> Cluster</td>
                        <td>Serve features at inference time with &lt;5ms latency</td>
                        <td>In-memory key-value store. 1.1TB across 10-15 nodes. No other technology achieves sub-millisecond reads at this scale. DynamoDB would add 5-10ms of latency, blowing the feature assembly budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Offline Store</td>
                        <td>S3 + Parquet + Hive Metastore</td>
                        <td>Store historical features for model training</td>
                        <td>Parquet's columnar format means training can read only the 50 needed columns out of 200, reducing I/O by 75%. S3 is 50x cheaper than Redis per GB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Registry</td>
                        <td>Custom metadata store (PostgreSQL)</td>
                        <td>Feature definitions, schemas, ownership, documentation</td>
                        <td>Single source of truth for "what is user_watch_count_7d?" Every team references the same definition, preventing divergence.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Pipelines</td>
                        <td>Airflow (batch) + Flink (streaming)</td>
                        <td>Compute features from raw data on schedule</td>
                        <td>Airflow manages DAG dependencies for batch features. Flink handles stream processing for real-time features. Each tool optimized for its workload pattern.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td>Custom (Prometheus + Grafana)</td>
                        <td>Detect feature drift, staleness, and quality issues</td>
                        <td>If user_embedding features stop updating due to a pipeline failure, model quality degrades silently. Monitoring alerts on staleness, drift, and null rates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Point-in-Time Correctness
                </h3>
                <p>
                  This is the most subtle and important concept in feature store design. When training
                  a model, you must use features <strong>as they existed at the time of the interaction</strong>,
                  not their current values. Example: a user interacted with item X on February 10th.
                  At that time, the item had 1,000 views. Today, it has 10 million views. If you train
                  with today's view count, the model learns "items with 10M views get engagement" — data
                  leakage from the future. The offline feature store maintains timestamped feature snapshots
                  and joins features to interactions at the correct timestamp. This is called a point-in-time
                  join, and it is the primary reason offline feature stores use columnar formats with time
                  partitioning.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Feature Store ROI</strong>
                    <br />
                    Netflix reported that their centralized feature platform reduced new model development
                    time from 3 months to 2 weeks. Spotify's feature store serves 500+ features across
                    30+ ML models with zero training-serving skew. LinkedIn's Feathr (now open-source)
                    processes features for 900M+ members. The investment in a feature store pays for
                    itself by enabling faster ML iteration and preventing production quality issues.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ A/B TESTING & EXPERIMENTATION ============ */}
          <section id="ab-testing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  A/B Testing & Experimentation
                </h2>
                <p>
                  <TechTooltip techId="ab-testing">A/B testing</TechTooltip> is the decision-making
                  backbone of a recommendation system. Every change — new model version, new feature, new
                  business rule, new UI layout — must be validated through a controlled online experiment
                  before full deployment. Netflix runs 250+ concurrent A/B tests. At this scale,
                  experimentation is not a tool — it is the primary method by which the system improves.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Offline Metrics Are Not Enough
                </h3>
                <p>
                  A new ranking model shows +3% AUC-ROC improvement on a held-out test set. Should you
                  deploy it? <strong>No.</strong> Offline metrics measure prediction accuracy on historical
                  data, but recommendations are interactive — the system's output changes user behavior,
                  which changes future data. A model that predicts clicks better might actually reduce
                  long-term engagement by recommending clickbait. Only online A/B testing with real users
                  measures the true impact on business metrics.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric Category</th>
                        <th>Metrics</th>
                        <th>What It Measures</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Engagement (Primary)</td>
                        <td>CTR, watch time, completion rate, items consumed per session</td>
                        <td>Are users engaging more with recommendations?</td>
                        <td>Direct measure of recommendation quality. More clicks and watch time means the model is better at predicting relevance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retention (Primary)</td>
                        <td>D1, D7, D30 retention, DAU/MAU ratio</td>
                        <td>Do users come back?</td>
                        <td>The ultimate metric. A model can boost short-term CTR by recommending provocative content but damage long-term retention. Retention is the guard against this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Diversity (Guard Rail)</td>
                        <td>Genre coverage, catalog coverage, intra-list diversity</td>
                        <td>Are recommendations diverse or repetitive?</td>
                        <td>A model might optimize engagement by only showing action movies. But repetitive recommendations accelerate fatigue and churn. Diversity metrics prevent this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness (Guard Rail)</td>
                        <td>% of new items shown, avg age of recommended items</td>
                        <td>Is new content being surfaced?</td>
                        <td>Without freshness guard rails, the model converges on well-known catalog items (rich-get-richer). New content never gets exposure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business (Reporting)</td>
                        <td>Revenue per user, subscription conversion, content cost per stream</td>
                        <td>Is the recommendation system driving business value?</td>
                        <td>Ultimately, recommendations exist to drive revenue. A model that increases engagement but shifts users toward expensive-to-license content might reduce margins.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Experiment Configuration
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Experiment Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "experiment_id": "exp_ranking_v47",
  "hypothesis": "DCNv2 model v47 with session-aware features improves watch time by 2%+",
  "start_date": "2026-02-16",
  "duration_days": 14,
  "traffic_allocation": {
    "control": { "percentage": 50, "model_version": "ranking_v46" },
    "treatment": { "percentage": 50, "model_version": "ranking_v47" }
  },
  "assignment_method": "deterministic_hash",
  "hash_seed": "exp_ranking_v47_salt_42",
  "primary_metrics": ["watch_time_per_session", "completion_rate"],
  "guardrail_metrics": ["d7_retention", "genre_diversity_score"],
  "minimum_detectable_effect": 0.02,
  "statistical_significance_threshold": 0.05,
  "auto_rollback_conditions": [
    {"metric": "d7_retention", "threshold": -0.01, "action": "stop_experiment"},
    {"metric": "error_rate", "threshold": 0.05, "action": "stop_experiment"}
  ]
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Deterministic Hashing for User Assignment</strong>
                    <br />
                    Users must see the same experiment variant on every request (otherwise metrics are
                    noise). We assign users by computing <code>hash(user_id + experiment_id) % 100</code>.
                    If the hash falls in [0, 49], the user is in control; [50, 99] is treatment. This
                    is deterministic (same input always gives same output), requires no state storage,
                    and distributes users uniformly. Including <code>experiment_id</code> in the hash
                    ensures a user can be in control for one experiment and treatment for another —
                    preventing systematic bias.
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
                  Scaling a recommendation system is uniquely challenging because it involves scaling
                  three very different workloads simultaneously: low-latency serving (GPU inference),
                  high-throughput data processing (feature pipelines), and large-scale training (distributed
                  GPU computation). Each requires a different scaling strategy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Serving Scaling
                </h3>
                <p>
                  The <TechTooltip techId="model-serving">model serving layer</TechTooltip> must handle
                  50K+ QPS at peak with &lt;100ms latency per request:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Dynamic Batching',
                      desc: 'Instead of processing each request individually, the model server accumulates requests for up to 5ms and batches them into a single GPU forward pass. A batch of 32 requests takes only slightly longer than a single request on a GPU (due to parallelism). This increases effective throughput from ~1000 QPS/GPU to ~3000 QPS/GPU — a 3x improvement. NVIDIA Triton and TensorFlow Serving both support this natively.',
                    },
                    {
                      title: 'Model Quantization',
                      desc: 'Convert model weights from FP32 (4 bytes) to INT8 (1 byte) or FP16 (2 bytes). This reduces model size by 2-4x, enabling faster inference and fitting larger models in GPU memory. The quality loss is typically <0.5% — negligible compared to the 2-4x throughput gain. WHY is the quality loss so small? Because recommendation ranking is a regression task, and the relative ordering of items is preserved even with reduced precision.',
                    },
                    {
                      title: 'Horizontal Auto-scaling',
                      desc: 'GPU instances scale based on request queue depth and GPU utilization. When utilization exceeds 70%, new instances launch. WHY 70% and not 90%? Because GPU instance startup takes 2-5 minutes (loading model weights into GPU memory). At 70% utilization, there is enough headroom to handle traffic spikes during startup.',
                    },
                    {
                      title: 'Model Warm-up',
                      desc: 'New instances pre-load the model into GPU memory and run a batch of dummy requests to "warm up" GPU kernels and CUDA caches. WHY? The first few inference requests on a cold GPU are 3-5x slower due to kernel compilation and cache population. Warm-up ensures no requests hit a cold GPU.',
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
                  Feature Store & Candidate Generation Scaling
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong><TechTooltip techId="redis">Redis</TechTooltip> Cluster sharding:</strong> 1.1TB
                    of features across 10-15 nodes using <TechTooltip techId="consistent-hashing">consistent hashing</TechTooltip>.
                    Each node holds ~80-100GB. Adding a node redistributes only affected hash slots.
                    Read replicas (2-3 per primary) distribute 100K QPS across 30-45 nodes.
                  </li>
                  <li>
                    <strong>Feature batching:</strong> Instead of 1000 individual Redis calls for 1000
                    candidate items, batch them into a single MGET command. Reduces network round-trips
                    from 1000 to 1 and latency from ~5ms to ~2ms.
                  </li>
                  <li>
                    <strong><TechTooltip techId="vector-database">Vector DB</TechTooltip> index sharding:</strong>{' '}
                    Split 100M items across 5-10 shards. Queries go to all shards in parallel; results
                    are merged. Latency determined by the slowest shard, not the sum.
                  </li>
                  <li>
                    <strong><TechTooltip techId="grpc">gRPC</TechTooltip> for inter-service communication:</strong>{' '}
                    Binary Protocol Buffers are 10x smaller and 5x faster to parse than JSON, saving
                    5-10ms per request across the pipeline.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Caching Strategy Summary</strong>
                    <br />
                    Three levels of caching reduce load on the ML pipeline:
                    <br /><br />
                    <strong>L1 — <TechTooltip techId="cdn">CDN</TechTooltip>/Edge cache:</strong> For
                    anonymous or logged-out users, serve region-level popular recommendations. Hit rate: ~10%.
                    <br />
                    <strong>L2 — Application cache (Redis):</strong> Cache the most recent personalized
                    recommendations per user with 5-15 minute TTL. Hit rate: ~60%. This is the primary cost-saver.
                    <br />
                    <strong>L3 — Embedding cache (in-process):</strong> The model serving process caches
                    recently computed user embeddings in local memory. Hit rate: ~30%. Saves a Feature Store round-trip.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Every distributed system has bottlenecks. The difference between a production-quality
                  design and an academic one is anticipating these bottlenecks and designing mitigations
                  before they become incidents.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                        <th>Why This Mitigation Works</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start (New Users)</td>
                        <td style={{ color: '#ef4444' }}>New users with no history receive poor recommendations, leading to high churn in the first session.</td>
                        <td>Onboarding genre selection, contextual features (device, time, location), and popularity-based fallback. Gradually transition to personalized as data accumulates.</td>
                        <td>A user on a smart TV at 8pm on Saturday is likely to want a movie, even with zero history. Contextual signals provide a meaningful prior that is significantly better than random.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start (New Items)</td>
                        <td style={{ color: '#ef4444' }}>New items with no engagement data are never recommended, creating a chicken-and-egg problem.</td>
                        <td>Content-based features (genre, cast, director, description <TechTooltip techId="embedding-model">embedding</TechTooltip>) provide warm start. Exploration slots (10-15%) surface uncertain items. Bandit algorithms learn item quality quickly.</td>
                        <td>Content features answer "what is this item about?" without engagement data. Exploration slots ensure the system gathers engagement data. Thompson Sampling is mathematically optimal at balancing exploration vs exploitation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Popularity Bias</td>
                        <td style={{ color: '#f59e0b' }}>Popular items dominate recommendations, creating a rich-get-richer effect. Long-tail content is never surfaced.</td>
                        <td>Inverse propensity scoring in training, diversity re-ranking (minimum genre variety per page), and dedicated long-tail candidate source.</td>
                        <td>Popularity bias is a feedback loop: popular items get recommended more, get more engagement, become more popular. Breaking the loop requires intervention at multiple stages — training, candidate generation, and re-ranking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Spikes</td>
                        <td style={{ color: '#f59e0b' }}>P99 latency exceeds 200ms during traffic spikes or infrastructure issues.</td>
                        <td>Aggressive timeouts per pipeline stage (50ms candidate gen, 100ms ranking). If any stage times out, serve from Redis cache. Circuit breaker pattern prevents cascading failures.</td>
                        <td>Slightly stale recommendations (from 5-minute-old cache) are infinitely better than no recommendations (blank screen) or slow recommendations (3-second load).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Staleness</td>
                        <td style={{ color: '#f59e0b' }}>Batch pipeline fails silently. Features become hours or days stale. Model predictions degrade.</td>
                        <td>Feature staleness monitoring (alert if feature not updated within expected window). Automatic fallback with explicit "staleness" flag passed to the model. Data quality SLAs per feature.</td>
                        <td>The model can learn to adjust predictions when it knows features are stale (the staleness flag is a feature itself). This is better than silently using stale data, where the model has no signal that inputs are degraded.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Filter Bubble</td>
                        <td style={{ color: '#f59e0b' }}>Over-personalization traps users in narrow content niches. Users get bored and churn.</td>
                        <td>Serendipity injection (5% from outside typical genres). "Trending" row that is not personalized. Diversity constraints in re-ranking (no more than 3 items of same genre in a row).</td>
                        <td>Short-term engagement optimization leads to long-term monotony. Netflix found that users who discover new genres have 15% higher 6-month retention.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Graceful Degradation Chain</strong>
                    <br />
                    When components fail, the system degrades through these levels:
                    <br /><br />
                    <strong>Level 0 (Normal):</strong> Full pipeline — candidate generation + ranking + re-ranking.
                    Best quality, &lt;200ms.
                    <br />
                    <strong>Level 1 (Ranking unavailable):</strong> Serve candidates scored by a simple
                    heuristic (popularity x recency). Quality drops ~15%.
                    <br />
                    <strong>Level 2 (Pipeline unavailable):</strong> Serve from Redis cache (last known
                    good recommendations, up to 1 hour old). Quality drops ~25%.
                    <br />
                    <strong>Level 3 (Cache miss):</strong> Serve region-specific popularity list.
                    No personalization. Quality drops ~50%, but users still see content.
                    <br />
                    <strong>Level 4 (Total failure):</strong> Serve a static editorial list. Updated
                    weekly by the content team. The absolute last resort.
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
                  System design is fundamentally about trade-offs. There are no perfect solutions — only
                  trade-offs that are well-aligned with requirements. Here are the key decisions in our
                  recommendation system and the reasoning behind each.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice & Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exploration vs Exploitation</td>
                        <td>100% exploitation: always show what the model predicts is best.</td>
                        <td>10-15% exploration: allocate slots to uncertain items.</td>
                        <td><strong>Option B.</strong> Pure exploitation leads to feedback loops and filter bubbles. Exploration gathers signal on diverse content. The 10-15% allocation is empirically optimal: enough to gather signal without noticeably degrading the experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy vs Latency</td>
                        <td>Large <TechTooltip techId="transformer">Transformer</TechTooltip> model (~1B params) with full watch history. Best quality.</td>
                        <td>Smaller model (~100M params) with fixed-size history window. Faster inference.</td>
                        <td><strong>Option B.</strong> The 1B-param model improves offline metrics by 3% but doubles inference latency from 80ms to 160ms. Going from 100M to 1B params improves quality by only 3% — diminishing returns. The smaller model is the sweet spot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Personalization vs Privacy</td>
                        <td>Use all available data: watch history, location, social connections, device fingerprint.</td>
                        <td>Limit to explicit interactions. Anonymize features. Support data deletion.</td>
                        <td><strong>Balanced approach.</strong> Use interaction data but anonymize demographics (age buckets, not exact age). Support GDPR data deletion. No social graph data without consent. This costs ~5% quality but maintains trust and regulatory compliance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Freshness vs Cost</td>
                        <td>All features computed in real-time. Maximum freshness.</td>
                        <td>Tiered: session features real-time, profile hourly, embeddings daily.</td>
                        <td><strong>Option B.</strong> Computing all 200+ features in real-time would cost 8x more. Most features change slowly — hourly updates are sufficient. Only session-level features need real-time updates. The tiered approach achieves 95% of the quality at 12% of the cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-compute vs On-demand</td>
                        <td>Pre-compute recs for all 500M users every hour. Instant serving.</td>
                        <td>Compute on-demand per request. Fresh but slower.</td>
                        <td><strong>Hybrid.</strong> Pre-compute for top 50M most active users (80% of traffic). On-demand for the remaining 450M. Pre-computing for 500M wastes resources — most pre-computed results expire before the user returns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Global vs Regional Models</td>
                        <td>One model trained on all data. Simpler to maintain.</td>
                        <td>Separate models per region. Captures local preferences.</td>
                        <td><strong>Option A with regional features.</strong> A single model with region as a feature captures "users in Japan prefer anime" without needing a separate Japan model. Regional models require 10-20 separate training pipelines — significant operational burden for marginal quality improvement.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Strategy: Present Trade-offs, Not Answers</strong>
                    <br />
                    In a system design interview, the strongest signal you can send is presenting both
                    sides of a trade-off and explaining WHY you chose one given the constraints. Saying
                    "we use Redis" is a statement. Saying "we use Redis instead of DynamoDB because the
                    5ms latency difference matters when the feature assembly budget is 30ms, even though
                    DynamoDB would be cheaper and more operationally simple" is an engineering decision.
                    Interviewers evaluate the reasoning, not the conclusion.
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
                  References
                </h2>
                <p>
                  The design in this article draws from published engineering blog posts and research
                  papers from the companies that operate recommendation systems at the largest scale.
                  These are essential reading for anyone preparing for ML system design interviews.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Research Papers
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong>Deep Neural Networks for YouTube Recommendations (2016)</strong> — Google.
                    The foundational paper on two-stage recommendation: candidate generation via deep
                    embeddings + ranking with a deep neural network. Introduced the concept of "approximate
                    retrieval" from a learned embedding space.
                  </li>
                  <li>
                    <strong>Wide & Deep Learning for Recommender Systems (2016)</strong> — Google.
                    Combines memorization (wide linear model) with generalization (deep neural network).
                    The standard production approach before Transformer-based models.
                  </li>
                  <li>
                    <strong>DCN V2: Improved Deep & Cross Network (2020)</strong> — Google.
                    Automatic feature interaction learning without manual cross-feature engineering.
                    Current state-of-the-art for feature-rich ranking models.
                  </li>
                  <li>
                    <strong>Sampling-Bias-Corrected Neural Modeling for Large Corpus Item Recommendations (2019)</strong>{' '}
                    — Google. Addresses the sampling bias problem in two-tower models: popular items
                    are over-represented in training data, leading to popularity bias in embeddings.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Engineering Blog Posts
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong>Netflix Tech Blog: System Architectures for Personalization and Recommendation</strong>{' '}
                    — Detailed overview of Netflix's recommendation architecture including online/offline
                    computation, A/B testing framework, and the role of business rules in re-ranking.
                  </li>
                  <li>
                    <strong>Spotify: How Does Discover Weekly Work?</strong> — Explains Spotify's
                    collaborative filtering approach using implicit feedback (listening data) and how
                    they handle the cold-start problem for new tracks and podcasts.
                  </li>
                  <li>
                    <strong>LinkedIn Engineering: Feathr — Feature Store for Machine Learning</strong>{' '}
                    — Architecture of LinkedIn's open-source feature store serving 900M+ members,
                    including online/offline consistency and feature monitoring.
                  </li>
                  <li>
                    <strong>Uber Engineering: Michelangelo — ML Platform</strong> — End-to-end ML
                    platform covering feature store, model training, model serving, and monitoring.
                    One of the earliest descriptions of a production feature store at scale.
                  </li>
                  <li>
                    <strong>Pinterest Engineering: Real-time Personalization with Online & Offline Features</strong>{' '}
                    — Lambda architecture for recommendation features, combining Flink streaming with
                    Spark batch processing.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Key Technologies Referenced
                </h3>
                <div className="tech-deep-dives" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginTop: 12 }}>
                  {[
                    { id: 'feature-store', label: 'Feature Store' },
                    { id: 'vector-database', label: 'Vector Database' },
                    { id: 'embedding-model', label: 'Embedding Models' },
                    { id: 'gpu-cluster', label: 'GPU Cluster' },
                    { id: 'model-serving', label: 'Model Serving' },
                    { id: 'transformer', label: 'Transformer Architecture' },
                    { id: 'ab-testing', label: 'A/B Testing Platform' },
                    { id: 'kafka', label: 'Apache Kafka' },
                    { id: 'redis', label: 'Redis' },
                    { id: 'cassandra', label: 'Apache Cassandra' },
                    { id: 'grpc', label: 'gRPC' },
                    { id: 'api-gateway', label: 'API Gateway' },
                    { id: 'microservices', label: 'Microservices' },
                    { id: 'cdn', label: 'CDN' },
                  ].map((tech) => (
                    <div key={tech.id} style={{
                      background: 'rgba(30, 41, 59, 0.5)',
                      border: '1px solid #334155',
                      borderRadius: 8,
                      padding: '12px 16px',
                      textAlign: 'center',
                    }}>
                      <TechTooltip techId={tech.id}>{tech.label}</TechTooltip>
                    </div>
                  ))}
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Preparation Strategy</strong>
                    <br />
                    Read the YouTube deep neural network paper first — it is the most concise and
                    widely referenced. Then read the Netflix blog post for the systems perspective.
                    For feature stores, the LinkedIn Feathr documentation is the best practical resource.
                    In the interview, being able to cite these sources ("the two-tower approach, first
                    described in the YouTube DNN paper, uses separate user and item encoders...") signals
                    depth and credibility.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

        </main>
      </div>
    </div>
  );
}

export default RecommendationSystem;
