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
  { id: 'fan-out', label: 'Fan-Out Strategies' },
  { id: 'timeline-service', label: 'Timeline Service' },
  { id: 'post-storage', label: 'Post Storage & Retrieval' },
  { id: 'trending', label: 'Trending & Hashtags' },
  { id: 'social-graph', label: 'Social Graph Service' },
  { id: 'feed-ranking', label: 'Feed Ranking' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'api', label: 'API Design' },
  { id: 'dataflow', label: 'Data Flow' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SocialMediaFeed() {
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
            <h1 className="problem-detail__title">Design a Social Media Feed (like Twitter/X)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">&#128214; 55 min read</span>
              <span className="problem-detail__meta-item">&#127970; Twitter, Meta, LinkedIn, Reddit, TikTok</span>
              <span className="problem-detail__meta-item">&#127959;&#65039; System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a scalable social media feed system supporting real-time tweet creation, timeline assembly, and content ranking</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500M+ tweets/day, 400M DAU, 300K+ tweets/min at peak</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Fan-out for celebrity accounts, timeline assembly at scale, trending topic aggregation, feed ranking</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, Redis, Kafka, Cassandra, Elasticsearch, Flink, ML Ranking</span>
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
                  <span className="content-section__title-icon">&#128204;</span>
                  Introduction
                </h2>
                <p>
                  Twitter (now X) is a real-time social media platform where users publish short-form posts
                  (tweets), follow other users, and consume a personalized timeline of content. Launched in 2006,
                  it has become one of the world&#39;s most influential communication platforms, used by heads of
                  state, journalists, and hundreds of millions of everyday users.
                </p>
                <p>
                  At its peak, Twitter processes over <strong>500 million tweets per day</strong>, serves
                  approximately <strong>400 million daily active users</strong>, and must deliver timelines
                  with sub-200ms latency. During major global events like elections, sports finals, or breaking
                  news, tweet volume can spike to <strong>300,000+ tweets per minute</strong>, placing extreme
                  demands on the fan-out and caching infrastructure.
                </p>
                <p>
                  Designing a social media feed system is one of the most revealing system design interview
                  questions. It tests your ability to reason about fan-out strategies, handle extreme read/write
                  asymmetry, design real-time aggregation pipelines, and make nuanced trade-off decisions under
                  scale constraints that break naive approaches.
                </p>

                <div className="note note--info">
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Clarify with your interviewer what aspects of the feed to prioritize. The scope can range
                    from just the home timeline, to including search, trending topics, notifications, and
                    direct messages. Start with the core: tweet creation, home timeline generation, and the
                    follow graph. Expand only if time allows.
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
                  <span className="content-section__title-icon">&#129504;</span>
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
                  operations. A social media feed, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Write path:</strong> A user creates a tweet (short text, optionally with media, links, or polls).</li>
                  <li><strong>Fan-out path:</strong> That tweet must reach every follower&#39;s timeline, potentially millions of timelines.</li>
                  <li><strong>Read path:</strong> A user opens the app and sees a ranked, personalized timeline assembled from hundreds of followed accounts.</li>
                  <li><strong>Social graph:</strong> Users form follow relationships that determine whose tweets appear in whose timeline.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>fan-out problem</strong> as the central challenge.
                  When a user with 50 million followers tweets, that single write must propagate to 50 million
                  timelines. This single observation drives the entire architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interviewer&#39;s Perspective</strong>
                    When an interviewer hears you say &#34;The core challenge is the fan-out problem -- a single
                    tweet from a celebrity must reach millions of timelines in seconds,&#34; they immediately
                    know you understand the crux of the problem, not just the surface features.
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
                        <th>Why It&#39;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fan-Out &amp; Timeline Assembly</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A single tweet from @elonmusk (180M+ followers) triggers writes to 180M timeline caches. No single machine or naive approach can handle this. The fan-out strategy is THE defining architectural decision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feed Ranking &amp; Personalization</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must score and rank hundreds of candidate tweets per user in real-time. ML models must run at 400M DAU scale with sub-50ms latency per ranking call.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trending Topics &amp; Hashtag Aggregation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Real-time aggregation of 500M+ tweets/day to detect trending topics within minutes. Requires stream processing at massive scale with time-windowed counters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Graph Storage</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Hundreds of billions of follow edges. Must support fast lookups: &#34;Who does user X follow?&#34; and &#34;Who follows user X?&#34; with extreme skew (some users have 100M+ followers).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search &amp; Discovery</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Full-text search across 500M tweets/day with real-time indexing. Early bird architecture for real-time search. Solved by Elasticsearch but at unusual scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tweet Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low-Medium</td>
                        <td>Write-heavy but access patterns are simple (get by tweet ID, get by user ID + time). Well-understood problem with Cassandra or similar.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The fan-out strategy is the hardest problem. This is where 50%+
                  of our design effort should go. An interviewer will probe deeply into how you handle the
                  celebrity fan-out problem and the resulting timeline assembly latency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don&#39;t pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~600K timeline read QPS</strong> -- 400M DAU opening the app ~5 times/day with
                    multiple feed loads per session means roughly 600K read QPS at peak. No single database
                    can serve this. Pre-computed timelines in <TechTooltip techId="redis">Redis</TechTooltip> are mandatory.
                  </li>
                  <li>
                    <strong>~5,800 tweet writes/sec average, 30K+ at peak</strong> -- Manageable for a sharded
                    write tier, but the fan-out amplification is what kills you: 5,800 tweets/sec x average 500
                    followers = 2.9M timeline writes/sec.
                  </li>
                  <li>
                    <strong>Celebrity fan-out: 180M writes from one tweet</strong> -- A single tweet from a
                    top account triggers 180M timeline cache updates. At 1ms per write, that takes 50+ hours
                    synchronously. This constraint alone forces the hybrid fan-out approach.
                  </li>
                  <li>
                    <strong>400M DAU from every continent</strong> -- Latency requirements (&lt;200ms) mean
                    we need multi-region deployment with timeline caches in every region.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>The &#34;Why&#34; Framework</strong>
                    Every technology choice should answer: &#34;Why this and not something simpler?&#34; We use{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> for timeline caches not because Redis is
                    &#34;fast&#34; but because 600K read QPS with sub-5ms latency is physically impossible
                    with disk-based databases. We use <TechTooltip techId="kafka">Kafka</TechTooltip> for
                    fan-out not because it is trendy but because synchronous fan-out to 180M followers would
                    block the tweet creation response for hours. The constraint forced the choice.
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
                        <td>Cannot scale fan-out workers independently from tweet ingestion or search indexing. A spike in trending topic queries would starve the timeline assembly pipeline of resources.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation but typically implies shared databases and heavier protocols. We need each service to own its data store independently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices + Event-Driven</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent deployment and scaling per service. Fan-out workers can scale to thousands of instances while the tweet write service stays at dozens. Event-driven communication via Kafka decouples producers from consumers, enabling independent failure and recovery.</td>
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Fan-Out Strategy',
                      desc: 'Zoom into fan-out on write vs read vs hybrid. Design the timeline cache, fan-out workers, and celebrity handling. This is where you prove depth.',
                    },
                    {
                      title: 'Timeline Assembly & Ranking',
                      desc: 'Design how pre-computed timelines merge with on-demand celebrity pulls, then pass through the ML ranking pipeline before reaching the client.',
                    },
                    {
                      title: 'Database Schema & Access Patterns',
                      desc: 'Define the data model based on how data is queried. Tweets by user, timelines by follower, social graph edges -- each drives a different storage choice.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the Redis cluster have enough memory for 400M user timelines? Can the Kafka cluster handle 2.9M fan-out writes/sec? Numbers catch wishful thinking.',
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
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates jump straight to saying &#34;we use Redis and Kafka&#34; without explaining
                    why. Without first understanding the fan-out math and scale requirements, you cannot justify
                    your technology choices. The thought process above ensures every component in your diagram
                    exists for a reason you can articulate.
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
                  <span className="content-section__title-icon">&#128203;</span>
                  Requirements
                </h2>
                <p>
                  Before diving into the design, let&#39;s define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality -- it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>&#10003;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can create tweets (text up to 280 chars, with optional media, links, polls)</li>
                      <li>Users can view a personalized home timeline</li>
                      <li>Users can follow and unfollow other users</li>
                      <li>Users can like, retweet, quote-tweet, and reply to tweets</li>
                      <li>Users can search for tweets, users, and hashtags</li>
                      <li>Users can see trending topics in real-time</li>
                      <li>Users receive notifications for mentions, likes, retweets, and new followers</li>
                      <li>Tweets can include hashtags, mentions, and embedded media</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#9889;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Low latency timeline loading (&lt;200ms p99)</li>
                      <li>Eventual consistency is acceptable for timelines</li>
                      <li>System must be horizontally scalable</li>
                      <li>Tweets must appear in followers&#39; timelines within 5 seconds for regular users</li>
                      <li>Support for 400M+ daily active users</li>
                      <li>Durable storage -- no tweet data loss</li>
                      <li>Trending topics must reflect real-time activity (updated within 1-2 minutes)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&#34;Eventual consistency is acceptable for timelines&#34;</strong> -- This statement is
                    the architectural linchpin. If we needed strong consistency (every follower sees a tweet
                    instantly and in the same order), we would need synchronous writes to all follower timelines
                    before returning success. At 400M DAU with celebrity accounts, that is physically impossible.
                    Accepting eventual consistency (1-5 second delay) lets us use asynchronous fan-out via{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>, which is the foundation of the entire
                    timeline system.
                    <br /><br />
                    <strong>&#34;Tweets within 5 seconds for regular users&#34;</strong> -- This constrains our
                    fan-out worker throughput. If a user has 10K followers, we need to update 10K timeline
                    caches within 5 seconds. That is 2K writes/sec per fan-out worker, easily achievable with{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> pipelining.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core features: tweet creation, home timeline generation,
                    fan-out strategies, trending topics, and feed ranking. We will not cover Direct Messages,
                    Spaces (audio), or the advertising system in detail, but will note how they fit in.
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
                  <span className="content-section__title-icon">&#129518;</span>
                  Capacity Estimation
                </h2>
                <p>
                  Back-of-the-envelope calculations are not just an interview ritual -- they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M+</div>
                    <div className="estimation-card__label">Tweets/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">400M</div>
                    <div className="estimation-card__label">Daily Active</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~600K</div>
                    <div className="estimation-card__label">Timeline Read QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">300:1</div>
                    <div className="estimation-card__label">Read:Write Ratio</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tweet Write QPS</td>
                        <td>500M / 86,400s</td>
                        <td><code>~5,800</code></td>
                        <td>Manageable for a sharded Cassandra cluster. Not the bottleneck -- the fan-out amplification is.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Tweet QPS</td>
                        <td>5,800 x 5 (peak factor)</td>
                        <td><code>~30,000</code></td>
                        <td>World Cup finals, elections, and breaking news create 5x spikes. Must auto-scale tweet ingestion and fan-out workers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fan-out Writes/sec (avg)</td>
                        <td>5,800 tweets x 500 avg followers</td>
                        <td><code>~2.9M</code></td>
                        <td>2.9M Redis writes/sec just for regular-user fan-out. This is the true bottleneck. Requires a large Redis cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Celebrity Fan-out (single tweet)</td>
                        <td>1 tweet x 180M followers</td>
                        <td><code>180M writes</code></td>
                        <td>At 100K writes/sec per worker, takes 1,800 seconds (30 min). This is why pure fan-out-on-write fails for celebrities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeline Read QPS</td>
                        <td>400M x 5 opens x ~3 loads / 86,400s</td>
                        <td><code>~600,000</code></td>
                        <td>Impossible for any disk-based DB. Pre-computed timeline caches in Redis are mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeline Cache Size</td>
                        <td>400M users x 800 tweet IDs x 8B</td>
                        <td><code>~2.56 TB</code></td>
                        <td>Fits in a Redis cluster (25-30 nodes with 128GB each). Validates the caching strategy is feasible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Tweet Storage</td>
                        <td>500M x 1KB avg (text + metadata)</td>
                        <td><code>~500 GB/day</code></td>
                        <td>Modest by modern standards. A sharded Cassandra cluster handles this easily. Media stored separately in S3.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Yearly Tweet Storage</td>
                        <td>500GB x 365</td>
                        <td><code>~183 TB/year</code></td>
                        <td>Need storage tiering. Hot data (last 30 days) on fast SSDs, cold data on cheaper storage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Key Insight: The Fan-Out Amplification Problem</strong>
                    The read-to-write ratio is approximately <strong>300:1</strong>, but the real challenge is
                    fan-out amplification. A single tweet write triggers N timeline updates (where N = follower
                    count). For the top 0.1% of accounts, N exceeds 1 million. This asymmetry is what makes
                    the social media feed design fundamentally different from a simple CRUD application. The
                    entire architecture revolves around managing this amplification efficiently.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FAN-OUT STRATEGIES ============ */}
          <section id="fan-out">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128227;</span>
                  Fan-Out Strategies
                </h2>
                <p>
                  The fan-out strategy is the single most important architectural decision in a social media
                  feed system. It determines how a tweet propagates from the author to every follower&#39;s
                  timeline. We evaluate three approaches and derive the optimal solution through elimination.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Option A: Fan-Out on Write (Push Model)
                </h3>
                <p>
                  When user A tweets, immediately write a reference to that tweet into every follower&#39;s
                  timeline cache. Reading a timeline = simply fetch the user&#39;s pre-built list from{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip>.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Fan-out on Write
function onTweetCreated(tweet):
    store tweet in TweetStore (Cassandra)
    followers = getFollowers(tweet.author_id)  // from Social Graph
    for each follower in followers:
        LPUSH timeline:{follower_id} tweet.id   // Redis
        LTRIM timeline:{follower_id} 0 799      // Keep last 800

// Reading is trivial
function getTimeline(user_id):
    tweet_ids = LRANGE timeline:{user_id} 0 49  // Redis, <1ms
    return hydrateTweets(tweet_ids)              // Batch fetch from cache`}</pre>
                  </div>
                </div>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Timeline reads are O(1) -- just fetch from Redis. Sub-millisecond latency.</td>
                        <td>@elonmusk tweets: 180M Redis writes. At 100K writes/sec, takes 30+ minutes. The tweet is &#34;old news&#34; by then.</td>
                      </tr>
                      <tr>
                        <td>Simple read path. No complex assembly logic at read time.</td>
                        <td>Massive write amplification. 5,800 tweets/sec x 500 avg followers = 2.9M writes/sec just for fan-out.</td>
                      </tr>
                      <tr>
                        <td>Timeline is always up to date (within fan-out latency).</td>
                        <td>Wasted writes for inactive users. 60% of users don&#39;t check the app daily, but their timelines are still updated.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Option B: Fan-Out on Read (Pull Model)
                </h3>
                <p>
                  When user B opens their timeline, query all followed accounts&#39; recent tweets in real time,
                  merge them, and rank them on the fly.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Fan-out on Read
function getTimeline(user_id):
    followees = getFollowing(user_id)           // 500 accounts
    candidates = []
    for each followee in followees:
        tweets = getRecentTweets(followee, limit=5)  // Cassandra
        candidates.append(tweets)
    merged = merge_and_sort(candidates)          // Sort by timestamp
    ranked = rankingModel.score(merged, user_id) // ML ranking
    return ranked[:50]

// Tweet creation is trivial
function onTweetCreated(tweet):
    store tweet in TweetStore (Cassandra)        // One write, done`}</pre>
                  </div>
                </div>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Write is O(1). No fan-out at all. Celebrity tweets are instant.</td>
                        <td>Read requires 500 queries (one per followee) per timeline load. At 600K read QPS, that is 300M DB queries/sec. Impossible.</td>
                      </tr>
                      <tr>
                        <td>No wasted work for inactive users.</td>
                        <td>Read latency is unbounded -- merging and ranking 2,500 tweets per request adds 200ms+ even with parallelization.</td>
                      </tr>
                      <tr>
                        <td>Timeline is always perfectly up to date (assembled from source of truth).</td>
                        <td>Cannot guarantee sub-200ms p99 latency at 600K QPS. System collapses under load.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Option C: Hybrid Fan-Out (What Twitter Actually Uses)
                </h3>
                <p>
                  Classify users by follower count. Regular users (&lt;10K followers) use <strong>push</strong>.
                  Celebrity/high-follower accounts (&gt;10K followers) use <strong>pull</strong>. When a
                  follower opens their timeline, merge the pre-built push timeline with on-demand pulls from
                  the handful of celebrities they follow.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Hybrid Fan-Out
function onTweetCreated(tweet):
    store tweet in TweetStore
    if tweet.author.follower_count < CELEBRITY_THRESHOLD:
        // PUSH: fan-out to all followers' timeline caches
        publishToKafka("fanout-topic", tweet)
    else:
        // PULL: do nothing extra. Followers pull on read.
        // Just index for celebrity tweet cache
        LPUSH celebrity_tweets:{author_id} tweet.id
        LTRIM celebrity_tweets:{author_id} 0 99

function getTimeline(user_id):
    // Step 1: Get pre-built timeline (from push fan-out)
    push_tweets = LRANGE timeline:{user_id} 0 199   // Redis

    // Step 2: Pull latest from celebrities this user follows
    celebrity_followees = getCelebrityFollowees(user_id)  // ~5-20 accounts
    pull_tweets = []
    for each celeb in celebrity_followees:
        recent = LRANGE celebrity_tweets:{celeb.id} 0 19  // Redis
        pull_tweets.append(recent)

    // Step 3: Merge, deduplicate, and rank
    candidates = merge(push_tweets, pull_tweets)
    ranked = rankingModel.score(candidates, user_id)
    return ranked[:50]`}</pre>
                  </div>
                </div>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Option A: Pure Fan-out on Write (Push)',
                      desc: 'When a user tweets, immediately write to every follower\'s timeline. Read = fetch one list. Fails for celebrities: @elonmusk\'s tweet triggers 180M writes, taking 30+ minutes. By then, the news cycle has moved on.',
                    },
                    {
                      title: 'Option B: Pure Fan-out on Read (Pull)',
                      desc: 'When a user opens their timeline, query all followees\' tweets in real-time. Write = store one tweet. Fails at read scale: 600K QPS x 500 followees = 300M DB queries/sec. No database cluster survives this.',
                    },
                    {
                      title: 'Option C: Hybrid (What We Use)',
                      desc: 'Regular users (<10K followers) use push; celebrities (>10K) use pull. When a follower opens their feed, merge pre-built push timeline with on-demand celebrity pulls (~5-20 accounts). This caps max fan-out at 10K writes per tweet while keeping timeline reads to ~25 Redis lookups (1 push list + ~20 celebrity lists), totaling <5ms.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 2 ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: i === 2 ? '0.7rem' : '0.85rem',
                        }}>
                          {i === 2 ? '\u2713' : '\u2717'}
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
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Why 10K as the Celebrity Threshold?</strong>
                    <br />
                    It is a cost-latency trade-off calculation. Fan-out of 10K writes per tweet takes ~100ms
                    asynchronously via a single Kafka consumer -- acceptable. Fan-out of 1M would take ~10
                    seconds per consumer, requiring massive parallelism. Meanwhile, pulling from 5-20 celebrity
                    tweet lists on read adds only ~3ms of Redis latency. The threshold is tuned so that the
                    marginal cost of one more push write equals the marginal cost of one more pull read.
                    Twitter engineers have reported this threshold is approximately 10K-50K, adjusted dynamically
                    based on system load.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Fan-Out Worker Architecture
                </h3>
                <p>
                  The fan-out workers are the engine of the push model. They consume tweet events from{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>, look up follower lists, and write to
                  timeline caches.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Configuration</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Topic</td>
                        <td>256 partitions, replication factor 3</td>
                        <td>256 partitions allow 256 parallel consumers. RF=3 ensures no message loss if 2 brokers fail simultaneously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fan-out Workers</td>
                        <td>256 instances (1 per partition)</td>
                        <td>Each worker processes tweets sequentially within its partition. Parallelism comes from partition count, not threads within a worker.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Pipeline</td>
                        <td>Batch 1000 LPUSH commands per pipeline</td>
                        <td>Redis pipelining reduces round trips. 1000 commands in one pipeline = 1ms vs 1000ms for individual commands.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Follower List Cache</td>
                        <td>LRU cache on each worker, 10K entries</td>
                        <td>Avoids querying the social graph service for every tweet. Celebrity follower lists are queried once and cached for 60s.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TIMELINE SERVICE ============ */}
          <section id="timeline-service">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128240;</span>
                  Timeline Service &amp; Feed Assembly
                </h2>
                <p>
                  The Timeline Service is the read-path orchestrator. It takes a user&#39;s timeline request,
                  assembles candidates from multiple sources, deduplicates them, passes them through ranking,
                  and returns the final feed. It is the most latency-sensitive service in the entire system.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Feed Assembly Pipeline
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Step 1: Fetch Push Timeline',
                      desc: 'Read pre-computed timeline from Redis (LRANGE timeline:{user_id} 0 199). Returns up to 200 tweet IDs. Latency: <1ms. This contains tweets from all non-celebrity accounts the user follows, already chronologically sorted by fan-out insertion order.',
                    },
                    {
                      title: 'Step 2: Fetch Celebrity Tweets (Pull)',
                      desc: 'Look up which celebrities the user follows (typically 5-30 accounts). For each, fetch their recent tweet IDs from Redis (LRANGE celebrity_tweets:{celeb_id} 0 19). All fetches happen in parallel using Redis MGET or pipelining. Latency: ~2ms for 20 parallel reads.',
                    },
                    {
                      title: 'Step 3: Merge & Deduplicate',
                      desc: 'Combine push timeline IDs with pull celebrity IDs. Remove duplicates (a retweet might appear both via push from the retweeter and pull from the original celebrity author). Use a HashSet for O(1) dedup. Result: ~200-400 candidate tweet IDs.',
                    },
                    {
                      title: 'Step 4: Hydrate Tweet Objects',
                      desc: 'Batch-fetch full tweet objects from Redis tweet cache (L1) or Cassandra (L2). Each tweet object includes text, author info, engagement counts, and media URLs. Redis hit rate: ~95%. Latency: ~3ms for batch of 300 from Redis.',
                    },
                    {
                      title: 'Step 5: ML Ranking',
                      desc: 'Pass hydrated candidates to the ranking service. The ML model scores each candidate based on user features, tweet features, and interaction history. Returns scored list sorted by predicted engagement probability. Latency: ~15ms for 300 candidates.',
                    },
                    {
                      title: 'Step 6: Post-Processing & Return',
                      desc: 'Apply business rules (content policy filtering, seen-post suppression, diversity injection to avoid showing 10 tweets from the same author). Paginate using cursor-based pagination. Return top 50 tweets with next_cursor. Total pipeline latency: ~30-50ms.',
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
                  Timeline Cache Structure in Redis
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Data Model</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# User timeline (push model) -- sorted list of tweet IDs
# Key: timeline:{user_id}
# Value: List of tweet_ids, most recent first
# Max length: 800 entries (LTRIM after each LPUSH)
# TTL: 7 days (inactive users' timelines expire)

LPUSH timeline:u_12345 tweet_987654
LTRIM timeline:u_12345 0 799

# Celebrity tweet cache -- recent tweets per celebrity
# Key: celebrity_tweets:{user_id}
# Value: List of tweet_ids, most recent first
# Max length: 100 entries
# TTL: None (always kept warm for pull reads)

LPUSH celebrity_tweets:u_elon tweet_111222
LTRIM celebrity_tweets:u_elon 0 99

# Tweet object cache -- full tweet data
# Key: tweet:{tweet_id}
# Value: JSON blob (text, author, counts, media URLs)
# TTL: 48 hours (hot tweets stay cached, old ones expire)

SET tweet:t_987654 '{"text":"...","author_id":"u_abc",...}' EX 172800

# User engagement signals -- for ranking
# Key: user_engagement:{user_id}
# Value: Hash of recent interactions
# TTL: 24 hours

HSET user_engagement:u_12345 last_liked_author u_abc liked_topics "tech,sports"`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Why 800 Entries Per Timeline?</strong>
                    <br />
                    An average user scrolls through ~50-100 tweets per session and opens the app 3-5 times/day.
                    800 entries cover approximately 2-3 days of content for a typical user following 500 accounts.
                    Keeping more wastes memory (400M users x 800 x 8B = 2.56TB is already a large Redis cluster).
                    If a user scrolls past 800, we fall back to{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> for historical timeline assembly.
                    This happens for &lt;0.1% of requests.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ POST STORAGE & RETRIEVAL ============ */}
          <section id="post-storage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128451;&#65039;</span>
                  Tweet/Post Storage &amp; Retrieval
                </h2>
                <p>
                  Tweet storage is conceptually simple but operationally demanding at 500M+ writes/day.
                  The design decisions around partitioning, denormalization, and caching are driven by
                  the specific access patterns of a social media platform.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Storage Technology Choice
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tweets</td>
                        <td><code><TechTooltip techId="cassandra">Cassandra</TechTooltip></code></td>
                        <td>Write-heavy, read by tweet_id or by user_id + time range</td>
                        <td>500M writes/day with simple key-value access patterns. Cassandra&#39;s partition key (user_id) + clustering key (timestamp) model is a perfect fit. No JOINs needed. Linear horizontal scaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Profiles</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Read by ID, email lookup, username search, profile updates</td>
                        <td>User data requires strong consistency (password changes, account settings). ACID transactions protect against race conditions. Dataset is relatively small (~1B rows).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timelines (hot)</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>LPUSH/LRANGE by user_id, extremely high throughput</td>
                        <td>600K read QPS with &lt;5ms latency. Only in-memory stores can serve this. Redis lists are the ideal data structure for ordered timelines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timelines (cold)</td>
                        <td><code><TechTooltip techId="cassandra">Cassandra</TechTooltip></code></td>
                        <td>Read by user_id + time range for deep pagination</td>
                        <td>Fallback when Redis timeline is exhausted. Stores full timeline history. Cheaper than Redis for infrequently accessed data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Media (images, video)</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Write once, read many, immutable blobs</td>
                        <td>Unlimited capacity, 11 nines durability, native CDN integration. Media URLs are stored in tweet metadata, not the media bytes themselves.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Index</td>
                        <td><code><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></code></td>
                        <td>Full-text search on tweet content, hashtags, usernames</td>
                        <td>Inverted index for text search, real-time indexing for recency, and faceted search for hashtag/user filtering. Secondary index, not source of truth.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Tweet Table Schema in Cassandra
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL (Cassandra Query Language)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Tweets by ID (primary lookup for hydration)
CREATE TABLE tweets_by_id (
    tweet_id      BIGINT,          -- Snowflake ID (encodes timestamp)
    author_id     BIGINT,
    text          TEXT,
    media_urls    LIST<TEXT>,
    reply_to_id   BIGINT,          -- NULL if not a reply
    retweet_of_id BIGINT,          -- NULL if not a retweet
    like_count    COUNTER,
    retweet_count COUNTER,
    reply_count   COUNTER,
    created_at    TIMESTAMP,
    PRIMARY KEY (tweet_id)
);

-- Tweets by User (for profile page and fan-out-on-read)
CREATE TABLE tweets_by_user (
    user_id      BIGINT,           -- Partition key
    created_at   TIMESTAMP,        -- Clustering key (DESC)
    tweet_id     BIGINT,
    text         TEXT,
    media_urls   LIST<TEXT>,
    PRIMARY KEY (user_id, created_at)
) WITH CLUSTERING ORDER BY (created_at DESC);

-- Explanation:
-- tweets_by_id: Single-partition reads when hydrating tweet IDs from timeline
-- tweets_by_user: Range queries "get user X's last 20 tweets" for profiles
--                 and for fan-out-on-read of celebrity accounts
-- Both tables store the same data (denormalization). Storage is cheap.
-- Consistency: CL=LOCAL_QUORUM for writes, CL=LOCAL_ONE for reads`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Partitioning Strategy
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Table</th>
                        <th>Partition Key</th>
                        <th>Why This Key?</th>
                        <th>Hot Partition Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>tweets_by_id</td>
                        <td><code>tweet_id</code></td>
                        <td>Snowflake IDs are globally unique and distributed across the hash ring evenly. Each partition is exactly one row.</td>
                        <td>Low. Snowflake IDs have built-in randomness in the sequence/worker bits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>tweets_by_user</td>
                        <td><code>user_id</code></td>
                        <td>All tweets by one user are co-located, enabling efficient range scans for &#34;get last 20 tweets.&#34;</td>
                        <td>Medium. Power users who tweet 100+ times/day create larger partitions. Mitigated by bucket partitioning (user_id + month).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Denormalization: Two Tables for the Same Data</strong>
                    <br />
                    Storing tweets in both <code>tweets_by_id</code> and <code>tweets_by_user</code> is
                    intentional denormalization. In a relational world, this violates normal forms. In a
                    distributed NoSQL world, it is standard practice. The alternative -- a single table with
                    secondary indexes -- creates cross-partition queries that defeat Cassandra&#39;s
                    performance guarantees. Storage cost of the duplicate: ~500GB/day x 2 = 1TB/day. At
                    $0.023/GB/month on S3-equivalent pricing, that is ~$700/month. The latency improvement
                    from single-partition reads is worth orders of magnitude more.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRENDING TOPICS ============ */}
          <section id="trending">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128200;</span>
                  Trending Topics &amp; Hashtag Aggregation
                </h2>
                <p>
                  Trending topics are a signature feature of Twitter. They must reflect real-time global
                  conversation, updating within 1-2 minutes of a topic surging. This requires a real-time
                  stream processing pipeline that aggregates 500M+ tweets/day.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Architecture: Stream Processing with Flink
                </h3>
                <p>
                  Every tweet published is also sent to a <TechTooltip techId="kafka">Kafka</TechTooltip>{' '}
                  topic consumed by <TechTooltip techId="flink">Apache Flink</TechTooltip> for real-time
                  aggregation. The pipeline extracts hashtags, mentions, and n-grams from tweet text, then
                  counts occurrences within sliding time windows.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Flink Pipeline (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Trending Topics Pipeline
tweetStream
    .flatMap(extractHashtagsAndNgrams)      // "Breaking: #earthquake in Japan" -> ["#earthquake", "earthquake japan"]
    .keyBy(topic -> topic)                  // Group by topic string
    .window(SlidingEventTimeWindow(         // 5-min window, sliding every 1 min
        size = 5 minutes,
        slide = 1 minute
    ))
    .aggregate(new CountAggregator())       // Count occurrences per window
    .filter(count -> count > TREND_THRESHOLD) // Filter noise (>500 mentions in 5 min)
    .keyBy(region)                          // Regional trends (US, EU, etc.)
    .process(new TrendRanker())             // Rank by velocity (rate of acceleration, not just count)
    .addSink(new RedisSink("trending:{region}")) // Write top 50 to Redis`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Trending Score Calculation
                </h3>
                <p>
                  A topic is &#34;trending&#34; not because it has the most absolute mentions, but because it
                  has the highest <strong>velocity of growth</strong>. The trending score uses an acceleration
                  formula:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Trending Score Formula</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`trending_score = (count_current_window - count_previous_window) / count_previous_window

// Example:
// Topic "#earthquake"
//   Previous 5-min window: 200 mentions
//   Current 5-min window: 5,000 mentions
//   Score: (5000 - 200) / 200 = 24.0  --> TRENDING (high acceleration)

// Topic "#goodmorning"
//   Previous 5-min window: 10,000 mentions
//   Current 5-min window: 11,000 mentions
//   Score: (11000 - 10000) / 10000 = 0.1  --> NOT trending (steady, not accelerating)

// Additional factors:
// - Geographic concentration (local vs global trend)
// - Account diversity (50K tweets from 50K users > 50K tweets from 100 bots)
// - Content quality signals (verified accounts weighted higher)`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Technology</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream Ingestion</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip></td>
                        <td>All tweets already flow through Kafka for fan-out. Trending pipeline is another consumer group -- zero additional ingestion cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stream Processing</td>
                        <td><TechTooltip techId="flink">Apache Flink</TechTooltip></td>
                        <td>Exactly-once processing semantics, native sliding window support, backpressure handling. Flink processes 500M+ events/day with sub-second latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trend Cache</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> Sorted Sets</td>
                        <td>ZADD with trending_score as the sort key. ZREVRANGE to get top N trends. Atomic updates, sub-ms reads. One sorted set per region.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Historical Trends</td>
                        <td><TechTooltip techId="cassandra">Cassandra</TechTooltip></td>
                        <td>Persist hourly/daily trend snapshots for analytics. Partition by region + date. Used for &#34;trending this week&#34; features.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Bot &amp; Spam Filtering in Trending</strong>
                    <br />
                    Trending topics are a prime target for manipulation. The pipeline includes a spam detection
                    layer that filters coordinated inauthentic behavior: if 10,000 tweets about a topic come
                    from accounts created in the last 24 hours, or from accounts with near-identical posting
                    patterns, they are excluded from the trending count. This is a lightweight ML classifier
                    running inline in the Flink pipeline, adding ~5ms of latency per event.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SOCIAL GRAPH SERVICE ============ */}
          <section id="social-graph">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128101;</span>
                  Social Graph Service
                </h2>
                <p>
                  The social graph stores all follow relationships and is queried by nearly every other
                  service: fan-out workers need follower lists, the timeline service needs following lists,
                  the ranking service needs relationship signals, and trending needs account diversity metrics.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Data Model: Two Denormalized Tables
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">CQL (Cassandra)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- "Who does user X follow?" (used by timeline assembly)
CREATE TABLE following_by_user (
    user_id      BIGINT,          -- Partition key
    followee_id  BIGINT,          -- Clustering key
    followed_at  TIMESTAMP,
    is_celebrity BOOLEAN,         -- Cached flag for hybrid fan-out decision
    PRIMARY KEY (user_id, followee_id)
);

-- "Who follows user X?" (used by fan-out workers)
CREATE TABLE followers_of_user (
    user_id      BIGINT,          -- Partition key (the followed user)
    follower_id  BIGINT,          -- Clustering key
    followed_at  TIMESTAMP,
    PRIMARY KEY (user_id, follower_id)
);

-- Why two tables? Because Cassandra only supports efficient queries
-- along the partition key. A single table with (follower, followee) as
-- composite key can answer "who does X follow?" but not "who follows X?"
-- without a full table scan. Two tables = two O(1) lookups.

-- Follow counts (denormalized counters)
-- Maintained asynchronously via Kafka events
CREATE TABLE follow_counts (
    user_id         BIGINT PRIMARY KEY,
    follower_count  COUNTER,
    following_count COUNTER
);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Graph Query Patterns
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query</th>
                        <th>Caller</th>
                        <th>Frequency</th>
                        <th>Implementation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get followers of user X</td>
                        <td>Fan-out workers</td>
                        <td>5,800/sec (once per tweet)</td>
                        <td>Single-partition read on followers_of_user. For users with &gt;10K followers, paginate in chunks of 5K.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get following of user X</td>
                        <td>Timeline service</td>
                        <td>600K/sec (once per timeline load)</td>
                        <td>Single-partition read on following_by_user. Cached in Redis with 5-min TTL. Cache hit rate: ~90% (most users&#39; following list is stable).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get celebrity followees of user X</td>
                        <td>Timeline service</td>
                        <td>600K/sec</td>
                        <td>Filter following_by_user WHERE is_celebrity = true. Pre-materialized as a separate Redis set for O(1) access.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Does user A follow user B?</td>
                        <td>Profile page, ranking</td>
                        <td>~100K/sec</td>
                        <td>Point lookup on following_by_user(user_id=A, followee_id=B). Returns in &lt;1ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get follower/following counts</td>
                        <td>Profile page</td>
                        <td>~200K/sec</td>
                        <td>Pre-computed counters in follow_counts table. Never computed via COUNT(*) at query time.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Follow/Unfollow Flow
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'User A follows User B',
                      desc: 'Write to both following_by_user (A -> B) and followers_of_user (B -> A) atomically using a Cassandra batch. Increment both follow_counts. Publish FollowEvent to Kafka.',
                    },
                    {
                      title: 'Timeline Backfill',
                      desc: 'A Kafka consumer picks up the FollowEvent. If B is a regular user (<10K followers), B\'s last 20 tweets are injected into A\'s push timeline in Redis. If B is a celebrity, no backfill needed -- A\'s next timeline read will pull B\'s tweets automatically.',
                    },
                    {
                      title: 'Notification',
                      desc: 'Another Kafka consumer sends a "new follower" notification to User B. Notifications are batched: if B receives 100 new followers in 1 minute, they get one notification saying "100 new followers" instead of 100 individual push notifications.',
                    },
                    {
                      title: 'Cache Invalidation',
                      desc: 'A\'s following list cache in Redis is invalidated (or updated with SADD). B\'s follower count cache is incremented. The celebrity followee set for A is updated if B is a celebrity.',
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
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Scale of the Social Graph</strong>
                    <br />
                    With ~1B total users and an average of 400 following relationships each, the social graph
                    contains approximately <strong>400 billion edges</strong>. At ~32 bytes per edge (two 8-byte
                    IDs + timestamp + flags), that is ~12.8 TB of raw edge data per table, ~25.6 TB total for
                    both tables. This fits comfortably in a 50-node Cassandra cluster with replication factor 3.
                    The data is heavily skewed: the top 0.01% of accounts have &gt;1M followers each, creating
                    large partitions that must be handled with pagination and caching.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEED RANKING ============ */}
          <section id="feed-ranking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#127942;</span>
                  Feed Ranking &amp; Personalization
                </h2>
                <p>
                  Twitter switched from a purely chronological timeline to a ranked timeline in 2016 (with
                  an option to toggle back). The ranked timeline uses machine learning to predict which tweets
                  a user is most likely to engage with, prioritizing those at the top of the feed.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Why Ranking Matters: The Information Overload Problem
                </h3>
                <p>
                  A typical user follows 400+ accounts. In a 24-hour period, those accounts produce 2,000+
                  tweets. A user session involves viewing ~50-100 tweets. Without ranking, the user sees
                  whatever was posted most recently -- missing 95%+ of content they might care about. Studies
                  show that ranked feeds increase engagement by 20-30% and reduce the &#34;missed important
                  tweet&#34; rate by 60%.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Ranking Signal Weights
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Signal Category</th>
                        <th>Weight</th>
                        <th>Specific Features</th>
                        <th>Why This Signal Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User-Author Affinity</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~35%</td>
                        <td>Past likes/replies/retweets to this author, DM history, profile visits, how long user dwells on author&#39;s tweets</td>
                        <td>The strongest predictor of engagement. If you consistently interact with @user_A, their tweets should rank highest. This is a collaborative filtering signal at the author level.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Engagement Velocity</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~25%</td>
                        <td>Likes/min, retweets/min, replies/min relative to author&#39;s baseline, quote-tweet ratio</td>
                        <td>A tweet getting 10x normal engagement is likely high-quality or newsworthy. Early engagement velocity predicts total engagement better than absolute counts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recency</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>~20%</td>
                        <td>Exponential time decay: score = base_score x e^(-lambda x age_hours), where lambda = 0.1</td>
                        <td>Twitter is a real-time platform. A tweet from 1 hour ago scores 10x higher than one from 24 hours ago. Without recency decay, old viral tweets would dominate forever.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Relevance</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>~12%</td>
                        <td>Topic match (user&#39;s interest vector vs tweet&#39;s topic embedding), hashtag affinity, language match</td>
                        <td>A tech enthusiast should see tech tweets ranked higher even from accounts they rarely interact with. Topic modeling captures interest beyond explicit interactions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Proof</td>
                        <td style={{ color: '#94a3b8', fontWeight: 600 }}>~5%</td>
                        <td>&#34;Liked by 3 people you follow,&#34; retweet by a close connection, trending in user&#39;s network</td>
                        <td>If people in your social circle engage with a tweet, you are more likely to find it relevant. This is a second-degree signal that surfaces content from outside your immediate follow graph.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Media Type Preference</td>
                        <td style={{ color: '#94a3b8', fontWeight: 600 }}>~3%</td>
                        <td>User preference for images, videos, text-only, polls, threads based on historical dwell time</td>
                        <td>Some users engage more with video content, others prefer text threads. Personalizing media type improves dwell time by ~8%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Ranking Pipeline Architecture
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Candidate Generation (~200-400 tweets)',
                      desc: 'Timeline service provides pre-assembled candidates from push timeline + celebrity pulls. These are the raw inputs to the ranking pipeline. No ML involved yet -- just chronological candidates.',
                    },
                    {
                      title: 'Feature Extraction (~5ms)',
                      desc: 'For each candidate tweet, extract features: author embedding, tweet embedding (pre-computed at write time), user-author interaction history (from Redis), tweet engagement stats (from Redis counters), time since post. Batch feature fetch from Redis reduces latency.',
                    },
                    {
                      title: 'Scoring (~8ms for 300 candidates)',
                      desc: 'A lightweight neural network (distilled from a larger teacher model) scores each candidate. Input: feature vector. Output: P(like), P(retweet), P(reply), P(dwell > 10s). Final score = weighted combination: 0.4*P(like) + 0.3*P(retweet) + 0.2*P(reply) + 0.1*P(dwell).',
                    },
                    {
                      title: 'Re-ranking & Diversity (~2ms)',
                      desc: 'Apply business rules post-scoring: no more than 3 consecutive tweets from the same author, inject at least 1 "out of network" tweet per page (exploration), suppress tweets the user has already seen (impression dedup), boost verified/subscribed accounts slightly.',
                    },
                    {
                      title: 'Return Top 50',
                      desc: 'Paginate results with cursor-based pagination. The cursor encodes the user\'s position in the ranked list, not a timestamp. Total ranking pipeline latency: ~15-20ms for 300 candidates.',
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
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Why a Lightweight Model (Not a Large Transformer)?</strong>
                    <br />
                    The ranking model runs on every timeline request: 600K QPS x 300 candidates = 180M
                    inferences/sec. A BERT-scale model (~110M parameters) takes ~50ms per inference on a GPU.
                    At 180M/sec, you would need ~9,000 GPUs just for ranking. Instead, Twitter uses a distilled
                    model (~1M parameters) that runs in ~0.05ms per candidate on CPU. The teacher model (large
                    transformer) trains offline and transfers knowledge to the student model. Accuracy drops by
                    only ~2% compared to the full model, but inference cost drops by 1000x.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Ranking Model Training Pipeline
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Technology</th>
                        <th>Frequency</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Logging</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> + <TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>Real-time</td>
                        <td>Every impression, click, like, and dwell event is logged to Kafka, then stored in S3 (Parquet format) for training data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> + <TechTooltip techId="cassandra">Cassandra</TechTooltip></td>
                        <td>Continuous</td>
                        <td>Pre-computed user and tweet feature vectors. Redis for online serving, Cassandra for historical features used in training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Teacher Model Training</td>
                        <td><TechTooltip techId="spark">Spark</TechTooltip> + GPU cluster</td>
                        <td>Daily</td>
                        <td>Train large transformer model on full engagement data from the past 7 days. Produces the &#34;ground truth&#34; for knowledge distillation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Student Model Distillation</td>
                        <td>PyTorch + ONNX</td>
                        <td>Daily</td>
                        <td>Distill teacher model into lightweight student model. Export as ONNX for CPU-optimized inference. A/B test before promotion to production.</td>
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
                  <span className="content-section__title-icon">&#127959;&#65039;</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have justified every component, let&#39;s see how they connect. The system
                  follows a microservices + event-driven architecture. Each layer has a specific responsibility,
                  and data flows through <TechTooltip techId="kafka">Kafka</TechTooltip> for asynchronous
                  processing.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', maxWidth: 900, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Social Media Feed - System Architecture</text>

                    {/* Client Layer */}
                    <rect x="350" y="50" width="200" height="40" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="450" y="75" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">Client (Mobile/Web)</text>

                    {/* Arrow down */}
                    <line x1="450" y1="90" x2="450" y2="115" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* API Gateway + LB */}
                    <rect x="310" y="115" width="280" height="40" rx="8" fill="#8b5cf6" opacity="0.9" />
                    <text x="450" y="140" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">API Gateway + Load Balancer + CDN</text>

                    {/* Arrows to services */}
                    <line x1="370" y1="155" x2="130" y2="200" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="420" y1="155" x2="310" y2="200" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="480" y1="155" x2="490" y2="200" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="530" y1="155" x2="670" y2="200" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Service Layer */}
                    <rect x="40" y="200" width="160" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="120" y="220" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Tweet Service</text>
                    <text x="120" y="235" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Create/Read tweets</text>

                    <rect x="230" y="200" width="160" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="310" y="220" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Timeline Service</text>
                    <text x="310" y="235" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Feed assembly + ranking</text>

                    <rect x="420" y="200" width="160" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="500" y="220" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Social Graph Service</text>
                    <text x="500" y="235" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Follow/unfollow</text>

                    <rect x="610" y="200" width="160" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="690" y="220" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Search Service</text>
                    <text x="690" y="235" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Full-text + hashtags</text>

                    {/* Additional services row */}
                    <rect x="40" y="270" width="160" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="120" y="290" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Trending Service</text>
                    <text x="120" y="305" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Real-time aggregation</text>

                    <rect x="230" y="270" width="160" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="310" y="290" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Ranking Service</text>
                    <text x="310" y="305" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">ML scoring pipeline</text>

                    <rect x="420" y="270" width="160" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="500" y="290" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Notification Service</text>
                    <text x="500" y="305" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Push + in-app alerts</text>

                    <rect x="610" y="270" width="160" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="690" y="290" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Fan-Out Service</text>
                    <text x="690" y="305" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">256 workers</text>

                    {/* Kafka Event Bus */}
                    <rect x="150" y="350" width="600" height="40" rx="8" fill="#ef4444" opacity="0.85" />
                    <text x="450" y="375" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">Apache Kafka - Event Bus (256 partitions, RF=3)</text>

                    {/* Arrows from services to Kafka */}
                    <line x1="120" y1="245" x2="250" y2="350" stroke="#fca5a5" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="310" y1="315" x2="350" y2="350" stroke="#fca5a5" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="500" y1="315" x2="500" y2="350" stroke="#fca5a5" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="690" y1="315" x2="650" y2="350" stroke="#fca5a5" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Arrows from Kafka down */}
                    <line x1="300" y1="390" x2="180" y2="430" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="450" y1="390" x2="450" y2="430" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="600" y1="390" x2="700" y2="430" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Cache + Data Layer */}
                    <rect x="70" y="430" width="200" height="45" rx="8" fill="#06b6d4" opacity="0.85" />
                    <text x="170" y="450" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Redis Cluster (30 nodes)</text>
                    <text x="170" y="465" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Timeline cache + Tweet cache</text>

                    <rect x="350" y="430" width="200" height="45" rx="8" fill="#06b6d4" opacity="0.85" />
                    <text x="450" y="450" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Flink Cluster</text>
                    <text x="450" y="465" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Trending aggregation</text>

                    <rect x="630" y="430" width="200" height="45" rx="8" fill="#06b6d4" opacity="0.85" />
                    <text x="730" y="450" textAnchor="middle" fill="white" fontSize="12" fontWeight="600">Elasticsearch Cluster</text>
                    <text x="730" y="465" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Search index</text>

                    {/* Persistent Data Layer */}
                    <rect x="40" y="510" width="170" height="45" rx="8" fill="#7c3aed" opacity="0.85" />
                    <text x="125" y="530" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Cassandra (Tweets)</text>
                    <text x="125" y="545" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">tweets_by_id, tweets_by_user</text>

                    <rect x="240" y="510" width="170" height="45" rx="8" fill="#7c3aed" opacity="0.85" />
                    <text x="325" y="530" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Cassandra (Graph)</text>
                    <text x="325" y="545" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">followers, following</text>

                    <rect x="440" y="510" width="170" height="45" rx="8" fill="#7c3aed" opacity="0.85" />
                    <text x="525" y="530" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">PostgreSQL (Users)</text>
                    <text x="525" y="545" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">profiles, auth, settings</text>

                    <rect x="640" y="510" width="170" height="45" rx="8" fill="#7c3aed" opacity="0.85" />
                    <text x="725" y="530" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">S3 (Media)</text>
                    <text x="725" y="545" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Images, videos, thumbnails</text>

                    {/* Arrows from cache to data layer */}
                    <line x1="130" y1="475" x2="125" y2="510" stroke="#a78bfa" strokeWidth="1.5" />
                    <line x1="200" y1="475" x2="325" y2="510" stroke="#a78bfa" strokeWidth="1.5" />
                    <line x1="450" y1="475" x2="450" y2="510" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4,3" />
                    <line x1="730" y1="475" x2="725" y2="510" stroke="#a78bfa" strokeWidth="1.5" />

                    {/* Monitoring Layer */}
                    <rect x="250" y="590" width="400" height="40" rx="8" fill="#475569" opacity="0.7" />
                    <text x="450" y="615" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">Prometheus + Grafana (Monitoring &amp; Alerting)</text>

                    {/* Arrow defs */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* Legend */}
                    <rect x="30" y="590" width="12" height="12" rx="2" fill="#10b981" opacity="0.85" />
                    <text x="48" y="601" fill="#94a3b8" fontSize="10">Core Services</text>
                    <rect x="30" y="610" width="12" height="12" rx="2" fill="#f59e0b" opacity="0.85" />
                    <text x="48" y="621" fill="#94a3b8" fontSize="10">Processing Services</text>
                    <rect x="30" y="630" width="12" height="12" rx="2" fill="#06b6d4" opacity="0.85" />
                    <text x="48" y="641" fill="#94a3b8" fontSize="10">Cache / Stream Layer</text>
                    <rect x="30" y="650" width="12" height="12" rx="2" fill="#7c3aed" opacity="0.85" />
                    <text x="48" y="661" fill="#94a3b8" fontSize="10">Persistent Storage</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Mobile apps (iOS, Android) and web application. Communicates via REST APIs for standard operations and WebSocket/SSE for real-time updates (new tweet notifications, live engagement counts). REST over GraphQL because Twitter\'s data shapes are well-defined -- the timeline endpoint always returns the same structure. REST is simpler to cache at CDN and API Gateway layers.',
                    },
                    {
                      title: 'Edge Layer (CDN + Load Balancer + API Gateway)',
                      desc: 'CDN serves static assets and cached media. Load Balancer distributes API traffic across service instances using least-connections algorithm. API Gateway handles JWT authentication, rate limiting (per-user and per-IP), request routing, and circuit breaking. Three separate concerns, three separate components.',
                    },
                    {
                      title: 'Core Service Layer (Tweet, Timeline, Social Graph, Search)',
                      desc: 'Each service owns its bounded context. Tweet Service handles CRUD for tweets. Timeline Service orchestrates feed assembly and ranking. Social Graph Service manages follow relationships. Search Service handles full-text queries. Each service has its own data store and scales independently.',
                    },
                    {
                      title: 'Processing Service Layer (Trending, Ranking, Notification, Fan-Out)',
                      desc: 'These services consume events from Kafka and perform background processing. Fan-Out Service writes to timeline caches. Trending Service runs Flink aggregation. Ranking Service runs ML inference. Notification Service dispatches push notifications. They are decoupled from the request path, so they can fail or lag without affecting user-facing latency.',
                    },
                    {
                      title: 'Cache & Stream Layer (Redis, Flink, Elasticsearch)',
                      desc: 'Redis stores pre-computed timelines, tweet object caches, engagement counters, and user features. Flink processes the tweet stream for trending aggregation. Elasticsearch maintains the real-time search index. These are shared infrastructure, not owned by any single service.',
                    },
                    {
                      title: 'Persistent Data Layer (Cassandra, PostgreSQL, S3)',
                      desc: 'Polyglot persistence. Cassandra for tweets and social graph (write-heavy, simple access patterns). PostgreSQL for user profiles (strong consistency, complex queries). S3 for media (unlimited capacity, immutable objects). Each store is chosen for its access pattern, not for brand preference.',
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

          {/* ============ API DESIGN ============ */}
          <section id="api">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128268;</span>
                  API Design
                </h2>
                <p>
                  The API is the contract between client and server. We use <strong>RESTful conventions</strong>{' '}
                  with JWT authentication. Every endpoint is versioned (<code>/api/v1/</code>) to allow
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
                        <td><code>/api/v1/tweets</code></td>
                        <td>Create a new tweet</td>
                        <td>Accepts text + optional media URLs. Returns immediately after storing tweet and publishing to Kafka. Fan-out happens asynchronously. Response includes tweet_id.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/timeline/home</code></td>
                        <td>Fetch personalized home timeline</td>
                        <td>Cursor-based pagination. Assembles from Redis push timeline + celebrity pulls, then ranks via ML. Returns ranked tweet objects with engagement counts.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/timeline/user/:id</code></td>
                        <td>Fetch a user&#39;s tweets (profile page)</td>
                        <td>Simple range query on tweets_by_user in Cassandra. No ranking needed -- pure chronological. Cursor = (timestamp, tweet_id).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/tweets/:id/like</code></td>
                        <td>Like a tweet</td>
                        <td>Idempotent. Increments Redis counter immediately for real-time display. Async write to Cassandra for persistence. Publishes LikeEvent to Kafka for notifications and ranking signals.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/tweets/:id/retweet</code></td>
                        <td>Retweet a tweet</td>
                        <td>Creates a new tweet record pointing to original. Triggers full fan-out to retweeter&#39;s followers (not original author&#39;s). This is how content escapes the follow graph.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/users/:id/follow</code></td>
                        <td>Follow a user</td>
                        <td>Writes to both social graph tables. Triggers async timeline backfill for non-celebrity accounts. Updates celebrity followee set if applicable.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/trending</code></td>
                        <td>Get trending topics</td>
                        <td>Reads from Redis sorted set (ZREVRANGE). Optionally filtered by region. Cached at API Gateway with 60s TTL to reduce Redis load.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/search?q=...</code></td>
                        <td>Search tweets and users</td>
                        <td>Routed to Elasticsearch. Supports full-text search, hashtag search, and user search. Results ranked by recency + relevance. Paginated with search_after cursor.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Timeline API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "timeline": [
    {
      "tweet_id": "t_1892475839201",
      "author": {
        "user_id": "u_9284751",
        "username": "jane_tech",
        "display_name": "Jane Chen",
        "profile_pic_url": "https://cdn.x.com/profiles/u_9284751.jpg",
        "is_verified": true
      },
      "text": "Just shipped a new feature that reduces feed latency by 40%! Thread on how we did it...",
      "media": [],
      "engagement": {
        "like_count": 4821,
        "retweet_count": 892,
        "reply_count": 156,
        "view_count": 284000
      },
      "created_at": "2026-02-16T10:30:00Z",
      "has_liked": false,
      "has_retweeted": false,
      "ranking_score": 0.94,
      "social_proof": "Liked by 3 people you follow"
    }
  ],
  "next_cursor": "eyJ0cyI6MTcwODk0MjAwMCwidGlkIjoiMTg5MjQ3NTgzOTIwMSJ9",
  "has_more": true
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Why Cursor-Based Pagination (Not Offset)?</strong>
                    <br />
                    With offset pagination (<code>?page=5&amp;limit=20</code>), the database must scan and skip
                    the first 80 rows. At page 10,000, it skips 200,000 rows -- extremely slow. Worse, in a
                    real-time feed where new tweets are inserted constantly, offset-based pagination causes users
                    to see duplicate tweets or miss tweets entirely as items shift positions.
                    <br /><br />
                    Cursor pagination (<code>?cursor=eyJ...&amp;limit=50</code>) encodes the last seen tweet&#39;s
                    timestamp and ID. The query becomes <code>WHERE created_at &lt; cursor_timestamp</code> --
                    a constant-time indexed lookup regardless of depth. Deterministic, stable, and efficient.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA FLOW ============ */}
          <section id="dataflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128260;</span>
                  Data Flow: End-to-End Tweet Lifecycle
                </h2>
                <p>
                  Let&#39;s trace a tweet from the user&#39;s finger tap to its appearance in a follower&#39;s
                  ranked timeline. Understanding this end-to-end flow demonstrates how all components
                  work together and where each technology earns its place.
                </p>

                {/* SVG Data Flow Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 880 420" style={{ width: '100%', maxWidth: 880, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 16 }}>
                    <text x="440" y="25" textAnchor="middle" fill="#f1f5f9" fontSize="14" fontWeight="700">Tweet Creation to Timeline Delivery - Data Flow</text>

                    {/* Post Creation */}
                    <rect x="20" y="50" width="120" height="50" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="80" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Post Creation</text>
                    <text x="80" y="88" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Tweet Service</text>

                    {/* Arrow to Kafka */}
                    <line x1="140" y1="75" x2="180" y2="75" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrow2)" />

                    {/* Kafka */}
                    <rect x="180" y="50" width="100" height="50" rx="8" fill="#ef4444" opacity="0.85" />
                    <text x="230" y="72" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Kafka</text>
                    <text x="230" y="88" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Event Bus</text>

                    {/* Arrows from Kafka */}
                    <line x1="280" y1="60" x2="340" y2="60" stroke="#fca5a5" strokeWidth="1.5" markerEnd="url(#arrow2)" />
                    <line x1="280" y1="75" x2="340" y2="130" stroke="#fca5a5" strokeWidth="1.5" markerEnd="url(#arrow2)" />
                    <line x1="280" y1="90" x2="340" y2="200" stroke="#fca5a5" strokeWidth="1.5" markerEnd="url(#arrow2)" />
                    <line x1="230" y1="100" x2="230" y2="270" stroke="#fca5a5" strokeWidth="1.5" markerEnd="url(#arrow2)" />

                    {/* Fan-Out Service */}
                    <rect x="340" y="40" width="130" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="405" y="58" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Fan-Out Service</text>
                    <text x="405" y="74" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">256 workers</text>

                    {/* Arrow from Fan-Out to Redis */}
                    <line x1="470" y1="62" x2="530" y2="62" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrow2)" />

                    {/* Timeline Cache (Redis) */}
                    <rect x="530" y="40" width="140" height="45" rx="8" fill="#06b6d4" opacity="0.85" />
                    <text x="600" y="58" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Timeline Cache</text>
                    <text x="600" y="74" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Redis (30 nodes)</text>

                    {/* Arrow from Redis to Feed Assembly */}
                    <line x1="670" y1="62" x2="720" y2="62" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#arrow2)" />

                    {/* Feed Assembly */}
                    <rect x="720" y="40" width="130" height="45" rx="8" fill="#8b5cf6" opacity="0.85" />
                    <text x="785" y="58" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Feed Assembly</text>
                    <text x="785" y="74" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Merge + dedup</text>

                    {/* Trending Service */}
                    <rect x="340" y="110" width="130" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="405" y="128" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Trending Service</text>
                    <text x="405" y="144" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Flink aggregation</text>

                    {/* Search Index */}
                    <rect x="340" y="180" width="130" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="405" y="198" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Search Index</text>
                    <text x="405" y="214" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Elasticsearch</text>

                    {/* Notification */}
                    <rect x="160" y="270" width="140" height="45" rx="8" fill="#f59e0b" opacity="0.85" />
                    <text x="230" y="288" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Notification Svc</text>
                    <text x="230" y="304" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">APNs, FCM</text>

                    {/* Social Graph */}
                    <rect x="530" y="110" width="140" height="45" rx="8" fill="#10b981" opacity="0.85" />
                    <text x="600" y="128" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Social Graph</text>
                    <text x="600" y="144" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Follower lookups</text>

                    {/* Arrow from Social Graph to Fan-Out */}
                    <line x1="530" y1="132" x2="470" y2="75" stroke="#86efac" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrow2)" />

                    {/* Ranking */}
                    <rect x="720" y="110" width="130" height="45" rx="8" fill="#8b5cf6" opacity="0.85" />
                    <text x="785" y="128" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Ranking</text>
                    <text x="785" y="144" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">ML scoring</text>

                    {/* Arrow from Feed Assembly to Ranking */}
                    <line x1="785" y1="85" x2="785" y2="110" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow2)" />

                    {/* Client */}
                    <rect x="720" y="190" width="130" height="45" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="785" y="208" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Client</text>
                    <text x="785" y="224" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Ranked feed</text>

                    {/* Arrow from Ranking to Client */}
                    <line x1="785" y1="155" x2="785" y2="190" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrow2)" />

                    {/* Cassandra storage */}
                    <rect x="20" y="130" width="120" height="45" rx="8" fill="#7c3aed" opacity="0.85" />
                    <text x="80" y="148" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">Cassandra</text>
                    <text x="80" y="164" textAnchor="middle" fill="white" fontSize="9" opacity="0.8">Persistent storage</text>

                    {/* Arrow from Tweet Service to Cassandra */}
                    <line x1="80" y1="100" x2="80" y2="130" stroke="#a78bfa" strokeWidth="1.5" markerEnd="url(#arrow2)" />

                    {/* Timing annotations */}
                    <text x="80" y="210" fill="#94a3b8" fontSize="9" textAnchor="middle">T+0ms: Tweet stored</text>
                    <text x="230" y="250" fill="#94a3b8" fontSize="9" textAnchor="middle">T+50ms: Event published</text>
                    <text x="405" y="250" fill="#94a3b8" fontSize="9" textAnchor="middle">T+100ms: Fan-out begins</text>
                    <text x="600" y="180" fill="#94a3b8" fontSize="9" textAnchor="middle">T+1-5s: Timelines updated</text>
                    <text x="785" y="260" fill="#94a3b8" fontSize="9" textAnchor="middle">T+30ms: Feed served</text>

                    <defs>
                      <marker id="arrow2" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Detailed Tweet Lifecycle with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0ms: User Taps "Tweet"',
                      desc: 'Client sends POST /api/v1/tweets with text and optional media references. Request hits the load balancer, routes to API Gateway. Gateway validates JWT (1ms), checks rate limit (1ms, 300 tweets/15min per user), routes to Tweet Service.',
                    },
                    {
                      title: 'T+20ms: Tweet Stored',
                      desc: 'Tweet Service generates a Snowflake ID (embeds timestamp for chronological ordering without a separate sort). Writes to Cassandra tweets_by_id and tweets_by_user (batch write, CL=LOCAL_QUORUM). Sets tweet object in Redis cache. Returns tweet_id to client. User sees "Posted!" at this point.',
                    },
                    {
                      title: 'T+50ms: Event Published to Kafka',
                      desc: 'Tweet Service publishes TweetCreated event to Kafka (tweet-events topic). Event includes tweet_id, author_id, follower_count, hashtags, and mentions. Kafka acknowledges (acks=all, RF=3). Multiple consumer groups will independently process this event.',
                    },
                    {
                      title: 'T+100ms-5s: Fan-Out to Timeline Caches',
                      desc: 'Fan-Out Service (consumer group 1) picks up the event. Queries Social Graph Service for author\'s follower list. If author has <10K followers, LPUSH tweet_id to each follower\'s Redis timeline list. Uses Redis pipelining (batch 1000 commands). For 5K followers: ~50ms. For 10K: ~100ms. Celebrities are skipped (handled at read time).',
                    },
                    {
                      title: 'T+100ms: Search Index Updated',
                      desc: 'Search Index Service (consumer group 2) picks up the same event. Tokenizes tweet text, extracts hashtags and mentions, and indexes in Elasticsearch. The tweet becomes searchable within ~200ms of creation. This is Twitter\'s "real-time search" capability.',
                    },
                    {
                      title: 'T+100ms: Trending Pipeline Processes',
                      desc: 'Trending Service (consumer group 3) picks up the event. Flink extracts hashtags and n-grams, updates sliding window counters. If a topic crosses the trending threshold, it appears in the trending sidebar within 1-2 minutes.',
                    },
                    {
                      title: 'T+200ms: Notifications Dispatched',
                      desc: 'Notification Service (consumer group 4) extracts @mentions from the tweet. For each mentioned user, creates an in-app notification and sends push notification via APNs/FCM. Mentions are high-priority (instant). Follower notifications for celebrity tweets are batched.',
                    },
                    {
                      title: 'T+varies: Follower Opens Timeline',
                      desc: 'Follower\'s GET /api/v1/timeline/home hits Timeline Service. Push timeline fetched from Redis (<1ms). Celebrity pulls fetched in parallel (~2ms). Merged and deduplicated (~1ms). Hydrated with full tweet objects (~3ms from Redis). Ranked by ML model (~15ms). Post-processed and returned (~2ms). Total: ~30-50ms. User sees the tweet in their ranked feed.',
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
                  <span className="content-section__title-icon">&#128293;</span>
                  Bottlenecks &amp; Mitigations
                </h2>
                <p>
                  A senior engineer doesn&#39;t just design a system -- they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: &#34;What would fail first if traffic doubled?&#34;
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
                        <td>During viral events (elections, sports finals), timeline caches grow beyond cluster capacity as every user checks the app</td>
                        <td>LRU eviction policy evicts least-recently-accessed timelines. Fall back to Cassandra for evicted users. Cap timeline lists at 800 entries.</td>
                        <td>Redis OOM kills. Timeline reads degrade to Cassandra (5-10x slower but functional). Graceful degradation, not total failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Fan-out workers cannot keep up during traffic spikes. A World Cup goal generates 50K tweets/sec (10x normal), each needing fan-out.</td>
                        <td>Auto-scale consumer instances (Kafka rebalances partitions). Pre-provision extra capacity before known events. Kafka retains messages for 7 days -- no data loss during lag.</td>
                        <td>Timeline updates delayed by minutes instead of seconds. Users see stale feeds. Trending data lags. Recovers automatically once consumers catch up.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Partition (Celebrity Account)</td>
                        <td>Celebrity&#39;s tweet goes viral. 50M users simultaneously request the same tweet object from Redis.</td>
                        <td>Read replicas for hot keys. Redis Cluster replicates popular tweet objects across multiple nodes. Local in-memory cache (L1) on each Timeline Service instance with 5s TTL absorbs 90% of reads.</td>
                        <td>Single Redis node overwhelmed, increasing latency for all keys on that shard. Cascading timeouts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Graph Hotspot</td>
                        <td>Fan-out workers simultaneously request follower lists for trending authors. 100 workers all query @elonmusk&#39;s 180M follower list.</td>
                        <td>Cache follower lists in Redis with 60s TTL. Follower list queries are paginated (5K per page). Workers share a distributed lock -- only one worker fetches the list, others wait for cache population.</td>
                        <td>Social Graph Service overwhelmed by duplicate queries. Fan-out stalls for all tweets, not just celebrity ones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ranking Service Overload</td>
                        <td>ML inference at 600K QPS x 300 candidates = 180M scores/sec. A model update bug increases inference time from 0.05ms to 5ms.</td>
                        <td>Circuit breaker falls back to chronological ordering if ranking latency exceeds 50ms. Shadow deployment: new models serve 1% of traffic, monitored for latency regression, before full rollout.</td>
                        <td>Timeline latency jumps from 50ms to 5000ms+. All timeline reads timeout. Users see error screens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch Indexing Lag</td>
                        <td>500M tweets/day indexing. During a spike, the indexing queue backs up, and search results lag behind real-time.</td>
                        <td>Separate real-time index (last 24h, in-memory) from archive index (disk-based). Real-time index is smaller, faster, and absorbs spikes. Merge to archive daily.</td>
                        <td>Search results miss recent tweets. Users searching for breaking news see stale results. Trust in platform erodes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: &#34;The
                    biggest risk in this design is fan-out worker lag during global events. Here is how I
                    would mitigate it with pre-provisioned capacity and graceful degradation to chronological
                    ordering...&#34; This instantly signals senior-level thinking.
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
                  <span className="content-section__title-icon">&#9878;&#65039;</span>
                  Trade-offs &amp; Key Decisions
                </h2>
                <p>
                  Every architectural decision is a trade-off. The mark of a senior engineer is not
                  making the &#34;right&#34; choice -- it&#39;s being able to <strong>articulate what you&#39;re giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&#39;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid fan-out (push + pull)</td>
                        <td>Bounded write amplification, fast reads for all users, celebrity tweets handled gracefully</td>
                        <td>Two code paths to maintain, increased read-time complexity for users following celebrities, threshold tuning</td>
                        <td>Without hybrid, either celebrity tweets take 30+ minutes to propagate (pure push) or all timeline reads require 500+ DB queries (pure pull). The complexity is the unavoidable cost of scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for timelines</td>
                        <td>10x higher throughput, async processing, fault isolation between services</td>
                        <td>Tweets appear in timelines 1-5 seconds after posting, not instantly</td>
                        <td>Users do not notice a 3-second delay on a feed they check a few times a day. They absolutely notice if the app is slow or unavailable. Availability trumps instant consistency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ranked timeline over chronological</td>
                        <td>20-30% higher engagement, 60% reduction in missed important tweets, better advertiser value</td>
                        <td>Reduced transparency (users do not understand why they see what they see), ML infrastructure cost, potential filter bubbles</td>
                        <td>At 2,000+ tweets/day from followed accounts, chronological order means users miss 95% of content. Ranking surfaces the most relevant 5%. The engagement data overwhelmingly supports this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cassandra over PostgreSQL for tweets</td>
                        <td>Linear horizontal scaling, no single point of failure, excellent write throughput, tunable consistency</td>
                        <td>No JOINs, no ad-hoc queries, limited secondary index support, operational complexity</td>
                        <td>Tweet access patterns are always by tweet_id or user_id + time range. We never need cross-table JOINs. The access pattern fits Cassandra perfectly, and the scale demands it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Denormalized social graph (two tables)</td>
                        <td>O(1) lookups for both &#34;who do I follow&#34; and &#34;who follows me&#34;</td>
                        <td>2x storage, must keep both copies in sync, risk of inconsistency during failures</td>
                        <td>Storage cost: ~25.6TB x 2 = ~51.2TB. At $0.023/GB/month, that is ~$1,200/month. A single cross-partition query at 600K QPS would require 100x the compute cost. Storage is cheap; latency is not.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink for trending over batch processing</td>
                        <td>Real-time trending (1-2 minute freshness), sliding window support, exactly-once semantics</td>
                        <td>Operational complexity of managing a stream processing cluster, harder debugging than batch</td>
                        <td>Trending topics must reflect real-time conversation. A batch job running every 15 minutes would miss fast-moving events entirely. During breaking news, trends shift in seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices over monolith</td>
                        <td>Independent scaling, independent deployment, team autonomy, fault isolation</td>
                        <td>Network overhead, distributed tracing complexity, data consistency challenges, operational burden</td>
                        <td>Twitter has 1000+ engineers across dozens of teams. A monolith would require every team to deploy to the same codebase. The fan-out service needs 256 instances; the trending service needs 10. Coupling them wastes resources.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    This social media feed system is an <strong>AP system</strong> (Availability + Partition
                    Tolerance) for the timeline path. During a network partition between US and EU data centers,
                    both regions continue serving timelines (availability), but a tweet created in the US may
                    not appear in EU timelines for several minutes (consistency is sacrificed). This is the
                    correct trade-off: a user in London seeing a 2-minute-old timeline is acceptable. The app
                    being unavailable is not.
                    <br /><br />
                    Exception: User authentication uses <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    with synchronous replication -- this is a <strong>CP subsystem</strong> within an AP system.
                    We cannot allow a user to log in with a revoked session or bypass 2FA due to replication lag.
                  </div>
                </div>

                <div className="grid grid--2" style={{ marginTop: 24 }}>
                  {[
                    {
                      icon: '\u2696\uFE0F',
                      title: 'Horizontal Scaling',
                      desc: 'Each microservice auto-scales independently. Fan-out workers scale to 256+ instances during global events. Timeline Service scales based on read QPS. Trending Service scales with tweet volume. No single service is a bottleneck for another.',
                    },
                    {
                      icon: '\u26A1',
                      title: 'Multi-Tier Caching',
                      desc: 'L1: In-process cache on service instances (5s TTL). L2: Redis cluster (timeline cache, tweet cache). L3: Cassandra (persistent fallback). L4: S3 (media). Each tier absorbs 90%+ of misses from the tier above. By L3, only ~0.1% of requests touch the persistent store.',
                    },
                    {
                      icon: '\uD83D\uDD00',
                      title: 'Database Sharding',
                      desc: 'Cassandra uses consistent hashing for automatic data distribution. Adding a new node only moves 1/N of the data. PostgreSQL for users is sharded by user_id with Vitess or Citus. Each shard handles ~10K QPS independently.',
                    },
                    {
                      icon: '\uD83C\uDF10',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active data centers in US-East, EU-West, AP-Southeast. Each region has full read capability with local Redis and Cassandra replicas. Writes route to nearest region and replicate asynchronously. Users get <50ms latency from any location.',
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

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128218;</span>
                  References &amp; Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>&#34;The Architecture Twitter Uses to Deal with 150M Active Users&#34; - High Scalability</li>
                  <li><span>2.</span>&#34;How Twitter Uses Redis to Scale - 105TB RAM, 39MM QPS&#34; - Twitter Engineering Blog</li>
                  <li><span>3.</span>&#34;Designing Data-Intensive Applications&#34; by Martin Kleppmann (O&#39;Reilly) -- Chapters 5-6 on replication and partitioning, Chapter 11 on stream processing</li>
                  <li><span>4.</span>&#34;System Design Interview Vol. 1&#34; by Alex Xu -- Chapter 11: Design a News Feed System</li>
                  <li><span>5.</span>&#34;Twitter&#39;s Recommendation Algorithm&#34; - Open-sourced on GitHub (2023), detailing the ranking pipeline</li>
                  <li><span>6.</span>&#34;Kafka: The Definitive Guide&#34; by Neha Narkhede, Gwen Shapira, Todd Palino -- Event-driven architectures at scale</li>
                  <li><span>7.</span>&#34;Manhattan: Twitter&#39;s Real-Time, Multi-Tenant Distributed Database&#34; - Twitter Engineering</li>
                  <li><span>8.</span>&#34;Earlybird: Real-Time Search at Twitter&#34; - Research paper on Twitter&#39;s search architecture</li>
                  <li><span>9.</span>&#34;The Log: What Every Software Engineer Should Know&#34; by Jay Kreps (LinkedIn/Kafka)</li>
                  <li><span>10.</span>&#34;TAO: Facebook&#39;s Distributed Data Store for the Social Graph&#34; -- Applicable to social graph design patterns</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '\u26A1' },
                    { id: 'kafka', name: 'Kafka', icon: '\uD83D\uDCE8' },
                    { id: 'cassandra', name: 'Cassandra', icon: '\uD83D\uDC41\uFE0F' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '\uD83D\uDC18' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '\uD83D\uDD0D' },
                    { id: 'flink', name: 'Apache Flink', icon: '\uD83C\uDF0A' },
                    { id: 's3', name: 'AWS S3', icon: '\uD83E\uDEA3' },
                    { id: 'prometheus', name: 'Prometheus', icon: '\uD83D\uDCCA' },
                    { id: 'grafana', name: 'Grafana', icon: '\uD83D\uDCC8' },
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

export default SocialMediaFeed;
