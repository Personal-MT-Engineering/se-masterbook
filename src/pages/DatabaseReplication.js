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
  { id: 'replication-topologies', label: 'Replication Topologies' },
  { id: 'sync-vs-async', label: 'Sync vs Async Replication' },
  { id: 'consensus-protocols', label: 'Consensus Protocols' },
  { id: 'conflict-resolution', label: 'Conflict Resolution' },
  { id: 'leader-election', label: 'Leader Election & Failover' },
  { id: 'multi-region', label: 'Multi-Region Replication' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'cap-theorem', label: 'CAP Theorem Analysis' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DatabaseReplication() {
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
            <h1 className="problem-detail__title">Design a Database Replication System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, CockroachDB, Oracle, MongoDB</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a system that replicates data across multiple database nodes for fault tolerance, high availability, and read scalability</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Millions of writes/sec, sub-second replication lag, 99.999% durability, multi-region</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Consistency vs availability, split-brain prevention, conflict resolution, failover speed</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Raft consensus, WAL shipping, CRDTs, vector clocks, leader election, gRPC streaming</span>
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
                  Database replication is the process of keeping copies of the same data on multiple machines
                  connected via a network. Every production database system that matters — from{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> to{' '}
                  <TechTooltip techId="cassandra">Cassandra</TechTooltip> to{' '}
                  <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip> — relies on replication as the
                  foundational mechanism for fault tolerance, high availability, and read scalability.
                </p>
                <p>
                  Without replication, a single disk failure can take down your entire service. With replication,
                  your system survives hardware failures, network partitions, and even entire data center outages
                  while continuing to serve reads and writes with minimal disruption. The challenge lies in
                  keeping replicas consistent while maintaining performance — a problem that has occupied
                  distributed systems researchers for over four decades.
                </p>
                <p>
                  Designing a database replication system is one of the most demanding system design interview
                  questions at companies like Google, Amazon, and CockroachDB. It tests your understanding of
                  distributed consensus, consistency models, failure modes, and the fundamental trade-offs
                  that govern every distributed system ever built.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by asking the interviewer what kind of replication they care about most: read scalability
                    (add read replicas), fault tolerance (survive node failures), or geographic distribution
                    (serve users globally). The answer dramatically changes the design. A read-scaling system
                    needs simple async replication. A globally distributed strongly-consistent system needs
                    Raft or Paxos.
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
                  mental model a senior engineer follows when designing a replication system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Identify Why Replication Exists
                </h3>
                <p>
                  Before drawing any boxes, understand the three fundamental reasons for replication. Each
                  reason leads to a different design:
                </p>
                <ul className="inline-list">
                  <li><strong>Fault tolerance:</strong> If a node dies, another node has the data. The system continues without data loss. This requires at least 3 replicas (to tolerate 1 failure with quorum).</li>
                  <li><strong>Read scalability:</strong> Distribute read traffic across multiple copies. A single leader handles 10K writes/sec; adding 5 read replicas lets the system serve 50K reads/sec without touching the leader.</li>
                  <li><strong>Geographic proximity:</strong> Place data copies close to users. A user in Tokyo reads from a Tokyo replica in 5ms instead of crossing the Pacific to Virginia in 150ms.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: these three goals create conflicting
                  constraints. Fault tolerance wants synchronous replication (no data loss). Read scalability
                  wants many replicas with low overhead. Geographic distribution wants replicas far apart,
                  which increases synchronization latency. The entire design is about navigating these tensions.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate says "We need replication for high availability," the interviewer
                    immediately probes: "What consistency guarantees do you provide?" The strongest candidates
                    articulate that availability and consistency are in tension, and explain exactly where
                    their design falls on that spectrum and why.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Classify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all parts of replication are equally difficult. We rank sub-problems to allocate
                  design time correctly:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consensus (leader agreement)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Getting N nodes to agree on who the leader is and what order writes happened in, even when nodes crash or messages are delayed. The FLP impossibility result proves this cannot be solved deterministically in an asynchronous network.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conflict resolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>In multi-leader or leaderless systems, two clients can write to the same key simultaneously on different nodes. Deciding which write "wins" without losing data requires careful semantics (CRDTs, vector clocks, application-level merging).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Split-brain prevention</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>A network partition can cause two nodes to both believe they are the leader. Both accept writes, creating divergent state that is extremely difficult to reconcile.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication lag management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Followers fall behind the leader. A user writes to the leader, then reads from a follower and does not see their own write. Confusing UX requires read-your-writes consistency guarantees.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data transfer and log shipping</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Streaming the write-ahead log (WAL) from leader to followers is well-understood. The mechanics are straightforward; the challenge is the protocols built on top.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Consensus and conflict resolution are where 70% of the design
                  effort belongs. An interviewer will spend most of the time probing your understanding of Raft,
                  split-brain scenarios, and what happens during network partitions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Choose a Topology First, Then Derive Everything Else
                </h3>
                <p>
                  The single most important decision in replication design is the topology: single-leader,
                  multi-leader, or leaderless. This choice cascades into every other decision:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Topology</th>
                        <th>Conflict Handling</th>
                        <th>Consistency</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Leader</td>
                        <td>No conflicts (all writes go to one node)</td>
                        <td>Strong (sync) or Eventual (async)</td>
                        <td>Most OLTP databases, read-heavy workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Leader</td>
                        <td>Must resolve conflicts (concurrent writes on different leaders)</td>
                        <td>Eventual</td>
                        <td>Multi-datacenter writes, offline-capable apps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderless</td>
                        <td>Must resolve conflicts (concurrent writes on any node)</td>
                        <td>Tunable (quorum-based)</td>
                        <td>High availability, write-heavy, low-latency</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    We do not pick a topology because it is popular. We pick it because the requirements force it.
                    If the interviewer says "strong consistency required," that eliminates leaderless
                    and multi-leader (without consensus). If they say "writes must be accepted in every region,"
                    that eliminates single-leader. The constraint narrows the design space.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the Flow, Then Validate with Failure Scenarios
                </h3>
                <p>
                  The design process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Define the Write Path',
                      desc: 'How does a write get from the client to all replicas? What happens at each step? What is acknowledged back to the client and when?',
                    },
                    {
                      title: 'Define the Read Path',
                      desc: 'Which replica does a read go to? How do we ensure the client sees a consistent view? What happens if a replica is stale?',
                    },
                    {
                      title: 'Design the Failure Path',
                      desc: 'What happens when the leader crashes? When a follower crashes? When the network partitions? This is where the real design lives.',
                    },
                    {
                      title: 'Measure with Numbers',
                      desc: 'What is the replication lag under normal load? During a spike? What is the failover time? These numbers determine if your design meets the SLA.',
                    },
                    {
                      title: 'Validate Against Edge Cases',
                      desc: 'Split-brain scenario. Partial network partition. Slow follower. Clock skew between nodes. Each edge case can break naive implementations.',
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
                    Many candidates design the happy path perfectly and never discuss failures. In a replication
                    system, the failure path IS the design. Anyone can replicate data when everything works.
                    The entire value of the system is what happens when things break.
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
                  Before diving into the design, define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Replicate all writes from a primary node to one or more secondary nodes</li>
                      <li>Support both synchronous and asynchronous replication modes</li>
                      <li>Automatically detect leader failure and elect a new leader</li>
                      <li>Allow reads from any replica with configurable consistency levels</li>
                      <li>Detect and resolve conflicting writes in multi-leader setups</li>
                      <li>Support adding and removing replicas without downtime</li>
                      <li>Provide replication lag monitoring and alerting</li>
                      <li>Handle network partitions gracefully without data loss</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.999% uptime, less than 5 minutes downtime/year)</li>
                      <li>Replication lag under 100ms for same-region, under 500ms cross-region</li>
                      <li>Failover completes within 10-30 seconds</li>
                      <li>Zero data loss for synchronous replication mode (RPO = 0)</li>
                      <li>Support 500K+ write transactions per second across the cluster</li>
                      <li>Handle up to 50 replicas per replication group</li>
                      <li>Sub-millisecond overhead per write for replication logging</li>
                      <li>Support cross-datacenter replication with 100ms+ network latency</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"99.999% availability"</strong> — This means at most 5 minutes of downtime per year.
                    Manual failover is impossible at this SLA (humans cannot respond in 5 minutes reliably at 3 AM).
                    Automated leader election via Raft or similar consensus protocol is mandatory.
                    <br /><br />
                    <strong>"Zero data loss for synchronous mode"</strong> — This means the leader cannot acknowledge
                    a write to the client until at least one follower has durably written it. If the leader
                    crashes after acknowledging, the follower has the data. This adds latency (network round-trip
                    to the follower) but guarantees RPO = 0.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core replication engine: log shipping, consensus, leader
                    election, conflict resolution, and multi-region support. We will not cover query processing,
                    storage engine internals, or transaction isolation levels in detail, but will note how they
                    interact with replication.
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
                  Back-of-the-envelope calculations for a replication system are not about user counts — they
                  are about <strong>write throughput, replication bandwidth, and log storage</strong>. These
                  numbers determine whether synchronous replication is feasible and how large the replication
                  lag will be under load.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Write TPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2M</div>
                    <div className="estimation-card__label">Read QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">3</div>
                    <div className="estimation-card__label">Replicas Min</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"<"}30s</div>
                    <div className="estimation-card__label">Failover Time</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL Generation Rate</td>
                        <td>500K writes/sec x 1KB avg WAL entry</td>
                        <td><code>~500 MB/s</code></td>
                        <td>Each follower must receive and apply 500 MB/s of log data. Requires dedicated replication network bandwidth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication Bandwidth (3 replicas)</td>
                        <td>500 MB/s x 2 followers</td>
                        <td><code>~1 GB/s</code></td>
                        <td>Leader must have 10 Gbps+ NIC to sustain replication traffic alongside client traffic. Network is the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily WAL Storage</td>
                        <td>500 MB/s x 86,400s</td>
                        <td><code>~43 TB/day</code></td>
                        <td>WAL retention for 7 days requires ~300 TB. Necessary for rebuilding a failed replica without a full snapshot.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sync Replication Overhead</td>
                        <td>1 RTT to nearest follower</td>
                        <td><code>~0.5-2ms (same DC)</code></td>
                        <td>Synchronous replication adds 0.5-2ms per write within a datacenter. Acceptable. Cross-region (100ms+ RTT) would be unacceptable for most workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Region Sync Overhead</td>
                        <td>1 RTT to remote datacenter</td>
                        <td><code>~50-150ms</code></td>
                        <td>Synchronous cross-region replication halves write throughput. Must use async replication across regions or accept the latency hit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Failover Detection Time</td>
                        <td>3 missed heartbeats x 5s interval</td>
                        <td><code>~15 seconds</code></td>
                        <td>Plus election time (1-5s). Total failover: 15-20 seconds. During this window, writes fail. Clients must retry.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snapshot Size</td>
                        <td>Assume 10TB dataset per shard</td>
                        <td><code>~10 TB</code></td>
                        <td>Bootstrapping a new replica requires transferring 10TB. At 1 GB/s, this takes ~2.8 hours. Incremental snapshots reduce this.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Network is the Bottleneck</strong>
                    At 500K writes/sec, the replication system generates 1 GB/s of outbound traffic from the
                    leader. This is the primary bottleneck — not CPU, not disk. This is why production systems
                    use dedicated replication network interfaces, compressed WAL shipping, and batch
                    acknowledgments instead of per-write round trips.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REPLICATION TOPOLOGIES ============ */}
          <section id="replication-topologies">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔀</span>
                  Replication Topologies
                </h2>
                <p>
                  The topology defines how nodes relate to each other: who accepts writes, who serves reads,
                  and how data flows between them. This is the most consequential architectural decision
                  because it determines the entire consistency model, conflict handling strategy, and
                  failure behavior of the system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Single-Leader (Primary-Secondary)
                </h3>
                <p>
                  All writes go to exactly one node (the leader). The leader streams its write-ahead log to
                  followers, which apply the changes in the same order. This is the model used by{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> streaming replication, MySQL
                  replication, and <TechTooltip techId="mongodb">MongoDB</TechTooltip> replica sets.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Advantage</th>
                        <th>Disadvantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>No write conflicts — all writes are serialized through one node</td>
                        <td>Single point of failure for writes — leader crash requires failover</td>
                      </tr>
                      <tr>
                        <td>Simple to reason about — total order of writes is guaranteed</td>
                        <td>Write throughput is limited by a single machine</td>
                      </tr>
                      <tr>
                        <td>Read scaling via adding followers</td>
                        <td>Cross-region writes incur full round-trip latency to the leader region</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Leader (Active-Active)
                </h3>
                <p>
                  Multiple nodes accept writes. Each leader replicates its changes to all other leaders.
                  This is used by CockroachDB (with Raft per range), MySQL Group Replication, and custom
                  multi-datacenter setups.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Advantage</th>
                        <th>Disadvantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Writes accepted in every datacenter — low latency for local users</td>
                        <td>Write conflicts are inevitable and must be resolved</td>
                      </tr>
                      <tr>
                        <td>Tolerates entire datacenter failure — other leaders continue</td>
                        <td>Conflict resolution logic adds complexity and potential for data loss</td>
                      </tr>
                      <tr>
                        <td>Higher aggregate write throughput</td>
                        <td>Harder to provide strong consistency (linearizability requires coordination)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Leaderless (Dynamo-Style)
                </h3>
                <p>
                  Any node can accept reads and writes. Clients send writes to multiple nodes simultaneously
                  and use quorum-based reads to ensure they see the latest value. This is the model used by{' '}
                  <TechTooltip techId="cassandra">Cassandra</TechTooltip> and Amazon DynamoDB.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Advantage</th>
                        <th>Disadvantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>No leader election needed — no failover delay</td>
                        <td>Quorum overhead on every operation (write to W nodes, read from R nodes)</td>
                      </tr>
                      <tr>
                        <td>Highly available — tolerates up to N-W node failures for writes</td>
                        <td>Read repair and anti-entropy processes add background load</td>
                      </tr>
                      <tr>
                        <td>Tunable consistency via quorum parameters (W + R &gt; N for strong reads)</td>
                        <td>Concurrent writes to the same key require conflict resolution (LWW, vector clocks)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Which Topology to Choose?</strong>
                    <br />
                    <strong>Single-leader</strong> when you need strong consistency and can tolerate brief write
                    unavailability during failover. This is the default for 90% of applications.
                    <br /><br />
                    <strong>Multi-leader</strong> when you need writes in multiple datacenters and can handle
                    conflict resolution. Collaborative editing apps (Google Docs) and multi-region financial
                    systems use this.
                    <br /><br />
                    <strong>Leaderless</strong> when you need maximum availability and can accept eventual
                    consistency. Time-series data, IoT sensor readings, and shopping carts are common use cases.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SYNC VS ASYNC REPLICATION ============ */}
          <section id="sync-vs-async">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Synchronous vs Asynchronous Replication
                </h2>
                <p>
                  The choice between synchronous and asynchronous replication is fundamentally a trade-off
                  between <strong>data safety</strong> and <strong>write latency</strong>. This decision
                  determines your Recovery Point Objective (RPO) — how much data you can lose in a failure.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Synchronous Replication
                </h3>
                <p>
                  The leader does not acknowledge a write to the client until at least one follower has
                  durably written the data to its WAL. If the leader crashes immediately after acknowledging,
                  the follower has the data — zero data loss (RPO = 0).
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Synchronous Write Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Client ──── WRITE(key=X, value=42) ────> Leader
                                                          │
                                        ┌─────────────────┤
                                        │ 1. Write to local WAL
                                        │ 2. Send WAL entry to followers
                                        │
                                        ├──> Follower-1: receives, writes to WAL, sends ACK
                                        ├──> Follower-2: receives, writes to WAL, sends ACK
                                        │
                                        │ 3. Wait for at least 1 ACK (semi-sync)
                                        │    OR wait for ALL ACKs (full-sync)
                                        │
