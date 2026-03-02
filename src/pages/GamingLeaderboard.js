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
  { id: 'sorted-sets', label: 'Sorted Set Architecture' },
  { id: 'sharding', label: 'Sharding Strategies' },
  { id: 'time-windowed', label: 'Time-Windowed Leaderboards' },
  { id: 'relative-ranking', label: 'Relative Ranking' },
  { id: 'anti-cheat', label: 'Anti-Cheat & Validation' },
  { id: 'historical', label: 'Historical & Analytics' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function GamingLeaderboard() {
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
            <h1 className="problem-detail__title">Design a Gaming Leaderboard System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #56</span>
              <span className="problem-detail__meta-item">45 min read</span>
              <span className="problem-detail__meta-item">Riot Games, Supercell, Epic Games, Roblox, Amazon</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--distributed">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a real-time leaderboard system that ranks millions of players globally</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100M+ players, 500K concurrent, 50K score updates/sec</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Real-time ranking, time-windowed resets, around-me queries, anti-cheat</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Redis Sorted Sets, Kafka, PostgreSQL, sharded clusters</span>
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
                  A gaming leaderboard is a real-time ranking system that displays player standings based on
                  scores, ratings, or other competitive metrics. Leaderboards exist in virtually every competitive
                  game, from mobile titles like Clash Royale to PC games like League of Legends and Fortnite.
                  They drive engagement, foster competition, and serve as the backbone of ranked play.
                </p>
                <p>
                  At scale, a leaderboard is deceptively hard. The naive approach — sorting a database table by
                  score — works for 1,000 players. When you have <strong>100 million players</strong> with{' '}
                  <strong>50,000 score updates per second</strong>, a simple ORDER BY query takes minutes and
                  a rank lookup requires a full table scan. The system must return any player{"'"}s rank in under
                  10 milliseconds while handling concurrent score mutations from hundreds of thousands of
                  active game sessions.
                </p>
                <p>
                  This problem is a favorite at gaming companies like Riot Games, Supercell, Epic Games, and
                  Roblox, but also appears at Amazon (for product rankings), Netflix (for content rankings), and
                  any company that needs to rank entities at scale. It tests your knowledge of specialized data
                  structures, caching strategies, and distributed systems design.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    {' '}Start by clarifying what kind of leaderboard your interviewer wants. A global all-time
                    leaderboard, a daily/weekly reset leaderboard, a friends-only leaderboard, or a regional
                    leaderboard each have different access patterns and constraints. Ask about the expected
                    player count, update frequency, and latency requirements before designing.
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
                  mental model a senior engineer or interviewer expects you to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Operations
                </h3>
                <p>
                  Before choosing any technology, identify what the system fundamentally does. A leaderboard,
                  stripped to its core, performs four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Score Submission:</strong> A game server reports a player{"'"}s new score after a match ends.</li>
                  <li><strong>Rank Lookup:</strong> A player queries their own rank among all players.</li>
                  <li><strong>Top-N Query:</strong> The client requests the top 100 (or top 1000) players globally.</li>
                  <li><strong>Around-Me Query:</strong> A player wants to see the 10 players immediately above and below them.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: <strong>operations 2, 3, and 4 are all read
                  operations that depend on a sorted ordering</strong>. The data structure we choose must support
                  efficient insertion into a sorted collection and efficient rank queries. This immediately
                  points us toward sorted sets, skip lists, or balanced binary search trees — not hash maps or
                  unsorted arrays.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer{"'"}s Perspective</strong>
                    {' '}When a candidate immediately says "I{"'"}d use Redis sorted sets" without explaining why,
                    the interviewer cannot distinguish between someone who understands the problem and someone
                    who memorized the answer. Starting from the operations and deriving the data structure
                    demonstrates genuine understanding.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. Ranking sub-problems by complexity tells us where
                  to invest our design effort:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It{"'"}s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Ranking at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Computing rank for 100M players requires a sorted data structure where insertion and rank lookup are both sub-logarithmic. A naive SQL ORDER BY on 100M rows takes 30+ seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-Windowed Resets</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Daily, weekly, and seasonal leaderboards must reset atomically. Archiving 100M entries while simultaneously creating a fresh leaderboard without downtime is a concurrency challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sharding a Sorted Set</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Sorted sets are inherently global — splitting them across shards breaks ranking. You cannot know a player{"'"}s global rank by looking at only one shard. Requires careful sharding by score range.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Anti-Cheat Score Validation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Validating that submitted scores are legitimate requires server-side game state verification, statistical anomaly detection, and replay validation. False positives ruin the player experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Around-Me Queries</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Fetching players near a given rank requires efficient range queries on the sorted structure. Trivial in Redis sorted sets but hard when sharded across multiple nodes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Real-time ranking at scale is the defining challenge. This is
                  where 50% or more of the design discussion should focus. The data structure choice for
                  ranking drives every other architectural decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers eliminate options and force technology choices. We calculate requirements and
                  let them dictate the architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>50K score updates/sec</strong> — A single PostgreSQL instance handles roughly 10K
                    writes/sec with indexing. Updating a score and re-sorting a B-tree index on 100M rows is
                    far slower than that. This rules out relational databases for the hot ranking path.
                  </li>
                  <li>
                    <strong>Sub-10ms rank lookups</strong> — Even with an index, SELECT COUNT(*) WHERE score
                    &gt; X on 100M rows takes hundreds of milliseconds. We need an in-memory data structure
                    where rank is a first-class operation, not a derived computation.
                  </li>
                  <li>
                    <strong>100M entries in the sorted set</strong> — Each entry is roughly 64 bytes (player
                    ID + score + metadata pointer). Total: 6.4 GB. This fits in a single Redis instance{"'"}s
                    memory (typical: 64-256 GB). But ZADD on a 100M-entry set takes roughly 1 microsecond,
                    and ZRANK takes roughly 1 microsecond. At 50K ops/sec, a single Redis instance can handle
                    the load.
                  </li>
                  <li>
                    <strong>Multiple leaderboards</strong> — If we have daily, weekly, seasonal, all-time, and
                    per-region leaderboards, we multiply the memory by 10-20x. Now we need 64-128 GB across
                    multiple Redis nodes. Sharding becomes necessary.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation</strong>
                    {' '}The math leads us directly to <TechTooltip techId="redis">Redis</TechTooltip> sorted
                    sets. We did not start with "let{"'"}s use Redis." We started with the requirements (50K
                    updates/sec, sub-10ms rank lookup, 100M entries) and the only data structure that satisfies
                    all three constraints is a skip list — which is exactly what Redis sorted sets implement
                    under the hood. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  Now we can reason about the full system architecture. The process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the data flow from game server to leaderboard display. Identify the score ingestion pipeline, the ranking engine, and the query API. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Ranking Engine',
                      desc: 'Zoom into Redis sorted sets. Explain ZADD, ZRANK, ZRANGE, ZREVRANGE. Show why skip lists give O(log N) for all operations. This is where you prove depth.',
                    },
                    {
                      title: 'Handle Scale with Sharding',
                      desc: 'Design the sharding strategy for when a single Redis instance is not enough. Score-range sharding preserves global ranking. Hash sharding does not — explain why.',
                    },
                    {
                      title: 'Time-Windowed Leaderboards',
                      desc: 'Design the reset mechanism. Show how to atomically swap leaderboards, archive old data, and handle the thundering herd of score submissions at the start of a new period.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your Redis cluster have enough memory for all leaderboard variants? Does the archival pipeline handle 100M rows in the reset window? Numbers catch wishful thinking.',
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
                    {' '}Many candidates jump to "just use a database with an index on score." This works for
                    prototype-scale (10K players) but collapses at production scale (100M players). The
                    interviewer is testing whether you understand why a B-tree index does not give you O(log N)
                    rank lookups — it gives you O(log N) point lookups, but computing rank (position in the
                    sorted order) still requires counting all entries above you.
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
                  Before diving into the design, we define the functional and non-functional requirements.
                  In an interview, discuss these with your interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Submit and update player scores in real time</li>
                      <li>Retrieve a player{"'"}s current rank among all players</li>
                      <li>Fetch the top-N players globally (top 10, top 100, top 1000)</li>
                      <li>Display nearby players (around-me query: +/- 10 ranks)</li>
                      <li>Support time-windowed leaderboards (daily, weekly, seasonal)</li>
                      <li>Support multiple game modes and regions</li>
                      <li>Archive historical leaderboards for past seasons</li>
                      <li>Validate scores against cheating and manipulation</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Low-latency rank lookups (less than 10ms p99)</li>
                      <li>High availability (99.99% uptime during game events)</li>
                      <li>Support 100M+ total ranked players</li>
                      <li>Handle 50K+ score updates per second at peak</li>
                      <li>Horizontal scalability for future growth</li>
                      <li>Eventual consistency acceptable (1-2 second rank lag)</li>
                      <li>Durable score history (no data loss on crash)</li>
                      <li>Graceful degradation during traffic spikes (game launches, tournaments)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\""}Sub-10ms rank lookups{"\""}:</strong> This single requirement eliminates all
                    database-based solutions for the hot path. Even with an index, SQL databases cannot compute
                    rank (positional count) in under 10ms on 100M rows. We need an in-memory data structure
                    where rank is a native O(log N) operation — this forces us toward Redis sorted sets.
                    <br /><br />
                    <strong>{"\""}Eventual consistency acceptable{"\""}:</strong> This unlocks asynchronous score
                    ingestion via a message queue. If we needed strong consistency (every score update instantly
                    reflected in rankings), we would need synchronous writes blocking the game server. Accepting
                    1-2 seconds of lag lets us buffer and batch score updates through{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>, protecting the ranking engine from traffic spikes.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    {' '}For this design, we focus on the core ranking system: score ingestion, real-time ranking,
                    time-windowed resets, and anti-cheat validation. We will not cover matchmaking, ELO/MMR
                    calculation algorithms, or social features (friends leaderboards) in detail, though we will
                    note how they integrate into the architecture.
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
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Total Ranked Players</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Concurrent Players</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K/s</div>
                    <div className="estimation-card__label">Peak Score Updates</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">200K/s</div>
                    <div className="estimation-card__label">Peak Rank Reads</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Score Update QPS</td>
                        <td>500K concurrent / 10s avg match cadence</td>
                        <td><code>~50,000</code></td>
                        <td>A single Redis instance handles 100K+ ops/sec. Fits within one node for a single leaderboard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rank Read QPS</td>
                        <td>500K concurrent x 0.4 reads/sec</td>
                        <td><code>~200,000</code></td>
                        <td>4x the write volume. Reads dominate. Read replicas or caching the top-N can reduce load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sorted Set Memory (single)</td>
                        <td>100M entries x 64 bytes (member + score)</td>
                        <td><code>~6.4 GB</code></td>
                        <td>Fits in a single Redis instance. No sharding needed for one leaderboard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Memory (all boards)</td>
                        <td>6.4 GB x 20 leaderboard variants</td>
                        <td><code>~128 GB</code></td>
                        <td>Exceeds single node. Need a Redis cluster (3-5 nodes at 64 GB each) or sharding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Score Events</td>
                        <td>50K/s x 86,400s (avg 30K/s sustained)</td>
                        <td><code>~2.6B events/day</code></td>
                        <td>Need durable event storage for audit and replay. Kafka retention of 7 days = 18.2B events.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Historical Archive (per season)</td>
                        <td>100M players x 256 bytes per record</td>
                        <td><code>~25.6 GB per season</code></td>
                        <td>Fits in PostgreSQL or Cassandra. 10 seasons/year = 256 GB/year. Manageable for relational storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ZADD Latency (100M set)</td>
                        <td>O(log 100M) = ~27 operations in skip list</td>
                        <td><code>~1 microsecond</code></td>
                        <td>Redis sorted set operations are extremely fast. Single-threaded model avoids lock contention.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: A Single Redis Instance Can Handle One Leaderboard</strong>
                    {' '}The math shows that 100M entries at 64 bytes each is only 6.4 GB — well within a single
                    Redis node{"'"}s capacity. And at 50K ZADD operations/sec, a single Redis instance (capable of
                    100K+ ops/sec) has headroom. The complexity arises not from one leaderboard, but from
                    having 20+ leaderboard variants (daily, weekly, seasonal, per-region, per-mode) running
                    simultaneously, multiplying memory and throughput requirements.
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
                  Every component in the architecture diagram exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Redis Sorted Sets (not a Database)?',
                      desc: 'Constraint: sub-10ms rank lookup on 100M entries. A SQL database with a B-tree index on score can find rows by score value in O(log N), but computing rank (the position in sorted order) requires counting all rows with a higher score — O(N) in the worst case, or O(log N) with specialized indexing that most databases lack. Redis sorted sets use a skip list + hash table combination that provides ZRANK in O(log N) natively. At 100M entries, that is ~27 skip list traversals at ~40ns each = ~1 microsecond. No SQL database comes close.',
                    },
                    {
                      title: 'Why Kafka for Score Ingestion (not Direct Writes)?',
                      desc: 'Constraint: 50K score updates/sec from thousands of game servers, with no data loss. If every game server wrote directly to Redis, a Redis outage would lose scores permanently. Kafka provides durable message buffering: scores are first written to Kafka (persisted to disk with replication), then consumed by the ranking service and applied to Redis. If Redis crashes, scores are replayed from Kafka. Kafka also absorbs traffic spikes — during a game launch event (500K simultaneous match completions), Kafka queues the burst while consumers process at a steady rate.',
                    },
                    {
                      title: 'Why a Score Validation Service?',
                      desc: 'Constraint: competitive integrity. If any client can submit arbitrary scores, cheaters will dominate the leaderboard, driving legitimate players away. The Score Validation Service sits between Kafka and Redis, verifying each score against server-side game state, statistical models (is this score physically possible given the game rules?), and replay data. Only validated scores reach the ranking engine. This adds ~50ms of latency to score ingestion — acceptable since we already accept eventual consistency.',
                    },
                    {
                      title: 'Why PostgreSQL for Historical Data (not Redis)?',
                      desc: 'Constraint: historical leaderboards must be queryable (e.g., "show me Season 5 top 100" or "show player X\'s rank history over time") but are rarely accessed. Storing historical data in Redis wastes expensive RAM on cold data. PostgreSQL provides SQL querying, ACID transactions for archival writes, and cheap SSD-based storage. 256 GB/year of historical data is trivial for PostgreSQL.',
                    },
                    {
                      title: 'Why a Leaderboard API Gateway?',
                      desc: 'Constraint: game clients across mobile, PC, and console platforms need a unified interface. The API Gateway provides a single REST/gRPC entry point, handles authentication (JWT tokens from the game client), rate limiting (prevent bots from scraping the full leaderboard), and routes requests to the appropriate leaderboard shard. Without it, every game client would need to know the Redis topology.',
                    },
                    {
                      title: 'Why Monitoring with Prometheus and Grafana?',
                      desc: 'Constraint: leaderboard outages during tournaments are catastrophic — they make gaming news headlines and damage the studio\'s reputation. Prometheus scrapes metrics (Redis memory usage, ZADD latency percentiles, Kafka consumer lag, validation rejection rates) every 15 seconds. Grafana dashboards and alerting catch anomalies before they become outages. Without observability, you are flying blind at scale.',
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
                    {' '}Notice that we did not start with "let{"'"}s use Redis" or "let{"'"}s use Kafka." We started
                    with constraints (latency, throughput, durability) and derived the technology choices.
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
                  Now that we have justified every component, here is how they connect. The system follows an
                  event-driven architecture where score submissions flow through a validation and ingestion
                  pipeline before reaching the{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> ranking engine. Read queries are served
                  directly from Redis with sub-millisecond latency.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 960 620" style={{ width: '100%', maxWidth: 960, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="480" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Gaming Leaderboard System Architecture</text>

                    {/* Game Servers */}
                    <rect x="40" y="60" width="140" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="110" y="82" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Game Server 1</text>
                    <text x="110" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">Match Results</text>

                    <rect x="200" y="60" width="140" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="270" y="82" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Game Server 2</text>
                    <text x="270" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">Match Results</text>

                    <rect x="360" y="60" width="140" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="430" y="82" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Game Server N</text>
                    <text x="430" y="98" textAnchor="middle" fill="#94a3b8" fontSize="9">Match Results</text>

                    {/* Arrows from game servers to Score Service */}
                    <line x1="110" y1="110" x2="270" y2="160" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="270" y1="110" x2="270" y2="160" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="430" y1="110" x2="270" y2="160" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Score Ingestion Service */}
                    <rect x="190" y="160" width="160" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="270" y="182" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Score Service</text>
                    <text x="270" y="198" textAnchor="middle" fill="#94a3b8" fontSize="9">Ingestion + Batching</text>

                    {/* Arrow to Kafka */}
                    <line x1="270" y1="210" x2="270" y2="260" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Kafka */}
                    <rect x="170" y="260" width="200" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                    <text x="270" y="284" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">Kafka</text>
                    <text x="270" y="302" textAnchor="middle" fill="#94a3b8" fontSize="9">score-events topic (durable buffer)</text>

                    {/* Arrow from Kafka to Validation */}
                    <line x1="270" y1="315" x2="270" y2="355" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Score Validation */}
                    <rect x="180" y="355" width="180" height="50" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
                    <text x="270" y="377" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Score Validation</text>
                    <text x="270" y="393" textAnchor="middle" fill="#94a3b8" fontSize="9">Anti-Cheat + Anomaly Detection</text>

                    {/* Arrow from Validation to Redis */}
                    <line x1="270" y1="405" x2="480" y2="450" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />
                    <text x="360" y="420" textAnchor="middle" fill="#6ee7b7" fontSize="9">Validated Scores</text>

                    {/* Rejected path */}
                    <line x1="270" y1="405" x2="100" y2="450" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead-red)" />
                    <text x="170" y="420" textAnchor="middle" fill="#fca5a5" fontSize="9">Rejected</text>

                    {/* Audit Log (rejected) */}
                    <rect x="30" y="445" width="140" height="45" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="100" y="465" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Audit Log</text>
                    <text x="100" y="480" textAnchor="middle" fill="#94a3b8" fontSize="8">Cheat Detection DB</text>

                    {/* Redis Sorted Sets */}
                    <rect x="410" y="435" width="200" height="65" rx="10" fill="#1e293b" stroke="#10b981" strokeWidth="2.5" />
                    <text x="510" y="458" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Redis Sorted Sets</text>
                    <text x="510" y="475" textAnchor="middle" fill="#94a3b8" fontSize="9">ZADD / ZRANK / ZRANGE</text>
                    <text x="510" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">O(log N) all operations</text>

                    {/* Arrow from Redis to Leaderboard API */}
                    <line x1="610" y1="467" x2="680" y2="467" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* Leaderboard API */}
                    <rect x="680" y="440" width="160" height="55" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                    <text x="760" y="462" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Leaderboard API</text>
                    <text x="760" y="478" textAnchor="middle" fill="#94a3b8" fontSize="9">REST / gRPC Gateway</text>

                    {/* Arrow from API to Client */}
                    <line x1="760" y1="495" x2="760" y2="545" stroke="#6366f1" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Game Client */}
                    <rect x="680" y="545" width="160" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="760" y="567" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Game Clients</text>
                    <text x="760" y="583" textAnchor="middle" fill="#94a3b8" fontSize="9">Mobile / PC / Console</text>

                    {/* Archival Pipeline */}
                    <line x1="510" y1="500" x2="510" y2="545" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />
                    <text x="510" y="535" textAnchor="middle" fill="#fbbf24" fontSize="9">Season End Archive</text>

                    {/* PostgreSQL Archive */}
                    <rect x="430" y="555" width="160" height="50" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="2" />
                    <text x="510" y="577" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="510" y="593" textAnchor="middle" fill="#94a3b8" fontSize="9">Historical Archives</text>

                    {/* Analytics Pipeline from Kafka */}
                    <line x1="370" y1="287" x2="680" y2="287" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />
                    <text x="525" y="280" textAnchor="middle" fill="#fbbf24" fontSize="9">Analytics Stream</text>

                    {/* Analytics */}
                    <rect x="680" y="265" width="160" height="45" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="760" y="285" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Analytics Pipeline</text>
                    <text x="760" y="299" textAnchor="middle" fill="#94a3b8" fontSize="8">Score distribution, trends</text>

                    {/* Monitoring */}
                    <rect x="680" y="340" width="160" height="45" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="760" y="360" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Prometheus + Grafana</text>
                    <text x="760" y="374" textAnchor="middle" fill="#94a3b8" fontSize="8">Metrics, Alerts, Dashboards</text>

                    {/* Monitoring arrows */}
                    <line x1="610" y1="460" x2="680" y2="380" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="370" y1="300" x2="680" y2="360" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#6366f1" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Game Server Layer',
                      desc: 'Authoritative game servers run the actual match logic. When a match ends, the server computes the final score server-side (never trust the client) and publishes a score event. Why server-side scoring? Because any client-computed score can be tampered with. The game server is the single source of truth for match outcomes.',
                    },
                    {
                      title: 'Score Ingestion Layer (Score Service + Kafka)',
                      desc: 'The Score Service receives score submissions, performs basic validation (format, auth token), and publishes to Kafka. Why not write directly to Redis? Because Kafka provides durability (scores survive Redis restarts), backpressure (absorbs traffic spikes), and fan-out (the same score event feeds the ranking engine, analytics pipeline, and audit log simultaneously).',
                    },
                    {
                      title: 'Validation Layer (Score Validation Service)',
                      desc: 'Consumes from Kafka and validates each score against anti-cheat rules before forwarding to Redis. Why a separate service? Because validation logic is complex (statistical models, replay analysis, rate limiting) and evolves independently from the ranking engine. Separating it means the anti-cheat team can deploy new detection models without touching the ranking code.',
                    },
                    {
                      title: 'Ranking Engine (Redis Sorted Sets)',
                      desc: 'The core data structure. Each leaderboard is a Redis sorted set where the member is the player ID and the score is the ranking metric. ZADD inserts or updates in O(log N). ZRANK returns rank in O(log N). ZRANGE returns top-N in O(log N + M). This is the only component that must be in-memory for performance.',
                    },
                    {
                      title: 'Query Layer (Leaderboard API)',
                      desc: 'A stateless REST/gRPC service that translates client requests into Redis commands. Handles authentication, rate limiting, response formatting, and caching of top-N results. Why stateless? Because it allows horizontal scaling — add more API instances behind a load balancer as read traffic grows.',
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

          {/* ============ SORTED SET ARCHITECTURE ============ */}
          <section id="sorted-sets">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Deep Dive: Redis Sorted Set Architecture
                </h2>
                <p>
                  The <TechTooltip techId="redis">Redis</TechTooltip> sorted set is the heart of the leaderboard
                  system. Understanding its internal data structure is essential to explaining why it outperforms
                  every alternative for ranking workloads.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  How Redis Sorted Sets Work Internally
                </h3>
                <p>
                  A Redis sorted set (ZSET) is implemented as a <strong>skip list + hash table</strong> dual
                  data structure. The skip list maintains elements in sorted order by score, providing O(log N)
                  insertion, deletion, and range queries. The hash table provides O(1) score lookups by member.
                  Together, they enable all leaderboard operations in optimal time complexity.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Redis Command</th>
                        <th>Time Complexity</th>
                        <th>What It Does for the Leaderboard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Submit Score</td>
                        <td><code>ZADD leaderboard score player_id</code></td>
                        <td><code>O(log N)</code></td>
                        <td>Inserts or updates a player{"'"}s score. If the player already exists, the score is updated and the element repositioned in the skip list. At 100M entries, ~27 skip list node traversals.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get Rank</td>
                        <td><code>ZREVRANK leaderboard player_id</code></td>
                        <td><code>O(log N)</code></td>
                        <td>Returns the 0-based rank of a player in descending score order. The skip list stores span metadata at each level, enabling rank computation without counting elements. Instant rank lookup for any of 100M players.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Top N</td>
                        <td><code>ZREVRANGE leaderboard 0 N-1 WITHSCORES</code></td>
                        <td><code>O(log N + M)</code></td>
                        <td>Returns the top N players with scores in descending order. Log N to find the starting position, then M sequential reads. Top 100 from 100M entries: ~27 + 100 operations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Around Me</td>
                        <td><code>ZREVRANGE leaderboard rank-10 rank+10 WITHSCORES</code></td>
                        <td><code>O(log N + M)</code></td>
                        <td>First get the player{"'"}s rank with ZREVRANK, then fetch 21 entries centered on that rank. Two Redis commands, total latency under 1ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Get Score</td>
                        <td><code>ZSCORE leaderboard player_id</code></td>
                        <td><code>O(1)</code></td>
                        <td>Retrieves a player{"'"}s current score via the hash table. Constant time regardless of leaderboard size.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Count in Range</td>
                        <td><code>ZCOUNT leaderboard min_score max_score</code></td>
                        <td><code>O(log N)</code></td>
                        <td>Counts players within a score range. Useful for tier/division calculations (e.g., "how many players are in Gold tier?").</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Remove Player</td>
                        <td><code>ZREM leaderboard player_id</code></td>
                        <td><code>O(log N)</code></td>
                        <td>Removes a banned or inactive player from the leaderboard. All other players{"'"} ranks automatically adjust.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Not Alternatives?
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Alternative</th>
                        <th>Rank Lookup</th>
                        <th>Score Update</th>
                        <th>Why It Fails</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SQL with B-tree Index</td>
                        <td><code>O(N) — COUNT(*)</code></td>
                        <td><code>O(log N)</code></td>
                        <td>B-tree indexes enable fast point lookups, but rank requires counting all rows above the target score. On 100M rows, this takes 200-500ms — 50x too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-Memory Sorted Array</td>
                        <td><code>O(log N) — binary search</code></td>
                        <td><code>O(N) — shift elements</code></td>
                        <td>Insertion requires shifting all elements after the insertion point. At 100M entries, updating a score shifts ~50M elements on average — seconds of CPU time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Balanced BST (AVL/Red-Black)</td>
                        <td><code>O(N) — in-order traversal</code></td>
                        <td><code>O(log N)</code></td>
                        <td>Standard BSTs do not store subtree sizes. Computing rank requires traversing from root to the node, counting left subtree sizes. Order-statistic trees fix this but are not available in standard databases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Sorted Set (Skip List)</td>
                        <td><code>O(log N) — span metadata</code></td>
                        <td><code>O(log N)</code></td>
                        <td>The skip list stores "span" information at each level, allowing rank computation by summing spans during traversal. This is the key innovation that makes ZRANK O(log N).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Commands — Leaderboard Operations</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Submit a score (upsert — updates if player exists)
ZADD leaderboard:global:season_12 8750 "player:abc123"

# Get player's rank (0-based, descending order)
ZREVRANK leaderboard:global:season_12 "player:abc123"
# → 4271  (meaning rank #4272, 1-indexed)

# Get top 10 players with scores
ZREVRANGE leaderboard:global:season_12 0 9 WITHSCORES
# → ["player:xyz", "9999", "player:def", "9985", ...]

# Around-me: get 10 players above and below rank 4271
ZREVRANGE leaderboard:global:season_12 4261 4281 WITHSCORES

# Increment score (atomic add, useful for cumulative leaderboards)
ZINCRBY leaderboard:daily:2026-02-16 150 "player:abc123"

# Count players in a score range (e.g., "Gold tier" = 3000-4999)
ZCOUNT leaderboard:global:season_12 3000 4999
# → 2847103  (2.8M players in Gold)

# Total players on the leaderboard
ZCARD leaderboard:global:season_12
# → 100000000`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Performance at Scale</strong>
                    <br />
                    A single Redis instance with 100M entries in a sorted set uses approximately 6.4 GB of
                    memory. ZADD operations complete in ~1 microsecond. ZREVRANK completes in ~1 microsecond.
                    A single Redis instance can handle over 100,000 sorted set operations per second. Our 50K
                    write + 200K read workload is within a single node{"'"}s capacity for one leaderboard — the
                    challenge only arises when managing 20+ simultaneous leaderboard variants.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SHARDING STRATEGIES ============ */}
          <section id="sharding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Deep Dive: Sharding Strategies for Global Leaderboards
                </h2>
                <p>
                  When a single <TechTooltip techId="redis">Redis</TechTooltip> instance cannot hold all
                  leaderboard variants in memory (128+ GB across 20 boards), or when throughput exceeds a
                  single node{"'"}s capacity, we must shard. But sharding a sorted set is fundamentally harder
                  than sharding a key-value store, because <strong>ranking is a global operation</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 1: Shard by Leaderboard Type (Recommended for Most Cases)
                </h3>
                <p>
                  The simplest approach: each leaderboard variant (daily, weekly, seasonal, per-region) lives
                  on a different Redis node. No single sorted set is split. This preserves O(log N) rank
                  lookups within each board and requires zero cross-shard coordination.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Shard</th>
                        <th>Leaderboard Key</th>
                        <th>Size</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node 1</td>
                        <td><code>leaderboard:global:season_12</code></td>
                        <td>~6.4 GB</td>
                        <td>All 100M players, single sorted set. Handles the main leaderboard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node 2</td>
                        <td><code>leaderboard:daily:*</code></td>
                        <td>~3 GB</td>
                        <td>Daily leaderboard. Fewer active players per day (~50M). Resets at midnight UTC.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node 3</td>
                        <td><code>leaderboard:weekly:*</code></td>
                        <td>~5 GB</td>
                        <td>Weekly leaderboard. More players than daily, fewer than seasonal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node 4</td>
                        <td><code>leaderboard:region:NA:*</code>, <code>leaderboard:region:EU:*</code></td>
                        <td>~4 GB</td>
                        <td>Regional leaderboards. Each region is a separate sorted set.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Node 5</td>
                        <td><code>leaderboard:mode:ranked:*</code>, <code>leaderboard:mode:casual:*</code></td>
                        <td>~4 GB</td>
                        <td>Per-game-mode leaderboards. Different scoring rules per mode.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Strategy 2: Score-Range Sharding (For Extremely Large Single Leaderboards)
                </h3>
                <p>
                  If a single leaderboard exceeds one node{"'"}s memory (e.g., 1 billion players at 64 GB), we
                  must split the sorted set itself. The only viable approach is <strong>score-range
                  sharding</strong>: partition the score space into ranges, with each shard owning a contiguous
                  range of scores.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Score-Range Sharding Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Shard 1: scores 0 - 2,499       (Bronze tier, ~40M players)
