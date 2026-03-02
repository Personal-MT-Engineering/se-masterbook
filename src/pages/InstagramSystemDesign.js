import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import TechTooltip from '../components/TechTooltip';
import HighLevelArchitecture from '../components/diagrams/HighLevelArchitecture';
import DataFlowDiagram from '../components/diagrams/DataFlowDiagram';
import DatabaseSchema from '../components/diagrams/DatabaseSchema';
import FeedGenerationDiagram from '../components/diagrams/FeedGenerationDiagram';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'thought-process', label: 'Thought Process' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'capacity', label: 'Capacity Estimation' },
  { id: 'why-architecture', label: 'Why This Architecture' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'feed', label: 'Feed Generation' },
  { id: 'media', label: 'Media Storage & Delivery' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'dataflow', label: 'Data Flow' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function InstagramSystemDesign() {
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
            <h1 className="problem-detail__title">Design Instagram</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Meta, Google, Amazon</span>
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
                    <span className="summary-box__item-value">Design a scalable photo/video sharing social platform</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">2B+ users, 500M DAU, 100M+ daily uploads</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">News feed generation, media storage, real-time delivery</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, Cassandra, Redis, Kafka, S3, CDN</span>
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
                  Instagram is a photo and video sharing social networking service where users can upload media,
                  apply filters, organize content with hashtags and location tags, and share it with followers.
                  It was launched in 2010 and acquired by Facebook (now Meta) in 2012 for approximately $1 billion.
                </p>
                <p>
                  As of today, Instagram has over <strong>2 billion monthly active users</strong> and
                  approximately <strong>500 million daily active users</strong>. Users share over{' '}
                  <strong>100 million photos and videos daily</strong>, generating massive amounts of data
                  that must be stored, processed, and delivered efficiently worldwide.
                </p>
                <p>
                  Designing a system like Instagram is one of the most popular system design interview questions
                  at top tech companies. It tests your ability to design for massive scale, handle media storage
                  and delivery, implement efficient feed generation, and make architectural trade-off decisions.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Always start by clarifying requirements with your interviewer. The scope of "Design Instagram"
                    can vary significantly. Focus on the core features first: photo upload, news feed, and
                    follow/unfollow. Then expand if time permits.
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
                  Before thinking about servers, databases, or any technology, ask: <strong>what does the
                  system actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations. Instagram, at its core, does three things:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> A user creates content (uploads a photo with metadata).</li>
                  <li><strong>Read path:</strong> A user consumes content (scrolls a personalized feed).</li>
                  <li><strong>Social graph:</strong> Users form relationships (follow/unfollow) that determine whose content appears in whose feed.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>read/write asymmetry</strong>.
                  A user might upload 1 photo per day but read 200+ posts per session. This single observation
                  drives the entire architecture toward read-optimization.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "Let me first understand the core behaviors
                    and their access patterns," they immediately know you are thinking like a systems
                    engineer, not just reciting a solution.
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
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>News Feed Generation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must aggregate posts from hundreds of followed users for 500M DAU in real-time. The fan-out problem. No single database query can solve this at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Media Storage & Delivery</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>200TB/day of new data. Must serve billions of reads globally with low latency. Cannot fit on any single machine or even a single data center.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Graph Storage</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Billions of edges (follow relationships). Must support fast lookups: "Who does user X follow?" and "Who follows user X?"</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Authentication</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Standard JWT/OAuth. Not where the design challenge lies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Full-text search on usernames/hashtags. Solved by Elasticsearch. Not the core challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The news feed is the hardest problem. This is where 60% of our
                  design effort should go. An interviewer will spend most of the time probing your feed design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don't pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~58K read QPS for feeds</strong> — A single PostgreSQL instance handles ~10K QPS
                    with good hardware. We need multiple instances or a different approach entirely.
                    This rules out a single relational DB for feeds.
                  </li>
                  <li>
                    <strong>200TB/day of media</strong> — No filesystem or block storage handles this.
                    We need object storage (S3) designed for this scale with built-in replication.
                  </li>
                  <li>
                    <strong>5PB/day egress bandwidth</strong> — A single data center cannot serve this.
                    We need a CDN to distribute load across edge locations worldwide.
                  </li>
                  <li>
                    <strong>500M DAU from every continent</strong> — Latency requirements (&lt;200ms)
                    mean we need multi-region deployment. Physics (speed of light) dictates this.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" If a simpler
                    solution works, use it. We use Cassandra instead of PostgreSQL for posts not because
                    Cassandra is "better," but because PostgreSQL physically cannot handle 200TB/day of
                    writes distributed across a global cluster. The constraint forced the choice.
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
                        <td>Cannot scale individual components independently. Feed generation, media processing, and user auth have vastly different scaling needs. A media processing bottleneck would bring down the entire system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolith, but SOA typically implies shared databases and heavyweight protocols (SOAP/ESB). We need independent data ownership per service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent deployment, independent scaling, independent data stores. Feed Service can scale to 1000 instances while User Service stays at 50. Each team owns their service end-to-end.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The microservices architecture is not chosen because it is trendy.
                  It is chosen because the scaling requirements for different parts of the system differ by
                  orders of magnitude. The media processing pipeline needs GPU instances; the user service
                  needs CPU instances. The feed service needs massive Redis clusters; the notification
                  service needs message queue consumers. Coupling them into one deployable unit would
                  waste resources and create deployment bottlenecks.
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into feed generation. Design the fan-out strategy, caching layer, and ranking pipeline. This is where you prove depth.',
                    },
                    {
                      title: 'Database Schema & Access Patterns',
                      desc: 'Define the data model based on how data is queried, not how it is conceptually related. The access pattern drives the schema.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the contract between client and server. This is what engineers actually build against. Include pagination, auth, and error handling.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your Redis cluster have enough memory for 500M user feeds? Does your Cassandra cluster handle the write throughput? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to drawing boxes on a whiteboard. Without first understanding
                    the access patterns and scale requirements, you will draw the wrong boxes. The thought
                    process above ensures every component in your diagram exists for a reason you can articulate.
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
                      <li>Users can upload photos and videos</li>
                      <li>Users can view a personalized news feed</li>
                      <li>Users can follow and unfollow other users</li>
                      <li>Users can like and comment on posts</li>
                      <li>Users can search for other users and hashtags</li>
                      <li>Users can share posts via direct messages or stories</li>
                      <li>Users receive notifications for interactions</li>
                      <li>Posts can have captions, hashtags, and location tags</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Low latency feed loading (&lt;200ms p99)</li>
                      <li>Consistency can be eventual for feeds</li>
                      <li>System should be horizontally scalable</li>
                      <li>Media upload and delivery must be fast globally</li>
                      <li>Support for 500M+ daily active users</li>
                      <li>Durable storage (no data loss)</li>
                      <li>Media should be optimized for different devices</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Eventual consistency is acceptable for feeds"</strong> — This single statement unlocks
                    the entire architecture. If we needed strong consistency (every follower sees a post instantly),
                    we would need synchronous writes to all follower feeds before returning success to the poster.
                    At 500M DAU, that is physically impossible. Accepting eventual consistency (1-2 second delay)
                    lets us use asynchronous fan-out via Kafka, which is the foundation of the entire feed system.
                    <br /><br />
                    <strong>"99.99% availability"</strong> — This means at most 52 minutes of downtime per year.
                    No single point of failure is tolerable. Every component must have redundancy. This is why
                    we use Cassandra (peer-to-peer, no master) instead of MySQL with master-slave replication
                    (master failure = downtime).
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the core features: photo upload, news feed generation,
                    and user interactions. We won't cover Stories, Reels, or Direct Messaging in detail,
                    but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">2B</div>
                    <div className="estimation-card__label">Total Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Daily Active</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Daily Uploads</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~58K</div>
                    <div className="estimation-card__label">Read QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Upload QPS</td>
                        <td>100M / 86,400s</td>
                        <td><code>~1,160</code></td>
                        <td>Manageable for a cluster of app servers. Not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Upload QPS</td>
                        <td>1,160 x 5 (peak factor)</td>
                        <td><code>~5,800</code></td>
                        <td>Auto-scaling needed. Media processing must be async (cannot block uploads).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feed Read QPS</td>
                        <td>500M x 10 reads / 86,400s</td>
                        <td><code>~58,000</code></td>
                        <td>Too high for DB queries. Pre-computed feeds in cache (Redis) are mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage</td>
                        <td>100M x 2MB avg</td>
                        <td><code>~200 TB/day</code></td>
                        <td>Rules out any traditional filesystem. Must use object storage (S3).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Yearly Storage</td>
                        <td>200TB x 365</td>
                        <td><code>~73 PB/year</code></td>
                        <td>Need storage tiering (hot/cold). S3 lifecycle policies move old media to cheaper tiers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Egress</td>
                        <td>500M x 20 photos x 500KB</td>
                        <td><code>~5 PB/day</code></td>
                        <td>Single origin server impossible. CDN is not optional — it is required by physics.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feed Cache Size</td>
                        <td>500M users x 200 post IDs x 16B</td>
                        <td><code>~1.6 TB</code></td>
                        <td>Fits in a Redis cluster (10-20 nodes with 128GB each). Validates the caching strategy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Read-Heavy System</strong>
                    The read-to-write ratio is approximately <strong>50:1</strong>. This single number
                    drives the most important architectural decision: <strong>pre-compute and cache feeds</strong>
                    rather than computing them on every read. If the ratio were 1:1 (like a logging system),
                    we would design entirely differently — optimizing for write throughput instead.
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
                      title: 'Why a CDN?',
                      desc: 'Constraint: 5PB/day egress, users on every continent, <200ms latency requirement. A single origin serving 5PB/day would need ~460 Gbps sustained bandwidth — impossible for one data center. A CDN caches media at 400+ edge locations worldwide. When a user in Tokyo requests an image, it is served from a Tokyo edge server (5ms) instead of from a US origin (150ms). The CDN absorbs 95%+ of media traffic, reducing origin load to manageable levels.',
                    },
                    {
                      title: 'Why a Load Balancer?',
                      desc: 'Constraint: 58K+ QPS cannot be handled by a single server (typical server handles 5-10K QPS). A load balancer distributes requests across N servers, providing both capacity (N x single-server throughput) and availability (if one server dies, traffic routes to others). We use L7 (application-layer) balancing because we need to route based on URL path: /api/v1/feed goes to Feed Service, /api/v1/posts goes to Post Service.',
                    },
                    {
                      title: 'Why an API Gateway?',
                      desc: 'Constraint: Multiple microservices, each with its own auth logic and rate limits, would duplicate cross-cutting concerns. The API Gateway centralizes authentication (verify JWT once, not in every service), rate limiting (prevent abuse before requests reach services), and request routing. Without it, every microservice would need to independently validate tokens, implement rate limiting, and handle SSL termination — a maintenance nightmare.',
                    },
                    {
                      title: 'Why Microservices (not a Monolith)?',
                      desc: 'Constraint: Feed generation needs 1000 instances, media processing needs GPU instances, user auth needs 50 instances. In a monolith, scaling feed generation means deploying 1000 copies of the entire app — including the user auth code that does not need scaling. This wastes compute resources. Microservices let us scale each component independently, deploy independently (updating Feed Service does not risk breaking Media Service), and use different technology stacks per service (Python ML model for feed ranking, Go for media processing).',
                    },
                    {
                      title: 'Why Kafka (Event Bus)?',
                      desc: 'Constraint: When a user posts a photo, 5+ downstream actions must happen (update feeds, send notifications, update search index, log analytics, process media). If the Post Service called each downstream service synchronously, a single slow or failing service would block the entire upload. Kafka decouples these: Post Service publishes one event, and each downstream service consumes it independently. If the Notification Service is slow, feed generation is unaffected. Kafka also provides durability — if a consumer crashes, events are retained and reprocessed.',
                    },
                    {
                      title: 'Why Redis for Feed Cache?',
                      desc: 'Constraint: 58K QPS for feed reads, <200ms latency. Even Cassandra (which handles high throughput) adds 5-10ms per query. With feed aggregation requiring multiple queries, total latency would exceed 200ms. Redis stores pre-computed feeds in memory with <1ms read latency. A Redis cluster with 20 nodes (128GB each) stores 2.5TB — enough for all 500M active users\' recent feeds. The trade-off is cost (RAM is 10x more expensive than SSD), but the latency requirement makes it non-negotiable.',
                    },
                    {
                      title: 'Why Cassandra for Posts (not PostgreSQL)?',
                      desc: 'Constraint: 100M writes/day, data must be distributed across regions, no single point of failure. PostgreSQL uses master-slave replication — writes go to one master. If the master fails, a failover takes 30-60 seconds (violating 99.99% SLA). Cassandra uses peer-to-peer replication — any node can accept writes, and data replicates automatically. Cassandra also supports tunable consistency (write to 2 of 3 replicas for a balance of speed and durability). The trade-off: no JOINs, no complex queries. But Instagram\'s access patterns are simple (get posts by user_id, ordered by timestamp), so this trade-off is acceptable.',
                    },
                    {
                      title: 'Why S3 for Media (not a Filesystem)?',
                      desc: 'Constraint: 200TB/day, 73PB/year, 11 nines durability required. No POSIX filesystem scales to petabytes with geographic replication. S3 is an object store designed for exactly this: unlimited capacity, automatic replication across availability zones, lifecycle policies to move old data to cheaper tiers (Glacier), and native integration with CDN (CloudFront). It is also cheaper than block storage (EBS) by 5-10x per GB.',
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
                    Notice that we did not start with "let's use Kafka" or "let's use Redis." We started
                    with constraints (latency, throughput, availability) and derived the technology choices.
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
                  Now that we have justified every component, let's see how they connect. The system
                  follows a <TechTooltip techId="microservices">microservices architecture</TechTooltip>{' '}
                  organized into layers. Each layer has a specific responsibility, and data flows
                  top-to-bottom for writes and bottom-to-top for reads.
                </p>

                <HighLevelArchitecture />

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Mobile apps (iOS, Android) and web application. Communicates with backend via REST APIs and WebSocket for real-time updates. Why REST over GraphQL? Instagram\'s data shapes are well-defined and stable. GraphQL shines when clients need flexible queries over complex data graphs; here, the feed endpoint always returns the same structure. REST is simpler to cache at the CDN and API Gateway level.',
                    },
                    {
                      title: 'Edge Layer (CDN + Load Balancer + API Gateway)',
                      desc: 'Three components work together: CDN intercepts media requests and serves them from cache (95%+ hit rate). Load Balancer distributes API traffic across service instances. API Gateway handles auth, rate limiting, and routing. Why three separate components instead of one? Separation of concerns — the CDN is a third-party service (CloudFront), the LB is infrastructure (ALB), and the API Gateway is application logic. They evolve independently.',
                    },
                    {
                      title: 'Service Layer (5 Microservices)',
                      desc: 'Each service owns a bounded context (Domain-Driven Design): User Service (profiles, auth, follows), Post Service (CRUD for posts), Feed Service (feed generation and serving), Media Service (upload processing, thumbnail generation), Notification Service (push notifications, in-app alerts). Why 5 services and not 15? We follow the "right size" principle: split when scaling needs diverge, but don\'t split prematurely. These 5 have clearly different scaling profiles.',
                    },
                    {
                      title: 'Infrastructure Layer (Kafka + Redis)',
                      desc: 'Kafka provides asynchronous communication between services. Redis provides the caching layer. Why are these separate from the service layer? Because they are shared infrastructure — multiple services produce to and consume from Kafka, and multiple services read from Redis. They are cross-cutting concerns, not owned by any single service.',
                    },
                    {
                      title: 'Data Layer (PostgreSQL, Cassandra, S3, Elasticsearch)',
                      desc: 'Polyglot persistence — each data store is chosen for its specific access pattern. PostgreSQL for ACID-compliant user data, Cassandra for high-throughput post/feed writes, S3 for media blobs, Elasticsearch for search. Why not one database for everything? Because no single database excels at all access patterns. PostgreSQL is excellent for complex user queries but cannot handle 200TB/day of media. S3 stores media perfectly but cannot perform SQL queries.',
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

          {/* ============ DATABASE DESIGN ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Design
                </h2>
                <p>
                  The database design uses a <strong>polyglot persistence strategy</strong>. This is not
                  a buzzword — it is a direct consequence of having access patterns that no single database
                  can serve well. Let's trace the reasoning for each choice.
                </p>

                <DatabaseSchema />

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Database Choice Rationale: The "Why" Behind Each Decision
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Database</th>
                        <th>Access Pattern</th>
                        <th>Why This Database?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Users</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Read by ID, email lookup, username search</td>
                        <td>User data requires strong consistency (if someone changes their password, the old one must be immediately invalid). ACID transactions protect against race conditions in profile updates. The dataset is relatively small (~2B rows) and fits in a sharded PostgreSQL cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Posts</td>
                        <td><code>Cassandra</code></td>
                        <td>Write-heavy, read by user_id + time range</td>
                        <td>100M writes/day. Access pattern is always "get posts by user X, sorted by time" — a perfect fit for Cassandra's partition key (user_id) + clustering key (timestamp) model. No JOINs needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feed</td>
                        <td><code>Cassandra + Redis</code></td>
                        <td>Write: fan-out inserts. Read: sequential scan of user's feed</td>
                        <td>Redis serves the hot path (recent feed, &lt;1ms). Cassandra persists the full feed history. If Redis evicts data (memory pressure), Cassandra is the fallback. This two-tier approach balances cost and performance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Media</td>
                        <td><code>AWS S3</code></td>
                        <td>Write once, read many, never update</td>
                        <td>Media is immutable — once uploaded, a photo is never modified. S3 is an append-only object store optimized for exactly this pattern. 11 nines durability means losing a photo is a once-in-a-universe event.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Followers</td>
                        <td><code>Cassandra</code></td>
                        <td>"Who does X follow?" and "Who follows X?" — two separate denormalized tables</td>
                        <td>The social graph requires two access patterns, so we store two copies of the data (following_by_user and followers_of_user). This denormalization is the standard NoSQL pattern — storage is cheap, latency is not.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search, autocomplete, fuzzy matching</td>
                        <td>Relational databases use B-tree indexes — good for exact matches, terrible for "find usernames starting with 'joh'." Elasticsearch uses inverted indexes and tokenizers designed for text search. It is a secondary index, not the source of truth.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sharding Strategy & Why</strong>
                    <br />
                    Posts in <TechTooltip techId="cassandra">Cassandra</TechTooltip> are partitioned by{' '}
                    <code>user_id</code>. Why? Because the access pattern is always "get posts BY this user."
                    Partitioning by user_id co-locates all of a user's posts on the same node, making
                    the query a single-partition read (fast). If we partitioned by post_id, fetching a
                    user's posts would require scanning every partition (slow).
                    <br /><br />
                    For followers, we use <TechTooltip techId="database-sharding">hash-based sharding</TechTooltip>{' '}
                    with <TechTooltip techId="consistent-hashing">consistent hashing</TechTooltip>. Why hash-based
                    instead of range-based? Because celebrity users (1M+ followers) would create hotspots in
                    range-based sharding — one shard would hold all of @cristiano's followers while others sit idle.
                    Hash-based distributes evenly.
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
                  The API is the contract between client and server. Design decisions here affect
                  every mobile and web developer on the team. We use <strong>RESTful conventions</strong> with
                  JWT authentication. Every endpoint is versioned (<code>/api/v1/</code>) to allow
                  backward-compatible evolution.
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
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/posts</code></td>
                        <td>Create a new post</td>
                        <td>Returns pre-signed S3 URL. Client uploads media directly to S3, then confirms with post metadata. This avoids proxying large files through app servers.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/feed</code></td>
                        <td>Fetch personalized feed</td>
                        <td>Uses cursor-based pagination. Returns post IDs from Redis, then hydrates with full post data. Cursor encodes (timestamp, post_id) for deterministic ordering.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/posts/:id/like</code></td>
                        <td>Like a post</td>
                        <td>Idempotent — liking twice is a no-op. Uses Redis for real-time count + async write to Cassandra for persistence. Eventual consistency is acceptable here.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/users/:id/follow</code></td>
                        <td>Follow a user</td>
                        <td>Writes to both following_by_user and followers_of_user tables atomically. Triggers async feed backfill — the new followee's recent posts are injected into the follower's feed.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/users/:id</code></td>
                        <td>Get user profile</td>
                        <td>Includes follower/following counts. These are pre-computed counters (denormalized), not COUNT(*) queries. Real-time counting over billions of rows would be too slow.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/search?q=...</code></td>
                        <td>Search users and hashtags</td>
                        <td>Routed to Elasticsearch. Returns ranked results with type-ahead support. Search index is eventually consistent — new users appear in search within seconds, not instantly.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Feed API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "feed": [
    {
      "post_id": "p_abc123",
      "user": {
        "user_id": "u_xyz789",
        "username": "john_doe",
        "profile_pic_url": "https://cdn.instagram.com/profiles/u_xyz789.jpg"
      },
      "media": [
        {
          "media_url": "https://cdn.instagram.com/media/p_abc123_1.jpg",
          "media_type": "IMAGE",
          "width": 1080,
          "height": 1350
        }
      ],
      "caption": "Beautiful sunset! #travel #photography",
      "like_count": 1523,
      "comment_count": 48,
      "created_at": "2026-02-15T18:30:00Z",
      "has_liked": false
    }
  ],
  "next_cursor": "eyJsYXN0X3Bvc3RfaWQiOiJwX2FiYzEyMyJ9",
  "has_more": true
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Cursor-Based Pagination (Not Offset)</strong>
                    <br />
                    With offset pagination (<code>?page=5&limit=20</code>), the database must scan and skip
                    the first 80 rows to return rows 81-100. At page 10,000, it skips 200,000 rows — extremely
                    slow. Worse, if new posts are inserted while a user is paginating, items shift and the user
                    sees duplicates or misses posts.
                    <br /><br />
                    Cursor pagination (<code>?cursor=eyJ...&limit=20</code>) encodes the last seen post's
                    timestamp and ID. The query becomes <code>WHERE timestamp &lt; cursor_timestamp</code> —
                    a constant-time indexed lookup regardless of page depth. No items are skipped or duplicated.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEED GENERATION ============ */}
          <section id="feed">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📰</span>
                  Feed Generation
                </h2>
                <p>
                  The news feed is the hardest problem in Instagram's design. Here we explain not just
                  <em> what</em> the solution is, but <strong>how we arrive at it by eliminating alternatives</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Naive Approach (and Why It Fails)
                </h3>
                <p>
                  The simplest approach: when a user opens their feed, query the database for all users they
                  follow, then fetch each user's recent posts, merge them, sort by timestamp, and return the top N.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Naive feed query (DO NOT USE AT SCALE)
SELECT p.* FROM posts p
JOIN followers f ON p.user_id = f.followee_id
WHERE f.follower_id = :current_user_id
ORDER BY p.created_at DESC
LIMIT 20;`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why this fails at scale:</strong> If a user follows 500 people and each posted 10 times
                  recently, this query scans 5,000 rows, sorts them, and returns 20. Now multiply by 58,000 QPS.
                  The database would need to perform 290 million row scans per second. No relational database
                  can handle this. Even with denormalization, the fan-out-on-read cost is too high for the hot path.
                </p>

                <FeedGenerationDiagram />

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Arriving at the Hybrid Approach
                </h3>
                <p>
                  We evaluate three strategies and derive the hybrid approach through elimination:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Option A: Pure Fan-out on Write (Push)',
                      desc: 'When user A posts, immediately write a reference to that post into every follower\'s feed list. Reading a feed = read one user\'s pre-built list. Pros: Read is O(1) — just fetch the list. Cons: If @cristiano (600M followers) posts, we need to write to 600 million feed lists. At 1ms per write, that takes 7 days. Unacceptable.',
                    },
                    {
                      title: 'Option B: Pure Fan-out on Read (Pull)',
                      desc: 'When user B opens their feed, query all followees\' recent posts in real time. Pros: Posting is O(1) — just save the post. Cons: Reading requires querying N followees\' posts and merging. For a user following 500 people, that is 500 queries per feed load x 58K QPS = 29 million DB queries/second. Unacceptable.',
                    },
                    {
                      title: 'Option C: Hybrid (What We Use)',
                      desc: 'Classify users: regular users (<10K followers) use push, celebrities (>10K followers) use pull. When a regular user posts, fan-out to all followers\' feeds (fast, small fan-out). When a celebrity posts, do NOT fan-out. Instead, when a follower opens their feed, merge their pre-built feed (from push) with the latest posts from celebrities they follow (on-demand pull). This caps the maximum fan-out at 10K writes per post while keeping read latency low.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 2 ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: i === 2 ? '0.7rem' : '0.85rem',
                        }}>
                          {i === 2 ? '✓' : '✗'}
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

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why 10K as the Threshold?</strong>
                    <br />
                    It's a cost-latency trade-off. Fan-out of 10K writes per post takes ~10 seconds asynchronously
                    via Kafka — acceptable. Fan-out of 1M would take ~17 minutes. Meanwhile, pulling from 5-10
                    celebrity feeds on read adds only ~5ms of latency (from Redis). The threshold is tuned so that
                    the marginal cost of one more push write equals the marginal cost of one more pull read.
                    Instagram engineers have reported this threshold is approximately 10K-50K.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Feed Ranking: Why Not Chronological?
                </h3>
                <p>
                  Instagram switched from chronological to ranked feeds in 2016. The reason:
                  users following 500+ accounts were missing 70% of posts. A chronological feed shows
                  whatever was posted most recently, even if the user doesn't care about it. Ranked feeds
                  prioritize content the user is likely to engage with, increasing time-on-platform by 20%+.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Signal</th>
                        <th>Weight</th>
                        <th>Why This Signal Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Interest</td>
                        <td>High</td>
                        <td>ML model predicts P(engagement) based on past behavior with similar content type, author, and hashtags</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recency</td>
                        <td>High</td>
                        <td>Exponential time decay — a post from 1 hour ago scores 10x higher than one from 24 hours ago</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relationship</td>
                        <td>High</td>
                        <td>Users who you DM, comment on, or are tagged with are prioritized. Social proximity predicts interest.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Engagement Rate</td>
                        <td>Medium</td>
                        <td>Posts with high likes/comments relative to impressions surface higher. Acts as a quality signal.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MEDIA STORAGE ============ */}
          <section id="media">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖼️</span>
                  Media Storage & Delivery
                </h2>
                <p>
                  Media is 99% of Instagram's storage footprint. The design decisions here directly
                  impact cost (the largest line item) and user experience (load times).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Pre-signed URLs (and Not Direct Upload)?
                </h3>
                <p>
                  A common mistake in interviews is routing media through application servers:
                  Client → App Server → S3. This forces every byte of every photo to pass through
                  your app servers, consuming bandwidth and CPU for what is essentially a pass-through
                  operation. At 200TB/day, you would need thousands of app servers just to proxy files.
                </p>
                <p>
                  Instead, we use <strong>pre-signed URLs</strong>: the app server generates a time-limited,
                  authenticated URL that allows the client to upload directly to{' '}
                  <TechTooltip techId="aws-s3">S3</TechTooltip>. The app server only handles the
                  lightweight metadata (caption, location) — a few KB instead of several MB.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Upload Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Client Requests Upload Token',
                      desc: 'Client sends post metadata (caption, hashtags) to Post Service. Post Service validates, generates a unique media_id, and requests a pre-signed S3 URL from Media Service. Returns URL to client. Total payload: ~1KB.',
                    },
                    {
                      title: 'Direct-to-S3 Upload',
                      desc: 'Client uploads the image directly to S3 using the pre-signed URL. The upload bypasses all application servers. S3 handles the heavy lifting: chunked upload, retry, checksum verification. Time: 1-5 seconds depending on file size and network.',
                    },
                    {
                      title: 'Async Image Processing',
                      desc: 'S3 event notification triggers the media processing pipeline. A dedicated service (or Lambda) generates 5 resolutions, strips EXIF metadata (GPS location, device info for privacy), applies content moderation (NSFW detection via ML). All versions stored back in S3.',
                    },
                    {
                      title: 'Post Finalization',
                      desc: 'Once processing completes, a Kafka event confirms the post is ready. Post Service updates the post status from "processing" to "published." Feed fan-out begins. The client is notified via WebSocket or polling.',
                    },
                    {
                      title: 'CDN Population',
                      desc: <>On first access, <TechTooltip techId="cdn">CDN</TechTooltip> fetches from S3 origin and caches at the edge. Subsequent requests served from cache. Cache-Control headers set to max-age=31536000 (1 year) because media URLs are content-addressed (the URL contains a hash of the content — if the content changes, the URL changes).</>,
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
                  Why Multiple Resolutions?
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Version</th>
                        <th>Resolution</th>
                        <th>Size</th>
                        <th>Why This Resolution Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thumbnail</td>
                        <td>150x150</td>
                        <td>~15 KB</td>
                        <td>Profile grid shows 3 columns. Loading full-size images for a grid of 30+ would waste 60MB. Thumbnails load the grid in &lt;500ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small</td>
                        <td>320px</td>
                        <td>~50 KB</td>
                        <td>Notification previews and DM thumbnails. Users see hundreds of notifications; each must be tiny.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium</td>
                        <td>640px</td>
                        <td>~150 KB</td>
                        <td>Feed on low-bandwidth connections (3G, emerging markets). Instagram's growth markets are often bandwidth-constrained.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large</td>
                        <td>1080px</td>
                        <td>~500 KB</td>
                        <td>Feed on WiFi/LTE. Most common resolution served. Matches iPhone screen width exactly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Original</td>
                        <td>Full</td>
                        <td>~2 MB</td>
                        <td>Only served on pinch-to-zoom. Never pre-loaded. Stored in S3 Infrequent Access tier after 30 days (70% cost reduction).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Cost Impact</strong>
                    Serving the medium (150KB) resolution instead of the original (2MB) reduces bandwidth
                    by 13x. At 5PB/day egress, this saves approximately $500K/day in CDN costs alone.
                    Bandwidth optimization is not a nice-to-have — it is a business-critical decision.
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
                      icon: '⚖️',
                      title: 'Horizontal Scaling',
                      desc: 'Each microservice runs on multiple instances behind a load balancer. Auto-scaling policies add instances when CPU > 70% or request queue depth > 100. Why not vertical scaling? Because a single machine tops out at ~128 cores and 2TB RAM. Our Feed Service alone needs distributed memory (Redis cluster) exceeding any single server.',
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-Tier Caching',
                      desc: <>L1: Client-side cache (device memory). L2: <TechTooltip techId="cdn">CDN</TechTooltip> edge cache. L3: <TechTooltip techId="redis">Redis</TechTooltip> application cache. L4: Database buffer pool. Each tier absorbs 90%+ of requests that miss the previous tier. By L4, only ~0.01% of original requests reach the actual database.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Database Sharding',
                      desc: <><TechTooltip techId="database-sharding">Sharding</TechTooltip> by user_id with <TechTooltip techId="consistent-hashing">consistent hashing</TechTooltip>. Why consistent hashing? When we add a new shard (server), only 1/N of the data needs to move (where N = number of shards). With simple modulo hashing, adding a server would require reshuffling almost all data — a multi-hour migration during which the system is degraded.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Async Everything',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples writes from downstream processing. The user sees "posted!" after ~500ms (metadata saved + S3 upload started). Feed fan-out, notifications, analytics, and search indexing happen in the background over the next 1-30 seconds. The user does not wait for any of this.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region',
                      desc: 'Active-active data centers in US-East, EU-West, AP-Southeast. User requests route to nearest region via DNS-based routing (Route 53). Each region has full read capability. Writes to user data replicate cross-region within 1-2 seconds. Why active-active? Because 200M users are in Asia — they cannot tolerate 200ms+ latency to a US data center.',
                    },
                    {
                      icon: '📊',
                      title: 'Read Replicas',
                      desc: 'PostgreSQL primary handles writes. 5-10 read replicas handle read queries. At 50:1 read/write ratio, replicas absorb 98% of database traffic. Replication lag is typically <100ms — acceptable for user profiles (you don\'t need to see a bio change within 100ms). Cassandra does this natively with its peer-to-peer architecture.',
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

          {/* ============ DATA FLOW ============ */}
          <section id="dataflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Flow: End-to-End Request Lifecycle
                </h2>
                <p>
                  Let's trace a photo upload from the user's finger tap to the post appearing in a
                  follower's feed. Understanding this end-to-end flow demonstrates how all components
                  work together and where each technology earns its place.
                </p>

                <DataFlowDiagram />

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Detailed Upload Flow with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0ms: User Taps "Share"',
                      desc: 'Client sends POST /api/v1/posts with caption and media metadata. Request hits the load balancer, which routes to an API Gateway instance. Gateway validates JWT token (1ms), checks rate limit (1ms), and routes to Post Service.',
                    },
                    {
                      title: 'T+50ms: Pre-signed URL Generated',
                      desc: <>Post Service generates a unique post_id (Snowflake ID), calls Media Service to get a pre-signed <TechTooltip techId="aws-s3">S3</TechTooltip> URL, and returns both to the client. The post is saved with status="uploading" in Cassandra.</>,
                    },
                    {
                      title: 'T+100ms-3s: Direct S3 Upload',
                      desc: 'Client uploads the image directly to S3. Upload time depends on file size and network speed. S3 returns 200 OK with ETag (content hash). Client sends confirmation to Post Service with the ETag.',
                    },
                    {
                      title: 'T+3s: Post Status → "processing"',
                      desc: 'S3 triggers an event notification. The media processing service picks it up from an SQS queue. It generates 5 resolutions, runs NSFW detection, strips EXIF data. Takes 2-5 seconds.',
                    },
                    {
                      title: 'T+5-8s: Post Status → "published"',
                      desc: <>Processing complete. Post Service updates status to "published." A PostCreated event is published to <TechTooltip techId="kafka">Kafka</TechTooltip>. The client is notified via WebSocket that the post is live.</>,
                    },
                    {
                      title: 'T+8-15s: Feed Fan-out',
                      desc: <>Feed Service consumes the Kafka event. Looks up poster's followers in Cassandra. For each follower (up to 10K), writes the post_id to their feed list in <TechTooltip techId="redis">Redis</TechTooltip> (LPUSH to a sorted list, capped at 200 entries) and Cassandra (persistent storage).</>,
                    },
                    {
                      title: 'T+8-12s: Notifications Dispatched',
                      desc: 'Notification Service consumes the same Kafka event (independent consumer group). Checks each follower\'s notification preferences. Sends push notifications via APNs (iOS) and FCM (Android). Notifications are batched to avoid thundering herd.',
                    },
                    {
                      title: 'T+15s+: Follower Opens Feed',
                      desc: <>Follower's GET /api/v1/feed hits Feed Service. Service reads from Redis (pre-built feed list, &lt;1ms). If the follower follows any celebrities, their latest posts are pulled on-demand and merged. Result is ranked by the ML model and returned. Total time: ~50ms.</>,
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Exhaustion</td>
                        <td>Feed cache grows beyond cluster capacity during viral events</td>
                        <td>LRU eviction policy + fallback to Cassandra. Feed lists capped at 200 entries per user.</td>
                        <td>Feed reads fall through to Cassandra (5-10x slower, but functional). Graceful degradation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Feed fan-out consumers can't keep up during traffic spikes (e.g., World Cup)</td>
                        <td>Auto-scale consumer instances. Increase partition count for parallelism. Kafka retains messages for 7 days — no data loss.</td>
                        <td>Feed updates are delayed by minutes instead of seconds. Users see "stale" feeds temporarily.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Partition in Cassandra</td>
                        <td>Celebrity user's partition receives disproportionate reads (e.g., everyone viewing @taylorswift's profile)</td>
                        <td>Read-through Redis cache in front of Cassandra. Celebrity profiles are cached with 60s TTL. Cache absorbs 99%+ of reads.</td>
                        <td>Single Cassandra node overwhelmed, increasing latency for all data on that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Rate Limiting</td>
                        <td>S3 has per-prefix rate limits (5,500 GET/s, 3,500 PUT/s per prefix)</td>
                        <td>Randomized key prefixes (e.g., hash-based prefixes like a1b2/media_id.jpg instead of user_id/media_id.jpg). Distributes requests across S3 partitions.</td>
                        <td>Upload failures (HTTP 503) during traffic spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thundering Herd on CDN Miss</td>
                        <td>New viral post: 1M users request the same image simultaneously before CDN caches it</td>
                        <td>Request coalescing at CDN edge. Only one request goes to origin; all others wait for the result. CloudFront supports this natively.</td>
                        <td>S3 origin overwhelmed by 1M simultaneous requests for the same object.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database Connection Pool</td>
                        <td>Microservices opening too many connections to PostgreSQL (max_connections limit)</td>
                        <td>Connection pooling with PgBouncer. Each service gets a fixed pool size. Read replicas reduce primary connection count.</td>
                        <td>"Too many connections" errors → auth failures → users can't log in.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you've built real systems. Say: "The
                    biggest risk in this design is Kafka consumer lag during traffic spikes. Here's how I'd
                    mitigate it..." This instantly signals senior-level thinking.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency</td>
                        <td>10x higher throughput, simpler multi-region replication</td>
                        <td>Posts appear in feeds 1-15s after posting, not instantly</td>
                        <td>Users don't notice a 5-second delay. They DO notice if the app is slow or down. Availability &gt; instant consistency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid fan-out</td>
                        <td>Bounded write amplification, fast reads for all users</td>
                        <td>Implementation complexity, two code paths to maintain</td>
                        <td>Without it, either celebrities break the system (pure push) or all users have slow feeds (pure pull). The complexity is unavoidable at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra over PostgreSQL for posts</td>
                        <td>Linear horizontal scaling, no single point of failure, excellent write throughput</td>
                        <td>No JOINs, no ACID transactions across partitions, limited query flexibility</td>
                        <td>Instagram's post queries are always by user_id + time range. We never need JOIN posts with comments in a single query. The access pattern fits Cassandra perfectly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-signed S3 URLs</td>
                        <td>App servers handle 0 bytes of media traffic, massive bandwidth savings</td>
                        <td>Extra round trip (get URL → upload), client must handle S3 upload errors</td>
                        <td>At 200TB/day, proxying through app servers would require 2,000+ proxy instances. The extra round trip adds ~50ms — imperceptible to users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td>Independent scaling, deployment, and team ownership</td>
                        <td>Network latency between services, distributed tracing complexity, eventual consistency</td>
                        <td>Instagram has 1000+ engineers. A monolith would mean 1000 people deploying to one codebase with 100+ deployments/day. Merge conflicts alone would halt development.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Denormalized data (followers stored twice)</td>
                        <td>O(1) lookups for both "who do I follow" and "who follows me"</td>
                        <td>2x storage, must keep both copies in sync</td>
                        <td>Storage is cheap ($0.023/GB/month on S3). A JOIN across a billion-row table is not. At this scale, we always trade storage for latency.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    Instagram is an <strong>AP system</strong> (Availability + Partition Tolerance). During a
                    network partition between US and EU data centers, both regions continue serving requests
                    (availability), but a post created in the US may not appear in EU feeds for several minutes
                    (consistency is sacrificed). This is the correct trade-off: a user in Paris seeing a 2-minute-old
                    feed is acceptable. The app being unavailable is not.
                    <br /><br />
                    Exception: User authentication uses PostgreSQL with synchronous replication — this is a
                    <strong> CP subsystem</strong> within an AP system. We cannot let a user log in with an old
                    password or bypass 2FA due to replication lag.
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
                  <li><span>1.</span>"Scaling Instagram Infrastructure" - Instagram Engineering Blog (Meta)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 5-6 on replication and partitioning</li>
                  <li><span>3.</span>"System Design Interview Vol. 1" by Alex Xu — Chapter 11: Design a News Feed System</li>
                  <li><span>4.</span>"Instagram Architecture: 14 Million Users, Terabytes of Photos" - High Scalability</li>
                  <li><span>5.</span>"What Powers Instagram" - Instagram Engineering (Dozens of Technologies)</li>
                  <li><span>6.</span>"Dynamo: Amazon's Highly Available Key-value Store" - Amazon (consistent hashing, eventual consistency)</li>
                  <li><span>7.</span>"Building Microservices" by Sam Newman (O'Reilly) — Service decomposition patterns</li>
                  <li><span>8.</span>"Cassandra: The Definitive Guide" by Jeff Carpenter & Eben Hewitt — Data modeling for wide-column stores</li>
                  <li><span>9.</span>"The Log: What every software engineer should know" by Jay Kreps (LinkedIn/Kafka) — Why event streaming matters</li>
                  <li><span>10.</span>"TAO: Facebook's Distributed Data Store for the Social Graph" — How Meta stores social graph data</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'cdn', name: 'CDN', icon: '🌐' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
                    { id: 'database-sharding', name: 'DB Sharding', icon: '🔀' },
                    { id: 'consistent-hashing', name: 'Consistent Hashing', icon: '#️⃣' },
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

export default InstagramSystemDesign;
