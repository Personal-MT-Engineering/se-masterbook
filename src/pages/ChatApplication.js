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
  { id: 'realtime-messaging', label: 'Real-Time Messaging Protocol' },
  { id: 'message-storage', label: 'Message Storage & Retrieval' },
  { id: 'presence-typing', label: 'Presence & Typing Indicators' },
  { id: 'channels-permissions', label: 'Channels & Permissions' },
  { id: 'file-sharing', label: 'File Sharing & Media' },
  { id: 'search', label: 'Search & Message History' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ChatApplication() {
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
            <h1 className="problem-detail__title">Design a Chat Application (like Slack)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Slack, Discord, Meta, Microsoft, Zoom</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a scalable real-time team messaging platform with channels, DMs, and file sharing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">20M+ concurrent connections, 10B+ messages/day, sub-100ms delivery</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">WebSocket management, message ordering, presence at scale, fan-out to channels</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">WebSockets, Kafka, Cassandra, Redis, Elasticsearch, S3, CDN</span>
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
                  Slack is a channel-based messaging platform that transformed how teams communicate at work.
                  Launched in 2013, it grew from a gaming company's internal tool into a platform used by
                  over <strong>750,000 organizations</strong> and <strong>65+ million monthly active users</strong>.
                  Acquired by Salesforce in 2021 for approximately $27.7 billion, Slack processes billions of
                  messages daily across millions of channels and direct message threads.
                </p>
                <p>
                  Unlike traditional request-response web applications, a chat system demands{' '}
                  <strong>persistent, bidirectional, real-time communication</strong>. Every message must be
                  delivered to all relevant recipients within milliseconds, while simultaneously being persisted
                  for later search and retrieval. The system must track who is online, who is typing, and
                  which messages have been read — all in real time across millions of concurrent connections.
                </p>
                <p>
                  Designing a system like Slack is one of the most challenging system design interview questions
                  because it tests your ability to handle persistent connections at scale, reason about message
                  ordering guarantees, design efficient fan-out strategies, and balance real-time delivery
                  with durability and searchability.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Always clarify the scope with your interviewer. "Design a chat app" can range from a simple
                    1-on-1 messaging system to a full Slack clone with threads, reactions, file sharing, integrations,
                    and search. Start with the core: real-time messaging in channels and DMs, then expand
                    if time permits.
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
                  operations. A chat application, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Send path:</strong> A user composes a message and sends it to a channel or DM.</li>
                  <li><strong>Receive path:</strong> All members of that channel or DM receive the message in real time.</li>
                  <li><strong>Retrieve path:</strong> A user opens a channel and loads historical messages (scrollback).</li>
                  <li><strong>Presence path:</strong> The system tracks and broadcasts who is online, offline, or away.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>real-time delivery requirement</strong>. Unlike
                  Instagram where a 5-second feed delay is invisible, in a chat app, even a 500ms delay
                  feels sluggish. This single observation drives the entire architecture toward persistent
                  connections (WebSockets) and in-memory routing rather than poll-based or pull-based designs.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you identify "the difference between this and a feed-based system
                    is the real-time delivery constraint," they know you are thinking about what makes THIS
                    problem unique rather than applying a generic template.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Connection Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Maintaining 20M+ persistent TCP connections across a fleet of servers. Each server holds ~65K connections (port limit). Connection state must be tracked globally so any server can route a message to any user.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Message Ordering</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Messages in a channel must appear in a consistent order for all participants. With distributed servers processing messages concurrently, wall-clock time is insufficient. Requires a logical ordering mechanism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Channel Fan-out</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A message in a 100K-member channel must be delivered to all online members within 100ms. Members are spread across hundreds of WebSocket servers. This is a distributed pub/sub problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Presence at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>20M users constantly changing status. Naive approach: broadcast every status change to every contact. For a user with 500 contacts, 20M status changes means 10 billion broadcasts/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Full-text search across billions of messages with access control. A user must only see messages from channels they belong to. Elasticsearch handles text search but enforcing per-user permissions at query time is non-trivial.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Authentication</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Standard OAuth/SAML for enterprise SSO. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> WebSocket connection management and message fan-out are the
                  hardest problems. This is where 60% of our design effort should go. An interviewer will
                  probe deeply into how you route a message from sender to all recipients across a distributed
                  server fleet.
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
                    <strong>20M concurrent WebSocket connections</strong> — A single server handles ~65K
                    connections (OS port limit). We need at minimum 310 WebSocket servers just for connections,
                    plus headroom. This rules out any single-server architecture.
                  </li>
                  <li>
                    <strong>10B messages/day = ~115K messages/second</strong> — Each message triggers a
                    database write, a fan-out to channel members, and push notifications for offline users.
                    At 115K msg/s with an average channel size of 50 members, that is 5.75M delivery events
                    per second. No single message broker handles this.
                  </li>
                  <li>
                    <strong>Sub-100ms delivery latency</strong> — The message must traverse: client to
                    gateway, gateway to message service, message service to Kafka, Kafka to fan-out service,
                    fan-out service to recipient's WebSocket server, server to recipient's device. Each hop
                    must be under 15ms. This rules out disk-based queuing for the hot path.
                  </li>
                  <li>
                    <strong>5+ years of searchable message history</strong> — At 10B messages/day with an
                    average size of 200 bytes, that is 2TB/day of raw text. Over 5 years, that is 3.6PB of
                    message data that must be searchable. This requires a dedicated search cluster.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    WebSockets instead of HTTP long polling not because WebSockets are "modern," but because
                    long polling creates a new TCP connection every 30 seconds for 20M users — that is 667K
                    new connections per second, overwhelming any load balancer. The constraint forced the choice.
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
                        <td>WebSocket servers are stateful (holding connections) while message processing is stateless. Coupling them means scaling WebSocket capacity also scales message processing needlessly, wasting resources. A WebSocket server crash would also take down message persistence logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation but SOA typically implies synchronous communication and shared databases. Real-time messaging requires async event-driven communication between WebSocket layer and business logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>WebSocket Gateway scales independently from Message Service. Kafka provides async event bus for fan-out. Each service owns its data store. Presence Service can use a completely different scaling strategy than Search Service. The event-driven nature matches the inherently event-driven domain of messaging.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The event-driven microservices architecture is chosen because
                  a chat application is inherently event-driven — every message is an event that triggers
                  multiple downstream actions (persist, fan-out, notify, index). The architecture mirrors
                  the domain. Additionally, the stateful nature of WebSocket connections demands that the
                  connection layer be separated from the stateless processing layer so they can scale
                  independently.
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
                      desc: 'Draw the boxes and arrows. Identify the WebSocket layer, message processing layer, storage layer, and supporting services. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into real-time message delivery. Design the WebSocket connection management, message routing across servers, and fan-out strategy. This is where you prove depth.',
                    },
                    {
                      title: 'Message Storage & Access Patterns',
                      desc: 'Define the data model based on how messages are queried: by channel + time range, by search terms, by user. The access pattern drives the schema and database choice.',
                    },
                    {
                      title: 'Supporting Systems',
                      desc: 'Design presence tracking, typing indicators, file sharing, and search. Each has its own scaling characteristics and acceptable latency budgets.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the Redis cluster have enough memory for 20M connection mappings? Does the Cassandra cluster handle 115K writes/second? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "use WebSockets" without explaining why. The interviewer
                    wants to see you evaluate alternatives (long polling, SSE) and derive WebSockets as the
                    optimal choice based on the bidirectional, low-latency, high-frequency nature of chat.
                    The reasoning IS the answer, not the technology name.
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
                      <li>Users can send and receive messages in real time</li>
                      <li>Support for 1-on-1 direct messages and group channels</li>
                      <li>Channels can be public (open to workspace) or private (invite-only)</li>
                      <li>Message threading (replies to specific messages)</li>
                      <li>Typing indicators and read receipts</li>
                      <li>Online/offline/away presence status</li>
                      <li>File and image sharing within messages</li>
                      <li>Full-text search across message history</li>
                      <li>Push notifications for offline users</li>
                      <li>Message reactions (emoji responses)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Message delivery latency under 100ms (p99)</li>
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Messages must never be lost (durability)</li>
                      <li>Messages must appear in consistent order per channel</li>
                      <li>Support for 20M+ concurrent WebSocket connections</li>
                      <li>Horizontal scalability for all components</li>
                      <li>5+ years of searchable message history</li>
                      <li>End-to-end encryption for DMs (optional, enterprise)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-100ms message delivery"</strong> — This eliminates any design that involves
                    polling or pull-based message retrieval. The system must push messages to recipients
                    proactively via persistent connections. This single requirement mandates WebSockets and
                    an in-memory connection registry.
                    <br /><br />
                    <strong>"Messages must appear in consistent order"</strong> — This does NOT mean globally
                    ordered (which would require a single serialization point and destroy throughput). It means
                    per-channel ordering: within channel X, all members see messages in the same sequence.
                    This is achievable with per-channel sequence numbers without global coordination.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core messaging infrastructure: real-time delivery,
                    message storage, presence, channels, file sharing, and search. We will not cover
                    video/voice calling, Slack apps/integrations, or workflow automations in detail,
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
                    <div className="estimation-card__value">80M</div>
                    <div className="estimation-card__label">Daily Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">20M</div>
                    <div className="estimation-card__label">Concurrent Connections</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">Messages/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115K</div>
                    <div className="estimation-card__label">Messages/Second</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Message Write QPS</td>
                        <td>10B / 86,400s</td>
                        <td><code>~115,000</code></td>
                        <td>Too high for a single database. Requires partitioned writes across a distributed database cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Message QPS</td>
                        <td>115K x 3 (peak factor)</td>
                        <td><code>~350,000</code></td>
                        <td>Must design for peak, not average. Auto-scaling and back-pressure mechanisms required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Servers</td>
                        <td>20M / 65K per server</td>
                        <td><code>~310 servers</code></td>
                        <td>Large stateful fleet. Need connection registry so any message service can locate any user.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fan-out Events/sec</td>
                        <td>115K msgs x 50 avg members</td>
                        <td><code>~5.75M/s</code></td>
                        <td>Each message triggers delivery to N members. This is the true throughput bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Message Storage</td>
                        <td>10B x 200 bytes avg</td>
                        <td><code>~2 TB/day</code></td>
                        <td>Manageable for a Cassandra cluster. 730 TB/year — need storage tiering for old messages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connection State Memory</td>
                        <td>20M users x 256 bytes state</td>
                        <td><code>~5 GB</code></td>
                        <td>Fits comfortably in a small Redis cluster. Connection registry is memory-feasible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily File Uploads</td>
                        <td>100M files x 5MB avg</td>
                        <td><code>~500 TB/day</code></td>
                        <td>Must use object storage (S3). Cannot proxy through app servers at this volume.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Fan-out is the Bottleneck</strong>
                    The raw message QPS (115K/s) is manageable. The real challenge is the{' '}
                    <strong>fan-out amplification</strong>: each message must be delivered to every online
                    member of its channel. With an average channel size of 50, the system must perform
                    5.75 million delivery events per second. This is an order of magnitude harder than
                    just persisting messages and is the primary scaling challenge.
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
                      title: 'Why WebSocket Gateways?',
                      desc: 'Constraint: sub-100ms bidirectional message delivery for 20M concurrent users. HTTP is request-response: the server cannot push messages to the client without the client asking first. Long polling works but creates 667K new TCP connections/second (20M / 30s polling interval) — overwhelming. WebSockets maintain a persistent TCP connection, enabling the server to push messages instantly. The gateway layer is separate from business logic because it is stateful (holds connections) and scales differently from stateless message processing.',
                    },
                    {
                      title: 'Why a Connection Manager (Redis)?',
                      desc: 'Constraint: When user A sends a message to channel X, the system must know which WebSocket server each online member of channel X is connected to. With 310+ WebSocket servers, this requires a global registry mapping user_id to server_id. Redis is chosen because the lookup must be sub-millisecond (it is in the hot path of every message delivery). The registry is ~5GB — fits in a single Redis instance but we use a cluster for availability.',
                    },
                    {
                      title: 'Why Kafka as the Message Bus?',
                      desc: 'Constraint: A single message triggers 5+ downstream actions: persist to database, fan-out to channel members, send push notifications, update search index, update unread counts. If the Message Service called each downstream service synchronously, a slow Search Service would delay message delivery. Kafka decouples these: Message Service publishes one event, each downstream service consumes independently. Kafka also provides ordering guarantees per partition — we partition by channel_id so all messages for a channel are processed in order.',
                    },
                    {
                      title: 'Why Cassandra for Message Storage?',
                      desc: 'Constraint: 115K writes/second, messages always queried by channel_id + timestamp (scrollback). Cassandra\'s data model is perfect: partition key = channel_id, clustering key = timestamp. All messages for a channel are co-located on the same partition, making scrollback a single-partition range scan — the fastest operation Cassandra supports. No JOINs needed. PostgreSQL would require sharding, and even sharded, it cannot match Cassandra\'s write throughput at this scale.',
                    },
                    {
                      title: 'Why Redis for Presence?',
                      desc: 'Constraint: 20M users with presence status that changes frequently (every time someone opens/closes the app). Each status change must be visible to the user\'s contacts within 5 seconds. Redis sorted sets with TTL-based expiry provide the perfect primitive: ZADD user_id current_timestamp to mark "alive," then any user with a timestamp older than 30s is considered offline. Heartbeats update the timestamp every 15 seconds. No database writes needed — this is purely ephemeral state.',
                    },
                    {
                      title: 'Why Elasticsearch for Search?',
                      desc: 'Constraint: Full-text search across 3.6PB of message history with per-user access control (users can only search channels they belong to). Relational databases use B-tree indexes — useless for full-text queries like "find messages containing deployment AND failed." Elasticsearch uses inverted indexes with tokenizers designed for text search. Access control is enforced by filtering on channel_id at query time — the user\'s channel membership list is fetched from Redis and included as a filter clause.',
                    },
                    {
                      title: 'Why S3 for File Storage?',
                      desc: 'Constraint: 500TB/day of file uploads. Files are write-once, read-many, never modified. S3 is an object store designed for exactly this: unlimited capacity, automatic replication, lifecycle policies to move old files to cheaper tiers. A CDN (CloudFront) sits in front for read performance. Files are never proxied through app servers — clients upload directly to S3 via pre-signed URLs.',
                    },
                    {
                      title: 'Why a Separate Push Notification Service?',
                      desc: 'Constraint: When a user is offline (no active WebSocket connection), they must still receive messages via APNs (iOS) or FCM (Android). This service consumes from Kafka, checks the connection registry (is the user online?), and only sends push notifications to offline users. It must be separate because push notification delivery has completely different scaling characteristics (batching, rate limiting by Apple/Google) than real-time WebSocket delivery.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use WebSockets." We started
                    with constraints (latency, throughput, connection count) and derived the technology choices.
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows an event-driven microservices architecture with a dedicated real-time layer.
                  Data flows through the system as events, with{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> serving as the central nervous system.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, height: 'auto', fontFamily: 'inherit' }}>
                    {/* Background */}
                    <defs>
                      <linearGradient id="chatGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e293b" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                      <linearGradient id="chatGradBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>
                      <linearGradient id="chatGradGreen" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="chatGradPurple" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#7c3aed" />
                      </linearGradient>
                      <linearGradient id="chatGradOrange" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <linearGradient id="chatGradRed" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <marker id="chatArrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="28" textAnchor="middle" fill="#f1f5f9" fontSize="15" fontWeight="700">Chat Application — High-Level Architecture</text>

                    {/* Layer 1: Clients */}
                    <rect x="30" y="45" width="840" height="55" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                    <text x="50" y="67" fill="#94a3b8" fontSize="10" fontWeight="600">CLIENT LAYER</text>
                    <rect x="100" y="62" width="100" height="30" rx="6" fill="url(#chatGradBlue)" />
                    <text x="150" y="81" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Web App</text>
                    <rect x="220" y="62" width="100" height="30" rx="6" fill="url(#chatGradBlue)" />
                    <text x="270" y="81" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">iOS App</text>
                    <rect x="340" y="62" width="100" height="30" rx="6" fill="url(#chatGradBlue)" />
                    <text x="390" y="81" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Android App</text>
                    <rect x="460" y="62" width="100" height="30" rx="6" fill="url(#chatGradBlue)" />
                    <text x="510" y="81" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Desktop App</text>
                    <text x="620" y="81" fill="#94a3b8" fontSize="10" fontStyle="italic">WebSocket + REST</text>

                    {/* Arrow: Clients to Gateway */}
                    <line x1="350" y1="100" x2="350" y2="125" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#chatArrow)" />

                    {/* Layer 2: Edge / Gateway */}
                    <rect x="30" y="130" width="840" height="60" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                    <text x="50" y="152" fill="#94a3b8" fontSize="10" fontWeight="600">EDGE LAYER</text>
                    <rect x="140" y="147" width="130" height="32" rx="6" fill="url(#chatGradGreen)" />
                    <text x="205" y="167" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Load Balancer</text>
                    <rect x="300" y="147" width="160" height="32" rx="6" fill="url(#chatGradGreen)" />
                    <text x="380" y="167" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">WebSocket Gateway</text>
                    <rect x="490" y="147" width="130" height="32" rx="6" fill="url(#chatGradGreen)" />
                    <text x="555" y="167" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">API Gateway</text>
                    <rect x="650" y="147" width="120" height="32" rx="6" fill="url(#chatGradGreen)" />
                    <text x="710" y="167" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">CDN (Files)</text>

                    {/* Arrow: Gateway to Services */}
                    <line x1="380" y1="190" x2="380" y2="215" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#chatArrow)" />

                    {/* Layer 3: Services */}
                    <rect x="30" y="220" width="840" height="90" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                    <text x="50" y="242" fill="#94a3b8" fontSize="10" fontWeight="600">SERVICE LAYER</text>
                    <rect x="55" y="252" width="120" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="115" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Connection</text>
                    <text x="115" y="284" textAnchor="middle" fill="#fff" fontSize="9">Manager</text>
                    <rect x="195" y="252" width="120" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="255" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Message</text>
                    <text x="255" y="284" textAnchor="middle" fill="#fff" fontSize="9">Service</text>
                    <rect x="335" y="252" width="120" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="395" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Channel</text>
                    <text x="395" y="284" textAnchor="middle" fill="#fff" fontSize="9">Service</text>
                    <rect x="475" y="252" width="120" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="535" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Presence</text>
                    <text x="535" y="284" textAnchor="middle" fill="#fff" fontSize="9">Service</text>
                    <rect x="615" y="252" width="120" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="675" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">File</text>
                    <text x="675" y="284" textAnchor="middle" fill="#fff" fontSize="9">Service</text>
                    <rect x="755" y="252" width="100" height="45" rx="6" fill="url(#chatGradPurple)" />
                    <text x="805" y="270" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Push</text>
                    <text x="805" y="284" textAnchor="middle" fill="#fff" fontSize="9">Notification</text>

                    {/* Arrow: Services to Kafka */}
                    <line x1="400" y1="310" x2="400" y2="340" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#chatArrow)" />

                    {/* Layer 4: Event Bus */}
                    <rect x="30" y="345" width="840" height="55" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                    <text x="50" y="367" fill="#94a3b8" fontSize="10" fontWeight="600">EVENT BUS</text>
                    <rect x="150" y="360" width="200" height="30" rx="6" fill="url(#chatGradOrange)" />
                    <text x="250" y="379" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Apache Kafka</text>
                    <text x="420" y="379" fill="#94a3b8" fontSize="9" fontStyle="italic">Topics: messages, presence, notifications, file-events, search-index</text>

                    {/* Arrow: Kafka to Data */}
                    <line x1="400" y1="400" x2="400" y2="425" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#chatArrow)" />

                    {/* Layer 5: Data Layer */}
                    <rect x="30" y="430" width="840" height="90" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                    <text x="50" y="452" fill="#94a3b8" fontSize="10" fontWeight="600">DATA LAYER</text>
                    <rect x="60" y="460" width="130" height="45" rx="6" fill="url(#chatGradRed)" />
                    <text x="125" y="478" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Cassandra</text>
                    <text x="125" y="492" textAnchor="middle" fill="#fff" fontSize="8">Messages</text>
                    <rect x="210" y="460" width="130" height="45" rx="6" fill="url(#chatGradRed)" />
                    <text x="275" y="478" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">PostgreSQL</text>
                    <text x="275" y="492" textAnchor="middle" fill="#fff" fontSize="8">Users, Channels</text>
                    <rect x="360" y="460" width="130" height="45" rx="6" fill="url(#chatGradRed)" />
                    <text x="425" y="478" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Redis Cluster</text>
                    <text x="425" y="492" textAnchor="middle" fill="#fff" fontSize="8">Connections, Presence</text>
                    <rect x="510" y="460" width="130" height="45" rx="6" fill="url(#chatGradRed)" />
                    <text x="575" y="478" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Elasticsearch</text>
                    <text x="575" y="492" textAnchor="middle" fill="#fff" fontSize="8">Search Index</text>
                    <rect x="660" y="460" width="130" height="45" rx="6" fill="url(#chatGradRed)" />
                    <text x="725" y="478" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">AWS S3</text>
                    <text x="725" y="492" textAnchor="middle" fill="#fff" fontSize="8">Files & Media</text>

                    {/* Data flow labels */}
                    <text x="450" y="555" textAnchor="middle" fill="#64748b" fontSize="10">Arrows indicate primary data flow direction. Kafka decouples all write-path operations.</text>

                    {/* Side annotations */}
                    <rect x="30" y="565" width="840" height="45" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
                    <text x="50" y="585" fill="#94a3b8" fontSize="10" fontWeight="600">MONITORING</text>
                    <rect x="150" y="572" width="120" height="28" rx="6" fill="#334155" />
                    <text x="210" y="590" textAnchor="middle" fill="#f1f5f9" fontSize="9" fontWeight="600">Prometheus</text>
                    <rect x="290" y="572" width="100" height="28" rx="6" fill="#334155" />
                    <text x="340" y="590" textAnchor="middle" fill="#f1f5f9" fontSize="9" fontWeight="600">Grafana</text>
                    <rect x="410" y="572" width="140" height="28" rx="6" fill="#334155" />
                    <text x="480" y="590" textAnchor="middle" fill="#f1f5f9" fontSize="9" fontWeight="600">Distributed Tracing</text>
                    <rect x="570" y="572" width="120" height="28" rx="6" fill="#334155" />
                    <text x="630" y="590" textAnchor="middle" fill="#f1f5f9" fontSize="9" fontWeight="600">Log Aggregation</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Web, desktop, and mobile applications. Each client maintains a persistent WebSocket connection for real-time messaging and uses REST APIs for non-real-time operations (channel management, search, file uploads). Why both WebSocket and REST? Because not every operation requires real-time push. Creating a channel, updating a profile, or uploading a file are request-response operations that fit REST naturally. Mixing them into WebSocket would complicate the protocol unnecessarily.',
                    },
                    {
                      title: 'Edge Layer (LB + WebSocket Gateway + API Gateway + CDN)',
                      desc: 'Four components work together: Load Balancer distributes new WebSocket connections using consistent hashing (same user reconnects to the same server when possible). WebSocket Gateway holds persistent connections and forwards messages to the service layer. API Gateway handles REST requests with auth, rate limiting, and routing. CDN serves uploaded files. Why separate WebSocket and API gateways? Because they have fundamentally different scaling profiles — WebSocket servers are stateful and connection-bound; API servers are stateless and CPU-bound.',
                    },
                    {
                      title: 'Service Layer (6 Microservices)',
                      desc: 'Each service owns a bounded context: Connection Manager (user-to-server mapping), Message Service (validation, persistence, ordering), Channel Service (CRUD, membership, permissions), Presence Service (online status, heartbeats), File Service (upload/download orchestration), Push Notification Service (offline delivery via APNs/FCM). Why 6 services? Each has a distinct scaling profile. Presence changes at 20M heartbeats every 15 seconds; Message Service handles 115K writes/second; Push Service batches to external APIs with their own rate limits.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Kafka provides the central nervous system for async communication. Topics are partitioned by channel_id for ordering guarantees. Why Kafka and not RabbitMQ? Kafka provides ordered, durable, replayable message logs. If the Search Service falls behind, it can replay from its last committed offset. RabbitMQ deletes messages after consumption — no replay possible. For a messaging system where data loss is unacceptable, Kafka\'s durability model is essential.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'Cassandra for messages (write-heavy, partitioned by channel_id), PostgreSQL for users and channels (ACID transactions for membership changes), Redis for ephemeral state (connections, presence, unread counts), Elasticsearch for full-text search, S3 for file blobs. Why five different stores? Because no single database excels at all access patterns. Cassandra handles 115K message writes/second but cannot do full-text search. Elasticsearch searches brilliantly but is not designed for high-frequency writes of individual messages.',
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

          {/* ============ REAL-TIME MESSAGING PROTOCOL ============ */}
          <section id="realtime-messaging">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Deep Dive: Real-Time Messaging Protocol
                </h2>
                <p>
                  The choice of communication protocol between client and server is the most foundational
                  decision in a chat system. It determines latency, scalability, resource usage, and the
                  complexity of the entire infrastructure. Let us evaluate the three options and derive
                  the optimal choice.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Protocol Comparison
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Protocol</th>
                        <th>Direction</th>
                        <th>Latency</th>
                        <th>Connections</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HTTP Long Polling</td>
                        <td>Client pulls; server holds request until data is available</td>
                        <td>100-500ms (new TCP handshake on every response)</td>
                        <td>20M new connections every 30s = 667K conn/s</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Rejected</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server-Sent Events (SSE)</td>
                        <td>Server pushes to client (unidirectional)</td>
                        <td>10-50ms for server push</td>
                        <td>Persistent, but client still needs HTTP POST to send messages</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Suboptimal</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket</td>
                        <td>Full-duplex bidirectional over single TCP connection</td>
                        <td>1-10ms (no handshake overhead)</td>
                        <td>Persistent, single connection for both send and receive</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Selected</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Why WebSocket wins:</strong> Chat requires bidirectional communication — users both
                  send and receive messages. SSE only supports server-to-client push; sending a message would
                  require a separate HTTP POST, doubling the connection count and adding latency. WebSocket
                  provides full-duplex communication on a single TCP connection, halving the resource usage
                  compared to SSE + HTTP POST.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  WebSocket Connection Lifecycle
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'HTTP Upgrade Handshake',
                      desc: 'Client sends HTTP GET with Upgrade: websocket header. The load balancer routes this to a WebSocket Gateway server using consistent hashing on user_id (so reconnections go to the same server when possible, reducing state migration). The server responds with 101 Switching Protocols.',
                    },
                    {
                      title: 'Authentication on Connect',
                      desc: 'Immediately after the WebSocket handshake, the client sends an auth frame containing a JWT token. The gateway validates the JWT (checking signature, expiry, workspace membership). If invalid, the connection is closed with code 4001. This happens once per connection, not per message — amortizing auth cost.',
                    },
                    {
                      title: 'Connection Registration',
                      desc: 'Upon successful auth, the gateway registers the connection in Redis: SET user:u123:conn ws-server-42 with a TTL of 60 seconds. It also subscribes to a Redis Pub/Sub channel for this user (user:u123:messages). This enables any service to push messages to this user by publishing to their Redis channel.',
                    },
                    {
                      title: 'Channel Subscription',
                      desc: 'The gateway loads the user\'s channel membership list from the Channel Service and subscribes to Redis Pub/Sub channels for each (channel:ch456). Now, any message published to channel:ch456 will be received by this gateway and forwarded to the user\'s WebSocket.',
                    },
                    {
                      title: 'Heartbeat Loop',
                      desc: 'Every 15 seconds, the client sends a ping frame; the server responds with pong. If the server does not receive a ping within 45 seconds, it considers the connection dead and cleans up. This handles network disconnections that do not generate TCP FIN/RST packets (e.g., user walks into a tunnel).',
                    },
                    {
                      title: 'Graceful Disconnection',
                      desc: 'On disconnect (intentional or timeout), the gateway removes the user from Redis connection registry, unsubscribes from all channels, and publishes a presence:offline event. The Presence Service picks this up and broadcasts to the user\'s contacts.',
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
                  Message Delivery Flow
                </h3>
                <p>
                  Let us trace a single message from sender to all recipients:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Message Flow (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. User A sends message to channel "engineering" via WebSocket
   -> WS Gateway receives frame: { type: "message", channel_id: "ch_eng", text: "deploy v2.1" }

2. WS Gateway forwards to Message Service (via gRPC, <5ms)
   -> Message Service validates: user is member of channel, message size < 4KB, rate limit OK

3. Message Service assigns sequence number (per-channel atomic counter in Redis)
   -> INCR channel:ch_eng:seq -> returns 148,293
   -> message_id = snowflake_id(), seq = 148293

4. Message Service publishes to Kafka topic "messages", partition = hash(ch_eng) % N
   -> Guarantees ordering: all messages for ch_eng go to same partition, processed in order

5. Kafka consumers (Fan-out Workers) pick up the message:
   a) Persistence Worker -> writes to Cassandra (channel_id, seq, message_data)
   b) Fan-out Worker -> looks up channel members, publishes to Redis Pub/Sub: channel:ch_eng
   c) Search Indexer -> writes to Elasticsearch (async, eventual consistency OK)
   d) Notification Worker -> checks who is offline, sends push notifications
   e) Unread Counter -> INCR unread:user_id:ch_eng in Redis for each offline member