Client <─── ACK(success) ──────────────┘`}</pre>
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mode</th>
                        <th>Latency Overhead</th>
                        <th>Data Safety</th>
                        <th>Availability Impact</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fully Synchronous</td>
                        <td>Wait for ALL followers</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Highest — all replicas have data</td>
                        <td style={{ color: '#ef4444' }}>Any follower failure blocks writes</td>
                        <td>Financial transactions, regulatory compliance</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semi-Synchronous</td>
                        <td>Wait for 1 follower (fastest)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>High — at least 2 copies exist</td>
                        <td style={{ color: '#f59e0b' }}>Blocks only if the sync follower fails</td>
                        <td>Most production databases (PostgreSQL, MySQL default)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Asynchronous</td>
                        <td>No wait — acknowledge immediately</td>
                        <td style={{ color: '#ef4444' }}>Data loss risk if leader crashes before replication</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>No impact — followers are independent</td>
                        <td>Analytics, logging, read replicas for scaling</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Semi-Synchronous: The Production Sweet Spot
                </h3>
                <p>
                  In practice, fully synchronous replication is almost never used because a single slow follower
                  blocks every write in the entire system. Instead, production systems use semi-synchronous
                  replication: the leader waits for acknowledgment from exactly one follower. If that follower
                  is slow, the leader promotes another follower to be the synchronous target. This is how{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> synchronous replication and MySQL
                  semi-sync work.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Asynchronous Replication and the Replication Lag Problem
                </h3>
                <p>
                  Asynchronous replication decouples the write path from replication entirely. The leader
                  acknowledges the write as soon as it is locally durable, then streams the WAL entry to
                  followers in the background. This is faster but introduces <strong>replication lag</strong>:
                  the follower is always some amount of time behind the leader.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Consistency Anomaly</th>
                        <th>What Happens</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read-your-writes violation</td>
                        <td>User writes to leader, reads from follower, does not see their own write</td>
                        <td>Route the user reads to the leader for data they recently wrote (sticky sessions or read-from-leader for N seconds after a write)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monotonic read violation</td>
                        <td>User reads from follower-1 (up to date), then follower-2 (behind). They see data "go back in time"</td>
                        <td>Pin a user session to a single follower (consistent routing by user ID hash)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Causal violation</td>
                        <td>User A writes a comment on User B post. User C sees the comment but not the post it references</td>
                        <td>Use causal ordering — attach a logical timestamp (Lamport clock) and do not surface an event until all its causal dependencies are replicated</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Replication Lag Cliff</strong>
                    <br />
                    Under normal load, async replication lag is typically under 100ms — barely noticeable.
                    But during a traffic spike (e.g., a large batch import), the follower cannot apply WAL
                    entries as fast as the leader generates them. Lag grows from 100ms to 10s to minutes.
                    At this point, reads from followers return data that is minutes old. This is the
                    "replication lag cliff" — a sudden transition from "practically consistent" to "visibly stale."
                    Monitoring replication lag and alerting at thresholds (e.g., &gt; 1 second) is essential.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONSENSUS PROTOCOLS ============ */}
          <section id="consensus-protocols">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤝</span>
                  Consensus Protocols
                </h2>
                <p>
                  Consensus protocols are the mechanism by which a group of nodes agrees on a single value
                  (or a sequence of values) despite node failures and network delays. In the context of
                  database replication, consensus is used for two critical purposes: <strong>leader
                  election</strong> (which node is the leader?) and <strong>log replication</strong> (what
                  is the committed sequence of writes?).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Raft: The Understandable Consensus Protocol
                </h3>
                <p>
                  Raft was designed in 2014 by Diego Ongaro and John Ousterhout specifically to be easier to
                  understand than Paxos while providing equivalent safety guarantees. It is used by{' '}
                  <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip>, etcd (the backing store for{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>), TiDB, and many other modern
                  distributed systems.
                </p>

                <p>
                  Raft divides time into <strong>terms</strong> (monotonically increasing integers). Each term
                  has at most one leader. A node in Raft is always in one of three states:
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '👑',
                      title: 'Leader',
                      desc: 'Accepts all client writes, appends entries to its log, and replicates them to followers. Sends periodic heartbeats to maintain authority. There is at most one leader per term.',
                    },
                    {
                      icon: '📋',
                      title: 'Follower',
                      desc: 'Passive — only responds to requests from the leader and candidates. Applies log entries sent by the leader. If it does not hear from a leader within an election timeout, it becomes a candidate.',
                    },
                    {
                      icon: '🗳️',
                      title: 'Candidate',
                      desc: 'A follower that has timed out and is requesting votes from other nodes. If it receives votes from a majority, it becomes the leader. If another leader is discovered, it reverts to follower.',
                    },
                    {
                      icon: '📊',
                      title: 'Term',
                      desc: 'A logical clock that increments with each election. If a node receives a message with a higher term, it immediately steps down. This prevents stale leaders from operating after a partition heals.',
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
                  Raft Log Replication Flow
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Raft Commit Sequence</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. Client sends WRITE(key=X, value=42) to Leader
2. Leader appends entry to its local log: [term=5, index=17, cmd=SET X 42]
3. Leader sends AppendEntries RPC to all followers:
   - Includes: leader term, prev log index/term, new entries, leader commit index
4. Follower receives AppendEntries:
   - Checks prev log index/term match (consistency check)
   - If match: appends entry to local log, responds SUCCESS
   - If mismatch: responds FAILURE (leader will decrement nextIndex and retry)
5. Leader counts SUCCESS responses:
   - If majority (including self) has the entry → entry is COMMITTED
   - Leader advances its commit index
   - Leader responds to client: WRITE SUCCESS
6. Next heartbeat includes updated commit index
   - Followers apply committed entries to their state machine
   - Entry is now durable on a majority of nodes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Paxos and Multi-Paxos
                </h3>
                <p>
                  Paxos, invented by Leslie Lamport in 1989 (published 1998), is the original consensus
                  protocol. It is provably correct but notoriously difficult to understand and implement.
                  Google uses Paxos in Chubby (their distributed lock service) and Spanner (their globally
                  distributed database).
                </p>
                <p>
                  <strong>Basic Paxos</strong> solves consensus for a single value through three phases:
                  Prepare, Promise, Accept. <strong>Multi-Paxos</strong> extends this to a sequence of values
                  (a log) by electing a distinguished proposer (effectively a leader) who can skip the Prepare
                  phase for subsequent entries, reducing the protocol from 2 round trips to 1 per entry.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Raft</th>
                        <th>Multi-Paxos</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Understandability</td>
                        <td style={{ color: '#10b981' }}>Designed for clarity — leader, follower, candidate states</td>
                        <td style={{ color: '#ef4444' }}>Notoriously difficult — proposers, acceptors, learners</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leader election</td>
                        <td>Built-in with randomized timeouts</td>
                        <td>Separate mechanism needed (not part of basic Paxos)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log ordering</td>
                        <td>Strong — leader ensures sequential, gap-free logs</td>
                        <td>Allows gaps — entries can be committed out of order</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance (steady state)</td>
                        <td>1 round trip per entry (leader to majority)</td>
                        <td>1 round trip per entry (same as Raft after leader elected)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Production adoption</td>
                        <td>etcd, CockroachDB, TiDB, Consul</td>
                        <td>Google Spanner, Chubby, Apache Zookeeper (ZAB variant)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Recommendation</strong>
                    <br />
                    In an interview, use Raft. It is easier to explain, has the same safety guarantees as Paxos,
                    and is what most modern systems use. If the interviewer asks about Paxos, say: "Raft and
                    Multi-Paxos are equivalent in terms of safety and performance in steady state. Raft makes
                    leader election and log management explicit, which makes it easier to implement correctly.
                    I prefer Raft for a new system."
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONFLICT RESOLUTION ============ */}
          <section id="conflict-resolution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚔️</span>
                  Conflict Resolution Strategies
                </h2>
                <p>
                  In multi-leader and leaderless topologies, two clients can write to the same key at the
                  same time on different nodes. When these writes propagate to each other, they conflict.
                  The system must decide: which write wins? Or can we merge them? This section covers the
                  three main strategies, each with different trade-offs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Last-Writer-Wins (LWW)
                </h3>
                <p>
                  Each write is tagged with a timestamp. When two writes conflict, the one with the higher
                  timestamp wins; the other is silently discarded. This is the default conflict resolution
                  strategy in <TechTooltip techId="cassandra">Cassandra</TechTooltip>.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">LWW Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Node A receives: SET user.email = "alice@new.com"   at T=1000
Node B receives: SET user.email = "alice@other.com" at T=1001

After replication sync:
  Both nodes resolve to: user.email = "alice@other.com" (T=1001 wins)
  The write at T=1000 is SILENTLY LOST

Problem: If T=1000 was the "correct" write and T=1001 was a stale client,
data is permanently lost with no indication.`}</pre>
                  </div>
                </div>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Advantage</th>
                        <th>Disadvantage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Simple to implement — just compare timestamps</td>
                        <td>Data loss — concurrent writes are silently dropped</td>
                      </tr>
                      <tr>
                        <td>Guaranteed convergence — all nodes reach the same value</td>
                        <td>Requires synchronized clocks (NTP can drift 100ms+)</td>
                      </tr>
                      <tr>
                        <td>No user intervention needed</td>
                        <td>Not safe for operations like counter increments (both increments are not merged)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Vector Clocks
                </h3>
                <p>
                  Vector clocks track causal relationships between events. Each node maintains a vector of
                  counters (one per node). When a write happens, the node increments its own counter. When
                  two vector clocks are compared, we can determine if one happened-before the other, or if
                  they are concurrent (a true conflict).
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Vector Clock Example</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Initial: key=X has value="original", clock={A:0, B:0, C:0}