# Shard 2: scores 2,500 - 4,999   (Silver tier, ~30M players)
# Shard 3: scores 5,000 - 7,499   (Gold tier, ~20M players)
# Shard 4: scores 7,500 - 10,000  (Diamond tier, ~10M players)

# To get global rank of a player with score 6,200 on Shard 3:
# 1. Get local rank on Shard 3:  ZREVRANK shard3 player_id → 8,500,000
# 2. Get total count of Shards 4: ZCARD shard4 → 10,000,000
# 3. Global rank = 10,000,000 + 8,500,000 = 18,500,000

# To get global Top 10:
# 1. ZREVRANGE shard4 0 9 WITHSCORES
# (Highest shard always has the top players)

# When a player's score crosses a shard boundary (e.g., 4,999 → 5,001):
# 1. ZREM shard2 player_id
# 2. ZADD shard3 5001 player_id
# (Atomic via Lua script or MULTI/EXEC)`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Why NOT Hash-Based Sharding?</strong>
                    <br />
                    Hash-based sharding (player_id mod N) distributes players evenly across shards, but
                    <strong> destroys ranking</strong>. If player A (rank #1, score 9999) and player B (rank #2,
                    score 9998) are on different shards, neither shard knows the global ordering. Computing
                    global rank would require querying all shards and merging — an O(K * log N) operation where
                    K is the number of shards. With 10 shards, every rank lookup becomes 10x slower. Score-range
                    sharding preserves the property that global rank = sum of higher-shard counts + local rank.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Handling Score Distribution Skew
                </h3>
                <p>
                  Score distributions in games are typically not uniform — they follow a bell curve or
                  power-law distribution. Most players cluster in the middle tiers, creating uneven shard
                  sizes. Solutions:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📊',
                      title: 'Dynamic Range Boundaries',
                      desc: 'Use percentile-based boundaries instead of fixed score ranges. Monitor the score distribution hourly and adjust shard boundaries so each shard holds approximately the same number of players. Requires a metadata service to store current boundaries.',
                    },
                    {
                      icon: '🔄',
                      title: 'Consistent Hashing with Virtual Nodes',
                      desc: 'Assign multiple virtual score ranges to each physical node. When a shard gets hot, split its range and reassign one half to a new node. This is analogous to how DynamoDB handles partition splitting.',
                    },
                    {
                      icon: '📈',
                      title: 'Hot Shard Read Replicas',
                      desc: 'The most-queried shard (usually the top tier) gets read replicas. Writes go to the primary; reads are load-balanced across replicas. Since leaderboard reads far exceed writes, this is highly effective.',
                    },
                    {
                      icon: '🧮',
                      title: 'Precomputed Shard Counts',
                      desc: 'Cache the ZCARD of each shard in a metadata service (updated every second). Global rank lookups only need the local ZREVRANK + cached shard counts — no cross-shard queries for every request.',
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

          {/* ============ TIME-WINDOWED LEADERBOARDS ============ */}
          <section id="time-windowed">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⏰</span>
                  Deep Dive: Time-Windowed Leaderboards
                </h2>
                <p>
                  Most competitive games do not use a single all-time leaderboard. They use time-windowed
                  boards that reset daily, weekly, or seasonally. This keeps competition fresh, gives new
                  players a chance to rank, and creates engagement spikes around reset events. The challenge
                  is executing resets atomically at scale without downtime.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Leaderboard Key Naming Convention
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Key Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Pattern: leaderboard:{scope}:{period}:{identifier}

# Daily leaderboard (resets at midnight UTC)
leaderboard:global:daily:2026-02-16

# Weekly leaderboard (resets Monday 00:00 UTC)
leaderboard:global:weekly:2026-W08

# Seasonal leaderboard (resets every 3 months)
leaderboard:global:season:12

# Regional daily leaderboard
leaderboard:region:EU:daily:2026-02-16

# Game-mode specific
leaderboard:mode:ranked:season:12
leaderboard:mode:battle-royale:daily:2026-02-16`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Reset Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key Rotation (Recommended)</td>
                        <td>Create a new key for the new period. The Score Service writes to the new key. The old key remains readable for archival.</td>
                        <td>Zero-downtime. Atomic switchover. Old data available until archived.</td>
                        <td>Brief period where the new leaderboard is empty (first few minutes of a new day).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RENAME + DELETE</td>
                        <td>RENAME the current key to an archive key, and new writes automatically create a fresh key.</td>
                        <td>Simple. One Redis command.</td>
                        <td>RENAME is O(1) but blocks Redis briefly. The DELETE of the old key (100M entries) is O(N) and can block Redis for seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>UNLINK (Async Delete)</td>
                        <td>Same as RENAME + DELETE, but use UNLINK instead of DEL. UNLINK removes the key reference in O(1) and frees memory asynchronously in a background thread.</td>
                        <td>Non-blocking deletion. Immediate key removal.</td>
                        <td>Memory is not freed instantly — brief memory spike. Must ensure Redis has enough headroom.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TTL-Based Expiry</td>
                        <td>Set a TTL on each period{"'"}s key. Redis automatically removes it when expired.</td>
                        <td>Fully automated. No cron jobs needed.</td>
                        <td>Cannot control exact expiry timing. TTL is checked lazily — key may persist briefly past expiry. Not suitable for archival workflows.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Reset Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'T-5 min: Pre-Reset Preparation',
                      desc: 'A scheduled job (cron or Kubernetes CronJob) triggers the reset pipeline 5 minutes before the period ends. It creates the archive key name and prepares the archival workers. The Leaderboard API begins serving a "season ending" banner to clients.',
                    },
                    {
                      title: 'T+0: Atomic Key Rotation',
                      desc: 'At exactly midnight UTC, the Score Service atomically switches its write target from the old key to the new key. This is a configuration change, not a Redis operation. New scores go to leaderboard:global:daily:2026-02-17 while the old key (2026-02-16) is frozen.',
                    },
                    {
                      title: 'T+1 min: Archive the Old Leaderboard',
                      desc: 'An archival worker reads the old sorted set in batches (ZREVRANGE with cursor pagination, 10K entries per batch) and writes final standings to PostgreSQL. At 10K entries/batch with 100M entries, archival takes ~170 minutes. But it runs in the background — no user impact.',
                    },
                    {
                      title: 'T+3 hours: Clean Up Redis Memory',
                      desc: 'After archival is confirmed complete (checksummed), the old Redis key is removed with UNLINK (async deletion). Memory is freed in the background over 1-2 minutes. Redis memory usage drops by ~6.4 GB.',
                    },
                    {
                      title: 'T+0 to T+24h: New Period Accumulates',
                      desc: 'The new leaderboard starts empty and grows as players submit scores. The "empty leaderboard" problem is mitigated by showing the previous period\'s results alongside the current period for the first hour.',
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
                    <strong>Handling the "Midnight Thundering Herd"</strong>
                    <br />
                    When a daily leaderboard resets, many competitive players immediately play to secure a top
                    position on the fresh board. This creates a traffic spike at exactly T+0. The{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> buffer absorbs this spike: even if 100K
                    score events arrive in the first 10 seconds, Kafka queues them and consumers process at a
                    steady rate. Without Kafka, the Redis instance would face a 10x traffic spike at reset time.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Seasonal Rewards Distribution</strong>
                    <br />
                    At the end of a season, players receive rewards based on their final rank (e.g., top 500
                    get a special skin). The archival pipeline must capture the exact final standings before any
                    scores from the new season contaminate the data. This is why key rotation (writing to a new
                    key) is preferred over in-place reset — the old key is frozen and immutable, guaranteeing
                    accurate reward distribution.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RELATIVE RANKING ============ */}
          <section id="relative-ranking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Deep Dive: Relative Ranking and Around-Me Queries
                </h2>
                <p>
                  Most players are not in the top 100. A global leaderboard showing only the top players is
                  motivating for the elite but irrelevant for the other 99.99%. <strong>Around-me
                  queries</strong> — showing the 10-20 players immediately above and below the current player —
                  make the leaderboard personal and engaging for everyone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Implementation with Redis Sorted Sets
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Around-Me Query Implementation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Step 1: Get the player's current rank (0-based, descending)
ZREVRANK leaderboard:global:season_12 "player:abc123"
# → 4271

# Step 2: Fetch 10 players above and 10 below (21 total)
ZREVRANGE leaderboard:global:season_12 4261 4281 WITHSCORES
# → [
#   "player:qrs789", "7825",    // rank #4262
#   "player:mno456", "7820",    // rank #4263
#   ...
#   "player:abc123", "7750",    // rank #4272 (the requesting player)
#   ...
#   "player:tuv012", "7695",    // rank #4282
# ]

# Total latency: ~0.5ms (two O(log N) operations on 100M entries)
# This is 1000x faster than SQL: SELECT * FROM scores
#   WHERE score <= (SELECT score FROM scores WHERE player_id = 'abc123')
#   ORDER BY score DESC LIMIT 21`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Friends Leaderboard
                </h3>
                <p>
                  A friends leaderboard shows a player{"'"}s ranking among their friends only. This is a
                  different access pattern than the global leaderboard and requires a different approach:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Complexity</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-User Sorted Set</td>
                        <td>Each player has a sorted set containing only their friends{"'"} scores. Updated whenever a friend{"'"}s score changes.</td>
                        <td>Read: O(1). Write: O(F * log F) per score update, where F = avg friend count.</td>
                        <td>High write amplification. If a player has 200 friends, each score update triggers 200 sorted set writes. At 50K updates/sec and 200 friends, that is 10M writes/sec. Unsustainable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-Demand Assembly (Recommended)</td>
                        <td>When a player requests their friends leaderboard, fetch all friends{"'"} IDs, batch-query their scores from the global leaderboard (ZSCORE for each), sort client-side.</td>
                        <td>Read: O(F * 1) = O(F). No additional writes.</td>
                        <td>Latency scales with friend count. 200 friends x ZSCORE (O(1) each) = 200 Redis commands. Use PIPELINE to batch: 200 commands in ~2ms. Acceptable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cached Friends Board</td>
                        <td>On-demand assembly with a 60-second cache. First request assembles and caches; subsequent requests hit the cache.</td>
                        <td>Read: O(1) cache hit, O(F) cache miss.</td>
                        <td>60-second staleness. Acceptable for friends boards — players do not expect real-time friend rank updates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Percentile Ranking
                </h3>
                <p>
                  Instead of showing "You are rank #4,271,583 of 100,000,000," a percentile ("You are in the
                  top 4.3%") is more meaningful. Computing percentiles is straightforward with Redis:
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Percentile Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Get player's rank and total count
ZREVRANK leaderboard:global:season_12 "player:abc123"  → 4271
ZCARD leaderboard:global:season_12                     → 100000000

# Percentile = (1 - rank / total) * 100
# = (1 - 4271 / 100000000) * 100
# = 99.996%  → "Top 0.004%"

# For tier assignment:
# Top 0.01%  → Challenger
# Top 0.1%   → Grandmaster
# Top 1%     → Master
# Top 5%     → Diamond
# Top 15%    → Platinum
# Top 35%    → Gold
# Top 65%    → Silver
# Bottom 35% → Bronze`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Relative Ranking Drives Engagement</strong>
                    <br />
                    Research from game psychology shows that players are most motivated when they can see nearby
                    competitors. Showing "3 more wins to pass player:mno456 and reach rank #4,271" creates a
                    concrete, achievable goal. This is why around-me queries are not a nice-to-have — they are
                    a core feature that directly impacts player retention.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ANTI-CHEAT & VALIDATION ============ */}
          <section id="anti-cheat">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Deep Dive: Anti-Cheat and Score Validation
                </h2>
                <p>
                  A leaderboard is only meaningful if the scores on it are legitimate. Cheating on leaderboards
                  is a constant arms race — from simple memory editing to sophisticated replay manipulation.
                  The Score Validation Service is the gatekeeper between raw score submissions and the
                  ranking engine.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Validation Layers (Defense in Depth)
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Layer 1: Server-Side Authority',
                      desc: 'The most fundamental defense: the game server — not the client — computes the final score. The client never submits a raw score. The game server processes all game logic (damage calculations, objective completions, time tracking) and produces the authoritative result. Client-submitted scores are rejected entirely. This eliminates 90% of cheating vectors.',
                    },
                    {
                      title: 'Layer 2: Schema Validation',
                      desc: 'Basic structural checks: Is the score within the valid range for this game mode? Is the player_id a valid registered player? Is the game_session_id a real, active session? Is the timestamp within the expected match duration window? These are cheap O(1) checks that catch malformed or replayed submissions.',
                    },
                    {
                      title: 'Layer 3: Statistical Anomaly Detection',
                      desc: 'Compare the submitted score against the player\'s historical distribution. If a player who averages 2,000 points suddenly submits 50,000, flag it for review. Use z-score analysis: if the score is more than 4 standard deviations above the player\'s mean, quarantine it. Also detect impossible rates: scoring 10,000 points in a 30-second match is physically impossible if the max score rate is 100 points/second.',
                    },
                    {
                      title: 'Layer 4: Replay Verification',
                      desc: 'For high-stakes leaderboards (competitive ranked, tournament), require game replay data. The validation service re-simulates the match from the replay and verifies that the final score matches the submitted score. This is computationally expensive (1-5 seconds per replay) and only applied to top-tier scores or flagged submissions.',
                    },
                    {
                      title: 'Layer 5: Peer Comparison',
                      desc: 'In multiplayer games, cross-reference scores with other players in the same match. If Player A reports winning with 10,000 points but Player B (their opponent) reports the match never happened, flag Player A\'s submission. Consensus-based validation across match participants.',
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
                  Validation Decision Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Check Result</th>
                        <th>Action</th>
                        <th>Latency Impact</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>All checks pass</td>
                        <td>ZADD to Redis immediately</td>
                        <td>+50ms</td>
                        <td>Score is legitimate. Apply to leaderboard in real time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Statistical anomaly detected</td>
                        <td>Quarantine: hold in a pending queue, apply after manual review</td>
                        <td>+24 hours</td>
                        <td>May be legitimate (player had an exceptional game) or cheating. Human review prevents false positives that would punish honest players.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Schema validation fails</td>
                        <td>Reject immediately, log to audit trail</td>
                        <td>N/A (rejected)</td>
                        <td>Invalid data format, expired session, or replay attack. No further processing needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Replay verification fails</td>
                        <td>Reject, flag player account, increment cheat strike counter</td>
                        <td>N/A (rejected)</td>
                        <td>Confirmed cheating. Three strikes = leaderboard ban for the season.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The False Positive Problem</strong>
                    <br />
                    Overly aggressive anti-cheat ruins the experience for legitimate players. A player who
                    has the game of their life and submits an exceptionally high score must not be punished
                    for playing well. The quarantine system (flag for review, do not reject outright) is
                    the balance: the score is not applied to the leaderboard immediately, but the player is
                    not banned either. If review confirms legitimacy, the score is applied retroactively.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HISTORICAL LEADERBOARDS & ANALYTICS ============ */}
          <section id="historical">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Deep Dive: Historical Leaderboards and Analytics
                </h2>
                <p>
                  Historical leaderboard data serves two purposes: (1) allowing players to view past season
                  results and their rank progression over time, and (2) providing the game design team with
                  analytics on score distributions, player progression, and competitive health. This data
                  lives in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, not Redis, because it
                  is queried infrequently and requires SQL flexibility.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Archival Schema
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">PostgreSQL — Historical Leaderboard Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Archived leaderboard snapshots
CREATE TABLE leaderboard_archive (
    id              BIGSERIAL PRIMARY KEY,
    leaderboard_key VARCHAR(128) NOT NULL,   -- e.g., "global:season:12"
    period_start    TIMESTAMP NOT NULL,
    period_end      TIMESTAMP NOT NULL,
    player_id       VARCHAR(64) NOT NULL,
    final_score     BIGINT NOT NULL,
    final_rank      INT NOT NULL,
    tier            VARCHAR(32),             -- "Diamond", "Gold", etc.
    games_played    INT DEFAULT 0,
    win_rate        DECIMAL(5,4),
    created_at      TIMESTAMP DEFAULT NOW()
);

