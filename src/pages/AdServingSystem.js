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
  { id: 'rtb-auction', label: 'Real-Time Bidding & Auction' },
  { id: 'targeting', label: 'Ad Targeting & Segmentation' },
  { id: 'ctr-prediction', label: 'CTR Prediction' },
  { id: 'ranking-quality', label: 'Ad Ranking & Quality Score' },
  { id: 'budget-pacing', label: 'Budget Management & Pacing' },
  { id: 'reporting-attribution', label: 'Reporting & Attribution' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AdServingSystem() {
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
            <h1 className="problem-detail__title">Design an Ad Serving System (like Google Ads)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, The Trade Desk, Microsoft</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--ml">ML Engineering</span>
              <span className="tag tag--caching">Caching</span>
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
                    <span className="summary-box__item-value">Design a real-time ad serving platform that selects, ranks, and delivers targeted ads within strict latency budgets</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ ad decisions/sec, billions of impressions/day, trillions of bid evaluations</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Sub-100ms latency auctions, real-time CTR prediction, budget pacing, fraud detection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, Redis, Kafka, Flink, Cassandra, ML Inference, CDN</span>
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
                  An ad serving system is the engine behind digital advertising, responsible for selecting, ranking,
                  and delivering the most relevant advertisement to a user within milliseconds of a page load or
                  app interaction. Google Ads alone generates over <strong>$280 billion in annual revenue</strong>,
                  making ad serving one of the most financially impactful systems ever built.
                </p>
                <p>
                  The system must balance three competing objectives simultaneously: <strong>maximize revenue</strong> for
                  the platform, <strong>maximize return on investment</strong> for advertisers, and{' '}
                  <strong>minimize disruption</strong> to users. Every ad request triggers a complex pipeline involving
                  real-time auctions, machine learning predictions, budget management, and fraud detection — all
                  within a hard latency budget of under 100 milliseconds.
                </p>
                <p>
                  Designing an ad serving system is one of the most challenging system design interview questions
                  because it requires expertise across distributed systems, machine learning, real-time processing,
                  and auction theory. It tests your ability to reason about correctness under extreme scale and
                  tight time constraints.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the type of ad system: display ads (banner/native), search ads (keyword-triggered),
                    or video ads (pre-roll/mid-roll). Each has different latency requirements and auction mechanics.
                    This guide covers a general-purpose display ad platform, but the principles apply to all types.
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
                  Before thinking about servers or databases, ask: <strong>what does the system actually do?</strong>{' '}
                  An ad serving system, at its core, performs four fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ad Request Handling:</strong> A publisher page/app fires an ad request containing user context, placement info, and page content signals.</li>
                  <li><strong>Candidate Selection and Auction:</strong> The system identifies eligible ads, runs ML predictions, executes an auction, and picks a winner — all in under 100ms.</li>
                  <li><strong>Creative Delivery:</strong> The winning ad creative (image, HTML, video) is served to the user via CDN with tracking pixels embedded.</li>
                  <li><strong>Event Processing:</strong> Impressions, clicks, and conversions are tracked, attributed, and used to update budgets, models, and reports in near-real-time.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>latency-criticality asymmetry</strong>. The ad selection
                  path must complete in under 100ms (synchronous, latency-critical). Event processing can happen
                  over seconds to minutes (asynchronous, throughput-critical). This single observation divides
                  the architecture into a hot path and a cold path.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate immediately identifies the hot path vs. cold path separation and explains
                    that ad selection is latency-bound while reporting is throughput-bound, it signals deep
                    understanding of real-time system design.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank sub-problems by complexity to know
                  where to spend our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Auction Engine</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must evaluate millions of candidate ads, run ML inference, and execute auction logic in under 50ms. Any latency spike means lost revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CTR/CVR Prediction</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>ML models must score millions of ads per second with sub-10ms inference latency. Feature freshness matters — stale features degrade revenue by 5-10%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Budget Pacing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must distribute a daily budget evenly across time while maximizing value. Overspend and the advertiser is angry; underspend and the platform loses revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Impression/Click Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Billions of events per day. Must be exactly-once for billing (overcount costs advertisers, undercount costs the platform). Requires deduplication at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ad Campaign Management</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard CRUD operations for campaigns, ad groups, and creatives. Well-understood problem — not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The auction engine and CTR prediction are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer will spend most of the time
                  probing your real-time ad selection pipeline.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We do not pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M+ ad decisions per second</strong> — A single server handles roughly 50K requests/sec
                    at this complexity level. We need 200+ servers just for ad selection, with no room for
                    single points of failure.
                  </li>
                  <li>
                    <strong>Under 100ms end-to-end latency</strong> — Network overhead consumes 20-30ms. That
                    leaves 70ms for candidate retrieval, ML inference, auction logic, and creative assembly.
                    Every component must be in-memory or pre-computed.
                  </li>
                  <li>
                    <strong>Billions of events per day</strong> — Impression and click events generate 50-100TB
                    of raw data daily. Traditional RDBMS cannot ingest at this rate. We need stream processing
                    and columnar storage.
                  </li>
                  <li>
                    <strong>Millions of active campaigns</strong> — Each with targeting rules, budget constraints,
                    and scheduling. Candidate selection must filter these in under 10ms. Pre-computed indexes are mandatory.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> for budget counters not because Redis is
                    trendy, but because budget checks must complete in under 1ms and atomic increments must be
                    globally consistent. No disk-based database achieves both simultaneously.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. We have three broad options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolith</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>The auction engine, ML inference, and event processing have fundamentally different resource profiles (CPU-bound vs. GPU-bound vs. I/O-bound). Coupling them wastes resources and creates deployment risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation but shared databases create coupling. The auction engine needs independent data ownership for sub-10ms latency guarantees.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent scaling (ML inference on GPUs, auction on CPUs), independent deployment, independent data stores. The ad selector can scale to 500 instances while the reporting service stays at 50.</td>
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
                      desc: 'Draw the ad request flow: user request through ad server, auction engine, ML inference, creative delivery. Identify the hot path (latency-critical) and cold path (throughput-critical).',
                    },
                    {
                      title: 'Deep-Dive the Auction Engine',
                      desc: 'Design the real-time bidding pipeline: candidate retrieval, CTR prediction, bid calculation, auction execution. This is where you prove depth.',
                    },
                    {
                      title: 'ML Inference Architecture',
                      desc: 'How do you serve CTR predictions at 10M QPS with sub-10ms latency? Model serving, feature stores, batched inference, model versioning.',
                    },
                    {
                      title: 'Budget and Pacing System',
                      desc: 'How do you ensure advertisers spend their daily budget evenly? Distributed counters, pacing algorithms, real-time budget updates.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does your Redis cluster handle the budget counter throughput? Can your ML serving layer handle 10M inferences/sec? Numbers catch wishful thinking.',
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
                    Many candidates jump to drawing boxes without understanding the latency budget. In ad serving,
                    every millisecond of latency costs real revenue. If your design adds an extra network hop
                    (10ms), that is 10ms less for ML inference. The latency budget drives every architectural
                    decision — start there.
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
                  Before diving into the design, let us define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Advertisers can create campaigns with targeting criteria, budgets, and bids</li>
                      <li>System selects the most relevant ad for each user request via real-time auction</li>
                      <li>Support multiple ad formats: display, native, video, search</li>
                      <li>Track impressions, clicks, and conversions with deduplication</li>
                      <li>Enforce daily/lifetime budgets with smooth pacing across the day</li>
                      <li>Support frequency capping (limit how often a user sees the same ad)</li>
                      <li>Provide real-time and historical reporting dashboards for advertisers</li>
                      <li>Support A/B testing for ad creatives and bidding strategies</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>End-to-end ad selection latency under 100ms (p99)</li>
                      <li>High availability: 99.99% uptime (52 min downtime/year max)</li>
                      <li>Handle 10M+ ad requests per second at peak</li>
                      <li>Process billions of impression/click events daily</li>
                      <li>Budget accuracy within 1% of target spend</li>
                      <li>ML model updates deployed without downtime</li>
                      <li>Horizontally scalable across all components</li>
                      <li>Fraud-resistant impression and click tracking</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Under 100ms end-to-end"</strong> — This constraint eliminates any design that requires
                    synchronous database queries on the hot path. All ad metadata, targeting indexes, and budget
                    states must be in memory or pre-computed. This is why we use Redis and in-memory data structures
                    rather than querying PostgreSQL on every ad request.
                    <br /><br />
                    <strong>"Budget accuracy within 1%"</strong> — This means we cannot use purely eventual-consistent
                    counters for budget tracking. A campaign spending $10,000/day that overshoots by 5% costs the
                    platform $500 in unrecoverable losses per campaign per day. Across millions of campaigns, this
                    adds up to billions. Budget state must be strongly consistent.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core ad serving pipeline: real-time bidding, ad selection,
                    CTR prediction, budget management, and event tracking. We will not cover ad creative tools,
                    self-serve advertiser UI, or billing reconciliation in detail, but will note how they integrate.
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
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Ad Decisions/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50B+</div>
                    <div className="estimation-card__label">Daily Impressions</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;100ms</div>
                    <div className="estimation-card__label">Latency Budget</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Active Campaigns</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ad QPS</td>
                        <td>10M avg x 3 (peak factor)</td>
                        <td><code>~30M/sec</code></td>
                        <td>At 50K QPS per server, need 600+ ad selection servers. Auto-scaling is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Inferences/sec</td>
                        <td>10M requests x 100 candidates avg</td>
                        <td><code>~1B/sec</code></td>
                        <td>Batched inference on GPUs required. Single-request inference is 100x too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Event Volume</td>
                        <td>50B impressions + 1B clicks + 100M conversions</td>
                        <td><code>~51B events/day</code></td>
                        <td>At ~200 bytes/event, that is ~10TB/day raw. Requires stream processing, not batch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Budget Check QPS</td>
                        <td>10M ad decisions, each needing budget verification</td>
                        <td><code>~10M/sec</code></td>
                        <td>Must be atomic and sub-millisecond. Only in-memory stores (Redis) can handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Reads</td>
                        <td>10M requests x 50 features avg</td>
                        <td><code>~500M lookups/sec</code></td>
                        <td>Feature store must be in-memory. Disk-based lookups at 1ms each would add 50ms per request.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ad Index Size</td>
                        <td>10M campaigns x 5 ads avg x 1KB metadata</td>
                        <td><code>~50 GB</code></td>
                        <td>Fits entirely in memory. No need for disk-based index on the hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reporting Storage</td>
                        <td>10TB/day x 90 days retention</td>
                        <td><code>~900 TB</code></td>
                        <td>Columnar storage (Parquet on S3) with query engines like Spark. Cannot afford row-store at this volume.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Latency-Critical vs. Throughput-Critical</strong>
                    The ad selection path handles 10M req/sec but each request must complete in under 100ms.
                    The event processing path handles 51B events/day but can tolerate seconds of delay. This
                    duality drives the entire architecture: the hot path uses in-memory stores and pre-computed
                    indexes, while the cold path uses distributed stream processors and columnar stores.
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
                      title: 'Why an Ad Selection Service (not direct DB queries)?',
                      desc: 'Constraint: 10M ad decisions/sec, each evaluating 100+ candidates in under 50ms. No database — not even Redis — can execute the full auction logic (targeting match, budget check, CTR prediction, bid ranking) at this speed. The Ad Selection Service holds a pre-built, in-memory inverted index of all eligible ads. When a request arrives, it performs a set intersection on targeting criteria (age, location, interests) in microseconds, avoiding any network call to a database.',
                    },
                    {
                      title: 'Why a Separate ML Inference Service?',
                      desc: 'Constraint: CTR prediction models require GPU inference. Ad selection servers are CPU-optimized. Running ML models on CPU is 10-100x slower than GPU. The ML Inference Service runs on dedicated GPU instances (NVIDIA T4/A100), serving predictions via gRPC with batched inference. Separating this lets us scale GPUs independently — during high traffic, we add more GPU instances without touching the CPU-based auction servers.',
                    },
                    {
                      title: 'Why Redis for Budget State?',
                      desc: 'Constraint: 10M budget checks/sec, each must be atomic (check-and-decrement). If two concurrent requests both check a $1 remaining budget, both must not win — that would double-spend. Redis supports EVAL scripts for atomic check-and-decrement in under 0.5ms. It also supports Redis Cluster for horizontal partitioning of budget keys across nodes. No disk-based database provides both atomicity and sub-millisecond latency at 10M QPS.',
                    },
                    {
                      title: 'Why Kafka for Event Processing?',
                      desc: 'Constraint: 51B events/day from multiple sources (impressions, clicks, conversions) must flow to multiple consumers (budget updater, reporting aggregator, fraud detector, ML feature pipeline). Kafka decouples producers from consumers: the ad server fires an impression event once, and 5+ downstream systems consume it independently. If the reporting system is slow, budget updates are unaffected. Kafka also provides exactly-once semantics (with idempotent producers) — critical for billing accuracy.',
                    },
                    {
                      title: 'Why a Feature Store (not real-time feature computation)?',
                      desc: 'Constraint: ML models need 50+ features per prediction. Computing features in real-time (e.g., "user\'s click rate in the last 7 days") would require aggregating billions of events on every request — impossible in 10ms. A feature store pre-computes and caches features. Batch features (user demographics, historical CTR) are updated hourly. Real-time features (last 5 minutes of behavior) are updated via Flink streaming. The inference service reads pre-computed features in under 1ms.',
                    },
                    {
                      title: 'Why a CDN for Creative Delivery?',
                      desc: 'Constraint: After the auction, the winning ad creative (image, video, HTML) must load in under 200ms on the user\'s device. At 50B impressions/day, serving creatives from origin servers would require petabytes of daily bandwidth. A CDN caches creatives at 400+ edge locations. A banner ad cached at a nearby edge loads in 5-20ms. Without CDN, a user in Tokyo fetching a creative from US-East adds 150ms — exceeding the user\'s tolerance.',
                    },
                    {
                      title: 'Why Flink for Stream Processing (not Spark)?',
                      desc: 'Constraint: Budget updates, fraud detection, and real-time feature computation must happen within seconds of an event. Spark Streaming operates in micro-batches (minimum 500ms-1s latency). Flink is true event-at-a-time processing with sub-100ms latency. For budget pacing — where spending $1 too much can compound across millions of campaigns — Flink\'s low-latency processing is non-negotiable.',
                    },
                    {
                      title: 'Why Cassandra for Event Storage (not PostgreSQL)?',
                      desc: 'Constraint: 51B events/day, append-only, queried by campaign_id + time range. This is a perfect fit for Cassandra\'s write-optimized LSM-tree architecture. PostgreSQL\'s B-tree indexes degrade under sustained high write throughput. Cassandra handles 100K+ writes/sec per node with linear scalability. The trade-off (no JOINs) is acceptable because event queries are always single-dimension: "events for campaign X between time A and B."',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Flink." We started
                    with constraints (latency, throughput, atomicity) and derived the technology choices.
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
                  Now that we have justified every component, let us see how they connect. The system is
                  organized into a <strong>hot path</strong> (real-time ad selection, under 100ms) and a{' '}
                  <strong>cold path</strong> (event processing, seconds to minutes). Data flows left-to-right
                  for ad serving and bottom-up for event feedback.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1050 750" style={{ width: '100%', maxWidth: 1050, display: 'block', margin: '0 auto' }}>
                    {/* Background */}
                    <rect width="1050" height="750" fill="#0f172a" rx="12" />

                    {/* Title */}
                    <text x="525" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Ad Serving System — High-Level Architecture</text>

                    {/* === HOT PATH LABEL === */}
                    <rect x="20" y="55" width="1010" height="380" rx="10" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="6 4" opacity="0.5" />
                    <text x="40" y="75" fill="#3b82f6" fontSize="11" fontWeight="600" opacity="0.8">HOT PATH (&lt;100ms)</text>

                    {/* User / Publisher */}
                    <rect x="30" y="170" width="110" height="55" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="85" y="193" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">User/Publisher</text>
                    <text x="85" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Ad Request</text>

                    {/* Arrow: User -> Ad Server */}
                    <line x1="140" y1="197" x2="175" y2="197" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />

                    {/* Ad Server */}
                    <rect x="178" y="155" width="120" height="85" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="238" y="183" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Ad Server</text>
                    <text x="238" y="198" textAnchor="middle" fill="#94a3b8" fontSize="8">Context Parsing</text>
                    <text x="238" y="210" textAnchor="middle" fill="#94a3b8" fontSize="8">Request Validation</text>
                    <text x="238" y="222" textAnchor="middle" fill="#94a3b8" fontSize="8">Load Balancing</text>

                    {/* Arrow: Ad Server -> Auction Engine */}
                    <line x1="298" y1="197" x2="335" y2="197" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Auction Engine */}
                    <rect x="338" y="140" width="140" height="115" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                    <text x="408" y="168" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">Auction Engine</text>
                    <text x="408" y="185" textAnchor="middle" fill="#94a3b8" fontSize="8">Candidate Retrieval</text>
                    <text x="408" y="197" textAnchor="middle" fill="#94a3b8" fontSize="8">Targeting Match</text>
                    <text x="408" y="209" textAnchor="middle" fill="#94a3b8" fontSize="8">Bid Calculation</text>
                    <text x="408" y="221" textAnchor="middle" fill="#94a3b8" fontSize="8">Second-Price Auction</text>
                    <text x="408" y="237" textAnchor="middle" fill="#94a3b8" fontSize="8">Winner Selection</text>

                    {/* Targeting Service (above auction) */}
                    <rect x="340" y="85" width="115" height="42" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="397" y="103" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Targeting Service</text>
                    <text x="397" y="117" textAnchor="middle" fill="#94a3b8" fontSize="8">Audience Index</text>
                    {/* Arrow: Targeting -> Auction */}
                    <line x1="397" y1="127" x2="397" y2="140" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowGreen)" />

                    {/* CTR Predictor (below auction) */}
                    <rect x="340" y="270" width="115" height="50" rx="8" fill="#1e293b" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="397" y="290" textAnchor="middle" fill="#f9a8d4" fontSize="10" fontWeight="600">CTR Predictor</text>
                    <text x="397" y="303" textAnchor="middle" fill="#94a3b8" fontSize="8">ML Inference (GPU)</text>
                    {/* Arrow: Auction -> CTR */}
                    <line x1="397" y1="255" x2="397" y2="270" stroke="#ec4899" strokeWidth="1" markerEnd="url(#arrowPink)" />

                    {/* Feature Store (below CTR) */}
                    <rect x="340" y="335" width="115" height="42" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="397" y="352" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Feature Store</text>
                    <text x="397" y="366" textAnchor="middle" fill="#94a3b8" fontSize="8">User + Ad Features</text>
                    {/* Arrow: Feature Store -> CTR */}
                    <line x1="397" y1="335" x2="397" y2="320" stroke="#a78bfa" strokeWidth="1" markerEnd="url(#arrowLavender)" />

                    {/* Budget Manager (right of auction) */}
                    <rect x="505" y="100" width="120" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="565" y="122" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Budget Manager</text>
                    <text x="565" y="137" textAnchor="middle" fill="#94a3b8" fontSize="8">Pacing + Spend Tracking</text>
                    {/* Arrow: Auction -> Budget */}
                    <line x1="478" y1="165" x2="505" y2="140" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrowRed)" />

                    {/* Redis (Budget State) */}
                    <rect x="648" y="100" width="85" height="42" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
                    <text x="690" y="117" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Redis</text>
                    <text x="690" y="131" textAnchor="middle" fill="#94a3b8" fontSize="8">Budget State</text>
                    {/* Arrow: Budget -> Redis */}
                    <line x1="625" y1="125" x2="648" y2="121" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrowRed)" />

                    {/* Arrow: Auction -> Winner */}
                    <line x1="478" y1="197" x2="520" y2="197" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* Winning Bid / Creative Selection */}
                    <rect x="522" y="170" width="120" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="582" y="193" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Creative Selector</text>
                    <text x="582" y="208" textAnchor="middle" fill="#94a3b8" fontSize="8">Ad Markup + Tracking</text>

                    {/* Arrow: Creative -> CDN */}
                    <line x1="642" y1="197" x2="680" y2="197" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowOrange)" />

                    {/* CDN */}
                    <rect x="683" y="170" width="100" height="55" rx="8" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="733" y="193" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">CDN Edge</text>
                    <text x="733" y="208" textAnchor="middle" fill="#94a3b8" fontSize="8">Creative Cache</text>

                    {/* Arrow: CDN -> User */}
                    <line x1="783" y1="197" x2="830" y2="197" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#arrowCyan)" />

                    {/* User sees ad */}
                    <rect x="833" y="170" width="110" height="55" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="888" y="193" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Ad Rendered</text>
                    <text x="888" y="210" textAnchor="middle" fill="#94a3b8" fontSize="8">Tracking Pixel Fires</text>

                    {/* Tracking Pixel */}
                    <rect x="833" y="250" width="110" height="42" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="888" y="268" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="600">Tracking Pixel</text>
                    <text x="888" y="282" textAnchor="middle" fill="#94a3b8" fontSize="8">Impression/Click</text>
                    {/* Arrow: Ad Rendered -> Tracking */}
                    <line x1="888" y1="225" x2="888" y2="250" stroke="#f97316" strokeWidth="1" markerEnd="url(#arrowOrangeDeep)" />

                    {/* === COLD PATH LABEL === */}
                    <rect x="20" y="445" width="1010" height="285" rx="10" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="6 4" opacity="0.5" />
                    <text x="40" y="465" fill="#10b981" fontSize="11" fontWeight="600" opacity="0.8">COLD PATH (seconds-minutes)</text>

                    {/* Kafka */}
                    <rect x="400" y="480" width="130" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
                    <text x="465" y="503" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Kafka</text>
                    <text x="465" y="518" textAnchor="middle" fill="#94a3b8" fontSize="8">Event Bus</text>
                    {/* Arrow: Tracking -> Kafka */}
                    <path d="M 888 292 L 888 420 L 465 420 L 465 480" fill="none" stroke="#f97316" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Flink */}
                    <rect x="200" y="555" width="120" height="55" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="260" y="578" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Flink Processor</text>
                    <text x="260" y="592" textAnchor="middle" fill="#94a3b8" fontSize="8">Aggregation + Dedup</text>
                    {/* Arrow: Kafka -> Flink */}
                    <line x1="420" y1="535" x2="320" y2="555" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowGreen)" />

                    {/* Budget Updater */}
                    <rect x="400" y="555" width="120" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="460" y="578" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Budget Updater</text>
                    <text x="460" y="592" textAnchor="middle" fill="#94a3b8" fontSize="8">Spend Reconciliation</text>
                    {/* Arrow: Kafka -> Budget Updater */}
                    <line x1="465" y1="535" x2="460" y2="555" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowGreen)" />

                    {/* Fraud Detector */}
                    <rect x="600" y="555" width="120" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="660" y="578" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Fraud Detector</text>
                    <text x="660" y="592" textAnchor="middle" fill="#94a3b8" fontSize="8">Bot + Click Fraud</text>
                    {/* Arrow: Kafka -> Fraud */}
                    <line x1="510" y1="535" x2="620" y2="555" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowGreen)" />

                    {/* ML Feature Pipeline */}
                    <rect x="800" y="555" width="120" height="55" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="860" y="578" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">ML Pipeline</text>
                    <text x="860" y="592" textAnchor="middle" fill="#94a3b8" fontSize="8">Feature Updates</text>
                    {/* Arrow: Kafka -> ML */}
                    <line x1="530" y1="510" x2="800" y2="575" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowGreen)" />

                    {/* Data Stores Row */}
                    {/* Cassandra */}
                    <rect x="100" y="650" width="110" height="50" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="155" y="672" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Cassandra</text>
                    <text x="155" y="688" textAnchor="middle" fill="#94a3b8" fontSize="8">Event Store</text>
                    {/* Arrow: Flink -> Cassandra */}
                    <line x1="260" y1="610" x2="180" y2="650" stroke="#06b6d4" strokeWidth="1" markerEnd="url(#arrowCyan)" />

                    {/* S3 + Parquet */}
                    <rect x="260" y="650" width="110" height="50" rx="8" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="315" y="672" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">S3 / Parquet</text>
                    <text x="315" y="688" textAnchor="middle" fill="#94a3b8" fontSize="8">Analytics Warehouse</text>
                    {/* Arrow: Flink -> S3 */}
                    <line x1="270" y1="610" x2="305" y2="650" stroke="#22d3ee" strokeWidth="1" markerEnd="url(#arrowCyan)" />

                    {/* PostgreSQL */}
                    <rect x="420" y="650" width="110" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="475" y="672" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="475" y="688" textAnchor="middle" fill="#94a3b8" fontSize="8">Campaign Metadata</text>

                    {/* Elasticsearch */}
                    <rect x="580" y="650" width="110" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="635" y="672" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Elasticsearch</text>
                    <text x="635" y="688" textAnchor="middle" fill="#94a3b8" fontSize="8">Ad Search Index</text>

                    {/* Grafana / Prometheus */}
                    <rect x="740" y="650" width="120" height="50" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="800" y="672" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Prometheus/Grafana</text>
                    <text x="800" y="688" textAnchor="middle" fill="#94a3b8" fontSize="8">Monitoring</text>

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#8b5cf6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#10b981" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowOrangeDeep" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f97316" />
                      </marker>
                      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#ef4444" />
                      </marker>
                      <marker id="arrowPink" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#ec4899" />
                      </marker>
                      <marker id="arrowCyan" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#22d3ee" />
                      </marker>
                      <marker id="arrowLavender" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#a78bfa" />
                      </marker>
                    </defs>

                    {/* Latency Budget Annotation */}
                    <rect x="155" y="395" width="540" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
                    <text x="425" y="414" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">
                      Latency Budget: Network 20ms | Targeting 5ms | CTR Inference 15ms | Auction 5ms | Budget Check 2ms | Creative Assembly 8ms = ~55ms
                    </text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Edge Layer (Load Balancer + Ad Server)',
                      desc: 'The ad request enters through a load balancer that routes based on geographic proximity (to minimize network latency). The Ad Server parses the request context: user ID, page URL, device type, geo-IP location. It validates the request and rate-limits abusive publishers. Why a dedicated Ad Server instead of going straight to the Auction Engine? Because context enrichment (looking up user segments, resolving geo-IP) must happen before auction — separating these concerns allows independent scaling.',
                    },
                    {
                      title: 'Auction Layer (Auction Engine + Targeting + CTR + Budget)',
                      desc: 'The Auction Engine orchestrates four parallel sub-calls: (1) Targeting Service returns eligible ad candidates, (2) CTR Predictor scores each candidate, (3) Budget Manager checks spend limits, (4) Quality Score adjusts bids. These calls happen concurrently (not sequentially) to stay within the 50ms budget. The engine then executes a generalized second-price auction and selects the winner.',
                    },
                    {
                      title: 'Delivery Layer (Creative Selector + CDN)',
                      desc: 'The Creative Selector assembles the ad response: the winning creative URL, click-through URL, impression tracking pixel URL, and viewability script. The creative itself is served from CDN edge cache. Why not embed the creative directly in the response? Because ad creatives are heavy (50-500KB images/videos), while the ad decision response should be lightweight JSON (~2KB). The browser fetches the creative separately, in parallel with page rendering.',
                    },
                    {
                      title: 'Event Processing Layer (Kafka + Flink + Consumers)',
                      desc: 'When the user sees the ad, a tracking pixel fires an impression event. Click events fire when the user clicks. Both flow through Kafka to multiple consumers: Budget Updater (decrement spend in Redis), Fraud Detector (identify bot patterns), Feature Pipeline (update ML features), and Reporting Aggregator (aggregate for dashboards). Each consumer operates independently — a slow fraud detector does not delay budget updates.',
                    },
                    {
                      title: 'Storage Layer (Cassandra, S3, PostgreSQL, Elasticsearch)',
                      desc: 'Polyglot persistence — each store optimized for its access pattern. Cassandra for high-write event logs, S3/Parquet for analytical queries (Spark reads), PostgreSQL for campaign CRUD with ACID guarantees, Elasticsearch for advertiser search and ad discovery. Redis sits in the hot path for budget state and feature store. Why not one database? Because no single database provides sub-millisecond reads, 100K writes/sec, ACID transactions, and full-text search simultaneously.',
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

          {/* ============ REAL-TIME BIDDING & AUCTION ============ */}
          <section id="rtb-auction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Real-Time Bidding and Auction Engine
                </h2>
                <p>
                  The auction engine is the heart of the ad serving system. It decides which ad wins each
                  impression and how much the advertiser pays. Understanding auction mechanics is critical
                  because the choice of auction type directly impacts revenue, advertiser satisfaction, and
                  bidding behavior.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Auction Types: Which One and Why
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Auction Type</th>
                        <th>Winner Pays</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Used By</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Second-Price (Vickrey)</td>
                        <td>Second-highest bid + $0.01</td>
                        <td>Truthful bidding is dominant strategy — advertisers bid their true value. Simpler for advertisers.</td>
                        <td>Revenue can be lower if bids are far apart. Vulnerable to bid shading in multi-slot auctions.</td>
                        <td>Google Search Ads (historically), eBay</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>First-Price</td>
                        <td>Exactly their bid</td>
                        <td>Higher revenue per auction. Simpler to implement. Transparent pricing.</td>
                        <td>Advertisers must strategize (bid shading). Bid optimization is harder. Requires bid landscape data.</td>
                        <td>Google Display (since 2019), most programmatic exchanges</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generalized Second-Price (GSP)</td>
                        <td>Next-lower ad&apos;s bid + $0.01 per slot</td>
                        <td>Efficient for multi-slot auctions (search results). Encourages competitive bidding.</td>
                        <td>Not fully truthful (unlike Vickrey). Complex equilibrium analysis.</td>
                        <td>Google Search Ads (current)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VCG (Vickrey-Clarke-Groves)</td>
                        <td>Marginal harm to other bidders</td>
                        <td>Truthful bidding in multi-slot. Theoretically optimal.</td>
                        <td>Revenue can be significantly lower. Computationally expensive. Hard to explain to advertisers.</td>
                        <td>Facebook Ads (variant), academic interest</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Industry Trend: Shift to First-Price</strong>
                    <br />
                    The ad industry has largely moved from second-price to first-price auctions. Why? In
                    programmatic advertising with multiple intermediaries, second-price auctions became
                    unreliable — each intermediary ran its own auction, and the "second price" was distorted.
                    First-price is transparent: you bid $5, you pay $5 if you win. The trade-off is that
                    advertisers now need bid optimization algorithms (bid shading) to avoid overpaying.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Ad Auction Pipeline (Step by Step)
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Step 1: Candidate Retrieval (5ms budget)',
                      desc: 'Query the in-memory ad index with the user\'s attributes: location, device, page category. The index is an inverted index mapping targeting criteria to ad IDs. For a user in "US, iOS, Sports", we intersect three posting lists to get ~500 candidate ads from 10M total. This must be sub-5ms — achieved by keeping the entire index in RAM across a distributed cluster.',
                    },
                    {
                      title: 'Step 2: Budget and Eligibility Filtering (2ms budget)',
                      desc: 'For each candidate, check: (1) Has the campaign exhausted its daily budget? (2) Is the ad within its scheduled flight dates? (3) Has this user already seen this ad N times (frequency cap)? Budget checks hit Redis (atomic EVAL script). Frequency caps are stored in a probabilistic data structure (Count-Min Sketch) in the Ad Server\'s local memory. This step typically eliminates 60-70% of candidates.',
                    },
                    {
                      title: 'Step 3: CTR/CVR Prediction (15ms budget)',
                      desc: 'The remaining ~150 candidates are sent to the ML Inference Service for CTR (click-through rate) and optionally CVR (conversion rate) prediction. Features include: user history, ad creative features, contextual signals, time-of-day. Predictions are batched — 150 candidates in one GPU call is far more efficient than 150 individual calls. Returns P(click) and P(conversion) for each candidate.',
                    },
                    {
                      title: 'Step 4: eCPM Calculation and Ranking (3ms budget)',
                      desc: 'Compute effective CPM (cost per mille) for each candidate: eCPM = bid x P(click) x quality_score x 1000. For CPC campaigns: eCPM = max_cpc_bid x predicted_CTR x 1000. For CPA campaigns: eCPM = target_cpa x predicted_CVR x predicted_CTR x 1000. Sort candidates by eCPM descending. This ranking maximizes expected revenue per impression while factoring in ad quality.',
                    },
                    {
                      title: 'Step 5: Auction Execution (2ms budget)',
                      desc: 'Execute the first-price auction (or GSP for multi-slot): the highest-eCPM ad wins. In first-price: winner pays their bid. Apply bid floor (publisher\'s minimum price). Apply reserve price (platform minimum). If no candidate meets the floor, return a house ad or blank. Log the auction result for reporting.',
                    },
                    {
                      title: 'Step 6: Ad Assembly and Response (5ms budget)',
                      desc: 'Assemble the ad response: creative URL (from CDN), click-through URL (with tracking parameters), impression pixel URL, viewability script. Encrypt auction metadata into the tracking URLs (winner bid, second price, campaign ID) for downstream attribution. Return the response to the publisher within the 100ms budget.',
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
                  Auction Logic Pseudocode
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def run_auction(ad_request, candidates):
    """Execute first-price auction with quality scoring."""
    scored = []
    for ad in candidates:
        # Check budget atomically
        if not budget_manager.has_budget(ad.campaign_id):
            continue

        # Get ML predictions (batched)
        ctr = ctr_model.predict(ad_request.user, ad)

        # Calculate effective CPM
        if ad.billing_type == "CPC":
            ecpm = ad.max_cpc * ctr * ad.quality_score * 1000
        elif ad.billing_type == "CPM":
            ecpm = ad.cpm_bid * ad.quality_score
        elif ad.billing_type == "CPA":
            cvr = cvr_model.predict(ad_request.user, ad)
            ecpm = ad.target_cpa * ctr * cvr * ad.quality_score * 1000

        scored.append((ad, ecpm, ctr))

    # Sort by eCPM descending
    scored.sort(key=lambda x: x[1], reverse=True)

    # Apply bid floor
    scored = [s for s in scored if s[1] >= ad_request.bid_floor]

    if not scored:
        return None  # No eligible winner

    winner_ad, winner_ecpm, winner_ctr = scored[0]

    # First-price: winner pays their bid
    # (In second-price: would pay scored[1].ecpm + 0.01)
    charge = winner_ad.bid

    # Reserve budget
    budget_manager.reserve(winner_ad.campaign_id, charge)

    return AuctionResult(
        winner=winner_ad,
        charge=charge,
        predicted_ctr=winner_ctr
    )`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Quality Score Matters</strong>
                    <br />
                    Without quality score, the auction always selects the highest bidder — even if their ad is
                    irrelevant or low-quality. This degrades user experience and long-term platform revenue.
                    Quality score multiplies the bid so that a relevant ad with a $1 bid and 2x quality score
                    (effective $2) beats an irrelevant ad with a $1.50 bid and 1x quality score (effective $1.50).
                    Google reports that quality score improved advertiser ROI by 20% and user engagement by 15%.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AD TARGETING & SEGMENTATION ============ */}
          <section id="targeting">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Ad Targeting and Audience Segmentation
                </h2>
                <p>
                  Targeting determines which ads are eligible for a given user. The targeting system must
                  evaluate millions of targeting rules against user attributes in under 5ms. This is an
                  information retrieval problem at its core — we build inverted indexes over targeting criteria
                  just as search engines build inverted indexes over document terms.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Targeting Dimensions
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Examples</th>
                        <th>Data Source</th>
                        <th>Latency to Resolve</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demographic</td>
                        <td>Age 25-34, Female, Income $75K+</td>
                        <td>User profile, third-party data providers</td>
                        <td>&lt;1ms (pre-computed user segments in memory)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geographic</td>
                        <td>Country: US, State: CA, City: San Francisco, Zip: 94105</td>
                        <td>IP geolocation, GPS (mobile), user profile</td>
                        <td>&lt;1ms (geo-IP lookup table in memory)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Behavioral</td>
                        <td>Visited competitor site, added to cart, searched "running shoes"</td>
                        <td>First-party cookies, pixel tracking, DMP integration</td>
                        <td>2-5ms (user behavior profile from feature store)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contextual</td>
                        <td>Page about "electric vehicles", video about "cooking"</td>
                        <td>Page URL classification, NLP on page content</td>
                        <td>&lt;1ms (pre-classified at page crawl time)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retargeting</td>
                        <td>User viewed product X but did not purchase</td>
                        <td>Advertiser pixel data, CRM uploads</td>
                        <td>1-2ms (user-to-audience membership in Redis)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lookalike</td>
                        <td>Users similar to existing converters</td>
                        <td>ML embedding similarity on user features</td>
                        <td>Pre-computed offline, stored as audience segment</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Inverted Index for Targeting
                </h3>
                <p>
                  The key insight is treating targeting as a <strong>reverse search problem</strong>. Instead
                  of "find documents matching a query," we solve "find ads matching a user." We build an
                  inverted index where each targeting attribute maps to a set of eligible ad IDs.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Inverted Index Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Targeting Inverted Index (in-memory)
{
  "geo:US":          [ad_1, ad_5, ad_12, ad_89, ...],   // 2M ads
  "geo:US:CA":       [ad_1, ad_12, ad_45, ...],          // 500K ads
  "age:25-34":       [ad_1, ad_3, ad_12, ad_67, ...],    // 1.5M ads
  "interest:sports": [ad_5, ad_12, ad_23, ...],           // 800K ads
  "device:ios":      [ad_1, ad_5, ad_89, ...],            // 3M ads
  "audience:retarget_shoe_viewers": [ad_45, ad_67, ...]   // 50K ads
}

// For user: {geo: "US:CA", age: "25-34", interests: ["sports"], device: "ios"}
// Candidate ads = INTERSECT(geo:US:CA, age:25-34, interest:sports, device:ios)
// Result: ~150 candidates from 10M total ads (99.998% eliminated)`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Performance: Why Inverted Index Beats Linear Scan</strong>
                    <br />
                    A linear scan of 10M ads checking targeting rules takes ~100ms (10M x 10ns per rule check).
                    An inverted index intersection takes ~0.5ms (intersect 4-5 posting lists of 100K-2M entries
                    using merge-intersection on sorted lists). This is a 200x speedup and the reason ad serving
                    can meet the 5ms targeting budget.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Audience Segment Pipeline
                </h3>
                <p>
                  User segments are pre-computed offline and loaded into the targeting service. This avoids
                  expensive real-time computation of behavioral segments:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Raw Events Collected',
                      desc: 'User browsing behavior, purchases, app usage, and search queries flow into Kafka. These events are the raw material for audience building.',
                    },
                    {
                      title: 'Batch Segment Computation',
                      desc: <>A daily <TechTooltip techId="spark">Spark</TechTooltip> job processes user events and assigns users to audience segments (e.g., "frequent travelers", "luxury shoppers"). Segments are defined by advertisers or auto-discovered by ML clustering algorithms.</>,
                    },
                    {
                      title: 'Real-Time Segment Updates',
                      desc: <><TechTooltip techId="flink">Flink</TechTooltip> processes streaming events for time-sensitive segments: "user added item to cart in the last 30 minutes" or "user on product page right now." These real-time segments enable retargeting within minutes.</>,
                    },
                    {
                      title: 'Segment Store Publish',
                      desc: <>Updated user-to-segment mappings are published to <TechTooltip techId="redis">Redis</TechTooltip> (for real-time lookup on the hot path) and to the in-memory targeting index (rebuilt every few minutes via blue-green deployment).</>,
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
                    <strong>Privacy Considerations</strong>
                    <br />
                    With regulations like GDPR and CCPA, user-level targeting faces increasing restrictions.
                    Modern systems must support <strong>contextual targeting</strong> (targeting based on page
                    content, not user identity) and <strong>cohort-based targeting</strong> (grouping users
                    into k-anonymous segments of 1000+). The architecture should be flexible enough to degrade
                    gracefully when user-level signals are unavailable.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CTR PREDICTION ============ */}
          <section id="ctr-prediction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Click-Through Rate Prediction
                </h2>
                <p>
                  CTR prediction is the ML engine that powers the entire ad ecosystem. A 1% improvement in
                  CTR prediction accuracy translates to hundreds of millions of dollars in additional revenue
                  annually. The model must predict the probability that a specific user will click on a
                  specific ad in a specific context — and it must do this in under 15 milliseconds for 150+
                  candidates simultaneously.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Model Architecture Evolution
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Generation</th>
                        <th>Model</th>
                        <th>Accuracy (AUC)</th>
                        <th>Latency</th>
                        <th>Why It Was Adopted / Replaced</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gen 1</td>
                        <td>Logistic Regression</td>
                        <td>0.72</td>
                        <td>0.1ms</td>
                        <td>Simple, fast, interpretable. Replaced because it cannot capture feature interactions without manual feature engineering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gen 2</td>
                        <td>GBDT (Gradient Boosted Trees)</td>
                        <td>0.76</td>
                        <td>1ms</td>
                        <td>Handles non-linear interactions automatically. Replaced because it struggles with sparse categorical features (millions of ad IDs).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gen 3</td>
                        <td>Deep Learning (DNN + Embeddings)</td>
                        <td>0.80</td>
                        <td>5-10ms</td>
                        <td>Learns embeddings for sparse features. Wide-and-Deep, DeepFM, DCN models. Current industry standard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gen 4</td>
                        <td>Transformer-Based (DLRM variants)</td>
                        <td>0.82</td>
                        <td>10-15ms</td>
                        <td>Attention mechanisms capture complex user-ad interactions. Used at Meta, Google. Requires GPU inference at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Feature Engineering
                </h3>
                <p>
                  Features are the single biggest lever for CTR prediction accuracy. The model is only as
                  good as the signals you feed it. Features fall into four categories:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '👤',
                      title: 'User Features',
                      desc: 'Demographics (age, gender, income bucket), behavioral history (categories clicked, time-of-day patterns, device affinity), embedding vectors from past interactions. Historical CTR per category. Recency-weighted engagement scores.',
                    },
                    {
                      icon: '📢',
                      title: 'Ad Features',
                      desc: 'Creative type (image, video, native), historical CTR of this creative, ad category, advertiser quality score, ad freshness (days since creation), landing page load speed, creative embedding vector from image/text analysis.',
                    },
                    {
                      icon: '🌐',
                      title: 'Context Features',
                      desc: 'Page URL category, time of day, day of week, device type, OS version, browser, connection speed (WiFi vs. cellular), above-fold vs. below-fold placement, surrounding content category.',
                    },
                    {
                      icon: '🔗',
                      title: 'Cross Features',
                      desc: 'User-ad interaction: has user seen this ad before? How many times? User-advertiser affinity: has user clicked this advertiser\'s ads before? Category match: does the ad category match the user\'s top interests?',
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
                  ML Serving Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">ML Inference Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Ad Request (150 candidates)
    │
    ├─→ Feature Store Lookup (1ms)
    │     ├── User features:  Redis GET user:{uid}:features
    │     ├── Ad features:    Local cache (updated every 5min)
    │     └── Context features: Extracted from request
    │
    ├─→ Feature Assembly (1ms)
    │     └── Concatenate user + ad + context vectors
    │         → Batch tensor: [150 x 256 features]
    │
    ├─→ GPU Inference (8-12ms)
    │     ├── Model: Deep Cross Network (DCN-v2)
    │     ├── Batch of 150 candidates in single forward pass
    │     ├── Output: [150 x 1] probability scores
    │     └── Framework: TensorRT optimized, FP16 precision
    │
    └─→ Return P(click) for each candidate (total: ~12ms)

Model Serving Infrastructure:
  ├── 200+ GPU instances (NVIDIA T4)
  ├── gRPC communication (lower overhead than REST)
  ├── Model versioning: Canary deploy new model to 5% traffic
  ├── Fallback: If GPU inference times out, use cached GBDT model (CPU)
  └── A/B testing: Multiple model versions serving simultaneously`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Calibration Matters More Than Accuracy</strong>
                    <br />
                    In ad serving, the absolute value of P(click) matters, not just the ranking. If the model
                    says P(click) = 0.05 but the true rate is 0.03, the auction overvalues this ad by 67%. Over
                    billions of auctions, this miscalibration costs millions. Models are post-calibrated using
                    isotonic regression or Platt scaling to ensure predicted probabilities match observed frequencies.
                    Calibration is checked hourly across segments (device, geo, ad category).
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight: Feature Freshness</strong>
                    <br />
                    Stale features degrade revenue by 5-10%. A user who searched "laptops" 5 minutes ago is a
                    hot lead. The same signal from 3 days ago is nearly worthless. The feature store must support
                    two tiers: batch features (updated hourly via <TechTooltip techId="spark">Spark</TechTooltip>)
                    and real-time features (updated per-event via <TechTooltip techId="flink">Flink</TechTooltip>).
                    The real-time tier is what differentiates top ad platforms from the rest.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AD RANKING & QUALITY SCORE ============ */}
          <section id="ranking-quality">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Ad Ranking and Quality Score
                </h2>
                <p>
                  Ad ranking determines which ads appear in which positions. The ranking formula must balance
                  three stakeholders: the platform (maximize revenue), the advertiser (maximize ROI), and
                  the user (minimize annoyance). Quality Score is the mechanism that aligns these interests.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Ranking Formula
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Ranking Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Ad Rank = f(bid, predicted_CTR, quality_score, ad_format_bonus)

Expanded:
  Ad Rank = max_bid
            × P(click | user, ad, context)
            × quality_score(ad)
            × format_adjustment(ad_format, placement)

Where:
  quality_score = w1 × landing_page_score     // Page load speed, mobile-friendly, relevance
                + w2 × historical_CTR          // Past performance of this ad/advertiser
                + w3 × ad_relevance_score      // How well ad matches user intent (NLP)
                + w4 × user_experience_score   // Does ad cause high bounce rate? Pop-ups?

  format_adjustment:
    - Native ads in feed: 1.2x (less disruptive, higher engagement)
    - Banner display:     1.0x (baseline)
    - Interstitial:       0.8x (penalty for user disruption)
    - Video pre-roll:     1.1x (higher engagement but higher cost)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Quality Score Components
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Weight</th>
                        <th>How It Is Measured</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Landing Page Experience</td>
                        <td>25%</td>
                        <td>Automated crawl: page load time, mobile responsiveness, content relevance to ad, presence of pop-ups</td>
                        <td>Users who click an ad and hit a slow, irrelevant page leave immediately. This wastes the click and erodes user trust in ads. Penalizing bad landing pages protects the ecosystem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Expected CTR</td>
                        <td>30%</td>
                        <td>Historical CTR of this ad normalized by position, device, and audience. Adjusted for ad age (new ads get a temporary boost to gather data).</td>
                        <td>An ad with low CTR is either irrelevant or poorly designed. Showing it wastes an impression that could have gone to a higher-performing ad, reducing overall platform revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ad Relevance</td>
                        <td>25%</td>
                        <td>NLP similarity between ad text/creative and user intent signals. Semantic embedding distance between ad and page content.</td>
                        <td>A "running shoes" ad on a cooking blog is irrelevant. Even if the advertiser bids high, showing it degrades user experience and teaches users to ignore ads (ad blindness).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-Click Behavior</td>
                        <td>20%</td>
                        <td>Bounce rate after click, time-on-site, conversion rate. Measured via advertiser pixel data.</td>
                        <td>A high bounce rate means the ad promise does not match the landing page reality. This is effectively misleading advertising, and penalizing it protects both users and the platform reputation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Quality Score Creates a Virtuous Cycle</strong>
                    <br />
                    When quality score is factored into ranking, advertisers with better ads pay less per click
                    (their quality multiplier gives them an advantage). This incentivizes all advertisers to
                    improve their ads, which improves user experience, which increases overall CTR, which
                    increases platform revenue. Google reports that Quality Score improved their search ad
                    revenue by over 20% while simultaneously improving user satisfaction metrics.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Multi-Objective Ranking
                </h3>
                <p>
                  In practice, ranking is not purely about revenue. The system must balance multiple objectives:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Multi-Objective Ranking</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`final_score = α × revenue_score        // eCPM (bid × CTR × quality)
            + β × user_experience_score  // Negative signal: ad fatigue, bounce rate
            + γ × diversity_score        // Avoid showing same advertiser/category
            + δ × exploration_bonus      // Boost new ads with limited data (explore/exploit)

Typical weights: α=0.7, β=0.15, γ=0.10, δ=0.05

The diversity score penalizes repetition:
  - Same advertiser twice in a session: 0.5x multiplier
  - Same ad category 3+ times: 0.3x multiplier
  - This prevents "retargeting fatigue" (seeing the same shoe ad 50 times)

The exploration bonus uses Thompson Sampling:
  - New ads with low impression count get a confidence-adjusted boost
  - P(score) ~ Beta(clicks + 1, impressions - clicks + 1)
  - As data accumulates, the bonus converges to the true CTR`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BUDGET MANAGEMENT & PACING ============ */}
          <section id="budget-pacing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Budget Management and Pacing
                </h2>
                <p>
                  Budget management ensures advertisers do not overspend their daily or lifetime budgets.
                  Pacing ensures the budget is spent smoothly across the day rather than being exhausted
                  in the first few hours. This is a distributed systems problem at its core: 10M ad decisions
                  per second, each potentially spending money, with a hard consistency requirement (no overspend).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Budget Management Is Hard
                </h3>
                <p>
                  Consider a campaign with a $1,000 daily budget. At 10M QPS, if this campaign is eligible
                  for 1% of traffic, it receives 100K bid opportunities per second. If each impression costs
                  $0.01, the entire budget would be spent in 1 second without pacing. The system must
                  throttle participation so that the budget lasts 24 hours.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Budget State Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Budget State</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Redis key structure per campaign
campaign:{id}:daily_budget      = 100000      // $1,000.00 in cents
campaign:{id}:daily_spent       = 45230       // $452.30 spent so far
campaign:{id}:pace_multiplier   = 0.85        // Throttle to 85% of eligible traffic
campaign:{id}:hourly_target     = 4166        // $41.66 per hour target
campaign:{id}:frequency_cap     = 3           // Max 3 impressions per user per day

// Atomic budget check-and-reserve (Redis EVAL script)
local budget = tonumber(redis.call('GET', KEYS[1]))
local spent  = tonumber(redis.call('GET', KEYS[2]))
local cost   = tonumber(ARGV[1])

if (spent + cost) <= budget then
    redis.call('INCRBY', KEYS[2], cost)
    return 1  -- Budget available, reserved
else
    return 0  -- Budget exhausted
end

// This executes atomically in Redis — no race condition possible.
// Two concurrent requests cannot both pass the check and overspend.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Pacing Algorithms
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Uniform Pacing</td>
                        <td>Divide daily budget by 24 hours. Spend equally per hour: target = budget / 24.</td>
                        <td>Simple. Predictable spend distribution.</td>
                        <td>Ignores traffic patterns. Peak hours (8PM) have 3x more traffic than 4AM. Uniform pacing wastes high-value evening impressions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic-Proportional</td>
                        <td>Allocate budget proportional to expected traffic per hour. Use historical traffic curves to set hourly targets.</td>
                        <td>Matches natural traffic patterns. Spends more during high-traffic hours.</td>
                        <td>Does not account for value differences across hours. Clicks at 2PM might be worth more than at 2AM for a B2B advertiser.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Value-Optimized (PID Controller)</td>
                        <td>Use a feedback loop: compare actual spend rate to target spend rate. Adjust a pace multiplier up/down every minute. pace_mult += Kp * error + Ki * integral + Kd * derivative.</td>
                        <td>Self-correcting. Adapts to real-time traffic changes. Optimizes for value, not just volume.</td>
                        <td>Requires tuning PID parameters. Can oscillate if gains are too aggressive. More complex to implement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Online Learning (Dual Method)</td>
                        <td>Model pacing as a constrained optimization: maximize total value subject to budget constraint. Update Lagrange multiplier (shadow price) in real-time based on spend rate.</td>
                        <td>Theoretically optimal. Provably converges to best allocation.</td>
                        <td>Mathematically complex. Convergence requires careful step-size tuning. Used at Google/Meta.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Frequency Capping
                </h3>
                <p>
                  Frequency capping limits how often a user sees the same ad. Without it, retargeting
                  campaigns would bombard users with the same ad hundreds of times, causing ad fatigue
                  and brand damage.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Frequency Cap Implementation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Option 1: Exact counting (Redis per-user counters)
// Key: freq:{user_id}:{campaign_id}:{date}
// Pro: Exact. Con: 10M users x 1000 campaigns = 10B keys (too many)

// Option 2: Probabilistic (Count-Min Sketch) — PREFERRED
// A Count-Min Sketch uses O(1) memory per check
// False positive rate ~1% with 4 hash functions, 1M buckets
// Stored in Ad Server local memory — zero network latency

class FrequencyCapChecker:
    def __init__(self):
        self.sketch = CountMinSketch(width=1_000_000, depth=4)

    def check_and_increment(self, user_id, campaign_id, cap):
        key = f"{user_id}:{campaign_id}"
        count = self.sketch.estimate(key)
        if count >= cap:
            return False  # Cap reached
        self.sketch.increment(key)
        return True  # Under cap

    def reset_daily(self):
        self.sketch = CountMinSketch(width=1_000_000, depth=4)

// Memory: ~8MB for 1M buckets x 4 rows x 2 bytes
// vs. 80GB for exact counting of 10B user-campaign pairs`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Budget Reconciliation</strong>
                    <br />
                    Redis budget counters may drift due to events being processed with slight delay (impression
                    events travel through <TechTooltip techId="kafka">Kafka</TechTooltip> before updating spend).
                    A reconciliation job runs every 5 minutes, comparing Redis spend counters against the
                    authoritative event log in <TechTooltip techId="cassandra">Cassandra</TechTooltip>. If Redis
                    shows $452 spent but Cassandra events total $448, the counter is corrected. This keeps
                    budget accuracy within the 1% target.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REPORTING & ATTRIBUTION ============ */}
          <section id="reporting-attribution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Reporting and Attribution
                </h2>
                <p>
                  Reporting is how advertisers measure the effectiveness of their campaigns. Attribution
                  is the process of connecting user actions (viewing an ad, clicking, purchasing) into a
                  causal chain. Accurate reporting builds advertiser trust and retention — inaccurate
                  reporting destroys it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Event Tracking Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Impression Tracking',
                      desc: 'When the ad renders on the user\'s screen, a 1x1 tracking pixel fires an HTTP request to the event collector. The URL contains encrypted auction metadata: campaign_id, creative_id, auction_id, winning_bid, timestamp. The pixel fires only when the ad enters the viewport (viewability standard: 50% of pixels visible for 1 second). Server responds with 204 No Content (smallest possible response).',
                    },
                    {
                      title: 'Click Tracking',
                      desc: 'When the user clicks, the request goes through a click tracker (redirect URL). The tracker logs the click event, applies fraud detection rules (is the click from a bot? too fast after impression?), and redirects the user to the advertiser\'s landing page. The redirect adds 10-30ms — acceptable because the user expects a page load. Click events are deduplicated by (user_id, ad_id, 10-second window).',
                    },
                    {
                      title: 'Conversion Tracking',
                      desc: 'A JavaScript pixel on the advertiser\'s site fires when a desired action occurs (purchase, sign-up, add-to-cart). The pixel sends: conversion_type, conversion_value, order_id. The system must attribute this conversion back to the ad impression/click that caused it. Attribution windows: 1 day post-click, 7 days post-view (configurable per advertiser).',
                    },
                    {
                      title: 'Event Aggregation',
                      desc: <><TechTooltip techId="flink">Flink</TechTooltip> consumes raw events from Kafka and computes real-time aggregations: impressions, clicks, conversions, spend, CTR, CPA — all grouped by campaign, ad group, creative, audience segment, geo, device, and hour. Pre-aggregated metrics are written to <TechTooltip techId="cassandra">Cassandra</TechTooltip> for real-time dashboard queries and to <TechTooltip techId="s3">S3</TechTooltip>/Parquet for historical analytics.</>,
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
                  Attribution Models
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Logic</th>
                        <th>When to Use</th>
                        <th>Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Last-Click</td>
                        <td>100% credit to the last ad clicked before conversion</td>
                        <td>Default for most platforms. Simple, understandable.</td>
                        <td>Ignores awareness-building impressions. Favors bottom-funnel retargeting ads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Last-Touch</td>
                        <td>Credit to last ad interaction (click or view)</td>
                        <td>When view-through conversions matter (display ads).</td>
                        <td>Over-attributes to display ads that may not have influenced the decision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Linear</td>
                        <td>Equal credit to all touchpoints in the conversion path</td>
                        <td>When all touchpoints are assumed equally important.</td>
                        <td>Rarely reflects reality. The first impression (awareness) and last click (intent) usually matter more than middle touchpoints.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-Decay</td>
                        <td>Exponentially more credit to touchpoints closer to conversion</td>
                        <td>When recency of interaction predicts influence.</td>
                        <td>Undervalues initial brand awareness campaigns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data-Driven (ML)</td>
                        <td>ML model assigns credit based on counterfactual analysis: "Would conversion have happened without this touchpoint?"</td>
                        <td>When sufficient conversion data exists (1000+ conversions/month).</td>
                        <td>Requires large data volumes. Opaque to advertisers. Used by Google, Meta at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Fraud Detection
                </h3>
                <p>
                  Ad fraud costs the industry $65+ billion annually. The system must detect and filter
                  fraudulent impressions and clicks to protect advertiser budgets. Common fraud types:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🤖',
                      title: 'Bot Traffic',
                      desc: 'Automated scripts generating fake impressions/clicks. Detected via: JavaScript challenge execution, mouse movement analysis, IP reputation scoring, device fingerprinting inconsistencies.',
                    },
                    {
                      icon: '👆',
                      title: 'Click Farms',
                      desc: 'Human workers paid to click ads. Detected via: geographic clustering (100 clicks from same building), temporal patterns (clicks at inhuman regularity), low post-click engagement.',
                    },
                    {
                      icon: '📱',
                      title: 'Ad Stacking / Pixel Stuffing',
                      desc: 'Multiple ads layered in a 1x1 pixel, generating impressions for ads no human sees. Detected via: viewability measurement, ad size vs. declared size, suspicious impression-to-click ratios.',
                    },
                    {
                      icon: '🔄',
                      title: 'Click Injection (Mobile)',
                      desc: 'Malware on device detects app install and injects a fake click to steal attribution credit. Detected via: click-to-install time analysis (legitimate clicks show 10s+, injected clicks show <2s).',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Deduplication Challenge</strong>
                    <br />
                    With 51B events per day, deduplication is critical. A user might see the same ad twice
                    (legitimate) but the same tracking pixel might fire twice for one view (duplicate). We
                    use a <strong>bloom filter</strong> (1% false positive rate, 10GB memory for 50B items)
                    for fast deduplication on the hot path, with a secondary exact deduplication pass in{' '}
                    <TechTooltip techId="flink">Flink</TechTooltip> using windowed state. Events older than
                    the dedup window (10 minutes) are guaranteed unique.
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
                  estimation. We do not apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚡',
                      title: 'In-Memory Ad Index',
                      desc: 'The entire ad index (50GB) is held in memory across a distributed cluster. Each ad server instance loads a full copy on startup. Updates are pushed via a change-data-capture stream from PostgreSQL. Why full replication instead of sharding? Because every request needs access to all ads (any ad could match). Sharding would require scatter-gather across all shards — adding network hops and latency.',
                    },
                    {
                      icon: '🔄',
                      title: 'Stateless Ad Servers',
                      desc: 'Ad selection servers are stateless — all state lives in Redis (budgets), the in-memory index (ads), and the feature store (ML features). This means any request can go to any server. Scaling is trivial: add more instances behind the load balancer. No sticky sessions, no session migration, no rebalancing.',
                    },
                    {
                      icon: '🎮',
                      title: 'GPU Cluster for ML Inference',
                      desc: <>CTR models run on a dedicated GPU cluster (200+ NVIDIA T4 instances). Inference is batched: 150 candidates scored in a single forward pass on one GPU. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> autoscales GPU pods based on inference queue depth. Fallback: if GPU latency exceeds 15ms, route to CPU-based GBDT model (lower accuracy but guaranteed latency).</>,
                    },
                    {
                      icon: '📊',
                      title: 'Tiered Event Processing',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> with 1000+ partitions handles 51B events/day. Consumers are organized by priority: budget updates (highest — must process within seconds), fraud detection (high — block fraudulent sources quickly), feature updates (medium), and reporting aggregation (lower — can tolerate minutes of delay). Each tier auto-scales independently.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Ad servers deployed in 5+ regions (US-East, US-West, EU, APAC, LATAM). User requests route to the nearest region via anycast DNS. Each region has a full copy of the ad index and ML models. Budget state in Redis is globally replicated with conflict resolution (last-write-wins for spend counters, merge for frequency caps). Cross-region latency for budget sync: 50-100ms — acceptable because slight overspend (&lt;1%) is tolerable.',
                    },
                    {
                      icon: '💾',
                      title: 'Columnar Analytics Store',
                      desc: <>Raw events flow from Kafka to <TechTooltip techId="s3">S3</TechTooltip> in Parquet format (columnar, compressed 10x). Advertiser dashboard queries use <TechTooltip techId="spark">Spark</TechTooltip> or Presto to scan Parquet files. A query like "CTR by device type for campaign X last 7 days" scans only the relevant columns (device_type, is_click) from a 100TB dataset in seconds. Row-store would need to read all columns — 10x slower.</>,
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Inference Latency Spike</td>
                        <td>GPU memory exhaustion during traffic spike causes queuing. Model too large for available GPUs.</td>
                        <td>Auto-scale GPU instances. Circuit breaker falls back to GBDT model on CPU. Batching reduces per-request overhead by 10x.</td>
                        <td>Ad selection latency exceeds 100ms. Publisher times out. Revenue drops to zero for affected requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Budget Counter Hotspot</td>
                        <td>A mega-campaign (e.g., Coca-Cola Super Bowl) receives 1M+ budget checks/sec on a single Redis key.</td>
                        <td>Shard budget across 100 sub-keys (campaign:123:shard:0..99). Each ad server picks a random shard. Reconcile shards periodically. Reduces per-key QPS by 100x.</td>
                        <td>Redis node overwhelmed. Budget checks fail. Campaign either overspends or is wrongly paused.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Event processing consumers cannot keep up during Super Bowl traffic (3x normal).</td>
                        <td>Auto-scale consumer groups. Increase Kafka partition count. Priority queues: budget updates processed first, reporting can lag.</td>
                        <td>Budget updates delayed. Campaigns overspend by 5-10%. Reporting dashboards show stale data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ad Index Stale Data</td>
                        <td>New campaign created but not yet propagated to all ad server instances. Or paused campaign still serving.</td>
                        <td>Change-data-capture from PostgreSQL to Kafka. Ad servers consume updates with &lt;5 second propagation. Heartbeat check: if an ad server has not received updates in 30 seconds, it stops serving until synced.</td>
                        <td>Serving ads for paused campaigns (wasted spend) or missing new campaigns (lost revenue).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Freshness</td>
                        <td>Real-time features (user's recent behavior) lag behind by minutes instead of seconds due to Flink processing delay.</td>
                        <td>Monitor feature freshness with <TechTooltip techId="prometheus">Prometheus</TechTooltip> alerts. If freshness degrades beyond 5 minutes, fall back to batch features (hourly). Feature importance ranking ensures the most critical features update first.</td>
                        <td>CTR predictions degrade by 5-10%. Revenue impact of ~$1M/day for a large platform.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thundering Herd on Campaign Launch</td>
                        <td>A major advertiser launches a campaign targeting 100M users simultaneously. All ad servers suddenly have 1000 new candidates to evaluate.</td>
                        <td>Ramp-up period: new campaigns start at 10% pace multiplier and gradually increase over 1 hour. This prevents a sudden spike in auction evaluations and budget consumption.</td>
                        <td>Ad selection latency spikes for all users as servers evaluate a massive new candidate set.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is ML inference latency during traffic spikes. Here is how I
                    would mitigate it with a circuit breaker pattern and GPU autoscaling..." This instantly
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>First-price auction over second-price</td>
                        <td>Higher revenue per auction. Transparent pricing. Simpler for publishers.</td>
                        <td>Advertisers must implement bid shading. Bidding strategy is more complex.</td>
                        <td>Industry has shifted to first-price. Advertisers already have bid optimization tools. Revenue gain of 10-15% outweighs the complexity cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-memory ad index (full replication)</td>
                        <td>Zero network latency for candidate retrieval. Sub-millisecond lookups.</td>
                        <td>50GB memory per ad server instance. Index propagation takes 5+ seconds.</td>
                        <td>At 200 ad servers x 50GB = 10TB total memory cost. This costs ~$50K/month. But saving 5ms per request across 10M QPS translates to millions in recovered revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU inference over CPU-only</td>
                        <td>10x faster inference. Enables deep learning models with 10x better accuracy.</td>
                        <td>GPU instances cost 5-10x more than CPU. Operational complexity of GPU fleet management.</td>
                        <td>A 4% AUC improvement in CTR prediction translates to ~$500M annual revenue gain for a platform like Google Ads. GPU cost is ~$10M/year. 50x ROI.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Probabilistic frequency capping</td>
                        <td>O(1) memory per check. Zero network latency (local memory).</td>
                        <td>1% false positive rate (1% of users see one extra ad than intended).</td>
                        <td>Exact counting requires 10B Redis keys (80GB). Probabilistic uses 8MB. The 1% overcounting has negligible impact on user experience but saves massive infrastructure cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for reporting</td>
                        <td>Can use high-throughput stream processing. No locking or coordination overhead.</td>
                        <td>Dashboard metrics lag by 1-5 minutes. Advertisers see slightly stale data.</td>
                        <td>Real-time reporting is a nice-to-have, not a must-have. Advertisers do not make bid changes every minute. The throughput gain from eventual consistency enables processing 51B events/day affordably.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Strong consistency for budget state</td>
                        <td>No overspend. Advertiser trust maintained. No need for refunds.</td>
                        <td>Slightly higher latency for budget checks (Redis EVAL: 0.5ms vs. 0.1ms for eventual GET). Cross-region budget sync adds complexity.</td>
                        <td>A 5% overspend on a $100M advertiser means $5M in losses the platform must absorb. Strong consistency is non-negotiable for budget — the cost of errors vastly exceeds the cost of slightly slower checks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The ad serving system uses <strong>different consistency models for different subsystems</strong>.
                    Budget management is a <strong>CP subsystem</strong>: we sacrifice availability (reject ad requests
                    rather than risk overspend) to maintain budget consistency. Event processing is an{' '}
                    <strong>AP subsystem</strong>: during a network partition, we continue processing events with
                    eventual consistency (some metrics may temporarily disagree across regions). The ad selection
                    path is <strong>AP with best-effort consistency</strong>: if the ad index is slightly stale
                    (a campaign paused 3 seconds ago still serves), we accept this because availability (serving
                    an ad) is more valuable than perfect consistency (serving the optimal ad).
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
                  <li><span>1.</span>"Ad Click Prediction: a View from the Trenches" — Google Research (2013). Foundational paper on CTR prediction at scale with logistic regression and feature hashing.</li>
                  <li><span>2.</span>"Deep Interest Network for Click-Through Rate Prediction" — Alibaba (2018). Attention-based model for capturing user interest diversity in ad CTR prediction.</li>
                  <li><span>3.</span>"Real-Time Bidding with Multi-Agent Reinforcement Learning in Display Advertising" — Alibaba (2019). Budget pacing as a multi-agent optimization problem.</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O&apos;Reilly) — Chapters on stream processing and distributed consistency.</li>
                  <li><span>5.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on ad click event aggregation and real-time processing.</li>
                  <li><span>6.</span>"Wide and Deep Learning for Recommender Systems" — Google (2016). The foundational architecture for combining memorization and generalization in ad ranking.</li>
                  <li><span>7.</span>"Budget Pacing for Targeted Online Advertisements at LinkedIn" — LinkedIn Engineering. Practical PID-controller approach to budget pacing.</li>
                  <li><span>8.</span>"Scaling Machine Learning at Uber with Michelangelo" — Uber Engineering. Feature store architecture for real-time ML serving.</li>
                  <li><span>9.</span>"Position Auctions" by Hal Varian (Google Chief Economist). Mathematical treatment of GSP auctions and their game-theoretic properties.</li>
                  <li><span>10.</span>"The Anatomy of a Large-Scale Hypertextual Web Search Engine" — Brin and Page. Foundation for understanding quality-score-weighted ad auctions (derived from PageRank principles).</li>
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
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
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

export default AdServingSystem;
