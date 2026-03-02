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
  { id: 'encoding', label: 'URL Encoding Strategies' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'database', label: 'Database & Key Generation' },
  { id: 'api', label: 'API Design' },
  { id: 'read-optimization', label: 'Read-Heavy Optimization' },
  { id: 'analytics', label: 'Analytics & Click Tracking' },
  { id: 'custom-urls', label: 'Custom URLs & Expiration' },
  { id: 'abuse-prevention', label: 'Abuse Prevention' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function URLShortener() {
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
            <h1 className="problem-detail__title">Design a URL Shortener</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 40 min read</span>
              <span className="problem-detail__meta-item">🏢 Twitter, Bitly, Google, Meta, LinkedIn</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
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
                    <span className="summary-box__item-value">Design a service that shortens long URLs into compact, unique aliases and redirects users</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500M new URLs/month, 50B redirects/month, 100:1 read-to-write ratio</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Unique key generation, collision avoidance, ultra-low-latency redirects, analytics at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Base62 encoding, Redis caching, NoSQL storage, Kafka analytics pipeline</span>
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
                  A URL shortener is a service that takes a long URL such as{' '}
                  <code>https://example.com/articles/2026/system-design-interview-guide?ref=twitter&utm_source=social</code>{' '}
                  and converts it into a compact alias like <code>https://short.ly/a7Bk9Qz</code>. When a user
                  visits the short URL, they are redirected to the original destination.
                </p>
                <p>
                  Services like Bitly, TinyURL, and Google's former goo.gl handle <strong>billions of redirects
                  per month</strong>. Bitly alone processes over <strong>600 million clicks per month</strong> across{' '}
                  <strong>hundreds of millions of shortened links</strong>. Despite appearing simple on the surface,
                  a URL shortener at scale presents fascinating challenges in distributed key generation, caching
                  strategy, analytics pipelines, and abuse prevention.
                </p>
                <p>
                  This is one of the most frequently asked system design interview questions at top tech
                  companies. It tests your ability to reason about unique ID generation, hash collisions,
                  caching for read-heavy workloads, and making precise back-of-envelope calculations.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The URL shortener question looks deceptively simple. Many candidates rush through it.
                    The depth lies in key generation strategy, collision handling, caching layer design, and
                    analytics. A strong answer addresses all four. Start by clarifying whether the interviewer
                    wants custom aliases, expiration, and analytics — these change the design significantly.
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
                  System design is about <strong>deriving the architecture from first principles</strong>,
                  not memorizing diagrams. Here is the exact reasoning a senior engineer follows when
                  approaching this problem.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the product name and reduce it to fundamental operations. A URL shortener,
                  at its core, does two things:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> Accept a long URL, generate a unique short key, store the mapping, and return the short URL.</li>
                  <li><strong>Read path:</strong> Accept a short URL, look up the original URL, and redirect the user (HTTP 301 or 302).</li>
                </ul>
                <p>
                  This decomposition immediately reveals the <strong>read/write asymmetry</strong>. A URL is
                  shortened once but clicked thousands or millions of times. This single observation — the
                  100:1 read-to-write ratio — drives the entire architecture toward aggressive caching and
                  read optimization.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you start with "The core behaviors are write-once and read-many, with a 100:1
                    ratio, so we need to optimize aggressively for reads," the interviewer knows you are
                    thinking like a systems engineer, not reciting a memorized answer.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of this system are equally difficult. We rank by complexity to allocate
                  our design time wisely:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unique Key Generation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must generate billions of unique 7-character keys with zero collisions across distributed servers. Hash collisions, race conditions, and coordination overhead are real challenges.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Latency Redirects</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Every redirect must complete in under 10ms. At 19K QPS, you cannot afford a database round-trip on every request. Caching strategy is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Tracking every click with geographic, device, and referrer data at 19K events/second without impacting redirect latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Simple key-value mapping. Well-understood problem with many off-the-shelf solutions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Abuse Prevention</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Preventing malicious URLs (phishing, malware), spam link creation, and rate limiting without blocking legitimate users.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Unique key generation is the core intellectual challenge.
                  This is where 50% of the design conversation should focus. The interviewer will probe
                  your collision handling, distributed coordination, and mathematical reasoning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~19K redirect QPS (average)</strong> — A single application server handles ~5-10K QPS.
                    We need multiple servers, but the real bottleneck is the database. At 19K QPS, we cannot query
                    the database for every redirect. A caching layer is mandatory.
                  </li>
                  <li>
                    <strong>~190 write QPS (average)</strong> — URL creation is relatively low throughput.
                    Even a single database instance handles this comfortably. Writes are not the bottleneck.
                  </li>
                  <li>
                    <strong>~15 GB of new data per month</strong> — Each URL mapping is roughly 500 bytes.
                    Over 5 years, total storage is under 1TB. This fits comfortably in a single database
                    with replication. Storage is not the limiting factor.
                  </li>
                  <li>
                    <strong>3.5 trillion possible keys with 7 characters</strong> — Base62 encoding with
                    7 characters gives us 62 to the power of 7 (approximately 3.5 trillion) unique keys.
                    Even at 500M URLs per month, this lasts over 500 years. Key space exhaustion is not a concern.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> for caching not because it is popular,
                    but because the 100:1 read-to-write ratio means the database would receive 19K QPS of
                    identical lookups. Redis absorbs 95%+ of these at sub-millisecond latency. The constraint
                    forced the choice.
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
                      title: 'URL Encoding Strategy',
                      desc: 'Decide how to generate unique short keys. Compare Base62 encoding, MD5 hash truncation, counter-based approaches, and pre-generated key pools. This is the most critical decision.',
                    },
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the boxes and arrows. Identify write path and read path flows. Separate concerns: API servers handle logic, cache handles hot reads, database provides durability.',
                    },
                    {
                      title: 'Database Schema & Key Generation',
                      desc: 'Define the data model. Choose between SQL and NoSQL based on access patterns. Design the key generation service to avoid collisions in a distributed environment.',
                    },
                    {
                      title: 'Caching & Read Optimization',
                      desc: 'Design the caching layer that absorbs 95%+ of redirect traffic. Decide between 301 and 302 redirects and understand the implications for analytics.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the Redis cluster have enough memory to cache the hot URLs? Does the database handle the write throughput? Do the numbers add up?',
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
                    Many candidates jump to "just hash the URL and take the first 7 characters." Without
                    analyzing collision probability, key space size, and distributed coordination, this
                    answer is incomplete. The thought process above ensures every decision is justified.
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
                  Before diving into the design, we define functional and non-functional requirements.
                  In an interview, discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Given a long URL, generate a unique short URL</li>
                      <li>When a user visits the short URL, redirect to the original URL</li>
                      <li>Users can optionally specify a custom alias</li>
                      <li>URLs can have an expiration time (default: never)</li>
                      <li>Analytics: track click count, geographic data, referrers</li>
                      <li>High availability: the service must always be reachable</li>
                      <li>Short URLs should be as compact as possible</li>
                      <li>The same long URL should return the same short URL (optional, debatable)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ultra-low redirect latency (&lt;10ms p99)</li>
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Shortened URLs must be unique (no collisions)</li>
                      <li>System must handle 100:1 read-to-write ratio</li>
                      <li>Horizontally scalable to billions of URLs</li>
                      <li>Durable storage (no data loss)</li>
                      <li>Analytics should not impact redirect latency</li>
                      <li>Abuse prevention: block malicious URLs</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Ultra-low redirect latency (&lt;10ms)"</strong> — This means every redirect must be
                    served from cache. A database round-trip to{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> takes 2-5ms in the same data center,
                    but with network overhead and connection pooling, p99 easily exceeds 10ms. This forces us to
                    put a <TechTooltip techId="redis">Redis</TechTooltip> cache in front of the database for the
                    read path.
                    <br /><br />
                    <strong>"Analytics should not impact redirect latency"</strong> — If we wrote analytics data
                    synchronously on every redirect, we would add 5-10ms per request. At 19K QPS, that is
                    unacceptable. This forces an asynchronous analytics pipeline using{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on: URL shortening, redirection, key generation, caching,
                    analytics, custom aliases, and expiration. We will not cover a full user account system,
                    billing, or a management dashboard — but will note where they fit.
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
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number
                  directly disqualifies certain approaches and forces specific choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">New URLs / Month</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100:1</div>
                    <div className="estimation-card__label">Read : Write Ratio</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~19K</div>
                    <div className="estimation-card__label">Redirect QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">3.5T</div>
                    <div className="estimation-card__label">Key Space (7-char Base62)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write QPS</td>
                        <td>500M / (30 days x 86,400s)</td>
                        <td><code>~190</code></td>
                        <td>Very manageable. Even a single database handles this. Writes are not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Write QPS</td>
                        <td>190 x 5 (peak factor)</td>
                        <td><code>~950</code></td>
                        <td>Still comfortable. Key generation service must handle bursts without collision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redirect QPS</td>
                        <td>190 x 100 (read:write ratio)</td>
                        <td><code>~19,000</code></td>
                        <td>Cannot hit the database on every request. Caching layer is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Redirect QPS</td>
                        <td>19,000 x 5 (peak factor)</td>
                        <td><code>~95,000</code></td>
                        <td>Need horizontal scaling of app servers plus Redis cluster to handle spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage per URL</td>
                        <td>short_key (7B) + long_url (avg 200B) + metadata (293B)</td>
                        <td><code>~500 bytes</code></td>
                        <td>Very compact. Billions of URLs fit in relatively modest storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monthly Storage</td>
                        <td>500M x 500 bytes</td>
                        <td><code>~250 GB/month</code></td>
                        <td>~15 GB/month of net new data. Over 5 years: ~900 GB total. Fits on a single node with replication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Size (Hot URLs)</td>
                        <td>Top 20% of URLs x 500 bytes</td>
                        <td><code>~60 GB</code></td>
                        <td>Pareto principle: 20% of URLs get 80% of traffic. 60GB fits in a single Redis instance (128GB). Validates caching strategy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key Space</td>
                        <td>62^7 (a-z, A-Z, 0-9)</td>
                        <td><code>~3.5 trillion</code></td>
                        <td>At 500M/month (6B/year), the key space lasts 583 years. No risk of exhaustion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Hit Rate</td>
                        <td>Pareto: 20% URLs serve 80% reads</td>
                        <td><code>95%+</code></td>
                        <td>With LRU eviction and 60GB cache, expect 95-99% hit rate. Only 1-5% of redirects touch the database.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Read-Heavy System</strong>
                    The read-to-write ratio is <strong>100:1</strong>. This single number drives the most
                    important architectural decision: <strong>cache aggressively and optimize the redirect
                    path</strong>. Every millisecond shaved off the redirect path saves millions of aggregate
                    seconds per day. The write path can tolerate slightly higher latency since users only
                    create short URLs occasionally.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ URL ENCODING STRATEGIES ============ */}
          <section id="encoding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  URL Encoding Strategies
                </h2>
                <p>
                  The core question: how do we generate a unique 7-character string for each URL?
                  This is the most critical design decision. We evaluate four approaches and derive
                  the best solution through elimination.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Mathematics of Base62
                </h3>
                <p>
                  Base62 uses characters <code>a-z</code> (26), <code>A-Z</code> (26), and <code>0-9</code> (10),
                  giving 62 possible characters per position. The number of unique strings of length <em>n</em>{' '}
                  is 62 raised to the power of <em>n</em>:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Base62 Key Space</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Length 6:  62^6  =    56,800,235,584       (~56.8 billion)
Length 7:  62^7  = 3,521,614,606,208       (~3.5 trillion)
Length 8:  62^8  = 218,340,105,584,896     (~218 trillion)

At 500M new URLs per month (6B per year):
  - 6-char keys last: 56.8B / 6B = ~9.5 years
  - 7-char keys last: 3.5T / 6B  = ~583 years   ← Sweet spot
  - 8-char keys last: 218T / 6B  = ~36,390 years

Verdict: 7 characters is the optimal length.
Short enough for usability, large enough for centuries of growth.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Four Approaches Compared
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Approach A: MD5 Hash + Truncation',
                      desc: 'Hash the long URL with MD5 (128 bits), then encode the first 43 bits in Base62 to get 7 characters. Pros: Deterministic — the same URL always produces the same short key (deduplication for free). Cons: Collision probability. MD5 is 128 bits but we only use 43 bits. By the birthday paradox, with 1 billion URLs, the collision probability is ~11%. Must check database on every write and retry with a different hash range on collision. At scale, this retry loop becomes expensive.',
                    },
                    {
                      title: 'Approach B: Counter-Based (Auto-Increment)',
                      desc: 'Use a global atomic counter (1, 2, 3, ...) and convert each number to Base62. Counter 1 becomes "0000001", counter 62 becomes "000001z", etc. Pros: Zero collisions guaranteed — each number is unique. Cons: The counter is a single point of failure and a bottleneck. Predictable URLs (users can guess next IDs). Sequential keys cause hot partitions in distributed databases. Requires distributed coordination (ZooKeeper or similar) to avoid a single-server bottleneck.',
                    },
                    {
                      title: 'Approach C: Pre-Generated Key Pool (KGS)',
                      desc: 'A Key Generation Service (KGS) pre-generates millions of unique 7-character keys offline and stores them in a database. When a URL is created, the API server fetches a key from the pool and marks it as "used." Pros: Zero collisions (keys are pre-verified). No computation at write time. No coordination overhead. Cons: Must keep the KGS pool replenished. Keys in memory of a crashed server are lost (acceptable — key space is vast). Requires synchronization when multiple servers fetch keys.',
                    },
                    {
                      title: 'Approach D: Counter Ranges with ZooKeeper',
                      desc: 'A ZooKeeper cluster assigns non-overlapping counter ranges to each app server (Server 1 gets 1-1M, Server 2 gets 1M-2M, etc.). Each server increments its local counter within its range. When the range is exhausted, it requests a new one from ZooKeeper. Pros: No collision possible. No coordination needed per-write (only per-range-exhaustion). Cons: ZooKeeper dependency. Range gaps if a server crashes mid-range. Still produces sequential keys within a range (mitigated by shuffling).',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 2 ? 'linear-gradient(135deg, #10b981, #059669)' : i === 3 ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: i === 2 ? '0.7rem' : '0.85rem',
                        }}>
                          {i === 2 ? '✓' : i === 3 ? '~' : '✗'}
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Strategy Comparison Matrix
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th>MD5 Truncation</th>
                        <th>Auto-Increment</th>
                        <th>Pre-Generated (KGS)</th>
                        <th>ZooKeeper Ranges</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Collision Risk</td>
                        <td style={{ color: '#ef4444' }}>High (birthday paradox)</td>
                        <td style={{ color: '#10b981' }}>None</td>
                        <td style={{ color: '#10b981' }}>None</td>
                        <td style={{ color: '#10b981' }}>None</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Point of Failure</td>
                        <td style={{ color: '#10b981' }}>No</td>
                        <td style={{ color: '#ef4444' }}>Yes (counter)</td>
                        <td style={{ color: '#f59e0b' }}>Mitigated (replicated DB)</td>
                        <td style={{ color: '#f59e0b' }}>ZooKeeper cluster</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Latency</td>
                        <td style={{ color: '#f59e0b' }}>Medium (hash + check)</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                        <td style={{ color: '#10b981' }}>Low (pre-fetched)</td>
                        <td style={{ color: '#10b981' }}>Low</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Deduplication</td>
                        <td style={{ color: '#10b981' }}>Built-in</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predictability</td>
                        <td style={{ color: '#10b981' }}>Random-looking</td>
                        <td style={{ color: '#ef4444' }}>Sequential</td>
                        <td style={{ color: '#10b981' }}>Random</td>
                        <td style={{ color: '#f59e0b' }}>Sequential in range</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Complexity</td>
                        <td>Low</td>
                        <td>Low</td>
                        <td>Medium</td>
                        <td>Medium-High</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Recommended: Pre-Generated Key Pool (KGS) or ZooKeeper Ranges</strong>
                    <br />
                    The KGS approach is simplest for most interview discussions. It eliminates collisions
                    entirely, requires no coordination per write, and produces unpredictable keys. For
                    very large scale, ZooKeeper ranges are preferred because they avoid the KGS database
                    becoming a bottleneck. In practice, companies like Bitly use a variant of the counter-range
                    approach. The key takeaway: avoid MD5 truncation at scale due to collision probability.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Base62 Encoding Implementation
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CHARSET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
BASE = 62