Client writes to Node A: SET X = "alpha"
  → clock becomes {A:1, B:0, C:0}

Client writes to Node B: SET X = "beta" (concurrent, did not see A's write)
  → clock becomes {A:0, B:1, C:0}

Comparison: {A:1, B:0} vs {A:0, B:1}
  Neither dominates → CONCURRENT → TRUE CONFLICT

Resolution options:
  1. Return both values to the client (Amazon's shopping cart approach)
  2. Merge via application logic (e.g., union of sets)
  3. Present conflict to user for manual resolution (Git-style)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  CRDTs (Conflict-free Replicated Data Types)
                </h3>
                <p>
                  CRDTs are data structures that are mathematically guaranteed to converge when independently
                  updated on multiple nodes without any coordination. They achieve this by restricting operations
                  to those that are commutative, associative, and idempotent.
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔢',
                      title: 'G-Counter (Grow-Only Counter)',
                      desc: 'Each node maintains its own counter. The global count is the sum of all node counters. Increments on different nodes never conflict. Used for like counts, view counts, and analytics.',
                    },
                    {
                      icon: '➕',
                      title: 'PN-Counter (Positive-Negative)',
                      desc: 'Two G-Counters: one for increments, one for decrements. The value is the difference. Allows both adding and subtracting without conflicts. Used for inventory counts.',
                    },
                    {
                      icon: '📦',
                      title: 'G-Set (Grow-Only Set)',
                      desc: 'Elements can be added but never removed. Merging two G-Sets is a union operation, which is commutative. Used for "seen" lists, tag collections.',
                    },
                    {
                      icon: '🔄',
                      title: 'LWW-Register',
                      desc: 'A register (single value) with LWW semantics wrapped in a CRDT framework. The timestamp determines which concurrent write wins. Used for individual field updates.',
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
                    <strong>When to Use Each Strategy</strong>
                    <br />
                    <strong>LWW:</strong> When data loss is acceptable (e.g., user profile updates — the latest
                    write is usually what the user intended).
                    <br /><br />
                    <strong>Vector Clocks:</strong> When you need to detect conflicts and resolve them at the
                    application level. Amazon DynamoDB used this for shopping carts (merging items from
                    concurrent cart updates).
                    <br /><br />
                    <strong>CRDTs:</strong> When you need automatic, mathematically guaranteed convergence without
                    application logic. Ideal for counters, sets, and collaborative editing. Used by{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> CRDB (Redis Enterprise) and Riak.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LEADER ELECTION & FAILOVER ============ */}
          <section id="leader-election">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👑</span>
                  Leader Election and Failover Mechanisms
                </h2>
                <p>
                  In a single-leader replication system, the leader is the single point of failure for writes.
                  When the leader fails, the system must detect the failure and elect a new leader as quickly
                  as possible — every second of downtime means client writes are rejected. This section covers
                  how production systems handle this critical path.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Failure Detection
                </h3>
                <p>
                  The first step in failover is detecting that the leader has failed. This is fundamentally
                  hard because in a distributed system, you cannot distinguish between a crashed node, a
                  slow node, and a network partition. All three look the same from the outside: silence.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Heartbeat Mechanism',
                      desc: 'The leader sends periodic heartbeats (typically every 1-5 seconds) to all followers. If a follower does not receive a heartbeat within the election timeout (typically 10-30 seconds), it assumes the leader has failed and triggers an election. The timeout must be long enough to avoid false positives from network jitter but short enough to minimize downtime.',
                    },
                    {
                      title: 'Election Trigger',
                      desc: 'The follower increments its term, transitions to candidate state, votes for itself, and sends RequestVote RPCs to all other nodes. It includes its last log entry (term and index) so voters can verify it has an up-to-date log.',
                    },
                    {
                      title: 'Voting',
                      desc: 'Each node votes for at most one candidate per term (first-come-first-served). A node only votes for a candidate whose log is at least as up-to-date as its own. This ensures the new leader has all committed entries. The candidate needs votes from a majority (N/2 + 1).',
                    },
                    {
                      title: 'Leader Announcement',
                      desc: 'Upon receiving majority votes, the candidate becomes leader, immediately sends empty AppendEntries (heartbeats) to all nodes to assert authority and prevent further elections. It then begins accepting client writes.',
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
                  Failover Timeline
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>Duration</th>
                        <th>What Happens</th>
                        <th>Client Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Detection</td>
                        <td><code>5-15 seconds</code></td>
                        <td>Followers notice missing heartbeats. Election timeout expires.</td>
                        <td>Writes to old leader timeout or fail. Reads from followers still work.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Election</td>
                        <td><code>1-5 seconds</code></td>
                        <td>Candidate requests votes, majority responds. May take multiple rounds if votes split.</td>
                        <td>No writes accepted anywhere. System is write-unavailable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recovery</td>
                        <td><code>0.5-2 seconds</code></td>
                        <td>New leader catches up any uncommitted entries, begins accepting writes.</td>
                        <td>Writes resume. Brief spike of retried writes may cause duplicates (idempotency keys help).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Failover</td>
                        <td><code>10-30 seconds</code></td>
                        <td>End-to-end from leader crash to new leader accepting writes.</td>
                        <td>10-30 seconds of write unavailability. Reads unaffected if routed to followers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Split-Brain Prevention
                </h3>
                <p>
                  The most dangerous failure mode in leader-based replication is <strong>split-brain</strong>:
                  a network partition causes two nodes to both believe they are the leader. Both accept writes,
                  creating divergent state that cannot be automatically reconciled.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Split-Brain Scenario</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Before partition:
  [Leader A] ←──── network ────→ [Follower B] [Follower C]

Network partition splits A from B,C:
  Partition 1: [A] (old leader, alone)
  Partition 2: [B] [C] (majority, elect B as new leader)

Split-brain if A does not step down:
  Client-1 → A: SET balance = 100  (A thinks it's still leader)
  Client-2 → B: SET balance = 200  (B is the new legitimate leader)

When partition heals: balance = 100 or 200? Data has diverged.

Raft prevents this with QUORUM WRITES:
  A cannot commit writes because it cannot get majority ACK (it's alone)
  A's writes never commit → no divergence
  When partition heals, A discovers higher term, steps down to follower
  A's uncommitted writes are overwritten by B's log`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Fencing Tokens: The Belt-and-Suspenders Approach</strong>
                    <br />
                    Even with Raft, network delays can create brief windows where an old leader sends a write
                    that arrives after a new leader is elected. <strong>Fencing tokens</strong> solve this:
                    each leader epoch gets a monotonically increasing token. The storage layer rejects any write
                    with a token lower than the highest it has seen. This is the same mechanism used by
                    ZooKeeper and etcd for distributed locks.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-REGION REPLICATION ============ */}
          <section id="multi-region">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Multi-Region Replication
                </h2>
                <p>
                  Multi-region replication places database replicas in geographically distributed data centers.
                  The goal is twofold: survive an entire datacenter outage, and serve reads from a datacenter
                  close to the user (reducing latency by 50-200ms). However, the speed of light imposes hard
                  physical constraints that fundamentally change the design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Physics Problem
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Route</th>
                        <th>Distance</th>
                        <th>Speed-of-Light RTT</th>
                        <th>Realistic RTT (with routing)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>US-East to US-West</td>
                        <td>~4,000 km</td>
                        <td>~27 ms</td>
                        <td><code>~60-80 ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>US-East to EU-West</td>
                        <td>~5,500 km</td>
                        <td>~37 ms</td>
                        <td><code>~80-120 ms</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>US-East to AP-Southeast</td>
                        <td>~15,000 km</td>
                        <td>~100 ms</td>
                        <td><code>~200-300 ms</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  A synchronous write from US-East to EU-West adds 80-120ms of latency to every write.
                  For a database handling 500K writes/sec, this would mean every single write takes at least
                  80ms instead of 0.5ms — a 160x latency increase. This is why multi-region replication
                  almost always uses asynchronous replication for cross-region traffic.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Architectures
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Primary Region + Async Followers',
                      desc: 'One region is the primary (accepts all writes). Other regions have read-only replicas with async replication. Simple, but all writes must cross the network to the primary region. Users far from the primary experience high write latency. Used by PostgreSQL streaming replication, Amazon RDS Multi-AZ.',
                    },
                    {
                      title: 'Multi-Leader (One Leader Per Region)',
                      desc: 'Each region has its own leader that accepts local writes. Leaders replicate to each other asynchronously. Low write latency in all regions, but conflicts are possible when two regions write to the same key. Requires conflict resolution (LWW, CRDTs). Used by CockroachDB (per-range leaders), Azure Cosmos DB.',
                    },
                    {
                      title: 'Consensus Across Regions (Spanner Model)',
                      desc: 'Use Paxos/Raft across regions. Writes require majority acknowledgment across regions. Provides strong consistency globally but writes take 100-200ms due to cross-region round trips. Google Spanner uses TrueTime (atomic clocks + GPS) to reduce this. Suitable only when strong consistency is worth the latency cost.',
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
                  Handling Network Partitions Between Regions
                </h3>
                <p>
                  When the network link between two regions fails, each region must decide: continue accepting
                  writes (availability) or reject writes until connectivity is restored (consistency)?
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>During Partition</th>
                        <th>After Partition Heals</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reject writes (CP)</td>
                        <td>Non-primary regions refuse writes</td>
                        <td>No conflicts — just resume replication</td>
                        <td>Users in affected regions cannot write (potentially minutes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accept writes (AP)</td>
                        <td>All regions continue accepting writes independently</td>
                        <td>Must reconcile conflicts (LWW, merge, CRDT)</td>
                        <td>No downtime but potential data conflicts</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quorum across regions</td>
                        <td>Region with majority of replicas continues; minority halts</td>
                        <td>Minority region replays leader log to catch up</td>
                        <td>Majority region has no disruption; minority loses writes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Google Spanner TrueTime</strong>
                    <br />
                    Google Spanner achieves external consistency (the strongest consistency model) across
                    regions by using GPS receivers and atomic clocks in every datacenter. TrueTime provides
                    a globally synchronized clock with bounded uncertainty (typically less than 7ms). When
                    committing a transaction, Spanner waits for the uncertainty interval to pass, guaranteeing
                    that all subsequent transactions see the committed value. This "commit wait" adds 7-14ms
                    to every write but eliminates the need for global locking. No other production database
                    has replicated this approach because it requires custom hardware.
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
                  Now that we have justified every component, here is the complete architecture of a
                  database replication system. The system uses a single-leader topology with Raft consensus,
                  semi-synchronous replication within a region, and asynchronous replication across regions.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', maxWidth: 900, background: '#0f172a', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Database Replication System Architecture</text>

                    {/* Client Layer */}
                    <rect x="340" y="50" width="220" height="40" rx="8" fill="#3b82f6" opacity="0.9" />
                    <text x="450" y="75" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">Write Request (Client)</text>

                    {/* Arrow: Client to Leader */}
                    <line x1="450" y1="90" x2="450" y2="130" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Leader Node */}
                    <rect x="320" y="130" width="260" height="60" rx="10" fill="#10b981" opacity="0.9" />
                    <text x="450" y="155" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">Leader Node</text>
                    <text x="450" y="175" textAnchor="middle" fill="#d1fae5" fontSize="11">(Accepts all writes, Term = N)</text>

                    {/* Arrow: Leader to WAL */}
                    <line x1="450" y1="190" x2="450" y2="230" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Replication Log / WAL */}
                    <rect x="330" y="230" width="240" height="45" rx="8" fill="#f59e0b" opacity="0.9" />
                    <text x="450" y="257" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">Write-Ahead Log (WAL)</text>

                    {/* Arrow: WAL to Follower fan-out */}
                    <line x1="370" y1="275" x2="170" y2="335" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowYellow)" />
                    <line x1="450" y1="275" x2="450" y2="335" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowYellow)" />
                    <line x1="530" y1="275" x2="730" y2="335" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowYellow)" />

                    {/* Follower Node 1 */}
                    <rect x="70" y="335" width="200" height="50" rx="8" fill="#6366f1" opacity="0.85" />
                    <text x="170" y="355" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Follower Node 1</text>
                    <text x="170" y="373" textAnchor="middle" fill="#c7d2fe" fontSize="10">(Sync replica, same DC)</text>

                    {/* Follower Node 2 */}
                    <rect x="350" y="335" width="200" height="50" rx="8" fill="#6366f1" opacity="0.85" />
                    <text x="450" y="355" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Follower Node 2</text>
                    <text x="450" y="373" textAnchor="middle" fill="#c7d2fe" fontSize="10">(Async replica, same DC)</text>

                    {/* Follower Node 3 (Cross-region) */}
                    <rect x="630" y="335" width="200" height="50" rx="8" fill="#8b5cf6" opacity="0.85" />
                    <text x="730" y="355" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Follower Node 3</text>
                    <text x="730" y="373" textAnchor="middle" fill="#ddd6fe" fontSize="10">(Async replica, remote DC)</text>

                    {/* Health Monitor */}
                    <rect x="30" y="440" width="180" height="45" rx="8" fill="#ef4444" opacity="0.85" />
                    <text x="120" y="467" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Health Monitor</text>

                    {/* Heartbeat arrows from Health Monitor */}
                    <line x1="120" y1="440" x2="170" y2="385" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowRed)" />
                    <line x1="180" y1="452" x2="380" y2="385" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowRed)" />

                    {/* Leader Election Module */}
                    <rect x="250" y="440" width="180" height="45" rx="8" fill="#ec4899" opacity="0.85" />
                    <text x="340" y="467" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Leader Election (Raft)</text>

                    {/* Arrow from Health Monitor to Leader Election */}
                    <line x1="210" y1="462" x2="250" y2="462" stroke="#fca5a5" strokeWidth="1.5" markerEnd="url(#arrowPink)" />

                    {/* Conflict Resolver */}
                    <rect x="480" y="440" width="180" height="45" rx="8" fill="#14b8a6" opacity="0.85" />
                    <text x="570" y="467" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Conflict Resolver</text>

                    {/* Split-Brain Detector */}
                    <rect x="700" y="440" width="180" height="45" rx="8" fill="#f97316" opacity="0.85" />
                    <text x="790" y="467" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Split-Brain Detector</text>

                    {/* Arrow from Split-Brain to Leader Election */}
                    <line x1="700" y1="462" x2="660" y2="462" stroke="#f97316" strokeWidth="1.5" strokeDasharray="5,3" />
                    <line x1="660" y1="462" x2="480" y2="462" stroke="#f97316" strokeWidth="1.5" strokeDasharray="5,3" />

                    {/* Monitoring Layer */}
                    <rect x="150" y="530" width="600" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="450" y="557" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="600">Monitoring: Replication Lag, Throughput, Failover Events (Prometheus + Grafana)</text>

                    {/* Client ACK path */}
                    <rect x="650" y="140" width="180" height="40" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="740" y="165" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">ACK to Client (after quorum)</text>
                    <line x1="580" y1="155" x2="650" y2="155" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowBlue)" />

                    {/* Labels for replication types */}
                    <text x="85" y="322" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontStyle="italic">sync ACK</text>
                    <text x="450" y="322" textAnchor="middle" fill="#fde68a" fontSize="10" fontStyle="italic">async stream</text>
                    <text x="780" y="322" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontStyle="italic">async cross-region</text>

                    {/* Region boundaries */}
                    <rect x="40" y="120" width="560" height="290" rx="12" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="8,4" />
                    <text x="55" y="140" fill="#475569" fontSize="10">Region: US-East</text>

                    <rect x="610" y="310" width="240" height="100" rx="12" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="8,4" />
                    <text x="625" y="330" fill="#475569" fontSize="10">Region: EU-West</text>

                    {/* Arrows / Markers */}
                    <defs>
                      <marker id="arrowBlue" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowYellow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
                      </marker>
                      <marker id="arrowRed" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#ef4444" />
                      </marker>
                      <marker id="arrowPink" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#ec4899" />
                      </marker>
                    </defs>

                    {/* Legend */}
                    <rect x="30" y="600" width="840" height="60" rx="8" fill="#1e293b" />
                    <circle cx="60" cy="625" r="6" fill="#10b981" />
                    <text x="75" y="629" fill="#94a3b8" fontSize="10">Leader</text>
                    <circle cx="150" cy="625" r="6" fill="#6366f1" />
                    <text x="165" y="629" fill="#94a3b8" fontSize="10">Follower (same DC)</text>
                    <circle cx="290" cy="625" r="6" fill="#8b5cf6" />
                    <text x="305" y="629" fill="#94a3b8" fontSize="10">Follower (remote DC)</text>
                    <circle cx="445" cy="625" r="6" fill="#f59e0b" />
                    <text x="460" y="629" fill="#94a3b8" fontSize="10">WAL/Log</text>
                    <circle cx="535" cy="625" r="6" fill="#ef4444" />
                    <text x="550" y="629" fill="#94a3b8" fontSize="10">Health Check</text>
                    <circle cx="650" cy="625" r="6" fill="#ec4899" />
                    <text x="665" y="629" fill="#94a3b8" fontSize="10">Election</text>
                    <circle cx="745" cy="625" r="6" fill="#f97316" />
                    <text x="760" y="629" fill="#94a3b8" fontSize="10">Split-Brain</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Leader Node',
                      desc: 'The single node accepting writes. All client writes are serialized through the leader, providing a total order. The leader appends each write to its WAL, replicates to followers, and only acknowledges the client after a quorum of replicas have the data. Uses Raft term number to prove legitimacy.',
                    },
                    {
                      title: 'Write-Ahead Log (WAL)',
                      desc: 'An append-only, durable log of every write operation. This is the replication unit — followers do not receive full database pages, they receive WAL entries (much smaller). The WAL also enables crash recovery: on restart, replay uncommitted WAL entries to recover state. PostgreSQL, MySQL, and CockroachDB all use this pattern.',
                    },
                    {
                      title: 'Follower Nodes (Sync + Async)',
                      desc: 'Receive WAL entries from the leader and apply them to their local copies. The sync follower must ACK before the leader acknowledges the client (guarantees durability on 2 nodes). Async followers apply entries in the background — faster for the leader but risk lag. Cross-region followers always use async to avoid 100ms+ write latency.',
                    },
                    {
                      title: 'Health Monitor',
                      desc: <>Continuously checks the liveness of all nodes via heartbeats. Measures <TechTooltip techId="prometheus">replication lag</TechTooltip> (bytes behind leader), follower apply rate, and network latency between nodes. Feeds metrics to <TechTooltip techId="grafana">Grafana</TechTooltip> for visualization and alerting. Triggers leader election when the leader is unresponsive.</>,
                    },
                    {
                      title: 'Leader Election (Raft)',
                      desc: 'Implements the Raft consensus protocol for leader election. Uses randomized election timeouts (150-300ms) to reduce split-vote probability. Ensures the new leader has all committed entries (the safety property). Fencing tokens prevent stale leaders from corrupting data.',
                    },
                    {
                      title: 'Conflict Resolver',
                      desc: 'Active only in multi-leader or leaderless modes. Implements the chosen conflict resolution strategy (LWW, vector clocks, or CRDTs). In single-leader mode, this component is dormant because the leader serializes all writes — no conflicts are possible.',
                    },
                    {
                      title: 'Split-Brain Detector',
                      desc: 'Monitors for the scenario where two nodes both claim to be leader. Uses the Raft term as the source of truth — a node with a lower term must step down. Also uses external witnesses (a separate monitoring cluster or cloud service) to break ties when the Raft cluster itself is partitioned evenly.',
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

          {/* ============ CAP THEOREM ANALYSIS ============ */}
          <section id="cap-theorem">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  CAP Theorem Analysis
                </h2>
                <p>
                  The CAP theorem states that a distributed system can provide at most two out of three
                  guarantees: <strong>Consistency</strong> (every read sees the most recent write),{' '}
                  <strong>Availability</strong> (every request receives a response), and{' '}
                  <strong>Partition tolerance</strong> (the system continues despite network splits).
                  Since network partitions are inevitable in any real system, the practical choice is
                  between CP and AP.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>System / Topology</th>
                        <th>CAP Choice</th>
                        <th>During Partition</th>
                        <th>Consistency Guarantee</th>
                        <th>Real-World Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single-Leader (Raft)</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>CP</td>
                        <td>Minority partition loses write availability</td>
                        <td>Linearizable (strongest)</td>
                        <td><TechTooltip techId="cockroachdb">CockroachDB</TechTooltip>, etcd, TiKV</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Leader</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>AP</td>
                        <td>Both partitions continue accepting writes</td>
                        <td>Eventual (with conflict resolution)</td>
                        <td>MySQL multi-source, Cassandra multi-DC</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaderless (Dynamo)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>AP (tunable)</td>
                        <td>Writes succeed if W nodes reachable in any partition</td>
                        <td>Tunable: eventual to strong (W + R &gt; N)</td>
                        <td><TechTooltip techId="cassandra">Cassandra</TechTooltip>, DynamoDB, Riak</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spanner-style (cross-region Paxos)</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>CP</td>
                        <td>Minority region halts; majority continues</td>
                        <td>External consistency (strongest possible)</td>
                        <td>Google Spanner, YugabyteDB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Consistency Levels in Detail
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>Guarantee</th>
                        <th>Performance Cost</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Linearizable</td>
                        <td>Every read sees the latest committed write, globally</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Highest — requires quorum read or read from leader</td>
                        <td>Financial transactions, distributed locks, unique constraint checks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sequential</td>
                        <td>All nodes see operations in the same order, but not necessarily the real-time order</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium — single leader ensures total order</td>
                        <td>State machines, ordered event processing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Causal</td>
                        <td>Causally related operations are seen in order; concurrent operations may be reordered</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium — requires tracking causal dependencies</td>
                        <td>Social media feeds, messaging (reply after post)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual</td>
                        <td>If no new writes, all replicas eventually converge to the same value</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Lowest — no coordination needed</td>
                        <td>DNS, CDN caches, analytics dashboards, like counts</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP is a Spectrum, Not a Binary</strong>
                    <br />
                    Real systems do not make a single CAP choice for the entire database. They make different
                    choices for different data. A banking application might use linearizable consistency for
                    account balances (CP) but eventual consistency for transaction history display (AP). This
                    is why <TechTooltip techId="cassandra">Cassandra</TechTooltip> offers per-query consistency
                    levels: you can read a balance with QUORUM (strong) but read notifications with ONE (fast).
                    The right design uses the weakest consistency level that the use case can tolerate, because
                    stronger consistency always costs more in latency and availability.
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
                  A senior engineer anticipates where the replication system will break before it does.
                  Here are the most critical bottlenecks and how production systems address each one.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replication Lag Cliff</td>
                        <td>Write burst exceeds follower apply rate. Leader generates WAL faster than followers can consume.</td>
                        <td>Parallel WAL apply on followers (apply different keyspaces concurrently). Throttle writes at leader if lag exceeds threshold. Dedicated replication NIC.</td>
                        <td>Followers fall minutes behind. Reads from followers return stale data. If leader fails, promoting a lagging follower loses committed data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth Saturation</td>
                        <td>At 500K writes/sec, leader sends 1 GB/s of WAL data to each follower. Multiple followers multiply this.</td>
                        <td>WAL compression (LZ4 reduces size by 3-5x). Cascading replication (leader sends to one follower, which forwards to others). Batched replication RPCs.</td>
                        <td>Network congestion increases latency for client traffic and replication. Everything slows down.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leader Overload</td>
                        <td>Leader handles all writes plus replication to N followers. CPU/IO saturated.</td>
                        <td>Offload read traffic to followers. Use async replication to reduce ACK overhead. Shard the data so each shard has its own leader (distributed load).</td>
                        <td>Write latency increases, replication falls behind, timeout-induced false failovers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading Failover</td>
                        <td>Leader fails, new leader elected, but the new leader was behind. Clients retry failed writes, causing a write spike that overwhelms the new leader.</td>
                        <td>Only promote followers that are within N bytes of the leader log. Circuit breaker on write retries. Gradual traffic ramp-up after failover.</td>
                        <td>New leader immediately crashes under load, triggering another election. System enters a failover loop.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snapshot Transfer Stall</td>
                        <td>Bootstrapping a new replica requires transferring a full snapshot (10+ TB). During transfer, the leader must also retain WAL entries for the duration.</td>
                        <td>Incremental snapshots. Transfer from a follower instead of the leader. Use <TechTooltip techId="s3">object storage</TechTooltip> as a staging area for snapshots.</td>
                        <td>WAL retention fills disk on leader. If leader runs out of WAL, the new replica must restart the snapshot from scratch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Clock Skew in LWW</td>
                        <td>NTP-synchronized clocks can drift by 100ms or more. In LWW conflict resolution, a fast clock always wins, regardless of actual causality.</td>
                        <td>Use hybrid logical clocks (HLC) that combine physical time with logical counters. Periodically sync with GPS/atomic time sources if available.</td>
                        <td>Systematically biased conflict resolution. One datacenter always "wins" because its clocks run slightly fast. Silent data loss.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discuss what happens when the replication lag exceeds the WAL retention window.
                    Say: "If a follower falls so far behind that the leader has already discarded the WAL entries
                    it needs, the follower cannot catch up via streaming replication. It must rebuild from a
                    full snapshot — a process that can take hours. This is why monitoring replication lag with
                    alerts at multiple thresholds (1s warning, 30s critical, WAL retention 80% alert) is
                    essential." This signals deep operational experience.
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
                  Every architectural decision in a replication system is a trade-off. The mark of a senior
                  engineer is not making the "right" choice — it is being able to <strong>articulate what
                  you are giving up and why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft consensus over ad-hoc leader election</td>
                        <td>Proven safety guarantee — no split-brain, no data loss on failover</td>
                        <td>Complexity — Raft implementation is ~5000 lines of careful code. Each write requires majority ACK.</td>
                        <td>Ad-hoc leader election has killed production databases at every company that has tried it. The complexity cost of Raft is a one-time implementation cost; the safety is permanent.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semi-sync over fully synchronous</td>
                        <td>No single slow follower blocks all writes. System remains writable if one follower is down.</td>
                        <td>Data exists on only 2 nodes (leader + 1 sync follower) instead of all N. Slightly less durable.</td>
                        <td>Fully synchronous with 5 replicas means any one slow node adds latency to every write. Semi-sync provides 99.999% durability with 2 copies (P of both failing simultaneously is ~10 to the -10 power).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Async cross-region replication</td>
                        <td>Write latency stays under 5ms regardless of geographic distribution</td>
                        <td>Cross-region replicas are eventually consistent (50-200ms lag). Data loss possible if primary region has a catastrophic failure.</td>
                        <td>Synchronous cross-region replication adds 80-150ms per write — a 30x increase. For most workloads, the risk of regional failure (once per decade) is worth avoiding the constant latency penalty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL-based replication over statement-based</td>
                        <td>Deterministic — the exact bytes are replicated. No issues with non-deterministic functions (NOW, RAND).</td>
                        <td>WAL entries are larger than SQL statements. Tightly couples the replication format to the storage engine version.</td>
                        <td>Statement-based replication has caused silent data divergence in MySQL for over a decade (different execution plans on replicas, non-deterministic UDFs). WAL replication eliminates this entire class of bugs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CRDTs over LWW for conflict resolution</td>
                        <td>No data loss — all concurrent writes are mathematically merged</td>
                        <td>Only works for specific data types (counters, sets, registers). Not all application data fits CRDT semantics. Higher memory usage.</td>
                        <td>For data that fits (counters, shopping carts, collaborative text), CRDTs are strictly better than LWW because they lose no information. For arbitrary key-value writes, LWW is simpler.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3-replica minimum over 2 replicas</td>
                        <td>Tolerates 1 node failure with majority quorum. Enables Raft (requires odd number for leader election).</td>
                        <td>50% more storage cost. 50% more replication bandwidth. 50% more hardware.</td>
                        <td>With 2 replicas and 1 failure, you have no redundancy. The system is one failure away from data loss at all times after the first failure. 3 replicas provide the minimum viable redundancy level for production data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fundamental Trade-off: Consistency vs Latency</strong>
                    <br />
                    The PACELC theorem (an extension of CAP) captures this precisely: during a Partition,
                    choose between Availability and Consistency. Else (no partition), choose between Latency
                    and Consistency. Even when the network is healthy, stronger consistency requires more
                    coordination (more round trips, quorum reads), which adds latency.
                    <br /><br />
                    <TechTooltip techId="cockroachdb">CockroachDB</TechTooltip> chooses PC/EC (consistency always,
                    at the cost of latency). <TechTooltip techId="cassandra">Cassandra</TechTooltip> chooses
                    PA/EL (availability and low latency, at the cost of consistency). Neither is wrong — they
                    serve different use cases. The interview answer is not "which is better" but "which fits
                    the requirements."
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
                  <li><span>1.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O Reilly) — Chapters 5-7 on replication, partitioning, and transactions</li>
                  <li><span>2.</span>"In Search of an Understandable Consensus Algorithm" by Diego Ongaro and John Ousterhout — The Raft paper (2014)</li>
                  <li><span>3.</span>"The Part-Time Parliament" by Leslie Lamport — The original Paxos paper (1998)</li>
                  <li><span>4.</span>"Spanner: Google Globally-Distributed Database" — How Google achieves external consistency with TrueTime</li>
                  <li><span>5.</span>"Dynamo: Amazon Highly Available Key-value Store" — The paper that popularized leaderless replication with quorums</li>
                  <li><span>6.</span>"CockroachDB: The Resilient Geo-Distributed SQL Database" — Raft-based replication at scale (SIGMOD 2020)</li>
                  <li><span>7.</span>"A Conflict-Free Replicated JSON Datatype" by Martin Kleppmann and Alastair Beresford — CRDTs for complex data</li>
                  <li><span>8.</span>"Jepsen: Testing Distributed Systems" by Kyle Kingsbury — Empirical testing of replication correctness in real databases</li>
                  <li><span>9.</span>"Time, Clocks, and the Ordering of Events in a Distributed System" by Leslie Lamport — The foundational paper on logical clocks (1978)</li>
                  <li><span>10.</span>"Consistency Tradeoffs in Modern Distributed Database System Design" by Daniel Abadi — The PACELC theorem paper</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'cockroachdb', name: 'CockroachDB', icon: '🪳' },
                    { id: 'mongodb', name: 'MongoDB', icon: '🍃' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 's3', name: 'S3', icon: '🪣' },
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

export default DatabaseReplication;
