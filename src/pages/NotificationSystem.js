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
  { id: 'multi-channel', label: 'Multi-Channel Delivery' },
  { id: 'template-engine', label: 'Template Engine' },
  { id: 'priority-routing', label: 'Priority & Routing' },
  { id: 'dedup-ratelimit', label: 'Dedup & Rate Limiting' },
  { id: 'delivery-tracking', label: 'Delivery Tracking' },
  { id: 'retry-failure', label: 'Retry & Failure Handling' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function NotificationSystem() {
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
            <span className="problem-detail__difficulty problem-detail__difficulty--medium">
              Medium
            </span>
            <h1 className="problem-detail__title">Design a Notification System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #43</span>
              <span className="problem-detail__meta-item">45 min read</span>
              <span className="problem-detail__meta-item">Meta, Google, Amazon, Uber, Twilio</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a scalable multi-channel notification delivery platform</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ notifications/day, 500M+ users, 5 delivery channels</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Multi-channel routing, deduplication, rate limiting, provider failover</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Redis, Cassandra, PostgreSQL, gRPC, Prometheus</span>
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
                  A notification system is the backbone of user engagement for any modern application. It is
                  the mechanism by which a platform communicates with its users across multiple channels:
                  push notifications, email, SMS, in-app messages, and webhooks. Companies like Meta, Google,
                  Amazon, and Uber send <strong>billions of notifications every day</strong>, and the
                  reliability of this system directly impacts user retention and revenue.
                </p>
                <p>
                  At first glance, sending a notification seems trivial: receive an event, format a message,
                  and call a provider API. But at scale, the problem becomes enormously complex. You must
                  handle <strong>multiple delivery channels</strong> with different latency characteristics,
                  respect <strong>user preferences</strong> (quiet hours, channel opt-outs, frequency caps),
                  prevent <strong>duplicate deliveries</strong>, gracefully handle <strong>provider failures</strong>,
                  and track delivery status across billions of messages per day.
                </p>
                <p>
                  Designing a notification system is one of the most popular system design interview questions
                  because it tests breadth across queuing, routing, templating, deduplication, rate limiting,
                  retry logic, and observability. It is a practical problem that every engineer can relate to.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Clarify scope early. A notification system can range from a simple email sender to a
                    full platform supporting push, SMS, email, in-app, and webhooks with templates,
                    personalization, A/B testing, and analytics. Ask your interviewer which channels
                    and features to prioritize.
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
                  System design is about <strong>deriving the architecture from constraints</strong>, not
                  memorizing component diagrams. Here is the mental model that leads us to each decision in
                  the notification system design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  A notification system, stripped to its essence, performs four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingestion:</strong> Accept notification requests from upstream services (order placed, friend request, payment failed).</li>
                  <li><strong>Processing:</strong> Determine what to send, to whom, and through which channel based on user preferences and business rules.</li>
                  <li><strong>Delivery:</strong> Route the notification to external providers (APNs, FCM, Twilio, SendGrid) and handle their responses.</li>
                  <li><strong>Tracking:</strong> Record delivery status (sent, delivered, opened, clicked, bounced) for analytics and debugging.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>pipeline nature</strong> of the system. Notifications
                  flow through a series of stages, each adding value: templating, preference filtering,
                  deduplication, rate limiting, channel routing, and delivery. This naturally maps to an
                  event-driven architecture with message queues between stages.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you say "this is fundamentally a pipeline problem, so I will use an event-driven
                    architecture with stages connected by message queues," the interviewer knows you
                    understand the problem structure, not just the solution.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of a notification system are equally difficult. We rank them to know where
                  to focus design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>10B notifications/day means 115K/second sustained. Provider APIs have rate limits, latency varies by channel (push is 200ms, email is 2s, SMS is 5s). Must handle backpressure without dropping messages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deduplication</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>In a distributed system with retries, the same notification can be processed multiple times. Sending a user the same "your order shipped" SMS three times destroys trust. Must guarantee exactly-once delivery semantics.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limiting</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Users should not receive 50 notifications in an hour. Different notification types have different frequency caps. Must track per-user, per-channel, per-type counts across a distributed system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Failover</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>If Twilio goes down, SMS must still be delivered via a backup provider. Failover must be automatic, fast (under 30 seconds), and must not cause duplicate sends.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Template Rendering</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Merging user data into message templates is computationally simple. The challenge is organizational (managing hundreds of templates across teams), not technical.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Delivery at scale and deduplication are the hardest problems.
                  An interviewer will spend most time probing how you handle exactly-once delivery semantics
                  and provider failover without message loss.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology choices. We calculate requirements and let them force
                  our decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>115K notifications/second</strong> — A single application server handles roughly
                    5K requests/second. We need 20-30 worker instances minimum, with auto-scaling for
                    peak loads (3-5x during events like Black Friday or election night).
                  </li>
                  <li>
                    <strong>5 delivery channels with different latencies</strong> — Push notifications target
                    under 500ms end-to-end, email targets under 30 seconds, SMS targets under 10 seconds. Each
                    channel needs independent worker pools to prevent a slow channel from blocking fast ones.
                  </li>
                  <li>
                    <strong>Dedup window of 10 billion messages/day</strong> — We need to check every
                    notification against recently sent ones. A hash set in memory requires roughly 80GB
                    (10B x 8 bytes per hash). This fits in a <TechTooltip techId="redis">Redis</TechTooltip> cluster
                    with TTL-based expiration.
                  </li>
                  <li>
                    <strong>Delivery tracking for analytics</strong> — 10B status records/day. This is a
                    write-heavy, time-series workload. <TechTooltip techId="cassandra">Cassandra</TechTooltip> or
                    a time-series database is the right fit, not a relational database.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Approach</strong>
                    Every technology choice answers "why this and not something simpler?" We use Kafka
                    instead of a simple task queue because we need message durability, replay capability,
                    and consumer group parallelism at 115K messages/second. A Redis-backed queue like
                    Sidekiq would work at 1K/s but would lose messages under memory pressure at our scale.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose the Architecture Pattern
                </h3>
                <p>
                  Given the pipeline nature and scale requirements, we evaluate three options:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Synchronous API</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Caller waits for delivery confirmation. If a provider takes 5 seconds (SMS), the calling service blocks for 5 seconds. At 115K/s, this requires massive connection pools and creates cascading failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Simple Task Queue</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Decouples ingestion from delivery, but lacks message ordering, replay, and multi-consumer support. If a consumer crashes mid-processing, the message is lost. No built-in backpressure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Pipeline</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Kafka provides durable, ordered, replayable message streams. Each pipeline stage (template, dedup, rate limit, route, deliver) is an independent consumer group. Stages scale independently. A failure in delivery does not block template rendering.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the pipeline stages: ingestion, processing, routing, delivery, tracking. Identify the data stores, caches, and external providers at each stage.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Focus on deduplication (how to guarantee exactly-once in a distributed system), rate limiting (distributed counters across worker instances), and provider failover (circuit breaker pattern).',
                    },
                    {
                      title: 'Database Schema and Access Patterns',
                      desc: 'Design schemas for notification metadata, user preferences, delivery logs, and templates. Each schema is driven by how data is queried, not how it is conceptually related.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the ingestion API (how upstream services submit notifications), the preference API (how users manage their settings), and the tracking API (how analytics queries delivery data).',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Does the Redis cluster have enough memory for dedup hashes? Can Kafka handle the throughput? Do the provider rate limits accommodate our traffic? Numbers catch wishful thinking.',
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
                    Many candidates immediately start listing provider names (APNs, FCM, Twilio, SendGrid)
                    without explaining the routing, deduplication, and failure handling logic between the
                    notification service and these providers. The providers are the easy part. The hard
                    part is everything that happens before the provider call.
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
                  Before designing the system, we define the functional and non-functional requirements.
                  In an interview, these requirements directly shape every downstream decision.
                  <strong> Requirements gathering is not a formality — it eliminates entire categories of solutions.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support 5 delivery channels: push (iOS/Android), email, SMS, in-app, webhook</li>
                      <li>Template engine with variable substitution and personalization</li>
                      <li>User preference management (opt-in/out per channel and notification type)</li>
                      <li>Priority levels: critical (immediate), high, medium, low (digest-eligible)</li>
                      <li>Deduplication to prevent duplicate notifications within a configurable window</li>
                      <li>Rate limiting per user, per channel, and per notification type</li>
                      <li>Delivery tracking with status updates (sent, delivered, opened, clicked, bounced)</li>
                      <li>Digest batching for low-priority notifications (e.g., daily summary emails)</li>
                      <li>Retry with exponential backoff for transient provider failures</li>
                      <li>Provider failover when a primary provider is degraded or down</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime for critical notifications)</li>
                      <li>Push notification latency under 500ms end-to-end (p99)</li>
                      <li>Email delivery within 30 seconds, SMS within 10 seconds</li>
                      <li>At-least-once delivery guarantee (no silent message loss)</li>
                      <li>Exactly-once delivery semantics via deduplication</li>
                      <li>Horizontal scalability to handle 10B+ notifications/day</li>
                      <li>Multi-region deployment for global user base</li>
                      <li>Graceful degradation under provider outages</li>
                      <li>Full observability: metrics, logs, and distributed tracing</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Drive the Design</strong>
                    <br />
                    <strong>"At-least-once delivery with deduplication for exactly-once semantics"</strong> — This
                    is the most consequential requirement. It means every notification must be persisted in a
                    durable queue (Kafka) before being acknowledged. If a worker crashes after sending but
                    before committing the offset, the message will be redelivered. The dedup cache prevents
                    the user from receiving it twice. Without this, we would either lose messages (unacceptable)
                    or spam users with duplicates (also unacceptable).
                    <br /><br />
                    <strong>"Push latency under 500ms p99"</strong> — This rules out batch processing for
                    critical notifications. Push must flow through a dedicated low-latency path, bypassing
                    the digest batching logic entirely.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    We focus on the core notification pipeline: ingestion, processing, multi-channel delivery,
                    and tracking. Advanced features like A/B testing on notification copy, ML-based send-time
                    optimization, and rich media notifications are noted but not designed in detail.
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
                  Back-of-the-envelope calculations are the mechanism by which we eliminate technology
                  options and validate that our design can handle the load. Each number below directly
                  constrains our architecture.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Notifications/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115K</div>
                    <div className="estimation-card__label">Notifications/sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5</div>
                    <div className="estimation-card__label">Delivery Channels</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Throughput</td>
                        <td>10B / 86,400s</td>
                        <td><code>~115,740/s</code></td>
                        <td>Single server handles ~5K/s. Need 25+ worker instances minimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Throughput</td>
                        <td>115K x 5 (peak factor)</td>
                        <td><code>~575K/s</code></td>
                        <td>Auto-scaling must handle 5x spikes. Kafka partitions must be pre-provisioned for peak.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push Notifications</td>
                        <td>40% of 10B</td>
                        <td><code>4B/day</code></td>
                        <td>APNs and FCM rate limits apply. Need connection pooling and batched sends.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Emails</td>
                        <td>25% of 10B</td>
                        <td><code>2.5B/day</code></td>
                        <td>IP warming required. Multiple sending IPs. Domain reputation management critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SMS Messages</td>
                        <td>10% of 10B</td>
                        <td><code>1B/day</code></td>
                        <td>Most expensive channel (~$0.01/SMS). Must aggressively rate-limit and use only for critical notifications.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedup Cache Size</td>
                        <td>10B x 16 bytes (notification hash) x 24h window</td>
                        <td><code>~160 GB</code></td>
                        <td>Fits in a Redis cluster (4 nodes x 64GB). TTL auto-expires old entries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery Log Storage</td>
                        <td>10B x 500 bytes x 365 days</td>
                        <td><code>~1.8 PB/year</code></td>
                        <td>Time-series data in Cassandra with TTL. Archive to S3 after 90 days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Throughput</td>
                        <td>575K/s peak x 1KB avg message</td>
                        <td><code>~575 MB/s</code></td>
                        <td>A single Kafka broker handles ~200 MB/s writes. Need 5+ broker cluster with replication.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Channel-Specific Latency Targets</strong>
                    Each channel has different latency expectations. Push must arrive in under 500ms because
                    users expect real-time alerts. Email within 30 seconds is acceptable because email is
                    inherently asynchronous. SMS within 10 seconds because it is often used for OTP/2FA.
                    These different SLAs mean each channel needs its own worker pool and cannot share a
                    single delivery queue.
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
                      title: 'Why Kafka as the Central Bus?',
                      desc: 'Constraint: 115K notifications/second with zero message loss and replay capability. A simple Redis queue (LPUSH/BRPOP) loses messages if the consumer crashes before acknowledging. RabbitMQ handles 50K msg/s per node but lacks built-in replay. Kafka provides durable, partitioned, replayable message streams. If a consumer crashes, it resumes from the last committed offset — no data loss. Kafka also supports multiple consumer groups: the delivery service, analytics pipeline, and audit log all consume the same stream independently.',
                    },
                    {
                      title: 'Why Separate Worker Pools per Channel?',
                      desc: 'Constraint: Push latency target is 500ms. Email target is 30s. SMS target is 10s. If push and email share workers, a slow SMTP connection (2 second handshake) blocks push delivery. With separate pools, push workers maintain persistent connections to APNs/FCM (sub-100ms), email workers manage SMTP connection pools, and SMS workers handle Twilio rate limits — all independently. A channel-specific outage affects only that channel, not the entire system.',
                    },
                    {
                      title: 'Why Redis for Deduplication?',
                      desc: 'Constraint: Every notification must be checked against 10B recent entries in under 1ms. A database lookup would take 5-50ms. Redis SET with TTL provides O(1) lookup in sub-millisecond time. The dedup key is a hash of (user_id + notification_type + content_hash + time_bucket). TTL automatically expires entries after the dedup window (1-24 hours depending on notification type). Total memory: ~160GB across a cluster.',
                    },
                    {
                      title: 'Why a Template Service?',
                      desc: 'Constraint: 200+ notification types across 5 channels, each with different formatting. Hardcoding messages in upstream services means every team formats notifications differently, creating an inconsistent user experience. A centralized template service stores templates with variables (like "Hello {"{"}user_name{"}"}, your order #{"{"}order_id{"}"} has shipped"). Upstream services send structured data; the template service renders the final message per channel. This also enables non-engineers to edit notification copy without code changes.',
                    },
                    {
                      title: 'Why a Preference Store?',
                      desc: 'Constraint: Users must control what notifications they receive, on which channels, and when. Without a preference store, every upstream service must independently check preferences before sending — duplicating logic and risking inconsistency. A centralized preference store (PostgreSQL with Redis cache) is queried once per notification. It holds per-user settings: channel opt-outs, quiet hours (no push between 10pm-8am), frequency caps (max 5 marketing emails/week), and notification type subscriptions.',
                    },
                    {
                      title: 'Why Cassandra for Delivery Logs?',
                      desc: 'Constraint: 10B delivery records/day, primarily written once and read for analytics queries by user_id or notification_id. This is a write-heavy, append-only, time-series workload. PostgreSQL would need aggressive sharding to handle this write volume. Cassandra natively distributes writes across nodes with linear scalability. Partition key is (user_id, date) so a query for "all notifications sent to user X today" is a single-partition read.',
                    },
                    {
                      title: 'Why gRPC Between Internal Services?',
                      desc: 'Constraint: The notification service calls the preference store, template service, and dedup cache on every notification. At 115K/s, HTTP/1.1 with JSON serialization adds ~2ms of overhead per call. gRPC uses HTTP/2 (multiplexed connections, no head-of-line blocking) and Protocol Buffers (binary serialization, 10x smaller than JSON). This reduces inter-service latency from 5ms to 0.5ms and cuts bandwidth by 80%.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for Observability?',
                      desc: 'Constraint: With 10B notifications/day across 5 channels and multiple providers, you need real-time visibility into delivery rates, latencies, error rates, and provider health. Prometheus scrapes metrics from every service instance every 15 seconds. Grafana dashboards show channel-specific delivery rates, provider error rates, queue depths, and p99 latencies. Alerts fire when delivery rate drops below expected baseline or error rate exceeds 1%.',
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
                    We did not start with "let us use Kafka and Redis." We started with constraints (latency,
                    throughput, durability, deduplication window) and derived the technology choices. In an
                    interview, the justification IS the answer. Listing technologies without explaining
                    why is a junior-level response.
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
                  The notification system follows an <strong>event-driven pipeline architecture</strong> where
                  notifications flow through a series of processing stages connected
                  by <TechTooltip techId="kafka">Kafka</TechTooltip> topics. Each stage is independently
                  scalable and can be upgraded or replaced without affecting other stages.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 680" style={{ width: '100%', maxWidth: 1100, minWidth: 800, display: 'block', margin: '0 auto' }}>
                    <defs>
                      <marker id="ns-arrow" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <linearGradient id="ns-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e3a5f" />
                        <stop offset="100%" stopColor="#1a2332" />
                      </linearGradient>
                      <linearGradient id="ns-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1a3a2a" />
                        <stop offset="100%" stopColor="#1a2332" />
                      </linearGradient>
                      <linearGradient id="ns-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2d1f5e" />
                        <stop offset="100%" stopColor="#1a2332" />
                      </linearGradient>
                      <linearGradient id="ns-grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3a2a1a" />
                        <stop offset="100%" stopColor="#1a2332" />
                      </linearGradient>
                      <linearGradient id="ns-grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3a1a1a" />
                        <stop offset="100%" stopColor="#1a2332" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Notification System - High-Level Architecture</text>

                    {/* Event Sources */}
                    <rect x="20" y="55" width="150" height="50" rx="8" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="95" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Event Sources</text>
                    <text x="95" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">Orders, Social, Auth...</text>

                    {/* Arrow to Kafka Ingestion */}
                    <line x1="170" y1="80" x2="220" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#ns-arrow)" />

                    {/* Kafka Ingestion Topic */}
                    <rect x="225" y="55" width="150" height="50" rx="8" fill="url(#ns-grad-orange)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="300" y="75" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Kafka</text>
                    <text x="300" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">notification.ingested</text>

                    {/* Arrow to Notification Service */}
                    <line x1="375" y1="80" x2="425" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#ns-arrow)" />

                    {/* Notification Service (main box) */}
                    <rect x="430" y="45" width="220" height="70" rx="10" fill="url(#ns-grad-green)" stroke="#10b981" strokeWidth="2" />
                    <text x="540" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Notification Service</text>
                    <text x="540" y="85" textAnchor="middle" fill="#94a3b8" fontSize="9">Template + Dedup + Rate Limit</text>
                    <text x="540" y="100" textAnchor="middle" fill="#94a3b8" fontSize="9">+ Preference Check</text>

                    {/* Arrow to Channel Router */}
                    <line x1="650" y1="80" x2="700" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#ns-arrow)" />

                    {/* Channel Router */}
                    <rect x="705" y="55" width="150" height="50" rx="8" fill="url(#ns-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="780" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Channel Router</text>
                    <text x="780" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9">Priority + Channel Select</text>

                    {/* Channel-specific delivery - fan out from router */}
                    {/* Push Provider */}
                    <line x1="855" y1="65" x2="920" y2="155" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#ns-arrow)" />
                    <rect x="920" y="140" width="145" height="40" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="992" y="157" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Push (APNs/FCM)</text>
                    <text x="992" y="170" textAnchor="middle" fill="#94a3b8" fontSize="8">Target: &lt;500ms</text>

                    {/* Email Provider */}
                    <line x1="855" y1="72" x2="920" y2="205" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#ns-arrow)" />
                    <rect x="920" y="190" width="145" height="40" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="992" y="207" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Email (SES/SendGrid)</text>
                    <text x="992" y="220" textAnchor="middle" fill="#94a3b8" fontSize="8">Target: &lt;30s</text>

                    {/* SMS Provider */}
                    <line x1="855" y1="80" x2="920" y2="255" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#ns-arrow)" />
                    <rect x="920" y="240" width="145" height="40" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="992" y="257" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">SMS (Twilio/Vonage)</text>
                    <text x="992" y="270" textAnchor="middle" fill="#94a3b8" fontSize="8">Target: &lt;10s</text>

                    {/* In-App */}
                    <line x1="855" y1="88" x2="920" y2="305" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#ns-arrow)" />
                    <rect x="920" y="290" width="145" height="40" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="992" y="307" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">In-App (WebSocket)</text>
                    <text x="992" y="320" textAnchor="middle" fill="#94a3b8" fontSize="8">Target: &lt;200ms</text>

                    {/* Webhook */}
                    <line x1="855" y1="95" x2="920" y2="355" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#ns-arrow)" />
                    <rect x="920" y="340" width="145" height="40" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="992" y="357" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Webhook (HTTP)</text>
                    <text x="992" y="370" textAnchor="middle" fill="#94a3b8" fontSize="8">Target: &lt;5s</text>

                    {/* Supporting services below main pipeline */}

                    {/* Template Engine */}
                    <rect x="380" y="160" width="130" height="45" rx="6" fill="url(#ns-grad-purple)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="445" y="180" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Template Engine</text>
                    <text x="445" y="195" textAnchor="middle" fill="#94a3b8" fontSize="8">200+ templates, i18n</text>
                    <line x1="490" y1="160" x2="510" y2="115" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Preference Store */}
                    <rect x="530" y="160" width="130" height="45" rx="6" fill="url(#ns-grad-green)" stroke="#10b981" strokeWidth="1" />
                    <text x="595" y="180" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Preference Store</text>
                    <text x="595" y="195" textAnchor="middle" fill="#94a3b8" fontSize="8">PostgreSQL + Redis</text>
                    <line x1="580" y1="160" x2="560" y2="115" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Dedup Cache */}
                    <rect x="380" y="230" width="130" height="45" rx="6" fill="url(#ns-grad-red)" stroke="#ef4444" strokeWidth="1" />
                    <text x="445" y="250" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Dedup Cache</text>
                    <text x="445" y="265" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis - 160GB cluster</text>
                    <line x1="445" y1="230" x2="470" y2="115" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Rate Limiter */}
                    <rect x="530" y="230" width="130" height="45" rx="6" fill="url(#ns-grad-orange)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="595" y="250" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Rate Limiter</text>
                    <text x="595" y="265" textAnchor="middle" fill="#94a3b8" fontSize="8">Redis sliding window</text>
                    <line x1="595" y1="230" x2="575" y2="115" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Delivery Tracker */}
                    <rect x="705" y="420" width="150" height="50" rx="8" fill="url(#ns-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="780" y="440" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Delivery Tracker</text>
                    <text x="780" y="457" textAnchor="middle" fill="#94a3b8" fontSize="9">Status callbacks + logs</text>

                    {/* Arrows from providers to delivery tracker */}
                    <line x1="992" y1="180" x2="855" y2="430" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#ns-arrow)" />
                    <line x1="992" y1="230" x2="855" y2="435" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="992" y1="280" x2="855" y2="440" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="992" y1="330" x2="855" y2="445" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="992" y1="380" x2="855" y2="450" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />

                    {/* DLQ */}
                    <rect x="705" y="500" width="150" height="45" rx="6" fill="url(#ns-grad-red)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="780" y="518" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Dead Letter Queue</text>
                    <text x="780" y="533" textAnchor="middle" fill="#94a3b8" fontSize="8">Failed after max retries</text>
                    <line x1="780" y1="470" x2="780" y2="500" stroke="#ef4444" strokeWidth="1" markerEnd="url(#ns-arrow)" />

                    {/* Data stores at bottom */}
                    <rect x="20" y="400" width="120" height="45" rx="6" fill="url(#ns-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="80" y="418" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="80" y="433" textAnchor="middle" fill="#94a3b8" fontSize="8">Users, Preferences</text>

                    <rect x="160" y="400" width="120" height="45" rx="6" fill="url(#ns-grad-orange)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="220" y="418" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Cassandra</text>
                    <text x="220" y="433" textAnchor="middle" fill="#94a3b8" fontSize="8">Delivery Logs</text>

                    <rect x="300" y="400" width="120" height="45" rx="6" fill="url(#ns-grad-red)" stroke="#ef4444" strokeWidth="1" />
                    <text x="360" y="418" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Redis Cluster</text>
                    <text x="360" y="433" textAnchor="middle" fill="#94a3b8" fontSize="8">Dedup, Rate Limit, Cache</text>

                    <rect x="440" y="400" width="120" height="45" rx="6" fill="url(#ns-grad-purple)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="500" y="418" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Elasticsearch</text>
                    <text x="500" y="433" textAnchor="middle" fill="#94a3b8" fontSize="8">Notification Search</text>

                    {/* Observability */}
                    <rect x="20" y="500" width="280" height="40" rx="6" fill="url(#ns-grad-green)" stroke="#10b981" strokeWidth="1" />
                    <text x="160" y="518" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Prometheus + Grafana</text>
                    <text x="160" y="532" textAnchor="middle" fill="#94a3b8" fontSize="8">Metrics, Dashboards, Alerts</text>

                    {/* Digest Batcher */}
                    <rect x="20" y="300" width="150" height="50" rx="8" fill="url(#ns-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="95" y="320" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Digest Batcher</text>
                    <text x="95" y="337" textAnchor="middle" fill="#94a3b8" fontSize="9">Hourly/daily batching</text>
                    <line x1="170" y1="315" x2="300" y2="92" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Legend */}
                    <rect x="20" y="580" width="500" height="80" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                    <text x="40" y="600" fill="#94a3b8" fontSize="10" fontWeight="600">Legend:</text>
                    <line x1="40" y1="620" x2="70" y2="620" stroke="#60a5fa" strokeWidth="2" />
                    <text x="78" y="624" fill="#94a3b8" fontSize="9">Data flow</text>
                    <line x1="140" y1="620" x2="170" y2="620" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="178" y="624" fill="#94a3b8" fontSize="9">Delivery callback</text>
                    <line x1="280" y1="620" x2="310" y2="620" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="318" y="624" fill="#94a3b8" fontSize="9">Service dependency</text>
                    <text x="40" y="648" fill="#94a3b8" fontSize="9">Pipeline: Event Source → Kafka → Notification Service → Channel Router → Providers → Delivery Tracker</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Ingestion Layer (Event Sources + Kafka)',
                      desc: 'Upstream services (Order Service, Social Service, Auth Service) publish notification requests to a Kafka topic. Why Kafka instead of direct API calls? Because the notification system should never be a synchronous dependency of critical business flows. If the notification system is overloaded, order processing must not slow down. Kafka absorbs the burst and the notification workers consume at their own pace.',
                    },
                    {
                      title: 'Processing Layer (Notification Service)',
                      desc: 'The core service consumes from Kafka and executes the processing pipeline: validate the request, check user preferences, render the template, run deduplication, apply rate limits, and determine the target channel(s). Each step is a function call within the service — not a separate microservice. Why? Because the overhead of network calls between 6 stages at 115K/s would add unacceptable latency. These are in-process function calls, not RPC calls.',
                    },
                    {
                      title: 'Routing Layer (Channel Router)',
                      desc: 'After processing, the notification is routed to channel-specific Kafka topics (push.outbound, email.outbound, sms.outbound, inapp.outbound, webhook.outbound). The router considers the notification priority, user channel preferences, and channel availability. Critical notifications (password reset, 2FA) may be sent on multiple channels simultaneously for redundancy.',
                    },
                    {
                      title: 'Delivery Layer (Channel Workers + Providers)',
                      desc: 'Each channel has its own worker pool consuming from its Kafka topic. Workers call external providers: APNs and FCM for push, SES or SendGrid for email, Twilio or Vonage for SMS. Each worker pool is independently scaled based on channel throughput. Provider failover is handled by the circuit breaker pattern — if the primary provider fails, traffic automatically switches to the backup.',
                    },
                    {
                      title: 'Tracking Layer (Delivery Tracker + Cassandra)',
                      desc: 'Every delivery attempt and status callback (delivered, bounced, opened, clicked) is recorded in Cassandra for analytics and debugging. Providers send status callbacks via webhooks. The tracker also feeds into Prometheus metrics for real-time monitoring of delivery rates, latencies, and error rates per channel and provider.',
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

          {/* ============ MULTI-CHANNEL DELIVERY ============ */}
          <section id="multi-channel">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Deep Dive: Multi-Channel Delivery
                </h2>
                <p>
                  Each notification channel has fundamentally different characteristics: protocol, latency,
                  cost, reliability, and provider SLAs. Treating them uniformly is a mistake. Here is the
                  channel-specific design rationale.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Channel</th>
                        <th>Provider</th>
                        <th>Latency Target</th>
                        <th>Cost per Message</th>
                        <th>Provider SLA</th>
                        <th>Key Constraint</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push (iOS)</td>
                        <td>APNs</td>
                        <td style={{ color: '#10b981' }}>&lt;500ms</td>
                        <td>Free</td>
                        <td>99.9%</td>
                        <td>Requires persistent HTTP/2 connections. Device tokens expire. Silent push has throttling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push (Android)</td>
                        <td>FCM</td>
                        <td style={{ color: '#10b981' }}>&lt;500ms</td>
                        <td>Free</td>
                        <td>99.9%</td>
                        <td>Batch API supports 500 messages per request. Topic messaging for broadcasts. Delivery receipts unreliable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Email</td>
                        <td>SES / SendGrid</td>
                        <td style={{ color: '#f59e0b' }}>&lt;30s</td>
                        <td>$0.0001</td>
                        <td>99.95%</td>
                        <td>IP warming required. Reputation management. Bounce and complaint rate must stay under 0.1%. DKIM/SPF/DMARC configuration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SMS</td>
                        <td>Twilio / Vonage</td>
                        <td style={{ color: '#f59e0b' }}>&lt;10s</td>
                        <td>$0.0075</td>
                        <td>99.95%</td>
                        <td>Most expensive channel. Carrier rate limits vary by country. 10DLC registration required in US. Short codes for high throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-App</td>
                        <td>Self-hosted</td>
                        <td style={{ color: '#10b981' }}>&lt;200ms</td>
                        <td>Infrastructure only</td>
                        <td>Self-managed</td>
                        <td>Requires WebSocket connections. Connection state management at scale. Fallback to polling for degraded clients.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook</td>
                        <td>Self-hosted</td>
                        <td style={{ color: '#f59e0b' }}>&lt;5s</td>
                        <td>Infrastructure only</td>
                        <td>Self-managed</td>
                        <td>Target endpoint may be slow or down. Must handle timeouts, retries, and HMAC signature verification. Customer-defined URLs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Push Notification Delivery Architecture
                </h3>
                <p>
                  Push notifications require the lowest latency and have unique challenges: device token
                  management, persistent connections to Apple/Google servers, and platform-specific payload
                  formats.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Architecture Notes</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Push Worker Pool (20-50 instances)
├── APNs Connection Pool
│   ├── HTTP/2 persistent connections (10 per instance)
│   ├── JWT-based authentication (renewed every 45 min)
│   ├── Payload: max 4KB (iOS), must include alert, badge, sound
│   └── Device token validation (remove expired tokens from DB)
│
├── FCM Connection Pool
│   ├── HTTP/2 with OAuth2 service account
│   ├── Batch API: 500 messages per request
│   ├── Topic messaging for broadcast (e.g., "breaking_news")
│   └── Payload: max 4KB (data + notification)
│
└── Failover Logic
    ├── Primary: APNs/FCM (direct)
    ├── Fallback: OneSignal or Firebase Admin SDK
    └── Circuit breaker: Open after 5 consecutive failures
        → Route to fallback for 30 seconds → Half-open → Retry`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why In-App Uses WebSocket</strong>
                    <br />
                    In-app notifications need the lowest latency (under 200ms) because the user is actively
                    looking at the app. HTTP polling adds latency (polling interval) and wastes bandwidth
                    (empty responses). Server-Sent Events (SSE) is unidirectional. WebSocket provides
                    bidirectional, persistent connections with sub-100ms delivery. The trade-off is connection
                    state management: with 50M concurrent users, we need a distributed WebSocket gateway
                    backed by <TechTooltip techId="redis">Redis</TechTooltip> pub/sub for cross-instance message routing.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEMPLATE ENGINE ============ */}
          <section id="template-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Deep Dive: Template Engine and Personalization
                </h2>
                <p>
                  The template engine is the bridge between raw event data and user-facing messages. It
                  renders personalized, localized, channel-formatted notifications from structured templates.
                  At 10B notifications/day, the template engine must render at 115K templates/second.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Template Structure
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Template Definition</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "template_id": "order_shipped_v3",
  "notification_type": "ORDER_SHIPPED",
  "channels": {
    "push": {
      "title": "Your order is on its way!",
      "body": "Hi {{user.first_name}}, your order #{{order.id}} shipped via {{order.carrier}}. Track it here.",
      "data": {
        "deep_link": "/orders/{{order.id}}/tracking",
        "image_url": "{{order.items[0].thumbnail_url}}"
      }
    },
    "email": {
      "subject": "Order #{{order.id}} has shipped!",
      "template_html": "order_shipped.html",
      "variables": ["user", "order", "tracking"]
    },
    "sms": {
      "body": "Your order #{{order.id}} shipped! Track: {{tracking.short_url}}"
    },
    "inapp": {
      "title": "Order Shipped",
      "body": "Order #{{order.id}} is on its way",
      "icon": "package",
      "action_url": "/orders/{{order.id}}"
    }
  },
  "locale_overrides": {
    "es": { "push": { "title": "Tu pedido esta en camino!" } },
    "fr": { "push": { "title": "Votre commande est en route!" } }
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rendering Pipeline
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Template Lookup',
                      desc: 'The notification type (ORDER_SHIPPED) maps to a template_id. Templates are cached in Redis with a 5-minute TTL. Cache hit rate exceeds 99% because there are only 200-300 unique templates. On cache miss, the template is fetched from PostgreSQL and cached.',
                    },
                    {
                      title: 'Variable Resolution',
                      desc: 'The event payload contains structured data (user_id, order_id). The template engine resolves variables by fetching user profile (name, locale, timezone) from the User Service via gRPC, and enriching order data from the event payload. Variables are resolved once and used across all channel templates.',
                    },
                    {
                      title: 'Locale Selection',
                      desc: 'The user profile includes a preferred locale (e.g., "es-MX"). The engine checks for locale-specific overrides in the template. If found, it uses the override. If not, it falls back to the default English template. This avoids maintaining separate templates per language — only the strings that differ are overridden.',
                    },
                    {
                      title: 'Channel-Specific Rendering',
                      desc: 'Each channel has different formatting constraints. Push is limited to 4KB and uses plain text. Email supports HTML with inline CSS (no external stylesheets — email clients strip them). SMS is limited to 160 characters (or 70 for Unicode). The engine renders each channel variant independently, truncating as needed.',
                    },
                    {
                      title: 'Personalization Hooks',
                      desc: 'Advanced personalization includes A/B testing on message copy, send-time optimization (defer non-urgent notifications to the user timezone morning), and engagement-based content selection (show product recommendation based on browse history). These hooks are optional pipeline stages that can be enabled per notification type.',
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
                    <strong>Performance Note</strong>
                    Template rendering is CPU-bound (string interpolation), not I/O-bound. At 115K/s, each
                    render must complete in under 1ms. We use compiled templates (pre-parsed into an AST on
                    first load) with lazy variable resolution. The template AST is cached — only variable
                    substitution happens at render time, which is a simple string concatenation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRIORITY & ROUTING ============ */}
          <section id="priority-routing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚦</span>
                  Deep Dive: Priority and Routing Logic
                </h2>
                <p>
                  Not all notifications are equal. A password reset OTP must arrive in seconds. A weekly
                  digest can wait 24 hours. The priority and routing system ensures that urgent notifications
                  are never delayed by low-priority bulk sends, and that users are not overwhelmed by
                  notification volume.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Priority Levels
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Priority</th>
                        <th>Examples</th>
                        <th>Delivery SLA</th>
                        <th>Channels</th>
                        <th>Digest Eligible</th>
                        <th>Bypasses Rate Limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Critical (P0)</td>
                        <td>2FA OTP, security alert, payment failure</td>
                        <td>&lt;5 seconds</td>
                        <td>SMS + Push (both)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>High (P1)</td>
                        <td>Order shipped, message received, friend request</td>
                        <td>&lt;30 seconds</td>
                        <td>Push + In-App</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>Medium (P2)</td>
                        <td>Like on post, comment reply, recommendation</td>
                        <td>&lt;5 minutes</td>
                        <td>Push or In-App</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#94a3b8' }}>Low (P3)</td>
                        <td>Weekly summary, marketing promo, feature announcement</td>
                        <td>&lt;24 hours</td>
                        <td>Email (digest)</td>
                        <td style={{ color: '#10b981' }}>Yes (required)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Routing Decision Tree
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Routing Logic (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function routeNotification(notification, userPreferences):
  // Step 1: Check if user has globally opted out
  if userPreferences.globalOptOut:
    return DROP with reason "user_opted_out"

  // Step 2: Check notification type subscription
  if notification.type NOT IN userPreferences.subscribedTypes:
    return DROP with reason "type_not_subscribed"

  // Step 3: Determine eligible channels
  eligibleChannels = notification.channels
    .filter(ch => userPreferences.enabledChannels.includes(ch))
    .filter(ch => NOT inQuietHours(ch, userPreferences.timezone))

  // Step 4: Priority-based routing
  if notification.priority == CRITICAL:
    // Bypass quiet hours for critical notifications
    return DELIVER to [SMS, PUSH] immediately

  if notification.priority == LOW and isDigestEligible(notification):
    return BATCH for next digest cycle (hourly or daily)

  // Step 5: Select optimal channel based on user engagement
  if eligibleChannels.length > 1:
    bestChannel = selectByEngagementRate(user, eligibleChannels)
    return DELIVER to bestChannel

  return DELIVER to eligibleChannels[0]`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Digest Batching
                </h3>
                <p>
                  Low-priority notifications (P2 and P3) are batched into digest summaries rather than
                  delivered individually. This reduces notification fatigue and improves user satisfaction.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Digest Type</th>
                        <th>Batching Interval</th>
                        <th>Channel</th>
                        <th>Content</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Activity</td>
                        <td>Every 4 hours</td>
                        <td>Push</td>
                        <td>"You have 12 new likes and 3 comments since your last visit"</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Summary</td>
                        <td>24 hours (9 AM local)</td>
                        <td>Email</td>
                        <td>Aggregated activity: orders, social, recommendations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weekly Recap</td>
                        <td>7 days (Monday 9 AM)</td>
                        <td>Email</td>
                        <td>Weekly statistics, trending content, product updates</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Digest Implementation</strong>
                    <br />
                    Digest-eligible notifications are not delivered immediately. Instead, they are written to
                    a <TechTooltip techId="redis">Redis</TechTooltip> sorted set keyed by (user_id, digest_type)
                    with the notification timestamp as score. A cron-based batch processor runs at the configured
                    interval, reads all pending notifications for each user, renders a digest template, and
                    delivers the batched message. The sorted set is cleared after delivery. If the batch processor
                    crashes, the data persists in Redis and is processed on the next cycle.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEDUP & RATE LIMITING ============ */}
          <section id="dedup-ratelimit">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Deep Dive: Deduplication and Rate Limiting
                </h2>
                <p>
                  Deduplication and rate limiting are the safety mechanisms that protect users from being
                  spammed. In a distributed system with retries, at-least-once delivery semantics, and
                  multiple event sources, duplicates are inevitable without explicit prevention.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Deduplication Strategy
                </h3>
                <p>
                  Duplicates arise from three sources: (1) upstream services publishing the same event twice,
                  (2) Kafka consumer retrying after a crash, and (3) provider callbacks arriving out of order.
                  We handle all three with a single dedup cache in <TechTooltip techId="redis">Redis</TechTooltip>.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Deduplication Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function isDuplicate(notification):
  // Generate a deterministic dedup key
  dedupKey = hash(
    notification.user_id +
    notification.type +
    notification.content_hash +
    timeBucket(notification.timestamp, DEDUP_WINDOW)
  )

  // Attempt atomic SET NX (set if not exists) with TTL
  result = redis.SET(
    key = "dedup:" + dedupKey,
    value = notification.id,
    NX = true,          // Only set if key does not exist
    EX = DEDUP_WINDOW   // Auto-expire after window
  )

  if result == null:
    // Key already existed — this is a duplicate
    metrics.increment("notifications.deduplicated")
    return true

  return false

