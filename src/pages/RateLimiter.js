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
  { id: 'algorithms', label: 'Rate Limiting Algorithms' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'distributed', label: 'Distributed Rate Limiting' },
  { id: 'rules-engine', label: 'Rules Engine' },
  { id: 'client-side', label: 'Client-Side Strategies' },
  { id: 'layers', label: 'Rate Limiting at Different Layers' },
  { id: 'monitoring', label: 'Monitoring & Analytics' },
  { id: 'api', label: 'API Design & Headers' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RateLimiter() {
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
            <span className="problem-detail__difficulty problem-detail__difficulty--medium">
              Medium
            </span>
            <h1 className="problem-detail__title">Design a Rate Limiter</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 45 min read</span>
              <span className="problem-detail__meta-item">🏢 Cloudflare, Stripe, AWS, Google, Kong</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--security">Security</span>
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
                    <span className="summary-box__item-value">Design a distributed rate limiter to protect APIs from abuse and overload</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Millions of API clients, billions of requests per day, sub-millisecond decision latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Distributed counting, race conditions, algorithm accuracy vs memory tradeoffs</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Redis with Lua scripts, Sliding Window Counter, API Gateway middleware, Rules Engine</span>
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
                  A rate limiter is a defensive mechanism that controls the rate of requests a client can send
                  to an API within a given time window. It sits in the critical path of every incoming request
                  and must make an allow/deny decision in <strong>sub-millisecond latency</strong> without
                  becoming a bottleneck itself.
                </p>
                <p>
                  Rate limiting is not just about preventing abuse. It serves multiple critical functions:
                  protecting backend services from overload during traffic spikes, ensuring fair resource
                  allocation among clients, reducing infrastructure costs by preventing wasteful computation,
                  and defending against DDoS attacks. Companies like{' '}
                  <strong>Cloudflare process over 57 million HTTP requests per second</strong>, and every single
                  one passes through a rate limiter.
                </p>
                <p>
                  This is one of the most popular system design interview questions because it tests
                  your understanding of distributed systems fundamentals: concurrency, atomicity, consistency
                  in distributed counters, and the subtle tradeoffs between accuracy and performance. Stripe,
                  Cloudflare, and AWS all ask variations of this question.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by asking the interviewer: "Should the rate limiter be a standalone service, middleware
                    in an API gateway, or a library?" This shows you understand the deployment model matters.
                    Most interviewers want you to design it as middleware in a distributed API gateway backed
                    by a centralized counter store.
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
                  A rate limiter seems simple on the surface — just count requests and reject when over the limit.
                  But at scale, every aspect becomes a design challenge. Here is the systematic reasoning
                  a senior engineer uses to derive the architecture from first principles.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  A rate limiter, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Identify:</strong> Determine who is making the request (by API key, IP, user ID, or a combination).</li>
                  <li><strong>Count:</strong> Track how many requests this identity has made in the current time window.</li>
                  <li><strong>Decide:</strong> Compare the count against the configured limit and return allow or deny.</li>
                  <li><strong>Respond:</strong> If denied, return HTTP 429 with appropriate headers telling the client when to retry.</li>
                </ul>
                <p>
                  The critical insight is that <strong>Step 2 (Count) is the hard part</strong>. In a single-server
                  setup, an in-memory counter works fine. But when you have 50 API gateway instances, each handling
                  thousands of requests per second, they all need to agree on the count. This is a distributed
                  consensus problem disguised as a simple counter.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When a candidate immediately identifies distributed counting as the hard problem, the interviewer
                    knows they have real-world experience. Many candidates focus on the algorithm (token bucket vs
                    sliding window) without realizing that the distributed coordination is 10x harder.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of rate limiting are equally difficult. Ranking by complexity helps us
                  allocate design time correctly:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Counter Atomicity</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>50 gateway instances incrementing the same counter simultaneously. Without atomicity, race conditions allow 2-3x the intended limit through.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Algorithm Accuracy vs Memory</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Exact sliding window requires storing every request timestamp (unbounded memory). Approximate algorithms save memory but leak requests at window boundaries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rules Engine Flexibility</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Different endpoints need different limits. Free users differ from paid users. Rules must be hot-reloadable without restarts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Budget</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>The rate limiter adds latency to every request. If it takes 10ms, a 50ms API suddenly becomes 60ms. Must be under 1ms on the critical path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Identification</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Extracting API key or IP from headers is straightforward. The challenge is spoofing prevention, which is handled upstream.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Distributed counter atomicity is the core challenge. This is where
                  60% of the design effort should go. The algorithm choice (token bucket vs sliding window)
                  is secondary to getting the distributed coordination right.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>100K+ rate limit checks per second</strong> — Each API request requires one rate limit
                    check. At 100K QPS across all gateway instances, the counter store must handle 100K reads and
                    100K writes per second. This rules out any traditional relational database.
                  </li>
                  <li>
                    <strong>Sub-millisecond latency requirement</strong> — The rate limiter sits in the hot path.
                    A network round-trip to a remote database takes 1-5ms. We need an in-memory data store
                    co-located with or within 1ms network hop of the gateway. This points directly to{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip>.
                  </li>
                  <li>
                    <strong>Millions of distinct rate limit keys</strong> — Each user/IP/API-key combination is
                    a separate counter. At 10M active API keys with 100 bytes per counter, total memory is ~1GB.
                    Easily fits in a single Redis instance, but we shard for availability.
                  </li>
                  <li>
                    <strong>Atomic increment + check</strong> — The read-increment-compare operation must be
                    atomic. Redis single-threaded execution model with Lua scripts provides exactly this guarantee
                    without external locking.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>{"The \"Why\" Framework"}</strong>
                    We use Redis not because it is popular, but because the constraints demand an in-memory data
                    store with atomic operations and sub-millisecond latency. If the latency requirement were
                    relaxed to 10ms, PostgreSQL with connection pooling would work fine. The constraint forced
                    the choice.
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
                      title: 'Choose the Right Algorithm',
                      desc: 'Compare Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log, and Sliding Window Counter. Each has different accuracy, memory, and implementation tradeoffs. The algorithm determines the quality of rate limiting.',
                    },
                    {
                      title: 'Design the Distributed Architecture',
                      desc: 'How do 50 gateway instances share counters? Redis as a centralized store with Lua scripts for atomicity. Handle Redis failures gracefully — should we fail-open (allow all) or fail-closed (deny all)?',
                    },
                    {
                      title: 'Build the Rules Engine',
                      desc: 'Rate limits differ by endpoint, user tier, and time of day. The rules engine must be configurable without code changes and hot-reloadable without restarts.',
                    },
                    {
                      title: 'Design Response Headers and Client Behavior',
                      desc: 'HTTP 429 responses must include X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After headers. Clients use these for exponential backoff.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does our Redis cluster handle 100K operations per second? (Yes — single Redis handles 100K+.) Does the memory fit? (10M keys x 100B = 1GB.) Numbers confirm feasibility.',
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
                    Many candidates jump straight to describing the Token Bucket algorithm without first asking
                    where the rate limiter lives, how it coordinates across multiple servers, or what happens
                    when the counter store is unavailable. The algorithm is only 20% of the design. The
                    distributed infrastructure is the other 80%.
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
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Limit requests based on configurable rules (per user, per IP, per API key, per endpoint)</li>
                      <li>Return HTTP 429 (Too Many Requests) when limit is exceeded</li>
                      <li>Include rate limit headers in all responses (remaining quota, reset time)</li>
                      <li>Support multiple time windows (per second, per minute, per hour, per day)</li>
                      <li>Support tiered rate limits (free tier: 100/min, pro tier: 1000/min, enterprise: custom)</li>
                      <li>Allow rules to be updated without service restarts (hot reload)</li>
                      <li>Provide analytics on rate limit hits and blocked requests</li>
                      <li>Support both global and per-endpoint rate limits simultaneously</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Sub-millisecond decision latency (must not add noticeable overhead)</li>
                      <li>High availability (99.99% uptime — rate limiter downtime means API downtime)</li>
                      <li>Accurate counting in a distributed environment (no more than 1% over-allowance)</li>
                      <li>Horizontally scalable to handle millions of unique clients</li>
                      <li>Graceful degradation when the counter store is unavailable</li>
                      <li>Minimal memory footprint per rate limit key</li>
                      <li>Support for burst traffic (allow short bursts above steady-state rate)</li>
                      <li>No single point of failure in the rate limiting infrastructure</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Sub-millisecond latency\""}</strong> — This eliminates any disk-based storage. The
                    counter store must be entirely in-memory. It also means we cannot make multiple network
                    round-trips per decision. The check-and-increment must be a single atomic operation.
                    <br /><br />
                    <strong>{"\"Graceful degradation\""}</strong> — This is the most critical non-functional requirement.
                    If Redis goes down, should we block all traffic (fail-closed) or allow all traffic (fail-open)?
                    For most APIs, fail-open is correct: temporarily allowing unlimited traffic for 30 seconds
                    is better than taking the entire API offline. For payment APIs, fail-closed may be appropriate.
                    This decision must be configurable per endpoint.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on server-side rate limiting as middleware in an API gateway.
                    We will cover client-side retry strategies and DDoS-level rate limiting in dedicated
                    sections, but the core design is the middleware component with a distributed counter store.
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
                  Back-of-the-envelope calculations validate our technology choices. Each number directly
                  confirms or eliminates an approach.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Active API Keys</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K</div>
                    <div className="estimation-card__label">Requests/Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"<1ms"}</div>
                    <div className="estimation-card__label">Decision Latency</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~1GB</div>
                    <div className="estimation-card__label">Counter Memory</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limit Checks/sec</td>
                        <td>1 check per API request</td>
                        <td><code>~100,000</code></td>
                        <td>Single Redis instance handles 100K+ ops/sec. Feasible with one node, but we replicate for HA.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory per Key (Token Bucket)</td>
                        <td>key (64B) + tokens (8B) + timestamp (8B) + TTL metadata (20B)</td>
                        <td><code>~100 bytes</code></td>
                        <td>Extremely compact. Even naive approaches fit in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Counter Memory</td>
                        <td>10M keys x 100B per key</td>
                        <td><code>~1 GB</code></td>
                        <td>Fits easily in a single Redis instance (typical: 25-64GB). Memory is not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory (Sliding Window Log)</td>
                        <td>10M keys x avg 100 timestamps x 8B each</td>
                        <td><code>~8 GB</code></td>
                        <td>Still fits in Redis, but 8x more expensive. For high-rate endpoints, this grows unboundedly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth</td>
                        <td>100K ops/sec x 200B avg payload</td>
                        <td><code>~20 MB/s</code></td>
                        <td>Trivial for modern networks (10Gbps). Network is not a constraint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rules Storage</td>
                        <td>1000 rules x 500B per rule</td>
                        <td><code>~500 KB</code></td>
                        <td>Rules are tiny. Can be cached in each gateway instance's local memory with periodic sync.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Memory vs Accuracy Tradeoff</strong>
                    The Sliding Window Log algorithm stores every individual request timestamp, giving perfect
                    accuracy but using 8x more memory. The Sliding Window Counter uses only two counters per
                    window (100 bytes) with 99.7% accuracy. At 10M keys, this is the difference between
                    1GB and 8GB. For most use cases, <strong>99.7% accuracy for 8x less memory</strong> is
                    the obvious choice.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RATE LIMITING ALGORITHMS ============ */}
          <section id="algorithms">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Rate Limiting Algorithms
                </h2>
                <p>
                  The algorithm determines how accurately and efficiently we count requests. Each algorithm
                  makes a different tradeoff between accuracy, memory usage, burst handling, and implementation
                  complexity. We analyze five approaches and derive which one to use.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm 1: Token Bucket
                </h3>
                <p>
                  A bucket holds tokens. Each request consumes one token. Tokens are added at a fixed rate
                  (e.g., 10 tokens per second). If the bucket is empty, the request is rejected. The bucket
                  has a maximum capacity, allowing bursts up to that capacity.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode — Token Bucket</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TokenBucket:
    tokens: float          # Current number of tokens
    max_tokens: int        # Bucket capacity (burst size)
    refill_rate: float     # Tokens added per second
    last_refill: timestamp # Last time tokens were added

    def allow_request():
        now = current_time()
        # Refill tokens based on elapsed time
        elapsed = now - last_refill
        tokens = min(max_tokens, tokens + elapsed * refill_rate)
        last_refill = now

        if tokens >= 1:
            tokens -= 1
            return ALLOW
        else:
            return REJECT`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Pros:</strong> Simple to implement, allows bursts (good for real-world traffic patterns),
                  memory-efficient (just 2 numbers per key). <strong>Cons:</strong> Hard to tune the burst size
                  vs steady rate. Two parameters (rate + burst) can confuse API consumers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm 2: Leaky Bucket
                </h3>
                <p>
                  Requests enter a FIFO queue (the bucket). The queue is drained at a fixed rate. If the queue
                  is full, new requests are rejected. This produces a perfectly smooth output rate regardless
                  of input burstiness.
                </p>
                <p>
                  <strong>Pros:</strong> Produces smooth, predictable output rate. Good for APIs that call downstream
                  services with fixed capacity. <strong>Cons:</strong> Does not allow any bursts, even short ones.
                  A user who has been idle for an hour gets the same rate as one who has been hammering the API.
                  The queue adds latency (requests wait in the queue instead of being processed immediately or rejected).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm 3: Fixed Window Counter
                </h3>
                <p>
                  Divide time into fixed windows (e.g., each 60-second interval). Maintain a counter per window.
                  Increment on each request. Reject when counter exceeds the limit. Reset the counter when the
                  window expires.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode — Fixed Window Counter</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def allow_request(user_id, limit, window_size):
    # window_key = "rate:user_id:window_start"
    window_key = f"rate:{user_id}:{current_time() // window_size}"

    count = redis.incr(window_key)
    if count == 1:
        redis.expire(window_key, window_size)

    if count <= limit:
        return ALLOW
    else:
        return REJECT`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Pros:</strong> Extremely simple, very memory-efficient (one counter per key per window),
                  naturally expires old data. <strong>Cons:</strong> The boundary problem — a user can send
                  <em> 2x the limit</em> across a window boundary. If the limit is 100/minute, a user can
                  send 100 requests at 0:59 and 100 more at 1:01, resulting in 200 requests in a 2-second span.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm 4: Sliding Window Log
                </h3>
                <p>
                  Store the timestamp of every individual request in a sorted set. When a new request arrives,
                  remove all timestamps older than the window, count remaining entries, and compare against the
                  limit. This gives <strong>perfect accuracy</strong> — no boundary problem.
                </p>
                <p>
                  <strong>Pros:</strong> 100% accurate. No boundary issues. <strong>Cons:</strong> Stores every
                  request timestamp. A user with a limit of 10,000/hour stores 10,000 timestamps per window.
                  At 10M users, this is 100 billion timestamps. Memory usage is unbounded relative to the rate limit.
                  The sorted set operations (ZRANGEBYSCORE, ZREMRANGEBYSCORE) are O(log N), not O(1).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Algorithm 5: Sliding Window Counter (Recommended)
                </h3>
                <p>
                  A hybrid of Fixed Window and Sliding Window Log. Maintain counters for the current and
                  previous fixed windows. When checking, compute a <strong>weighted count</strong> based on
                  how far into the current window we are. This approximates a true sliding window using only
                  two counters.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode — Sliding Window Counter</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def allow_request(user_id, limit, window_size):
    now = current_time()
    current_window = now // window_size
    previous_window = current_window - 1

    # How far into the current window are we? (0.0 to 1.0)
    elapsed_ratio = (now % window_size) / window_size

    prev_count = redis.get(f"rate:{user_id}:{previous_window}") or 0
    curr_count = redis.get(f"rate:{user_id}:{current_window}") or 0

    # Weighted estimate of requests in the sliding window
    estimated_count = prev_count * (1 - elapsed_ratio) + curr_count

    if estimated_count < limit:
        redis.incr(f"rate:{user_id}:{current_window}")
        redis.expire(f"rate:{user_id}:{current_window}", window_size * 2)
        return ALLOW
    else:
        return REJECT

