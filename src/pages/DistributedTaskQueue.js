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
  { id: 'task-lifecycle', label: 'Task Lifecycle & State Machine' },
  { id: 'broker-architecture', label: 'Broker Architecture' },
  { id: 'worker-pool', label: 'Worker Pool Management' },
  { id: 'reliability', label: 'Reliability Patterns' },
  { id: 'priority-scheduling', label: 'Priority Queues & Scheduling' },
  { id: 'dlq-error-handling', label: 'Dead Letter Queues & Error Handling' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DistributedTaskQueue() {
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
            <h1 className="problem-detail__title">Design a Distributed Task Queue (like Celery)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #41</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Uber, Stripe, Airbnb, Shopify, Netflix</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">Architecture</span>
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
                    <span className="summary-box__item-value">Design a distributed task queue that reliably processes millions of asynchronous jobs across a fleet of workers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ tasks/day, sub-second dispatch latency, 10K+ concurrent workers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">At-least-once delivery, exactly-once semantics, priority scheduling, worker autoscaling, dead letter handling</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Redis/RabbitMQ/Kafka as broker, PostgreSQL for metadata, gRPC for worker communication, Kubernetes for orchestration</span>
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
                  A distributed task queue is the backbone of any modern backend system that needs to perform
                  work asynchronously. When a user uploads a video that needs transcoding, when an e-commerce
                  platform needs to send 10 million promotional emails, when a payment processor needs to
                  retry a failed charge — all of these operations are dispatched as tasks into a queue and
                  processed by a pool of worker machines.
                </p>
                <p>
                  <strong>Celery</strong> (Python), <strong>Sidekiq</strong> (Ruby), <strong>Bull</strong> (Node.js),
                  and <strong>Temporal</strong> (Go) are all implementations of this pattern. At companies like
                  Uber, Stripe, and Airbnb, custom-built distributed task queues process billions of tasks daily,
                  from ride matching and payment reconciliation to search indexing and notification delivery.
                </p>
                <p>
                  This is one of the most practical system design interview questions because it touches
                  on nearly every distributed systems concept: message delivery guarantees, idempotency,
                  concurrency control, failure handling, and horizontal scaling. The interviewer wants to
                  see that you can reason about what happens when things go wrong — because in a distributed
                  task queue, things always go wrong.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying whether the interviewer wants a general-purpose task queue (like Celery)
                    or a workflow orchestration engine (like Temporal). The former focuses on individual task
                    execution; the latter adds task chaining, sagas, and long-running workflows. This design
                    covers the general-purpose queue with extensibility toward workflows.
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
                  architecture from first principles</strong>. A distributed task queue has a deceptively
                  simple core — accept tasks, run them on workers — but the devil is in the failure modes.
                  Here is the exact mental model to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Operations
                </h3>
                <p>
                  Strip away the product context and reduce the system to its fundamental operations.
                  A distributed task queue does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Enqueue:</strong> A producer submits a task with a payload, priority, and optional schedule.</li>
                  <li><strong>Dispatch:</strong> The system selects the next task from the queue and assigns it to an available worker.</li>
                  <li><strong>Execute:</strong> A worker picks up the task, runs the function, and reports the result.</li>
                  <li><strong>Observe:</strong> The system tracks task state, detects failures, triggers retries, and stores results.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>write-heavy, stateful nature</strong> of the system.
                  Unlike a web server (stateless request/response), a task queue must maintain persistent
                  state for every in-flight task. If a worker crashes mid-execution, the system must detect
                  the failure and re-dispatch the task. This statefulness is the primary source of complexity.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate immediately identifies that the core challenge is not throughput but
                    failure handling and state management, the interviewer knows they are dealing with
                    someone who has built real systems. Throughput is a scaling problem; failure handling
                    is a correctness problem — and correctness is harder.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Rank sub-problems by complexity to allocate design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exactly-Once Execution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>In a distributed system, network partitions can cause a task to be delivered twice. True exactly-once is impossible without idempotency on the consumer side. The system must provide at-least-once delivery plus idempotency keys.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Failure Detection and Recovery</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A worker process can crash, hang (infinite loop), or lose network connectivity. The system must distinguish between these failure modes and respond appropriately: retry for crashes, kill for hangs, requeue for network issues.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority and Fairness</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>High-priority tasks must not starve low-priority ones indefinitely. Rate limiting per tenant must coexist with global priority ordering. Multiple scheduling dimensions create complex tradeoffs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Routing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Different tasks require different worker capabilities (GPU vs CPU, region affinity, resource requirements). Routing must match tasks to capable workers without creating bottlenecks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Autoscaling Workers</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Well-understood with Kubernetes HPA, but tuning scale-up/scale-down thresholds to avoid thrashing requires careful metrics selection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Delivery guarantees and failure handling are the hardest
                  problems. This is where 60% of the design conversation should focus. An interviewer will
                  probe deeply into what happens when a worker dies mid-task.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M tasks/day = ~115 tasks/second average</strong> — Manageable for a single broker,
                    but peak bursts (10x) mean 1,150 tasks/second. The broker must handle sustained throughput
                    without backpressure causing producer failures.
                  </li>
                  <li>
                    <strong>Visibility timeout of 30 minutes</strong> — If a worker does not acknowledge a task
                    within 30 minutes, the task is re-queued. With 10K concurrent workers, up to 10K tasks are
                    in-flight simultaneously. The state store must track all of them efficiently.
                  </li>
                  <li>
                    <strong>99.99% task completion rate</strong> — Only 1 in 10,000 tasks may be permanently
                    lost. This requires durable storage of the task payload before acknowledging the producer,
                    plus retry mechanisms with exponential backoff.
                  </li>
                  <li>
                    <strong>Sub-second dispatch latency (p99)</strong> — The time from enqueue to a worker
                    picking up the task must be under 1 second. This rules out batch-oriented systems and
                    requires a push-based or fast-polling dispatch mechanism.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Constraint-Driven Approach</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> as a broker not because it is popular,
                    but because our sub-second dispatch latency requirement eliminates disk-based systems
                    for the hot path. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose the Component Topology
                </h3>
                <p>
                  With constraints identified, we derive the high-level component structure:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Identify the five core components: producers (API clients), broker (message transport), task router (dispatch logic), worker pool (execution), and result backend (state storage). Draw the data flow between them.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the broker and delivery guarantees. Design the acknowledgment protocol, visibility timeout, and retry mechanism. This is where you prove distributed systems depth.',
                    },
                    {
                      title: 'Worker Lifecycle and Failure Handling',
                      desc: 'Define how workers register, receive tasks, report heartbeats, and handle crashes. Design the supervisor process that detects and recovers from worker failures.',
                    },
                    {
                      title: 'State Machine and Persistence',
                      desc: 'Define the task state machine (pending, running, retry, success, failed) and how state transitions are persisted durably. The state machine is the source of truth for the entire system.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can the Redis broker handle 1,150 tasks/second? Does the PostgreSQL state store handle 10K concurrent in-flight task updates? Numbers catch wishful thinking.',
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
                    Many candidates jump to "use Kafka" without reasoning about why. Kafka is excellent for
                    event streaming, but its consumer group model makes per-task acknowledgment and priority
                    queues significantly harder than with RabbitMQ or Redis. The right broker depends on the
                    access pattern, not on popularity.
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
                      <li>Producers can submit tasks with payloads, priorities, and optional scheduled execution times</li>
                      <li>Workers can register, deregister, and receive tasks based on queue subscriptions</li>
                      <li>Tasks have a well-defined lifecycle: pending, running, retry, success, failed</li>
                      <li>Failed tasks are retried with configurable backoff strategies (exponential, linear, fixed)</li>
                      <li>Support priority queues with multiple priority levels</li>
                      <li>Support scheduled tasks (cron-like recurring and ETA-based one-off delayed tasks)</li>
                      <li>Dead letter queue for tasks that exceed maximum retry count</li>
                      <li>Task result storage and retrieval by task ID</li>
                      <li>Rate limiting per queue or per tenant</li>
                      <li>Task cancellation and revocation</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>At-least-once delivery guarantee (no task silently dropped)</li>
                      <li>Sub-second dispatch latency (p99 under 1 second from enqueue to worker pickup)</li>
                      <li>Horizontal scalability for both brokers and workers</li>
                      <li>High availability (99.99% uptime for the control plane)</li>
                      <li>Durability (tasks persist across broker restarts)</li>
                      <li>Support 10K+ concurrent workers</li>
                      <li>Throughput of 10M+ tasks per day (115+ tasks/second sustained, 1,150+ peak)</li>
                      <li>Observability: real-time metrics on queue depth, worker utilization, task latency</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"At-least-once delivery"</strong> — This is a deliberate choice. Exactly-once
                    delivery is impossible in distributed systems (proven by the Two Generals Problem).
                    By accepting at-least-once, we push the idempotency responsibility to the task
                    handlers. Every task handler must be written so that executing it twice produces
                    the same result as executing it once. This is a fundamental design contract.
                    <br /><br />
                    <strong>"Sub-second dispatch latency"</strong> — This eliminates polling-based
                    dispatch with long intervals. Workers must either use long-polling (blocking read
                    with timeout) or a push-based protocol. It also rules out batch-oriented
                    systems like Spark that optimize for throughput over latency.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core task queue: enqueue, dispatch, execute, retry,
                    and observe. We will not cover workflow orchestration (task chaining, DAGs, sagas)
                    in depth, but will note how the architecture extends to support them.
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
                    <div className="estimation-card__label">Tasks / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~115</div>
                    <div className="estimation-card__label">Tasks / Second (avg)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Concurrent Workers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;1s</div>
                    <div className="estimation-card__label">Dispatch Latency (p99)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average Task QPS</td>
                        <td>10M / 86,400s</td>
                        <td><code>~115</code></td>
                        <td>Comfortable for a single Redis instance (handles 100K+ ops/sec). No sharding needed at baseline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Task QPS</td>
                        <td>115 x 10 (peak factor)</td>
                        <td><code>~1,150</code></td>
                        <td>Still within a single Redis instance capacity. But broker replication is needed for availability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-Flight Tasks</td>
                        <td>1,150 TPS x 30 min avg execution</td>
                        <td><code>~2.07M</code></td>
                        <td>State store must handle 2M+ concurrent records. PostgreSQL with proper indexing handles this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Payload Storage</td>
                        <td>10M tasks x 5KB avg payload</td>
                        <td><code>~50 GB/day</code></td>
                        <td>Fits easily in PostgreSQL. With 30-day retention, total is ~1.5 TB. Standard for a sharded cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Result Storage</td>
                        <td>10M results x 2KB avg</td>
                        <td><code>~20 GB/day</code></td>
                        <td>Results can be stored in Redis (TTL-based eviction) for hot access, with PostgreSQL as cold storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Worker Heartbeats</td>
                        <td>10K workers x 1 heartbeat/5s</td>
                        <td><code>~2,000/s</code></td>
                        <td>Redis handles this trivially. Each heartbeat is a SET with TTL. If TTL expires, worker is considered dead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Visibility Timeout Check</td>
                        <td>2M in-flight tasks, scan every 10s</td>
                        <td><code>~200K checks/s</code></td>
                        <td>Cannot scan all tasks sequentially. Use sorted sets (Redis ZRANGEBYSCORE) to find only expired tasks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The In-Flight Problem</strong>
                    The average task QPS (115) is deceptively low. The real challenge is the number of
                    <strong> concurrent in-flight tasks</strong> (2M+). Each in-flight task requires state tracking,
                    heartbeat monitoring, and timeout detection. This is a state management problem, not a
                    throughput problem. The design must optimize for efficient state queries (which tasks have
                    timed out?) rather than raw message throughput.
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
                      title: 'Why a Message Broker (not direct producer-to-worker)?',
                      desc: 'Constraint: Producers and workers scale independently. If producers send tasks directly to workers, every producer must know every worker\'s address and health status. When a worker dies, all producers must update their routing tables simultaneously. A broker decouples them: producers only know the broker address, and the broker handles dispatch. This is the fundamental benefit of message-oriented middleware — temporal and spatial decoupling.',
                    },
                    {
                      title: 'Why Redis as the Primary Broker (not Kafka)?',
                      desc: 'Constraint: Sub-second dispatch latency, per-task acknowledgment, priority queues. Kafka is optimized for ordered log consumption by consumer groups — excellent for event streaming, but its partition-based ordering makes per-task priority scheduling very difficult. Redis provides native sorted sets (for priority), atomic BRPOPLPUSH (for reliable dequeue), and sub-millisecond latency. The trade-off: Redis is memory-bound, so we use it only for the hot path (pending tasks) and persist completed task state in PostgreSQL.',
                    },
                    {
                      title: 'Why a Separate Task Router?',
                      desc: 'Constraint: Different tasks need different worker types (GPU, high-memory, region-specific). A simple FIFO queue cannot express routing constraints. The task router examines task metadata (type, required capabilities, affinity) and dispatches to the appropriate queue. This is analogous to an exchange in RabbitMQ — it decouples task submission from queue topology. Without it, producers must know which queue to submit to, violating separation of concerns.',
                    },
                    {
                      title: 'Why a State Store (PostgreSQL) Separate from the Broker?',
                      desc: 'Constraint: Task state must survive broker failures. If the Redis broker crashes and loses in-memory data, we must know which tasks were in-flight and need re-dispatch. PostgreSQL provides ACID durability for task metadata (state, retry count, timestamps). The broker is the fast path; PostgreSQL is the durable path. This dual-write pattern (write to both broker and state store) trades latency for durability — the enqueue call takes ~5ms instead of ~1ms, but no task is ever lost.',
                    },
                    {
                      title: 'Why Worker Heartbeats (not just acknowledgments)?',
                      desc: 'Constraint: A task with a 30-minute execution time cannot rely on acknowledgment alone. If the worker crashes at minute 15, the system would wait the full visibility timeout before re-dispatching. Heartbeats (every 5 seconds) detect worker death within 15 seconds. The system can re-dispatch the task immediately rather than waiting 30 minutes. This is the same pattern used by Hadoop YARN and Kubernetes pods.',
                    },
                    {
                      title: 'Why a Dead Letter Queue (DLQ)?',
                      desc: 'Constraint: Some tasks will fail permanently (invalid input, bug in handler code, external dependency permanently unavailable). Without a DLQ, these tasks would retry indefinitely, consuming worker capacity forever. The DLQ captures tasks that exceed max retries, preserving the full payload and error history for debugging. Operations teams can inspect, fix, and manually re-submit tasks from the DLQ.',
                    },
                    {
                      title: 'Why a Scheduler Service?',
                      desc: 'Constraint: Cron-based recurring tasks and ETA-based delayed tasks cannot be handled by the broker alone. A Redis list has no concept of "execute at 3:00 AM daily." The scheduler is a separate service that maintains a sorted set of upcoming task executions (keyed by timestamp) and moves them to the appropriate queue when their execution time arrives. It runs on a leader-elected single instance to prevent duplicate scheduling.',
                    },
                    {
                      title: 'Why Kubernetes for Worker Orchestration?',
                      desc: 'Constraint: Workers must autoscale based on queue depth. When queue depth exceeds a threshold, new workers must spin up in seconds, not minutes. Kubernetes Horizontal Pod Autoscaler (HPA) with custom metrics (queue depth from Redis) handles this natively. Workers are stateless containers — they pull tasks, execute them, and report results. If a pod is killed, the task\'s visibility timeout triggers re-dispatch. No manual server provisioning needed.',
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
                    Notice that we did not start with "let us use Redis and Kubernetes." We started
                    with constraints (latency, durability, failure detection) and derived the technology
                    choices. This is the difference between a junior engineer who lists technologies
                    and a senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  follows a <strong>producer-broker-consumer</strong> architecture with additional
                  components for scheduling, monitoring, and failure handling.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 12, border: '1px solid rgba(148,163,184,0.1)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="18" fontWeight="700">Distributed Task Queue - High-Level Architecture</text>

                    {/* Producers */}
                    <rect x="30" y="70" width="180" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="120" y="100" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">API Producers</text>

                    <rect x="30" y="135" width="180" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="120" y="165" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Cron / Scheduler Service</text>

                    <rect x="30" y="200" width="180" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="120" y="230" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Internal Services</text>

                    <text x="120" y="275" textAnchor="middle" fill="#64748b" fontSize="11" fontStyle="italic">Task Producers</text>

                    {/* Arrows from Producers to Task Router */}
                    <line x1="210" y1="95" x2="310" y2="160" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <line x1="210" y1="160" x2="310" y2="160" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <line x1="210" y1="225" x2="310" y2="160" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Task Router / API */}
                    <rect x="310" y="120" width="160" height="80" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
                    <text x="390" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="700">Task Router</text>
                    <text x="390" y="172" textAnchor="middle" fill="#94a3b8" fontSize="11">Validation + Routing</text>
                    <text x="390" y="188" textAnchor="middle" fill="#94a3b8" fontSize="11">+ Priority Assignment</text>

                    {/* Task Registry */}
                    <rect x="310" y="30" width="160" height="45" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="390" y="58" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Task Registry</text>
                    <line x1="390" y1="75" x2="390" y2="120" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="5,3" />

                    {/* Arrow Router to Broker */}
                    <line x1="470" y1="160" x2="560" y2="160" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />

                    {/* Broker (Redis/RabbitMQ) */}
                    <rect x="560" y="80" width="200" height="160" rx="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="660" y="108" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="700">Message Broker</text>
                    <text x="660" y="126" textAnchor="middle" fill="#94a3b8" fontSize="11">(Redis / RabbitMQ)</text>

                    {/* Priority Queues inside broker */}
                    <rect x="580" y="140" width="160" height="24" rx="4" fill="#292524" stroke="#ef4444" strokeWidth="1" />
                    <text x="660" y="157" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">HIGH Priority Queue</text>
                    <rect x="580" y="170" width="160" height="24" rx="4" fill="#292524" stroke="#f59e0b" strokeWidth="1" />
                    <text x="660" y="187" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="600">NORMAL Priority Queue</text>
                    <rect x="580" y="200" width="160" height="24" rx="4" fill="#292524" stroke="#6b7280" strokeWidth="1" />
                    <text x="660" y="217" textAnchor="middle" fill="#d1d5db" fontSize="10" fontWeight="600">LOW Priority Queue</text>

                    {/* Arrow Broker to Workers */}
                    <line x1="760" y1="160" x2="860" y2="160" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowOrange)" />

                    {/* Worker Pool */}
                    <rect x="860" y="70" width="210" height="180" rx="12" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2.5" />
                    <text x="965" y="98" textAnchor="middle" fill="#c4b5fd" fontSize="15" fontWeight="700">Worker Pool</text>

                    {/* Individual Workers */}
                    <rect x="880" y="115" width="80" height="35" rx="6" fill="#292524" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="920" y="137" textAnchor="middle" fill="#a78bfa" fontSize="10">Worker 1</text>
                    <rect x="970" y="115" width="80" height="35" rx="6" fill="#292524" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="1010" y="137" textAnchor="middle" fill="#a78bfa" fontSize="10">Worker 2</text>
                    <rect x="880" y="160" width="80" height="35" rx="6" fill="#292524" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="920" y="182" textAnchor="middle" fill="#a78bfa" fontSize="10">Worker 3</text>
                    <rect x="970" y="160" width="80" height="35" rx="6" fill="#292524" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="1010" y="182" textAnchor="middle" fill="#a78bfa" fontSize="10">Worker N</text>
                    <text x="965" y="230" textAnchor="middle" fill="#94a3b8" fontSize="10">Autoscaled via K8s HPA</text>

                    {/* Result Backend */}
                    <rect x="560" y="310" width="200" height="60" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
                    <text x="660" y="337" textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="700">Result Backend</text>
                    <text x="660" y="355" textAnchor="middle" fill="#94a3b8" fontSize="11">(Redis + PostgreSQL)</text>

                    {/* Arrow Workers to Result Backend */}
                    <line x1="965" y1="250" x2="965" y2="340" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="965" y1="340" x2="760" y2="340" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrowCyan)" />
                    <text x="862" y="332" textAnchor="middle" fill="#94a3b8" fontSize="10">Results + ACKs</text>

                    {/* State Store / PostgreSQL */}
                    <rect x="310" y="310" width="160" height="60" rx="10" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
                    <text x="390" y="337" textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="700">State Store</text>
                    <text x="390" y="355" textAnchor="middle" fill="#94a3b8" fontSize="11">(PostgreSQL)</text>

                    {/* Arrow Task Router to State Store */}
                    <line x1="390" y1="200" x2="390" y2="310" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5,3" />
                    <text x="395" y="260" textAnchor="start" fill="#94a3b8" fontSize="9">Persist task metadata</text>

                    {/* Dead Letter Queue */}
                    <rect x="310" y="420" width="160" height="55" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
                    <text x="390" y="445" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">Dead Letter Queue</text>
                    <text x="390" y="462" textAnchor="middle" fill="#94a3b8" fontSize="10">Failed tasks (max retries)</text>

                    {/* Arrow from Broker to DLQ */}
                    <line x1="600" y1="240" x2="470" y2="435" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" />
                    <text x="520" y="340" textAnchor="middle" fill="#f87171" fontSize="9" transform="rotate(-35, 520, 340)">Exhausted retries</text>

                    {/* Monitoring / Prometheus + Grafana */}
                    <rect x="560" y="420" width="200" height="55" rx="10" fill="#1e293b" stroke="#22c55e" strokeWidth="2" />
                    <text x="660" y="445" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="700">Monitoring</text>
                    <text x="660" y="462" textAnchor="middle" fill="#94a3b8" fontSize="10">Prometheus + Grafana</text>

                    {/* Dotted lines to monitoring */}
                    <line x1="660" y1="370" x2="660" y2="420" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="965" y1="360" x2="760" y2="430" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="390" y1="370" x2="560" y2="430" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Scheduler Detail */}
                    <rect x="30" y="310" width="180" height="55" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="120" y="335" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Scheduler</text>
                    <text x="120" y="353" textAnchor="middle" fill="#94a3b8" fontSize="10">Cron + ETA + Delayed</text>
                    <line x1="210" y1="337" x2="310" y2="337" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="120" y1="250" x2="120" y2="310" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" />

                    {/* Data Flow Labels */}
                    <text x="260" y="145" textAnchor="middle" fill="#94a3b8" fontSize="9">Submit</text>
                    <text x="515" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9">Enqueue</text>
                    <text x="810" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9">Dispatch</text>

                    {/* Legend */}
                    <rect x="30" y="530" width="1040" height="180" rx="10" fill="#0c1322" stroke="rgba(148,163,184,0.15)" strokeWidth="1" />
                    <text x="550" y="555" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="600">Data Flow Legend</text>

                    <rect x="60" y="575" width="470" height="120" rx="6" fill="none" />
                    <text x="70" y="595" fill="#3b82f6" fontSize="11" fontWeight="600">1. Producer submits task via API/SDK</text>
                    <text x="70" y="615" fill="#10b981" fontSize="11" fontWeight="600">2. Task Router validates, assigns priority, persists to State Store</text>
                    <text x="70" y="635" fill="#f59e0b" fontSize="11" fontWeight="600">3. Router enqueues task to appropriate priority queue in Broker</text>
                    <text x="70" y="655" fill="#8b5cf6" fontSize="11" fontWeight="600">4. Worker pulls task from Broker (BRPOPLPUSH for atomicity)</text>
                    <text x="70" y="675" fill="#06b6d4" fontSize="11" fontWeight="600">5. Worker executes task, reports result to Result Backend</text>

                    <text x="570" y="595" fill="#ef4444" fontSize="11" fontWeight="600">6. If max retries exceeded, task moves to DLQ</text>
                    <text x="570" y="615" fill="#22c55e" fontSize="11" fontWeight="600">7. All components emit metrics to Prometheus</text>
                    <text x="570" y="635" fill="#fbbf24" fontSize="11" fontWeight="600">8. Scheduler checks sorted set for due tasks</text>
                    <text x="570" y="655" fill="#c4b5fd" fontSize="11" fontWeight="600">9. Task Registry stores handler definitions</text>
                    <text x="570" y="675" fill="#94a3b8" fontSize="11" fontWeight="600">Dashed lines = async / periodic</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowOrange" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowCyan" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#06b6d4" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Producers (API Clients, Internal Services, Scheduler)',
                      desc: 'Three types of producers submit tasks. API clients use an SDK/HTTP endpoint. Internal services call the task router via gRPC for lower latency. The scheduler produces delayed and recurring tasks. All producers are decoupled from workers — they only need to know the task router\'s address.',
                    },
                    {
                      title: 'Task Router (Validation + Routing + Persistence)',
                      desc: 'The router is the entry point for all tasks. It validates the payload against the task registry (ensuring the task type exists and the payload schema is correct), assigns a priority based on configuration, persists the task to PostgreSQL (for durability), and enqueues it to the appropriate broker queue. This dual-write ensures no task is lost even if Redis crashes.',
                    },
                    {
                      title: 'Message Broker (Redis / RabbitMQ)',
                      desc: 'The broker stores pending tasks in priority-separated queues. Workers pull from high-priority first, then normal, then low. Redis provides sub-millisecond dequeue latency and native sorted sets for delayed task scheduling. RabbitMQ is an alternative when message-level routing (exchanges, bindings) is needed. The broker is the hot path — it handles the most time-sensitive operations.',
                    },
                    {
                      title: 'Worker Pool (Kubernetes-Managed)',
                      desc: 'Workers are stateless containers running in Kubernetes. Each worker process runs a loop: pull task, execute handler, report result, repeat. Workers send heartbeats every 5 seconds. The Kubernetes HPA scales workers based on queue depth (custom Prometheus metric). Workers are grouped by capability tags (default, gpu, high-memory) to enable task routing.',
                    },
                    {
                      title: 'Result Backend (Redis + PostgreSQL)',
                      desc: 'Task results are stored in Redis with a configurable TTL (default 24 hours) for fast access. PostgreSQL stores results permanently for audit and debugging. Producers can poll for results by task ID, or register a callback URL to be notified on completion. The two-tier approach balances hot access speed with long-term durability.',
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

          {/* ============ TASK LIFECYCLE & STATE MACHINE ============ */}
          <section id="task-lifecycle">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Task Lifecycle and State Machine
                </h2>
                <p>
                  Every task in the system follows a well-defined state machine. The state machine is the
                  <strong> single source of truth</strong> for the system. Every component (router, broker,
                  worker, monitor) makes decisions based on the task's current state. Getting this wrong
                  leads to duplicate execution, lost tasks, or infinite retry loops.
                </p>

                {/* State Machine SVG */}
                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 380" style={{ width: '100%', maxWidth: 900, background: '#0f172a', borderRadius: 12, border: '1px solid rgba(148,163,184,0.1)' }}>
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="15" fontWeight="700">Task State Machine</text>

                    {/* PENDING */}
                    <rect x="50" y="140" width="120" height="50" rx="25" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="110" y="170" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">PENDING</text>

                    {/* RUNNING */}
                    <rect x="260" y="140" width="120" height="50" rx="25" fill="#1e293b" stroke="#3b82f6" strokeWidth="2.5" />
                    <text x="320" y="170" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">RUNNING</text>

                    {/* SUCCESS */}
                    <rect x="700" y="80" width="120" height="50" rx="25" fill="#1e293b" stroke="#10b981" strokeWidth="2.5" />
                    <text x="760" y="110" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">SUCCESS</text>

                    {/* RETRY */}
                    <rect x="470" y="140" width="120" height="50" rx="25" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                    <text x="530" y="170" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">RETRY</text>

                    {/* FAILED */}
                    <rect x="700" y="200" width="120" height="50" rx="25" fill="#1e293b" stroke="#ef4444" strokeWidth="2.5" />
                    <text x="760" y="230" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">FAILED</text>

                    {/* REVOKED */}
                    <rect x="260" y="290" width="120" height="50" rx="25" fill="#1e293b" stroke="#6b7280" strokeWidth="2" />
                    <text x="320" y="320" textAnchor="middle" fill="#d1d5db" fontSize="13" fontWeight="700">REVOKED</text>

                    {/* Arrows */}
                    {/* PENDING -> RUNNING */}
                    <line x1="170" y1="165" x2="255" y2="165" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue2)" />
                    <text x="212" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9">Worker picks up</text>

                    {/* RUNNING -> SUCCESS */}
                    <line x1="380" y1="150" x2="695" y2="105" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen2)" />
                    <text x="530" y="110" textAnchor="middle" fill="#94a3b8" fontSize="9">Handler returns OK</text>

                    {/* RUNNING -> RETRY */}
                    <line x1="380" y1="165" x2="465" y2="165" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowOrange2)" />
                    <text x="422" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9">Exception / timeout</text>

                    {/* RETRY -> PENDING (loop back) */}
                    <path d="M 530 190 Q 530 260 320 260 Q 110 260 110 195" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowOrange2)" />
                    <text x="320" y="252" textAnchor="middle" fill="#94a3b8" fontSize="9">After backoff delay (retries &lt; max)</text>

                    {/* RETRY -> FAILED */}
                    <line x1="590" y1="175" x2="695" y2="220" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowRed2)" />
                    <text x="655" y="185" textAnchor="middle" fill="#94a3b8" fontSize="9">Max retries exceeded</text>

                    {/* PENDING -> REVOKED */}
                    <line x1="140" y1="190" x2="260" y2="305" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowGray2)" />
                    <text x="170" y="260" textAnchor="middle" fill="#94a3b8" fontSize="9">Cancel request</text>

                    {/* RUNNING -> REVOKED */}
                    <line x1="320" y1="190" x2="320" y2="285" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowGray2)" />
                    <text x="340" y="240" textAnchor="start" fill="#94a3b8" fontSize="9">Terminate signal</text>

                    {/* Start indicator */}
                    <circle cx="25" cy="165" r="8" fill="#10b981" />
                    <line x1="33" y1="165" x2="48" y2="165" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen2)" />

                    <defs>
                      <marker id="arrowBlue2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowGreen2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                      <marker id="arrowOrange2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowRed2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                      </marker>
                      <marker id="arrowGray2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#6b7280" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  State Transition Details
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Description</th>
                        <th>Transitions To</th>
                        <th>Trigger</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>PENDING</td>
                        <td>Task is enqueued in the broker, waiting for a worker to pick it up</td>
                        <td>RUNNING, REVOKED</td>
                        <td>Worker dequeues task (BRPOPLPUSH) or cancel API is called</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#93c5fd' }}>RUNNING</td>
                        <td>A worker is actively executing the task handler</td>
                        <td>SUCCESS, RETRY, REVOKED</td>
                        <td>Handler returns, handler raises exception, visibility timeout expires, or terminate signal received</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>RETRY</td>
                        <td>Task failed but has remaining retry attempts. Waiting for backoff delay to expire before re-enqueue</td>
                        <td>PENDING, FAILED</td>
                        <td>Backoff timer expires (re-enqueue) or max retries reached (move to DLQ)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#6ee7b7' }}>SUCCESS</td>
                        <td>Task completed successfully. Result stored in result backend. Terminal state</td>
                        <td>None (terminal)</td>
                        <td>Handler returns without exception</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fca5a5' }}>FAILED</td>
                        <td>Task exhausted all retries. Moved to dead letter queue. Terminal state</td>
                        <td>None (terminal, unless manually re-submitted)</td>
                        <td>Retry count exceeds max_retries configuration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#d1d5db' }}>REVOKED</td>
                        <td>Task was cancelled by the producer or an admin. Terminal state</td>
                        <td>None (terminal)</td>
                        <td>Revoke API call. Running tasks receive SIGTERM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Visibility Timeout: The Hidden State</strong>
                    <br />
                    When a worker picks up a task, the broker does not delete it — it moves it to a
                    "processing" list with a timestamp. If the worker does not acknowledge (ACK) the
                    task within the <strong>visibility timeout</strong> (default 30 minutes), a background
                    sweeper re-enqueues the task. The formula for visibility timeout:
                    <br /><br />
                    <code>visibility_timeout = expected_execution_time x 2 + heartbeat_interval x 3</code>
                    <br /><br />
                    For a task expected to take 10 minutes: <code>10 x 2 + 5s x 3 = 20 min 15s</code>.
                    This provides enough margin for normal variance without unnecessarily delaying
                    re-dispatch when a worker truly dies.
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Task state transition in the State Store (PostgreSQL)
class TaskState(Enum):
    PENDING = "pending"
    RUNNING = "running"
    RETRY = "retry"
    SUCCESS = "success"
    FAILED = "failed"
    REVOKED = "revoked"

