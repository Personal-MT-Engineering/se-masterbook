import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const tocItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'step-1', label: 'Step 1: Understand the Problem' },
  { id: 'step-2', label: 'Step 2: Scope & Constraints' },
  { id: 'step-3', label: 'Step 3: Capacity Estimation' },
  { id: 'step-4', label: 'Step 4: High-Level Design' },
  { id: 'step-5', label: 'Step 5: API Design' },
  { id: 'step-6', label: 'Step 6: Data Model Design' },
  { id: 'step-7', label: 'Step 7: Detailed Components' },
  { id: 'step-8', label: 'Step 8: Scaling Strategies' },
  { id: 'step-9', label: 'Step 9: Bottlenecks & Trade-offs' },
  { id: 'step-10', label: 'Step 10: Monitoring' },
  { id: 'common-mistakes', label: 'Common Mistakes' },
  { id: 'cheat-sheet', label: 'Framework Cheat Sheet' },
  { id: 'references', label: 'References' },
];

function SystemDesignApproach() {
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
            <h1 className="problem-detail__title">General Approach for System Design</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Amazon, Microsoft, Netflix</span>
              <span className="problem-detail__meta-item">🏗️ Cloud & Fundamentals</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--architecture">Architecture</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--distributed">Distributed</span>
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
                    <span className="summary-box__item-value">A structured methodology for tackling any system design interview problem</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Any system — from URL shorteners to planet-scale distributed systems</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Scope definition, capacity math, component selection, trade-off analysis</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Load balancers, databases, caches, message queues, CDNs, microservices</span>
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
                  Introduction: Why a Structured Approach Matters
                </h2>
                <p>
                  System design interviews are fundamentally different from coding interviews. There is no single
                  correct answer, no test suite to validate your solution, and no compiler to catch your mistakes.
                  Instead, these interviews test three things simultaneously: your <strong>breadth</strong> of
                  knowledge across distributed systems, your <strong>depth</strong> of understanding in specific
                  areas, and your <strong>communication</strong> skills in explaining complex technical decisions
                  to another engineer. The candidate who communicates a reasonable design clearly will consistently
                  outperform the candidate who has a brilliant design but cannot explain it.
                </p>
                <p>
                  The most common failure modes in system design interviews are predictable and avoidable.
                  The first is <strong>jumping straight to solutions</strong> — a candidate hears "design Twitter"
                  and immediately starts drawing boxes on a whiteboard without understanding what features are in
                  scope, what the expected scale is, or what the interviewer cares about. The second is{' '}
                  <strong>lack of structure</strong> — the candidate rambles from topic to topic, discusses caching
                  before defining the data model, and never establishes a clear architecture. The third is{' '}
                  <strong>over-engineering</strong> — the candidate designs for Google-scale when the interviewer
                  specified a startup with 10,000 users, adding unnecessary complexity that would take years to build.
                </p>
                <p>
                  A framework solves all three problems. It gives you a repeatable sequence of steps that ensures
                  you cover all critical aspects of the design, allocate your time effectively across a 45-minute
                  interview, and communicate your thought process in a way that the interviewer can follow and
                  evaluate. Think of it as a checklist for pilots — even experienced pilots use checklists because
                  under pressure, humans skip steps. The same is true for engineers under interview pressure.
                </p>
                <p>
                  This guide presents a 10-step framework that works for any system design problem, from a URL
                  shortener to a planet-scale social network. Each step has a clear deliverable, a recommended
                  time allocation, and concrete examples. The steps are sequential but not rigid — you will
                  naturally iterate between them as you refine your design. The key is to visit each step at
                  least once, in roughly this order, to ensure nothing critical is missed.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 1 ============ */}
          <section id="step-1">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Step 1: Understand the Problem
                </h2>
                <p>
                  Before you draw a single box or mention a single technology, you must understand what you are
                  building. This sounds obvious, but the majority of candidates skip this step entirely. They hear
                  "design a chat application" and immediately start talking about WebSockets and message queues.
                  The problem is that "chat application" could mean anything — are we building Slack (team
                  collaboration with channels, threads, and file sharing), WhatsApp (end-to-end encrypted 1:1
                  and group messaging), or Twitch chat (one-to-many broadcast with millions of concurrent viewers)?
                  Each of these has a fundamentally different architecture.
                </p>
                <p>
                  The goal of this step is to ask clarifying questions that narrow the problem from a vague
                  prompt to a specific, well-defined system. You should spend <strong>3 to 5 minutes</strong> on
                  this step. It demonstrates engineering maturity — senior engineers never start building without
                  understanding requirements, and interviewers are explicitly looking for this behavior.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Essential Clarifying Questions
                </h3>
                <p>
                  Here are the categories of questions you should ask for any system design problem. You do not
                  need to ask all of them — pick the ones most relevant to the specific problem.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Example Questions</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Users</td>
                        <td>Who are the users? How many DAU? Are they global or regional?</td>
                        <td>Determines scale, latency requirements, and multi-region needs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Core Features</td>
                        <td>What are the 3-5 most important features? What can we deprioritize?</td>
                        <td>Prevents scope creep and focuses the design on what matters</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scale</td>
                        <td>What is the expected QPS? How much data will we store? Read-heavy or write-heavy?</td>
                        <td>Drives database choice, caching strategy, and sharding decisions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance</td>
                        <td>What latency is acceptable? Are there real-time requirements?</td>
                        <td>Determines whether you need caching, CDNs, or push-based architectures</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reliability</td>
                        <td>What is the target availability? What happens during failures?</td>
                        <td>Drives replication strategy, failover mechanisms, and consistency model</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Constraints</td>
                        <td>Are there budget constraints? Existing infrastructure we must use? Compliance requirements?</td>
                        <td>Real-world systems have constraints beyond pure technical optimization</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip: Spend 3-5 minutes on requirements. It shows maturity.</strong>
                    <br />
                    Interviewers at Google, Meta, and Amazon have confirmed that candidates who ask good clarifying
                    questions are rated higher even if their final design is simpler. The questions you ask reveal
                    how you think about problems in the real world. A senior engineer who starts coding without
                    understanding requirements is a liability. Show the interviewer you are not that engineer.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Good vs Bad Requirement Gathering
                </h3>
                <p>
                  Let us compare two approaches to the prompt "Design a notification system":
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  <div className="card" style={{ borderColor: '#ef4444' }}>
                    <div className="card__icon">❌</div>
                    <h3 className="card__title" style={{ color: '#ef4444' }}>Bad Approach</h3>
                    <p className="card__desc">
                      "Okay, so we need a notification system. I will use Kafka for the message queue, Redis for
                      caching, and PostgreSQL for storage. Let me draw the architecture..."
                      <br /><br />
                      <strong>Problem:</strong> The candidate assumed features, scale, and technology choices without
                      any context. Are we sending 100 notifications per day or 100 million? Are these push
                      notifications, emails, SMS, or in-app? This design will likely not match what the interviewer
                      had in mind.
                    </p>
                  </div>
                  <div className="card" style={{ borderColor: '#10b981' }}>
                    <div className="card__icon">✅</div>
                    <h3 className="card__title" style={{ color: '#10b981' }}>Good Approach</h3>
                    <p className="card__desc">
                      "Before I start designing, I would like to clarify a few things. What types of notifications
                      are we supporting — push, email, SMS, or all three? How many users will receive notifications
                      daily? Do we need real-time delivery or is some delay acceptable? Should users be able to
                      configure notification preferences? Is there a priority system for urgent vs routine
                      notifications?"
                      <br /><br />
                      <strong>Result:</strong> The interviewer specifies: push and email only, 50M DAU, real-time
                      for push, configurable preferences, and priority support. Now the design is targeted.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 2 ============ */}
          <section id="step-2">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Step 2: Define Scope and Constraints
                </h2>
                <p>
                  After gathering requirements through clarifying questions, you need to formally define what
                  is in scope and what is out of scope. This step transforms the conversational answers from
                  Step 1 into a concrete specification that will guide every subsequent decision. Write these
                  down explicitly — either on the whiteboard or in a shared document — so both you and the
                  interviewer are aligned.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Functional Requirements (What the System Does)
                </h3>
                <p>
                  Functional requirements describe the features and behaviors the system must support. They
                  answer the question: "What can users do with this system?" Be explicit about what is included
                  and what is excluded. For a 45-minute interview, you should aim for 3-5 core functional
                  requirements. Anything beyond that is scope creep that will prevent you from designing any
                  single feature well.
                </p>
                <p>
                  For example, if designing a social media feed, your functional requirements might be:
                  (1) Users can create posts with text and images, (2) Users can follow other users,
                  (3) Users see a ranked feed of posts from people they follow, (4) Users can like and
                  comment on posts. Explicitly out of scope: stories, reels, direct messaging, advertising,
                  and search.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Non-Functional Requirements (How the System Performs)
                </h3>
                <p>
                  Non-functional requirements (NFRs) describe the quality attributes of the system. They
                  constrain how the system achieves its functional requirements. NFRs are often more important
                  than functional requirements in system design interviews because they drive architectural
                  decisions. A feed that works but takes 10 seconds to load is useless. A payment system that
                  processes transactions but loses 1% of them is dangerous.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>NFR</th>
                        <th>Definition</th>
                        <th>Typical Target</th>
                        <th>Impact on Architecture</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency</td>
                        <td>Time from request to response, measured at p50, p95, and p99</td>
                        <td>p99 &lt; 200ms for reads, p99 &lt; 500ms for writes</td>
                        <td>Drives caching, CDN placement, database indexing, and geographic distribution</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput</td>
                        <td>Number of requests the system can handle per second</td>
                        <td>Depends on scale: 1K-1M QPS</td>
                        <td>Determines horizontal scaling needs, load balancing, and async processing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability</td>
                        <td>Percentage of time the system is operational</td>
                        <td>99.9% (8.7h downtime/year) to 99.99% (52m/year)</td>
                        <td>Drives replication factor, failover automation, multi-region deployment</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Durability</td>
                        <td>Probability that stored data is not lost</td>
                        <td>99.999999999% (11 nines) for critical data</td>
                        <td>Drives backup strategy, write-ahead logs, cross-region replication</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consistency</td>
                        <td>Whether all users see the same data at the same time</td>
                        <td>Strong for financial, eventual for social feeds</td>
                        <td>Determines database type, replication mode, and conflict resolution</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Prioritization for a 45-Minute Interview
                </h3>
                <p>
                  You cannot design everything in 45 minutes. The art of the system design interview is knowing
                  what to include and what to mention but defer. A strong approach is to tell the interviewer:
                  "Given the time constraint, I will focus deeply on [core feature 1] and [core feature 2], and
                  I will briefly touch on [feature 3] at a high level. Does that sound reasonable?" This shows
                  you can prioritize — a critical skill for senior engineers — and gives the interviewer a chance
                  to redirect you if they care more about a different feature.
                </p>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Creep Is the Silent Killer of System Design Interviews</strong>
                    <br />
                    The most common reason candidates run out of time is scope creep. They try to design every
                    feature at full depth. The result is a shallow, hand-wavy design that covers everything but
                    impresses no one. It is far better to design 3 features deeply than 10 features shallowly.
                    When you notice yourself saying "and we could also add...", stop. Ask yourself: "Is this
                    in my core scope?" If not, note it as a future enhancement and move on.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 3 ============ */}
          <section id="step-3">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  Step 3: Capacity Estimation
                </h2>
                <p>
                  Back-of-envelope calculations are a critical part of system design interviews. They serve
                  two purposes: first, they give you concrete numbers to drive architectural decisions (do we
                  need sharding? can we fit everything in memory? how many servers do we need?). Second, they
                  demonstrate to the interviewer that you think quantitatively about systems rather than making
                  vague claims like "we will need a lot of servers."
                </p>
                <p>
                  The key to capacity estimation is starting from a small number of known quantities and
                  deriving everything else. You typically start with the number of Daily Active Users (DAU)
                  and work outward to QPS, storage, bandwidth, and memory requirements. The numbers do not
                  need to be exact — order-of-magnitude accuracy is sufficient. The point is the reasoning
                  process, not the final number.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  QPS (Queries Per Second) Estimation
                </h3>
                <p>
                  The fundamental formula for QPS estimation is:
                </p>
                <pre><code>{`QPS = DAU × actions_per_user_per_day / seconds_per_day

Example:
  DAU = 100,000,000 (100M)
  Actions per user per day = 10
  Seconds per day = 86,400

  QPS = 100,000,000 × 10 / 86,400
  QPS ≈ 11,574 (approximately 12K QPS)

Peak QPS is typically 2-3x average:
  Peak QPS ≈ 12K × 3 = 36K QPS`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Storage Estimation
                </h3>
                <p>
                  Storage estimation depends on the type of data and retention period:
                </p>
                <pre><code>{`Storage = users × data_per_user × retention_period

Example (social media posts):
  Total users = 500,000,000 (500M)
  Average posts per user per day = 0.5
  Average post size = 1 KB (text + metadata)
  Retention = 5 years (1,825 days)

  Daily new data = 500M × 0.5 × 1 KB = 250 GB/day
  Total storage = 250 GB × 1,825 = 456 TB

  With replication factor of 3: 456 TB × 3 = 1.37 PB

For media (images/video):
  If 20% of posts include a 500KB image:
  Daily media = 500M × 0.5 × 0.2 × 500 KB = 25 TB/day
  5-year media = 25 TB × 1,825 = 45.6 PB`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Bandwidth Estimation
                </h3>
                <pre><code>{`Bandwidth = QPS × average_response_size

Example:
  Read QPS = 36K (peak)
  Average response = 10 KB (JSON payload)

  Bandwidth = 36,000 × 10 KB = 360 MB/s = 2.88 Gbps

  For media-heavy responses (e.g., image feed):
  QPS = 36K, avg response = 500 KB (includes thumbnails)
  Bandwidth = 36,000 × 500 KB = 18 GB/s = 144 Gbps
  → This is why CDNs are essential for media-heavy applications`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Complete Estimation Table
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Formula</th>
                        <th>Example Value</th>
                        <th>Architectural Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average QPS</td>
                        <td>DAU x actions / 86,400</td>
                        <td>~12K QPS</td>
                        <td>A single server handles ~1K-10K QPS; we need multiple servers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>Average QPS x 3</td>
                        <td>~36K QPS</td>
                        <td>Auto-scaling must handle 3x bursts; load balancer is required</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage</td>
                        <td>Users x data/user/day</td>
                        <td>250 GB/day</td>
                        <td>Need sharding if single DB cannot handle the write volume</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Storage (5yr)</td>
                        <td>Daily x 1,825 x replication</td>
                        <td>~1.4 PB</td>
                        <td>Distributed storage required; consider tiered storage (hot/warm/cold)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Bandwidth</td>
                        <td>Peak QPS x avg response</td>
                        <td>360 MB/s</td>
                        <td>CDN absorbs 90%+ of read traffic; origin servers handle ~36 MB/s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Memory</td>
                        <td>20% of daily reads x avg size</td>
                        <td>~50 GB</td>
                        <td>Fits in a single Redis cluster; 80/20 rule for cache hit ratio</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Powers of 2 and Common Numbers to Memorize</strong>
                    <br />
                    These numbers appear constantly in capacity estimation:
                    <br /><br />
                    <strong>Powers of 2:</strong> 2^10 = 1 thousand, 2^20 = 1 million, 2^30 = 1 billion, 2^40 = 1 trillion
                    <br />
                    <strong>Time:</strong> 1 day = 86,400 seconds, 1 month ~ 2.6M seconds, 1 year ~ 31.5M seconds
                    <br />
                    <strong>Storage:</strong> 1 character = 1 byte (ASCII) or 2-4 bytes (UTF-8), 1 tweet ~ 140 bytes, 1 photo ~ 500KB, 1 minute of video ~ 50MB
                    <br />
                    <strong>Throughput:</strong> A single server handles ~1K-10K QPS, Redis handles ~100K QPS, Kafka handles ~1M messages/s per partition
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 4 ============ */}
          <section id="step-4">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Step 4: High-Level Design
                </h2>
                <p>
                  This is the step most people think of when they imagine a system design interview: drawing
                  boxes and arrows on a whiteboard. The high-level design is the skeleton of your system —
                  it shows the major components, how they communicate, and how data flows through the system.
                  Start simple and iterate. Your first diagram should have 4-6 boxes at most. You can always
                  add complexity later.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Standard Architecture Template
                </h3>
                <p>
                  Almost every web-scale system follows a similar high-level pattern. Start here and customize
                  based on your specific requirements:
                </p>

                <div style={{
                  background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                  borderRadius: 16,
                  padding: '32px 24px',
                  marginTop: 20,
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                  fontFamily: 'monospace',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  color: '#e2e8f0',
                  overflowX: 'auto',
                  whiteSpace: 'pre'
                }}>
{`  ┌──────────┐     ┌──────────────┐     ┌─────────────┐     ┌──────────────┐
  │  Clients  │────▶│ Load Balancer │────▶│ App Servers  │────▶│   Database   │
  │(Web/Mobile)│     │  (L7 / DNS)  │     │ (Stateless)  │     │ (Primary DB) │
  └──────────┘     └──────────────┘     └──────┬──────┘     └──────────────┘
                                                │
                         ┌──────────────────────┼──────────────────────┐
                         │                      │                      │
                         ▼                      ▼                      ▼
                  ┌────────────┐        ┌────────────┐        ┌────────────┐
                  │   Cache    │        │  Message   │        │    CDN     │
                  │  (Redis)   │        │   Queue    │        │ (Static)   │
                  └────────────┘        └────────────┘        └────────────┘`}
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Component-by-Component Explanation
                </h3>
                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Clients (Web, Mobile, API consumers)',
                      desc: 'The entry point. Clients send HTTP/HTTPS requests to your system. For web apps, this is the browser. For mobile, the native app. For third-party integrations, API clients. All clients should go through the same load balancer — never expose app servers directly.',
                    },
                    {
                      title: 'Load Balancer',
                      desc: 'Distributes incoming traffic across multiple app server instances. Handles SSL termination, health checks, and connection pooling. Can be hardware (F5), software (Nginx, HAProxy), or cloud-native (AWS ALB, GCP Cloud Load Balancer). Use Layer 7 (application) load balancing for HTTP routing and Layer 4 (transport) for raw TCP performance.',
                    },
                    {
                      title: 'Application Servers (Stateless)',
                      desc: 'The business logic layer. These servers process requests, apply rules, and coordinate between services. The critical design constraint is that they must be stateless — no session data stored locally. All state lives in the database or cache. This allows horizontal scaling: add more servers to handle more traffic, remove servers when traffic drops.',
                    },
                    {
                      title: 'Database (Primary Data Store)',
                      desc: 'The source of truth for your system. Choose SQL (PostgreSQL, MySQL) for structured data with complex queries and ACID transactions. Choose NoSQL (Cassandra, DynamoDB, MongoDB) for high write throughput, flexible schemas, and horizontal scalability. The database choice is one of the most consequential decisions in your design.',
                    },
                    {
                      title: 'Cache (Redis / Memcached)',
                      desc: 'Sits between the app servers and the database. Stores frequently accessed data in memory for sub-millisecond reads. Reduces database load by 80-90%. Use cache-aside (lazy loading) for read-heavy workloads and write-through for data that must be immediately consistent. Redis is the default choice for most systems.',
                    },
                    {
                      title: 'Message Queue (Kafka / RabbitMQ / SQS)',
                      desc: 'Decouples producers from consumers. Used for asynchronous processing: sending emails, generating thumbnails, updating search indexes, and processing analytics. Provides buffering during traffic spikes — the queue absorbs the burst and consumers process at their own pace. Essential for any operation that does not need to complete before responding to the user.',
                    },
                    {
                      title: 'CDN (Content Delivery Network)',
                      desc: 'Serves static assets (images, videos, CSS, JavaScript) from edge locations close to users. Reduces latency by 50-80% for static content and offloads bandwidth from your origin servers. For media-heavy applications, the CDN handles 90%+ of all bandwidth. Use Cloudflare, AWS CloudFront, or Akamai.',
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
                  When to Add Additional Components
                </h3>
                <p>
                  Start with the basic template and only add components when your requirements demand them.
                  Here is a decision guide:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '💨',
                      title: 'Add Cache When...',
                      desc: 'Read QPS exceeds what your database can handle, or latency requirements are below what the database can deliver. Rule of thumb: if read-to-write ratio is > 10:1, add a cache layer.',
                    },
                    {
                      icon: '📨',
                      title: 'Add Message Queue When...',
                      desc: 'You have operations that do not need to complete synchronously (emails, notifications, analytics). Or when you need to buffer traffic spikes to protect downstream services from overload.',
                    },
                    {
                      icon: '🌍',
                      title: 'Add CDN When...',
                      desc: 'You serve static content (images, videos, files) or have users distributed globally. A CDN reduces latency for distant users and offloads bandwidth from origin servers.',
                    },
                    {
                      icon: '🔄',
                      title: 'Add Read Replicas When...',
                      desc: 'Your database read throughput is a bottleneck but write volume is manageable. Read replicas scale reads horizontally while the primary handles all writes.',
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

          {/* ============ STEP 5 ============ */}
          <section id="step-5">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  Step 5: API Design
                </h2>
                <p>
                  The API is the contract between your system and its consumers. Designing the API before
                  diving into implementation details forces you to think about the system from the user's
                  perspective — what operations do they need to perform, what data do they send, and what
                  data do they receive? A well-designed API also clarifies the internal architecture: each
                  API endpoint maps to one or more internal services and data flows.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  REST vs gRPC Decision Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Criteria</th>
                        <th>REST (HTTP/JSON)</th>
                        <th>gRPC (HTTP/2 + Protobuf)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Public APIs, web clients, simple CRUD</td>
                        <td>Internal service-to-service, streaming, high performance</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serialization</td>
                        <td>JSON (human-readable, larger payloads)</td>
                        <td>Protobuf (binary, 3-10x smaller and faster)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming</td>
                        <td>WebSockets (separate protocol)</td>
                        <td>Bidirectional streaming built-in</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Browser Support</td>
                        <td>Native (fetch/XMLHttpRequest)</td>
                        <td>Requires gRPC-Web proxy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code Generation</td>
                        <td>Optional (OpenAPI/Swagger)</td>
                        <td>Built-in from .proto files</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Caching</td>
                        <td>HTTP caching (ETags, Cache-Control)</td>
                        <td>No native HTTP caching</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Example: Social Media App API
                </h3>
                <pre><code>{`# Posts
POST   /api/v1/posts                    # Create a new post
GET    /api/v1/posts/{post_id}           # Get a specific post
DELETE /api/v1/posts/{post_id}           # Delete a post
PUT    /api/v1/posts/{post_id}           # Update a post

# Feed
GET    /api/v1/feed?cursor={cursor}&limit=20  # Get user's feed (cursor-based pagination)

# Social
POST   /api/v1/users/{user_id}/follow    # Follow a user
DELETE /api/v1/users/{user_id}/follow    # Unfollow a user
GET    /api/v1/users/{user_id}/followers?cursor={cursor}&limit=20  # List followers

# Interactions
POST   /api/v1/posts/{post_id}/likes     # Like a post
DELETE /api/v1/posts/{post_id}/likes     # Unlike a post
POST   /api/v1/posts/{post_id}/comments  # Comment on a post`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Request/Response Example
                </h3>
                <pre><code>{`// POST /api/v1/posts
// Request
{
  "content": "Just shipped the new feature!",
  "media_ids": ["img_abc123", "img_def456"],
  "visibility": "public",
  "location": { "lat": 37.7749, "lng": -122.4194 }
}

// Response (201 Created)
{
  "data": {
    "id": "post_789xyz",
    "author": {
      "id": "user_123",
      "username": "janedoe",
      "avatar_url": "https://cdn.example.com/avatars/user_123.jpg"
    },
    "content": "Just shipped the new feature!",
    "media": [
      { "id": "img_abc123", "url": "https://cdn.example.com/media/img_abc123.jpg", "type": "image" }
    ],
    "like_count": 0,
    "comment_count": 0,
    "created_at": "2026-02-16T10:30:00Z"
  },
  "meta": {
    "request_id": "req_abc123"
  }
}`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pagination, Rate Limiting, and Authentication
                </h3>
                <p>
                  Three cross-cutting concerns that apply to every API endpoint:
                </p>
                <p>
                  <strong>Pagination:</strong> Always use cursor-based pagination for feeds and lists. Offset-based
                  pagination (page=2&limit=20) breaks when data is inserted or deleted between pages — users see
                  duplicates or miss items. Cursor-based pagination uses an opaque token (typically the last item's
                  ID or timestamp) that points to the exact position in the dataset. Example:{' '}
                  <code>GET /feed?cursor=eyJpZCI6MTIzfQ&limit=20</code>. The cursor is a base64-encoded JSON
                  object that the server decodes to construct the query.
                </p>
                <p>
                  <strong>Rate Limiting:</strong> Every API should include rate limit headers in every response:{' '}
                  <code>X-RateLimit-Limit</code>, <code>X-RateLimit-Remaining</code>, and{' '}
                  <code>X-RateLimit-Reset</code>. On 429 responses, include a <code>Retry-After</code> header.
                  This allows clients to implement intelligent backoff without guessing.
                </p>
                <p>
                  <strong>Authentication:</strong> Use bearer tokens in the Authorization header:{' '}
                  <code>Authorization: Bearer eyJhbGciOiJSUzI1NiIs...</code>. For machine-to-machine APIs, use
                  API keys. Never pass credentials in query parameters — they end up in server logs and browser
                  history.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 6 ============ */}
          <section id="step-6">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  Step 6: Data Model Design
                </h2>
                <p>
                  The data model is the foundation of your system. Every feature, every API endpoint, and every
                  query ultimately depends on how you structure and store your data. A poor data model creates
                  problems that are extraordinarily expensive to fix later — migration of billions of rows,
                  rewriting query logic, and re-indexing are among the most painful operations in software
                  engineering. Getting the data model right early is one of the highest-leverage activities in
                  system design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  SQL vs NoSQL Decision Tree
                </h3>
                <p>
                  The SQL vs NoSQL decision is not about which is "better" — it is about which is better
                  for your specific access patterns, consistency requirements, and scale needs. Here is a
                  structured way to make the decision:
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>SQL (PostgreSQL, MySQL)</th>
                        <th>NoSQL (DynamoDB, Cassandra, MongoDB)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Relationships</td>
                        <td>Complex relationships with JOINs (users + posts + comments + likes)</td>
                        <td>Simple key-value or document access; denormalize instead of JOIN</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consistency</td>
                        <td>ACID transactions, strong consistency by default</td>
                        <td>Eventual consistency (tunable in some systems like Cassandra)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Schema</td>
                        <td>Rigid schema, enforced by the database, migrations needed for changes</td>
                        <td>Flexible schema, application-level validation, easy to evolve</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Write Scalability</td>
                        <td>Vertical scaling primarily; sharding is complex and manual</td>
                        <td>Horizontal scaling built-in; auto-sharding across nodes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Flexibility</td>
                        <td>Ad-hoc queries, aggregations, GROUP BY, window functions</td>
                        <td>Limited query patterns; must design schema around access patterns</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Financial systems, e-commerce, CMS, analytics, OLTP workloads</td>
                        <td>Chat messages, IoT data, session stores, real-time feeds, time-series</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Example Schema Design (Social Media)
                </h3>
                <pre><code>{`-- Users table
CREATE TABLE users (
    id          BIGINT PRIMARY KEY,
    username    VARCHAR(30) UNIQUE NOT NULL,
    email       VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(100),
    avatar_url  TEXT,
    bio         VARCHAR(500),
    created_at  TIMESTAMP DEFAULT NOW(),
    updated_at  TIMESTAMP DEFAULT NOW()
);

-- Posts table
CREATE TABLE posts (
    id          BIGINT PRIMARY KEY,
    author_id   BIGINT NOT NULL REFERENCES users(id),
    content     TEXT NOT NULL,
    visibility  VARCHAR(20) DEFAULT 'public',
    like_count  INT DEFAULT 0,
    comment_count INT DEFAULT 0,
    created_at  TIMESTAMP DEFAULT NOW(),
    INDEX idx_author_created (author_id, created_at DESC)
);

-- Followers table (many-to-many relationship)
CREATE TABLE followers (
    follower_id BIGINT NOT NULL REFERENCES users(id),
    followee_id BIGINT NOT NULL REFERENCES users(id),
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (follower_id, followee_id),
    INDEX idx_followee (followee_id, created_at DESC)
);

-- Likes table
CREATE TABLE likes (
    user_id     BIGINT NOT NULL REFERENCES users(id),
    post_id     BIGINT NOT NULL REFERENCES posts(id),
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, post_id),
    INDEX idx_post (post_id, created_at DESC)
);`}</code></pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Indexing Strategies
                </h3>
                <p>
                  Indexes are the primary tool for query optimization. Without proper indexes, the database
                  performs full table scans, which are O(n) and devastating at scale. The general rule: create
                  indexes for every column or combination of columns that appears in WHERE, JOIN, or ORDER BY
                  clauses of your frequently executed queries.
                </p>
                <p>
                  <strong>Composite indexes</strong> (multi-column) follow the leftmost prefix rule: an index
                  on (author_id, created_at) can be used for queries filtering on author_id alone or on both
                  author_id and created_at, but NOT for queries filtering on created_at alone. Order matters.
                </p>
                <p>
                  <strong>Covering indexes</strong> include all columns needed by a query, allowing the database
                  to serve the query entirely from the index without accessing the table data. This eliminates
                  disk I/O for the main table and can be 10-100x faster for certain query patterns.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  When to Denormalize
                </h3>
                <p>
                  Normalization reduces data redundancy but increases query complexity (more JOINs).
                  Denormalization increases redundancy but simplifies reads. In system design interviews,
                  you should denormalize when:
                </p>
                <ul>
                  <li><strong>Read performance is critical:</strong> The feed does not have time for a 5-table JOIN on every request. Store the author's display name and avatar URL directly in the post document.</li>
                  <li><strong>Data is read-heavy:</strong> If the read-to-write ratio is 100:1 or higher, the cost of updating denormalized data on writes is amortized over many fast reads.</li>
                  <li><strong>Data rarely changes:</strong> A user's display name changes once a year. Denormalizing it into every post is cheap because updates are rare.</li>
                  <li><strong>You are using NoSQL:</strong> NoSQL databases do not support JOINs. You must denormalize or perform application-side joins (which are expensive at scale).</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sharding Key Selection
                </h3>
                <p>
                  When your database grows beyond what a single server can handle, you need to shard — split
                  data across multiple database instances. The sharding key determines which shard a row lives
                  on. Choosing the right sharding key is critical:
                </p>
                <p>
                  <strong>Good sharding key:</strong> user_id. Distributes data evenly across shards. All data
                  for a single user lives on one shard, so queries like "get all posts by user X" hit a single
                  shard. Cross-user queries (like a global trending feed) require scatter-gather across all shards,
                  but these are less common and can be served from a pre-computed cache.
                </p>
                <p>
                  <strong>Bad sharding key:</strong> created_at. All recent data goes to the same shard (the
                  one handling the current time range), creating a hotspot. Older shards sit idle while the
                  current shard is overwhelmed. This is the most common sharding mistake.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 7 ============ */}
          <section id="step-7">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💾</span>
                  Step 7: Detailed Component Design
                </h2>
                <p>
                  After establishing the high-level architecture, API, and data model, it is time to deep
                  dive into the most important components. This is where you differentiate yourself from other
                  candidates. The high-level design shows you can think at breadth; the detailed component design
                  shows you can think at depth. Interviewers use this section to gauge your seniority — junior
                  engineers stay at the surface, senior engineers go deep.
                </p>
                <p>
                  You do not need to deep dive into every component. Pick 2-3 components that are
                  (a) the most technically interesting, (b) the most critical to the system's success, or
                  (c) the ones the interviewer seems most interested in. For each component, discuss the
                  algorithm, data structures, protocols, and failure modes.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Pick the components that are most interesting or novel.</strong>
                    <br />
                    If you are designing a chat application, the message delivery system and presence (online/offline)
                    system are the most interesting deep dives. The user authentication system, while necessary, is
                    a solved problem — there is nothing novel to discuss. Spend your time where you can demonstrate
                    the most depth and insight.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  How to Pick Components for Deep Dive
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>System Type</th>
                        <th>Best Deep Dive Components</th>
                        <th>Why These Are Interesting</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chat Application</td>
                        <td>Message delivery, presence system, end-to-end encryption</td>
                        <td>Real-time delivery guarantees, connection management at scale, cryptographic protocols</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Social Media Feed</td>
                        <td>Feed generation (fan-out), ranking algorithm, content moderation</td>
                        <td>Push vs pull trade-offs, ML ranking, real-time content safety</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>URL Shortener</td>
                        <td>Key generation, redirect service, analytics pipeline</td>
                        <td>Collision avoidance, ultra-low-latency reads, real-time aggregation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ride Sharing</td>
                        <td>Matching algorithm, location tracking, surge pricing</td>
                        <td>Geospatial indexing, real-time optimization, dynamic pricing models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment System</td>
                        <td>Transaction processing, idempotency, reconciliation</td>
                        <td>Exactly-once semantics, distributed transactions, financial auditability</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Example Deep Dive: Chat Message Delivery
                </h3>
                <p>
                  Let us walk through a detailed component design for message delivery in a chat application.
                  This demonstrates the level of depth interviewers expect at senior levels.
                </p>

                <p>
                  <strong>Connection Management:</strong> Each client maintains a persistent WebSocket connection
                  to a Chat Gateway server. When the user opens the app, the client establishes a WebSocket
                  connection and registers itself with the gateway. The gateway maintains a mapping of{' '}
                  <code>user_id → gateway_server_id</code> in a shared store (Redis). When user A sends a
                  message to user B, the system looks up which gateway server user B is connected to and routes
                  the message there.
                </p>

                <pre><code>{`// Message delivery flow
1. User A sends message via WebSocket to Gateway-1
2. Gateway-1 writes message to database (for durability)
3. Gateway-1 publishes message to message broker (Kafka/Redis Pub-Sub)
4. Gateway-1 looks up User B's gateway: Redis GET "user:B:gateway" → "Gateway-3"
5. Gateway-3 receives the message from the broker
6. Gateway-3 pushes message to User B via WebSocket
7. User B's client sends ACK back to Gateway-3
8. Gateway-3 marks message as "delivered" in database

// If User B is offline:
5. No gateway found for User B (no active WebSocket)
6. Message stored in "pending_messages" queue
7. When User B comes online and connects:
   a. Gateway checks pending_messages for User B
   b. Delivers all pending messages in order
   c. User B sends ACKs for each message`}</code></pre>

                <p>
                  <strong>Ordering Guarantees:</strong> Messages between two users must arrive in the order they
                  were sent. This is achieved by assigning a monotonically increasing sequence number to each
                  message within a conversation. The client buffers messages and displays them sorted by sequence
                  number, handling the case where message 5 arrives before message 4 due to network reordering.
                </p>

                <p>
                  <strong>Exactly-Once Delivery:</strong> Network failures can cause the same message to be
                  delivered twice. Each message has a client-generated idempotency key (UUID). The server deduplicates
                  using this key — if a message with the same key already exists, the server returns the existing
                  message instead of creating a duplicate. The client retries failed sends with the same idempotency
                  key, guaranteeing exactly-once semantics from the user's perspective.
                </p>

                <p>
                  <strong>Group Messages:</strong> For group chats, the message is fan-out to all group members.
                  If the group has 100 members on 50 different gateway servers, the message broker handles the
                  fan-out. Each gateway server subscribed to the group's topic receives the message and delivers
                  it to the connected members. This is more efficient than the sender looking up each member's
                  gateway individually.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 8 ============ */}
          <section id="step-8">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Step 8: Scaling Strategies
                </h2>
                <p>
                  Scaling is about maintaining performance as load increases. There are two fundamental
                  approaches: vertical scaling (bigger machines) and horizontal scaling (more machines).
                  In practice, you will use both — vertical scaling for databases that are hard to distribute,
                  and horizontal scaling for stateless application servers that are easy to distribute.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Horizontal vs Vertical Scaling
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  <div className="card">
                    <div className="card__icon">📈</div>
                    <h3 className="card__title">Vertical Scaling (Scale Up)</h3>
                    <p className="card__desc">
                      Add more CPU, RAM, or disk to an existing server. Simple — no code changes needed.
                      But there is a hard ceiling: the largest available server has finite resources. Single
                      point of failure. Used for databases (RDS instance size upgrade) and when horizontal
                      scaling adds unacceptable complexity. Going from 8 cores to 64 cores can handle 8x more
                      traffic with zero architectural changes.
                    </p>
                  </div>
                  <div className="card">
                    <div className="card__icon">📊</div>
                    <h3 className="card__title">Horizontal Scaling (Scale Out)</h3>
                    <p className="card__desc">
                      Add more servers and distribute the load across them. No theoretical ceiling — you
                      can always add more servers. But requires a load balancer, stateless application design,
                      and potentially data partitioning. More complex but more resilient: losing one of 10
                      servers degrades performance by 10%, losing your only server is a total outage.
                    </p>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Database Sharding Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hash-Based</td>
                        <td>shard = hash(key) % num_shards</td>
                        <td>Even distribution, simple to implement</td>
                        <td>Resharding requires data migration; adding a shard moves ~1/N of all data</td>
                        <td>User data, session stores, caches</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consistent Hashing</td>
                        <td>Keys and shards mapped to a hash ring; key goes to nearest shard clockwise</td>
                        <td>Adding/removing a shard only moves 1/N of data, not all of it</td>
                        <td>More complex implementation; virtual nodes needed for balance</td>
                        <td>Distributed caches (Memcached), CDN routing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Range-Based</td>
                        <td>Shard by value range (e.g., user IDs 1-1M on shard 1, 1M-2M on shard 2)</td>
                        <td>Range queries stay on one shard; easy to understand</td>
                        <td>Uneven distribution if data is not uniformly distributed; hotspots on recent data</td>
                        <td>Time-series data, geographic data, alphabetical indexes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geographic</td>
                        <td>Shard by user's region (EU users on EU shard, US users on US shard)</td>
                        <td>Data locality reduces latency; compliance with data residency laws (GDPR)</td>
                        <td>Cross-region queries are expensive; uneven load if one region is larger</td>
                        <td>Global applications with data residency requirements</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Caching Layers
                </h3>
                <p>
                  Caching operates at multiple layers, each serving a different purpose:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Client-Side Cache (Browser / App)',
                      desc: 'HTTP cache headers (Cache-Control, ETag, Last-Modified) tell the browser to reuse previous responses. Mobile apps can cache API responses in local storage. Zero server load for cached requests. TTL should be short (seconds to minutes) for dynamic data, long (hours to days) for static assets.',
                    },
                    {
                      title: 'CDN Cache (Edge)',
                      desc: 'CDNs like Cloudflare and CloudFront cache static assets and even API responses at edge locations worldwide. Reduces latency from 200ms (origin) to 20ms (edge). Configure with Vary headers to cache personalized content correctly. CDN cache invalidation propagates in 5-30 seconds globally.',
                    },
                    {
                      title: 'Application Cache (Redis / Memcached)',
                      desc: 'In-memory cache between app servers and database. Cache-aside pattern: check cache first, on miss read from DB and populate cache. Write-through pattern: write to cache and DB simultaneously. Most impactful layer — reduces DB load by 80-90% and cuts p99 latency by 10x for cache hits.',
                    },
                    {
                      title: 'Database Cache (Query Cache / Buffer Pool)',
                      desc: 'Built-in database caching (PostgreSQL shared_buffers, MySQL buffer pool). Caches frequently accessed data pages in memory. No application code changes needed. Effective for working sets that fit in memory but less controllable than application-level caching.',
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
                  Load Balancing Algorithms
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>How It Works</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Round Robin</td>
                        <td>Requests distributed sequentially across servers (1, 2, 3, 1, 2, 3...)</td>
                        <td>Homogeneous servers with similar request processing times</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weighted Round Robin</td>
                        <td>Like round robin but servers with more capacity receive proportionally more traffic</td>
                        <td>Mixed server sizes (e.g., during gradual hardware upgrades)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Least Connections</td>
                        <td>Route to the server with the fewest active connections</td>
                        <td>Requests with variable processing times (some fast, some slow)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IP Hash</td>
                        <td>Hash the client IP to determine the target server; same client always goes to same server</td>
                        <td>Session affinity without cookies; useful for WebSocket connections</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consistent Hashing</td>
                        <td>Servers on a hash ring; requests routed to nearest server. Adding/removing servers minimizes redistribution.</td>
                        <td>Distributed caches where each server stores different data; cache affinity</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Read Replicas and Write-Ahead Logs
                </h3>
                <p>
                  <strong>Read replicas</strong> are copies of the primary database that serve read-only queries.
                  The primary database handles all writes and asynchronously replicates changes to read replicas.
                  This scales read throughput linearly — 3 replicas handle 3x the read load. The trade-off is
                  replication lag: reads from replicas may return stale data (typically 10-100ms behind the primary).
                  For most applications, this eventual consistency is acceptable. For critical reads (e.g., "did my
                  payment go through?"), route to the primary.
                </p>
                <p>
                  <strong>Write-Ahead Logs (WAL)</strong> are the mechanism behind database durability. Before
                  modifying any data page, the database writes the intended change to a sequential log on disk.
                  If the server crashes mid-write, the WAL is replayed on recovery to restore the database to a
                  consistent state. WAL is also the mechanism for replication — the primary streams its WAL to
                  replicas, which apply the changes in order. This is how PostgreSQL streaming replication,
                  MySQL binary log replication, and Cassandra commit logs work.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 9 ============ */}
          <section id="step-9">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Step 9: Bottlenecks and Trade-offs
                </h2>
                <p>
                  Discussing trade-offs is what separates a good system design answer from a great one.
                  Every architectural decision involves giving something up to gain something else. The
                  interviewer wants to see that you understand these trade-offs and can make informed
                  decisions based on the specific requirements.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The CAP Theorem
                </h3>
                <p>
                  The CAP theorem states that in the presence of a network partition (P), a distributed
                  system must choose between Consistency (C) and Availability (A). In practice, network
                  partitions are inevitable in distributed systems, so the real choice is between CP
                  (consistent but may be unavailable during partitions) and AP (available but may return
                  stale data during partitions).
                </p>
                <p>
                  <strong>CP systems</strong> (e.g., HBase, MongoDB with majority reads, Zookeeper) prioritize
                  returning the correct answer, even if it means rejecting requests during a partition. Use
                  CP for financial transactions, inventory management, leader election, and configuration
                  management where stale data causes real harm.
                </p>
                <p>
                  <strong>AP systems</strong> (e.g., Cassandra, DynamoDB, CouchDB) prioritize always accepting
                  requests, even if different replicas may temporarily disagree. Use AP for social media feeds,
                  analytics, user preferences, and any system where brief inconsistency is acceptable and
                  availability is paramount.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Consistency Models
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Guarantee</th>
                        <th>Latency Impact</th>
                        <th>Example Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Strong Consistency</td>
                        <td>All reads return the most recent write</td>
                        <td>High — requires synchronous replication or consensus</td>
                        <td>Bank balance, inventory count, user authentication state</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual Consistency</td>
                        <td>All replicas converge to the same value eventually</td>
                        <td>Low — reads can be served from any replica immediately</td>
                        <td>Social media like count, analytics counters, DNS propagation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Causal Consistency</td>
                        <td>Causally related operations are seen in the same order by all</td>
                        <td>Medium — tracks causal dependencies, not total order</td>
                        <td>Comment threads (reply always appears after the parent), collaborative editing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read-Your-Writes</td>
                        <td>A user always sees their own writes immediately</td>
                        <td>Low — route reads to primary for the writing user only</td>
                        <td>Profile updates (user edits bio and immediately sees the change)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Common Trade-offs with Examples
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Trade-off</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Real-World Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency vs Throughput</td>
                        <td>Process each request individually (low latency)</td>
                        <td>Batch requests and process together (high throughput)</td>
                        <td>Real-time search: index immediately vs batch indexing every 5 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability vs Consistency</td>
                        <td>Always respond, even with stale data (AP)</td>
                        <td>Only respond with correct data, even if unavailable (CP)</td>
                        <td>Shopping cart (AP, always add items) vs inventory count (CP, never oversell)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost vs Performance</td>
                        <td>Cache everything in memory (fast but expensive)</td>
                        <td>Read from disk on demand (slow but cheap)</td>
                        <td>Hot data in Redis ($0.10/GB/hr), warm data in SSD ($0.01/GB/hr), cold data in S3 ($0.001/GB/hr)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Simplicity vs Flexibility</td>
                        <td>Monolith: one codebase, one deployment, one database</td>
                        <td>Microservices: independent services, independent scaling, polyglot persistence</td>
                        <td>Startup (monolith for speed) vs mature company (microservices for scale)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Read vs Write Optimization</td>
                        <td>Normalize data, compute on read (fan-out on read)</td>
                        <td>Denormalize data, pre-compute on write (fan-out on write)</td>
                        <td>Twitter feed: pull model vs push model for celebrity tweets</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy vs Speed</td>
                        <td>Exact counts (synchronous, consistent)</td>
                        <td>Approximate counts (async, eventually consistent)</td>
                        <td>Facebook like count: HyperLogLog approximation vs exact COUNT(*) query</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STEP 10 ============ */}
          <section id="step-10">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Step 10: Monitoring and Observability
                </h2>
                <p>
                  A system you cannot observe is a system you cannot operate. Monitoring and observability
                  are not afterthoughts — they are fundamental requirements for any production system. In a
                  system design interview, mentioning monitoring proactively (before the interviewer asks)
                  signals that you think about systems holistically and have real-world operational experience.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Three Pillars of Observability
                </h3>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📊',
                      title: 'Metrics',
                      desc: 'Numerical measurements collected over time. Examples: request count, error rate, latency percentiles (p50, p95, p99), CPU usage, memory usage, queue depth. Stored in time-series databases (Prometheus, Datadog, CloudWatch). Used for dashboards and alerting. Low cardinality — aggregated, not per-request.',
                    },
                    {
                      icon: '📝',
                      title: 'Logs',
                      desc: 'Detailed records of discrete events. Each log entry captures what happened, when, and context (request ID, user ID, error message). Stored in log aggregation systems (ELK Stack, Splunk, CloudWatch Logs). High cardinality — one entry per event. Used for debugging specific issues after they are detected by metrics.',
                    },
                    {
                      icon: '🔗',
                      title: 'Traces',
                      desc: 'End-to-end records of a single request as it flows through multiple services. Each trace has a unique trace ID that correlates logs across services. Shows exactly where time is spent: 50ms in API gateway, 200ms in database query, 30ms in cache lookup. Tools: Jaeger, Zipkin, AWS X-Ray. Essential for debugging latency in microservices.',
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
                  Key Metrics to Monitor
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Tells You</th>
                        <th>Healthy Range</th>
                        <th>Alert When</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>p50 Latency</td>
                        <td>Median response time — what most users experience</td>
                        <td>&lt; 100ms for APIs</td>
                        <td>Sustained increase of 2x or more</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>p99 Latency</td>
                        <td>Worst-case response time for 99% of requests; tail latency</td>
                        <td>&lt; 500ms for APIs</td>
                        <td>Exceeds SLO target for 5+ minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Rate (5xx)</td>
                        <td>Percentage of requests failing due to server errors</td>
                        <td>&lt; 0.1%</td>
                        <td>&gt; 1% for 2+ minutes (page on-call)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput (QPS)</td>
                        <td>Requests processed per second; indicates load</td>
                        <td>Within 80% of capacity</td>
                        <td>&gt; 90% capacity (scale up alert); sudden drop (possible outage upstream)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Saturation</td>
                        <td>How "full" a resource is — CPU, memory, disk, connections</td>
                        <td>&lt; 70% for headroom</td>
                        <td>&gt; 85% sustained (need to scale before hitting 100%)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  SLA, SLO, and SLI
                </h3>
                <p>
                  These three terms form the foundation of reliability engineering:
                </p>
                <p>
                  <strong>SLI (Service Level Indicator):</strong> A quantitative measure of service behavior.
                  Example: "The proportion of requests served in under 200ms." This is a raw measurement.
                </p>
                <p>
                  <strong>SLO (Service Level Objective):</strong> A target value for an SLI. Example: "99.9%
                  of requests shall be served in under 200ms, measured over a rolling 30-day window." This is
                  an internal goal that the engineering team commits to.
                </p>
                <p>
                  <strong>SLA (Service Level Agreement):</strong> A contractual commitment to customers with
                  consequences for violation. Example: "If monthly availability drops below 99.95%, customers
                  receive a 10% credit." SLAs are set slightly looser than SLOs to provide a buffer. If your
                  SLO is 99.9%, your SLA might be 99.5%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Health Checks and Circuit Breakers
                </h3>
                <p>
                  <strong>Health checks</strong> are endpoints that report whether a service is functioning correctly.
                  A basic health check returns HTTP 200 if the process is alive. A deep health check verifies
                  connectivity to dependencies (database, cache, message queue). Load balancers use health checks
                  to route traffic away from unhealthy instances. Kubernetes uses liveness probes (restart if
                  failed) and readiness probes (stop sending traffic if not ready).
                </p>
                <p>
                  <strong>Circuit breakers</strong> prevent cascading failures. When service A calls service B
                  and B starts failing, the circuit breaker in A "opens" after N consecutive failures. While open,
                  A immediately returns an error (or a cached/default response) without calling B, giving B time
                  to recover. After a timeout, the circuit breaker moves to "half-open" and allows a few test
                  requests. If they succeed, the circuit closes and normal operation resumes. This pattern
                  prevents one failing service from dragging down the entire system through resource exhaustion
                  (thread pools, connection pools filling up with timed-out requests).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dashboards
                </h3>
                <p>
                  Every system should have at least three dashboards: a <strong>high-level service dashboard</strong>{' '}
                  showing the four golden signals (latency, traffic, errors, saturation), a{' '}
                  <strong>dependency dashboard</strong> showing the health of upstream and downstream services,
                  and a <strong>business metrics dashboard</strong> showing user-facing outcomes (signups, messages
                  sent, transactions completed). The high-level dashboard is what the on-call engineer looks at
                  first during an incident. The dependency dashboard helps isolate whether the problem is in your
                  service or a dependency. The business dashboard confirms whether the technical issue is actually
                  affecting users.
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMMON MISTAKES ============ */}
          <section id="common-mistakes">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Common Mistakes
                </h2>
                <p>
                  After conducting and reviewing hundreds of system design interviews, these are the most
                  common mistakes that cost candidates offers. Each mistake is avoidable with awareness and
                  practice.
                </p>

                <div className="step-flow" style={{ marginTop: 24 }}>
                  {[
                    {
                      title: '1. Not Clarifying Requirements',
                      desc: 'The single most common mistake. Candidates hear "design X" and immediately start drawing boxes. Without understanding scope, scale, and priorities, you will design the wrong system. Spend 3-5 minutes asking questions. If the interviewer says "you decide," make explicit assumptions and state them clearly.',
                    },
                    {
                      title: '2. Jumping to Implementation Details',
                      desc: 'Discussing Redis data structures before establishing the high-level architecture is like choosing paint colors before the house has walls. Always go top-down: requirements → high-level design → API → data model → detailed components. The interviewer cannot evaluate your Redis knowledge if they do not understand the overall system.',
                    },
                    {
                      title: '3. Ignoring Non-Functional Requirements',
                      desc: 'Designing a system that works functionally but ignoring latency, availability, consistency, and durability. These NFRs drive the most important architectural decisions. A system that "works" but takes 30 seconds per request or loses data hourly is not a system at all.',
                    },
                    {
                      title: '4. Over-Engineering the Solution',
                      desc: 'Adding Kafka, Redis, Elasticsearch, a service mesh, and Kubernetes for a system with 1,000 users. Complexity has a cost: development time, operational burden, and more failure modes. Start simple and add complexity only when the requirements demand it. If the system serves 100 QPS, a single PostgreSQL instance is fine.',
                    },
                    {
                      title: '5. Not Discussing Trade-offs',
                      desc: 'Stating decisions as absolute truths: "We use NoSQL because it scales better." Every decision has trade-offs. Say instead: "We chose DynamoDB over PostgreSQL because our access pattern is simple key-value lookups with high write throughput, and we can accept eventual consistency. The trade-off is losing ad-hoc query flexibility and ACID transactions."',
                    },
                    {
                      title: '6. Forgetting About Failure Modes',
                      desc: 'Designing only for the happy path. What happens when the database goes down? When a downstream service is slow? When a data center loses power? Production systems must handle failures gracefully. Discuss redundancy, failover, circuit breakers, and degraded-mode operation.',
                    },
                    {
                      title: '7. Not Estimating Capacity',
                      desc: 'Making architectural decisions without quantitative justification. "We need sharding" — why? How much data do you have? What is the QPS? Does a single server actually not handle it? Back-of-envelope math takes 2 minutes and turns vague claims into concrete, defensible decisions.',
                    },
                    {
                      title: '8. Designing in a Vacuum',
                      desc: 'Ignoring organizational and operational constraints. Who will maintain this system? Does the team have Kubernetes expertise? What is the budget? A technically perfect design that the team cannot build, deploy, or operate is worthless. The best design is the simplest one that meets the requirements within the team\'s capabilities.',
                    },
                    {
                      title: '9. Not Communicating Your Thought Process',
                      desc: 'Thinking silently for long periods and then presenting a final design. The interviewer cannot evaluate your reasoning if they cannot hear it. Narrate your thought process: "I am considering SQL vs NoSQL here. Given our access pattern of... I am leaning toward... because..." Even if you reach the wrong conclusion, showing good reasoning is often worth more than a correct answer with no explanation.',
                    },
                    {
                      title: '10. Treating Every Problem the Same',
                      desc: 'Applying the same architecture to every problem. A real-time chat system, a batch analytics pipeline, and an e-commerce checkout have fundamentally different requirements and demand different architectures. The framework gives you structure, but the content of each step should be tailored to the specific problem.',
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

          {/* ============ CHEAT SHEET ============ */}
          <section id="cheat-sheet">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">❌</span>
                  Framework Cheat Sheet
                </h2>
                <p>
                  Use this quick reference during your preparation. For a 45-minute interview, the time
                  allocations below ensure you cover all critical aspects without running out of time on
                  any single step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  10-Step Framework with Time Allocation
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Step</th>
                        <th>Activity</th>
                        <th>Time (45 min)</th>
                        <th>Key Deliverable</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1</td>
                        <td>Understand the Problem</td>
                        <td>3-5 min</td>
                        <td>List of clarifying questions and answers</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2</td>
                        <td>Define Scope and Constraints</td>
                        <td>2-3 min</td>
                        <td>Functional and non-functional requirements written down</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3</td>
                        <td>Capacity Estimation</td>
                        <td>3-5 min</td>
                        <td>QPS, storage, bandwidth numbers with calculations shown</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4</td>
                        <td>High-Level Design</td>
                        <td>5-7 min</td>
                        <td>Box diagram with major components and data flow arrows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5</td>
                        <td>API Design</td>
                        <td>3-5 min</td>
                        <td>Key endpoints with request/response schemas</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>6</td>
                        <td>Data Model Design</td>
                        <td>3-5 min</td>
                        <td>Database choice justification, key tables/collections, indexes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7</td>
                        <td>Detailed Component Design</td>
                        <td>8-10 min</td>
                        <td>Deep dive into 2-3 core components with algorithms and protocols</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>8</td>
                        <td>Scaling Strategies</td>
                        <td>3-5 min</td>
                        <td>Sharding strategy, caching layers, replication approach</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>9</td>
                        <td>Bottlenecks and Trade-offs</td>
                        <td>3-5 min</td>
                        <td>Top 3-5 bottlenecks with mitigations; key trade-off decisions justified</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10</td>
                        <td>Monitoring and Observability</td>
                        <td>2-3 min</td>
                        <td>Key metrics, SLOs, alerting strategy, health checks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Common Numbers to Memorize
                </h3>
                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Item</th>
                        <th>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Powers of 2</td>
                        <td>2^10, 2^20, 2^30, 2^40</td>
                        <td>~1 Thousand, ~1 Million, ~1 Billion, ~1 Trillion</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time</td>
                        <td>Seconds in a day / month / year</td>
                        <td>86,400 / 2.6M / 31.5M</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency</td>
                        <td>L1 cache / RAM / SSD / HDD / Network (same DC) / Network (cross-continent)</td>
                        <td>1ns / 100ns / 100us / 10ms / 0.5ms / 150ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput</td>
                        <td>Single server QPS / Redis QPS / Kafka messages/s / DB connections</td>
                        <td>~1K-10K / ~100K / ~1M per partition / ~100-500</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>Tweet / Photo / 1-min video / 1 hour HD video</td>
                        <td>~140B / ~500KB / ~50MB / ~3GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability</td>
                        <td>99.9% / 99.99% / 99.999% downtime per year</td>
                        <td>8.7 hours / 52 minutes / 5.3 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Size</td>
                        <td>1 char (ASCII) / UUID / IPv4 / Timestamp</td>
                        <td>1 byte / 16 bytes / 4 bytes / 8 bytes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 24 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Pro Tip: Print This Cheat Sheet</strong>
                    <br />
                    Review the 10-step framework and the common numbers table the morning of your interview.
                    Having these numbers at the tip of your tongue lets you do capacity estimation
                    quickly and confidently, which impresses interviewers and saves precious minutes for the
                    deep dive portions of your design.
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
                  <span className="content-section__title-icon">📋</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>{"\"System Design Interview — An Insider's Guide (Vol. 1 & 2)\""} by Alex Xu — The most comprehensive interview-focused system design resource, covering URL shorteners, chat systems, notification systems, and more with step-by-step walkthroughs.</li>
                  <li><span>2.</span>{"\"Designing Data-Intensive Applications\""} by Martin Kleppmann — The definitive deep-dive into distributed systems fundamentals: replication, partitioning, consistency, and batch/stream processing. Essential reading for understanding the theory behind system design decisions.</li>
                  <li><span>3.</span>{"\"The System Design Primer\""} by Donne Martin (GitHub) — An open-source collection of system design topics with diagrams, trade-off analyses, and links to real-world engineering blog posts from companies like Netflix, Uber, and Airbnb.</li>
                  <li><span>4.</span>{"\"Google SRE Book: Site Reliability Engineering\""} — Google's approach to monitoring, alerting, SLOs, and operating large-scale systems. Essential for understanding Step 10 (Monitoring and Observability) in depth.</li>
                  <li><span>5.</span>{"\"Building Microservices\""} by Sam Newman — Covers service decomposition, API design, testing strategies, and deployment patterns for microservices architectures. Useful for understanding when and how to split a monolith.</li>
                  <li><span>6.</span>{"\"Web Scalability for Startup Engineers\""} by Artur Ejsmont — Practical scaling techniques including caching strategies, asynchronous processing, database sharding, and CDN optimization. More hands-on than theoretical.</li>
                  <li><span>7.</span>{"\"High Scalability Blog\""} (highscalability.com) — Real architecture breakdowns of how companies like Instagram, WhatsApp, Pinterest, and Discord handle billions of users. Provides concrete examples to reference in interviews.</li>
                  <li><span>8.</span>{"\"Jeff Dean's Numbers Every Programmer Should Know\""} — The original latency numbers cheat sheet. Updated versions are available online. Memorizing these enables quick and confident capacity estimations during interviews.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>
        </main>
      </div>
    </div>
  );
}

export default SystemDesignApproach;