6. All WS Gateways subscribed to channel:ch_eng receive the message from Redis Pub/Sub
   -> Each gateway forwards to all locally-connected members of the channel

7. Recipient clients receive the message via WebSocket, render in UI
   -> Total latency: 30-80ms (sender to all online recipients)`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Redis Pub/Sub for Fan-out (Not Kafka Directly)?</strong>
                    <br />
                    Kafka provides durable, ordered event processing — but Kafka consumers are server-side
                    processes, not WebSocket connections. We need to bridge from Kafka (durable event log)
                    to WebSocket Gateways (stateful connection holders). <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    Pub/Sub provides this bridge: it is in-memory, sub-millisecond delivery, and supports
                    the channel-based subscription model that maps perfectly to our chat channels. The
                    trade-off: Redis Pub/Sub is fire-and-forget (no durability). But durability is already
                    handled by Kafka and Cassandra — Redis Pub/Sub only needs to deliver to currently-connected
                    gateways.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Connection Failures and Message Recovery</strong>
                    <br />
                    When a user reconnects after a temporary disconnection, they may have missed messages
                    that were published to Redis Pub/Sub while they were offline. The client tracks its
                    last received sequence number per channel. On reconnection, it sends a "sync" request:
                    "give me all messages in channel X with sequence number greater than 148,290." The
                    Message Service queries Cassandra for this gap-fill. This ensures zero message loss
                    even with unreliable connections.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MESSAGE STORAGE & RETRIEVAL ============ */}
          <section id="message-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Deep Dive: Message Storage & Retrieval
                </h2>
                <p>
                  Messages are the core data of a chat application. The storage system must handle
                  115K writes/second while supporting fast scrollback queries (load older messages)
                  and never losing a single message. The access patterns are remarkably predictable,
                  which lets us optimize the data model aggressively.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Data Model: Cassandra Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL (Cassandra Query Language)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Primary message table: optimized for scrollback queries
-- Access pattern: "Get messages in channel X, ordered by time, paginated"
CREATE TABLE messages (
    channel_id    UUID,           -- Partition key: co-locates all channel messages
    message_id    TIMEUUID,       -- Clustering key: auto-sorted by time (embedded timestamp)
    sender_id     UUID,
    content       TEXT,
    message_type  TEXT,           -- 'text', 'file', 'system', 'thread_reply'
    thread_id     UUID,           -- NULL for top-level messages, parent message_id for replies
    attachments   LIST<FROZEN<attachment>>,
    reactions     MAP<TEXT, FROZEN<SET<UUID>>>,  -- emoji -> set of user_ids
    edited_at     TIMESTAMP,
    deleted       BOOLEAN,
    seq_num       BIGINT,         -- Per-channel sequence number for ordering
    created_at    TIMESTAMP,
    PRIMARY KEY (channel_id, message_id)
) WITH CLUSTERING ORDER BY (message_id DESC)  -- Latest messages first
  AND compaction = {'class': 'TimeWindowCompactionStrategy', 'compaction_window_size': 1, 'compaction_window_unit': 'DAYS'}
  AND default_time_to_live = 157680000;  -- 5 years TTL

-- Thread messages: optimized for "load replies to message X"
CREATE TABLE thread_messages (
    thread_id     UUID,           -- Partition key: the parent message_id
    message_id    TIMEUUID,
    sender_id     UUID,
    content       TEXT,
    attachments   LIST<FROZEN<attachment>>,
    created_at    TIMESTAMP,
    PRIMARY KEY (thread_id, message_id)
) WITH CLUSTERING ORDER BY (message_id ASC);  -- Oldest first in threads

-- User's channel list with unread tracking
CREATE TABLE user_channels (
    user_id       UUID,
    channel_id    UUID,
    last_read_seq BIGINT,         -- Sequence number of last read message
    muted         BOOLEAN,
    joined_at     TIMESTAMP,
    PRIMARY KEY (user_id, channel_id)
);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Why This Schema Design
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Design Decision</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partition by channel_id</td>
                        <td>The dominant query is "get messages in channel X." Partitioning by channel_id means this is a single-partition read — the fastest Cassandra operation. All messages for a channel live on the same set of nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TIMEUUID as clustering key</td>
                        <td>TIMEUUID embeds a timestamp and is unique. Using it as the clustering key means messages are automatically sorted by time within each partition, without requiring a secondary index. Scrollback becomes a simple range query.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DESC clustering order</td>
                        <td>Users always want the latest messages first when opening a channel. DESC ordering means the first page is a sequential disk read of the most recent rows — no sorting required at query time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TimeWindowCompactionStrategy</td>
                        <td>Messages are time-series data: recent messages are read frequently, old messages rarely. TWCS groups SSTables by time window, so compacting old data does not disturb recent data. This reduces read amplification for the hot path (recent messages).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate thread_messages table</td>
                        <td>Thread replies are queried by thread_id, not channel_id. Storing them in the messages table would mean a thread query scans the entire channel partition. A separate table with thread_id as partition key makes thread loading a single-partition read.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reactions as MAP</td>
                        <td>Reactions are denormalized into the message row to avoid a JOIN. The MAP type maps emoji string to a set of user_ids. Adding a reaction is an atomic UPDATE to the set. This avoids a separate reactions table and a costly read-time JOIN.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Pagination Strategy: Cursor-Based Scrollback
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL Query</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- First page: get the 50 most recent messages in channel
SELECT * FROM messages
WHERE channel_id = ?
LIMIT 50;

-- Subsequent pages: get the next 50 messages BEFORE the cursor
-- cursor = message_id of the oldest message on the current page
SELECT * FROM messages
WHERE channel_id = ?
  AND message_id < ?   -- cursor (TIMEUUID comparison = timestamp comparison)
LIMIT 50;`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why TIMEUUID Cursors (Not Offset)</strong>
                    <br />
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> does not support OFFSET natively — and
                    even in databases that do, offset pagination requires scanning and discarding rows. With
                    TIMEUUID cursors, the query says "give me rows where message_id is less than this UUID."
                    Cassandra jumps directly to that position in the sorted clustering key index — O(1) seek
                    regardless of how deep into the history the user has scrolled. A user scrolling to page
                    10,000 pays the same cost as page 1.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Hot Channel Partitioning
                </h3>
                <p>
                  A large public channel (e.g., #company-announcements with 100K members) can become a
                  hot partition — all reads and writes for that channel hit the same Cassandra nodes.
                  We mitigate this with <strong>bucket-based sub-partitioning</strong>:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL (Bucketed Messages)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- For channels with >10K members, use time-bucketed partitions
CREATE TABLE messages_bucketed (
    channel_id    UUID,
    time_bucket   TEXT,           -- e.g., '2026-02-16' (daily bucket)
    message_id    TIMEUUID,
    sender_id     UUID,
    content       TEXT,
    -- ... other columns ...
    PRIMARY KEY ((channel_id, time_bucket), message_id)
) WITH CLUSTERING ORDER BY (message_id DESC);

-- Query: get recent messages (today's bucket first, then yesterday, etc.)
-- Application layer manages bucket traversal for pagination`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Bucketing Works</strong>
                    <br />
                    By making the partition key (channel_id, time_bucket), each day's messages go to a
                    different partition (and likely different nodes). A hot channel with 50K messages/day
                    is split across 365 partitions per year. Reads for the current day hit only today's
                    partition. The trade-off: scrollback across day boundaries requires querying multiple
                    partitions sequentially. Since 95% of reads are for recent messages, this is an
                    acceptable cost.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRESENCE & TYPING INDICATORS ============ */}
          <section id="presence-typing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🟢</span>
                  Deep Dive: Presence & Typing Indicators
                </h2>
                <p>
                  Presence (online/offline/away status) and typing indicators seem simple but are
                  deceptively hard at scale. The naive approach — broadcasting every status change to
                  every contact — creates a combinatorial explosion that can easily generate more
                  network traffic than the actual messages.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Naive Approach (and Why It Fails)
                </h3>
                <p>
                  Simple approach: when user A comes online, send "A is online" to every member of every
                  channel A belongs to. With 20M users, an average of 15 channels per user, and 50 members
                  per channel, a single status change triggers 750 notifications. With 20M users changing
                  status multiple times per day, this generates <strong>billions of unnecessary broadcasts daily</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Presence System Design
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Implementation</th>
                        <th>Why This Approach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Heartbeat</td>
                        <td>Client sends ping every 15s. Server updates <TechTooltip techId="redis">Redis</TechTooltip> sorted set: ZADD presence user_id current_timestamp</td>
                        <td>Sorted set supports efficient range queries: "which users were active in the last 30 seconds?" Users with timestamps older than 30s are considered offline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Status Transitions</td>
                        <td>Online → Away after 5 min idle. Away → Offline after 30s without heartbeat.</td>
                        <td>Three states reduce broadcast noise. A user going from Online to Away does not trigger notifications — only Online→Offline and Offline→Online do.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lazy Broadcast</td>
                        <td>Presence changes are NOT pushed proactively. Instead, clients query presence when rendering a channel member list.</td>
                        <td>Most presence data is never viewed — broadcasting it wastes bandwidth. Querying on demand means we only compute presence for channels the user actually opens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small Channel Optimization</td>
                        <td>For DMs and channels with fewer than 20 members, push presence changes proactively via WebSocket.</td>
                        <td>In a 1-on-1 DM, the user expects to see "John is online" immediately. The broadcast cost is trivial (1 recipient). For small channels, the UX benefit outweighs the cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Query API</td>
                        <td>GET /api/v1/presence?user_ids=u1,u2,...,u50 returns status for up to 50 users in one call.</td>
                        <td>When opening a channel, the client needs presence for all visible members. One batched Redis MGET is far cheaper than 50 individual queries.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Typing Indicators
                </h3>
                <p>
                  Typing indicators ("Alice is typing...") are ephemeral events with a very short
                  lifetime (typically 3-5 seconds). They have two key properties that simplify the design:
                </p>
                <ul className="inline-list">
                  <li><strong>Lossy is acceptable:</strong> Missing a typing indicator has zero impact on functionality. It is purely a UX enhancement.</li>
                  <li><strong>Short-lived:</strong> Typing state expires after 5 seconds if not refreshed. No persistence needed.</li>
                  <li><strong>Small audience:</strong> Only shown to users currently viewing the same channel.</li>
                </ul>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Typing Indicator Protocol</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Client-side: send typing event when user starts typing
// Throttled to once every 3 seconds to avoid flooding
onKeyPress() {
  if (now - lastTypingSent > 3000) {
    ws.send({ type: "typing", channel_id: "ch_eng", user_id: "u123" });
    lastTypingSent = now;
  }
}

// Server-side: forward ONLY to users with the channel currently open
// Do NOT persist. Do NOT send via Kafka. Direct WebSocket relay only.
onTypingEvent(event) {
  const activeViewers = getChannelActiveViewers(event.channel_id);  // from Redis
  activeViewers.forEach(viewer => {
    if (viewer.user_id !== event.user_id) {
      sendToWebSocket(viewer.user_id, { type: "typing", user_id: event.user_id });
    }
  });
}

// Client-side: auto-expire typing indicator after 5 seconds
// If no refresh received, remove "Alice is typing..." from UI`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Typing Indicators Bypass Kafka</strong>
                    <br />
                    Typing events are fire-and-forget, ephemeral, and high-frequency. Putting them through
                    Kafka would add 10-50ms of latency (unnecessary for a UX hint), consume Kafka throughput
                    for events that are never persisted, and pollute the message log with millions of
                    disposable events. Instead, typing events go directly from WebSocket Gateway to Redis
                    Pub/Sub to other gateways — the fastest possible path. If one is lost, the user just
                    does not see "Alice is typing" for 3 seconds. No harm done.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CHANNELS & PERMISSIONS ============ */}
          <section id="channels-permissions">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  Deep Dive: Group Channels & Permissions
                </h2>
                <p>
                  Channels are the organizational unit of a chat application. The permission model determines
                  who can read messages, who can post, who can invite members, and who can administer the
                  channel. At enterprise scale, this becomes a complex RBAC (Role-Based Access Control)
                  problem that must be evaluated on every single message send and read.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Channel Types
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Channel Type</th>
                        <th>Visibility</th>
                        <th>Membership</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Public Channel</td>
                        <td>Discoverable by all workspace members</td>
                        <td>Anyone can join without invitation</td>
                        <td>#general, #engineering, #random</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Private Channel</td>
                        <td>Hidden from non-members</td>
                        <td>Invite-only by existing members or admins</td>
                        <td>#leadership-team, #project-alpha</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Direct Message (DM)</td>
                        <td>Visible only to participants</td>
                        <td>Exactly 2 users, created implicitly</td>
                        <td>Alice and Bob</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Group DM</td>
                        <td>Visible only to participants</td>
                        <td>3-9 users, created explicitly</td>
                        <td>Design team quick chat</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Channel</td>
                        <td>Cross-workspace visibility</td>
                        <td>Members from different organizations</td>
                        <td>Vendor-client collaboration</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  RBAC Permission Model
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">PostgreSQL Schema (Channels & Permissions)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Channel metadata (PostgreSQL for ACID transactions on membership changes)
CREATE TABLE channels (
    channel_id     UUID PRIMARY KEY,
    workspace_id   UUID NOT NULL,
    channel_name   VARCHAR(80),
    channel_type   ENUM('public', 'private', 'dm', 'group_dm', 'shared'),
    topic          TEXT,
    created_by     UUID REFERENCES users(user_id),
    created_at     TIMESTAMP DEFAULT NOW(),
    is_archived    BOOLEAN DEFAULT FALSE
);

-- Channel membership with role-based permissions
CREATE TABLE channel_members (
    channel_id     UUID REFERENCES channels(channel_id),
    user_id        UUID REFERENCES users(user_id),
    role           ENUM('owner', 'admin', 'member', 'guest'),
    can_post       BOOLEAN DEFAULT TRUE,    -- Can be revoked (read-only guest)
    joined_at      TIMESTAMP DEFAULT NOW(),
    invited_by     UUID REFERENCES users(user_id),
    PRIMARY KEY (channel_id, user_id)
);

-- Index for fast lookup: "which channels does user X belong to?"
CREATE INDEX idx_user_channels ON channel_members(user_id, channel_id);

-- Permission matrix:
-- owner:  all permissions + delete channel + transfer ownership
-- admin:  invite/remove members, pin messages, manage integrations
-- member: send messages, react, upload files, create threads
-- guest:  read messages only (or read + post if can_post = true)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Permission Enforcement Architecture
                </h3>
                <p>
                  Permission checks happen on every message send. At 115K messages/second, querying{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for every permission check
                  is not feasible. The solution is a multi-tier caching strategy:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'L1: In-Memory Cache (per WebSocket Gateway)',
                      desc: 'Each gateway caches the channel membership and role for all locally connected users. When user A sends a message to channel X, the gateway checks its local cache: "Is A a member of X with post permission?" This is a HashMap lookup — nanoseconds. Cache invalidated by Redis Pub/Sub events on membership changes.',
                    },
                    {
                      title: 'L2: Redis Cache (shared across gateways)',
                      desc: 'If the local cache misses (new channel, cold gateway), query Redis: SISMEMBER channel:ch_eng:members u123. Redis returns in <1ms. Channel membership sets are pre-loaded into Redis by the Channel Service on every membership change.',
                    },
                    {
                      title: 'L3: PostgreSQL (source of truth)',
                      desc: 'If Redis misses (rare — only during Redis failover or cold start), fall back to a PostgreSQL query. This is the authoritative source. Results are written back to Redis for future queries. At steady state, <0.1% of permission checks reach this tier.',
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
                    <strong>Cache Invalidation for Permissions</strong>
                    <br />
                    When a user is removed from a channel, the permission cache must be invalidated across
                    all WebSocket Gateways immediately — otherwise the removed user could continue sending
                    messages. The Channel Service publishes a membership_changed event to{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> Pub/Sub. All gateways subscribe to this
                    channel and evict the stale cache entry. Worst-case propagation delay: 50ms. This is a
                    rare operation (membership changes are infrequent compared to messages) so the broadcast
                    cost is acceptable.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FILE SHARING & MEDIA ============ */}
          <section id="file-sharing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📎</span>
                  Deep Dive: File Sharing & Media
                </h2>
                <p>
                  File sharing is a core feature of workplace chat — teams share code snippets, design
                  mockups, PDFs, spreadsheets, and images constantly. At 500TB/day of uploads, the file
                  system must handle massive write volume while providing fast downloads with preview
                  generation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Upload Pipeline
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Client Requests Upload Token',
                      desc: 'Client sends POST /api/v1/files/upload-url with file metadata (name, size, MIME type, channel_id). File Service validates: user is channel member, file size within workspace limits (free: 25MB, paid: 1GB), file type is allowed. Returns a pre-signed S3 URL and a file_id.',
                    },
                    {
                      title: 'Direct-to-S3 Upload',
                      desc: 'Client uploads the file directly to S3 using the pre-signed URL with multipart upload for files over 5MB. The upload bypasses all application servers — S3 handles chunking, retry, and checksum verification. Client reports completion with the S3 ETag.',
                    },
                    {
                      title: 'Async Processing Pipeline',
                      desc: 'S3 event notification triggers a processing Lambda/worker: (a) Virus scan using ClamAV, (b) Generate thumbnail for images (150px, 400px), (c) Generate preview for PDFs (first page as image), (d) Extract text content for search indexing, (e) Compute perceptual hash for duplicate detection. Processing time: 2-15 seconds depending on file type and size.',
                    },
                    {
                      title: 'Message Creation with Attachment',
                      desc: 'Once processing completes, the File Service publishes a file_ready event. The Message Service creates a message in the channel with the file attachment metadata (file_id, thumbnail_url, download_url, file_size). This message flows through the normal message delivery pipeline — Kafka fan-out to all channel members.',
                    },
                    {
                      title: 'CDN-Backed Download',
                      desc: 'When a recipient clicks to view/download, the request goes through the CDN. First access is a cache miss — CDN fetches from S3 origin, caches, and serves. Subsequent downloads served from CDN edge cache. Signed URLs with 24-hour expiry prevent unauthorized access.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  File Storage Architecture
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Storage Tier</th>
                        <th>Age</th>
                        <th>Cost</th>
                        <th>Access Pattern</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="s3">S3</TechTooltip> Standard</td>
                        <td>0-30 days</td>
                        <td>$0.023/GB/mo</td>
                        <td>Frequent access. Files are most viewed within the first week of upload.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Infrequent Access</td>
                        <td>30-180 days</td>
                        <td>$0.0125/GB/mo (46% cheaper)</td>
                        <td>Occasional access. Slightly higher retrieval cost but much lower storage cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Glacier</td>
                        <td>180+ days</td>
                        <td>$0.004/GB/mo (83% cheaper)</td>
                        <td>Rare access. Retrieval takes minutes to hours. For compliance retention.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Cost Impact of Lifecycle Policies</strong>
                    <br />
                    At 500TB/day, storing everything in S3 Standard would cost ~$4.2M/month after one year.
                    With lifecycle policies transitioning to IA after 30 days and Glacier after 180 days,
                    the effective cost drops to ~$1.1M/month — a 74% reduction. At this scale, storage
                    tiering is not an optimization, it is a business-critical cost control measure.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Image & File Preview Generation
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>File Type</th>
                        <th>Preview Strategy</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Images (JPG, PNG, GIF)</td>
                        <td>Generate 150px thumbnail + 400px preview. Convert to WebP for 30% size reduction.</td>
                        <td>Users see an inline preview in the message without loading the full-size image. Saves bandwidth on mobile.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PDFs</td>
                        <td>Render first page as PNG image. Store page count metadata.</td>
                        <td>Users can glance at the document without downloading. Shows "12 pages" to set expectations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code / Text</td>
                        <td>Extract first 10 lines. Detect language for syntax highlighting.</td>
                        <td>Engineers share code constantly. Inline preview with syntax highlighting is the primary use case.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video</td>
                        <td>Extract thumbnail at 1-second mark. Transcode to H.264 for web playback.</td>
                        <td>Users see a preview frame. Click-to-play streams via adaptive bitrate (HLS).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEARCH & MESSAGE HISTORY ============ */}
          <section id="search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Deep Dive: Search & Message History
                </h2>
                <p>
                  "Find that message from last quarter where someone shared the deployment runbook" — this
                  is the quintessential search query in a workplace chat. The search system must handle
                  full-text queries across billions of messages while enforcing per-user access control
                  (you can only search channels you belong to).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Search Architecture
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Message Indexing (Write Path)',
                      desc: 'Search Indexer consumers read from the Kafka "messages" topic. For each message, they extract text content, file metadata, sender info, and channel_id. This data is bulk-indexed into Elasticsearch using the _bulk API with batches of 500 documents. Indexing is async — a message is searchable within 5-30 seconds of being sent. This delay is acceptable because users rarely search for a message they just sent.',
                    },
                    {
                      title: 'Elasticsearch Index Design',
                      desc: 'Messages are indexed with: text (analyzed with standard tokenizer), channel_id (keyword for filtering), sender_id (keyword), workspace_id (keyword), timestamp (date for range queries), file_name (when applicable). Index is partitioned by month (messages-2026-02, messages-2026-01, ...) enabling efficient time-range queries and old index deletion for retention policies.',
                    },
                    {
                      title: 'Access-Controlled Query (Read Path)',
                      desc: 'When user A searches for "deployment runbook": (1) Fetch A\'s channel list from Redis (or Channel Service), (2) Construct Elasticsearch query with bool filter: must match "deployment runbook" AND channel_id IN [ch1, ch2, ..., chN]. This ensures A only sees results from channels they belong to. The channel filter uses a terms query — O(1) per document evaluation in ES.',
                    },
                    {
                      title: 'Ranking & Results',
                      desc: 'Elasticsearch ranks by relevance (TF-IDF / BM25) combined with recency boost. More recent messages score higher. Results include message text with highlighted matches, channel name, sender, and timestamp. Pagination uses search_after for deep scrolling efficiency.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Elasticsearch Index Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Elasticsearch Mapping)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "mappings": {
    "properties": {
      "message_id":   { "type": "keyword" },
      "channel_id":   { "type": "keyword" },
      "workspace_id": { "type": "keyword" },
      "sender_id":    { "type": "keyword" },
      "sender_name":  { "type": "text", "analyzer": "standard" },
      "content":      {
        "type": "text",
        "analyzer": "standard",
        "fields": {
          "exact": { "type": "keyword", "ignore_above": 256 }
        }
      },
      "file_name":    { "type": "text", "analyzer": "standard" },
      "file_type":    { "type": "keyword" },
      "timestamp":    { "type": "date" },
      "has_file":     { "type": "boolean" },
      "thread_id":    { "type": "keyword" }
    }
  },
  "settings": {
    "number_of_shards": 5,
    "number_of_replicas": 1,
    "index.refresh_interval": "5s"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Search Query Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Elasticsearch Query)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// User searches: "deployment runbook" in:#engineering from:@alice
{
  "query": {
    "bool": {
      "must": [
        { "match": { "content": "deployment runbook" } }
      ],
      "filter": [
        { "terms": { "channel_id": ["ch_eng", "ch_ops", "ch_dev", ...] } },
        { "term":  { "channel_id": "ch_eng" } },
        { "term":  { "sender_name.exact": "alice" } },
        { "range": { "timestamp": { "gte": "2025-01-01" } } }
      ]
    }
  },
  "highlight": {
    "fields": { "content": {} }
  },
  "sort": [
    { "_score": "desc" },
    { "timestamp": "desc" }
  ],
  "size": 20,
  "search_after": [0.85, 1708041600000]
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> (Not a Database Full-Text Index)?</strong>
                    <br />
                    PostgreSQL has full-text search capabilities (tsvector/tsquery). Why not use that?
                    Three reasons: (1) Scale — our message table is in Cassandra, which has no full-text search
                    at all. (2) Performance — Elasticsearch uses inverted indexes with skip lists and
                    compressed postings, making multi-term queries 10-100x faster than B-tree-based text
                    search at this scale. (3) Features — Elasticsearch provides built-in highlighting,
                    autocomplete, fuzzy matching, and relevance scoring that would take months to build
                    on top of a relational database.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Search Index Consistency</strong>
                    <br />
                    The Elasticsearch index is <strong>eventually consistent</strong> with the source of truth
                    in Cassandra. A message may be visible in chat 50ms after sending but not appear in
                    search results for 5-30 seconds (Kafka consumer lag + ES refresh_interval). This is
                    an acceptable trade-off: users do not typically search for messages they just sent.
                    If the Search Indexer falls behind, Kafka retains messages for 7 days, allowing it
                    to catch up without data loss.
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
                  The chat application exposes two types of APIs: <strong>REST APIs</strong> for
                  CRUD operations (channels, users, files) and a <strong>WebSocket protocol</strong> for
                  real-time messaging. Every REST endpoint is versioned (<code>/api/v1/</code>) and
                  authenticated via JWT.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  REST API Endpoints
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
                        <td><code>/api/v1/channels</code></td>
                        <td>Create a channel</td>
                        <td>Returns channel_id. Triggers async membership setup. ACID transaction in PostgreSQL ensures channel + creator membership are atomic.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/channels/:id/messages</code></td>
                        <td>Fetch message history (scrollback)</td>
                        <td>Cursor-based pagination. Returns messages from Cassandra. Cursor is a TIMEUUID. Falls back to cache for recent messages.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/channels/:id/members</code></td>
                        <td>Invite users to channel</td>
                        <td>Permission check: only owners/admins can invite to private channels. Triggers cache invalidation across all gateways.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/search?q=...&channel=...&from=...</code></td>
                        <td>Search messages</td>
                        <td>Routed to Elasticsearch. Includes channel filter for access control. Supports operators: in:, from:, has:file, before:, after:.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/files/upload-url</code></td>
                        <td>Get pre-signed upload URL</td>
                        <td>Returns S3 pre-signed URL. Client uploads directly. Avoids proxying large files through app servers.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/presence?user_ids=...</code></td>
                        <td>Batch presence query</td>
                        <td>Returns online/away/offline for up to 50 users. Single Redis MGET. Used when opening a channel to render member list.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  WebSocket Message Protocol
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (WebSocket Frame Examples)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Client -> Server: Send a message
{
  "type": "message.send",
  "request_id": "req_abc123",
  "channel_id": "ch_eng_456",
  "content": "Deploying v2.1 to production now",
  "thread_id": null
}

// Server -> Client: Message delivered confirmation
{
  "type": "message.ack",
  "request_id": "req_abc123",
  "message_id": "msg_789xyz",
  "seq_num": 148293,
  "timestamp": "2026-02-16T14:30:00.123Z"
}

// Server -> Client: New message from another user
{
  "type": "message.new",
  "message_id": "msg_790abc",
  "channel_id": "ch_eng_456",
  "sender": {
    "user_id": "u_bob_321",
    "display_name": "Bob Chen",
    "avatar_url": "https://cdn.chatapp.com/avatars/u_bob_321.jpg"
  },
  "content": "Looks good! Monitoring dashboards are green.",
  "seq_num": 148294,
  "timestamp": "2026-02-16T14:30:05.456Z",
  "thread_id": null,
  "attachments": []
}

// Server -> Client: Typing indicator
{
  "type": "typing.start",
  "channel_id": "ch_eng_456",
  "user_id": "u_alice_789",
  "display_name": "Alice Park"
}

// Server -> Client: Presence update (for DMs and small channels)
{
  "type": "presence.update",
  "user_id": "u_bob_321",
  "status": "online"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why request_id in the Protocol</strong>
                    <br />
                    WebSocket is not request-response like HTTP — messages arrive asynchronously. The
                    client sends a message with request_id, and the server responds with an ack containing
                    the same request_id. This lets the client correlate which ack matches which sent
                    message, enabling proper "sent" checkmarks and retry logic. Without request_id,
                    the client cannot distinguish between acks for different messages.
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
                      icon: '🔗',
                      title: 'WebSocket Server Fleet',
                      desc: 'Each WebSocket server handles ~50K connections (below the 65K limit with headroom). With 20M connections, we need 400+ servers. Consistent hashing on user_id routes reconnections to the same server, preserving session state and reducing Redis lookups. Servers are stateless in the sense that connection state can be rebuilt from Redis on failover.',
                    },
                    {
                      icon: '⚡',
                      title: 'Kafka Partitioning Strategy',
                      desc: <>Messages topic partitioned by channel_id. This guarantees per-channel ordering: all messages for channel X go to the same <TechTooltip techId="kafka">Kafka</TechTooltip> partition, consumed by one consumer in order. With 256 partitions, each consumer handles ~450 msg/s — well within capacity. Adding consumers is as simple as adding partition count.</>,
                    },
                    {
                      icon: '🗃️',
                      title: 'Cassandra Cluster Sizing',
                      desc: <><TechTooltip techId="cassandra">Cassandra</TechTooltip> cluster with 50+ nodes, replication factor 3. At 115K writes/second with RF=3, each node handles ~7K writes/second. Cassandra comfortably handles 10-20K writes/second per node on SSD. Auto-scaling adds nodes when disk utilization exceeds 60% to maintain compaction headroom.</>,
                    },
                    {
                      icon: '💾',
                      title: 'Redis Cluster Strategy',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> Cluster with 20+ shards for connection registry, presence, and channel membership caches. Total memory: ~50GB for 20M user mappings + presence + unread counters. Each shard handles ~100K ops/second. Redis Sentinel provides automatic failover within 5 seconds.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active deployment in US-East, EU-West, AP-Southeast. WebSocket connections route to the nearest region via anycast DNS. Messages in a channel with members across regions replicate through Kafka MirrorMaker. Cross-region latency adds 50-150ms for inter-region delivery — acceptable for global channels.',
                    },
                    {
                      icon: '📊',
                      title: 'Search Cluster Scaling',
                      desc: <><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> cluster with time-based indices (monthly rollover). Hot indices (current month) on SSD nodes with 3 replicas. Warm indices (older) on HDD nodes with 1 replica. Cold indices (6+ months) in read-only mode with 0 replicas and backed by S3 snapshots. This reduces cluster size by 70% compared to keeping all data hot.</>,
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Channel Fan-out</td>
                        <td>A message in #all-company (100K members) must be delivered to all online members across 400 servers</td>
                        <td>Fan-out workers shard delivery by WebSocket server. Each worker handles a subset of servers. Redis Pub/Sub delivers to all subscribed gateways in one publish.</td>
                        <td>Message delivery exceeds 100ms SLA. Users see messages delayed by seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Server Failure</td>
                        <td>A server holding 50K connections crashes. All 50K users disconnect simultaneously.</td>
                        <td>Client auto-reconnect with exponential backoff + jitter. Load balancer health checks detect failure in 5 seconds. Reconnections spread across remaining servers. Connection registry in Redis is cleaned by TTL expiry.</td>
                        <td>50K users experience 5-15 second disruption. Without jitter, all reconnect simultaneously (thundering herd).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Message volume spikes (e.g., company-wide announcement triggers flood of reactions and replies)</td>
                        <td>Auto-scale consumer group. <TechTooltip techId="kafka">Kafka</TechTooltip> retains messages for 7 days — no data loss. Partition reassignment happens automatically. Back-pressure signals reduce incoming rate if lag exceeds 30 seconds.</td>
                        <td>Messages are persisted but delivered to recipients with increasing delay. Search index falls behind.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Pressure</td>
                        <td>Connection registry + presence + unread counters + channel membership caches exceed cluster memory</td>
                        <td>LRU eviction for channel membership caches (can be rebuilt from PostgreSQL). Connection registry and presence are critical — never evicted. Separate Redis clusters for different data types with different eviction policies.</td>
                        <td>Cache misses cascade to PostgreSQL, increasing latency. Permission checks slow from 1ms to 50ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra Hot Partition</td>
                        <td>Very active channel generates thousands of writes/second to one partition</td>
                        <td>Time-bucketed sub-partitioning for channels exceeding 10K members. Bucketing by day distributes writes across Cassandra nodes. Read path queries today's bucket first.</td>
                        <td>Single Cassandra node overwhelmed. Write latency spikes for all channels on that node.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Indexing Backlog</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> bulk indexing cannot keep up with message volume</td>
                        <td>Increase batch size (500 → 2000 documents per bulk request). Add more indexing workers. Use ES ingest pipelines to reduce client-side processing. Messages are never lost — Kafka retains the backlog.</td>
                        <td>Search results lag behind real-time by minutes. Users cannot find recently sent messages.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is a hot channel fan-out during an all-hands announcement.
                    Here is how I would mitigate it..." This instantly signals senior-level thinking.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket over Long Polling</td>
                        <td>Sub-10ms push latency, 2x fewer connections, full-duplex communication</td>
                        <td>Stateful servers (harder to scale), no HTTP caching, requires connection management infrastructure</td>
                        <td>Chat demands real-time push. Long polling's 100-500ms overhead is perceptible to users. The statefulness cost is unavoidable for any real-time system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-channel ordering (not global)</td>
                        <td>No single serialization bottleneck, Kafka partitioning provides natural ordering</td>
                        <td>Messages across different channels may be slightly out of order relative to wall-clock time</td>
                        <td>Users only care about message order within a single channel. Global ordering would require a single-threaded sequencer — a massive bottleneck at 115K msg/s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra over PostgreSQL for messages</td>
                        <td>Linear write scaling, no single point of failure, excellent time-series query performance</td>
                        <td>No JOINs, no ACID transactions, limited query flexibility</td>
                        <td>Message queries are exclusively by channel_id + time range — a perfect Cassandra access pattern. We never JOIN messages with user profiles in the database; the application hydrates user data separately from the User Service cache.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Pub/Sub for fan-out (fire-and-forget)</td>
                        <td>Sub-millisecond delivery from Kafka consumer to WebSocket gateway, no subscriber state in Redis</td>
                        <td>No delivery guarantee — if a gateway misses a Pub/Sub message, it is lost for that gateway</td>
                        <td>Durability is handled by Kafka + Cassandra + client-side gap detection. Redis Pub/Sub only bridges the "last mile" to online users. Offline users get messages via push notifications and gap-fill on reconnect.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for search</td>
                        <td>Async indexing decoupled from message delivery, no impact on send latency</td>
                        <td>Messages not searchable for 5-30 seconds after sending</td>
                        <td>Users do not search for messages they just sent — they scroll up. The 5-30 second delay is imperceptible in practice. Synchronous indexing would add 20-50ms to every message send.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lazy presence (pull, not push)</td>
                        <td>Eliminates billions of unnecessary presence broadcasts daily</td>
                        <td>Presence information may be stale by a few seconds when opening a channel</td>
                        <td>For a 100K-member channel, proactive presence broadcast for every status change is 100K messages per change. Lazy loading means we only compute presence for the users actually displayed on screen — typically 20-50.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The chat application is an <strong>AP system</strong> (Availability + Partition Tolerance)
                    for message delivery and a <strong>CP system</strong> for channel membership.
                    <br /><br />
                    <strong>AP for messages:</strong> During a network partition between regions, both regions
                    continue accepting and delivering messages. Messages may be temporarily out of order
                    across regions but will converge when the partition heals. A user seeing a 2-second-old
                    message is acceptable; the app being unavailable is not.
                    <br /><br />
                    <strong>CP for permissions:</strong> Channel membership uses <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    with synchronous replication. If a user is removed from a channel, they must be
                    immediately blocked from posting, even if it means a brief availability impact for
                    that specific operation. Security cannot be eventually consistent.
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
                  <li><span>1.</span>"Scaling Slack's Message Store" - Slack Engineering Blog</li>
                  <li><span>2.</span>"How Discord Stores Billions of Messages" - Discord Engineering Blog</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 3-4 on storage engines and encoding</li>
                  <li><span>4.</span>"System Design Interview Vol. 1" by Alex Xu — Chapter 12: Design a Chat System</li>
                  <li><span>5.</span>"WhatsApp Architecture: How WhatsApp Scaled to Handle 2 Billion Users" - High Scalability</li>
                  <li><span>6.</span>"Kafka: The Definitive Guide" by Neha Narkhede et al. (O'Reilly) — Event streaming for real-time systems</li>
                  <li><span>7.</span>"WebSocket Protocol" - RFC 6455 (IETF) — The foundational spec for real-time web communication</li>
                  <li><span>8.</span>"Discord's Sorted Set Data Structure for Presence" - Discord Engineering Blog</li>
                  <li><span>9.</span>"Building Real-Time Chat at LinkedIn" - LinkedIn Engineering Blog</li>
                  <li><span>10.</span>"Cassandra Data Modeling Best Practices" by DataStax — Time-series and chat message patterns</li>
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
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'nginx', name: 'Nginx', icon: '🌐' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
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

export default ChatApplication;