VALID_TRANSITIONS = {
    TaskState.PENDING:  [TaskState.RUNNING, TaskState.REVOKED],
    TaskState.RUNNING:  [TaskState.SUCCESS, TaskState.RETRY, TaskState.REVOKED],
    TaskState.RETRY:    [TaskState.PENDING, TaskState.FAILED],
    TaskState.SUCCESS:  [],  # terminal
    TaskState.FAILED:   [],  # terminal (manual re-submit creates new task)
    TaskState.REVOKED:  [],  # terminal
}

def transition(task_id: str, from_state: TaskState, to_state: TaskState):
    """Atomic state transition with optimistic locking."""
    if to_state not in VALID_TRANSITIONS[from_state]:
        raise InvalidTransitionError(f"{from_state} -> {to_state}")

    rows_updated = db.execute("""
        UPDATE tasks SET state = %s, updated_at = NOW()
        WHERE task_id = %s AND state = %s
    """, [to_state, task_id, from_state])

    if rows_updated == 0:
        raise ConcurrentModificationError("State changed by another process")`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Optimistic Locking?</strong>
                    The <code>WHERE state = %s</code> clause ensures that only one process can transition
                    a task from a given state. If two workers both try to pick up the same task
                    (a race condition after broker re-delivery), only one will succeed — the other
                    gets <code>rows_updated = 0</code> and backs off. This eliminates the need for
                    distributed locks, which are complex and slow.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BROKER ARCHITECTURE ============ */}
          <section id="broker-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📬</span>
                  Broker Architecture
                </h2>
                <p>
                  The message broker is the heart of the task queue. It receives tasks from producers,
                  stores them durably, and dispatches them to workers. The choice of broker technology
                  is the most impactful architectural decision in the system. Let us evaluate the three
                  major options and derive the right choice.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Broker Comparison: Redis vs RabbitMQ vs Kafka
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th><TechTooltip techId="redis">Redis</TechTooltip></th>
                        <th><TechTooltip techId="rabbitmq">RabbitMQ</TechTooltip></th>
                        <th><TechTooltip techId="kafka">Kafka</TechTooltip></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dispatch Latency</td>
                        <td style={{ color: '#10b981' }}>&lt;1ms (in-memory)</td>
                        <td style={{ color: '#10b981' }}>~2-5ms</td>
                        <td style={{ color: '#f59e0b' }}>~5-20ms (batch-oriented)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Task ACK</td>
                        <td style={{ color: '#10b981' }}>Yes (BRPOPLPUSH)</td>
                        <td style={{ color: '#10b981' }}>Yes (native)</td>
                        <td style={{ color: '#ef4444' }}>Hard (offset-based)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority Queues</td>
                        <td style={{ color: '#10b981' }}>Yes (sorted sets / multi-list)</td>
                        <td style={{ color: '#10b981' }}>Yes (native priority)</td>
                        <td style={{ color: '#ef4444' }}>No (partition-ordered)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Durability</td>
                        <td style={{ color: '#f59e0b' }}>Configurable (AOF/RDB)</td>
                        <td style={{ color: '#10b981' }}>Yes (disk-backed)</td>
                        <td style={{ color: '#10b981' }}>Yes (replicated log)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput</td>
                        <td style={{ color: '#10b981' }}>100K+ ops/sec</td>
                        <td style={{ color: '#f59e0b' }}>~20K msgs/sec</td>
                        <td style={{ color: '#10b981' }}>1M+ msgs/sec</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Message Routing</td>
                        <td style={{ color: '#f59e0b' }}>Manual (multi-list)</td>
                        <td style={{ color: '#10b981' }}>Excellent (exchanges)</td>
                        <td style={{ color: '#f59e0b' }}>Topic-based only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delayed Messages</td>
                        <td style={{ color: '#10b981' }}>Yes (sorted sets by score=timestamp)</td>
                        <td style={{ color: '#10b981' }}>Yes (TTL + DLX plugin)</td>
                        <td style={{ color: '#ef4444' }}>No (needs external scheduler)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operational Complexity</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                        <td style={{ color: '#f59e0b' }}>Medium</td>
                        <td style={{ color: '#ef4444' }}>High (ZooKeeper/KRaft)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Low-latency task dispatch, simple priority</td>
                        <td>Complex routing, guaranteed delivery</td>
                        <td>Event streaming, high throughput, replay</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Our Choice: Redis as Primary, with RabbitMQ as Alternative</strong>
                    <br />
                    For a general-purpose task queue like Celery, <TechTooltip techId="redis">Redis</TechTooltip> is
                    the optimal default broker because: (1) sub-millisecond dispatch latency meets our p99
                    requirement, (2) sorted sets natively support both priority queues and delayed tasks,
                    (3) BRPOPLPUSH provides atomic dequeue-and-move for reliable processing, and (4) operational
                    simplicity reduces deployment burden.
                    <br /><br />
                    <TechTooltip techId="rabbitmq">RabbitMQ</TechTooltip> is the better choice when complex
                    routing is needed (e.g., topic-based, header-based, or fanout exchanges). Kafka is not
                    recommended as a task queue broker because its offset-based acknowledgment model conflicts
                    with per-task retry and priority requirements.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Redis Broker Implementation Detail
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Redis Broker)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Redis data structures for the task queue broker
#
# Queue structure (per priority level):
#   queue:high      -> Redis LIST (FIFO)
#   queue:normal    -> Redis LIST (FIFO)
#   queue:low       -> Redis LIST (FIFO)
#   processing:{worker_id} -> Redis LIST (in-flight tasks per worker)
#   delayed         -> Redis SORTED SET (score = execution_timestamp)
#   task:{task_id}  -> Redis HASH (task metadata + payload)

import redis
import json
import time
import uuid

class RedisBroker:
    QUEUES = ['queue:high', 'queue:normal', 'queue:low']

    def __init__(self, redis_url: str):
        self.r = redis.Redis.from_url(redis_url)

    def enqueue(self, task: dict, priority: str = 'normal', eta: float = None):
        """Enqueue a task. If ETA is set, add to delayed sorted set."""
        task_id = task.get('task_id', str(uuid.uuid4()))

        # Store full task payload
        self.r.hset(f'task:{task_id}', mapping={
            'payload': json.dumps(task),
            'state': 'pending',
            'created_at': time.time(),
            'retry_count': 0,
        })

        if eta and eta > time.time():
            # Delayed task: add to sorted set with score = execution time
            self.r.zadd('delayed', {task_id: eta})
        else:
            # Immediate: push to priority queue
            self.r.lpush(f'queue:{priority}', task_id)

        return task_id

    def dequeue(self, worker_id: str, timeout: int = 30):
        """Blocking dequeue from highest-priority non-empty queue.
        Uses BRPOPLPUSH for atomicity: task moves from queue to
        processing list in a single atomic operation."""
        for queue in self.QUEUES:
            task_id = self.r.rpoplpush(queue, f'processing:{worker_id}')
            if task_id:
                # Set visibility timeout
                self.r.hset(f'task:{task_id}', 'visible_until',
                           time.time() + 1800)  # 30 min
                self.r.hset(f'task:{task_id}', 'state', 'running')
                return task_id, self.r.hget(f'task:{task_id}', 'payload')

        # No tasks in any queue — block on highest priority
        result = self.r.brpoplpush('queue:high',
                                    f'processing:{worker_id}', timeout)
        if result:
            self.r.hset(f'task:{result}', 'state', 'running')
            return result, self.r.hget(f'task:{result}', 'payload')
        return None, None

    def ack(self, worker_id: str, task_id: str, result: dict):
        """Acknowledge task completion. Remove from processing list."""
        self.r.lrem(f'processing:{worker_id}', 0, task_id)
        self.r.hset(f'task:{task_id}', mapping={
            'state': 'success',
            'result': json.dumps(result),
            'completed_at': time.time(),
        })
        self.r.expire(f'task:{task_id}', 86400)  # TTL: 24 hours

    def nack(self, worker_id: str, task_id: str, error: str):
        """Negative acknowledgment. Increment retry, re-enqueue or DLQ."""
        self.r.lrem(f'processing:{worker_id}', 0, task_id)
        retry_count = int(self.r.hget(f'task:{task_id}', 'retry_count'))
        max_retries = 3

        if retry_count < max_retries:
            # Exponential backoff: 2^retry * base_delay
            delay = (2 ** retry_count) * 10  # 10s, 20s, 40s
            self.r.hset(f'task:{task_id}', mapping={
                'state': 'retry',
                'retry_count': retry_count + 1,
                'last_error': error,
            })
            # Re-enqueue with delay via sorted set
            self.r.zadd('delayed', {task_id: time.time() + delay})
        else:
            self.r.hset(f'task:{task_id}', mapping={
                'state': 'failed',
                'last_error': error,
            })
            self.r.lpush('queue:dlq', task_id)  # Dead letter queue`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Throughput Benchmarks
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Broker</th>
                        <th>Enqueue (ops/sec)</th>
                        <th>Dequeue (ops/sec)</th>
                        <th>p50 Latency</th>
                        <th>p99 Latency</th>
                        <th>Memory per 1M Tasks</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis (single node)</td>
                        <td style={{ color: '#10b981' }}>125,000</td>
                        <td style={{ color: '#10b981' }}>110,000</td>
                        <td>0.2ms</td>
                        <td>0.8ms</td>
                        <td>~5 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cluster (6 nodes)</td>
                        <td style={{ color: '#10b981' }}>500,000+</td>
                        <td style={{ color: '#10b981' }}>450,000+</td>
                        <td>0.5ms</td>
                        <td>2ms</td>
                        <td>~5 GB (sharded)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RabbitMQ (3-node cluster)</td>
                        <td style={{ color: '#f59e0b' }}>20,000</td>
                        <td style={{ color: '#f59e0b' }}>18,000</td>
                        <td>2ms</td>
                        <td>8ms</td>
                        <td>~8 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka (3-broker, RF=3)</td>
                        <td style={{ color: '#10b981' }}>800,000+</td>
                        <td style={{ color: '#10b981' }}>700,000+</td>
                        <td>5ms</td>
                        <td>25ms</td>
                        <td>Disk-based (unlimited)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Redis Durability Caveat</strong>
                    <br />
                    Redis with default configuration (RDB snapshots every 60 seconds) can lose up to
                    60 seconds of data on crash. For a task queue, this is unacceptable. Configure{' '}
                    <code>appendonly yes</code> with <code>appendfsync everysec</code> to limit data
                    loss to at most 1 second. For zero data loss, use <code>appendfsync always</code>,
                    but this reduces throughput by ~50%. The dual-write to{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> mitigates this: even if
                    Redis loses tasks, the state store knows which tasks are pending and can re-enqueue them.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WORKER POOL MANAGEMENT ============ */}
          <section id="worker-pool">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👷</span>
                  Worker Pool Management
                </h2>
                <p>
                  Workers are the execution engines of the task queue. Managing a fleet of 10,000+
                  workers across multiple machine types requires careful design of concurrency models,
                  prefetch strategies, heartbeat protocols, and autoscaling policies.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Worker Process Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Worker Process)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class Worker:
    """A single worker process that pulls and executes tasks."""

    def __init__(self, broker: RedisBroker, concurrency: int = 4,
                 prefetch_count: int = 2):
        self.broker = broker
        self.worker_id = f"worker-{uuid.uuid4().hex[:8]}"
        self.concurrency = concurrency      # max parallel tasks
        self.prefetch_count = prefetch_count # tasks pre-fetched ahead
        self.active_tasks = 0
        self.capabilities = set()  # e.g., {'gpu', 'high-memory'}

    def run(self):
        """Main event loop."""
        self._register()
        self._start_heartbeat_thread()

        with ThreadPoolExecutor(max_workers=self.concurrency) as pool:
            while not self._shutdown_requested:
                if self.active_tasks < self.concurrency:
                    task_id, payload = self.broker.dequeue(
                        self.worker_id, timeout=5
                    )
                    if task_id:
                        self.active_tasks += 1
                        pool.submit(self._execute_task, task_id, payload)

    def _execute_task(self, task_id: str, payload: str):
        """Execute a single task with error handling."""
        try:
            task_data = json.loads(payload)
            handler = task_registry.get(task_data['task_type'])

            if handler is None:
                raise UnknownTaskError(task_data['task_type'])

            # Execute with timeout
            result = run_with_timeout(
                handler, task_data['args'], task_data['kwargs'],
                timeout=task_data.get('timeout', 1800)
            )

            self.broker.ack(self.worker_id, task_id, result)
        except Exception as e:
            self.broker.nack(self.worker_id, task_id, str(e))
        finally:
            self.active_tasks -= 1

    def _start_heartbeat_thread(self):
        """Send heartbeat every 5 seconds. If 3 heartbeats are missed
        (15 seconds), the supervisor considers this worker dead."""
        def heartbeat_loop():
            while not self._shutdown_requested:
                self.broker.r.setex(
                    f"heartbeat:{self.worker_id}",
                    15,  # TTL: 15 seconds (3 x 5s intervals)
                    json.dumps({
                        'active_tasks': self.active_tasks,
                        'load': psutil.cpu_percent(),
                        'memory': psutil.virtual_memory().percent,
                        'timestamp': time.time(),
                    })
                )
                time.sleep(5)

        Thread(target=heartbeat_loop, daemon=True).start()`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Concurrency Models
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>How It Works</th>
                        <th>Best For</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prefork (Multi-Process)</td>
                        <td>Parent process forks N child processes. Each child handles one task at a time. Used by Celery default.</td>
                        <td>CPU-bound tasks (ML inference, image processing). True parallelism via OS processes.</td>
                        <td>High memory overhead (each process copies address space). Slow to start.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thread Pool</td>
                        <td>Single process with N threads. Each thread handles one task concurrently.</td>
                        <td>I/O-bound tasks (API calls, DB queries, file uploads). Low memory overhead.</td>
                        <td>Python GIL limits CPU parallelism. Not suitable for CPU-heavy tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async (eventlet/gevent)</td>
                        <td>Single thread with cooperative scheduling. Green threads yield on I/O.</td>
                        <td>High-concurrency I/O tasks (1000+ concurrent HTTP requests).</td>
                        <td>No CPU parallelism. Monkey-patching can break libraries. Hard to debug.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Recommended)</td>
                        <td>N worker pods in Kubernetes, each running M threads. Total concurrency = N x M.</td>
                        <td>Mixed workloads. Scale pod count for CPU parallelism, thread count for I/O.</td>
                        <td>More complex configuration. Must tune N and M independently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Prefetch and Batching
                </h3>
                <p>
                  <strong>Prefetch count</strong> determines how many tasks a worker pulls from the broker
                  ahead of execution. A prefetch count of 1 means the worker pulls one task, executes it,
                  then pulls the next. A prefetch count of 4 means it pulls 4 tasks upfront.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Prefetch Count</th>
                        <th>Benefit</th>
                        <th>Drawback</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1 (Conservative)</td>
                        <td>Fair distribution. No task sits idle in a busy worker while other workers are free.</td>
                        <td>Higher latency between tasks (network round-trip per task).</td>
                        <td>Long-running tasks (minutes to hours). Priority-sensitive workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4-8 (Balanced)</td>
                        <td>Amortizes network overhead. Workers always have work ready.</td>
                        <td>If a worker crashes, up to N prefetched tasks are lost (must be re-enqueued from state store).</td>
                        <td>Short tasks (seconds). High throughput requirements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unlimited</td>
                        <td>Maximum throughput. Zero idle time between tasks.</td>
                        <td>Workers hoard tasks. Unfair distribution. Crash loses many tasks. Memory pressure.</td>
                        <td>Almost never. Only for fire-and-forget tasks with no importance.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Autoscaling Strategy
                </h3>
                <p>
                  Workers run as <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> Deployments
                  with Horizontal Pod Autoscaler (HPA) driven by custom <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Kubernetes HPA)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: task-worker-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: task-workers
  minReplicas: 10
  maxReplicas: 500
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 30   # React fast to queue buildup
      policies:
        - type: Percent
          value: 100                    # Double worker count per interval
          periodSeconds: 60
    scaleDown:
      stabilizationWindowSeconds: 300  # Wait 5 min before scaling down
      policies:
        - type: Percent
          value: 25                    # Remove at most 25% per interval
          periodSeconds: 120
  metrics:
    - type: External
      external:
        metric:
          name: redis_queue_depth_total
        target:
          type: AverageValue
          averageValue: "5"   # Target: 5 pending tasks per worker`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scaling Asymmetry: Fast Up, Slow Down</strong>
                    <br />
                    Scale-up is aggressive (double every 60s) because queue buildup means user-visible
                    latency. Scale-down is conservative (25% every 120s, after 5-minute stabilization)
                    because: (1) removing workers too fast causes tasks to pile up again, triggering
                    oscillation; (2) Kubernetes pod termination sends SIGTERM — in-flight tasks need
                    time to complete gracefully before the pod dies; (3) pod startup time (pulling images,
                    initializing connections) is 10-30 seconds, so over-scaling-down is costly.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RELIABILITY PATTERNS ============ */}
          <section id="reliability">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Reliability Patterns
                </h2>
                <p>
                  Reliability in a distributed task queue means ensuring that every submitted task
                  eventually completes successfully or is explicitly marked as failed. The system must
                  handle network partitions, worker crashes, broker failures, and duplicate deliveries
                  without losing tasks or executing them incorrectly.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Delivery Guarantees Explained
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Guarantee</th>
                        <th>Definition</th>
                        <th>How It Works</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>At-Most-Once</td>
                        <td>Task is delivered 0 or 1 times. May be lost.</td>
                        <td>Broker deletes task from queue immediately on dequeue. If worker crashes before processing, task is gone forever.</td>
                        <td>Simplest. No duplicates. But unacceptable for important tasks (payments, emails).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 700 }}>At-Least-Once (Our Choice)</td>
                        <td>Task is delivered 1 or more times. Never lost, but may be duplicated.</td>
                        <td>Broker moves task to processing list (not delete). If worker does not ACK within visibility timeout, task is re-enqueued. Guarantees delivery but may cause duplicate execution.</td>
                        <td>Requires idempotent task handlers. Standard choice for task queues.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exactly-Once</td>
                        <td>Task is delivered and processed exactly 1 time.</td>
                        <td>Impossible in theory (Two Generals Problem). Approximated by at-least-once + idempotency. The task handler checks an idempotency key before executing side effects.</td>
                        <td>High complexity. Requires idempotency store (Redis/DB). Worth it for financial transactions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Idempotency Implementation
                </h3>
                <p>
                  Since we use at-least-once delivery, every task handler must be idempotent. Here is how
                  to implement idempotency at the framework level so individual task authors do not need
                  to worry about it:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Idempotency Middleware)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class IdempotencyMiddleware:
    """Wraps task handlers with automatic idempotency checking.

    Uses a Redis-backed idempotency store with a configurable TTL.
    The idempotency key is derived from (task_type, task_args_hash).
    """

    def __init__(self, redis_client, ttl: int = 86400):
        self.r = redis_client
        self.ttl = ttl  # How long to remember completed tasks

    def wrap(self, handler):
        def idempotent_handler(task_id: str, *args, **kwargs):
            # Generate idempotency key from task content
            idem_key = f"idem:{task_id}"

            # Check if task was already completed
            existing = self.r.get(idem_key)
            if existing:
                return json.loads(existing)  # Return cached result

            # Acquire a distributed lock to prevent concurrent execution
            lock_key = f"lock:{task_id}"
            lock_acquired = self.r.set(lock_key, "1", nx=True, ex=300)

            if not lock_acquired:
                # Another worker is already processing this task
                raise TaskAlreadyRunning(task_id)

            try:
                result = handler(*args, **kwargs)

                # Store result with TTL for future dedup
                self.r.setex(idem_key, self.ttl, json.dumps(result))
                return result
            finally:
                self.r.delete(lock_key)

        return idempotent_handler`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Retry Backoff Patterns
                </h3>
                <p>
                  When a task fails, the retry delay determines when it re-enters the queue. The backoff
                  strategy must balance between retrying quickly (for transient failures) and not
                  overwhelming a struggling downstream service.
                </p>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Formula</th>
                        <th>Retry 1</th>
                        <th>Retry 2</th>
                        <th>Retry 3</th>
                        <th>Retry 4</th>
                        <th>Retry 5</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fixed</td>
                        <td><code>delay = 10s</code></td>
                        <td>10s</td>
                        <td>10s</td>
                        <td>10s</td>
                        <td>10s</td>
                        <td>10s</td>
                        <td>Simple tasks with known recovery time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Linear</td>
                        <td><code>delay = attempt x 30s</code></td>
                        <td>30s</td>
                        <td>60s</td>
                        <td>90s</td>
                        <td>120s</td>
                        <td>150s</td>
                        <td>Gradual backoff without extreme delays.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontWeight: 700 }}>Exponential (default)</td>
                        <td><code>delay = 2^attempt x 10s</code></td>
                        <td>20s</td>
                        <td>40s</td>
                        <td>80s</td>
                        <td>160s</td>
                        <td>320s</td>
                        <td>Most tasks. Quickly backs off to avoid thundering herd.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exponential + Jitter</td>
                        <td><code>delay = 2^attempt x 10s + random(0, 10s)</code></td>
                        <td>20-30s</td>
                        <td>40-50s</td>
                        <td>80-90s</td>
                        <td>160-170s</td>
                        <td>320-330s</td>
                        <td>High-volume tasks hitting same dependency. Jitter prevents synchronization.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Jitter Matters</strong>
                    <br />
                    Imagine 1,000 tasks all fail at the same time because an external API goes down.
                    With pure exponential backoff (no jitter), all 1,000 tasks retry at exactly the
                    same time — 20 seconds later. This creates a "thundering herd" that overwhelms the
                    recovering API. Adding random jitter spreads the retries across a time window,
                    giving the API time to recover gracefully. AWS recommends exponential backoff with
                    full jitter as the optimal strategy.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Failure Detection: Heartbeats and Visibility Timeout
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Visibility Timeout Sweeper)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class VisibilityTimeoutSweeper:
    """Background process that detects timed-out tasks and re-enqueues them.

    Runs every 10 seconds. Uses Redis sorted set with score = expiry time.
    ZRANGEBYSCORE finds all tasks whose visibility timeout has expired.
    """

    def __init__(self, broker: RedisBroker):
        self.broker = broker

    def sweep(self):
        """Find and re-enqueue tasks whose visibility timeout has expired."""
        now = time.time()

        # Find all workers with expired heartbeats
        dead_workers = self._find_dead_workers()

        for worker_id in dead_workers:
            # Get all tasks in this worker's processing list
            stale_tasks = self.broker.r.lrange(
                f'processing:{worker_id}', 0, -1
            )

            for task_id in stale_tasks:
                task_meta = self.broker.r.hgetall(f'task:{task_id}')
                visible_until = float(task_meta.get(b'visible_until', 0))

                if now > visible_until:
                    # Task has timed out — re-enqueue
                    self.broker.r.lrem(
                        f'processing:{worker_id}', 0, task_id
                    )
                    self.broker.nack(worker_id, task_id,
                                      'Visibility timeout exceeded')

                    metrics.counter('tasks_requeued_timeout').inc()

    def _find_dead_workers(self):
        """Workers whose heartbeat key has expired in Redis."""
        all_workers = self.broker.r.keys('processing:*')
        dead = []
        for key in all_workers:
            worker_id = key.decode().split(':', 1)[1]
            if not self.broker.r.exists(f'heartbeat:{worker_id}'):
                dead.append(worker_id)
        return dead`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Visibility Timeout Calculation Guide</strong>
                    <br />
                    Setting the visibility timeout too low causes premature re-dispatch (duplicates).
                    Setting it too high delays failure recovery. Use this formula:
                    <br /><br />
                    <code>visibility_timeout = max_expected_duration x 2 + heartbeat_miss_tolerance</code>
                    <br /><br />
                    Example: If a task typically takes 5 minutes (max 10 minutes), and heartbeat miss
                    tolerance is 15 seconds: <code>10 x 2 + 15s = 20 min 15s</code>. Round up to 21 minutes.
                    This gives a 2x safety margin over the worst-case execution time.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRIORITY QUEUES & SCHEDULING ============ */}
          <section id="priority-scheduling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Priority Queues and Scheduling
                </h2>
                <p>
                  Not all tasks are equal. A payment processing task should run before a marketing email
                  task. A scheduled report should execute at exactly 3:00 AM. Rate limiting must prevent
                  one tenant from consuming all worker capacity. This section covers how to implement
                  priority, scheduling, and fairness.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Priority Queue Implementation
                </h3>
                <p>
                  We use <strong>separate queues per priority level</strong> rather than a single sorted
                  set. Workers check queues in priority order: high, normal, low. This approach is simpler
                  and more efficient than a single priority-sorted structure because:
                </p>
                <ul className="inline-list">
                  <li>Redis LIST operations (LPUSH/BRPOP) are O(1), while sorted set operations (ZADD/ZRANGEBYSCORE) are O(log N).</li>
                  <li>Separate queues allow independent monitoring (how deep is the high-priority backlog?).</li>
                  <li>Workers can be dedicated to specific priority levels (critical tasks get dedicated workers).</li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Priority Dispatch)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class PriorityDispatcher:
    """Dispatches tasks from queues in priority order.

    Uses a weighted round-robin to prevent starvation of low-priority tasks.
    Without starvation prevention, a continuous stream of high-priority tasks
    would block all normal and low tasks indefinitely.
    """

    # Weights: high gets 6 pulls, normal gets 3, low gets 1
    PRIORITY_WEIGHTS = {
        'high': 6,
        'normal': 3,
        'low': 1,
    }

    def __init__(self, broker: RedisBroker):
        self.broker = broker
        self._build_round_robin()

    def _build_round_robin(self):
        """Build a weighted sequence: [H,H,H,H,H,H,N,N,N,L]"""
        self.sequence = []
        for priority, weight in self.PRIORITY_WEIGHTS.items():
            self.sequence.extend([f'queue:{priority}'] * weight)
        self.index = 0

    def next_task(self, worker_id: str, timeout: int = 5):
        """Get next task using weighted round-robin across priority levels."""
        attempts = 0
        total = len(self.sequence)

        while attempts < total:
            queue = self.sequence[self.index % total]
            self.index = (self.index + 1) % total
            attempts += 1

            task_id = self.broker.r.rpoplpush(
                queue, f'processing:{worker_id}'
            )
            if task_id:
                return task_id

        # All queues empty — block on any queue
        return self.broker.r.brpop(
            ['queue:high', 'queue:normal', 'queue:low'],
            timeout=timeout
        )`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Scheduling: Cron, ETA, and Delayed Tasks
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Schedule Type</th>
                        <th>Description</th>
                        <th>Implementation</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Immediate</td>
                        <td>Execute as soon as a worker is available</td>
                        <td>LPUSH to the appropriate priority queue directly</td>
                        <td>Send welcome email after user signup</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA (Delayed)</td>
                        <td>Execute at a specific future time</td>
                        <td>ZADD to delayed sorted set with score = Unix timestamp. Scheduler moves to queue when time arrives.</td>
                        <td>Send payment reminder in 24 hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Countdown</td>
                        <td>Execute after a relative delay</td>
                        <td>Convert to ETA: <code>eta = now() + countdown_seconds</code></td>
                        <td>Retry payment charge in 30 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cron (Recurring)</td>
                        <td>Execute on a schedule (e.g., every hour)</td>
                        <td>Scheduler service evaluates cron expressions, creates new task instances at each tick. Uses leader election to prevent duplicates.</td>
                        <td>Generate daily analytics report at 2 AM UTC</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Scheduler Service)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class SchedulerService:
    """Manages delayed and recurring tasks.

    Runs as a single leader-elected instance to prevent duplicate scheduling.
    Uses Redis sorted set where score = next_execution_timestamp.
    """

    def __init__(self, broker: RedisBroker):
        self.broker = broker

    def tick(self):
        """Called every second. Move due tasks from delayed set to queue."""
        now = time.time()

        # Atomically get and remove all tasks with score <= now
        # Using ZPOPMIN in a loop for atomicity
        while True:
            result = self.broker.r.zpopmin('delayed', count=100)
            if not result:
                break

            for task_id_bytes, score in result:
                task_id = task_id_bytes.decode()
                if score > now:
                    # Went past the current time — put it back
                    self.broker.r.zadd('delayed', {task_id: score})
                    break

                # Move to appropriate queue
                task_meta = self.broker.r.hgetall(f'task:{task_id}')
                priority = task_meta.get(b'priority', b'normal').decode()
                self.broker.r.lpush(f'queue:{priority}', task_id)
                self.broker.r.hset(f'task:{task_id}', 'state', 'pending')

    def register_cron(self, task_type: str, cron_expr: str, kwargs: dict):
        """Register a recurring task with a cron expression."""
        next_run = croniter(cron_expr).get_next(float)

        cron_task = {
            'task_type': task_type,
            'cron_expr': cron_expr,
            'kwargs': kwargs,
            'is_cron': True,
        }

        task_id = self.broker.enqueue(cron_task, eta=next_run)
        # Store cron metadata for rescheduling after completion
        self.broker.r.hset(f'cron:{task_id}', mapping={
            'cron_expr': cron_expr,
            'task_type': task_type,
            'kwargs': json.dumps(kwargs),
        })`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rate Limiting
                </h3>
                <p>
                  Rate limiting prevents any single tenant or task type from monopolizing worker capacity.
                  We implement rate limiting at the dispatch layer using a <strong>token bucket algorithm</strong>{' '}
                  backed by <TechTooltip techId="redis">Redis</TechTooltip>.
                </p>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Token Bucket Rate Limiter)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TaskRateLimiter:
    """Token bucket rate limiter for task dispatch.

    Limits how many tasks of a given type can be dispatched per second.
    Example: email_send tasks limited to 100/sec to avoid SMTP throttling.
    """

    def __init__(self, redis_client, rate: int, burst: int):
        self.r = redis_client
        self.rate = rate    # tokens per second
        self.burst = burst  # max burst size

    def allow(self, key: str) -> bool:
        """Check if a task is allowed to proceed."""
        now = time.time()
        pipe = self.r.pipeline()

        # Lua script for atomic token bucket
        lua = """
        local key = KEYS[1]
        local rate = tonumber(ARGV[1])
        local burst = tonumber(ARGV[2])
        local now = tonumber(ARGV[3])

        local data = redis.call('HMGET', key, 'tokens', 'last_refill')
        local tokens = tonumber(data[1]) or burst
        local last = tonumber(data[2]) or now

        -- Refill tokens based on elapsed time
        local elapsed = now - last
        tokens = math.min(burst, tokens + (elapsed * rate))

        if tokens >= 1 then
            tokens = tokens - 1
            redis.call('HMSET', key, 'tokens', tokens, 'last_refill', now)
            redis.call('EXPIRE', key, 60)
            return 1
        end
        return 0
        """

        result = self.r.eval(lua, 1, f'ratelimit:{key}',
                              self.rate, self.burst, now)
        return result == 1`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Rate Limiting vs Priority: Two Different Dimensions</strong>
                    <br />
                    Priority controls the order of execution (which task goes first). Rate limiting
                    controls the pace of execution (how many tasks per second). A high-priority,
                    rate-limited task type will be picked up before low-priority tasks, but the
                    dispatch rate is capped. These two dimensions are orthogonal and must be
                    implemented independently.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEAD LETTER QUEUES & ERROR HANDLING ============ */}
          <section id="dlq-error-handling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💀</span>
                  Dead Letter Queues and Error Handling
                </h2>
                <p>
                  A Dead Letter Queue (DLQ) is where tasks go to die — or more precisely, where they go
                  when the system has exhausted all automated recovery options. The DLQ is not a failure
                  state to be avoided; it is a <strong>critical observability and recovery mechanism</strong>.
                  Without it, permanently failing tasks would retry forever, consuming worker capacity
                  and masking the underlying issue.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  DLQ Entry Structure
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (DLQ Entry)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "task_id": "task-a1b2c3d4",
  "task_type": "payment.charge_customer",
  "original_queue": "queue:high",
  "payload": {
    "customer_id": "cust_12345",
    "amount_cents": 4999,
    "currency": "USD",
    "idempotency_key": "order_67890"
  },
  "error_history": [
    {
      "attempt": 1,
      "timestamp": "2026-02-16T10:00:00Z",
      "error": "ConnectionError: Payment gateway timeout after 30s",
      "worker_id": "worker-abc123",
      "duration_ms": 30012
    },
    {
      "attempt": 2,
      "timestamp": "2026-02-16T10:00:20Z",
      "error": "ConnectionError: Payment gateway timeout after 30s",
      "worker_id": "worker-def456",
      "duration_ms": 30008
    },
    {
      "attempt": 3,
      "timestamp": "2026-02-16T10:00:60Z",
      "error": "HTTPError: 503 Service Unavailable",
      "worker_id": "worker-ghi789",
      "duration_ms": 1523
    }
  ],
  "max_retries": 3,
  "created_at": "2026-02-16T10:00:00Z",
  "failed_at": "2026-02-16T10:00:60Z",
  "dlq_reason": "MAX_RETRIES_EXCEEDED"
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Error Classification and Handling Strategies
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Error Type</th>
                        <th>Examples</th>
                        <th>Retryable?</th>
                        <th>Handling Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transient</td>
                        <td>Network timeout, 503, rate limited (429), connection refused</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Yes</td>
                        <td>Retry with exponential backoff + jitter. These errors self-resolve as the dependency recovers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Permanent</td>
                        <td>400 Bad Request, validation error, missing resource (404)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>No</td>
                        <td>Immediately move to DLQ. Retrying will never succeed because the input is invalid. Alert the producing team.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td>OOM kill, segfault, disk full, worker crash</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Maybe</td>
                        <td>Retry on a different worker. If the same task crashes 2+ workers, it is likely a poison pill — move to DLQ.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeout</td>
                        <td>Task exceeds visibility timeout, handler exceeds execution timeout</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Depends</td>
                        <td>Retry with a longer timeout if the task is known to be slow. Otherwise, investigate why the task is hanging.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Poison Pill</td>
                        <td>Task that crashes every worker it touches (e.g., triggers OOM, infinite loop)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>No</td>
                        <td>After crashing 2 different workers, auto-move to DLQ with a POISON_PILL flag. Alert on-call immediately.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DLQ Operations
                </h3>
                <p>
                  The DLQ is not just a dump for failed tasks. It provides operational tooling for
                  diagnosis and recovery:
                </p>
                <ul className="inline-list">
                  <li><strong>Inspect:</strong> View task payload, error history, and metadata. Engineers can diagnose why the task failed without looking at logs.</li>
                  <li><strong>Replay:</strong> Re-submit a single task or a batch of tasks back to the original queue after fixing the underlying issue.</li>
                  <li><strong>Purge:</strong> Delete tasks from the DLQ that are no longer relevant (e.g., the order was cancelled, the user was deleted).</li>
                  <li><strong>Alert:</strong> DLQ depth is a critical monitoring metric. If DLQ depth exceeds a threshold, page the on-call engineer. DLQ growth rate indicates a systemic failure.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>DLQ as a Debugging Superpower</strong>
                    <br />
                    At Stripe, the DLQ is one of the most valuable debugging tools. When a bug ships
                    that causes payment tasks to fail, the DLQ captures every affected task with its
                    full payload and error stack trace. After deploying the fix, engineers replay the
                    DLQ to process all affected payments. Without the DLQ, those tasks would be
                    permanently lost, and customers would need to re-submit payments manually.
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
                  The task queue exposes both an HTTP REST API (for external producers and admin tools)
                  and a <TechTooltip techId="grpc">gRPC</TechTooltip> API (for internal service-to-service
                  communication with lower latency). All endpoints are versioned (<code>/api/v1/</code>).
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
                        <td><code>/api/v1/tasks</code></td>
                        <td>Submit a new task</td>
                        <td>Returns task_id immediately. Payload persisted to PostgreSQL and enqueued to Redis atomically. Producer does not wait for execution.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tasks/:id</code></td>
                        <td>Get task status and result</td>
                        <td>Checks Redis first (hot), falls back to PostgreSQL (cold). Returns state, progress, result, or error.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DELETE</code></td>
                        <td><code>/api/v1/tasks/:id</code></td>
                        <td>Revoke/cancel a task</td>
                        <td>If PENDING, removes from queue. If RUNNING, sends SIGTERM to worker. Idempotent — revoking a completed task is a no-op.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/queues</code></td>
                        <td>List all queues with depth</td>
                        <td>Returns queue name, depth, oldest message age, and consumer count. Critical for monitoring dashboards.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/tasks/batch</code></td>
                        <td>Submit multiple tasks atomically</td>
                        <td>Uses Redis pipeline for batch enqueue. All-or-nothing: either all tasks are enqueued or none. Returns array of task_ids.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/dlq/:id/replay</code></td>
                        <td>Replay a failed task from DLQ</td>
                        <td>Creates a new task instance with the same payload. Original DLQ entry is marked as replayed (not deleted, for audit trail).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Task Submission Request and Response
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Submit Task Request)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /api/v1/tasks
Content-Type: application/json
Authorization: Bearer <api_key>

{
  "task_type": "email.send_transactional",
  "args": [],
  "kwargs": {
    "to": "user@example.com",
    "template": "order_confirmation",
    "order_id": "ord_12345"
  },
  "priority": "high",
  "queue": "email",
  "eta": "2026-02-16T15:00:00Z",
  "max_retries": 5,
  "timeout": 300,
  "idempotency_key": "email-ord_12345-confirmation",
  "callback_url": "https://api.myapp.com/webhooks/task-complete",
  "metadata": {
    "tenant_id": "tenant_abc",
    "correlation_id": "req_xyz789"
  }
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Submit Task Response)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`HTTP/1.1 202 Accepted