// Dedup windows by notification type:
// Critical (OTP):     60 seconds  (short — user may legitimately re-request)
// Transactional:      1 hour      (order shipped should not repeat within 1h)
// Social:             4 hours     (avoid "X liked your post" repeating)
// Marketing:          24 hours    (daily promo should send at most once/day)`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why SET NX and Not SETNX?</strong>
                    <br />
                    We use the unified SET command with NX and EX flags (available since Redis 2.6.12) because
                    it is atomic — the key is created and the TTL is set in a single operation. Using separate
                    SETNX + EXPIRE commands creates a race condition: if the process crashes between SETNX and
                    EXPIRE, the key persists forever, permanently blocking that notification type for that user.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rate Limiting
                </h3>
                <p>
                  Rate limiting prevents notification fatigue by capping how many notifications a user receives
                  within a time window. We implement a <strong>sliding window rate limiter</strong> using Redis
                  sorted sets.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Rate Limit Scope</th>
                        <th>Window</th>
                        <th>Limit</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-user, all channels</td>
                        <td>1 hour</td>
                        <td>30 notifications</td>
                        <td>No user should receive more than 30 notifications in an hour regardless of source.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-user, push</td>
                        <td>1 hour</td>
                        <td>10 push notifications</td>
                        <td>Push is the most intrusive channel. Over-sending leads to users disabling push entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-user, email</td>
                        <td>24 hours</td>
                        <td>5 emails</td>
                        <td>More than 5 emails/day triggers spam filters and degrades domain reputation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-user, SMS</td>
                        <td>24 hours</td>
                        <td>3 SMS</td>
                        <td>SMS is expensive ($0.0075 each) and regulated. Over-sending violates TCPA in the US.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global, per provider</td>
                        <td>1 second</td>
                        <td>Provider-specific</td>
                        <td>APNs: 10K/s, FCM: no hard limit, Twilio: varies by account. Exceeding causes 429 errors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Sliding Window Rate Limiter (Redis)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function isRateLimited(userId, channel, limit, windowSeconds):
  key = "ratelimit:" + userId + ":" + channel
  now = currentTimestamp()
  windowStart = now - windowSeconds

  // Redis pipeline (atomic):
  pipe = redis.pipeline()
  pipe.ZREMRANGEBYSCORE(key, 0, windowStart)  // Remove expired entries
  pipe.ZCARD(key)                              // Count entries in window
  pipe.ZADD(key, now, notificationId)          // Add current notification
  pipe.EXPIRE(key, windowSeconds)              // Set TTL on the key
  results = pipe.execute()

  count = results[1]  // Number of notifications in window

  if count >= limit:
    // Rate limited — do not deliver
    // Option A: Drop silently (for marketing)
    // Option B: Defer to digest (for social)
    // Option C: Deliver anyway (for critical — never rate limited)
    return true

  return false`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Sliding Window Over Fixed Window</strong>
                    <br />
                    A fixed window (e.g., "10 per hour, resetting at :00") has a burst problem: a user
                    could receive 10 notifications at 12:59 and 10 more at 13:01 — 20 in 2 minutes. A
                    sliding window counts notifications in the past 60 minutes from the current moment,
                    preventing bursts at window boundaries. The Redis sorted set implementation provides
                    this with O(log N) operations per check.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DELIVERY TRACKING ============ */}
          <section id="delivery-tracking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Deep Dive: Delivery Tracking and Analytics
                </h2>
                <p>
                  Delivery tracking serves two purposes: operational monitoring (is the system healthy?) and
                  business analytics (which notifications drive engagement?). Every notification transitions
                  through a state machine, and every transition is recorded.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Notification State Machine
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">State Transitions</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CREATED ──→ PROCESSING ──→ QUEUED ──→ SENT ──→ DELIVERED ──→ READ/CLICKED
   │              │            │          │          │
   │              │            │          │          └──→ EXPIRED (TTL exceeded)
   │              │            │          │
   │              │            │          └──→ BOUNCED (invalid token/email)
   │              │            │
   │              │            └──→ RATE_LIMITED (deferred or dropped)
   │              │
   │              └──→ DEDUPLICATED (duplicate detected)
   │
   └──→ FILTERED (user opted out / preference mismatch)

Status callbacks from providers:
  APNs  → "delivered" or "invalid_token" (remove device token)
  FCM   → "sent" (no delivery confirmation available)
  SES   → "delivered", "bounced", "complained" (via SNS webhook)
  Twilio→ "delivered", "undelivered", "failed" (via status callback URL)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Delivery Log Schema
                </h3>
                <p>
                  Delivery logs are stored in <TechTooltip techId="cassandra">Cassandra</TechTooltip> with a
                  partition key of (user_id, date) for efficient per-user queries.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL - Cassandra Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CREATE TABLE delivery_logs (
  user_id        UUID,
  date           DATE,
  notification_id UUID,
  notification_type TEXT,
  channel        TEXT,
  provider       TEXT,
  status         TEXT,
  created_at     TIMESTAMP,
  sent_at        TIMESTAMP,
  delivered_at   TIMESTAMP,
  opened_at      TIMESTAMP,
  error_code     TEXT,
  error_message  TEXT,
  PRIMARY KEY ((user_id, date), notification_id)
) WITH CLUSTERING ORDER BY (notification_id DESC)
  AND default_time_to_live = 7776000;  -- 90 days TTL

-- For analytics queries by notification type
CREATE TABLE delivery_stats (
  notification_type TEXT,
  date              DATE,
  hour              INT,
  channel           TEXT,
  sent_count        COUNTER,
  delivered_count   COUNTER,
  opened_count      COUNTER,
  bounced_count     COUNTER,
  PRIMARY KEY ((notification_type, date), hour, channel)
);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Key Metrics Dashboard
                </h3>
                <p>
                  The <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> stack provides real-time visibility
                  into the notification pipeline health.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Type</th>
                        <th>Alert Threshold</th>
                        <th>What It Tells You</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>notifications_sent_total</td>
                        <td>Counter</td>
                        <td>Drop below 80% of baseline</td>
                        <td>Overall system throughput. A sudden drop means something is blocking the pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>delivery_latency_p99</td>
                        <td>Histogram</td>
                        <td>Push &gt; 500ms, Email &gt; 30s</td>
                        <td>End-to-end latency per channel. If p99 spikes, investigate provider or queue lag.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>provider_error_rate</td>
                        <td>Gauge</td>
                        <td>&gt; 1% per provider</td>
                        <td>Percentage of failed deliveries. Triggers circuit breaker evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>kafka_consumer_lag</td>
                        <td>Gauge</td>
                        <td>&gt; 100K messages</td>
                        <td>Messages waiting to be processed. Growing lag means workers cannot keep up.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>dedup_hit_rate</td>
                        <td>Gauge</td>
                        <td>&gt; 5% (investigate source)</td>
                        <td>Percentage of duplicates caught. A spike means an upstream service is misbehaving.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>rate_limit_hit_rate</td>
                        <td>Gauge</td>
                        <td>&gt; 10% (adjust limits)</td>
                        <td>Percentage of notifications dropped by rate limiting. Too high means limits are too aggressive or upstream is over-sending.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Analytics Pipeline</strong>
                    <br />
                    For deeper analytics (e.g., "what percentage of order-shipped push notifications are
                    opened within 5 minutes?"), delivery logs from Cassandra are exported daily to a data
                    warehouse via a batch ETL pipeline. Real-time analytics use the counter tables
                    (delivery_stats) updated by Kafka consumers. This two-tier approach separates operational
                    queries (fast, simple) from analytical queries (complex, can be slow).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RETRY & FAILURE HANDLING ============ */}
          <section id="retry-failure">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Deep Dive: Retry and Failure Handling
                </h2>
                <p>
                  In a system sending 10B notifications/day, failures are not exceptional — they are routine.
                  Providers go down, network partitions occur, rate limits are hit. The retry and failure
                  handling system must be robust enough to handle all of these without losing messages or
                  sending duplicates.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Retry Strategy: Exponential Backoff with Jitter
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Retry Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function deliverWithRetry(notification, channel, maxRetries = 5):
  for attempt in range(maxRetries):
    try:
      result = providers[channel].primary.send(notification)
      if result.success:
        tracker.record(notification.id, "SENT", provider=primary)
        return SUCCESS

      if result.error.isPermanent():  // e.g., invalid device token
        tracker.record(notification.id, "BOUNCED", error=result.error)
        cleanupInvalidToken(notification.user_id, result.error)
        return PERMANENT_FAILURE

    catch TransientError as e:
      // Network timeout, 5xx from provider, rate limited (429)
      delay = min(baseDelay * (2 ** attempt) + randomJitter(), maxDelay)
      // Attempt 0: ~1s,  Attempt 1: ~2s,  Attempt 2: ~4s
      // Attempt 3: ~8s,  Attempt 4: ~16s (capped at 30s)

      log.warn("Delivery failed, retrying", {
        notification_id: notification.id,
        attempt: attempt,
        delay: delay,
        error: e.message
      })

      sleep(delay)

  // All retries exhausted — try failover provider
  return attemptFailover(notification, channel)

function attemptFailover(notification, channel):
  if circuitBreaker[channel].isOpen():
    // Primary provider confirmed unhealthy
    result = providers[channel].secondary.send(notification)
    if result.success:
      tracker.record(notification.id, "SENT", provider=secondary)
      return SUCCESS

  // Both providers failed — send to Dead Letter Queue
  dlq.publish(notification)
  tracker.record(notification.id, "DLQ", error="all_providers_failed")
  alert.fire("notification_delivery_failed", notification)
  return DLQ`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Circuit Breaker Pattern
                </h3>
                <p>
                  The circuit breaker prevents the system from repeatedly hitting a failed provider, which
                  would waste resources and increase latency. It operates in three states:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Closed (Normal Operation)',
                      desc: 'All requests go to the primary provider. The circuit breaker monitors the error rate. If the error rate exceeds 50% over a 30-second window (minimum 20 requests), the circuit opens.',
                    },
                    {
                      title: 'Open (Provider Down)',
                      desc: 'All requests are immediately routed to the secondary provider without attempting the primary. This state lasts for a configurable timeout (default: 30 seconds). No resources are wasted on a known-failed provider.',
                    },
                    {
                      title: 'Half-Open (Testing Recovery)',
                      desc: 'After the timeout, one test request is sent to the primary provider. If it succeeds, the circuit closes (back to normal). If it fails, the circuit reopens for another timeout period. This prevents a thundering herd of requests when the provider recovers.',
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
                  Provider Failover Matrix
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Channel</th>
                        <th>Primary Provider</th>
                        <th>Secondary Provider</th>
                        <th>Failover Time</th>
                        <th>Dedup on Failover</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push (iOS)</td>
                        <td>APNs (direct)</td>
                        <td>OneSignal</td>
                        <td>&lt;30s</td>
                        <td>Yes — check dedup cache before secondary send</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Push (Android)</td>
                        <td>FCM (direct)</td>
                        <td>OneSignal</td>
                        <td>&lt;30s</td>
                        <td>Yes — same dedup key across providers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Email</td>
                        <td>Amazon SES</td>
                        <td>SendGrid</td>
                        <td>&lt;60s</td>
                        <td>Yes — Message-ID header dedup at receiving server</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SMS</td>
                        <td>Twilio</td>
                        <td>Vonage (Nexmo)</td>
                        <td>&lt;30s</td>
                        <td>Critical — SMS is expensive. Must check dedup cache.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook</td>
                        <td>Self-hosted</td>
                        <td>N/A (retry only)</td>
                        <td>N/A</td>
                        <td>Idempotency key in payload for consumer dedup</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dead Letter Queue (DLQ)
                </h3>
                <p>
                  Notifications that fail all retries and failover attempts are sent to a Dead Letter Queue
                  (a dedicated <TechTooltip techId="kafka">Kafka</TechTooltip> topic). The DLQ serves three purposes:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>No message loss:</strong> Even if all providers are down, the notification is
                    preserved and can be reprocessed when providers recover.
                  </li>
                  <li>
                    <strong>Investigation:</strong> Engineers can inspect DLQ messages to diagnose systematic
                    failures (e.g., all SMS to +91 country code failing due to carrier issue).
                  </li>
                  <li>
                    <strong>Manual replay:</strong> After fixing the root cause, DLQ messages can be replayed
                    back to the main pipeline with a single command. The dedup cache prevents re-delivery of
                    notifications that were eventually delivered via the secondary provider.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>DLQ Monitoring is Critical</strong>
                    <br />
                    A growing DLQ is a fire alarm. Set alerts for: DLQ depth exceeding 10K messages, DLQ
                    growth rate exceeding 100 messages/minute, and any critical-priority notifications
                    landing in the DLQ (these should trigger an immediate page). Without monitoring, the DLQ
                    becomes a silent graveyard of lost notifications.
                  </div>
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
                  The notification system uses a <strong>polyglot persistence strategy</strong>, selecting
                  the optimal data store for each access pattern. No single database excels at all of our
                  needs: ACID transactions for preferences, high-write-throughput for delivery logs, and
                  sub-millisecond lookups for dedup/rate-limit caches.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Database</th>
                        <th>Access Pattern</th>
                        <th>Why This Database</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Preferences</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Read by user_id on every notification, updated via settings UI</td>
                        <td>Preferences require strong consistency — if a user opts out, the next notification must respect it immediately. ACID transactions prevent race conditions. Dataset is small (500M rows, ~50GB).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Templates</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Read by template_id, updated by product teams</td>
                        <td>Small dataset (300 templates). Requires versioning (V1, V2, V3 of the same template). Relational model fits well. Cached in Redis with 5-minute TTL.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery Logs</td>
                        <td><code><TechTooltip techId="cassandra">Cassandra</TechTooltip></code></td>
                        <td>Write-heavy (10B/day), read by user_id + date range</td>
                        <td>Append-only, time-series data. 10B writes/day exceeds any single PostgreSQL instance. Cassandra distributes writes linearly across nodes. TTL auto-deletes old data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dedup Cache</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>SET NX on every notification, TTL-based expiration</td>
                        <td>Sub-millisecond O(1) lookups required at 115K/s. TTL automatically manages memory. No persistence needed — if Redis restarts, the worst case is a few duplicate notifications during the recovery window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limit Counters</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>Sorted set operations on every notification</td>
                        <td>Same reasoning as dedup: sub-millisecond lookups at massive scale. Sorted sets provide the sliding window abstraction naturally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notification Search</td>
                        <td><code><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></code></td>
                        <td>Full-text search for admin dashboard, debugging</td>
                        <td>Engineers need to search notifications by content, type, user, status, and time range. Elasticsearch provides flexible querying with inverted indexes. Not on the hot path — used for debugging and analytics only.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archived Logs</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Write-once, read rarely (compliance/audit)</td>
                        <td>After 90 days, delivery logs are archived from Cassandra to S3 in Parquet format. Cost drops from $0.10/GB (Cassandra SSD) to $0.023/GB (S3) or $0.004/GB (Glacier). Required for compliance in regulated industries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Core Schema: User Preferences
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - PostgreSQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CREATE TABLE user_preferences (
  user_id              UUID PRIMARY KEY,
  global_opt_out       BOOLEAN DEFAULT FALSE,
  push_enabled         BOOLEAN DEFAULT TRUE,
  email_enabled        BOOLEAN DEFAULT TRUE,
  sms_enabled          BOOLEAN DEFAULT TRUE,
  inapp_enabled        BOOLEAN DEFAULT TRUE,
  webhook_enabled      BOOLEAN DEFAULT FALSE,
  quiet_hours_start    TIME,             -- e.g., '22:00'
  quiet_hours_end      TIME,             -- e.g., '08:00'
  timezone             TEXT DEFAULT 'UTC',
  locale               TEXT DEFAULT 'en',
  digest_frequency     TEXT DEFAULT 'daily', -- 'hourly', 'daily', 'weekly'
  updated_at           TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notification_subscriptions (
  user_id              UUID,
  notification_type    TEXT,              -- e.g., 'ORDER_SHIPPED'
  channel              TEXT,              -- e.g., 'push', 'email', 'sms'
  subscribed           BOOLEAN DEFAULT TRUE,
  PRIMARY KEY (user_id, notification_type, channel)
);

-- Index for bulk queries (e.g., "all users subscribed to marketing emails")
CREATE INDEX idx_subscriptions_type_channel
  ON notification_subscriptions (notification_type, channel)
  WHERE subscribed = TRUE;`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Preference Caching Strategy</strong>
                    <br />
                    User preferences are read on every notification (115K/s) but updated rarely (a user
                    changes preferences maybe once a month). This is a textbook case for a{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> read-through cache. On every notification,
                    preferences are fetched from Redis (0.5ms). On cache miss, they are loaded from PostgreSQL
                    (5ms) and cached with a 15-minute TTL. When a user updates preferences, the cache entry
                    is invalidated immediately (cache-aside pattern), ensuring the next notification respects
                    the new settings.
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
                  The notification system exposes three API surfaces: an <strong>ingestion API</strong> for
                  upstream services to submit notifications, a <strong>preference API</strong> for users to
                  manage their settings, and a <strong>query API</strong> for fetching notification history.
                  Internal service communication uses <TechTooltip techId="grpc">gRPC</TechTooltip> for
                  performance. External APIs use REST for simplicity.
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
                        <td><code>/api/v1/notifications</code></td>
                        <td>Submit a notification request</td>
                        <td>Asynchronous — returns 202 Accepted with a notification_id. The caller does not wait for delivery. The notification is queued in Kafka for processing.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/notifications/batch</code></td>
                        <td>Submit up to 1000 notifications</td>
                        <td>For bulk sends (e.g., marketing campaign to 1M users). Each notification is individually validated but published to Kafka as a batch for efficiency.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/notifications/:id/status</code></td>
                        <td>Get delivery status</td>
                        <td>Returns the current state (SENT, DELIVERED, BOUNCED) and timestamps. Useful for debugging and customer support. Reads from Cassandra delivery log.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/users/:id/notifications</code></td>
                        <td>List user notification history</td>
                        <td>Cursor-based pagination. Returns in-app notifications for the notification center UI. Reads from Cassandra with partition key = user_id.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/users/:id/preferences</code></td>
                        <td>Update notification preferences</td>
                        <td>Idempotent PUT. Writes to PostgreSQL and invalidates Redis cache. Returns the updated preferences object.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/users/:id/preferences</code></td>
                        <td>Get notification preferences</td>
                        <td>Returns channel subscriptions, quiet hours, digest settings. Served from Redis cache (0.5ms) with PostgreSQL fallback.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Notification Request Payload
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - POST /api/v1/notifications</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "notification_id": "ntf_a1b2c3d4e5f6",
  "idempotency_key": "order_12345_shipped",
  "notification_type": "ORDER_SHIPPED",
  "priority": "HIGH",
  "recipient": {
    "user_id": "usr_789xyz",
    "channels": ["push", "email"]
  },
  "data": {
    "user": {
      "first_name": "Alice"
    },
    "order": {
      "id": "12345",
      "carrier": "FedEx",
      "tracking_url": "https://fedex.com/track/ABC123"
    }
  },
  "options": {
    "ttl": 86400,
    "collapse_key": "order_12345_status",
    "dedup_window": 3600,
    "respect_quiet_hours": true
  }
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Response (202 Accepted)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "notification_id": "ntf_a1b2c3d4e5f6",
  "status": "ACCEPTED",
  "status_url": "/api/v1/notifications/ntf_a1b2c3d4e5f6/status",
  "created_at": "2026-02-16T14:30:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why 202 Accepted (Not 201 Created)</strong>
                    <br />
                    HTTP 201 implies the resource has been fully created and is immediately available. But
                    our notification is only queued for processing — it has not been delivered yet. HTTP 202
                    semantically means "the request has been accepted for processing, but the processing is
                    not complete." This correctly communicates the asynchronous nature of the system to the
                    caller. The status_url allows the caller to poll for the final delivery status.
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
                  estimation. We apply targeted solutions, not generic scaling patterns.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Kafka Partitioning',
                      desc: <>Notifications are partitioned by user_id hash across 256 <TechTooltip techId="kafka">Kafka</TechTooltip> partitions. Why user_id? Because dedup and rate limiting are per-user — routing all notifications for the same user to the same partition ensures ordering and simplifies stateful processing. With 256 partitions and 5 brokers, each broker handles ~50 partitions, providing 5x redundancy.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Channel-Specific Worker Pools',
                      desc: 'Push workers (50 instances), email workers (30 instances), SMS workers (20 instances), in-app workers (15 instances), webhook workers (10 instances). Each pool auto-scales independently based on its Kafka consumer lag. If email traffic spikes (marketing blast), only email workers scale up — push workers are unaffected.',
                    },
                    {
                      icon: '⚡',
                      title: 'Redis Cluster Sharding',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> dedup and rate-limit data is sharded across 8 nodes using CRC16 hash slots. Why 8 nodes? The 160GB dedup cache plus rate-limit sorted sets total ~200GB. Each node has 32GB RAM, providing 256GB total with headroom for key growth. Redis Cluster handles automatic resharding if we add nodes.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Notification services deployed in US-East, EU-West, and AP-Southeast. Each region processes notifications for its local users, reducing latency. Cross-region Kafka mirroring (MirrorMaker 2) replicates events for analytics. Provider connections are region-local (e.g., APNs US endpoint for US users).',
                    },
                    {
                      icon: '📊',
                      title: 'Cassandra Linear Scaling',
                      desc: <><TechTooltip techId="cassandra">Cassandra</TechTooltip> delivery logs use a 12-node cluster with RF=3. Adding a node increases throughput linearly. At 10B writes/day (~115K/s), each node handles ~10K writes/s — well within a single Cassandra node capacity (~50K writes/s). Nodes are added as traffic grows without downtime.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Provider Connection Pooling',
                      desc: 'Each push worker maintains a pool of 10 persistent HTTP/2 connections to APNs and FCM. At 50 workers, we have 500 concurrent connections per provider. APNs supports up to 4000 concurrent connections per certificate. This amortizes the TLS handshake cost (200ms) across millions of messages.',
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
                  A senior engineer anticipates where a system will break before it happens. Here are the
                  most likely bottlenecks in the notification system and how we address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Traffic spike (Black Friday) overwhelms workers. 10x normal load in minutes.</td>
                        <td>Auto-scale workers based on consumer lag metric. Pre-provision extra partitions. Kafka retains messages for 72 hours — no data loss during lag.</td>
                        <td>Notifications delayed by minutes or hours. Critical OTPs arrive too late. User complaints spike.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Pressure</td>
                        <td>Dedup cache + rate-limit sorted sets exceed cluster capacity during viral events.</td>
                        <td>LRU eviction on dedup keys (duplicates during eviction are rare and non-critical). Rate-limit keys have short TTL (1-24h). Monitor memory usage with 80% threshold alerts.</td>
                        <td>Redis OOM kills. Dedup stops working — users receive duplicate notifications. Rate limiting fails — users get flooded.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Rate Limiting</td>
                        <td>Exceeding APNs/Twilio/SES rate limits during bulk sends (marketing campaigns).</td>
                        <td>Client-side rate limiter that tracks per-provider throughput. Token bucket algorithm matches provider limits. Excess messages are re-queued with delay.</td>
                        <td>Provider returns 429 errors. Retries amplify the problem (retry storm). Circuit breaker triggers unnecessary failover.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Email Reputation Degradation</td>
                        <td>High bounce rate (&gt;2%) or spam complaints (&gt;0.1%) from aggressive marketing emails.</td>
                        <td>Email list hygiene: validate addresses before sending. Dedicated IP pools per email type (transactional vs marketing). Monitor postmaster tools. Automatic suppression of bouncing addresses.</td>
                        <td>Emails land in spam folders for all users. Domain blacklisted. Recovery takes weeks of IP warming.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preference Store Hotspot</td>
                        <td>Every notification reads preferences. 115K reads/second concentrated on PostgreSQL.</td>
                        <td>Redis cache with 15-minute TTL absorbs 99%+ of reads. PostgreSQL read replicas handle cache misses. Connection pooling with PgBouncer.</td>
                        <td>PostgreSQL connection exhaustion. Preference reads timeout. Notifications delivered without preference checks — violating user opt-outs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Connection Limits</td>
                        <td>50M concurrent in-app users each holding a persistent connection.</td>
                        <td>WebSocket gateway on dedicated instances (each handles ~100K connections). Redis pub/sub for cross-instance message routing. Graceful degradation to HTTP polling when connections are exhausted.</td>
                        <td>In-app notifications stop working. Users see stale notification badges. Connection refused errors.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates real-world experience. Say: "The biggest
                    risk in this design is the cascading effect of a provider outage — when Twilio goes down,
                    retries fill up the SMS queue, which increases Kafka consumer lag, which triggers
                    auto-scaling, which increases Redis connection count. Here is how I would isolate each
                    failure domain..." This signals senior-level systems thinking.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is not making
                  the "right" choice — it is being able to <strong>articulate what you are giving up and
                  why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async delivery (202 Accepted)</td>
                        <td>Decoupled ingestion from delivery. Callers never block on provider latency.</td>
                        <td>Callers do not get immediate delivery confirmation. Must poll for status.</td>
                        <td>Synchronous delivery at 115K/s would require massive connection pools. A slow provider (5s SMS) would block upstream services. The async model prevents cascading failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>At-least-once with dedup</td>
                        <td>No silent message loss. Every notification is either delivered or in the DLQ.</td>
                        <td>Complexity of dedup cache. Small window for duplicates during Redis failures.</td>
                        <td>Exactly-once is impossible in distributed systems (Two Generals Problem). At-least-once with idempotent dedup provides the closest practical guarantee. The rare duplicate during Redis failover is vastly preferable to silent message loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka over RabbitMQ</td>
                        <td>Durable message storage, replay capability, ordered partitions, multi-consumer groups.</td>
                        <td>Higher operational complexity. Kafka requires ZooKeeper (or KRaft). No built-in message priority.</td>
                        <td>RabbitMQ deletes messages after acknowledgment — no replay. At our scale, replay is essential for recovery. Kafka also supports backpressure naturally (consumers read at their own pace).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate worker pools per channel</td>
                        <td>Failure isolation. Channel-specific scaling. Independent deployment.</td>
                        <td>More infrastructure to manage. Resource overhead of separate pools.</td>
                        <td>If email workers crash (SMTP bug), push notifications continue. Without isolation, a single channel failure takes down all channels. The infrastructure overhead is small compared to the availability gain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis for dedup (not database)</td>
                        <td>Sub-millisecond lookups at 115K/s. Automatic TTL-based expiration.</td>
                        <td>Data is volatile — lost on restart. ~160GB RAM cost.</td>
                        <td>Dedup data is ephemeral by nature (TTL expires in hours). Losing it means a brief window of potential duplicates — annoying but not catastrophic. The performance gain (0.5ms vs 10ms) at 115K/s justifies the RAM cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-provider with circuit breaker</td>
                        <td>Automatic failover. No single provider dependency. Competitive pricing leverage.</td>
                        <td>Must maintain integration with 2 providers per channel. Different APIs, different behaviors.</td>
                        <td>Provider outages happen monthly. Without failover, a 1-hour Twilio outage means 1B/24 hours worth of SMS are lost. The integration maintenance cost is a small price for 99.99% delivery availability.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in the Notification System</strong>
                    <br />
                    The notification system is fundamentally an <strong>AP system</strong> (Availability +
                    Partition Tolerance). During a network partition between regions, both regions continue
                    processing notifications independently (availability), but the dedup cache may not be
                    synchronized (consistency sacrifice). This means a user could theoretically receive a
                    duplicate notification if the same event is processed in two regions simultaneously. This
                    is acceptable because duplicates are merely annoying, while notification outages directly
                    impact user trust and revenue.
                    <br /><br />
                    <strong>Exception:</strong> User preference updates use PostgreSQL with synchronous
                    replication — a <strong>CP subsystem</strong>. If a user opts out, that decision must be
                    immediately consistent across all regions. Delivering a notification after an opt-out is
                    a compliance violation (GDPR, CAN-SPAM).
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
                  <li><span>1.</span>"Designing a Notification System" - System Design Interview Vol. 1 by Alex Xu, Chapter 10</li>
                  <li><span>2.</span>"Building Reliable Notification Systems at Scale" - Uber Engineering Blog</li>
                  <li><span>3.</span>"How We Built a Reliable Notification System" - Airbnb Engineering and Data Science</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 8-9 on distributed systems</li>
                  <li><span>5.</span>"Kafka: The Definitive Guide" by Neha Narkhede, Gwen Shapira, Todd Palino (O'Reilly)</li>
                  <li><span>6.</span>"Release It!" by Michael Nygard - Circuit breaker and stability patterns</li>
                  <li><span>7.</span>"Apple Push Notification Service (APNs) Documentation" - Developer.apple.com</li>
                  <li><span>8.</span>"Firebase Cloud Messaging Architecture" - Firebase Documentation</li>
                  <li><span>9.</span>"Building Microservices" by Sam Newman (O'Reilly) - Service decomposition and inter-service communication</li>
                  <li><span>10.</span>"The Log: What every software engineer should know" by Jay Kreps - Event streaming fundamentals</li>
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
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default NotificationSystem;