-- Indexes for common query patterns
CREATE INDEX idx_archive_leaderboard_rank
    ON leaderboard_archive(leaderboard_key, final_rank);
CREATE INDEX idx_archive_player_history
    ON leaderboard_archive(player_id, period_end DESC);
CREATE INDEX idx_archive_tier_distribution
    ON leaderboard_archive(leaderboard_key, tier);

-- Player rank progression over time
CREATE TABLE player_rank_history (
    id          BIGSERIAL PRIMARY KEY,
    player_id   VARCHAR(64) NOT NULL,
    leaderboard VARCHAR(128) NOT NULL,
    recorded_at TIMESTAMP NOT NULL,
    rank        INT NOT NULL,
    score       BIGINT NOT NULL,
    percentile  DECIMAL(6,3)
);

-- Partitioned by month for efficient time-range queries
CREATE INDEX idx_rank_history_player_time
    ON player_rank_history(player_id, recorded_at DESC);`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Analytics Queries
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Query</th>
                        <th>Purpose</th>
                        <th>SQL Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Score Distribution</td>
                        <td>Understand if scoring is balanced across tiers. Detect if a game update skewed the distribution.</td>
                        <td><code>SELECT tier, COUNT(*) FROM leaderboard_archive WHERE leaderboard_key = {"'"}global:season:12{"'"} GROUP BY tier</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Player Progression</td>
                        <td>Show a player their rank history over the past 6 seasons.</td>
                        <td><code>SELECT leaderboard_key, final_rank, final_score FROM leaderboard_archive WHERE player_id = {"'"}abc123{"'"} ORDER BY period_end DESC LIMIT 6</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Churn Analysis</td>
                        <td>How many ranked players from Season 11 did not return for Season 12?</td>
                        <td><code>SELECT COUNT(*) FROM leaderboard_archive a WHERE a.leaderboard_key = {"'"}global:season:11{"'"} AND NOT EXISTS (SELECT 1 FROM leaderboard_archive b WHERE b.player_id = a.player_id AND b.leaderboard_key = {"'"}global:season:12{"'"})</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Top Player Consistency</td>
                        <td>Which players have been in the top 100 for 5+ consecutive seasons?</td>
                        <td><code>SELECT player_id, COUNT(*) as seasons FROM leaderboard_archive WHERE final_rank &lt;= 100 AND leaderboard_key LIKE {"'"}global:season:%{"'"} GROUP BY player_id HAVING COUNT(*) &gt;= 5</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Periodic Rank Snapshots
                </h3>
                <p>
                  To show rank progression over time (a line chart of "your rank over the past 30 days"),
                  we take periodic snapshots of each active player{"'"}s rank. A scheduled job runs every hour:
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Rank Snapshot Pipeline</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Hourly snapshot job (runs via Kubernetes CronJob)
# 1. Iterate through active players (those who played in the last 24h)
# 2. For each player, get current rank and score
# 3. Batch insert into player_rank_history

# Redis pipeline (batched for efficiency):
ZREVRANK leaderboard:global:season_12 "player:abc123"  → 4271
ZSCORE  leaderboard:global:season_12 "player:abc123"   → 7750
ZCARD   leaderboard:global:season_12                   → 100000000

# Write to PostgreSQL:
INSERT INTO player_rank_history (player_id, leaderboard, recorded_at, rank, score, percentile)
VALUES ('abc123', 'global:season:12', NOW(), 4272, 7750, 99.996);

# With 10M active players and pipelined Redis commands:
# - Redis reads: 10M * 2 commands = 20M commands ÷ 500K pipeline/sec = 40 seconds
# - PostgreSQL writes: 10M rows ÷ 50K batch insert/sec = 200 seconds
# Total: ~4 minutes per hourly snapshot. Well within the 60-minute window.`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Data Retention Policy</strong>
                    <br />
                    Hourly snapshots at 10M active players generate 10M rows/hour = 240M rows/day = 87.6B
                    rows/year. This is too much for indefinite retention. Retention policy: keep hourly
                    snapshots for 30 days, then downsample to daily snapshots (keep the noon snapshot). Keep
                    daily snapshots for 1 year, then downsample to weekly. This reduces long-term storage by
                    168x while preserving trend visibility.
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
                  The Leaderboard API is the contract between game clients and the ranking system. We use
                  RESTful conventions with JWT authentication. Every endpoint is versioned (<code>/api/v1/</code>)
                  to allow backward-compatible evolution. For internal service-to-service communication,{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> is used for lower latency and schema enforcement.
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
                        <td><code>/api/v1/scores</code></td>
                        <td>Submit a score</td>
                        <td>Only callable by authenticated game servers (service-to-service auth). Returns accepted/rejected status. Score is queued in Kafka, not applied synchronously.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/leaderboard/{"{"} board_id {"}"}/top</code></td>
                        <td>Get top N players</td>
                        <td>Query param: limit (default 100, max 1000). Response cached for 5 seconds at the API layer. ZREVRANGE under the hood.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/leaderboard/{"{"} board_id {"}"}/rank/{"{"} player_id {"}"}</code></td>
                        <td>Get player rank and score</td>
                        <td>Returns rank, score, percentile, tier. Two Redis commands: ZREVRANK + ZCARD. Sub-millisecond latency.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/leaderboard/{"{"} board_id {"}"}/around/{"{"} player_id {"}"}</code></td>
                        <td>Around-me query</td>
                        <td>Query param: range (default 10). Returns 2*range+1 players centered on the target. ZREVRANK + ZREVRANGE.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/leaderboard/{"{"} board_id {"}"}/friends/{"{"} player_id {"}"}</code></td>
                        <td>Friends leaderboard</td>
                        <td>Fetches friend list, then pipelines ZSCORE for each friend. Cached for 60 seconds. On-demand assembly pattern.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/leaderboard/history/{"{"} player_id {"}"}</code></td>
                        <td>Player rank history</td>
                        <td>Reads from PostgreSQL (historical data). Query params: season, period. Not real-time — acceptable for historical views.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Around-Me Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "leaderboard": "global:season:12",
  "total_players": 100000000,
  "requested_player": {
    "player_id": "player:abc123",
    "username": "DragonSlayer99",
    "score": 7750,
    "rank": 4272,
    "percentile": 99.996,
    "tier": "Grandmaster"
  },
  "nearby_players": [
    {
      "player_id": "player:qrs789",
      "username": "ShadowBlade",
      "score": 7825,
      "rank": 4262,
      "tier": "Grandmaster"
    },
    {
      "player_id": "player:mno456",
      "username": "StormCaller",
      "score": 7820,
      "rank": 4263,
      "tier": "Grandmaster"
    },
    {
      "player_id": "player:abc123",
      "username": "DragonSlayer99",
      "score": 7750,
      "rank": 4272,
      "tier": "Grandmaster",
      "is_self": true
    },
    {
      "player_id": "player:tuv012",
      "username": "IcePhoenix",
      "score": 7695,
      "rank": 4282,
      "tier": "Grandmaster"
    }
  ],
  "updated_at": "2026-02-16T14:30:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Cache Top-N but Not Rank Lookups?</strong>
                    <br />
                    The top-N endpoint is the most-requested endpoint (every player who opens the leaderboard
                    tab fetches it), and the data changes slowly (top 100 is stable second-to-second). Caching
                    it for 5 seconds at the API layer reduces Redis load by 99%. Rank lookups, on the other
                    hand, are personalized (different for every player) and uncacheable at the API layer. They
                    must hit Redis directly. Fortunately, ZREVRANK is so fast (sub-millisecond) that caching
                    is not needed.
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
                  Here are the most likely bottlenecks in the leaderboard system and how we address each one.
                  Interviewers often ask: "What would fail first if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Single-Threaded Saturation</td>
                        <td>Redis is single-threaded. At 300K+ ops/sec, the event loop cannot keep up, and latency spikes.</td>
                        <td>Shard leaderboards across multiple Redis instances. Use Redis Cluster or manually route by leaderboard key. Each instance handles a subset of boards.</td>
                        <td>ZADD/ZRANK latency increases from 1ms to 50ms+. Leaderboard updates fall behind real-time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Exhaustion During Reset</td>
                        <td>At reset time, both the old and new leaderboard keys exist simultaneously, doubling memory usage for a brief period.</td>
                        <td>Use UNLINK (async delete) for old keys. Pre-allocate memory headroom (keep Redis at max 70% capacity). Monitor with <TechTooltip techId="prometheus">Prometheus</TechTooltip> alerts on memory usage.</td>
                        <td>Redis OOM (out-of-memory) crash. Total leaderboard outage until restart.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Score validation is slower than ingestion during traffic spikes (e.g., tournament finals with 1M concurrent players).</td>
                        <td>Auto-scale validation service consumers. Increase Kafka partition count for parallelism. <TechTooltip techId="kafka">Kafka</TechTooltip> retains messages for 7 days — no data loss.</td>
                        <td>Leaderboard updates lag by minutes. Players see stale ranks. Competitive integrity suffers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Player Queries</td>
                        <td>When a famous streamer{"'"}s rank goes viral, millions of viewers simultaneously query that player{"'"}s rank.</td>
                        <td>Cache individual player rank responses for 2 seconds at the API layer. Streamer{"'"}s rank does not change in 2 seconds, so the cache is accurate enough.</td>
                        <td>Redis overloaded by millions of identical ZREVRANK queries for one player. Cascading latency spike for all users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Archival Pipeline Backlog</td>
                        <td>Archiving 100M entries to PostgreSQL at season end takes hours. If it fails mid-way, partial data corrupts the archive.</td>
                        <td>Idempotent batch inserts with checkpointing. If a batch fails, restart from the last successful checkpoint. Use COPY instead of INSERT for 10x faster bulk loading.</td>
                        <td>Incomplete season archives. Reward distribution cannot proceed. Player complaints and support tickets surge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Score Boundary Shard Migration</td>
                        <td>In score-range sharding, players crossing shard boundaries require a ZREM + ZADD across two nodes — a non-atomic operation.</td>
                        <td>Use a Lua script for atomic operations within a shard. For cross-shard moves, use an idempotent migration queue: first ZADD to the new shard, then ZREM from old. If it fails after ZADD, the player appears on both shards (detectable and correctable).</td>
                        <td>Player briefly disappears from the leaderboard during migration, or appears twice with different ranks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    {' '}Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is Redis memory exhaustion during leaderboard resets. Here{"'"}s
                    how I{"'"}d mitigate it..." This instantly signals senior-level thinking. Follow up with
                    monitoring: "I{"'"}d set a <TechTooltip techId="grafana">Grafana</TechTooltip> alert when Redis
                    memory exceeds 70% to catch this before it becomes an outage."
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
                  the "right" choice — it is being able to <strong>articulate what you are giving up and why
                  the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It{"'"}s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis over PostgreSQL for ranking</td>
                        <td>O(log N) rank lookups in sub-millisecond, 100K+ ops/sec per node</td>
                        <td>No SQL queries, no JOINs, data is in-memory (expensive), no ACID transactions</td>
                        <td>PostgreSQL cannot compute rank in under 10ms on 100M rows. The latency requirement makes Redis non-negotiable. We use PostgreSQL for historical/archival data where latency does not matter.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency (1-2s lag)</td>
                        <td>Asynchronous ingestion via Kafka, traffic spike absorption, no back-pressure on game servers</td>
                        <td>A player{"'"}s rank may be 1-2 seconds stale. In a 50K updates/sec system, rank could shift by a few positions in that window.</td>
                        <td>Players do not notice 1-2 seconds of rank lag. They DO notice if their game server hangs waiting for a synchronous leaderboard write. Availability beats consistency for gaming.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key rotation for resets (not in-place delete)</td>
                        <td>Zero-downtime resets, old data preserved for archival, atomic switchover</td>
                        <td>Brief period of doubled memory usage (old + new key). "Empty leaderboard" UX at reset time.</td>
                        <td>In-place DEL of a 100M-entry sorted set blocks Redis for seconds — an eternity at 200K reads/sec. Key rotation eliminates the blocking deletion. The memory spike is managed with headroom planning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Score-range sharding (not hash sharding)</td>
                        <td>Global rank is computable without cross-shard queries. Top-N queries hit only the highest shard.</td>
                        <td>Uneven shard sizes (score distribution is not uniform). Shard boundaries need periodic rebalancing.</td>
                        <td>Hash sharding destroys ranking — the fundamental operation of a leaderboard. The uneven distribution is manageable with dynamic boundary adjustment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server-side scoring (no client trust)</td>
                        <td>Eliminates 90% of cheating vectors. Leaderboard integrity maintained.</td>
                        <td>Higher server costs (game logic runs on servers, not offloaded to clients). Higher latency for score submission (server must compute, not just receive).</td>
                        <td>A cheated leaderboard has zero value. Players leave games with rampant cheating. The server cost is justified by player retention and competitive integrity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-demand friend boards (not pre-computed)</td>
                        <td>Zero write amplification. No additional storage. Always consistent with global scores.</td>
                        <td>Higher read latency for friends board (~2ms with pipeline vs ~0.5ms for pre-computed). Latency scales with friend count.</td>
                        <td>Pre-computed friend boards require updating every friend{"'"}s sorted set on every score change — 200 friends x 50K updates/sec = 10M writes/sec. Unsustainable. The 2ms on-demand latency is invisible to users.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The leaderboard system is an <strong>AP system</strong> (Availability + Partition Tolerance).
                    During a network partition between data centers, both regions continue serving leaderboard
                    reads from their local Redis replica (availability), but scores submitted in one region may
                    not appear in the other for minutes (consistency is sacrificed). This is the correct
                    trade-off: a player seeing a 30-second-old leaderboard is acceptable. The leaderboard being
                    completely unavailable during a tournament is not.
                    <br /><br />
                    Exception: Score validation is a <strong>CP subsystem</strong>. A score must be validated
                    before it is applied to the leaderboard. If the validation service is partitioned from
                    the game state database, scores are queued (unavailable for ranking) rather than applied
                    unvalidated (inconsistent). Competitive integrity requires this.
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
                  <li><span>1.</span>"Redis Sorted Sets Documentation" - Redis.io Official Documentation (ZADD, ZRANK, ZRANGE commands)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O{"'"}Reilly) — Chapters 5-6 on replication and partitioning</li>
                  <li><span>3.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on Leaderboard Design</li>
                  <li><span>4.</span>"Skip Lists: A Probabilistic Alternative to Balanced Trees" by William Pugh — The data structure behind Redis sorted sets</li>
                  <li><span>5.</span>"Building Real-Time Leaderboards at Scale" - Riot Games Engineering Blog</li>
                  <li><span>6.</span>"Redis in Action" by Josiah Carlson (Manning) — Chapter 7 on sorted sets and leaderboards</li>
                  <li><span>7.</span>"Anti-Cheat Systems in Online Games" — Valve (VAC), Riot (Vanguard), Epic (EasyAntiCheat) technical overviews</li>
                  <li><span>8.</span>"Scaling to 100M Players" - Supercell Engineering — Infrastructure for Clash Royale and Clash of Clans</li>
                  <li><span>9.</span>"Kafka: The Definitive Guide" by Neha Narkhede et al. (O{"'"}Reilly) — Event streaming for real-time data pipelines</li>
                  <li><span>10.</span>"The Art of Game Design" by Jesse Schell — Chapter on engagement mechanics and ranking psychology</li>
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
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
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

export default GamingLeaderboard;