def encode_base62(number: int) -> str:
    """Convert an integer to a Base62 string."""
    if number == 0:
        return CHARSET[0]

    result = []
    while number > 0:
        result.append(CHARSET[number % BASE])
        number //= BASE

    return ''.join(reversed(result)).zfill(7)  # Pad to 7 chars

def decode_base62(short_key: str) -> int:
    """Convert a Base62 string back to an integer."""
    number = 0
    for char in short_key:
        number = number * BASE + CHARSET.index(char)
    return number

# Example:
# encode_base62(2009215674938)  => "a7Bk9Qz"
# decode_base62("a7Bk9Qz")     => 2009215674938`}</pre>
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
                  Now that we have justified every component, here is how they connect. The system has
                  two distinct paths: the <strong>write path</strong> (URL creation) and the{' '}
                  <strong>read path</strong> (URL redirection), each optimized for its specific requirements.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', padding: '24px', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }}>
                    {/* Background Grid */}
                    <defs>
                      <linearGradient id="writeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="readGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="analyticsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
                      </linearGradient>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>

                    {/* Section Labels */}
                    <text x="450" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">URL Shortener Architecture</text>

                    {/* Write Path Label */}
                    <rect x="15" y="45" width="120" height="24" rx="4" fill="url(#writeGrad)" stroke="#10b981" strokeWidth="1" />
                    <text x="75" y="61" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="600">WRITE PATH</text>

                    {/* Read Path Label */}
                    <rect x="150" y="45" width="120" height="24" rx="4" fill="url(#readGrad)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="210" y="61" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="600">READ PATH</text>

                    {/* Analytics Label */}
                    <rect x="285" y="45" width="120" height="24" rx="4" fill="url(#analyticsGrad)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="345" y="61" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600">ANALYTICS</text>

                    {/* Client */}
                    <rect x="370" y="80" width="160" height="50" rx="10" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="450" y="100" textAnchor="middle" fill="#c7d2fe" fontSize="12" fontWeight="600">Client</text>
                    <text x="450" y="118" textAnchor="middle" fill="#94a3b8" fontSize="10">Browser / Mobile App</text>

                    {/* Load Balancer */}
                    <rect x="370" y="165" width="160" height="50" rx="10" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="450" y="185" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Load Balancer</text>
                    <text x="450" y="203" textAnchor="middle" fill="#94a3b8" fontSize="10">Nginx / ALB (L7)</text>

                    {/* Arrow: Client to LB */}
                    <line x1="450" y1="130" x2="450" y2="165" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* API Servers */}
                    <rect x="180" y="255" width="150" height="55" rx="10" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="255" y="278" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Write API Server</text>
                    <text x="255" y="298" textAnchor="middle" fill="#94a3b8" fontSize="10">POST /api/v1/shorten</text>

                    <rect x="570" y="255" width="150" height="55" rx="10" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="645" y="278" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Read API Server</text>
                    <text x="645" y="298" textAnchor="middle" fill="#94a3b8" fontSize="10">GET /r/a7Bk9Qz</text>

                    {/* LB to API Servers */}
                    <line x1="410" y1="215" x2="280" y2="255" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <line x1="490" y1="215" x2="620" y2="255" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* KGS */}
                    <rect x="20" y="260" width="130" height="45" rx="10" fill="rgba(168, 85, 247, 0.1)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="85" y="280" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Key Gen Service</text>
                    <text x="85" y="296" textAnchor="middle" fill="#94a3b8" fontSize="9">Pre-generated keys</text>

                    {/* Write API to KGS */}
                    <line x1="180" y1="280" x2="150" y2="280" stroke="#a855f7" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Redis Cache */}
                    <rect x="530" y="355" width="150" height="50" rx="10" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="605" y="375" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Redis Cache</text>
                    <text x="605" y="393" textAnchor="middle" fill="#94a3b8" fontSize="10">short_key → long_url</text>

                    {/* Read API to Cache */}
                    <line x1="645" y1="310" x2="625" y2="355" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <text x="660" y="338" fill="#93c5fd" fontSize="9">lookup</text>

                    {/* Cache Hit - 302 Redirect */}
                    <rect x="720" y="355" width="150" height="50" rx="10" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="795" y="375" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">302 Redirect</text>
                    <text x="795" y="393" textAnchor="middle" fill="#94a3b8" fontSize="10">Cache Hit (~95%)</text>

                    <line x1="680" y1="380" x2="720" y2="380" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Database */}
                    <rect x="290" y="440" width="170" height="55" rx="10" fill="rgba(59, 130, 246, 0.1)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="375" y="463" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="600">Database</text>
                    <text x="375" y="481" textAnchor="middle" fill="#94a3b8" fontSize="10">PostgreSQL / Cassandra</text>

                    {/* Write API to DB */}
                    <line x1="255" y1="310" x2="340" y2="440" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />
                    <text x="275" y="380" fill="#6ee7b7" fontSize="9">write</text>

                    {/* Write API to Cache (populate) */}
                    <line x1="330" y1="280" x2="530" y2="370" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowGreen)" />
                    <text x="420" y="312" fill="#6ee7b7" fontSize="9">populate cache</text>

                    {/* Cache Miss to DB */}
                    <line x1="580" y1="405" x2="430" y2="440" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowBlue)" />
                    <text x="530" y="432" fill="#93c5fd" fontSize="9">cache miss (~5%)</text>

                    {/* Kafka (Analytics Pipeline) */}
                    <rect x="530" y="520" width="150" height="50" rx="10" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="605" y="540" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Kafka</text>
                    <text x="605" y="558" textAnchor="middle" fill="#94a3b8" fontSize="10">Click Events Stream</text>

                    {/* Read API to Kafka (async) */}
                    <line x1="645" y1="310" x2="620" y2="520" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrowYellow)" />
                    <text x="655" y="420" fill="#fcd34d" fontSize="9">async log</text>

                    {/* Analytics Service */}
                    <rect x="720" y="520" width="150" height="50" rx="10" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="795" y="540" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="600">Analytics Service</text>
                    <text x="795" y="558" textAnchor="middle" fill="#94a3b8" fontSize="10">Aggregate & Store</text>

                    {/* Kafka to Analytics */}
                    <line x1="680" y1="545" x2="720" y2="545" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />

                    {/* Analytics DB */}
                    <rect x="720" y="590" width="150" height="25" rx="6" fill="rgba(245, 158, 11, 0.05)" stroke="#f59e0b" strokeWidth="0.8" />
                    <text x="795" y="607" textAnchor="middle" fill="#fcd34d" fontSize="9">ClickHouse / Cassandra</text>

                    <line x1="795" y1="570" x2="795" y2="590" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowYellow)" />

                    {/* KGS DB */}
                    <rect x="20" y="330" width="130" height="40" rx="8" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" strokeWidth="1" />
                    <text x="85" y="347" textAnchor="middle" fill="#d8b4fe" fontSize="10" fontWeight="600">Key Pool DB</text>
                    <text x="85" y="361" textAnchor="middle" fill="#94a3b8" fontSize="9">used / unused keys</text>

                    <line x1="85" y1="305" x2="85" y2="330" stroke="#a855f7" strokeWidth="1" markerEnd="url(#arrowGreen)" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Load Balancer (Nginx / ALB)',
                      desc: 'Distributes incoming requests across multiple API server instances. Uses L7 routing to separate write traffic (POST /api/v1/shorten) from read traffic (GET /r/:shortKey). Why L7 instead of L4? Because we need URL-path-based routing — redirect requests and API requests have different server pools with different scaling profiles.',
                    },
                    {
                      title: 'Write API Servers',
                      desc: 'Handle URL creation requests. Fetch a pre-generated key from the Key Generation Service, store the mapping in the database, populate the Redis cache, and return the short URL. Stateless — can scale horizontally. Relatively few instances needed (write QPS is only ~190).',
                    },
                    {
                      title: 'Read API Servers',
                      desc: 'Handle redirect requests. Check Redis cache first (95%+ hit rate). On cache miss, query the database, populate cache, then redirect. Also fire an asynchronous analytics event to Kafka. These servers handle 100x more traffic than write servers — scale independently.',
                    },
                    {
                      title: 'Key Generation Service (KGS)',
                      desc: 'Pre-generates and stores millions of unique Base62 keys in a separate database. Maintains two tables: "unused_keys" and "used_keys." API servers request batches of keys (e.g., 1000 at a time) and cache them in memory. This eliminates per-request coordination and collision checking.',
                    },
                    {
                      title: 'Redis Cache',
                      desc: <>The critical performance component. <TechTooltip techId="redis">Redis</TechTooltip> stores the hot URL mappings (short_key to long_url) with sub-millisecond lookups. With 60GB of cache and LRU eviction, it absorbs 95%+ of redirect traffic. Without it, the database would face 19K QPS of point lookups — feasible but with higher latency.</>,
                    },
                    {
                      title: 'Database (PostgreSQL or Cassandra)',
                      desc: <>The durable store of truth. Stores all URL mappings, metadata, custom aliases, and expiration data. <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> works well for moderate scale (strong consistency, ACID). At very large scale, <TechTooltip techId="cassandra">Cassandra</TechTooltip> offers better horizontal scaling and write throughput. The access pattern (point lookup by short_key) suits both equally.</>,
                    },
                    {
                      title: 'Kafka Analytics Pipeline',
                      desc: <>Every redirect fires an asynchronous event to <TechTooltip techId="kafka">Kafka</TechTooltip> containing the short key, timestamp, IP address, user agent, and referrer. Analytics consumers aggregate this data into click counts, geographic distributions, and time-series metrics. The async design ensures analytics never impacts redirect latency.</>,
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

          {/* ============ DATABASE & KEY GENERATION ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Design & Key Generation
                </h2>
                <p>
                  The database schema is straightforward — the complexity lies in the key generation
                  service and ensuring zero collisions across distributed servers.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Primary URL mapping table
CREATE TABLE urls (
    short_key    VARCHAR(7) PRIMARY KEY,   -- Base62 encoded key
    long_url     TEXT NOT NULL,            -- Original URL (up to 2048 chars)
    user_id      BIGINT,                   -- Optional: who created it
    created_at   TIMESTAMP DEFAULT NOW(),
    expires_at   TIMESTAMP,                -- NULL = never expires
    custom_alias BOOLEAN DEFAULT FALSE,    -- Was this a custom short URL?
    click_count  BIGINT DEFAULT 0          -- Denormalized counter
);

-- Index for deduplication (optional)
CREATE INDEX idx_long_url_hash ON urls (MD5(long_url));

-- Key Generation Service tables
CREATE TABLE unused_keys (
    key_value VARCHAR(7) PRIMARY KEY
);

CREATE TABLE used_keys (
    key_value VARCHAR(7) PRIMARY KEY
);

-- Analytics table (in separate analytics DB, e.g. ClickHouse)
CREATE TABLE click_events (
    event_id    UUID,
    short_key   VARCHAR(7),
    clicked_at  TIMESTAMP,
    ip_address  INET,
    country     VARCHAR(2),
    city        VARCHAR(100),
    user_agent  TEXT,
    referrer    TEXT,
    device_type VARCHAR(20)    -- mobile, desktop, tablet
) ENGINE = MergeTree()
  ORDER BY (short_key, clicked_at);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Database Choice Rationale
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Mappings</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Point lookup by short_key, write once, read many</td>
                        <td>ACID compliance ensures no duplicate keys. Strong consistency means a newly created short URL is immediately resolvable. At ~190 write QPS and 1K read QPS (after cache), PostgreSQL handles this easily with read replicas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Mappings (large scale)</td>
                        <td><code>Cassandra</code></td>
                        <td>Point lookup by short_key, high write throughput</td>
                        <td>If you outgrow PostgreSQL (billions of URLs, multi-region), Cassandra provides linear horizontal scaling. The access pattern (point lookup by primary key) is Cassandra's sweet spot. Trade-off: eventual consistency, but acceptable since URL mappings are immutable once created.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key Pool</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Batch fetch unused keys, move to used</td>
                        <td>ACID transactions ensure two servers never get the same key. Batch operations (fetch 1000 keys per request) minimize contention. Relatively small table (millions of pre-generated keys, not billions).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Click Analytics</td>
                        <td><code>ClickHouse / Cassandra</code></td>
                        <td>Append-only writes at 19K/s, time-range aggregation queries</td>
                        <td>19K events/second is too high for PostgreSQL inserts. ClickHouse (columnar OLAP) handles millions of inserts/second and excels at aggregation queries ("clicks per country for URL X last 30 days"). Cassandra is an alternative for simpler use cases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Layer</td>
                        <td><code>Redis</code></td>
                        <td>Point lookup by short_key, LRU eviction</td>
                        <td>Sub-millisecond reads. 60GB cache stores the hottest 20% of URLs. Cache-aside pattern: read from Redis first, fall back to database on miss, then populate cache.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Key Generation Service: Deep Dive
                </h3>
                <p>
                  The KGS runs as a background service that continuously generates random 7-character
                  Base62 strings, checks them against the used_keys table, and inserts unique ones into
                  unused_keys. Here is how the coordination works:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'KGS Pre-populates Key Pool',
                      desc: 'An offline process generates random Base62 keys and inserts them into the unused_keys table. It can generate millions of keys per batch. Duplicate checking is handled by the PRIMARY KEY constraint — any collision is silently rejected.',
                    },
                    {
                      title: 'API Server Requests Key Batch',
                      desc: 'When an API server starts (or runs low on local keys), it requests a batch of 1,000 keys from the KGS in a single atomic transaction: SELECT 1000 keys FROM unused_keys, DELETE them from unused_keys, INSERT into used_keys. This uses a database transaction to ensure no two servers get the same key.',
                    },
                    {
                      title: 'Local In-Memory Buffer',
                      desc: 'The API server stores the 1,000 keys in an in-memory queue. When a URL creation request arrives, it pops a key from the local queue (zero coordination, zero latency). The queue is refilled when it drops below a threshold (e.g., 200 keys remaining).',
                    },
                    {
                      title: 'Server Crash Handling',
                      desc: 'If a server crashes, the unused keys in its memory buffer are lost. This is acceptable — losing a few hundred keys out of a 3.5 trillion key space is negligible. Alternatively, implement a heartbeat: if a server does not heartbeat in 60 seconds, its allocated keys are returned to the unused_keys pool.',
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

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>ZooKeeper Range Alternative</strong>
                    <br />
                    Instead of pre-generating keys, use a ZooKeeper cluster to assign counter ranges.
                    Each API server gets a range (e.g., Server A: 1-1,000,000, Server B: 1,000,001-2,000,000).
                    The server converts each counter value to Base62 locally. When a range is exhausted, the
                    server requests a new range from ZooKeeper. This avoids the KGS database entirely, but
                    adds a ZooKeeper dependency. Both approaches are valid interview answers.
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
                  The API is deliberately minimal. A URL shortener has only two core operations. We use
                  RESTful conventions with API key authentication for rate limiting.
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
                        <td><code>/api/v1/shorten</code></td>
                        <td>Create a short URL</td>
                        <td>Accepts long_url, optional custom_alias, optional expires_at. Returns the short URL. Rate limited per API key (100 req/min). Validates URL format and checks against malware blocklist.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/r/:shortKey</code></td>
                        <td>Redirect to original URL</td>
                        <td>Returns HTTP 302 (temporary redirect) by default. The /r/ prefix distinguishes redirects from API endpoints. No authentication required — redirects must be fast and frictionless.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/urls/:shortKey</code></td>
                        <td>Get URL metadata</td>
                        <td>Returns the original URL, creation date, expiration, and click count. Requires API key authentication. Used by the management dashboard.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/urls/:shortKey/analytics</code></td>
                        <td>Get click analytics</td>
                        <td>Returns click count, geographic breakdown, device types, referrers, and time-series data. Rate limited to prevent analytics scraping. Paginated for large datasets.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DELETE</code></td>
                        <td><code>/api/v1/urls/:shortKey</code></td>
                        <td>Delete a short URL</td>
                        <td>Soft delete — marks as deleted but retains for abuse investigation. Removes from cache immediately. Only the creator (authenticated by API key) can delete.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Create Short URL - Request / Response
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /api/v1/shorten
Headers:
  Authorization: Bearer <api_key>
  Content-Type: application/json

{
  "long_url": "https://example.com/articles/2026/system-design-guide?ref=twitter",
  "custom_alias": null,
  "expires_at": "2027-02-16T00:00:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "short_url": "https://short.ly/r/a7Bk9Qz",
  "short_key": "a7Bk9Qz",
  "long_url": "https://example.com/articles/2026/system-design-guide?ref=twitter",
  "created_at": "2026-02-16T12:00:00Z",
  "expires_at": "2027-02-16T00:00:00Z",
  "analytics_url": "https://short.ly/api/v1/urls/a7Bk9Qz/analytics"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why 302 (Temporary) Instead of 301 (Permanent)?</strong>
                    <br />
                    A <strong>301 Moved Permanently</strong> tells the browser to cache the redirect. On
                    subsequent visits, the browser redirects directly without hitting our server. This is
                    faster for the user but <strong>we lose all analytics data</strong> — we never see the
                    request. A <strong>302 Found</strong> (temporary redirect) forces the browser to hit our
                    server every time, letting us track every click.
                    <br /><br />
                    <strong>Trade-off:</strong> If analytics are not needed, 301 reduces server load by up to
                    50% (browsers handle repeat visits). If analytics are critical (Bitly's business model),
                    302 is required. Most URL shorteners use 302 by default with 301 as an opt-in for users
                    who prioritize speed over analytics.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ READ-HEAVY OPTIMIZATION ============ */}
          <section id="read-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Read-Heavy Optimization
                </h2>
                <p>
                  With a 100:1 read-to-write ratio, the redirect path is where we must be ruthlessly
                  efficient. Every millisecond matters when you are handling 19K redirects per second.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Caching Strategy: Cache-Aside Pattern
                </h3>
                <p>
                  We use the <strong>cache-aside</strong> (lazy loading) pattern with{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip>. On the write path, we also proactively
                  populate the cache (write-through) because a newly shortened URL is likely to be clicked
                  immediately after creation (e.g., shared on social media).
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Redirect Request Arrives',
                      desc: 'GET /r/a7Bk9Qz hits the read API server. The server first checks the Redis cache for key "a7Bk9Qz". Redis lookup takes <1ms.',
                    },
                    {
                      title: 'Cache Hit (95%+ of the time)',
                      desc: 'Redis returns the long URL. Server immediately responds with HTTP 302 and the Location header. Total latency: ~2-5ms. No database involved.',
                    },
                    {
                      title: 'Cache Miss (5% of the time)',
                      desc: 'Redis returns null. Server queries the database for key "a7Bk9Qz". Database responds in 2-5ms. Server writes the result back to Redis (with TTL) and responds with 302. Total latency: ~10-15ms.',
                    },
                    {
                      title: 'URL Not Found',
                      desc: 'Both cache and database return nothing. Server responds with HTTP 404. To prevent "cache penetration" (repeated lookups for non-existent keys), we cache the null result with a short TTL (e.g., 5 minutes).',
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
                  Cache Sizing and Configuration
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Cache Size</td>
                        <td><code>60 GB</code></td>
                        <td>20% of all URLs (Pareto principle). Each entry is ~500 bytes. 60GB / 500B = 120M entries. With 600M total URLs (after 1 year), this caches the top 20%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eviction Policy</td>
                        <td><code>LRU</code></td>
                        <td>Least Recently Used ensures frequently accessed URLs stay cached. Cold URLs (no clicks in days) are evicted first. Optimal for power-law access distributions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TTL</td>
                        <td><code>24 hours</code></td>
                        <td>Prevents stale data from deleted or expired URLs. LRU handles most eviction, but TTL provides a safety net. Expired URLs return 404 after TTL expiry.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cluster Nodes</td>
                        <td><code>3 nodes (primary + 2 replicas)</code></td>
                        <td>60GB fits on a single 128GB node. 2 replicas provide redundancy and read distribution. At larger scale, shard across multiple primary nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Expected Hit Rate</td>
                        <td><code>95-99%</code></td>
                        <td>URL access follows a power-law distribution: a small percentage of URLs receive most traffic. Popular URLs stay in cache. Long-tail URLs are served from the database.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  301 vs 302 Redirects: The Complete Trade-off
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>301 (Permanent)</th>
                        <th>302 (Temporary)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Browser Behavior</td>
                        <td>Caches redirect; bypasses our server on repeat visits</td>
                        <td>Hits our server every time</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server Load</td>
                        <td style={{ color: '#10b981' }}>Lower (browser handles repeats)</td>
                        <td style={{ color: '#ef4444' }}>Higher (every click hits server)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics Accuracy</td>
                        <td style={{ color: '#ef4444' }}>Incomplete (misses cached visits)</td>
                        <td style={{ color: '#10b981' }}>Complete (sees every click)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Changes</td>
                        <td style={{ color: '#ef4444' }}>Cannot update destination</td>
                        <td style={{ color: '#10b981' }}>Can update destination anytime</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SEO Impact</td>
                        <td>Passes link juice to destination</td>
                        <td>Does not pass link juice</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Static, permanent redirects</td>
                        <td>Analytics-focused URL shorteners</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Our Choice: 302 by Default</strong>
                    <br />
                    Analytics is a core feature (Bitly's entire business model). We need to see every click.
                    The additional server load from 302 is easily handled by our caching layer — the Redis
                    lookup is only 0.5ms, so the "cost" of 302 over 301 is negligible compared to the
                    analytics value gained. We offer 301 as an opt-in for users who explicitly do not need
                    analytics.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ANALYTICS & CLICK TRACKING ============ */}
          <section id="analytics">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Analytics & Click Tracking
                </h2>
                <p>
                  Analytics is what transforms a simple redirect service into a valuable product.
                  Every click produces a rich event that must be captured, aggregated, and queryable
                  without impacting the critical redirect path.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Event Pipeline Architecture
                </h3>
                <p>
                  The analytics pipeline is fully asynchronous and decoupled from the redirect path.
                  On every redirect, the read API server publishes a click event to{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> (fire-and-forget, non-blocking). Downstream
                  consumers process these events independently.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Click Event Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "event_id": "550e8400-e29b-41d4-a716-446655440000",
  "short_key": "a7Bk9Qz",
  "timestamp": "2026-02-16T14:23:45.123Z",
  "ip_address": "203.0.113.42",
  "country": "US",
  "city": "San Francisco",
  "user_agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0...)",
  "device_type": "mobile",
  "os": "iOS",
  "browser": "Safari",
  "referrer": "https://twitter.com/status/123456789",
  "referrer_domain": "twitter.com"
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Analytics Processing Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Event Production',
                      desc: 'Read API server extracts IP, user agent, and referrer from the HTTP request. GeoIP lookup converts IP to country/city (MaxMind database, in-memory, <1ms). The event is published to Kafka with "at-least-once" semantics. Fire-and-forget — if Kafka is temporarily unavailable, the redirect still succeeds.',
                    },
                    {
                      title: 'Stream Processing',
                      desc: 'Kafka consumers process events in real-time. Multiple consumer groups handle different tasks: one updates real-time click counters in Redis, another writes raw events to ClickHouse for historical analysis, another aggregates hourly/daily summaries.',
                    },
                    {
                      title: 'Real-Time Counter Updates',
                      desc: 'A dedicated consumer increments the click count in Redis (INCR command, atomic) and periodically flushes to the database. This provides near-instant click counts on the analytics dashboard without querying the analytics database.',
                    },
                    {
                      title: 'Historical Analytics Storage',
                      desc: 'Raw events are batch-inserted into ClickHouse (or Cassandra) for long-term storage. ClickHouse excels at time-series aggregation queries: "Clicks per day for URL X over the last 90 days, broken down by country." These queries power the analytics dashboard.',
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
                  Analytics Data Points
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Source</th>
                        <th>Storage</th>
                        <th>Query Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Clicks</td>
                        <td>Redis INCR counter</td>
                        <td>Redis + PostgreSQL</td>
                        <td>Real-time count, flushed to DB every 60s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clicks by Country</td>
                        <td>GeoIP lookup on IP</td>
                        <td>ClickHouse</td>
                        <td>SELECT country, count(*) GROUP BY country</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clicks by Device</td>
                        <td>User-Agent parsing</td>
                        <td>ClickHouse</td>
                        <td>SELECT device_type, count(*) GROUP BY device_type</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Top Referrers</td>
                        <td>HTTP Referer header</td>
                        <td>ClickHouse</td>
                        <td>SELECT referrer_domain, count(*) ORDER BY count DESC LIMIT 10</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clicks Over Time</td>
                        <td>Event timestamp</td>
                        <td>ClickHouse</td>
                        <td>SELECT toStartOfHour(clicked_at), count(*) GROUP BY 1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Write Analytics Synchronously?</strong>
                    <br />
                    If we wrote a click record to the database on every redirect, each redirect would take
                    an additional 5-10ms (database write latency). At 19K QPS, that is 19K concurrent
                    database writes — a serious load. More importantly, it makes the redirect dependent on
                    the analytics database. If the analytics DB goes down, redirects would fail or slow down.
                    The Kafka pipeline completely decouples these concerns: redirects work even if the analytics
                    system is down.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CUSTOM SHORT URLS & EXPIRATION ============ */}
          <section id="custom-urls">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎨</span>
                  Custom Short URLs & Expiration
                </h2>
                <p>
                  Beyond auto-generated keys, users often want custom aliases (e.g.,{' '}
                  <code>short.ly/r/my-launch</code>) and the ability to set expiration dates.
                  Both features add complexity to the key management and redirect logic.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Custom Alias Handling
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Validation',
                      desc: 'Custom aliases must be 3-30 characters, alphanumeric with hyphens. No reserved words (e.g., "api", "admin", "health"). No profanity (checked against a blocklist). Case-sensitive by default (but users can opt into case-insensitive).',
                    },
                    {
                      title: 'Uniqueness Check',
                      desc: 'Query the database to check if the custom alias already exists. If it does, return HTTP 409 Conflict with a suggestion. Unlike auto-generated keys, custom aliases bypass the KGS entirely — they are user-provided, so collision is possible and must be handled gracefully.',
                    },
                    {
                      title: 'Storage',
                      desc: 'Custom aliases are stored in the same urls table with custom_alias=TRUE. The short_key column stores the alias. Custom aliases do NOT come from the KGS pool — they are independent. This ensures the KGS pool is not polluted with user-chosen strings.',
                    },
                    {
                      title: 'Premium Namespace',
                      desc: 'Short aliases (3-4 characters) can be reserved as premium features. These are highly valuable — there are only 238,328 possible 3-character Base62 strings. Monetization opportunity for the business.',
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
                  URL Expiration
                </h3>
                <p>
                  URLs can have an <code>expires_at</code> timestamp. After expiration, the short URL returns
                  HTTP 410 Gone instead of redirecting. Expiration is handled at two layers:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Mechanism</th>
                        <th>How It Works</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cache</td>
                        <td>TTL on cache entry</td>
                        <td>When a URL with an expiration is cached, the Redis TTL is set to the remaining time until expiration. After TTL expires, Redis auto-evicts the entry. Next lookup falls through to the database.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application Layer</td>
                        <td>Expiration check in code</td>
                        <td>Even if the cache entry exists, the API server checks if expires_at has passed. This handles the edge case where a URL expires while still in the cache (TTL is approximate).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Background Cleanup</td>
                        <td>Cron job / scheduled task</td>
                        <td>A background process periodically scans for expired URLs and removes them from the database. This reclaims storage and allows the short key to be recycled (optional — key space is vast enough that recycling is unnecessary).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Should Expired Keys Be Recycled?</strong>
                    <br />
                    Key recycling (reusing expired short keys for new URLs) is risky. If someone bookmarked the
                    old short URL, they would be redirected to a completely different page — a security and
                    usability concern. With 3.5 trillion possible keys and only billions in use, recycling is
                    unnecessary. The safe default: expired keys are never reused. Mark them as "expired" in
                    the used_keys table.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ABUSE PREVENTION & RATE LIMITING ============ */}
          <section id="abuse-prevention">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Abuse Prevention & Rate Limiting
                </h2>
                <p>
                  URL shorteners are prime targets for abuse: phishing links, malware distribution,
                  spam campaigns, and link cloaking. A robust abuse prevention system is not optional —
                  it protects users and maintains the service's reputation with email providers and browsers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Rate Limiting Strategy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Limit</th>
                        <th>Implementation</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Key (Creation)</td>
                        <td>100 URLs / minute</td>
                        <td>Token bucket in Redis (per API key)</td>
                        <td>Prevents bulk URL creation by bots. Legitimate users rarely create more than 10/minute. Free tier gets 100/min, paid gets higher.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IP Address (Creation)</td>
                        <td>50 URLs / minute</td>
                        <td>Sliding window counter in Redis</td>
                        <td>Catches unauthenticated abuse. Even without an API key, we can rate-limit by IP. Proxy/VPN detection increases this limit for known shared IPs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global (Redirects)</td>
                        <td>No per-user limit</td>
                        <td>Auto-scaling + circuit breakers</td>
                        <td>Redirect path should never be rate-limited — that would break legitimate links. Instead, we auto-scale and use circuit breakers to handle traffic spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Analytics API</td>
                        <td>60 requests / minute</td>
                        <td>Token bucket in Redis (per API key)</td>
                        <td>Prevents scraping of analytics data. Analytics queries are expensive; rate limiting protects the analytics database from overload.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Malicious URL Detection
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔍',
                      title: 'URL Blocklist Check',
                      desc: 'On every URL creation, check the destination against Google Safe Browsing API and internal blocklists. Known phishing/malware domains are rejected immediately. The blocklist is cached locally (updated hourly) to avoid API latency on the write path.',
                    },
                    {
                      icon: '🤖',
                      title: 'ML-Based Spam Detection',
                      desc: 'A lightweight ML model analyzes URL features: domain age, URL length, presence of suspicious patterns (e.g., IP addresses as domains, excessive subdomains, base64-encoded parameters). Flagged URLs are held for manual review.',
                    },
                    {
                      icon: '🕐',
                      title: 'Delayed Scanning',
                      desc: 'Some malicious URLs are clean at creation time but redirect to malware later. A background scanner re-checks all active URLs periodically (daily for popular URLs, weekly for others). Flagged URLs are disabled and the creator is notified.',
                    },
                    {
                      icon: '📢',
                      title: 'User Reporting',
                      desc: 'Every redirect page includes a "Report this URL" link. User reports are triaged by an automated system (volume-based priority) and escalated to human reviewers. Three confirmed reports automatically disable a URL pending review.',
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
                    <strong>Rate Limiting Implementation: Token Bucket</strong>
                    <br />
                    The token bucket algorithm is implemented in <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                    using a Lua script for atomicity. Each API key has a bucket with a capacity of 100 tokens.
                    Tokens regenerate at 100 per minute. Each URL creation consumes one token. When the bucket
                    is empty, the API returns HTTP 429 Too Many Requests with a <code>Retry-After</code> header.
                    Redis Lua scripts execute atomically, preventing race conditions even under high concurrency.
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
                  estimation. We apply techniques surgically, not randomly.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Horizontal Scaling',
                      desc: 'Read and write API servers are stateless — scale them independently behind the load balancer. Read servers need 10-20x more instances than write servers (100:1 ratio). Auto-scaling policies add instances when QPS per server exceeds 5,000 or CPU exceeds 70%.',
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-Tier Caching',
                      desc: <>L1: Application in-memory cache (hot keys, 100ms TTL). L2: <TechTooltip techId="redis">Redis</TechTooltip> distributed cache (60GB, 24h TTL). L3: Database with read replicas. Each tier absorbs 90%+ of misses from the previous tier. By L3, only ~0.5% of original requests reach the database primary.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Database Sharding',
                      desc: <>Shard by short_key hash for even distribution. With consistent hashing, adding a new shard only moves ~1/N of the data. Range-based sharding by key prefix (e.g., first character) is simpler but creates hotspots if certain prefixes are more popular. Hash-based is preferred.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Async Analytics',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples click tracking from the redirect path. Even if the analytics pipeline falls behind during a traffic spike, redirects are unaffected. Kafka retains events for 7 days — no data loss during lag. Consumer groups scale independently.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active data centers in US, EU, and Asia. DNS-based routing (Route 53) directs users to the nearest region. Each region has its own Redis cache and read replicas. Writes replicate cross-region within 1-2 seconds. URL creation can happen in any region.',
                    },
                    {
                      icon: '📊',
                      title: 'Read Replicas',
                      desc: <>For <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, deploy 3-5 read replicas per region. Cache misses are distributed across replicas. Replication lag is typically &lt;100ms — acceptable since URL mappings are immutable once created. The primary handles only writes (~190 QPS).</>,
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

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer anticipates where the system will break. Here are the most likely
                  bottlenecks and how we address each. Interviewers often ask: "What would fail first
                  if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Key in Redis</td>
                        <td>A viral short URL (e.g., breaking news) receives millions of redirects per minute, overwhelming a single Redis shard</td>
                        <td>Redis read replicas for hot keys. Alternatively, replicate hot keys across multiple shards. Application-level caching (in-memory LRU on each API server) absorbs the hottest keys.</td>
                        <td>Single Redis node CPU spikes to 100%. Redirect latency increases 10x for all keys on that shard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KGS Key Pool Exhaustion</td>
                        <td>Traffic spike causes API servers to consume keys faster than the KGS generates them</td>
                        <td>KGS maintains a buffer of 10M+ pre-generated keys. Monitoring alerts when pool drops below 1M. API servers fetch keys in batches of 1,000 and buffer locally. Multiple KGS replicas for redundancy.</td>
                        <td>URL creation fails with HTTP 503. Users cannot shorten URLs until the pool is replenished.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Analytics consumers cannot keep up with click events during traffic spikes</td>
                        <td>Auto-scale consumer instances. Increase Kafka partition count for parallelism. Kafka retains events for 7 days — no data loss during lag. Analytics dashboards show slightly delayed data.</td>
                        <td>Analytics data becomes stale (minutes behind). Click counts appear frozen. No impact on redirects.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Stampede</td>
                        <td>A popular URL's cache entry expires. Thousands of requests simultaneously miss the cache and hit the database.</td>
                        <td>Cache lock (also called "singleflight"): when a cache miss occurs, only one request queries the database. All other concurrent requests wait for the result. Implemented via Redis distributed lock.</td>
                        <td>Database overwhelmed by thousands of identical queries. Response time spikes. Cascading timeouts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database Connection Pool</td>
                        <td>Too many API server instances opening connections to PostgreSQL</td>
                        <td>Connection pooling with PgBouncer. Each API server gets a fixed pool size. Read replicas reduce primary connection count. Max 50 connections per server, 20 servers = 1,000 connections total.</td>
                        <td>"Too many connections" errors. New requests fail. Service degradation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Penetration</td>
                        <td>Attackers request non-existent short keys repeatedly, bypassing cache and hammering the database</td>
                        <td>Cache null results with a short TTL (5 minutes). Bloom filter at the API layer: if the key is definitely not in the database, return 404 without querying. Rate limiting on 404 responses per IP.</td>
                        <td>Database overwhelmed by lookups for non-existent keys. Legitimate traffic slows down.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates real-world experience. Say: "The biggest
                    risk in this design is a hot key in Redis when a URL goes viral. Here is how I would
                    mitigate it with read replicas and application-level caching..." This signals
                    senior-level thinking.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KGS over MD5 hashing</td>
                        <td>Zero collision guarantee, no retry logic needed</td>
                        <td>Additional infrastructure (KGS database), key pool management</td>
                        <td>At billions of URLs, MD5 truncation collision probability exceeds 10%. Even one collision means two users fighting over the same short key. The KGS complexity is a one-time cost; collision debugging is a recurring nightmare.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>302 over 301 redirects</td>
                        <td>Complete analytics (every click tracked), ability to change destination</td>
                        <td>Higher server load (browser cannot cache redirects)</td>
                        <td>Analytics is the business model. The "extra" server load is trivially handled by the Redis cache layer. The redirect still takes &lt;5ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async analytics via Kafka</td>
                        <td>Zero impact on redirect latency, decoupled failure domains</td>
                        <td>Analytics data is 1-5 seconds behind real time, infrastructure complexity</td>
                        <td>No user notices a 5-second delay in click counts. Every user notices a 50ms delay in redirects. Latency on the hot path always wins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis cache (60GB)</td>
                        <td>Sub-millisecond redirects, 95%+ cache hit rate</td>
                        <td>Cost (RAM is 10x more expensive than SSD), cache invalidation complexity</td>
                        <td>At 19K QPS, the difference between 1ms (Redis) and 5ms (PostgreSQL) seems small per request, but aggregated across billions of redirects, it is massive. The cost of 60GB of RAM ($200/month) is trivial compared to the infrastructure savings from reduced database load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>No URL deduplication</td>
                        <td>Simpler write path, no hash index lookup on every write</td>
                        <td>Same long URL can produce multiple short URLs</td>
                        <td>Deduplication requires checking the database on every write (even with an index, this adds latency). Most URL shorteners allow multiple short URLs for the same destination — each can have different analytics, different expiration, and different owners. Deduplication adds complexity for marginal storage savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7-character keys over 6</td>
                        <td>Key space lasts 583 years instead of 9.5 years</td>
                        <td>1 extra character in every short URL</td>
                        <td>One character is imperceptible to users. Running out of keys would require a painful migration. Over-provisioning key space is cheap insurance.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The URL shortener is an <strong>AP system</strong> (Availability + Partition Tolerance)
                    for the redirect path. During a network partition between US and EU data centers, both
                    regions continue serving redirects from their local Redis cache and database replicas.
                    A URL created in the US might not be resolvable in EU for 1-2 seconds (eventual consistency).
                    This is acceptable: a user sharing a link typically waits seconds before the recipient clicks it.
                    <br /><br />
                    Exception: The Key Generation Service uses <strong>CP semantics</strong> — we must
                    guarantee no two servers ever get the same key. If the KGS database is unavailable,
                    servers use their local key buffer until it is exhausted. This is a bounded availability
                    trade-off for strong consistency on key uniqueness.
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
                  <li><span>1.</span>"System Design Interview Vol. 1" by Alex Xu - Chapter 8: Design a URL Shortener</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 5-6 on replication and partitioning</li>
                  <li><span>3.</span>"Building a URL Shortener with 600M Links" - Bitly Engineering Blog</li>
                  <li><span>4.</span>"How We Built Rate Limiting Capable of Handling Millions of Requests" - Cloudflare Blog</li>
                  <li><span>5.</span>"Redis Best Practices" - Redis Labs Documentation on caching patterns and eviction policies</li>
                  <li><span>6.</span>"Kafka: The Definitive Guide" by Neha Narkhede, Gwen Shapira - Event streaming architecture</li>
                  <li><span>7.</span>"Base62 Encoding for URL Shorteners" - Wikipedia and various engineering blogs on encoding strategies</li>
                  <li><span>8.</span>"The Birthday Paradox and Hash Collisions" - Applied to key generation at scale</li>
                  <li><span>9.</span>"Google Safe Browsing API" - Malicious URL detection at scale</li>
                  <li><span>10.</span>"ClickHouse for Real-Time Analytics" - Yandex Engineering on columnar OLAP databases</li>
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
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'nginx', name: 'Nginx', icon: '🔄' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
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

export default URLShortener;
