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
  { id: 'url-frontier', label: 'URL Frontier & Priority Queue' },
  { id: 'dns-resolution', label: 'DNS Resolution & Connections' },
  { id: 'content-extraction', label: 'Content Extraction & Parsing' },
  { id: 'duplicate-detection', label: 'Duplicate Detection' },
  { id: 'distributed-crawling', label: 'Distributed Crawling' },
  { id: 'robots-politeness', label: 'Robots.txt & Politeness' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function WebCrawler() {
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
            <h1 className="problem-detail__title">Design a Web Crawler</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #42</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Google, Bing, Amazon, Apple, Brave</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Data Engineering</span>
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
                    <span className="summary-box__item-value">Design a distributed web crawler that indexes billions of pages</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">15B+ pages, 1B pages/day target, multi-PB storage</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">URL deduplication, politeness, distributed coordination, content fingerprinting</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Redis, Cassandra, S3, Bloom filters, consistent hashing</span>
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
                  A web crawler (also called a spider or bot) is a program that systematically browses the
                  World Wide Web by following hyperlinks from page to page. It downloads web content, extracts
                  links, and feeds them back into a queue for further crawling. Web crawlers are the foundation
                  of search engines, archival services, data mining pipelines, and SEO analytics tools.
                </p>
                <p>
                  Google's original crawler, Googlebot, was described in the 1998 paper by Brin and Page. Today,
                  major search engines crawl over <strong>15 billion pages</strong> and re-crawl the most important
                  pages multiple times per day. The crawl rate of Googlebot alone exceeds{' '}
                  <strong>hundreds of millions of pages per day</strong>, generating petabytes of raw HTML that
                  must be stored, parsed, and indexed.
                </p>
                <p>
                  Designing a web crawler is one of the most technically demanding system design problems because
                  it sits at the intersection of distributed systems, networking, storage, and data engineering.
                  Unlike most system design questions that are read-heavy or write-heavy, a web crawler is
                  both: it writes massive amounts of raw content while simultaneously reading from a constantly
                  evolving URL frontier.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the purpose of the crawler with your interviewer. A general-purpose
                    search engine crawler has very different requirements from a focused crawler (e.g., crawling
                    only news sites) or an archival crawler (e.g., the Wayback Machine). The purpose shapes
                    every design decision: priority heuristics, storage format, re-crawl frequency, and politeness
                    constraints.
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
                  system actually do?</strong> A web crawler, at its core, performs a continuous loop of
                  four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Pick:</strong> Select the next URL to crawl from a priority queue (the URL frontier).</li>
                  <li><strong>Fetch:</strong> Resolve DNS, establish an HTTP connection, download the page content.</li>
                  <li><strong>Parse:</strong> Extract useful content and discover new URLs embedded in the page.</li>
                  <li><strong>Store and Filter:</strong> Save the content, deduplicate discovered URLs, and add new ones back to the frontier.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>pipeline nature</strong> of the
                  problem. Each stage has different bottlenecks: picking is CPU-bound (priority calculation),
                  fetching is I/O-bound (network latency), parsing is CPU-bound (HTML processing), and storing
                  is I/O-bound (disk writes). This observation drives us toward a multi-stage pipeline with
                  different parallelism at each stage.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "Let me decompose this into a pipeline of
                    independent stages with different bottleneck profiles," they immediately know you are
                    thinking like a systems engineer, not just reciting a solution from a textbook.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Frontier & Prioritization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must manage billions of URLs, enforce per-domain politeness intervals, prioritize high-value pages, and avoid starvation of low-priority domains. No single queue can handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Duplicate Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>The same content can appear at thousands of different URLs (mirrors, URL parameters, session IDs). URL-level dedup is insufficient; content fingerprinting is required. Must handle near-duplicates too.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Coordination</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Thousands of crawler workers must coordinate without bottlenecking. Two workers must never crawl the same URL simultaneously, but a central coordinator becomes a single point of failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DNS Resolution at Scale</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Each page fetch requires DNS lookup. At 10K+ pages/second, DNS becomes a bottleneck. Public DNS servers throttle high-volume clients. Local caching is essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Robots.txt Compliance</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must fetch, parse, cache, and enforce robots.txt for every domain before crawling any page. Stale caches lead to policy violations; fetching on every request is too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Object storage with compression. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The URL frontier and duplicate detection are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer will spend most of the time
                  probing your frontier design and dedup strategy.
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
                    <strong>~11,500 pages/second</strong> — A single-threaded fetcher with 500ms average latency
                    handles 2 pages/second. We need ~6,000 concurrent fetcher threads across hundreds of machines.
                  </li>
                  <li>
                    <strong>~1.5 PB/month of raw HTML</strong> — At 1.5MB average page size (including scripts,
                    stylesheets), 1B pages/day produces ~1.5PB/month. Must use object storage with compression.
                  </li>
                  <li>
                    <strong>Billions of URLs in the frontier</strong> — The frontier must hold 10B+ URLs. At 100
                    bytes per URL entry, that is ~1TB just for the URL queue. Cannot fit in a single machine's memory.
                  </li>
                  <li>
                    <strong>Millions of unique domains</strong> — Each domain has its own politeness constraints.
                    Must track last-crawl-time per domain. This is a hot, frequently-updated dataset.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" If a simpler
                    solution works, use it. We use a distributed URL frontier instead of a single Redis queue
                    not because distributed is "better," but because a single Redis instance physically cannot
                    hold 10B URL entries (1TB) in memory. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose the Crawl Strategy
                </h3>
                <p>
                  We must decide between BFS (Breadth-First Search) and DFS (Depth-First Search) traversal:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pure DFS</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>DFS goes deep into a single site before visiting others. It can get trapped in infinite link structures (calendar pages, query parameter variations). It also violates politeness by hammering a single domain continuously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pure BFS</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>BFS discovers pages in order of link distance from seed URLs, which correlates with page importance (pages linked from many sites are found first). But pure BFS does not account for page priority or crawl urgency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority-Based BFS</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>BFS with priority scoring. Pages are ranked by importance (PageRank estimate, domain authority, freshness). High-priority pages are crawled first. This is what real search engine crawlers use. The URL frontier implements this via priority queues.</td>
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
                      desc: 'Draw the crawling pipeline: Seed URLs, URL Frontier, Fetcher Workers, Parser, Content Store, Dedup Filter. Identify data stores and communication patterns.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into the URL frontier (priority + politeness queues) and duplicate detection (Bloom filters + content fingerprinting). This is where you prove depth.',
                    },
                    {
                      title: 'Distributed Coordination',
                      desc: 'Design URL partitioning across crawler nodes. Define how workers claim URLs without conflicts. Handle node failures and rebalancing.',
                    },
                    {
                      title: 'Politeness and Compliance',
                      desc: 'Design robots.txt caching, per-domain rate limiting, and crawl delay enforcement. This is a hard constraint — violating it gets your crawler banned.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your frontier hold 10B URLs? Can your fetchers sustain 11K pages/second? Does your storage handle 1.5PB/month? Numbers catch wishful thinking.',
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
                    Many candidates jump to "just use a queue and some workers" without thinking about
                    politeness, dedup, or the frontier's internal structure. A naive crawler that ignores
                    politeness will be banned by every major website within hours. The thought process above
                    ensures every component in your diagram exists for a reason you can articulate.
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
                      <li>Crawl billions of web pages starting from a set of seed URLs</li>
                      <li>Extract and follow hyperlinks to discover new pages</li>
                      <li>Store raw HTML content for downstream indexing</li>
                      <li>Respect robots.txt rules and crawl-delay directives</li>
                      <li>Avoid crawling duplicate URLs and near-duplicate content</li>
                      <li>Prioritize important and frequently-changing pages</li>
                      <li>Support re-crawling pages to detect content changes</li>
                      <li>Handle various content types (HTML, PDF, images for metadata)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Scalability: Crawl 1 billion pages per day</li>
                      <li>Politeness: Never overwhelm any single web server</li>
                      <li>Robustness: Handle malformed HTML, timeouts, infinite loops</li>
                      <li>Extensibility: Pluggable modules for different content types</li>
                      <li>Distributed: Horizontally scalable across hundreds of machines</li>
                      <li>Fault-tolerant: No single point of failure, resume after crashes</li>
                      <li>Efficient: Minimize redundant fetches and bandwidth waste</li>
                      <li>Observable: Metrics on crawl rate, error rate, frontier size</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Politeness: Never overwhelm any single web server"</strong> — This single constraint
                    is the reason the URL frontier cannot be a simple FIFO queue. If we dequeue URLs in
                    insertion order, we might fetch 100 pages from the same domain in rapid succession,
                    effectively DDoS-ing that server. Politeness forces us to build a complex frontier with
                    per-domain back queues and timing enforcement.
                    <br /><br />
                    <strong>"Crawl 1 billion pages per day"</strong> — At 1B pages/day, we need ~11,574
                    pages/second sustained. A single machine with async I/O can fetch about 200 pages/second.
                    We need at minimum 60 crawler machines, likely 100+ with overhead. This rules out any
                    single-machine design.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core crawling infrastructure: URL frontier, fetching,
                    parsing, dedup, and storage. We will not cover the downstream indexing pipeline, PageRank
                    computation, or the search serving layer in detail, but will note how they integrate.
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
                    <div className="estimation-card__value">15B+</div>
                    <div className="estimation-card__label">Indexed Pages</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B</div>
                    <div className="estimation-card__label">Pages / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~11.5K</div>
                    <div className="estimation-card__label">Pages / Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~1.5 PB</div>
                    <div className="estimation-card__label">Raw HTML / Month</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Crawl QPS</td>
                        <td>1B / 86,400s</td>
                        <td><code>~11,574</code></td>
                        <td>Single machine at 200 pages/s means we need 60+ crawl workers minimum.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Crawl QPS</td>
                        <td>11,574 x 3 (burst)</td>
                        <td><code>~34,700</code></td>
                        <td>Must handle bursts when re-crawling high-priority pages. Auto-scaling needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage (Raw)</td>
                        <td>1B x 1.5MB avg</td>
                        <td><code>~1.5 PB/day</code></td>
                        <td>With gzip compression (5:1 ratio), ~300TB/day. S3 with lifecycle policies is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Frontier Size</td>
                        <td>10B URLs x 100B each</td>
                        <td><code>~1 TB</code></td>
                        <td>Cannot fit in a single machine. Distributed frontier across multiple nodes required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bloom Filter for Dedup</td>
                        <td>15B URLs, 1% FP rate</td>
                        <td><code>~18 GB</code></td>
                        <td>Fits in memory on a single machine. At 0.1% FP, ~22GB. Affordable for accuracy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DNS Lookups</td>
                        <td>11.5K/s, ~50ms avg</td>
                        <td><code>~575 concurrent</code></td>
                        <td>Local DNS cache reduces lookups by 90%+. Cache ~10M domain resolutions in memory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth</td>
                        <td>11.5K x 1.5MB/s</td>
                        <td><code>~17.3 GB/s</code></td>
                        <td>~138 Gbps aggregate. Distributed across 100+ machines, each needs ~1.4 Gbps — achievable with 10GbE.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: I/O-Bound System</strong>
                    The crawl pipeline is dominated by network I/O (DNS lookups, HTTP fetches) and disk I/O
                    (content storage). CPU is only the bottleneck during HTML parsing. This single observation
                    drives us to use asynchronous, event-driven fetching (epoll/kqueue) with high concurrency
                    per machine, rather than thread-per-request models that waste memory on idle threads
                    waiting for network responses.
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
                      title: 'Why a URL Frontier (Not a Simple Queue)?',
                      desc: 'Constraint: Must enforce per-domain politeness (max 1 request per second per domain) while maintaining 11.5K pages/second globally. A simple FIFO queue would dequeue URLs in arbitrary order — potentially 100 URLs from the same domain in a row, DDoS-ing that server. The URL Frontier is a specialized data structure with per-domain back queues that enforce timing, plus priority front queues that ensure important pages are crawled first. It is the single most complex component in the system.',
                    },
                    {
                      title: 'Why Bloom Filters for URL Dedup?',
                      desc: 'Constraint: 15B+ URLs must be checked for duplicates on every link extraction (potentially 50 links per page x 11.5K pages/s = 575K lookups/second). A database lookup at 575K QPS would be prohibitively slow and expensive. Bloom filters provide O(1) lookups with ~18GB of memory. The trade-off: 1% false positive rate means 1% of new URLs are incorrectly flagged as already-seen. At our scale, losing 1% of URLs is acceptable — they will likely be rediscovered later through other link paths.',
                    },
                    {
                      title: 'Why Content Fingerprinting (Not Just URL Dedup)?',
                      desc: 'Constraint: The same article can exist at 50+ different URLs (syndication, URL parameters, HTTP vs HTTPS, www vs non-www). URL-level dedup catches exact matches only. SimHash/MinHash content fingerprinting detects near-duplicate content regardless of URL. Without this, we would store 50 copies of the same article, wasting 50x storage and crawl bandwidth on redundant content.',
                    },
                    {
                      title: 'Why Kafka Between Pipeline Stages?',
                      desc: 'Constraint: Fetchers produce pages at variable rates (some pages download in 100ms, others in 5s). Parsers consume at a different rate. Without a buffer, fast fetchers would be blocked waiting for slow parsers, or vice versa. Kafka decouples producers and consumers, provides durability (if a parser crashes, the fetched pages are retained), and enables independent scaling of each stage. Kafka also provides exactly-once semantics to prevent double-processing of pages.',
                    },
                    {
                      title: 'Why S3 for Content Storage (Not HDFS)?',
                      desc: 'Constraint: 300TB/day compressed, must retain months of crawl data for re-processing. HDFS requires managing a Hadoop cluster (NameNode failures, DataNode decommissions, rebalancing). S3 is fully managed, infinitely scalable, and cheaper at this volume. S3 also integrates natively with downstream processing tools (Spark, Flink) for indexing pipelines. The trade-off is higher latency per object (50ms vs 10ms for HDFS), but content storage is not latency-sensitive.',
                    },
                    {
                      title: 'Why Redis for Domain Metadata?',
                      desc: 'Constraint: Must track last-crawl-timestamp for millions of domains, updated on every page fetch. This is a hot, write-heavy dataset (~11.5K updates/second). Redis provides sub-millisecond reads/writes with in-memory performance. The entire domain metadata (10M domains x 200 bytes) fits in ~2GB of RAM — trivial for Redis. We use Redis sorted sets to efficiently find "which domains are ready to be crawled again" based on their last-crawl-time plus crawl-delay interval.',
                    },
                    {
                      title: 'Why Consistent Hashing for URL Partitioning?',
                      desc: 'Constraint: URLs must be assigned to crawler nodes deterministically so that two nodes never crawl the same domain simultaneously (violating politeness). Consistent hashing by domain name assigns each domain to exactly one crawler node. When a node fails, only its domains are reassigned to neighbors — not a full redistribution. This is critical for maintaining politeness guarantees during node failures and cluster scaling.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Bloom filters." We started
                    with constraints (politeness, throughput, dedup accuracy) and derived the technology choices.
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
                  follows a <strong>multi-stage pipeline architecture</strong> where data flows through
                  distinct processing stages, each independently scalable.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Web Crawler Pipeline Architecture</text>

                    {/* Seed URLs */}
                    <rect x="40" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="105" y="90" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Seed URLs</text>

                    {/* Arrow: Seed -> Frontier */}
                    <line x1="170" y1="85" x2="220" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* URL Frontier */}
                    <rect x="220" y="50" width="180" height="70" rx="8" fill="#1e3a5f" stroke="#f59e0b" strokeWidth="2" />
                    <text x="310" y="78" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">URL Frontier</text>
                    <text x="310" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Priority + Politeness Queues</text>

                    {/* Arrow: Frontier -> Fetchers */}
                    <line x1="400" y1="85" x2="450" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Fetcher Workers */}
                    <rect x="450" y="50" width="160" height="70" rx="8" fill="#1e3a5f" stroke="#10b981" strokeWidth="2" />
                    <text x="530" y="78" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Fetcher Workers</text>
                    <text x="530" y="98" textAnchor="middle" fill="#94a3b8" fontSize="10">Async HTTP Clients (N=100+)</text>

                    {/* DNS Resolver - above fetchers */}
                    <rect x="460" y="150" width="140" height="45" rx="8" fill="#1a2332" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="530" y="178" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="600">DNS Resolver + Cache</text>
                    <line x1="530" y1="120" x2="530" y2="150" stroke="#475569" strokeWidth="1.5" strokeDasharray="4" />

                    {/* Robots.txt Cache - to the right */}
                    <rect x="680" y="55" width="140" height="60" rx="8" fill="#1a2332" stroke="#f43f5e" strokeWidth="1.5" />
                    <text x="750" y="78" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="600">Robots.txt Cache</text>
                    <text x="750" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis - per domain rules</text>
                    <line x1="610" y1="75" x2="680" y2="75" stroke="#475569" strokeWidth="1.5" strokeDasharray="4" />

                    {/* Arrow: Fetchers -> Kafka (fetched pages) */}
                    <line x1="530" y1="120" x2="530" y2="220" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="545" y="175" fill="#64748b" fontSize="9">Raw HTML</text>

                    {/* Kafka - fetched pages */}
                    <rect x="440" y="220" width="180" height="50" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="2" />
                    <text x="530" y="250" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="600">Kafka - Fetched Pages Queue</text>

                    {/* Arrow: Kafka -> Parser */}
                    <line x1="530" y1="270" x2="530" y2="310" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Parser */}
                    <rect x="440" y="310" width="180" height="60" rx="8" fill="#1e3a5f" stroke="#10b981" strokeWidth="2" />
                    <text x="530" y="335" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">HTML Parser</text>
                    <text x="530" y="355" textAnchor="middle" fill="#94a3b8" fontSize="10">Content Extraction + Link Discovery</text>

                    {/* Two outputs from Parser */}
                    {/* Left: Content Store */}
                    <line x1="440" y1="350" x2="280" y2="350" stroke="#475569" strokeWidth="2" />
                    <line x1="280" y1="350" x2="280" y2="410" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="350" y="343" fill="#64748b" fontSize="9">Parsed Content</text>

                    {/* Content Store (S3) */}
                    <rect x="200" y="410" width="160" height="55" rx="8" fill="#1a2332" stroke="#f59e0b" strokeWidth="2" />
                    <text x="280" y="433" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Content Store (S3)</text>
                    <text x="280" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Compressed HTML + Metadata</text>

                    {/* Right: URL Extractor */}
                    <line x1="620" y1="350" x2="750" y2="350" stroke="#475569" strokeWidth="2" />
                    <line x1="750" y1="350" x2="750" y2="410" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="680" y="343" fill="#64748b" fontSize="9">Extracted Links</text>

                    {/* URL Extractor + Normalizer */}
                    <rect x="660" y="410" width="180" height="55" rx="8" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="750" y="433" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="600">URL Normalizer</text>
                    <text x="750" y="453" textAnchor="middle" fill="#94a3b8" fontSize="10">Canonicalize + Clean URLs</text>

                    {/* Arrow: Normalizer -> Dedup */}
                    <line x1="750" y1="465" x2="750" y2="510" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Dedup Filter */}
                    <rect x="650" y="510" width="200" height="60" rx="8" fill="#1e3a5f" stroke="#ef4444" strokeWidth="2" />
                    <text x="750" y="535" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">Dedup Filter</text>
                    <text x="750" y="555" textAnchor="middle" fill="#94a3b8" fontSize="10">Bloom Filter + Content SimHash</text>

                    {/* Arrow: Dedup -> back to Frontier */}
                    <line x1="650" y1="545" x2="310" y2="545" stroke="#475569" strokeWidth="2" />
                    <line x1="310" y1="545" x2="310" y2="120" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="470" y="560" textAnchor="middle" fill="#64748b" fontSize="9">New (unseen) URLs fed back to Frontier</text>

                    {/* Content Fingerprint Store */}
                    <rect x="660" y="600" width="180" height="50" rx="8" fill="#1a2332" stroke="#64748b" strokeWidth="1.5" />
                    <text x="750" y="622" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Fingerprint Store</text>
                    <text x="750" y="638" textAnchor="middle" fill="#64748b" fontSize="9">Cassandra - SimHash index</text>
                    <line x1="750" y1="570" x2="750" y2="600" stroke="#475569" strokeWidth="1.5" strokeDasharray="4" />

                    {/* Metadata Store */}
                    <rect x="40" y="410" width="130" height="55" rx="8" fill="#1a2332" stroke="#64748b" strokeWidth="1.5" />
                    <text x="105" y="433" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Crawl Metadata</text>
                    <text x="105" y="453" textAnchor="middle" fill="#64748b" fontSize="9">PostgreSQL</text>
                    <line x1="200" y1="440" x2="170" y2="440" stroke="#475569" strokeWidth="1.5" strokeDasharray="4" />

                    {/* Monitoring */}
                    <rect x="40" y="510" width="130" height="55" rx="8" fill="#1a2332" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="105" y="533" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="105" y="553" textAnchor="middle" fill="#64748b" fontSize="9">Prometheus + Grafana</text>

                    {/* To Indexing Pipeline label */}
                    <rect x="180" y="490" width="200" height="40" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4" />
                    <text x="280" y="515" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">To Indexing Pipeline (Downstream)</text>

                    {/* Legend */}
                    <rect x="40" y="620" width="15" height="15" rx="3" fill="#1e3a5f" stroke="#10b981" strokeWidth="1.5" />
                    <text x="62" y="633" fill="#94a3b8" fontSize="10">Processing Stage</text>
                    <rect x="180" y="620" width="15" height="15" rx="3" fill="#1a2332" stroke="#64748b" strokeWidth="1.5" />
                    <text x="202" y="633" fill="#94a3b8" fontSize="10">Data Store</text>
                    <line x1="330" y1="627" x2="370" y2="627" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <text x="378" y="631" fill="#94a3b8" fontSize="10">Data Flow</text>
                    <line x1="460" y1="627" x2="500" y2="627" stroke="#475569" strokeWidth="1.5" strokeDasharray="4" />
                    <text x="508" y="631" fill="#94a3b8" fontSize="10">Lookup/Cache</text>

                    {/* Arrowhead marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Pipeline Stage-by-Stage Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Seed URLs (Entry Point)',
                      desc: 'A curated list of high-quality starting URLs (top 10K websites by traffic). These are the roots of our BFS traversal. The seed list is small (~10K URLs) but critically important — it determines the initial crawl frontier and the first pages we discover. Seeds are typically home pages of major domains: news sites, Wikipedia, government portals.',
                    },
                    {
                      title: 'URL Frontier (Scheduling Engine)',
                      desc: 'The brain of the crawler. Manages billions of URLs with two layers: a front queue that prioritizes URLs by importance (PageRank estimate, freshness score), and a back queue that enforces per-domain politeness (one request per crawl-delay interval per domain). Implemented as a distributed system across multiple nodes, partitioned by domain hash.',
                    },
                    {
                      title: 'Fetcher Workers (Network I/O Layer)',
                      desc: 'Async HTTP clients that download page content. Each worker handles 100+ concurrent connections using epoll/kqueue. Workers check robots.txt before each fetch (from Redis cache), respect crawl-delay directives, handle redirects (up to 5 hops), timeouts (30s max), and HTTP status codes (retry 5xx, skip 4xx). Workers run on 100+ machines, partitioned by domain.',
                    },
                    {
                      title: 'HTML Parser (Content Extraction)',
                      desc: 'Parses raw HTML to extract two things: (1) useful content (title, body text, metadata) for downstream indexing, and (2) hyperlinks for further crawling. Uses a fault-tolerant HTML parser (like jsoup or lxml) that handles malformed HTML gracefully. Also extracts page metadata: language, encoding, canonical URL, last-modified header.',
                    },
                    {
                      title: 'Content Store (S3) + URL Normalizer',
                      desc: 'Parsed content is compressed (gzip, 5:1 ratio) and stored in S3 with a content-addressed key (SHA-256 hash). Extracted URLs are normalized: lowercase hostname, remove fragments, sort query parameters, resolve relative URLs, remove tracking parameters (utm_source, etc.). Normalization reduces the URL space by 30-40%.',
                    },
                    {
                      title: 'Dedup Filter (Efficiency Guard)',
                      desc: 'Two-layer deduplication: (1) URL-level Bloom filter catches exact URL matches with 18GB of memory, and (2) content-level SimHash fingerprinting detects near-duplicate content across different URLs. Only truly new, unique URLs pass through to the frontier. This prevents the crawler from wasting bandwidth re-fetching content it already has.',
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

          {/* ============ URL FRONTIER & PRIORITY QUEUE ============ */}
          <section id="url-frontier">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📰</span>
                  URL Frontier and Priority Queue
                </h2>
                <p>
                  The URL frontier is the most complex component of the web crawler. It is not a simple
                  queue — it is a sophisticated scheduling engine that balances three competing goals:
                  <strong> priority</strong> (crawl important pages first), <strong>politeness</strong> (never
                  overwhelm a single server), and <strong>freshness</strong> (re-crawl pages before they go stale).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Two-Layer Queue Architecture
                </h3>
                <p>
                  The frontier uses a two-layer design inspired by the Mercator crawler (Heydon and Najork, 1999):
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Purpose</th>
                        <th>Structure</th>
                        <th>Size</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Front Queues (Priority)</td>
                        <td>Ensure high-priority URLs are dequeued first</td>
                        <td>F priority levels, each a FIFO queue. Level 0 is highest priority.</td>
                        <td>F = 256 queues</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Back Queues (Politeness)</td>
                        <td>Ensure only one URL per domain is fetched at a time with proper delay</td>
                        <td>B queues, each mapped to exactly one domain. One domain per queue.</td>
                        <td>B = number of active domains</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Priority Scoring: How URLs Are Ranked
                </h3>
                <p>
                  When a new URL is discovered, a priority score is computed based on multiple signals:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domain Authority</td>
                        <td>High</td>
                        <td>Pages from high-authority domains (wikipedia.org, nytimes.com) are more likely to contain valuable content. Estimated from historical PageRank data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Link Depth</td>
                        <td>High</td>
                        <td>Pages closer to the homepage (fewer clicks from root) are typically more important. A page at depth 1 (linked from homepage) is prioritized over depth 5.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Change Frequency</td>
                        <td>Medium</td>
                        <td>Pages that change frequently (news homepages) need re-crawling more often. Estimated from past crawl history: if a page changed 90% of the time we re-crawled it, it gets higher priority.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Type</td>
                        <td>Medium</td>
                        <td>HTML pages are prioritized over PDFs, images, or binary files. The URL path often hints at content type: /article/ vs /images/ vs /download/.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Freshness Age</td>
                        <td>Medium</td>
                        <td>URLs not crawled in a long time get a priority boost. Prevents starvation of low-priority but still-relevant pages.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Politeness Back Queue: Per-Domain Rate Limiting
                </h3>
                <p>
                  The back queue is where politeness is enforced. Each back queue maps to exactly one domain
                  and maintains a <strong>heap-ordered timestamp</strong> indicating the earliest time the domain
                  can be crawled again. The dequeue operation works as follows:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function dequeueNextURL():
    // 1. Select a front queue using weighted random (bias toward high priority)
    frontQueue = selectFrontQueue()

    // 2. Dequeue a URL from the front queue
    url = frontQueue.dequeue()

    // 3. Find or create the back queue for this URL's domain
    domain = extractDomain(url)
    backQueue = getOrCreateBackQueue(domain)

    // 4. Check if the domain is ready (politeness timer expired)
    if backQueue.nextAllowedTime > now():
        // Domain not ready. Re-enqueue URL and try another.
        backQueue.enqueue(url)
        return dequeueNextURL()  // Try another front queue

    // 5. Fetch the URL, then update the back queue timer
    backQueue.nextAllowedTime = now() + domain.crawlDelay
    return url`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why a Min-Heap for Back Queues?</strong>
                    <br />
                    With millions of domains, we cannot scan all back queues to find which domain is ready.
                    Instead, we maintain a min-heap ordered by <code>nextAllowedTime</code>. The root of the heap
                    always contains the domain that can be crawled soonest. Peeking is O(1), and re-inserting
                    after a crawl is O(log N). At 10M domains, that is only ~23 heap operations — trivial.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Re-Crawl Scheduling: Keeping Content Fresh
                </h3>
                <p>
                  Not all pages need the same re-crawl frequency. We use an adaptive strategy based on
                  observed change rates:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Page Category</th>
                        <th>Re-Crawl Interval</th>
                        <th>Example</th>
                        <th>Why This Interval</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Breaking News Homepages</td>
                        <td><code>5-15 minutes</code></td>
                        <td>cnn.com, bbc.com front page</td>
                        <td>Content changes multiple times per hour. Stale index means users see outdated results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active Blogs / Forums</td>
                        <td><code>1-6 hours</code></td>
                        <td>Reddit threads, Medium articles</td>
                        <td>New comments and edits appear within hours. Balances freshness against crawl budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static Reference Pages</td>
                        <td><code>7-30 days</code></td>
                        <td>Wikipedia, documentation sites</td>
                        <td>Content changes infrequently. Re-crawling daily would waste bandwidth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archived / Dead Pages</td>
                        <td><code>30-90 days</code></td>
                        <td>Old blog posts, discontinued products</td>
                        <td>Rarely change. Periodic checks to detect if pages go offline (404).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Adaptive Re-Crawl Heuristic</strong>
                    <br />
                    We track a <code>changeRate</code> per URL. Each time we re-crawl a page, we compare
                    the new content hash to the stored hash. If it changed, we halve the re-crawl interval
                    (crawl more often). If it did not change, we double the interval (crawl less often),
                    up to a maximum of 90 days. This exponential backoff converges to each page's natural
                    change frequency without manual configuration.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DNS RESOLUTION & CONNECTION MANAGEMENT ============ */}
          <section id="dns-resolution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  DNS Resolution and Connection Management
                </h2>
                <p>
                  DNS resolution is the hidden bottleneck of web crawling. Every page fetch starts with
                  a DNS lookup to resolve the domain name to an IP address. At 11.5K pages/second, DNS
                  lookups become a critical path that can throttle the entire crawler if not optimized.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The DNS Bottleneck: Why It Matters
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>DNS Scenario</th>
                        <th>Latency</th>
                        <th>Impact at Scale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Cache Hit</td>
                        <td><code>0.1ms</code></td>
                        <td>Negligible. This is the target for 90%+ of lookups.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local Resolver Cache Hit</td>
                        <td><code>1-5ms</code></td>
                        <td>Acceptable. ISP or corporate DNS resolver has the record cached.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Recursive Resolution</td>
                        <td><code>50-200ms</code></td>
                        <td>At 11.5K/s, 200ms means 2,300 concurrent DNS queries in flight. Public DNS servers will throttle us.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DNS Failure / Timeout</td>
                        <td><code>2-5s</code></td>
                        <td>Blocks a fetcher thread for seconds. At 1% failure rate, 115 fetchers stuck at any given time.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Level DNS Cache Architecture
                </h3>
                <p>
                  We implement a three-tier DNS caching strategy to minimize external lookups:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'L1: In-Process Cache (Per Worker)',
                      desc: 'Each fetcher worker maintains a local LRU cache of 100K entries in memory. Lookups are O(1) with zero network overhead. TTL respects the DNS record\'s TTL but with a minimum of 5 minutes. This catches repeated lookups for the same domain within a worker\'s crawl session. Hit rate: ~70%.',
                    },
                    {
                      title: 'L2: Shared Redis DNS Cache',
                      desc: 'A centralized Redis cluster stores DNS records shared across all workers. At 10M domains x 100 bytes per record, this is ~1GB of RAM — trivial for Redis. When L1 misses, the worker checks Redis (sub-millisecond). Hit rate: ~25% of remaining lookups. Combined L1+L2 hit rate: ~92%.',
                    },
                    {
                      title: 'L3: Dedicated DNS Resolvers',
                      desc: 'For the 8% of lookups that miss both caches, we run dedicated DNS resolver instances (Unbound or PowerDNS Recursor). These provide fast recursive resolution without relying on external DNS services that might throttle us. We run 5-10 resolvers for redundancy and load balancing.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  HTTP Connection Pooling
                </h3>
                <p>
                  Establishing a new TCP connection (3-way handshake) plus TLS negotiation adds 100-300ms
                  of overhead per request. At our scale, this overhead is unacceptable. We use connection
                  pooling with the following strategy:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Per-domain connection pools:</strong> Each crawler worker maintains a pool of up to 6
                    keep-alive connections per domain. When a fetcher needs to crawl a URL, it borrows a
                    pre-established connection from the pool rather than creating a new one.
                  </li>
                  <li>
                    <strong>Connection reuse with HTTP/1.1 Keep-Alive:</strong> After fetching a page, the TCP
                    connection stays open for reuse. Since our politeness constraints mean we crawl the same
                    domain again within seconds, the connection is still warm when we need it.
                  </li>
                  <li>
                    <strong>Idle connection timeout:</strong> Connections idle for more than 30 seconds are closed
                    to free resources. This prevents accumulating thousands of idle connections to domains we
                    have finished crawling for now.
                  </li>
                  <li>
                    <strong>HTTP/2 multiplexing:</strong> For domains that support HTTP/2, we use a single
                    connection with multiplexed streams. This reduces connection overhead to near-zero for
                    high-volume domains and reduces the load on the target server.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Connection Pool Sizing Math</strong>
                    <br />
                    At 11.5K pages/second across ~5M active domains, the average crawl rate per domain is
                    ~0.002 pages/second (one page every 8 minutes). Most domains need only 1 connection in the
                    pool. The top 1% of domains (50K domains) account for 50% of crawl volume and need 4-6
                    connections each. Total pool size: ~5M + (50K x 5) = ~5.25M connections across all workers.
                    Distributed across 100 machines, that is ~52K connections per machine — well within
                    Linux's default file descriptor limits.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTENT EXTRACTION & PARSING ============ */}
          <section id="content-extraction">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Content Extraction and Parsing
                </h2>
                <p>
                  The parser is the bridge between raw HTML and structured data. It must handle the
                  messy reality of the web: malformed HTML, different character encodings, JavaScript-rendered
                  content, and adversarial SEO spam. The parser has two outputs: extracted content (for
                  the indexing pipeline) and discovered URLs (for the frontier).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  HTML Parsing Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Character Encoding Detection',
                      desc: 'The raw byte stream must be decoded into text. We check (in order): HTTP Content-Type header charset, HTML meta charset tag, BOM (Byte Order Mark), and finally use chardet/ICU library for heuristic detection. Getting encoding wrong means garbled text — a common crawler bug that corrupts content in non-English languages.',
                    },
                    {
                      title: 'DOM Construction',
                      desc: 'Parse HTML into a DOM tree using a fault-tolerant parser (jsoup, lxml, or html5lib). These parsers follow the HTML5 specification\'s error recovery rules — they can handle unclosed tags, nested tables, and other malformed markup that strict XML parsers would reject. About 30% of web pages have HTML errors.',
                    },
                    {
                      title: 'Link Extraction',
                      desc: 'Extract URLs from anchor tags (href), image tags (src), script tags (src), CSS imports, meta refresh tags, and iframe sources. Resolve relative URLs against the page\'s base URL. A single page can contain 50-200 outgoing links. At 11.5K pages/second, we discover up to 2.3M new URLs per second.',
                    },
                    {
                      title: 'URL Normalization',
                      desc: 'Normalize extracted URLs: lowercase the hostname, remove default ports (80/443), remove fragment identifiers (#section), sort query parameters alphabetically, remove common tracking parameters (utm_source, fbclid, etc.), resolve path traversals (/../). This step reduces the discovered URL space by 30-40%, preventing duplicate crawls of effectively identical URLs.',
                    },
                    {
                      title: 'Content Extraction',
                      desc: 'Extract the main content body, stripping navigation, sidebars, footers, and boilerplate. Algorithms like Readability or Boilerpipe use text-to-tag ratio heuristics to identify the main content block. Also extract structured metadata: title, description, Open Graph tags, Schema.org markup, and canonical URL.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  URL Normalization Rules
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Examples</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`BEFORE NORMALIZATION              →  AFTER NORMALIZATION
─────────────────────────────────────────────────────────────────
HTTP://WWW.Example.COM/Path       →  https://www.example.com/path
example.com/page?b=2&a=1          →  https://example.com/page?a=1&b=2
example.com/page#section          →  https://example.com/page
example.com/a/../b/./c            →  https://example.com/b/c
example.com/page?utm_source=tw    →  https://example.com/page
example.com:443/page              →  https://example.com/page
example.com/page/                 →  https://example.com/page
example.com/page?                 →  https://example.com/page`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Handling JavaScript-Rendered Content
                </h3>
                <p>
                  An increasing number of websites render content using JavaScript (SPAs built with React,
                  Angular, Vue). A traditional crawler that only parses the initial HTML will miss content
                  and links that are rendered client-side. There are three approaches:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static HTML Only</td>
                        <td>Fast, cheap, 1000+ pages/s per machine</td>
                        <td>Misses JS-rendered content (~15% of web)</td>
                        <td>Default for most pages. Good enough for 85% of the web.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Headless Browser (Puppeteer/Playwright)</td>
                        <td>Full JS rendering, sees exactly what users see</td>
                        <td>10-100x slower (2-5s per page), 10x more memory per worker</td>
                        <td>High-value JS-heavy sites (SPA news sites, e-commerce). Selective rendering.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-rendering Service Detection</td>
                        <td>Uses sites' own server-side rendering when available</td>
                        <td>Not all sites support it. Requires detection logic.</td>
                        <td>Sites that serve pre-rendered HTML to crawlers via dynamic rendering.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Spider Traps</strong>
                    <br />
                    Malicious or poorly-designed websites can create infinite URL spaces: calendar pages
                    that link to the next day forever, session IDs in URLs creating infinite unique URLs,
                    or intentional "spider traps" designed to waste crawler resources. Defenses include:
                    URL length limits (2048 chars), maximum depth per domain (15 levels), per-domain page
                    count caps (500K pages), and pattern detection (if URLs follow a repeating structure,
                    stop crawling that pattern).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DUPLICATE DETECTION ============ */}
          <section id="duplicate-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔎</span>
                  Duplicate Detection
                </h2>
                <p>
                  Duplicate detection is critical for crawler efficiency. Without it, the crawler wastes
                  bandwidth, storage, and compute on content it has already processed. The web is full of
                  duplication: 29% of web content is near-duplicate (Broder et al., 1997), and the same
                  page often exists at dozens of different URLs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Layer 1: URL-Level Deduplication with Bloom Filters
                </h3>
                <p>
                  Before adding a discovered URL to the frontier, we check if we have already seen it.
                  With 15B+ URLs in our history, a simple hash set would require ~1.5TB of memory. Instead,
                  we use a <strong>Bloom filter</strong> — a probabilistic data structure that trades a small
                  false positive rate for massive memory savings.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bloom Filter Config</th>
                        <th>Value</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Expected Items (n)</td>
                        <td><code>15 billion</code></td>
                        <td>Total unique URLs we expect to encounter over the crawl lifecycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>False Positive Rate (p)</td>
                        <td><code>1% (0.01)</code></td>
                        <td>1 in 100 new URLs is falsely flagged as "already seen." At 2.3M new URLs/second, we lose ~23K URLs/second. These are rediscovered through other link paths.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bits per Element</td>
                        <td><code>~9.6 bits</code></td>
                        <td>Formula: -ln(p) / (ln(2))^2 = 9.6 bits per element for 1% FP rate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Memory</td>
                        <td><code>~18 GB</code></td>
                        <td>15B x 9.6 bits / 8 = 18GB. Fits on a single machine with 32GB RAM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash Functions (k)</td>
                        <td><code>7</code></td>
                        <td>Optimal k = (m/n) x ln(2) = (18GB / 15B) x 0.693 = 6.6, rounded to 7.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Bloom Filter Limitation: No Deletion</strong>
                    <br />
                    Standard Bloom filters do not support deletion. If a URL was crawled and later removed from
                    the web, we cannot remove it from the filter. Over years, this accumulates false positives.
                    Solution: periodically rebuild the Bloom filter from the authoritative URL database (stored
                    in <TechTooltip techId="cassandra">Cassandra</TechTooltip>), or use a Counting Bloom Filter
                    that supports deletion at the cost of 4x more memory (72GB instead of 18GB).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Layer 2: Content-Level Dedup with SimHash
                </h3>
                <p>
                  URL dedup catches exact URL matches, but the same content at different URLs is invisible
                  to it. Content fingerprinting solves this by computing a hash of the page content itself.
                  We use <strong>SimHash</strong> (Charikar, 2002) — a locality-sensitive hashing technique
                  that produces similar hashes for similar content.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Detects</th>
                        <th>Speed</th>
                        <th>Accuracy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact Hash (SHA-256)</td>
                        <td>Byte-identical pages only</td>
                        <td>Very fast — O(1) lookup</td>
                        <td>Perfect for exact matches. Misses near-duplicates entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SimHash (64-bit)</td>
                        <td>Near-duplicate pages (different ads, timestamps, but same core content)</td>
                        <td>Fast — O(1) per comparison with Hamming distance</td>
                        <td>Detects pages with up to ~10% content difference. Hamming distance threshold of 3 bits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MinHash + LSH</td>
                        <td>Similar documents (overlapping content, different structure)</td>
                        <td>Moderate — requires multiple hash comparisons</td>
                        <td>More accurate for partial overlap. Used when SimHash is ambiguous.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  SimHash: How It Works
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function computeSimHash(document):
    // 1. Tokenize document into features (e.g., word n-grams)
    features = extractNGrams(document, n=3)  // "the quick brown" → 3-grams

    // 2. Initialize 64-dimensional vector V to zeros
    V = [0] * 64

    // 3. For each feature, compute a standard 64-bit hash
    for feature in features:
        hash = murmurhash64(feature)
        for i in 0..63:
            if hash[i] == 1:
                V[i] += 1   // Bit is 1: increment
            else:
                V[i] -= 1   // Bit is 0: decrement

    // 4. Convert vector to binary: positive → 1, negative → 0
    simhash = 0
    for i in 0..63:
        if V[i] > 0:
            simhash |= (1 << i)

    return simhash  // 64-bit fingerprint