{
  "task_id": "task-a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "state": "pending",
  "queue": "email",
  "priority": "high",
  "eta": "2026-02-16T15:00:00Z",
  "created_at": "2026-02-16T14:30:00Z",
  "status_url": "/api/v1/tasks/task-a1b2c3d4-e5f6-7890-abcd-ef1234567890"
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why 202 Accepted (not 201 Created)?</strong>
                    <br />
                    HTTP 202 means "the request has been accepted for processing, but processing has
                    not been completed." This is semantically correct — the task has been enqueued,
                    not executed. 201 Created implies the resource is complete and ready to retrieve,
                    which is misleading. The <code>status_url</code> in the response allows the client
                    to poll for completion, implementing the <strong>Asynchronous Request-Reply pattern</strong>.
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
                  Scaling a distributed task queue involves scaling three independent dimensions:
                  the broker (message throughput), the workers (execution capacity), and the state
                  store (metadata persistence). Each has different scaling characteristics.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Scaling Method</th>
                        <th>Trigger Metric</th>
                        <th>Scale Limit</th>
                        <th>Bottleneck When Exceeded</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Broker</td>
                        <td>Redis Cluster (hash slots)</td>
                        <td>Memory usage above 70%, ops/sec above 80K</td>
                        <td>1000 nodes (theoretical)</td>
                        <td>Cross-slot operations fail. Multi-key commands limited to same hash slot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Worker Pool</td>
                        <td><TechTooltip techId="kubernetes">K8s HPA</TechTooltip> (horizontal pod autoscaling)</td>
                        <td>Queue depth / worker count above 5</td>
                        <td>Limited by cluster node count and resource quotas</td>
                        <td>Pod scheduling latency increases. Node autoscaler may be slow (minutes).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL State Store</td>
                        <td>Read replicas + connection pooling (PgBouncer)</td>
                        <td>Connection count above 80%, query latency above 50ms</td>
                        <td>~50K QPS per replica</td>
                        <td>Write bottleneck on primary. Consider sharding by tenant_id for multi-tenant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler</td>
                        <td>Leader election (single instance)</td>
                        <td>Tick latency above 1 second</td>
                        <td>~100K scheduled tasks per tick</td>
                        <td>Use multiple schedulers with partitioned delayed sets (shard by hash of task_id).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway</td>
                        <td>Horizontal scaling behind load balancer</td>
                        <td>Request latency above 100ms, error rate above 0.1%</td>
                        <td>Effectively unlimited (stateless)</td>
                        <td>Rarely the bottleneck. If it is, the problem is downstream.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Worker Scaling Scenarios
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Queue Depth</th>
                        <th>Current Workers</th>
                        <th>Action</th>
                        <th>Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Normal Load</td>
                        <td>50</td>
                        <td>10</td>
                        <td>No action (5 tasks/worker within target)</td>
                        <td>Tasks processed within seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Burst (marketing blast)</td>
                        <td>50,000</td>
                        <td>10</td>
                        <td>Scale to 20 (30s), 40 (60s), 80 (90s), ... up to 500</td>
                        <td>Queue drains in ~10 minutes instead of hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-burst cooldown</td>
                        <td>0</td>
                        <td>500</td>
                        <td>Wait 5 min stabilization, then scale down 25% every 2 min</td>
                        <td>Graceful descent: 500, 375, 281, 211, ... back to baseline</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Downstream failure</td>
                        <td>Growing (100/sec)</td>
                        <td>100</td>
                        <td>Scale up workers (but they will just fail faster). Circuit breaker activates.</td>
                        <td>Circuit breaker stops dispatch. Tasks accumulate in queue. Alert fires.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scaling Anti-Pattern: Scaling Workers During Downstream Failure</strong>
                    <br />
                    When a downstream dependency (e.g., payment gateway) is down, scaling up workers
                    does not help — it makes things worse. More workers hit the failing dependency
                    faster, potentially getting the entire system rate-limited or blocked. The correct
                    response is a <strong>circuit breaker</strong>: detect the downstream failure,
                    stop dispatching tasks of that type, and let them accumulate in the queue. When
                    the dependency recovers, resume dispatch. The queue acts as a natural buffer.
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
                  Every distributed system has bottlenecks. Acknowledging them and having mitigation
                  strategies ready demonstrates engineering maturity. Here are the most critical
                  bottlenecks in a distributed task queue and how to address them.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Exhaustion</td>
                        <td>OOM errors, enqueue failures, increased latency</td>
                        <td>Too many pending/delayed tasks in memory. Each task with 5KB payload, 1M tasks = 5GB.</td>
                        <td>Set maxmemory with allkeys-lru policy. Move large payloads to S3 and store only references in Redis. Shard across Redis Cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Queue (Single Queue Overload)</td>
                        <td>One queue has 100K tasks, others are empty. Workers starve non-hot queues.</td>
                        <td>A single task type dominates (e.g., email blast). Workers all pull from the same queue.</td>
                        <td>Dedicate worker pools per queue. Use weighted round-robin dispatch. Rate-limit the hot task type.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Write Bottleneck</td>
                        <td>Task state updates take 50ms+. Enqueue latency increases.</td>
                        <td>Every task transition writes to PostgreSQL. At 1K TPS, that is 1K writes/sec to the state store.</td>
                        <td>Batch state updates (write every 100ms instead of per-task). Use async writes for non-critical states. Shard by task_id.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Poison Pill Tasks</td>
                        <td>Workers crash repeatedly. Queue depth grows despite healthy workers.</td>
                        <td>A malformed task triggers a bug (OOM, segfault) in every worker that tries to execute it.</td>
                        <td>Track crash count per task. After 2 crashes on different workers, auto-move to DLQ. Isolate in a separate "quarantine" worker.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler Single Point of Failure</td>
                        <td>Scheduled tasks stop running. Cron jobs missed.</td>
                        <td>Scheduler runs as a single leader-elected instance. If the leader crashes, a new leader must be elected.</td>
                        <td>Use Redis-based leader election with short TTL (10s). Standby instances continuously attempt to acquire the lock. Failover completes in under 10 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Partition (Broker Isolation)</td>
                        <td>Workers cannot reach broker. Tasks stop processing.</td>
                        <td>Network split between worker cluster and Redis broker.</td>
                        <td>Deploy Redis and workers in same availability zone. Use Redis Sentinel for failover. Workers reconnect with exponential backoff.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Monitoring is the First Mitigation</strong>
                    <br />
                    Every bottleneck above can be detected before it causes an outage through proper
                    monitoring. The key metrics to track with{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> and visualize in{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip>:
                    <br /><br />
                    Queue depth per queue (trend), task latency p50/p95/p99, worker utilization
                    percentage, retry rate per task type, DLQ depth and growth rate, Redis memory
                    usage and ops/sec, PostgreSQL connection pool utilization.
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
                  Every architectural decision involves trade-offs. In a system design interview, being
                  explicit about what you are giving up is as important as explaining what you gain.
                  Here are the key trade-offs in our distributed task queue design.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Chose</th>
                        <th>What We Gave Up</th>
                        <th>Why This Trade-off Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Broker Technology</td>
                        <td>Redis (in-memory)</td>
                        <td>Kafka-level durability and throughput</td>
                        <td>Our scale (10M tasks/day) does not need Kafka throughput. Sub-millisecond dispatch latency is more valuable than million-message throughput. Dual-write to PostgreSQL compensates for Redis durability weakness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery Guarantee</td>
                        <td>At-least-once</td>
                        <td>Exactly-once (no duplicates)</td>
                        <td>True exactly-once is impossible in distributed systems. At-least-once + idempotency achieves the same practical outcome with lower complexity. Every task handler must be idempotent — this is a design contract, not a limitation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Persistence</td>
                        <td>Dual-write (Redis + PostgreSQL)</td>
                        <td>Simplicity (single store)</td>
                        <td>Redis alone is not durable enough. PostgreSQL alone is not fast enough for dispatch. The dual-write adds ~4ms latency to enqueue but guarantees zero task loss. The complexity is worth it for production reliability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Worker Orchestration</td>
                        <td>Kubernetes</td>
                        <td>Bare metal performance, simpler deployment</td>
                        <td>Kubernetes adds ~5% overhead (container runtime, network overlay) but provides autoscaling, self-healing, rolling updates, and resource isolation out of the box. The operational savings far outweigh the performance cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority Model</td>
                        <td>Separate queues with weighted round-robin</td>
                        <td>Fine-grained per-task priority (sorted set)</td>
                        <td>Three priority levels cover 99% of use cases. A sorted set with per-task priority adds O(log N) overhead to every enqueue/dequeue and is harder to monitor. Simplicity wins unless the requirement explicitly demands fine-grained priority.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler Architecture</td>
                        <td>Single leader-elected instance</td>
                        <td>Horizontal scalability of scheduling</td>
                        <td>A single scheduler avoids duplicate scheduling (the hardest bug in cron systems). Leader election provides failover in under 10 seconds. For most systems, one scheduler handles millions of scheduled tasks. Sharded scheduling adds significant complexity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>CAP Theorem Application</strong>
                    <br />
                    Our task queue favors <strong>Availability and Partition Tolerance (AP)</strong> over
                    strong Consistency. During a network partition, workers continue processing tasks
                    from their local Redis replica, even if the state store is temporarily unreachable.
                    This may cause a task to execute twice (the partition heals and the state store shows
                    it was re-dispatched), but idempotency handles this gracefully. The alternative —
                    halting all task processing during a partition — would violate our 99.99% availability
                    requirement and cause cascading failures in every service that depends on the task queue.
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
                  <li><span>1.</span>"Celery: Distributed Task Queue" - Official Documentation (celeryproject.org)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 4, 11 on encoding and stream processing</li>
                  <li><span>3.</span>"Building Reliable Reprocessing and Dead Letter Queues with Kafka" - Uber Engineering Blog</li>
                  <li><span>4.</span>"Exponential Backoff and Jitter" - AWS Architecture Blog (Marc Brooker)</li>
                  <li><span>5.</span>"Reliable Task Scheduling with Temporal" - Temporal.io Documentation</li>
                  <li><span>6.</span>"Redis Streams vs Lists for Task Queues" - Redis.io Best Practices</li>
                  <li><span>7.</span>"Sidekiq Best Practices" by Mike Perham - Patterns for reliable background job processing</li>
                  <li><span>8.</span>"RabbitMQ in Depth" by Gavin Roy (Manning) - Exchange patterns and delivery guarantees</li>
                  <li><span>9.</span>"Distributed Systems for Fun and Profit" by Mikito Takada - Exactly-once delivery impossibility proof</li>
                  <li><span>10.</span>"System Design Interview Vol. 2" by Alex Xu - Chapter on message queue design</li>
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
                    { id: 'rabbitmq', name: 'RabbitMQ', icon: '🐇' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default DistributedTaskQueue;