# Example: limit=100/min, we are 30s into the current minute
# prev_count=80, curr_count=40
# estimated = 80 * 0.5 + 40 = 80 requests in the sliding window
# 80 < 100, so ALLOW`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Sliding Window Counter Wins</strong>
                    <br />
                    Cloudflare published research showing the Sliding Window Counter has a worst-case error rate
                    of only 0.003% (3 extra requests per million) compared to the exact Sliding Window Log.
                    It uses constant memory per key (two counters = ~100 bytes) regardless of the rate limit.
                    A user limited to 10/min and a user limited to 10,000/min both use the same 100 bytes.
                    This makes it the clear winner for production systems.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Algorithm Comparison Table
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Memory per Key</th>
                        <th>Accuracy</th>
                        <th>Burst Handling</th>
                        <th>Complexity</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Bucket</td>
                        <td><code>~16 bytes</code></td>
                        <td style={{ color: '#10b981' }}>Exact</td>
                        <td style={{ color: '#10b981' }}>Allows bursts</td>
                        <td>Low</td>
                        <td>APIs needing burst tolerance (Stripe, AWS)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaky Bucket</td>
                        <td><code>~16 bytes</code></td>
                        <td style={{ color: '#10b981' }}>Exact</td>
                        <td style={{ color: '#ef4444' }}>No bursts</td>
                        <td>Low</td>
                        <td>Smoothing traffic to fixed-capacity backends</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fixed Window</td>
                        <td><code>~8 bytes</code></td>
                        <td style={{ color: '#ef4444' }}>2x leak at edges</td>
                        <td style={{ color: '#f59e0b' }}>Edge bursts</td>
                        <td>Very Low</td>
                        <td>Simple internal rate limiting</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sliding Window Log</td>
                        <td><code>~N x 8 bytes</code></td>
                        <td style={{ color: '#10b981' }}>Perfect</td>
                        <td style={{ color: '#10b981' }}>Precise</td>
                        <td>High</td>
                        <td>Low-rate, high-value APIs (payments)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981', fontStyle: 'italic' }}>Sliding Window Counter</td>
                        <td><code>~16 bytes</code></td>
                        <td style={{ color: '#10b981' }}>99.97%</td>
                        <td style={{ color: '#10b981' }}>Smooth</td>
                        <td>Low</td>
                        <td>Production rate limiters (Cloudflare, Kong)</td>
                      </tr>
                    </tbody>
                  </table>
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
                  Now that we have justified the algorithm and counter store, let us see how all components
                  connect. The rate limiter is deployed as middleware in the API gateway layer, with{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> as the centralized counter store and a
                  rules engine for dynamic configuration.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.2" />
                      </linearGradient>
                      <marker id="arrowBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowRed" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6" />
                      </marker>
                    </defs>
                    <rect width="900" height="620" fill="url(#grid)" />

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Rate Limiter — High-Level Architecture</text>

                    {/* Clients */}
                    <rect x="50" y="55" width="120" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="110" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Mobile Client</text>
                    <text x="110" y="93" textAnchor="middle" fill="#64748b" fontSize="9">API Key: abc123</text>

                    <rect x="200" y="55" width="120" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="260" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Web App</text>
                    <text x="260" y="93" textAnchor="middle" fill="#64748b" fontSize="9">API Key: def456</text>

                    <rect x="350" y="55" width="120" height="50" rx="8" fill="url(#blueGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="410" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">3rd Party Service</text>
                    <text x="410" y="93" textAnchor="middle" fill="#64748b" fontSize="9">API Key: ghi789</text>

                    {/* Arrows from clients to API Gateway */}
                    <line x1="110" y1="105" x2="450" y2="155" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowBlue)" />
                    <line x1="260" y1="105" x2="450" y2="155" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowBlue)" />
                    <line x1="410" y1="105" x2="450" y2="155" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowBlue)" />

                    {/* API Gateway Box */}
                    <rect x="310" y="155" width="280" height="110" rx="12" fill="rgba(99,102,241,0.08)" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="450" y="175" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">API GATEWAY</text>

                    {/* Rate Limiter Middleware inside gateway */}
                    <rect x="335" y="188" width="230" height="60" rx="8" fill="url(#redGrad)" stroke="#ef4444" strokeWidth="2" />
                    <text x="450" y="212" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Rate Limiter Middleware</text>
                    <text x="450" y="228" textAnchor="middle" fill="#94a3b8" fontSize="9">Check limit → Increment counter → Allow/Deny</text>

                    {/* Arrow from Rate Limiter to Redis */}
                    <line x1="565" y1="218" x2="690" y2="218" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrowRed)" />
                    <text x="628" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Lua Script</text>

                    {/* Redis Counter Store */}
                    <rect x="700" y="185" width="170" height="65" rx="10" fill="url(#redGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="785" y="210" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Redis Cluster</text>
                    <text x="785" y="226" textAnchor="middle" fill="#94a3b8" fontSize="9">Counter Store (Atomic Ops)</text>
                    <text x="785" y="240" textAnchor="middle" fill="#64748b" fontSize="8">Sliding Window Counters</text>

                    {/* Rules Engine */}
                    <rect x="40" y="185" width="170" height="65" rx="10" fill="url(#purpleGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="125" y="210" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Rules Engine</text>
                    <text x="125" y="226" textAnchor="middle" fill="#94a3b8" fontSize="9">Per-user, per-endpoint,</text>
                    <text x="125" y="239" textAnchor="middle" fill="#94a3b8" fontSize="9">per-tier limits</text>

                    {/* Arrow from Rules to Rate Limiter */}
                    <line x1="210" y1="218" x2="335" y2="218" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />
                    <text x="272" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9">Load Rules</text>

                    {/* 429 Response branch */}
                    <line x1="380" y1="248" x2="380" y2="310" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowRed)" />
                    <rect x="300" y="310" width="160" height="45" rx="8" fill="url(#redGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="380" y="330" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">HTTP 429 Response</text>
                    <text x="380" y="345" textAnchor="middle" fill="#94a3b8" fontSize="9">X-RateLimit-* Headers</text>
                    <text x="345" y="290" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">DENIED</text>

                    {/* Allowed path to Application */}
                    <line x1="520" y1="248" x2="520" y2="310" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <text x="555" y="290" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="600">ALLOWED</text>

                    {/* Application Services */}
                    <rect x="460" y="310" width="160" height="45" rx="8" fill="url(#greenGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="540" y="330" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Application Services</text>
                    <text x="540" y="345" textAnchor="middle" fill="#94a3b8" fontSize="9">Business Logic</text>

                    {/* Analytics Pipeline */}
                    <line x1="450" y1="265" x2="450" y2="400" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="450" y1="400" x2="450" y2="430" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowBlue)" />

                    <rect x="350" y="430" width="200" height="55" rx="10" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="450" y="452" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">Analytics Pipeline</text>
                    <text x="450" y="468" textAnchor="middle" fill="#94a3b8" fontSize="9">Rate limit hits, abuse detection,</text>
                    <text x="450" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">dashboard metrics</text>

                    {/* Kafka for analytics */}
                    <line x1="550" y1="457" x2="650" y2="457" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowBlue)" />
                    <rect x="660" y="430" width="130" height="55" rx="10" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="725" y="452" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Kafka</text>
                    <text x="725" y="468" textAnchor="middle" fill="#94a3b8" fontSize="9">Event Stream</text>
                    <text x="725" y="480" textAnchor="middle" fill="#94a3b8" fontSize="9">Rate Limit Events</text>

                    {/* Prometheus + Grafana */}
                    <line x1="725" y1="485" x2="725" y2="530" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowBlue)" />
                    <rect x="610" y="535" width="120" height="45" rx="8" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="670" y="555" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Prometheus</text>
                    <text x="670" y="568" textAnchor="middle" fill="#94a3b8" fontSize="8">Metrics Store</text>

                    <rect x="750" y="535" width="120" height="45" rx="8" fill="url(#orangeGrad)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="810" y="555" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Grafana</text>
                    <text x="810" y="568" textAnchor="middle" fill="#94a3b8" fontSize="8">Dashboard</text>

                    {/* Config Store */}
                    <rect x="40" y="310" width="170" height="55" rx="10" fill="url(#purpleGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="125" y="332" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Config Store</text>
                    <text x="125" y="348" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL / Consul</text>
                    <text x="125" y="361" textAnchor="middle" fill="#64748b" fontSize="8">Hot-reloadable rules</text>

                    {/* Arrow from Config to Rules */}
                    <line x1="125" y1="250" x2="125" y2="310" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowPurple)" />

                    {/* Legend */}
                    <rect x="40" y="540" width="12" height="12" rx="2" fill="#3b82f6" fillOpacity="0.5" />
                    <text x="58" y="550" fill="#94a3b8" fontSize="9">Clients</text>
                    <rect x="120" y="540" width="12" height="12" rx="2" fill="#ef4444" fillOpacity="0.5" />
                    <text x="138" y="550" fill="#94a3b8" fontSize="9">Rate Limiting Path</text>
                    <rect x="240" y="540" width="12" height="12" rx="2" fill="#10b981" fillOpacity="0.5" />
                    <text x="258" y="550" fill="#94a3b8" fontSize="9">Allowed Path</text>
                    <rect x="340" y="540" width="12" height="12" rx="2" fill="#8b5cf6" fillOpacity="0.5" />
                    <text x="358" y="550" fill="#94a3b8" fontSize="9">Rules / Config</text>
                    <rect x="440" y="540" width="12" height="12" rx="2" fill="#f59e0b" fillOpacity="0.5" />
                    <text x="458" y="550" fill="#94a3b8" fontSize="9">Analytics</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Mobile apps, web clients, and third-party services. Each identifies itself via an API key in the Authorization header or X-API-Key header. The client is responsible for reading X-RateLimit-* response headers and implementing exponential backoff when receiving HTTP 429.',
                    },
                    {
                      title: 'API Gateway with Rate Limiter Middleware',
                      desc: 'The rate limiter runs as middleware in the API gateway — before any business logic executes. This is critical: we want to reject over-limit requests before they consume any backend resources. The middleware extracts the client identity, loads the applicable rule, checks the counter in Redis, and makes an allow/deny decision. Total added latency: <1ms.',
                    },
                    {
                      title: 'Redis Counter Store',
                      desc: 'A Redis cluster stores all rate limit counters. Each counter is a key-value pair where the key encodes the client identity and time window, and the value is the request count. Lua scripts ensure atomicity — the check-increment-compare happens as a single atomic operation. Redis Cluster mode provides sharding and replication.',
                    },
                    {
                      title: 'Rules Engine & Config Store',
                      desc: 'Rules are stored in PostgreSQL or Consul and cached locally in each gateway instance. Rules define: which clients, which endpoints, what limits, what time windows. Rules are hot-reloadable — changing a limit in the config store propagates to all gateways within seconds without restarts.',
                    },
                    {
                      title: 'Analytics Pipeline',
                      desc: 'Every rate limit decision (allow or deny) is published as an event to Kafka. Downstream consumers aggregate these into Prometheus metrics and Grafana dashboards. This enables abuse detection, capacity planning, and customer-facing usage dashboards.',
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

          {/* ============ DISTRIBUTED RATE LIMITING ============ */}
          <section id="distributed">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Distributed Rate Limiting
                </h2>
                <p>
                  The core challenge of rate limiting at scale is not the algorithm — it is making the
                  algorithm work correctly when 50 API gateway instances are simultaneously checking and
                  incrementing the same counter. This section covers the race condition problem and how{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> Lua scripts solve it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Race Condition Problem
                </h3>
                <p>
                  Consider a naive implementation where each gateway instance does: (1) GET counter from Redis,
                  (2) check if under limit, (3) INCR counter. If two instances read the counter as 99
                  simultaneously (limit is 100), both see it as under the limit, both increment, and the
                  counter becomes 101. The user got through 101 requests when the limit was 100.
                </p>
                <p>
                  At 50 gateway instances with 2000 QPS each, this race condition can allow <strong>2-5x
                  the intended limit</strong> for bursty clients. This is not a theoretical concern — it is
                  the primary failure mode of poorly designed rate limiters.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Solution: Redis Lua Scripts for Atomicity
                </h3>
                <p>
                  Redis executes Lua scripts atomically — the entire script runs without interruption, and no
                  other command can execute between the GET and INCR. This eliminates the race condition entirely
                  without external locks.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Lua — Atomic Sliding Window Counter</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Redis Lua script: Atomic sliding window counter rate limiter
-- KEYS[1] = current window key, KEYS[2] = previous window key
-- ARGV[1] = limit, ARGV[2] = current window start timestamp
-- ARGV[3] = window size in seconds, ARGV[4] = current timestamp

local current_key = KEYS[1]
local previous_key = KEYS[2]
local limit = tonumber(ARGV[1])
local current_window_start = tonumber(ARGV[2])
local window_size = tonumber(ARGV[3])
local now = tonumber(ARGV[4])

-- Get counts for current and previous windows
local current_count = tonumber(redis.call('GET', current_key) or '0')
local previous_count = tonumber(redis.call('GET', previous_key) or '0')

-- Calculate weighted count (sliding window approximation)
local elapsed_ratio = (now - current_window_start) / window_size
local weighted_count = previous_count * (1 - elapsed_ratio) + current_count

if weighted_count < limit then
    -- Allow: increment current window counter
    redis.call('INCR', current_key)
    redis.call('EXPIRE', current_key, window_size * 2)

    -- Return: allowed=1, remaining quota, reset timestamp
    local remaining = limit - weighted_count - 1
    local reset_at = current_window_start + window_size
    return {1, math.max(0, math.floor(remaining)), reset_at}
else
    -- Deny: do NOT increment (rejected requests don't count)
    local reset_at = current_window_start + window_size
    return {0, 0, reset_at}
end`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Lua Scripts and Not Redis Transactions (MULTI/EXEC)?</strong>
                    <br />
                    Redis transactions (MULTI/EXEC) do not support conditional logic. You cannot do
                    {"\"if count < limit then INCR\""} inside a MULTI block because the GET result is not
                    available until EXEC runs. Lua scripts solve this because the entire script executes
                    server-side with access to intermediate results. This is the standard pattern used by
                    Stripe, Cloudflare, and GitHub for their rate limiters.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Redis Cluster Topology for Rate Limiting
                </h3>
                <p>
                  For high availability, we deploy <TechTooltip techId="redis">Redis</TechTooltip> in cluster mode
                  with the following topology:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'Primary-Replica Pairs',
                      desc: '3 primary shards, each with 1 replica. Keys are distributed by hash slot. If a primary fails, the replica is promoted automatically within seconds. During the failover window (<5s), the gateway falls back to local in-memory counting.',
                    },
                    {
                      icon: '🔑',
                      title: 'Key Distribution',
                      desc: 'Rate limit keys are hashed by client identity (e.g., "rate:user_123:1707100800"). This distributes load evenly across shards. We avoid hash tags ({...}) to prevent hotspots — each user\'s counter lives on a random shard.',
                    },
                    {
                      icon: '⏱️',
                      title: 'TTL-Based Cleanup',
                      desc: 'Every counter key has a TTL of 2x the window size. After the window expires, Redis automatically deletes the key. No background cleanup jobs needed. This is why memory usage stays constant regardless of total users — only active users consume memory.',
                    },
                    {
                      icon: '🛡️',
                      title: 'Fail-Open Strategy',
                      desc: 'If the gateway cannot reach Redis within 5ms, it allows the request (fail-open). A short circuit breaker prevents thundering herd on Redis recovery. Local counters provide approximate rate limiting during the outage. Accuracy degrades but availability is preserved.',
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
                  Alternative: Local Counters with Sync
                </h3>
                <p>
                  An alternative to centralized Redis is per-instance local counters that periodically sync.
                  Each gateway maintains an in-memory counter and syncs with a central store every 100ms.
                  This eliminates the Redis network round-trip on the hot path but introduces inaccuracy
                  proportional to the sync interval. With 50 instances and 100ms sync, a client could
                  theoretically send 50x the per-instance limit before the counters converge. This approach
                  is used for very high-throughput, low-precision use cases (e.g., DDoS mitigation where
                  approximate counts are acceptable).
                </p>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>When to Use Local vs Centralized Counters</strong>
                    <br />
                    <strong>Centralized (Redis):</strong> When accuracy matters — API billing, paid tier enforcement,
                    compliance requirements. Most production rate limiters use this.
                    <br />
                    <strong>Local with sync:</strong> When throughput matters more than accuracy — DDoS protection,
                    internal service-to-service rate limiting where approximate is fine. Used at extreme scale
                    (millions of QPS per instance).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RULES ENGINE ============ */}
          <section id="rules-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  Rate Limiting Rules Engine
                </h2>
                <p>
                  A production rate limiter needs more than a single global limit. Different clients, endpoints,
                  and time periods require different rules. The rules engine is the configuration layer that
                  maps incoming requests to their applicable rate limit.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Rule Dimensions
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Key Pattern</th>
                        <th>Example Rule</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-User</td>
                        <td><code>{"rate:{user_id}:{window}"}</code></td>
                        <td>1000 requests per minute per user</td>
                        <td>Prevent individual users from monopolizing resources</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-IP</td>
                        <td><code>{"rate:{ip}:{window}"}</code></td>
                        <td>50 requests per second per IP</td>
                        <td>Defend against unauthenticated abuse, web scraping, DDoS</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Endpoint</td>
                        <td><code>{"rate:{user_id}:{endpoint}:{window}"}</code></td>
                        <td>10 POST /api/payments per minute</td>
                        <td>Protect expensive endpoints (payments, ML inference, file uploads)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Tier</td>
                        <td><code>{"rate:{api_key}:{window}"}</code></td>
                        <td>Free: 100/min, Pro: 1000/min, Enterprise: 10000/min</td>
                        <td>Monetization — higher tiers pay for higher limits</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global</td>
                        <td><code>{"rate:global:{endpoint}:{window}"}</code></td>
                        <td>100,000 total requests per second to /api/search</td>
                        <td>Protect backend services from aggregate overload regardless of individual clients</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rule Configuration Example
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML — Rate Limit Rules Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# rate_limit_rules.yaml
rules:
  # Global defaults
  - name: "default_per_user"
    match:
      authenticated: true
    limit: 1000
    window: "1m"
    key: "user_id"

  # Endpoint-specific overrides
  - name: "payment_endpoint"
    match:
      path: "/api/v1/payments"
      method: "POST"
    limit: 10
    window: "1m"
    key: "user_id"
    on_exceed: "reject"  # fail-closed for payments

  # Tier-based limits
  - name: "free_tier"
    match:
      tier: "free"
    limit: 100
    window: "1m"
    key: "api_key"

  - name: "pro_tier"
    match:
      tier: "pro"
    limit: 1000
    window: "1m"
    key: "api_key"

  - name: "enterprise_tier"
    match:
      tier: "enterprise"
    limit: 10000
    window: "1m"
    key: "api_key"

  # IP-based protection (unauthenticated)
  - name: "ip_rate_limit"
    match:
      authenticated: false
    limit: 50
    window: "1s"
    key: "client_ip"
    on_exceed: "reject"

  # Global endpoint protection
  - name: "search_global"
    match:
      path: "/api/v1/search"
    limit: 100000
    window: "1s"
    key: "global"
    on_exceed: "queue"  # queue instead of reject`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rule Evaluation Order
                </h3>
                <p>
                  When a request arrives, multiple rules may apply. The engine evaluates rules in priority
                  order and <strong>all matching rules must pass</strong> for the request to be allowed.
                  This means a request can be rate-limited by a per-user rule, a per-endpoint rule, and a
                  global rule simultaneously.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'IP-Level Check (highest priority)',
                      desc: 'First defense. Blocks known-bad IPs and enforces per-IP rate limits. Runs before authentication to protect against credential stuffing attacks.',
                    },
                    {
                      title: 'Global Endpoint Check',
                      desc: 'Is the target endpoint at capacity globally? If /api/search is receiving 100K QPS total, no individual client should add to the overload.',
                    },
                    {
                      title: 'Tier/API Key Check',
                      desc: 'Enforces the contractual limit for the client\'s billing tier. This is the primary rate limit for most API platforms.',
                    },
                    {
                      title: 'Per-User Per-Endpoint Check',
                      desc: 'Granular protection. Even if a Pro user has 1000 req/min overall, they might be limited to 10 POST /payments per minute.',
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
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Hot Reload Without Restarts</strong>
                    <br />
                    Rules are stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> (or{' '}
                    <TechTooltip techId="consul">Consul</TechTooltip> for distributed config) and
                    cached locally in each gateway instance with a 10-second TTL. When an operator
                    changes a rule, it propagates to all gateways within 10 seconds. No restarts, no
                    deployments. For emergency changes (e.g., blocking an abusive client), Consul
                    watches provide near-instant propagation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CLIENT-SIDE STRATEGIES ============ */}
          <section id="client-side">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📱</span>
                  Client-Side Rate Limiting and Retry Strategies
                </h2>
                <p>
                  Server-side rate limiting is only half the story. Well-designed clients must cooperate
                  with the rate limiter by reading response headers, implementing backoff strategies, and
                  pre-emptively throttling themselves to avoid wasting requests.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Exponential Backoff with Jitter
                </h3>
                <p>
                  When a client receives HTTP 429, it must retry. But how long should it wait? A fixed
                  retry interval causes <strong>thundering herd</strong> — if 1000 clients are rate-limited
                  simultaneously, they all retry at the same time, causing another 429 wave. Exponential
                  backoff with jitter solves this by spreading retries across time.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python — Exponential Backoff with Jitter</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import time
import random
import requests

def make_request_with_retry(url, max_retries=5):
    """
    Implements exponential backoff with full jitter.
    Used by Stripe, AWS, and Google Cloud client SDKs.
    """
    for attempt in range(max_retries):
        response = requests.get(url, headers={"X-API-Key": API_KEY})

        if response.status_code != 429:
            return response

        # Read server-provided retry hint
        retry_after = response.headers.get("Retry-After")
        if retry_after:
            wait_time = float(retry_after)
        else:
            # Exponential backoff: 1s, 2s, 4s, 8s, 16s
            base_wait = min(2 ** attempt, 32)  # Cap at 32 seconds
            # Full jitter: random between 0 and base_wait
            wait_time = random.uniform(0, base_wait)

        # Log rate limit headers for observability
        remaining = response.headers.get("X-RateLimit-Remaining", "?")
        reset = response.headers.get("X-RateLimit-Reset", "?")
        print(f"Rate limited. Remaining: {remaining}, "
              f"Reset: {reset}, Retrying in {wait_time:.1f}s")

        time.sleep(wait_time)

    raise Exception("Max retries exceeded — still rate limited")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Client-Side Pre-Throttling
                </h3>
                <p>
                  Smart clients do not wait for a 429 to slow down. They read the{' '}
                  <code>X-RateLimit-Remaining</code> header from every response and proactively throttle
                  when remaining quota is low. This avoids wasted requests entirely.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python — Client-Side Pre-Throttling</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class RateLimitAwareClient:
    def __init__(self):
        self.remaining = float('inf')
        self.reset_at = 0
        self.limit = float('inf')

    def request(self, url):
        # Pre-throttle: if quota is nearly exhausted, slow down
        if self.remaining <= self.limit * 0.1:  # <10% remaining
            wait = max(0, self.reset_at - time.time())
            if wait > 0:
                time.sleep(wait / max(self.remaining, 1))

        response = requests.get(url, headers={"X-API-Key": API_KEY})

        # Update local state from response headers
        self.remaining = int(
            response.headers.get("X-RateLimit-Remaining", self.remaining)
        )
        self.reset_at = int(
            response.headers.get("X-RateLimit-Reset", self.reset_at)
        )
        self.limit = int(
            response.headers.get("X-RateLimit-Limit", self.limit)
        )

        return response`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Jitter Matters: The Math</strong>
                    <br />
                    Without jitter: 1000 clients rate-limited at T=0, all retry at T=1s. Server sees
                    1000 simultaneous requests. With full jitter: 1000 clients retry uniformly between
                    T=0 and T=1s. Server sees a smooth 1000 QPS. The difference between a traffic spike
                    and a smooth load curve. AWS, Google, and Stripe all mandate jitter in their client SDKs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RATE LIMITING AT DIFFERENT LAYERS ============ */}
          <section id="layers">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏢</span>
                  Rate Limiting at Different Layers
                </h2>
                <p>
                  Rate limiting is not a single checkpoint. In a well-designed system, it operates at multiple
                  layers, each addressing a different threat model and operating at a different scale.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🌐',
                      title: 'Layer 1: Network / CDN Edge',
                      desc: <>At the CDN layer (<TechTooltip techId="nginx">Nginx</TechTooltip> or Cloudflare), volumetric DDoS attacks are mitigated. This layer operates on IP addresses and uses simple counters with very high limits (10K+ req/s per IP). It blocks botnets before traffic even reaches your infrastructure. Cloudflare processes 57M req/s at this layer. No application logic, pure connection-level filtering.</>,
                    },
                    {
                      icon: '🚪',
                      title: 'Layer 2: API Gateway',
                      desc: <>The primary rate limiting layer. Runs as middleware before routing to backend services. Uses <TechTooltip techId="redis">Redis</TechTooltip> for distributed counters. Enforces per-user, per-key, and per-endpoint limits. This is where tiered billing limits are enforced. Adds less than 1ms latency. This is the layer we have been designing throughout this document.</>,
                    },
                    {
                      icon: '⚙️',
                      title: 'Layer 3: Application Service',
                      desc: 'Service-level rate limiting protects individual microservices from overload by peer services. If the Payment Service can handle 500 TPS, it should reject anything above that regardless of what the API gateway allows. This is implemented as middleware in the service framework (e.g., gRPC interceptor) with local counters — no Redis needed since it is per-instance.',
                    },
                    {
                      icon: '🗄️',
                      title: 'Layer 4: Database / Resource',
                      desc: <>Database connection pools are a natural rate limiter. <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> max_connections limits concurrent queries. Application-level circuit breakers (Hystrix, resilience4j) prevent cascading failures when the database is slow. This layer is a safety net, not a primary defense — if traffic reaches here, the upper layers have already failed.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Defense in Depth Principle</strong>
                    <br />
                    Each layer catches threats that slip through the layer above. The CDN catches volumetric
                    attacks (millions of requests from botnets). The API gateway catches application-level abuse
                    (one user scraping your API). The service layer catches internal overload (a misconfigured
                    batch job sending 10x expected traffic). The database layer catches everything else. No
                    single layer is sufficient alone.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Where to Place the Rate Limiter: Decision Matrix
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Deployment Model</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Gateway Middleware</td>
                        <td>Centralized policy, language-agnostic, consistent enforcement</td>
                        <td>Single point of failure if gateway goes down, adds hop</td>
                        <td>Most common. Use when you have multiple backend services behind a gateway.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standalone Service</td>
                        <td>Independent scaling, can serve multiple gateways</td>
                        <td>Extra network hop (1-2ms), additional infrastructure to maintain</td>
                        <td>Large organizations with multiple API gateways needing unified rate limiting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client Library / SDK</td>
                        <td>Zero network overhead, works offline</td>
                        <td>Not enforceable (client can modify), per-instance only</td>
                        <td>Internal service-to-service communication where trust exists.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sidecar Proxy (Envoy)</td>
                        <td>Language-agnostic, deployed alongside each service in{' '}<TechTooltip techId="kubernetes">Kubernetes</TechTooltip></td>
                        <td>Operational complexity, sidecar resource overhead</td>
                        <td>Service mesh architectures (Istio, Linkerd) where every service has a proxy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & ANALYTICS ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring and Analytics
                </h2>
                <p>
                  A rate limiter without observability is a black box. You need to know: How many requests
                  are being blocked? Which clients are hitting limits? Are any limits too aggressive (blocking
                  legitimate traffic) or too lenient (allowing abuse)? This section covers the monitoring
                  infrastructure.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Key Metrics to Track
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Tells You</th>
                        <th>Alert Threshold</th>
                        <th>Collection Method</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>429 Rate (overall)</td>
                        <td>Percentage of all requests being rate-limited</td>
                        <td style={{ color: '#ef4444' }}>{">"} 5% = investigate, {">"} 20% = incident</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> counter per status code</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Client 429 Rate</td>
                        <td>Which specific clients are being blocked most often</td>
                        <td style={{ color: '#f59e0b' }}>Top-N clients by blocked count</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> events aggregated in analytics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rate Limiter Latency</td>
                        <td>How much overhead the rate limiter adds to each request</td>
                        <td style={{ color: '#ef4444' }}>p99 {">"} 2ms = performance issue</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> histogram</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Latency</td>
                        <td>Health of the counter store</td>
                        <td style={{ color: '#ef4444' }}>p99 {">"} 5ms = Redis degradation</td>
                        <td>Redis INFO command, Prometheus exporter</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fail-Open Events</td>
                        <td>How often the rate limiter cannot reach Redis and allows all traffic</td>
                        <td style={{ color: '#ef4444' }}>Any occurrence = investigate</td>
                        <td>Gateway logs, circuit breaker state changes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Counter Memory Usage</td>
                        <td>Total memory consumed by rate limit keys in Redis</td>
                        <td style={{ color: '#f59e0b' }}>{">"} 70% of allocated memory</td>
                        <td>Redis INFO memory</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Abuse Detection Pipeline
                </h3>
                <p>
                  Beyond simple metrics, the rate limiter feeds data into an abuse detection pipeline that
                  identifies patterns indicating malicious behavior:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Event Collection',
                      desc: 'Every rate limit decision (allow/deny) is published to Kafka with metadata: client_id, IP, endpoint, timestamp, and remaining quota. This creates a real-time stream of all rate limiting activity.',
                    },
                    {
                      title: 'Pattern Detection',
                      desc: 'A stream processor (Kafka Streams or Flink) analyzes the event stream for suspicious patterns: clients consistently hitting 95%+ of their limit, IPs rotating across multiple API keys, sudden traffic spikes from previously quiet accounts.',
                    },
                    {
                      title: 'Automated Response',
                      desc: 'Detected abuse triggers automated actions: temporary IP blocks, API key suspension, CAPTCHA challenges, or automatic tier downgrade. Severity determines the response — a scraper gets blocked; a legitimate client hitting limits gets a friendly email suggesting an upgrade.',
                    },
                    {
                      title: 'Dashboard & Alerts',
                      desc: <>All metrics flow to <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards showing real-time rate limit hit rates, top blocked clients, geographic distribution of 429s, and historical trends. PagerDuty alerts fire when anomalies are detected.</>,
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
                    <strong>Interview Gold: Proactive Monitoring</strong>
                    <br />
                    Mention monitoring before the interviewer asks. Say: {"\"We would track the 429 rate per client"}{' '}
                    {"and alert if it exceeds 5% — this could indicate either abuse or that our limits are too"}{' '}
                    {"aggressive for legitimate usage.\""} This demonstrates you think about operations, not just design.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ API DESIGN & HEADERS ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  API Design and Response Headers
                </h2>
                <p>
                  The rate limiter communicates with clients through HTTP response headers. These headers
                  are standardized across the industry and are essential for clients to implement proper
                  backoff strategies. Every response — not just 429s — should include rate limit headers.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Standard Rate Limit Response Headers
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Header</th>
                        <th>Value</th>
                        <th>Purpose</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>X-RateLimit-Limit</code></td>
                        <td>Integer</td>
                        <td>Maximum number of requests allowed in the current window</td>
                        <td><code>1000</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>X-RateLimit-Remaining</code></td>
                        <td>Integer</td>
                        <td>Number of requests remaining in the current window</td>
                        <td><code>742</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>X-RateLimit-Reset</code></td>
                        <td>Unix timestamp</td>
                        <td>When the current window resets (seconds since epoch)</td>
                        <td><code>1707100860</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>Retry-After</code></td>
                        <td>Seconds</td>
                        <td>How long to wait before retrying (only on 429 responses)</td>
                        <td><code>30</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Success Response (Under Limit)
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HTTP Response — 200 OK (Under Limit)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`HTTP/1.1 200 OK
Content-Type: application/json
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 742
X-RateLimit-Reset: 1707100860

{
  "data": { ... },
  "meta": {
    "request_id": "req_abc123"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rate Limited Response (Over Limit)
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HTTP Response — 429 Too Many Requests</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`HTTP/1.1 429 Too Many Requests
Content-Type: application/json
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1707100860
Retry-After: 30

{
  "error": {
    "code": "rate_limit_exceeded",
    "message": "Rate limit exceeded. Please retry after 30 seconds.",
    "type": "rate_limit_error",
    "retry_after": 30,
    "limit": 1000,
    "window": "1m",
    "reset_at": "2026-02-05T12:01:00Z"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Middleware Implementation
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Go — Rate Limiter Middleware</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`func RateLimiterMiddleware(redis *redis.Client, rules *RuleEngine) gin.HandlerFunc {
    return func(c *gin.Context) {
        // 1. Extract client identity
        clientKey := extractClientKey(c)  // API key, user ID, or IP

        // 2. Load applicable rule
        rule := rules.GetRule(clientKey, c.Request.URL.Path, c.Request.Method)

        // 3. Execute atomic Lua script in Redis
        result, err := redis.EvalSha(ctx, luaScriptSHA,
            []string{currentWindowKey(clientKey, rule), prevWindowKey(clientKey, rule)},
            rule.Limit, currentWindowStart(rule.Window),
            rule.Window.Seconds(), time.Now().Unix(),
        ).Result()

        // 4. Handle Redis failure (fail-open)
        if err != nil {
            log.Warn("Redis unavailable, failing open", "error", err)
            c.Header("X-RateLimit-Limit", strconv.Itoa(rule.Limit))
            c.Next()  // Allow the request
            return
        }

        // 5. Parse result: [allowed, remaining, resetAt]
        allowed, remaining, resetAt := parseResult(result)

        // 6. Set rate limit headers on ALL responses
        c.Header("X-RateLimit-Limit", strconv.Itoa(rule.Limit))
        c.Header("X-RateLimit-Remaining", strconv.Itoa(remaining))
        c.Header("X-RateLimit-Reset", strconv.FormatInt(resetAt, 10))

        if !allowed {
            retryAfter := resetAt - time.Now().Unix()
            c.Header("Retry-After", strconv.FormatInt(retryAfter, 10))
            c.AbortWithStatusJSON(429, gin.H{
                "error": gin.H{
                    "code":        "rate_limit_exceeded",
                    "message":     "Rate limit exceeded",
                    "retry_after": retryAfter,
                },
            })
            return
        }

        // 7. Request allowed — continue to application
        c.Next()
    }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Include Headers on ALL Responses (Not Just 429s)?</strong>
                    <br />
                    Sending <code>X-RateLimit-Remaining</code> on every 200 response allows clients to
                    pre-emptively slow down before hitting the limit. Without these headers, clients can
                    only discover the limit by hitting it — meaning they waste a request and experience a
                    delay. This is why Stripe, GitHub, and Twitter include rate limit headers on every response.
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer anticipates where the system will break. Here are the most likely
                  failure modes and how we address each one. Interviewers often ask: {"\"What happens if"}{' '}
                  {"Redis goes down?\""}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Unavailability</td>
                        <td>Network partition, Redis crash, or maintenance window</td>
                        <td>Fail-open with local in-memory counters. Circuit breaker prevents thundering herd on recovery. Sentinel/Cluster provides automatic failover in under 5 seconds.</td>
                        <td>Either all traffic is blocked (fail-closed) or all limits are bypassed indefinitely (fail-open without fallback). Both are unacceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Key Problem</td>
                        <td>One client generating extreme traffic (DDoS or misconfigured batch job) creates a hot key on a single Redis shard</td>
                        <td>Local pre-filtering: if a client exceeds 10x the limit, block locally for 60 seconds without consulting Redis. This prevents one abusive client from degrading Redis for everyone.</td>
                        <td>Single Redis shard overwhelmed, increasing latency for all clients whose keys hash to that shard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clock Skew Across Gateways</td>
                        <td>Gateway instances have slightly different clocks, causing inconsistent window boundaries</td>
                        <td>Use Redis server time (via TIME command) instead of local time. Alternatively, use NTP with tight synchronization ({"<"}10ms skew). Sliding window counter is tolerant of small skew.</td>
                        <td>Clients see inconsistent remaining counts. Window resets happen at slightly different times across gateways.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lua Script Performance</td>
                        <td>Complex Lua scripts block the Redis event loop during execution</td>
                        <td>Keep scripts minimal (our script is 20 lines). Pre-load scripts with SCRIPT LOAD and call via EVALSHA to avoid sending script text on every request. Benchmark: our script takes 0.05ms per execution.</td>
                        <td>Redis latency spikes affecting all clients, not just the one being rate-limited.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Growth</td>
                        <td>During a DDoS attack, millions of unique IPs create millions of counter keys</td>
                        <td>Redis maxmemory policy set to allkeys-lru. Oldest counters are evicted first. IP-level rate limiting happens at CDN layer, not Redis, for high-volume attacks.</td>
                        <td>Redis runs out of memory, crashes or starts evicting legitimate counters randomly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rule Propagation Delay</td>
                        <td>Operator changes a rule but gateway caches are stale for up to 10 seconds</td>
                        <td>For emergency blocks, use Redis pub/sub to notify gateways immediately. Regular rule changes use TTL-based cache expiration (10s is acceptable for non-emergency changes).</td>
                        <td>An abusive client continues for up to 10 seconds after being blocked in the config. For rate limit changes, this is usually fine; for IP blocks, it is not.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the fail-open vs fail-closed decision demonstrates senior-level
                    thinking. Say: {"\"The biggest operational decision is fail-open vs fail-closed. For most"}{' '}
                    {"APIs, fail-open is correct because a brief period without rate limiting is better than"}{' '}
                    {"taking the API offline. But for payment APIs, we might choose fail-closed because allowing"}{' '}
                    {"unlimited payment requests could cause financial damage.\""} This shows you think about
                    business impact, not just technical correctness.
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
                  Every architectural decision is a trade-off. The mark of a senior engineer is being
                  able to <strong>articulate what you are giving up and why the trade-off is worth it</strong>{' '}
                  given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sliding Window Counter over Exact Log</td>
                        <td>8x less memory, O(1) operations, constant memory per key</td>
                        <td>0.03% accuracy loss at window boundaries</td>
                        <td>At 10M keys, this saves 7GB of Redis memory. The accuracy difference is imperceptible. No client will notice 1003 requests allowed instead of 1000.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Redis over Local Counters</td>
                        <td>Accurate global counts, consistent behavior regardless of which gateway handles the request</td>
                        <td>Network round-trip per request (~0.5ms), Redis as a dependency</td>
                        <td>For billing and paid tier enforcement, accuracy matters. Allowing 5x the paid limit due to local counting errors means revenue loss and customer trust erosion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fail-Open Default</td>
                        <td>API availability is preserved even when Redis is down</td>
                        <td>Rate limits are temporarily not enforced during Redis outages</td>
                        <td>A 30-second window without rate limiting is far less damaging than a 30-second API outage. The rate limiter should protect the API, not become a reason the API goes down.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lua Scripts over Redis Transactions</td>
                        <td>Conditional logic (if count {"<"} limit then increment), true atomicity</td>
                        <td>Lua blocks the Redis event loop during execution, debugging is harder</td>
                        <td>Our script executes in 0.05ms — negligible blocking. The alternative (non-atomic GET + INCR) allows 2-5x over-limit, which defeats the purpose of rate limiting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multiple Rate Limit Layers</td>
                        <td>Defense in depth — no single layer failure exposes the system</td>
                        <td>Operational complexity, debugging requires checking multiple layers</td>
                        <td>The CDN layer catches 99% of DDoS traffic. Without it, 57M req/s would hit the API gateway directly. Each layer has a distinct threat model; removing any one creates a vulnerability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Endpoint Rules over Single Global Limit</td>
                        <td>Fine-grained protection — expensive endpoints get lower limits</td>
                        <td>More Redis keys (N endpoints x M clients), more complex rule evaluation</td>
                        <td>A POST /payments endpoint costs 100x more backend resources than GET /users. A single global limit either over-protects cheap endpoints or under-protects expensive ones.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Consistency Spectrum</strong>
                    <br />
                    Rate limiting exists on a spectrum from <strong>exact</strong> to <strong>approximate</strong>.
                    Exact counting (Sliding Window Log with Redis Lua) guarantees no request ever exceeds the
                    limit, but costs more memory and latency. Approximate counting (local counters with periodic
                    sync) is cheaper and faster but allows temporary over-limit spikes.
                    <br /><br />
                    The right choice depends on what the rate limit is protecting. For billing enforcement:
                    exact. For DDoS mitigation: approximate is fine. For general API protection: the Sliding
                    Window Counter provides 99.97% accuracy, which is exact enough for virtually all use cases.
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
                  <li><span>1.</span>{"\"How We Built Rate Limiting Capable of Scaling to Millions of Domains\""} - Cloudflare Engineering Blog</li>
                  <li><span>2.</span>{"\"Scaling your API with Rate Limiters\""} - Stripe Engineering Blog</li>
                  <li><span>3.</span>{"\"System Design Interview Vol. 1\""} by Alex Xu — Chapter 4: Design a Rate Limiter</li>
                  <li><span>4.</span>{"\"Designing Data-Intensive Applications\""} by Martin Kleppmann — Chapter 8: The Trouble with Distributed Systems</li>
                  <li><span>5.</span>{"\"An Alternative Approach to Rate Limiting\""} - Figma Engineering (Sliding Window Counter)</li>
                  <li><span>6.</span>{"\"Rate Limiting Strategies and Techniques\""} - Google Cloud Architecture Center</li>
                  <li><span>7.</span>{"\"Kong Rate Limiting Plugin\""} - Kong Inc. (Open-source implementation reference)</li>
                  <li><span>8.</span>{"\"Redis Best Practices: Rate Limiting\""} - Redis Labs Documentation</li>
                  <li><span>9.</span>{"\"Better Rate Limiting with Redis Sorted Sets\""} - ClassDojo Engineering Blog</li>
                  <li><span>10.</span>{"\"Exponential Backoff And Jitter\""} - AWS Architecture Blog (Marc Brooker)</li>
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
                    { id: 'nginx', name: 'Nginx', icon: '🌐' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🗄️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'consul', name: 'Consul', icon: '🔧' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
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

export default RateLimiter;