// Two documents are near-duplicates if:
// hammingDistance(simhash_A, simhash_B) <= 3`}</pre>
                  </div>
                </div>

                <p style={{ marginTop: 16 }}>
                  SimHash fingerprints are stored in{' '}
                  <TechTooltip techId="cassandra">Cassandra</TechTooltip> indexed by the fingerprint value.
                  When a new page is crawled, its SimHash is computed and compared against existing fingerprints.
                  If the Hamming distance to any stored fingerprint is 3 or less (out of 64 bits), the page is
                  flagged as a near-duplicate. At 15B pages, the fingerprint index is ~120GB (15B x 8 bytes)
                  — easily manageable in a Cassandra cluster.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>False Positive Rate for SimHash</strong>
                    <br />
                    With a Hamming distance threshold of 3 on 64-bit hashes, the probability of two random
                    (unrelated) documents colliding is approximately{' '}
                    <code>C(64,0) + C(64,1) + C(64,2) + C(64,3) / 2^64 = 0.0023%</code>. At 15B documents,
                    this means roughly 345K false duplicate detections — a 0.0023% error rate that is
                    negligible at scale.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DISTRIBUTED CRAWLING ARCHITECTURE ============ */}
          <section id="distributed-crawling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Distributed Crawling Architecture
                </h2>
                <p>
                  A single machine cannot achieve our target of 1B pages/day. We need a distributed
                  architecture where hundreds of machines work in concert. The key challenges are:
                  partitioning URLs across nodes without conflicts, handling node failures gracefully,
                  and maintaining global politeness guarantees.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  URL Partitioning Strategy
                </h3>
                <p>
                  URLs are partitioned across crawler nodes by <strong>domain name hash</strong>. All URLs
                  for a given domain are assigned to the same node. This is critical for politeness: if
                  two nodes could crawl the same domain simultaneously, they might exceed the domain's
                  rate limit, effectively DDoS-ing the server.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Partitioning Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function assignURLToNode(url, crawlerNodes):
    domain = extractDomain(url)
    // Consistent hash ring maps domain to a node
    nodeId = consistentHash(domain, crawlerNodes)
    return nodeId

// Example:
// "nytimes.com" → hash → Node 7
// "bbc.com"     → hash → Node 23
// "cnn.com"     → hash → Node 7  (same node as nytimes — fine, different domains)

// All pages from nytimes.com go to Node 7.
// Node 7 manages the politeness timer for nytimes.com.
// No other node will crawl nytimes.com pages.`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Consistent Hashing for Node Assignment
                </h3>
                <p>
                  We use consistent hashing (with virtual nodes) to assign domains to crawler nodes.
                  This provides two critical properties:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Minimal redistribution on scaling:</strong> When a node is added or removed,
                    only ~1/N of domains are reassigned (where N is the number of nodes). With simple
                    modulo hashing, adding a node would reassign almost all domains — forcing a massive
                    re-transfer of frontier state.
                  </li>
                  <li>
                    <strong>Load balancing with virtual nodes:</strong> Each physical node owns 150+ virtual
                    positions on the hash ring. This smooths out the distribution so no node gets stuck
                    with disproportionately large domains. Without virtual nodes, one node might get
                    assigned google.com, youtube.com, and facebook.com — an impossibly heavy load.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Coordination with <TechTooltip techId="kafka">Kafka</TechTooltip>
                </h3>
                <p>
                  The distributed crawler uses Kafka as its coordination backbone:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Kafka Topic</th>
                        <th>Purpose</th>
                        <th>Partitioning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>discovered-urls</code></td>
                        <td>Newly discovered URLs from parsers, awaiting dedup and frontier insertion</td>
                        <td>Partitioned by domain hash (ensures same domain goes to same consumer)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>fetched-pages</code></td>
                        <td>Raw HTML from fetchers, awaiting parsing</td>
                        <td>Round-robin (any parser can handle any page)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>parsed-content</code></td>
                        <td>Extracted content awaiting storage and fingerprinting</td>
                        <td>Round-robin to content storage workers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>crawl-commands</code></td>
                        <td>Administrative commands: pause domain, adjust priority, force re-crawl</td>
                        <td>Broadcast to all nodes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Fault Tolerance and Recovery
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '💀',
                      title: 'Node Failure',
                      desc: 'When a crawler node dies, its domains are reassigned to neighboring nodes on the hash ring. The new node loads the failed node\'s frontier state from Cassandra (persistent backup). In-flight URLs that were being fetched are re-enqueued. Total recovery time: 30-60 seconds.',
                    },
                    {
                      icon: '📡',
                      title: 'Network Partition',
                      desc: 'If a node is partitioned from Kafka but can still reach the internet, it continues crawling its assigned domains using its local frontier. When the partition heals, it reconciles state. We prefer availability over consistency — it is better to have a slightly inconsistent frontier than to stop crawling.',
                    },
                    {
                      icon: '📈',
                      title: 'Scaling Up',
                      desc: 'Adding a new node is seamless: it registers on the hash ring, receives ~1/N of domains from its neighbors, loads their frontier state from Cassandra, and starts crawling. No global coordination lock is needed — consistent hashing makes this a local operation.',
                    },
                    {
                      icon: '💾',
                      title: 'Checkpoint and Resume',
                      desc: 'Each node periodically checkpoints its frontier state (URL queue contents, domain timers) to Cassandra. If the entire cluster restarts, each node loads its checkpoint and resumes from the last saved state. Maximum data loss: the URLs discovered since the last checkpoint (typically 1-5 minutes).',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cluster Sizing</strong>
                    <br />
                    Target: 1B pages/day = ~11,574 pages/second. Each crawler node handles ~200 pages/second
                    (limited by network I/O, not CPU). We need <strong>60 crawler nodes</strong> for steady-state
                    throughput. Add 40% headroom for burst traffic and failures: <strong>~85-100 crawler nodes</strong>.
                    Parser nodes: at 500 pages/second (CPU-bound), we need ~24 parsers. Total cluster:
                    approximately 130 machines, each with 16 cores, 32GB RAM, 10GbE network.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ROBOTS.TXT & POLITENESS POLICIES ============ */}
          <section id="robots-politeness">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Robots.txt and Politeness Policies
                </h2>
                <p>
                  Politeness is not optional — it is a hard constraint. A crawler that ignores robots.txt or
                  overwhelms web servers will be IP-banned, blacklisted, and potentially face legal action.
                  More importantly, aggressive crawling degrades the experience for human users of the
                  target websites. Politeness is both an ethical obligation and a practical necessity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Robots.txt: The Web's Access Control
                </h3>
                <p>
                  The Robots Exclusion Protocol (robots.txt) is a file hosted at the root of every domain
                  that specifies which URLs a crawler is allowed or forbidden to access. It can also specify
                  a <code>Crawl-delay</code> directive that tells the crawler how many seconds to wait between
                  requests to that domain.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Example robots.txt</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# robots.txt for example.com
User-agent: *
Disallow: /admin/
Disallow: /private/
Disallow: /search?*
Crawl-delay: 2

User-agent: Googlebot
Allow: /search?
Disallow: /admin/
Crawl-delay: 1

Sitemap: https://example.com/sitemap.xml`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Robots.txt Caching Strategy
                </h3>
                <p>
                  We cannot fetch robots.txt before every page request — that would double our HTTP traffic.
                  Instead, we cache robots.txt per domain in{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> with the following policy:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Cache TTL</th>
                        <th>Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Robots.txt found (200 OK)</td>
                        <td><code>24 hours</code></td>
                        <td>Parse and cache the rules. Re-fetch after TTL expires.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Robots.txt not found (404)</td>
                        <td><code>24 hours</code></td>
                        <td>Cache "no restrictions." Crawl all pages freely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server error (5xx)</td>
                        <td><code>1 hour</code></td>
                        <td>Assume restricted. Do not crawl any pages from this domain until we can fetch robots.txt.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fetch timeout</td>
                        <td><code>1 hour</code></td>
                        <td>Same as server error. Conservative approach — if we cannot confirm permission, do not crawl.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Per-Domain Rate Limiting
                </h3>
                <p>
                  Beyond robots.txt's Crawl-delay directive, we enforce our own politeness rules to be
                  a good citizen of the web:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Default crawl delay: 1 second per domain.</strong> If robots.txt specifies no
                    Crawl-delay, we default to 1 request per second per domain. This is conservative but safe.
                    Most websites can handle 1 req/s from a single crawler without impact.
                  </li>
                  <li>
                    <strong>Respect Crawl-delay directive.</strong> If robots.txt says{' '}
                    <code>Crawl-delay: 10</code>, we wait 10 seconds between requests. Some large sites
                    specify aggressive delays (30-60 seconds) to protect their servers.
                  </li>
                  <li>
                    <strong>Adaptive throttling based on response times.</strong> If a server starts responding
                    slowly (latency increases by 3x from baseline), we automatically double our crawl delay
                    for that domain. If the server returns 429 (Too Many Requests) or 503 (Service Unavailable),
                    we back off exponentially: 2s, 4s, 8s, 16s, up to 5 minutes.
                  </li>
                  <li>
                    <strong>IP-based rate limiting for shared hosting.</strong> Many small websites share the
                    same IP address (shared hosting). We limit total requests to any single IP to 10/second,
                    regardless of how many different domains map to that IP. This prevents overwhelming
                    shared servers even when politeness per-domain is respected.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Politeness Budget Calculation
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Impact on Crawl Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active domains in frontier</td>
                        <td><code>5 million</code></td>
                        <td>With 5M domains and 1s delay each, max theoretical rate = 5M pages/s. Not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average pages per domain</td>
                        <td><code>~200</code></td>
                        <td>1B pages / 5M domains = 200 pages per domain per day at 1 page/s = 3.3 minutes of crawling per domain per day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domains with Crawl-delay &gt; 5s</td>
                        <td><code>~2%</code></td>
                        <td>100K domains with long delays. These contribute only ~20K pages/day total. Not significant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domains disallowing all crawling</td>
                        <td><code>~5%</code></td>
                        <td>250K domains with "Disallow: /" for our user-agent. These pages are skipped entirely.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Legal and Ethical Considerations</strong>
                    <br />
                    While robots.txt is technically advisory (not legally binding in all jurisdictions),
                    ignoring it can result in: IP bans from major hosting providers, cease-and-desist
                    letters, DMCA takedown notices, and in some cases, lawsuits under the Computer Fraud
                    and Abuse Act (CFAA). Major search engines like Google strictly respect robots.txt.
                    A responsible crawler must do the same.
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
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in our web crawler and how we address each one.
                  Interviewers often ask: "What would fail first if you doubled the crawl rate?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DNS Resolution Saturation</td>
                        <td>Local DNS resolvers overwhelmed at 11.5K lookups/s during cache-miss storms</td>
                        <td>Multi-tier DNS cache (L1 in-process + L2 Redis + L3 dedicated resolvers). Pre-warm cache with top 1M domains on startup.</td>
                        <td>Fetcher threads block waiting for DNS. Crawl rate drops to 10% of target.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bloom Filter Memory Pressure</td>
                        <td>As URL count approaches 15B, Bloom filter FP rate increases beyond configured threshold</td>
                        <td>Partitioned Bloom filters across multiple machines. Periodic rebuild from Cassandra ground truth. Counting Bloom filter for deletion support.</td>
                        <td>False positive rate exceeds 5%. Crawler misses 5% of new pages, creating index gaps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Domain Imbalance</td>
                        <td>Some domains (wikipedia.org, amazon.com) have millions of pages. The node assigned to these domains is overloaded.</td>
                        <td>Split large domains across multiple sub-partitions (hash by domain + path prefix). Allow hot domains to span 2-3 nodes with coordinated politeness via Redis.</td>
                        <td>One node at 100% utilization while others are idle. Effective crawl rate reduced.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Parsers cannot keep up with fetchers during burst periods. discovered-urls topic grows unbounded.</td>
                        <td>Auto-scale parser instances. Increase Kafka partition count for parallelism. Set retention to 7 days — no data loss even with lag.</td>
                        <td>URL discovery delayed by hours. Newly discovered pages are not crawled for hours, hurting freshness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Write Throughput</td>
                        <td>S3 PUT rate limits (3,500/s per prefix) hit during sustained high-throughput crawling</td>
                        <td>Randomized key prefixes (hash-based, not sequential). Distribute writes across S3 partitions automatically. Buffer writes in local SSD before batching to S3.</td>
                        <td>Content storage fails. Fetched pages are lost or must be re-fetched later.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spider Trap Exhaustion</td>
                        <td>Malicious sites create infinite URL spaces that consume frontier capacity</td>
                        <td>Per-domain URL cap (500K). URL depth limit (15 levels). Pattern detection for repeating URL structures. Blacklist known trap domains.</td>
                        <td>Frontier fills with millions of trap URLs, starving legitimate domains of crawl budget.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is hot domain imbalance — one node getting stuck with
                    wikipedia.org's 60M pages. Here is how I would mitigate it..." This instantly signals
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bloom filter for URL dedup</td>
                        <td>18GB instead of 1.5TB memory. O(1) lookups at 575K/s.</td>
                        <td>1% false positive rate — we miss ~1% of new URLs</td>
                        <td>Missed URLs are rediscovered through other link paths. The 100x memory savings enables single-machine dedup instead of a distributed hash table.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domain-based partitioning</td>
                        <td>Guaranteed politeness — one node owns each domain. No distributed locking needed.</td>
                        <td>Hot domains create load imbalance. Large domains bottleneck one node.</td>
                        <td>99% of domains are small enough for single-node handling. The top 1% can be sub-partitioned. Politeness violations are worse than load imbalance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BFS over DFS traversal</td>
                        <td>Discovers high-quality pages first (pages linked from many sites). Better for search engine freshness.</td>
                        <td>Slower to fully index deep site structures. Some niche pages not found for days.</td>
                        <td>Search users care about popular pages. A page buried 15 links deep is rarely searched for. BFS matches user demand naturally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SimHash over exact hash for content dedup</td>
                        <td>Detects near-duplicates (same article, different ads/timestamps)</td>
                        <td>Small false positive rate (0.0023%). Slightly more compute per page.</td>
                        <td>29% of web content is near-duplicate. Missing these means storing 29% more data and wasting 29% of crawl budget. The compute cost is negligible compared to the savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static HTML parsing over headless browser</td>
                        <td>1000x faster, 10x less memory, 85% of web covered</td>
                        <td>Misses 15% of JavaScript-rendered content</td>
                        <td>Headless rendering for all 1B pages/day would require 10,000+ machines with Chrome instances. Selective rendering for high-value JS-heavy sites is the practical compromise.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka for inter-stage communication</td>
                        <td>Decoupled pipeline stages, independent scaling, fault tolerance, replay capability</td>
                        <td>Added latency (10-50ms per stage), operational complexity of Kafka cluster</td>
                        <td>Without Kafka, a slow parser blocks all fetchers. With Kafka, each stage scales independently. The 50ms latency is irrelevant — we are crawling the entire web, not serving real-time user requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conservative politeness defaults</td>
                        <td>Never get IP-banned, good web citizen reputation, legal safety</td>
                        <td>Lower maximum crawl rate per domain. Some large sites could be crawled faster.</td>
                        <td>Getting banned from a major domain means losing that entire site from the index — far worse than crawling it slightly slower. Reputation is a long-term asset.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The web crawler is an <strong>AP system</strong> (Availability + Partition Tolerance). During
                    a network partition between crawler nodes, each partition continues crawling its assigned
                    domains independently (availability). The risk is that two partitions might both discover
                    and attempt to crawl the same new URL — resulting in a duplicate fetch (consistency
                    sacrifice). This is acceptable: a single duplicate fetch wastes negligible bandwidth
                    compared to the cost of stopping all crawling during a partition.
                    <br /><br />
                    The Bloom filter is eventually consistent — updates propagate through Kafka. During
                    partitions, two nodes might independently crawl the same URL. The dedup layer catches
                    these duplicates post-hoc when the partition heals. We prefer availability (keep crawling)
                    over perfect consistency (never duplicate a fetch).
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
                  <li><span>1.</span>"The Anatomy of a Large-Scale Hypertextual Web Search Engine" — Brin and Page (1998). The original Google paper describing Googlebot.</li>
                  <li><span>2.</span>"Mercator: A Scalable, Extensible Web Crawler" — Heydon and Najork (1999). Introduced the two-layer frontier architecture (front queues + back queues).</li>
                  <li><span>3.</span>"Web Crawling" — Olston and Najork (2010). Comprehensive survey of web crawling techniques and architectures.</li>
                  <li><span>4.</span>"Detecting Near-Duplicates for Web Crawling" — Manku, Jain, and Sarma (2007). Google's approach to SimHash-based duplicate detection.</li>
                  <li><span>5.</span>"IRLbot: Scaling to 6 Billion Pages and Beyond" — Lee et al. (2009). High-performance single-machine crawler design.</li>
                  <li><span>6.</span>"System Design Interview Vol. 1" by Alex Xu — Chapter 9: Design a Web Crawler.</li>
                  <li><span>7.</span>"Designing Data-Intensive Applications" by Martin Kleppmann — Chapters 5-6 on replication, partitioning, and stream processing.</li>
                  <li><span>8.</span>"Similarity Estimation Techniques from Rounding Algorithms" — Charikar (2002). The SimHash algorithm.</li>
                  <li><span>9.</span>"Robots Exclusion Protocol" — RFC 9309 (2022). The official standard for robots.txt.</li>
                  <li><span>10.</span>"UbiCrawler: A Scalable Fully Distributed Web Crawler" — Boldi et al. (2004). Consistent-hashing based distributed crawling.</li>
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
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default WebCrawler;
