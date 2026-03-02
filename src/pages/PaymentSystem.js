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
  { id: 'payment-flow', label: 'Payment Flow & State Machine' },
  { id: 'idempotency', label: 'Idempotency & Exactly-Once' },
  { id: 'ledger', label: 'Ledger & Double-Entry Bookkeeping' },
  { id: 'gateway', label: 'Payment Gateway Integration' },
  { id: 'security', label: 'PCI DSS Compliance & Security' },
  { id: 'reconciliation', label: 'Reconciliation & Settlement' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function PaymentSystem() {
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
            <h1 className="problem-detail__title">Design a Payment System (like Stripe)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Stripe, PayPal, Square, Adyen, Shopify</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--security">Security</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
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
                    <span className="summary-box__item-value">Design a scalable, secure payment processing platform handling billions of dollars</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">Millions of merchants, thousands of TPS, 99.999% uptime for financial operations</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Idempotency, double-entry ledger, PCI compliance, reconciliation, exactly-once processing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">PostgreSQL, Kafka, Redis, gRPC, HSM, Tokenization Vault, Event Sourcing</span>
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
                  A payment system is the backbone of digital commerce. Companies like Stripe, PayPal, Square,
                  and Adyen process hundreds of billions of dollars annually, moving money between merchants,
                  consumers, card networks (Visa, Mastercard), and banks. Stripe alone processed over{' '}
                  <strong>$1 trillion in total payment volume</strong> in 2023, handling millions of API
                  calls per day from businesses of all sizes.
                </p>
                <p>
                  Designing a payment system is one of the most challenging system design problems because
                  it sits at the intersection of <strong>distributed systems, financial correctness, security
                  compliance, and fault tolerance</strong>. Unlike a social media feed where eventual consistency
                  is acceptable, a payment system demands that money is never lost, never duplicated, and
                  every transaction is auditable. A single bug can move millions of dollars incorrectly.
                </p>
                <p>
                  This problem tests your ability to reason about state machines, idempotency guarantees,
                  distributed transactions, security architecture, and regulatory compliance — skills that
                  separate senior engineers from mid-level ones.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Payment system design questions at Stripe, PayPal, and fintech companies focus heavily on
                    correctness over performance. An interviewer would rather hear you explain idempotency keys
                    and double-entry bookkeeping than quote throughput numbers. Start with: &quot;The fundamental
                    invariant is that money is never created or destroyed — only transferred.&quot;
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
                  Payment system design is not about memorizing architectures. It is about <strong>deriving
                  the architecture from the fundamental invariants of money movement</strong>. Here is the
                  exact mental model a senior engineer follows, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Money Flow
                </h3>
                <p>
                  Before thinking about servers or databases, ask: <strong>how does money actually move?</strong>{' '}
                  Strip away the abstractions and trace the real-world flow. When a customer pays a merchant
                  via card, the money does not teleport. It follows a precise path through multiple
                  intermediaries:
                </p>
                <ul className="inline-list">
                  <li><strong>Authorization:</strong> The issuing bank (customer&apos;s bank) puts a hold on funds. No money moves yet.</li>
                  <li><strong>Capture:</strong> The merchant confirms the charge. The issuing bank commits the hold.</li>
                  <li><strong>Settlement:</strong> The acquiring bank (merchant&apos;s bank) receives funds from the issuing bank via the card network. This takes 1-3 business days.</li>
                  <li><strong>Payout:</strong> The acquiring bank deposits funds into the merchant&apos;s account, minus fees.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals that a &quot;payment&quot; is not a single
                  event — it is a <strong>multi-step state machine</strong> spanning multiple organizations
                  over multiple days. Our system must model each state transition reliably.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer&apos;s Perspective</strong>
                    When an interviewer hears you explain the authorization-capture-settlement lifecycle,
                    they know you understand payments beyond the API surface. Most candidates treat a
                    payment as a single &quot;charge&quot; call — that is a red flag for fintech roles.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to focus
                  our design effort:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It&apos;s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Idempotency and Exactly-Once</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Network failures can cause retries. If a charge request is sent twice, the customer must be charged exactly once. This requires idempotency keys, deduplication, and careful state management across distributed services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ledger Correctness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Every cent must be accounted for. Double-entry bookkeeping ensures that debits always equal credits. A ledger discrepancy of even $0.01 across millions of transactions indicates a systemic bug.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PCI DSS Compliance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Cardholder data must be encrypted, isolated, and auditable. The cardholder data environment (CDE) must be segmented from the rest of the system. Failure means regulatory fines and loss of ability to process cards.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reconciliation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Our internal records must match the card networks&apos; settlement files. Discrepancies happen daily due to timing, chargebacks, and network errors. Automated reconciliation at scale is a non-trivial data pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Routing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Different card types, currencies, and geographies route through different processors. Smart routing to maximize authorization rates and minimize fees requires real-time decision logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Merchant APIs</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood REST/webhook patterns. Important for developer experience but not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Idempotency and ledger correctness are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer at a fintech company will
                  spend most of the time probing your understanding of exactly-once semantics and financial
                  accounting invariants.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Define the Core Invariants
                </h3>
                <p>
                  Unlike social media systems where &quot;close enough&quot; is acceptable, payment systems have
                  hard invariants that must never be violated:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Conservation of money:</strong> For every debit, there must be an equal credit.
                    The sum of all ledger entries must always be zero. This is the fundamental law of
                    double-entry bookkeeping, dating back to 1494.
                  </li>
                  <li>
                    <strong>Exactly-once processing:</strong> A payment request with the same idempotency key
                    must produce the same result regardless of how many times it is submitted. Charging a
                    customer twice is unacceptable.
                  </li>
                  <li>
                    <strong>Auditability:</strong> Every state transition must be logged immutably. Regulators
                    and auditors must be able to trace any transaction from initiation to settlement. Event
                    sourcing is not optional — it is a regulatory requirement.
                  </li>
                  <li>
                    <strong>Durability:</strong> Once a payment is confirmed, it must never be lost. This
                    means synchronous replication, WAL (write-ahead logging), and no in-memory-only states
                    for financial data.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Invariant-First Approach</strong>
                    Every technology choice in this design answers: &quot;Does this preserve the invariants?&quot;
                    We use <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> (not Cassandra) for the
                    ledger because ACID transactions guarantee that debits and credits are written atomically.
                    We use <TechTooltip techId="kafka">Kafka</TechTooltip> (not Redis pub/sub) for event
                    streaming because Kafka provides durable, exactly-once delivery semantics. The invariants
                    forced the choices.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Validate with Failure Scenarios
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and the flow of a payment from merchant API call to bank settlement. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Payment State Machine',
                      desc: 'Model every state (created, authorized, captured, settled, refunded, failed) and every transition. Define what happens at each step and what triggers the next.',
                    },
                    {
                      title: 'Design the Idempotency Layer',
                      desc: 'Define how idempotency keys work, where deduplication happens, and how retries are handled safely. This is the most interview-critical component.',
                    },
                    {
                      title: 'Design the Ledger',
                      desc: 'Define the double-entry bookkeeping schema. Show how every transaction creates balanced debit/credit entries. Prove that the conservation invariant is maintained.',
                    },
                    {
                      title: 'Validate with Failure Scenarios',
                      desc: 'Walk through: What happens if the network drops after authorization but before capture? What if the database crashes mid-transaction? What if a bank returns a delayed response? Every failure must have a defined recovery path.',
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
                    Many candidates design a payment system like a CRUD application: receive request, call bank,
                    save result. This ignores the distributed nature of payments. The bank call can timeout,
                    succeed without your knowledge, or return ambiguous responses. Without idempotency,
                    state machines, and reconciliation, your system will lose money at scale.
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
                  Before diving into the design, let&apos;s define the functional and non-functional requirements.
                  In a payment system, non-functional requirements are often more critical than functional ones.
                  <strong> A payment system that processes fast but sometimes double-charges is worthless.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Merchants can accept card payments via API</li>
                      <li>Support authorize, capture, void, and refund operations</li>
                      <li>Merchants receive webhooks for payment status updates</li>
                      <li>Support multiple payment methods (cards, bank transfers, wallets)</li>
                      <li>Merchants can view transaction history and reports</li>
                      <li>Automated settlement and payout to merchant bank accounts</li>
                      <li>Support for multiple currencies and cross-border payments</li>
                      <li>Tokenize and securely store payment credentials</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Exactly-once payment processing (no double charges)</li>
                      <li>High availability (99.999% for payment processing)</li>
                      <li>Low latency authorization (&lt;500ms p99)</li>
                      <li>PCI DSS Level 1 compliance</li>
                      <li>Full audit trail for every transaction</li>
                      <li>Horizontal scalability to 10,000+ TPS</li>
                      <li>Data durability — zero tolerance for lost transactions</li>
                      <li>Automated reconciliation with bank settlement files</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>&quot;Exactly-once processing&quot;</strong> — This single requirement drives the entire
                    idempotency architecture. Every API endpoint must accept an idempotency key. Every state
                    transition must be guarded by a database-level uniqueness constraint. Without this, network
                    retries would cause double-charges, and Stripe handles billions of retried requests per year.
                    <br /><br />
                    <strong>&quot;99.999% availability&quot;</strong> — This means at most 5.26 minutes of downtime
                    per year. Every payment processing path must have redundancy. The database, the payment router,
                    and the connection to card networks all need failover mechanisms. A payment system going down
                    means merchants cannot accept revenue — the business impact is measured in millions per minute.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on card payment processing — the most common and complex payment
                    method. We cover the full lifecycle from authorization to settlement. We will not cover
                    subscriptions, invoicing, or Connect (marketplace) platforms in detail, but will note how
                    they fit into the architecture.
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
                  Back-of-the-envelope calculations for a payment system focus on <strong>transactions
                  per second (TPS), storage for immutable event logs, and network bandwidth to card
                  processors</strong>. Unlike social media where data volume dominates, payment systems
                  are constrained by latency and correctness guarantees at moderate throughput.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5M+</div>
                    <div className="estimation-card__label">Merchants</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K</div>
                    <div className="estimation-card__label">Peak TPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$1T+</div>
                    <div className="estimation-card__label">Annual Volume</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;500ms</div>
                    <div className="estimation-card__label">p99 Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Transactions</td>
                        <td>$1T / 365 days / $65 avg</td>
                        <td><code>~42M/day</code></td>
                        <td>Moderate write volume. PostgreSQL with sharding can handle this with ACID guarantees.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average TPS</td>
                        <td>42M / 86,400s</td>
                        <td><code>~490 TPS</code></td>
                        <td>Well within single-cluster PostgreSQL capacity. Peak handling requires horizontal scaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak TPS</td>
                        <td>490 x 20 (Black Friday)</td>
                        <td><code>~10,000 TPS</code></td>
                        <td>Requires pre-provisioned capacity, connection pooling, and read replicas. Auto-scaling is too slow for flash spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ledger Entries/Day</td>
                        <td>42M txns x 4 entries avg</td>
                        <td><code>~168M/day</code></td>
                        <td>Each payment creates multiple ledger entries (debit merchant, credit platform, fees). Append-only table grows fast — need partitioning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Log Storage/Year</td>
                        <td>42M x 365 x 2KB avg event</td>
                        <td><code>~30 TB/year</code></td>
                        <td>Immutable event log. Must be retained for 7+ years (regulatory). Tiered storage with cold archives.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Idempotency Key Lookups</td>
                        <td>10K TPS x 2 (check + write)</td>
                        <td><code>~20K ops/s</code></td>
                        <td>Requires sub-millisecond lookup. Redis for hot keys, PostgreSQL unique constraint as source of truth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook Deliveries/Day</td>
                        <td>42M txns x 3 events avg</td>
                        <td><code>~126M/day</code></td>
                        <td>Massive outbound HTTP traffic. Requires async delivery with retry queues and exponential backoff.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Correctness Over Throughput</strong>
                    Unlike Instagram (58K read QPS), a payment system processes &quot;only&quot; 10K TPS at
                    peak. The challenge is not raw throughput — it is maintaining ACID guarantees,
                    idempotency, and audit trails at that throughput. A single PostgreSQL cluster can handle
                    10K TPS, but only if every transaction is carefully designed to minimize lock contention
                    and use short-lived transactions.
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
                      title: 'Why PostgreSQL for the Ledger (not Cassandra)?',
                      desc: 'Constraint: Double-entry bookkeeping requires that debits and credits are written atomically — if the debit entry is written but the credit fails, the ledger is imbalanced. This demands ACID transactions. Cassandra provides eventual consistency and no multi-row transactions. PostgreSQL provides serializable isolation that guarantees atomic multi-row writes. The trade-off is horizontal scalability, but 10K TPS is well within PostgreSQL\'s capacity with partitioning and connection pooling.',
                    },
                    {
                      title: 'Why Kafka for Event Streaming (not RabbitMQ)?',
                      desc: 'Constraint: Payment events must be durable, ordered per payment, and replayable for reconciliation and auditing. If a consumer crashes, events must not be lost. Kafka provides durable, ordered, replayable event logs with exactly-once semantics (via transactions). RabbitMQ is a message broker — once consumed, messages are gone. Kafka retains the full event history, enabling reconciliation jobs to re-read settlement data and replay events for debugging.',
                    },
                    {
                      title: 'Why a Separate Tokenization Vault?',
                      desc: 'Constraint: PCI DSS requires that cardholder data (card numbers) is stored in an isolated, encrypted environment with strict access controls. If the tokenization vault is part of the main application, the ENTIRE application falls under PCI scope — every server, every developer laptop, every CI/CD pipeline must meet PCI standards. By isolating card data in a dedicated vault, only the vault is in PCI scope. The rest of the system uses opaque tokens (tok_abc123), dramatically reducing compliance cost and risk.',
                    },
                    {
                      title: 'Why a Payment State Machine (not simple status flags)?',
                      desc: 'Constraint: A payment transitions through multiple states (created → authorized → captured → settled), and invalid transitions must be impossible. With simple status flags, a bug could "capture" a payment that was never authorized. A formal state machine enforces valid transitions at the code level, making illegal states unrepresentable. This prevents an entire class of financial bugs.',
                    },
                    {
                      title: 'Why Redis for Idempotency (plus PostgreSQL)?',
                      desc: 'Constraint: Every payment request must check for duplicate idempotency keys before processing. At 10K TPS, this check must be sub-millisecond. Redis provides O(1) lookups in memory. But Redis alone is insufficient — if Redis loses data (restart, eviction), we would lose idempotency protection. PostgreSQL\'s unique constraint on idempotency_key is the durable source of truth. Redis is the fast path; PostgreSQL is the safety net.',
                    },
                    {
                      title: 'Why gRPC Between Internal Services (not REST)?',
                      desc: 'Constraint: The Payment Service, Risk Engine, and Payment Router communicate synchronously during authorization. At 10K TPS with 500ms latency budget, every millisecond matters. gRPC uses HTTP/2 (multiplexed connections, no head-of-line blocking), binary serialization (Protocol Buffers — 3-10x smaller than JSON), and native streaming. REST over HTTP/1.1 would add 5-15ms overhead per hop due to connection setup, JSON parsing, and no multiplexing.',
                    },
                    {
                      title: 'Why Event Sourcing for the Ledger?',
                      desc: 'Constraint: Regulators require a complete, immutable history of every financial event. If we store only the current state (account balance: $100), we cannot answer "how did it get to $100?" Event sourcing stores every event (payment_authorized, payment_captured, fee_charged) as an immutable log. The current state is derived by replaying events. This provides a built-in audit trail and enables point-in-time reconstruction of any account.',
                    },
                    {
                      title: 'Why a Separate Risk Engine?',
                      desc: 'Constraint: Fraud detection must evaluate every transaction in real-time without adding significant latency. The risk engine uses ML models, velocity checks, and rule engines that evolve independently of the payment flow. Coupling fraud detection into the payment service would mean deploying ML model updates requires redeploying the payment service — a high-risk operation. Separation allows the risk team to update models hourly without touching the payment-critical path.',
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
                    <strong>The Invariant-Driven Derivation</strong>
                    Notice that we did not start with &quot;let&apos;s use Kafka&quot; or &quot;let&apos;s use
                    PostgreSQL.&quot; We started with invariants (exactly-once, conservation of money,
                    auditability) and derived the technology choices. This is the difference between a
                    junior engineer who lists technologies and a senior engineer who justifies them from
                    first principles.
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
                  The system follows a layered architecture where each component has a clearly defined
                  responsibility. Data flows left-to-right for payment processing and bottom-to-top
                  for settlement and reconciliation.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-amber" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="merchantGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="externalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Payment System Architecture</text>

                    {/* Merchant Layer */}
                    <rect x="30" y="50" width="140" height="60" rx="10" fill="url(#merchantGrad)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="100" y="77" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Merchant App</text>
                    <text x="100" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">REST API + SDK</text>

                    {/* API Gateway */}
                    <rect x="220" y="50" width="140" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="290" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="290" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">Auth, Rate Limit, Route</text>

                    {/* Payment Service */}
                    <rect x="410" y="50" width="160" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="2" />
                    <text x="490" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="700">Payment Service</text>
                    <text x="490" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">State Machine + Idempotency</text>

                    {/* Risk Engine */}
                    <rect x="410" y="140" width="160" height="55" rx="10" fill="url(#coreGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="490" y="164" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Risk Engine</text>
                    <text x="490" y="181" textAnchor="middle" fill="#94a3b8" fontSize="9">Fraud ML + Rules</text>

                    {/* Payment Router */}
                    <rect x="620" y="50" width="150" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="695" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Payment Router</text>
                    <text x="695" y="95" textAnchor="middle" fill="#94a3b8" fontSize="9">Smart Routing Logic</text>

                    {/* Card Networks */}
                    <rect x="830" y="50" width="140" height="60" rx="10" fill="url(#externalGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="900" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Card Networks</text>
                    <text x="900" y="88" textAnchor="middle" fill="#94a3b8" fontSize="9">Visa, Mastercard</text>
                    <text x="900" y="101" textAnchor="middle" fill="#94a3b8" fontSize="9">Amex, Discover</text>

                    {/* Issuing Bank */}
                    <rect x="1000" y="50" width="80" height="60" rx="10" fill="url(#externalGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="1040" y="77" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Issuing</text>
                    <text x="1040" y="93" textAnchor="middle" fill="#94a3b8" fontSize="9">Bank</text>

                    {/* Arrows - Payment Flow */}
                    <line x1="170" y1="80" x2="218" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="360" y1="80" x2="408" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="570" y1="80" x2="618" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="770" y1="80" x2="828" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="970" y1="80" x2="998" y2="80" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Payment Service to Risk Engine */}
                    <line x1="490" y1="110" x2="490" y2="138" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />

                    {/* Tokenization Vault */}
                    <rect x="220" y="140" width="140" height="55" rx="10" fill="url(#merchantGrad)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="290" y="164" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Token Vault</text>
                    <text x="290" y="181" textAnchor="middle" fill="#94a3b8" fontSize="9">HSM + Encryption</text>
                    <text x="290" y="168" textAnchor="middle" fill="#ef4444" fontSize="7" />

                    {/* API Gateway to Token Vault */}
                    <line x1="290" y1="110" x2="290" y2="138" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />

                    {/* Kafka Event Bus */}
                    <rect x="220" y="240" width="550" height="45" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="495" y="265" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">Kafka Event Bus</text>
                    <text x="495" y="278" textAnchor="middle" fill="#94a3b8" fontSize="9">payment.created | payment.authorized | payment.captured | payment.settled</text>

                    {/* Payment Service to Kafka */}
                    <line x1="490" y1="110" x2="490" y2="238" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" />

                    {/* Ledger Service */}
                    <rect x="220" y="320" width="160" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="300" y="347" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Ledger Service</text>
                    <text x="300" y="365" textAnchor="middle" fill="#94a3b8" fontSize="9">Double-Entry Bookkeeping</text>

                    {/* Webhook Service */}
                    <rect x="430" y="320" width="150" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="505" y="347" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Webhook Service</text>
                    <text x="505" y="365" textAnchor="middle" fill="#94a3b8" fontSize="9">Async Delivery + Retry</text>

                    {/* Settlement Service */}
                    <rect x="630" y="320" width="150" height="60" rx="10" fill="url(#coreGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="705" y="347" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Settlement Service</text>
                    <text x="705" y="365" textAnchor="middle" fill="#94a3b8" fontSize="9">Reconciliation + Payout</text>

                    {/* Kafka to services */}
                    <line x1="300" y1="285" x2="300" y2="318" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead-amber)" />
                    <line x1="505" y1="285" x2="505" y2="318" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead-amber)" />
                    <line x1="705" y1="285" x2="705" y2="318" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead-amber)" />

                    {/* Retry Queue */}
                    <rect x="830" y="320" width="140" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="900" y="344" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Retry Queue</text>
                    <text x="900" y="361" textAnchor="middle" fill="#94a3b8" fontSize="9">Dead Letter + Backoff</text>

                    {/* Webhook to Retry */}
                    <line x1="580" y1="350" x2="828" y2="347" stroke="#f59e0b" strokeWidth="1.2" markerEnd="url(#arrowhead-amber)" />

                    {/* Data Layer Label */}
                    <text x="550" y="420" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600" letterSpacing="2">DATA LAYER</text>

                    {/* PostgreSQL - Payments */}
                    <rect x="60" y="440" width="150" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="135" y="464" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="135" y="481" textAnchor="middle" fill="#94a3b8" fontSize="9">Payments + Ledger</text>

                    {/* Redis */}
                    <rect x="250" y="440" width="150" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="325" y="464" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Redis</text>
                    <text x="325" y="481" textAnchor="middle" fill="#94a3b8" fontSize="9">Idempotency + Cache</text>

                    {/* Elasticsearch */}
                    <rect x="440" y="440" width="150" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="515" y="464" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="515" y="481" textAnchor="middle" fill="#94a3b8" fontSize="9">Transaction Search</text>

                    {/* S3 */}
                    <rect x="630" y="440" width="150" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="705" y="464" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">S3 Archive</text>
                    <text x="705" y="481" textAnchor="middle" fill="#94a3b8" fontSize="9">Event Logs + Reports</text>

                    {/* Monitoring */}
                    <rect x="830" y="440" width="150" height="55" rx="10" fill="url(#dataGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="905" y="464" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="600">Prometheus</text>
                    <text x="905" y="481" textAnchor="middle" fill="#94a3b8" fontSize="9">Metrics + Alerts</text>

                    {/* Connection lines from services to data */}
                    <line x1="300" y1="380" x2="135" y2="438" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="300" y1="380" x2="325" y2="438" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="505" y1="380" x2="515" y2="438" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="705" y1="380" x2="705" y2="438" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />

                    {/* Legend */}
                    <rect x="60" y="530" width="920" height="50" rx="8" fill="rgba(15, 23, 42, 0.4)" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="1" />
                    <text x="80" y="555" fill="#94a3b8" fontSize="10" fontWeight="600">LEGEND:</text>
                    <line x1="150" y1="555" x2="190" y2="555" stroke="#60a5fa" strokeWidth="2" />
                    <text x="195" y="559" fill="#94a3b8" fontSize="10">Payment Flow</text>
                    <line x1="300" y1="555" x2="340" y2="555" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
                    <text x="345" y="559" fill="#94a3b8" fontSize="10">Event / Async</text>
                    <line x1="460" y1="555" x2="500" y2="555" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
                    <text x="505" y="559" fill="#94a3b8" fontSize="10">PCI Scope (Isolated)</text>
                    <line x1="650" y1="555" x2="690" y2="555" stroke="#10b981" strokeWidth="2" />
                    <text x="695" y="559" fill="#94a3b8" fontSize="10">External Network</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Merchant Layer (API Gateway + Token Vault)',
                      desc: 'Merchants interact via REST APIs with API keys. The API Gateway handles authentication (API key validation), rate limiting (per-merchant quotas), and routing. The Token Vault sits in the PCI-scoped environment — raw card numbers enter here and are replaced with opaque tokens before reaching the rest of the system. This keeps 95% of the infrastructure out of PCI scope.',
                    },
                    {
                      title: 'Core Processing Layer (Payment Service + Risk Engine + Router)',
                      desc: 'The Payment Service is the orchestrator. It manages the payment state machine, enforces idempotency, and coordinates between the Risk Engine (fraud check) and Payment Router (processor selection). Communication uses gRPC for low latency. The Risk Engine runs ML models and velocity checks in parallel with the main flow, adding only 10-30ms to authorization time.',
                    },
                    {
                      title: 'External Network Layer (Card Networks + Banks)',
                      desc: 'The Payment Router maintains persistent connections to multiple card network gateways (Visa, Mastercard, Amex). It selects the optimal route based on card type, currency, geography, and processor-specific authorization rates. If one processor is down, traffic fails over to an alternative. This layer is the boundary between our system and the financial network.',
                    },
                    {
                      title: 'Event Layer (Kafka)',
                      desc: 'Every state transition publishes an event to Kafka. Downstream consumers (Ledger, Webhooks, Settlement, Analytics) process events independently and asynchronously. This decoupling means a slow webhook delivery never blocks a payment. Kafka also serves as the immutable event log for auditing and replay.',
                    },
                    {
                      title: 'Data Layer (PostgreSQL, Redis, Elasticsearch, S3)',
                      desc: 'PostgreSQL stores payments and the ledger — ACID is non-negotiable for financial data. Redis provides sub-millisecond idempotency checks and caching. Elasticsearch powers merchant dashboards and transaction search. S3 archives event logs and settlement files for long-term regulatory retention (7+ years).',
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

          {/* ============ PAYMENT FLOW & STATE MACHINE ============ */}
          <section id="payment-flow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Payment Flow and State Machine
                </h2>
                <p>
                  A payment is not a single operation — it is a <strong>multi-step state machine</strong> that
                  transitions through well-defined states. Each transition corresponds to a real-world financial
                  action. Making illegal transitions unrepresentable at the code level prevents an entire
                  class of financial bugs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Payment States and Transitions
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Meaning</th>
                        <th>Valid Next States</th>
                        <th>Who Triggers</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#94a3b8' }}>CREATED</td>
                        <td>Payment intent received, not yet sent to processor</td>
                        <td><code>AUTHORIZED, FAILED</code></td>
                        <td>System (after risk check passes)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>AUTHORIZED</td>
                        <td>Issuing bank approved the hold on funds</td>
                        <td><code>CAPTURED, VOIDED, AUTH_EXPIRED</code></td>
                        <td>Card network response</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>CAPTURED</td>
                        <td>Merchant confirmed the charge, funds committed</td>
                        <td><code>SETTLING, REFUNDED (partial/full)</code></td>
                        <td>Merchant API call or auto-capture</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#a78bfa' }}>SETTLING</td>
                        <td>Included in settlement batch, awaiting bank transfer</td>
                        <td><code>SETTLED</code></td>
                        <td>Settlement service (batch process)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>SETTLED</td>
                        <td>Funds transferred to acquiring bank, payout queued</td>
                        <td><code>REFUNDED (partial/full)</code></td>
                        <td>Bank confirmation file</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>REFUNDED</td>
                        <td>Funds returned to customer</td>
                        <td><code>Terminal state</code></td>
                        <td>Merchant API call</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#94a3b8' }}>VOIDED</td>
                        <td>Authorization released before capture</td>
                        <td><code>Terminal state</code></td>
                        <td>Merchant API call</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>FAILED</td>
                        <td>Declined by bank, risk engine, or network error</td>
                        <td><code>Terminal state</code></td>
                        <td>Card network or risk engine</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Authorization Flow Detail
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0ms: Merchant Sends Charge Request',
                      desc: 'POST /v1/charges with amount, currency, payment_method token, and idempotency_key. The Payment Service checks Redis for duplicate idempotency key (1ms). If new, creates payment record with state=CREATED in PostgreSQL.',
                    },
                    {
                      title: 'T+5ms: Risk Assessment',
                      desc: 'Payment Service calls Risk Engine via gRPC. The engine evaluates: velocity checks (how many charges from this card in the last hour?), ML fraud score (features: amount, merchant category, card country, device fingerprint), and rule-based checks (is the card on a blocklist?). Decision returned in 10-30ms.',
                    },
                    {
                      title: 'T+35ms: Payment Routing Decision',
                      desc: 'If risk check passes, Payment Router selects the optimal processor. Routing factors: card network (Visa vs Mastercard), issuing country (domestic vs cross-border), processor success rates (historical authorization rates), cost optimization (interchange fee differences). Selection takes 1-2ms.',
                    },
                    {
                      title: 'T+40ms: Authorization Request to Network',
                      desc: 'Router sends ISO 8583 message (the standard card network protocol) to the selected processor. The processor relays to the card network, which relays to the issuing bank. The bank checks: sufficient funds, card not frozen, CVV match, 3DS if required.',
                    },
                    {
                      title: 'T+200-400ms: Authorization Response',
                      desc: 'Issuing bank returns approve/decline with authorization code. Payment Service transitions state to AUTHORIZED or FAILED. Event published to Kafka. Idempotency key cached in Redis with the response. Total merchant-visible latency: 200-500ms.',
                    },
                    {
                      title: 'T+varies: Capture (Immediate or Delayed)',
                      desc: 'For immediate capture (e-commerce), capture happens in the same API call. For delayed capture (hotels, car rentals), the merchant calls POST /v1/charges/:id/capture later. State transitions to CAPTURED. A Kafka event triggers ledger entries.',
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
                    <strong>Critical Failure Scenario: Network Timeout During Authorization</strong>
                    <br />
                    What if the card network does not respond within 30 seconds? The payment is in a
                    &quot;pending&quot; state — we do not know if the bank authorized or declined. We
                    <strong> cannot</strong> assume failure (the bank may have authorized and the response
                    was lost). Solution: transition to PENDING_AUTHORIZATION state, initiate a status
                    inquiry to the processor, and if still unresolved after the inquiry timeout, automatically
                    void the payment to release any hold. The merchant is notified via webhook when the
                    final state is determined.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Authorization Rate Optimization</strong>
                    <br />
                    A 1% improvement in authorization rate at Stripe&apos;s volume means approximately $10
                    billion more in successful payments per year. Smart routing, automatic retries with
                    alternative processors, network tokenization (using card network tokens instead of raw
                    PANs), and sending enriched data (Level 2/3 data for B2B transactions) all contribute
                    to higher authorization rates. This is a core competitive advantage for payment platforms.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ IDEMPOTENCY & EXACTLY-ONCE ============ */}
          <section id="idempotency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔑</span>
                  Idempotency and Exactly-Once Processing
                </h2>
                <p>
                  Idempotency is the single most important correctness guarantee in a payment system. In
                  distributed systems, network failures, client retries, and load balancer timeouts mean that
                  the same request can arrive multiple times. Without idempotency, a $100 charge retried
                  3 times becomes a $300 charge. <strong>This is the number one cause of financial bugs
                  in payment systems.</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  How Idempotency Keys Work
                </h3>
                <p>
                  Every mutating API request includes an <code>Idempotency-Key</code> header — a unique
                  string (typically a UUID) generated by the client. The system guarantees: for a given
                  idempotency key, the operation executes exactly once, and all subsequent requests with
                  the same key return the cached result without re-executing.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">HTTP Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /v1/charges HTTP/1.1
Host: api.payments.com
Authorization: Bearer sk_live_abc123
Idempotency-Key: idk_7f8a9b2c-4d3e-11ee-be56-0242ac120002
Content-Type: application/json

{
  "amount": 2000,
  "currency": "usd",
  "payment_method": "pm_tok_visa4242",
  "description": "Order #12345",
  "metadata": {
    "order_id": "ord_12345"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Idempotency Processing Flow
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Step 1: Fast Check (Redis)',
                      desc: 'On request arrival, check Redis for the idempotency key. If found, return the cached response immediately (sub-millisecond). This handles 99%+ of duplicate requests without touching the database. Redis key TTL is set to 24 hours — matching the idempotency window.',
                    },
                    {
                      title: 'Step 2: Database Lock (PostgreSQL)',
                      desc: 'If not in Redis, attempt to INSERT into the idempotency_keys table with a UNIQUE constraint on (merchant_id, idempotency_key). If the INSERT succeeds, we own this key and can proceed. If it fails with a unique violation, another request is already processing — wait and return its result.',
                    },
                    {
                      title: 'Step 3: Execute Operation',
                      desc: 'Within a database transaction: create the payment record, call the processor, record the result. The idempotency key row is updated with the response body and HTTP status code. The transaction ensures atomicity — if any step fails, the key is not marked as completed.',
                    },
                    {
                      title: 'Step 4: Cache Result (Redis)',
                      desc: 'After the database transaction commits, write the response to Redis with the idempotency key. Future duplicates will hit Redis (Step 1) and never reach the database. This is write-behind caching — the database is the source of truth, Redis is the fast path.',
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
                  Idempotency Key Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CREATE TABLE idempotency_keys (
  id              BIGSERIAL PRIMARY KEY,
  merchant_id     UUID NOT NULL,
  idempotency_key VARCHAR(255) NOT NULL,
  request_hash    BYTEA NOT NULL,        -- SHA-256 of request body
  response_code   INTEGER,
  response_body   JSONB,
  status          VARCHAR(20) NOT NULL DEFAULT 'processing',
                  -- 'processing', 'completed', 'error'
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at    TIMESTAMPTZ,
  UNIQUE(merchant_id, idempotency_key)
);

-- Partial index for fast lookups on active keys
CREATE INDEX idx_idempotency_active
  ON idempotency_keys (merchant_id, idempotency_key)
  WHERE status = 'processing';`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Request Hash Verification</strong>
                    <br />
                    We store a SHA-256 hash of the original request body alongside the idempotency key.
                    If a retry arrives with the same idempotency key but a different request body (different
                    amount, different card), we return HTTP 422 — the client is misusing idempotency keys.
                    This prevents a subtle bug where a merchant reuses an idempotency key from a $10 charge
                    for a $1000 charge and expects the $1000 to go through.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Edge Cases in Idempotency
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>What Happens</th>
                        <th>Resolution</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Duplicate during processing</td>
                        <td>First request is mid-flight, second arrives</td>
                        <td>Second request finds key in &quot;processing&quot; state. Waits (polling or long-poll) until first completes. Returns same result.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server crash mid-processing</td>
                        <td>Key is in &quot;processing&quot; but server died</td>
                        <td>Background reaper job identifies keys stuck in &quot;processing&quot; for over 60 seconds. Transitions them to &quot;error&quot; so retries can proceed fresh.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis eviction</td>
                        <td>Cached response evicted from Redis</td>
                        <td>Retry misses Redis cache, hits PostgreSQL. Response is re-cached in Redis. Slightly slower but correct.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Same key, different body</td>
                        <td>Request hash does not match stored hash</td>
                        <td>Return HTTP 422 with error: &quot;Idempotency key already used with different request parameters.&quot;</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Stripe&apos;s Idempotency Pattern</strong>
                    <br />
                    Stripe&apos;s idempotency implementation uses a &quot;rocket ride&quot; pattern: the
                    idempotency key row is inserted at the start of the request and updated at the end,
                    all within a serializable transaction. If the transaction fails for any reason, the key
                    row is rolled back, allowing a clean retry. This is the gold standard for payment
                    idempotency and demonstrating knowledge of it in an interview signals deep understanding.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LEDGER & DOUBLE-ENTRY BOOKKEEPING ============ */}
          <section id="ledger">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📒</span>
                  Ledger and Double-Entry Bookkeeping
                </h2>
                <p>
                  The ledger is the financial heart of the payment system. It uses <strong>double-entry
                  bookkeeping</strong> — a system invented in 15th-century Italy and still the foundation
                  of every financial system today. The fundamental rule: <strong>for every debit, there
                  must be an equal credit</strong>. The sum of all entries in the ledger must always be zero.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Double-Entry (Not Single-Entry)?
                </h3>
                <p>
                  A single-entry system records: &quot;Merchant X received $100.&quot; But where did the
                  $100 come from? If the system has 5 million merchants and you discover the total money
                  in the system is off by $0.01, how do you find the error? With single-entry, you cannot.
                  With double-entry, every movement has two sides. If any entry is missing or incorrect,
                  the account&apos;s debits will not equal its credits — the error is immediately localizable.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Ledger Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Accounts represent entities that hold money
CREATE TABLE accounts (
  id           UUID PRIMARY KEY,
  account_type VARCHAR(50) NOT NULL,
    -- 'merchant', 'platform_revenue', 'processing_fees',
    -- 'reserve', 'settlement_pending'
  currency     CHAR(3) NOT NULL,
  balance      BIGINT NOT NULL DEFAULT 0,  -- in smallest currency unit (cents)
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ledger entries are immutable — never updated or deleted
CREATE TABLE ledger_entries (
  id              BIGSERIAL PRIMARY KEY,
  transaction_id  UUID NOT NULL,     -- groups related entries
  account_id      UUID NOT NULL REFERENCES accounts(id),
  entry_type      VARCHAR(10) NOT NULL CHECK (entry_type IN ('DEBIT', 'CREDIT')),
  amount          BIGINT NOT NULL CHECK (amount > 0),
  currency        CHAR(3) NOT NULL,
  description     TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  idempotency_key VARCHAR(255)
);

-- Critical: Ensure every transaction balances
-- This constraint is enforced at the application level:
-- SUM(debits) = SUM(credits) for every transaction_id`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Example: $100 Card Payment Ledger Entries
                </h3>

                <p>
                  When a customer pays $100 to a merchant with a 2.9% + $0.30 platform fee, the ledger
                  creates these balanced entries:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Transaction</th>
                        <th>Account</th>
                        <th>Debit</th>
                        <th>Credit</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Capture</td>
                        <td>Customer Funds (Source)</td>
                        <td style={{ color: '#ef4444' }}>$100.00</td>
                        <td></td>
                        <td>Funds debited from cardholder</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Capture</td>
                        <td>Settlement Pending</td>
                        <td></td>
                        <td style={{ color: '#10b981' }}>$100.00</td>
                        <td>Held until settlement</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fee Calculation</td>
                        <td>Settlement Pending</td>
                        <td style={{ color: '#ef4444' }}>$3.20</td>
                        <td></td>
                        <td>Platform fee (2.9% + $0.30)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fee Calculation</td>
                        <td>Platform Revenue</td>
                        <td></td>
                        <td style={{ color: '#10b981' }}>$3.20</td>
                        <td>Revenue recognized</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Settlement</td>
                        <td>Settlement Pending</td>
                        <td style={{ color: '#ef4444' }}>$96.80</td>
                        <td></td>
                        <td>Released from pending</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Settlement</td>
                        <td>Merchant Balance</td>
                        <td></td>
                        <td style={{ color: '#10b981' }}>$96.80</td>
                        <td>Merchant payout available</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Verification:</strong> Total debits = $100.00 + $3.20 + $96.80 = $200.00.
                  Total credits = $100.00 + $3.20 + $96.80 = $200.00. The ledger balances perfectly.
                  If any entry were missing, the imbalance would immediately flag an error.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Atomic Ledger Writes</strong>
                    <br />
                    All ledger entries for a single transaction are written in a single{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> transaction. If any entry fails
                    to write, ALL entries are rolled back. This is why we use PostgreSQL instead of a NoSQL
                    database — the ledger invariant (debits = credits) must never be violated, and only
                    ACID transactions can guarantee this in the presence of failures.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Account Balance Computation
                </h3>
                <p>
                  Account balances can be computed two ways:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Computed (SUM)</td>
                        <td>Always correct by definition — no sync issues</td>
                        <td>Requires scanning all entries. Slow at high volume.</td>
                        <td>Reconciliation, auditing, account statements</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cached (Pre-computed)</td>
                        <td>O(1) lookup for real-time balance checks</td>
                        <td>Must be updated atomically with ledger entries. Risk of drift.</td>
                        <td>Real-time balance display, pre-authorization checks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  We use <strong>both</strong>: the <code>accounts.balance</code> column is updated within the
                  same transaction that writes ledger entries. A nightly reconciliation job recomputes
                  all balances from ledger entries and alerts if any cached balance differs from the
                  computed balance. This dual approach gives us speed and correctness.
                </p>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Never Use Floating Point for Money</strong>
                    <br />
                    All monetary amounts are stored as integers in the smallest currency unit (cents for
                    USD, pence for GBP). The value $19.99 is stored as <code>1999</code>. Floating-point
                    arithmetic produces rounding errors: <code>0.1 + 0.2 = 0.30000000000000004</code> in
                    IEEE 754. Over millions of transactions, these rounding errors accumulate into real
                    financial discrepancies. Every major payment system uses integer arithmetic.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PAYMENT GATEWAY INTEGRATION ============ */}
          <section id="gateway">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Payment Gateway Integration
                </h2>
                <p>
                  The Payment Router is the component that connects our system to the external financial
                  network. It must support multiple payment processors (PSPs), card networks, and routing
                  strategies to maximize authorization rates and minimize processing costs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Card Payment Ecosystem
                </h3>
                <p>
                  Understanding the four-party model is essential for designing the routing layer:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Party</th>
                        <th>Role</th>
                        <th>Example</th>
                        <th>Our Interaction</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cardholder</td>
                        <td>The customer paying</td>
                        <td>End user with a Visa card</td>
                        <td>Indirect — through merchant&apos;s checkout</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Issuing Bank</td>
                        <td>Bank that issued the card</td>
                        <td>Chase, Bank of America, Barclays</td>
                        <td>Authorization requests via card network</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Card Network</td>
                        <td>Routes messages between banks</td>
                        <td>Visa, Mastercard, Amex</td>
                        <td>ISO 8583 messages through our processor</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Acquiring Bank / PSP</td>
                        <td>Processes payments on merchant&apos;s behalf</td>
                        <td>Worldpay, Adyen, Chase Paymentech</td>
                        <td>Direct API integration for authorization</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Smart Routing Strategy
                </h3>
                <p>
                  The Payment Router makes real-time decisions about which processor to use for each
                  transaction. This is a core competitive advantage — a 1% improvement in authorization
                  rate translates to billions in additional revenue for merchants.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📊',
                      title: 'Authorization Rate Optimization',
                      desc: 'Track per-processor authorization rates by BIN range (first 6 digits of card), merchant category, and amount range. Route transactions to the processor with the highest historical success rate for that specific combination.',
                    },
                    {
                      icon: '💰',
                      title: 'Cost-Based Routing',
                      desc: 'Different processors charge different interchange fees. For a domestic Visa debit transaction, Processor A may charge 0.5% while Processor B charges 0.8%. Route to the cheapest processor when authorization rates are comparable.',
                    },
                    {
                      icon: '🔄',
                      title: 'Automatic Failover',
                      desc: 'If a processor returns a system error (not a legitimate decline), automatically retry with an alternative processor. This turns a system error into a successful authorization. Retry only on network/system errors — never on legitimate declines (insufficient funds, stolen card).',
                    },
                    {
                      icon: '🌍',
                      title: 'Geographic Routing',
                      desc: 'Route transactions through processors in the same region as the issuing bank. A UK-issued card processed through a UK acquirer has 3-5% higher authorization rates than through a US acquirer. Cross-border transactions are more expensive and more likely to be declined.',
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
                  Processor Abstraction Layer
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Interface Design (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`interface PaymentProcessor {
  // Core operations — every processor must implement these
  authorize(request: AuthRequest): AuthResponse
  capture(authId: string, amount: Money): CaptureResponse
  void(authId: string): VoidResponse
  refund(captureId: string, amount: Money): RefundResponse

  // Health and routing
  healthCheck(): HealthStatus
  getAuthorizationRate(binRange: string): float
  getSupportedCardNetworks(): CardNetwork[]
}

// Concrete implementations
class StripeProcessor implements PaymentProcessor { ... }
class AdyenProcessor implements PaymentProcessor { ... }
class WorldpayProcessor implements PaymentProcessor { ... }

// Router uses strategy pattern
class PaymentRouter {
  route(payment: Payment): PaymentProcessor {
    candidates = this.getEligibleProcessors(payment)
    ranked = this.rankByAuthRate(candidates, payment.card.bin)
    filtered = this.filterByHealth(ranked)
    return this.selectWithCostOptimization(filtered, payment)
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Network Tokenization: The Authorization Rate Secret</strong>
                    <br />
                    Modern payment systems use network tokens — card-network-issued tokens that replace raw
                    card numbers (PANs). When a customer&apos;s card is reissued (expired, lost), the network
                    token automatically updates to the new card number. This prevents &quot;do not honor&quot;
                    declines on subscription payments when a card expires. Stripe reports that network
                    tokenization increases authorization rates by 2-3% for recurring payments.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PCI DSS COMPLIANCE & SECURITY ============ */}
          <section id="security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  PCI DSS Compliance and Security
                </h2>
                <p>
                  The Payment Card Industry Data Security Standard (PCI DSS) is a mandatory security standard
                  for any entity that stores, processes, or transmits cardholder data. Non-compliance results
                  in fines up to $500,000 per incident and potential loss of the ability to process card
                  payments. <strong>The architectural goal is to minimize PCI scope</strong> — reduce the
                  number of systems that touch raw card data to the absolute minimum.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  PCI Scope Reduction Architecture
                </h3>
                <p>
                  The key insight is <strong>tokenization</strong>: raw card numbers (PANs) enter the system
                  at one point (the Token Vault), are immediately encrypted and replaced with opaque tokens,
                  and the rest of the system only ever sees tokens. This reduces PCI scope from &quot;the
                  entire system&quot; to &quot;just the Token Vault.&quot;
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Client-Side Collection (Stripe.js / Elements)',
                      desc: 'Card numbers are collected in an iframe hosted by the payment platform — not by the merchant\'s website. The merchant\'s JavaScript never touches the card number. This keeps the merchant out of PCI scope entirely. The iframe submits the card directly to the Token Vault.',
                    },
                    {
                      title: 'Token Vault: Encryption and Token Generation',
                      desc: 'The Token Vault receives the raw PAN, encrypts it using AES-256 with keys stored in a Hardware Security Module (HSM), and returns an opaque token (tok_abc123). The HSM is a tamper-resistant hardware device — encryption keys cannot be extracted even with physical access. The token has no mathematical relationship to the card number.',
                    },
                    {
                      title: 'Token Usage in Payment Flow',
                      desc: 'The Payment Service, Risk Engine, and all other components use the token. When the Payment Router needs to send the actual PAN to the card network, it calls the Token Vault\'s decrypt API (authenticated, audited, rate-limited). The PAN exists in memory for milliseconds, is used for the authorization request, and is immediately discarded.',
                    },
                    {
                      title: 'Network Segmentation',
                      desc: 'The Token Vault runs in an isolated network segment (Cardholder Data Environment — CDE). Firewalls allow only specific services to communicate with the CDE. No developer laptops, no CI/CD runners, no monitoring tools have access. This isolation means a breach of any other system does not expose card data.',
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
                  Security Layers
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Mechanism</th>
                        <th>What It Protects Against</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transport</td>
                        <td>TLS 1.3 everywhere, certificate pinning for processor connections</td>
                        <td>Man-in-the-middle attacks, eavesdropping on card data in transit</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>AES-256 encryption at rest, HSM-managed keys, key rotation every 90 days</td>
                        <td>Database breaches, stolen backup tapes, compromised storage volumes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Application</td>
                        <td>Tokenization, PAN masking in logs (only last 4 digits), PCI-aware logging</td>
                        <td>Log exposure, error messages leaking card data, debugging access to PAN</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network</td>
                        <td>CDE segmentation, micro-segmentation, zero-trust service mesh</td>
                        <td>Lateral movement after initial breach, unauthorized access from internal services</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Control</td>
                        <td>Role-based access, MFA for CDE access, audit logging of all access</td>
                        <td>Insider threats, credential compromise, unauthorized administrative access</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip> for anomaly detection, real-time alerting</td>
                        <td>Undetected breaches, unusual access patterns, data exfiltration attempts</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>PCI DSS Level 1 Requirements Summary</strong>
                    <br />
                    Level 1 (our level, processing over 6M transactions/year) requires: annual on-site
                    assessment by a Qualified Security Assessor (QSA), quarterly network vulnerability scans,
                    annual penetration testing, and continuous monitoring. The cost of PCI compliance is
                    $200K-$500K annually — which is why minimizing scope (fewer systems to audit) directly
                    reduces cost and risk.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Common Security Mistake in Interviews</strong>
                    <br />
                    Candidates often say &quot;we encrypt the card number in the database.&quot; Encryption
                    alone is insufficient. If the encryption key is stored on the same server as the encrypted
                    data, a breach exposes both. PCI DSS requires key management via HSM — dedicated hardware
                    where keys are generated, stored, and used for cryptographic operations without ever
                    being exported. The encryption happens inside the HSM; the application sends data in and
                    gets ciphertext out.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RECONCILIATION & SETTLEMENT ============ */}
          <section id="reconciliation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Reconciliation and Settlement
                </h2>
                <p>
                  Reconciliation is the process of verifying that our internal records match external
                  records (card networks, banks, processors). In the real world, discrepancies happen
                  daily due to timing differences, chargebacks, network errors, and currency conversion
                  variances. <strong>A payment system without robust reconciliation will slowly hemorrhage
                  money.</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Settlement Lifecycle
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0: Authorization and Capture',
                      desc: 'Payment is authorized and captured. Our ledger records the transaction with state=CAPTURED. The payment is queued for the next settlement batch.',
                    },
                    {
                      title: 'T+1 day: Batch Settlement',
                      desc: 'At end of day, the Settlement Service creates a settlement batch: all captured payments grouped by processor. The batch file is submitted to each processor in their required format (ISO 8583, custom CSV, API). State transitions to SETTLING.',
                    },
                    {
                      title: 'T+1-2 days: Network Processing',
                      desc: 'Card networks process the batch. They calculate interchange fees, network fees, and net settlement amounts. The acquiring bank receives the net amount from the issuing bank via the card network\'s settlement system.',
                    },
                    {
                      title: 'T+2-3 days: Settlement Confirmation',
                      desc: 'Processors send settlement files (detailed reports of what was actually settled). Our Settlement Service downloads and parses these files. State transitions to SETTLED.',
                    },
                    {
                      title: 'T+2-3 days: Reconciliation',
                      desc: 'The reconciliation engine matches our internal records against the settlement files line by line. Three possible outcomes: matched (amounts agree), unmatched (we have a record but the processor does not, or vice versa), mismatched (both have the record but amounts differ).',
                    },
                    {
                      title: 'T+3-5 days: Merchant Payout',
                      desc: 'Settled funds minus platform fees are transferred to the merchant\'s bank account via ACH (US), SEPA (EU), or local rails. Merchant receives a payout with a detailed breakdown of each transaction, fee, and refund.',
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
                  Reconciliation Types
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Reconciliation Type</th>
                        <th>Frequency</th>
                        <th>Compares</th>
                        <th>Common Discrepancies</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction-Level</td>
                        <td>Daily</td>
                        <td>Our payment records vs processor settlement files</td>
                        <td>Timing differences (captured today, settled tomorrow), chargebacks, partial captures</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Account-Level</td>
                        <td>Daily</td>
                        <td>Our ledger balances vs bank account statements</td>
                        <td>Pending ACH transfers, returned payments, bank fees</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggregate</td>
                        <td>Daily</td>
                        <td>Sum of all settlements vs net bank deposits</td>
                        <td>Rounding differences across currencies, network fee adjustments</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ledger Integrity</td>
                        <td>Hourly</td>
                        <td>SUM(debits) vs SUM(credits) per account</td>
                        <td>Should always be zero. Any non-zero result indicates a bug.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Reconciliation Pipeline Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pipeline Design (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Daily reconciliation pipeline
class ReconciliationPipeline {
  async run(date: Date) {
    // Step 1: Fetch external data
    settlementFiles = await fetchSettlementFiles(date)
    // Each processor has a different file format
    normalizedRecords = settlementFiles.map(
      file => normalize(file, file.processor.format)
    )

    // Step 2: Fetch internal data
    internalRecords = await db.query(
      "SELECT * FROM payments WHERE settled_date = $1", [date]
    )

    // Step 3: Match records
    results = matchRecords(internalRecords, normalizedRecords)

    // Step 4: Handle discrepancies
    for (discrepancy of results.unmatched) {
      if (discrepancy.type === 'INTERNAL_ONLY') {
        // We think it settled, but processor disagrees
        // Action: Flag for manual review, hold merchant payout
        await createAlert('SETTLEMENT_MISSING', discrepancy)
      } else if (discrepancy.type === 'EXTERNAL_ONLY') {
        // Processor settled something we don't recognize
        // Action: Investigate — possible duplicate or system error
        await createAlert('UNKNOWN_SETTLEMENT', discrepancy)
      } else if (discrepancy.type === 'AMOUNT_MISMATCH') {
        // Both have the record but amounts differ
        // Common cause: currency conversion rounding
        if (discrepancy.difference < THRESHOLD) {
          await autoResolve(discrepancy, 'ROUNDING')
        } else {
          await createAlert('AMOUNT_MISMATCH', discrepancy)
        }
      }
    }

    // Step 5: Generate reconciliation report
    await generateReport(date, results)
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Reconciliation Metrics</strong>
                    <br />
                    A healthy payment system should achieve a 99.95%+ auto-reconciliation rate — meaning
                    only 0.05% of transactions require manual investigation. At 42M transactions/day, that
                    is still 21,000 exceptions to investigate. Automated resolution of common patterns
                    (timing, rounding) reduces this to a manageable volume for the operations team.
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight: Why Reconciliation Matters</strong>
                    <br />
                    Interviewers love asking: &quot;How do you know your system is correct?&quot; The answer
                    is reconciliation. It is the ultimate validation that the payment system is working
                    correctly. If reconciliation passes, every dollar is accounted for. If it fails, you
                    have a clear signal of where the problem is. Mentioning reconciliation unprompted
                    signals production experience with financial systems.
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
                  The database design prioritizes <strong>ACID guarantees over horizontal scalability</strong>.
                  Unlike social media systems that trade consistency for availability, a payment system
                  cannot tolerate inconsistency — a lost or duplicated transaction means lost money.
                  We use <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> as the primary data store
                  with careful schema design for the access patterns.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL — Payment Tables</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Merchants (the businesses using our platform)
CREATE TABLE merchants (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(255) NOT NULL,
  email           VARCHAR(255) UNIQUE NOT NULL,
  api_key_hash    BYTEA NOT NULL,
  settlement_currency CHAR(3) NOT NULL DEFAULT 'USD',
  payout_account_id   UUID,
  status          VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Payment Methods (tokenized card references)
CREATE TABLE payment_methods (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id     UUID NOT NULL REFERENCES merchants(id),
  token           VARCHAR(255) UNIQUE NOT NULL,  -- tok_abc123
  card_last_four  CHAR(4),
  card_brand      VARCHAR(20),    -- visa, mastercard, amex
  card_exp_month  SMALLINT,
  card_exp_year   SMALLINT,
  card_fingerprint VARCHAR(64),   -- for dedup across merchants
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Payments (the core entity)
CREATE TABLE payments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id     UUID NOT NULL REFERENCES merchants(id),
  idempotency_key VARCHAR(255),
  amount          BIGINT NOT NULL,         -- in smallest currency unit
  currency        CHAR(3) NOT NULL,
  payment_method_id UUID REFERENCES payment_methods(id),
  status          VARCHAR(30) NOT NULL DEFAULT 'created',
    -- created, authorized, captured, settling, settled,
    -- refunded, voided, failed
  processor_id    VARCHAR(50),
  processor_txn_id VARCHAR(255),
  auth_code       VARCHAR(20),
  decline_code    VARCHAR(50),
  decline_message TEXT,
  captured_amount BIGINT DEFAULT 0,
  refunded_amount BIGINT DEFAULT 0,
  metadata        JSONB,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  authorized_at   TIMESTAMPTZ,
  captured_at     TIMESTAMPTZ,
  settled_at      TIMESTAMPTZ,
  UNIQUE(merchant_id, idempotency_key)
);

-- Payment Events (immutable event log)
CREATE TABLE payment_events (
  id              BIGSERIAL PRIMARY KEY,
  payment_id      UUID NOT NULL REFERENCES payments(id),
  event_type      VARCHAR(50) NOT NULL,
    -- payment.created, payment.authorized, payment.captured,
    -- payment.settled, payment.refunded, payment.failed
  event_data      JSONB NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common access patterns
CREATE INDEX idx_payments_merchant ON payments(merchant_id, created_at DESC);
CREATE INDEX idx_payments_status ON payments(status) WHERE status IN ('authorized', 'captured', 'settling');
CREATE INDEX idx_payment_events_payment ON payment_events(payment_id, created_at);`}</pre>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payments + Ledger</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>ACID writes, range queries by merchant + date</td>
                        <td>Double-entry ledger requires atomic multi-row writes. No eventual consistency is acceptable. PostgreSQL handles 10K TPS with proper connection pooling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Idempotency Cache</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>O(1) key lookup, 24h TTL</td>
                        <td>Sub-millisecond duplicate detection at 10K TPS. PostgreSQL unique constraint is the source of truth; Redis is the fast path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transaction Search</td>
                        <td><code><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></code></td>
                        <td>Full-text search, complex filters, aggregations</td>
                        <td>Merchants need to search transactions by description, metadata, amount range. PostgreSQL B-tree indexes cannot support full-text search efficiently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Logs (Archive)</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Append-only, rare reads, 7+ year retention</td>
                        <td>Regulatory requirement to retain all events. S3 Glacier provides 11 nines durability at $0.004/GB/month. PostgreSQL is too expensive for 7 years of data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Streaming</td>
                        <td><code><TechTooltip techId="kafka">Kafka</TechTooltip></code></td>
                        <td>Pub/sub, ordered per payment, exactly-once</td>
                        <td>Durable event log connecting services. Exactly-once delivery semantics prevent duplicate ledger entries. Replayability enables reconciliation re-runs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Partitioning Strategy</strong>
                    <br />
                    The payments table is partitioned by <code>created_at</code> using PostgreSQL&apos;s native
                    range partitioning (monthly partitions). Why? Because the dominant access pattern is
                    &quot;get recent payments for merchant X&quot; — monthly partitions keep recent data hot
                    and allow old partitions to be moved to cheaper storage. The ledger_entries table uses the
                    same strategy. Without partitioning, a single table with billions of rows would degrade
                    query performance even with proper indexes.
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
                  The API is the primary interface for merchants. Payment APIs must be{' '}
                  <strong>intuitive, well-documented, and rigorously versioned</strong> — a breaking change
                  in a payment API can cause merchants to lose revenue. Stripe&apos;s API is widely
                  considered the gold standard for developer experience in payments.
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
                        <th>Idempotent?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/charges</code></td>
                        <td>Create and authorize a payment</td>
                        <td>Yes (via Idempotency-Key header)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/charges/:id/capture</code></td>
                        <td>Capture an authorized payment</td>
                        <td>Yes (capture is inherently idempotent)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/refunds</code></td>
                        <td>Refund a captured payment (full or partial)</td>
                        <td>Yes (via Idempotency-Key header)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/charges/:id/void</code></td>
                        <td>Void an authorized (uncaptured) payment</td>
                        <td>Yes (void is inherently idempotent)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/charges/:id</code></td>
                        <td>Retrieve payment details</td>
                        <td>N/A (read-only)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/charges</code></td>
                        <td>List payments with filters</td>
                        <td>N/A (read-only)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/payment_methods</code></td>
                        <td>Tokenize a new payment method</td>
                        <td>Yes (via Idempotency-Key header)</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/balance</code></td>
                        <td>Get merchant account balance</td>
                        <td>N/A (read-only)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Charge API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "id": "ch_1N3abc456def789",
  "object": "charge",
  "amount": 2000,
  "amount_captured": 2000,
  "amount_refunded": 0,
  "currency": "usd",
  "status": "captured",
  "payment_method": {
    "id": "pm_tok_visa4242",
    "card": {
      "brand": "visa",
      "last4": "4242",
      "exp_month": 12,
      "exp_year": 2027
    }
  },
  "metadata": {
    "order_id": "ord_12345"
  },
  "processor": {
    "id": "proc_stripe_us",
    "auth_code": "A12345"
  },
  "created_at": "2026-02-16T10:30:00Z",
  "captured_at": "2026-02-16T10:30:01Z",
  "livemode": true
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Webhook Events
                </h3>
                <p>
                  Webhooks notify merchants asynchronously when payment state changes. This is critical
                  because merchants should not poll the API for status updates. The webhook system uses
                  at-least-once delivery with idempotent merchant handlers.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON — Webhook Payload</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "id": "evt_1N3xyz789",
  "type": "charge.captured",
  "created": "2026-02-16T10:30:01Z",
  "data": {
    "object": {
      "id": "ch_1N3abc456def789",
      "amount": 2000,
      "currency": "usd",
      "status": "captured"
    }
  },
  "api_version": "2026-01-15"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Webhook Security: Signature Verification</strong>
                    <br />
                    Every webhook includes a signature header (<code>X-Signature-256</code>) computed as
                    HMAC-SHA256 of the payload using the merchant&apos;s webhook signing secret. Merchants
                    must verify this signature before processing the webhook. Without verification, an
                    attacker could send fake &quot;payment.captured&quot; webhooks to trick a merchant
                    into fulfilling orders that were never paid for.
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
                  Payment system scaling is fundamentally different from social media scaling. The
                  constraint is not raw throughput — it is maintaining ACID guarantees and exactly-once
                  semantics at increasing scale. Every scaling technique must preserve the financial
                  invariants.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🗂️',
                      title: 'Database Partitioning',
                      desc: <>Payments are range-partitioned by date in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>. Each month is a separate partition. Recent months stay on fast NVMe storage; old months migrate to cheaper storage. This keeps query performance consistent regardless of total data volume. Table maintenance (VACUUM, reindex) operates per-partition, not on billions of rows.</>,
                    },
                    {
                      icon: '🔗',
                      title: 'Connection Pooling',
                      desc: 'PgBouncer pools database connections across all Payment Service instances. Without pooling, 100 service instances x 20 connections = 2,000 PostgreSQL connections — near the practical limit. PgBouncer reduces this to ~200 actual connections via transaction-level pooling, while serving 10K TPS.',
                    },
                    {
                      icon: '📖',
                      title: 'Read Replicas',
                      desc: <>Merchant dashboard queries (transaction list, reports, analytics) hit <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> read replicas. The primary handles only writes (payment creation, state transitions, ledger entries). Replication lag is typically under 100ms — acceptable for dashboard data. This offloads 80% of database traffic from the primary.</>,
                    },
                    {
                      icon: '📬',
                      title: 'Async Processing via Kafka',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples the hot path (authorization) from cold paths (webhooks, ledger, analytics, search indexing). Authorization completes in 200-500ms. Everything else happens asynchronously. If the webhook service is slow, authorization latency is unaffected. Kafka partitions by payment_id ensure ordered processing per payment.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Active-Passive',
                      desc: 'Unlike social media (active-active), payment systems use active-passive for the database layer. Why? Because split-brain in a financial system means money could be created from nothing. The active region handles all writes; the passive region is a hot standby with synchronous replication for zero data loss failover.',
                    },
                    {
                      icon: '📊',
                      title: 'Observability Stack',
                      desc: <><TechTooltip techId="prometheus">Prometheus</TechTooltip> collects metrics (TPS, latency, error rates per processor). <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards show real-time authorization rates. Alerts fire if authorization rate drops below 95% for any processor — this triggers automatic routing changes. Distributed tracing (Jaeger) follows a payment through all services for debugging.</>,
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
                  A senior engineer doesn&apos;t just design a system — they anticipate where it will
                  break. Payment systems have unique failure modes because they interact with external
                  financial networks that have their own reliability characteristics.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Lock Contention</td>
                        <td>Multiple payments updating the same merchant&apos;s account balance concurrently</td>
                        <td>Use SKIP LOCKED for balance updates. Batch balance recalculations. Avoid SELECT FOR UPDATE on hot rows.</td>
                        <td>Transaction timeouts, increased authorization latency, cascading failures.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Processor Timeout</td>
                        <td>Card network is slow or unresponsive (happens during peak shopping events)</td>
                        <td>Circuit breaker pattern: if a processor exceeds error threshold, route traffic to alternative processors. Timeout at 30s with automatic void of ambiguous authorizations.</td>
                        <td>Payments stuck in pending state, merchant checkout pages hanging, customer double-submitting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook Delivery Backlog</td>
                        <td>Merchant endpoint is down or slow, causing webhook queue to grow</td>
                        <td>Per-merchant rate limiting, exponential backoff (retry at 1m, 5m, 30m, 2h, 24h), dead letter queue after 72 hours. Merchants can manually replay failed webhooks via API.</td>
                        <td>Merchants miss payment notifications, orders not fulfilled, customer complaints.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Ledger or webhook consumers fall behind during Black Friday spike</td>
                        <td>Pre-scale consumers before known events. Kafka retains messages for 7 days — no data loss. Auto-scale consumer groups based on lag metrics.</td>
                        <td>Delayed ledger entries (temporary balance inaccuracy), delayed webhooks. No data loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Failure</td>
                        <td>Redis cluster node fails, losing idempotency cache</td>
                        <td>Redis Sentinel for automatic failover. PostgreSQL unique constraint is the durable fallback. If Redis is completely down, idempotency checks fall through to PostgreSQL (slower but correct).</td>
                        <td>Without fallback: potential double-charges. With fallback: increased latency (~5ms vs ~0.5ms) but correct behavior.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Merchant (Concentration)</td>
                        <td>One large merchant sends 50% of all traffic, creating a hot partition</td>
                        <td>Merchant-level sharding of the payments table. Large merchants get dedicated database partitions. Rate limiting per merchant with burst allowances.</td>
                        <td>One merchant&apos;s traffic spike degrades service for all other merchants.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Circuit Breaker Pattern</strong>
                    <br />
                    When a processor starts failing, the circuit breaker &quot;opens&quot; — all requests
                    to that processor are immediately rejected and routed to alternatives. After a cool-down
                    period, the circuit breaker enters &quot;half-open&quot; state, sending a small percentage
                    of traffic to test recovery. If successful, it &quot;closes&quot; and full traffic
                    resumes. This prevents a failing processor from dragging down the entire system and is
                    the standard pattern at every payment company.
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
                  Every architectural decision is a trade-off. In payment systems, the trade-offs are
                  especially consequential — choosing wrong can mean lost money, regulatory violations,
                  or inability to scale.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>Why It&apos;s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL over Cassandra</td>
                        <td>ACID transactions, strong consistency, SQL joins for reporting</td>
                        <td>Horizontal scalability limited to sharding, single-master writes</td>
                        <td>10K TPS is manageable with PostgreSQL partitioning. Financial correctness is non-negotiable. Cassandra&apos;s eventual consistency is unacceptable for a ledger.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event sourcing for audit</td>
                        <td>Complete immutable history, regulatory compliance, point-in-time replay</td>
                        <td>Storage cost (30TB/year), complexity of rebuilding state from events</td>
                        <td>Regulatory requirement — not optional. 30TB/year at $0.004/GB (S3 Glacier) = $1,440/year. Trivial cost for a company processing $1T.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate tokenization vault</td>
                        <td>95% PCI scope reduction, isolated blast radius for card data</td>
                        <td>Extra network hop for detokenization (2-5ms), operational complexity of managing a separate secure environment</td>
                        <td>PCI compliance cost scales with scope. Reducing scope from 100 servers to 5 saves $200K+/year in audit and security controls.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active-passive (not active-active)</td>
                        <td>No split-brain risk, simpler consistency model, no conflict resolution</td>
                        <td>Higher write latency for non-primary regions, wasted capacity in passive region</td>
                        <td>Split-brain in a payment system = money created from nothing. The cost of wasted capacity is orders of magnitude less than the cost of financial inconsistency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC between services</td>
                        <td>Lower latency (binary protocol), strong typing (protobuf), multiplexed connections</td>
                        <td>Less debuggable than JSON/REST, requires protobuf tooling, harder to test with curl</td>
                        <td>Internal service communication is not exposed to merchants. The 5-15ms saved per hop compounds across the 3-hop authorization path, keeping total latency under 500ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dual idempotency (Redis + PostgreSQL)</td>
                        <td>Sub-millisecond checks for 99% of requests, durable guarantee for the remaining 1%</td>
                        <td>Two systems to maintain, potential inconsistency window if Redis evicts before PostgreSQL check</td>
                        <td>Redis-only risks losing idempotency on restart. PostgreSQL-only adds 5ms latency to every request. The dual approach gives both speed and safety.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Payment Systems</strong>
                    <br />
                    Payment systems are <strong>CP systems</strong> (Consistency + Partition Tolerance).
                    During a network partition, we sacrifice availability rather than risk inconsistency.
                    If the primary database region is unreachable, payments fail rather than being processed
                    without ACID guarantees. This is the opposite of social media systems (AP). The business
                    rationale: a 5-minute outage costs much less than processing payments incorrectly for
                    5 minutes. Merchants can retry; they cannot undo a double-charge that has already settled.
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The &quot;Money Never Lies&quot; Principle</strong>
                    <br />
                    Every trade-off in this design follows one meta-principle: <strong>when in doubt,
                    choose the option that makes it impossible to lose or create money incorrectly</strong>.
                    Slower is acceptable. Unavailable is acceptable (temporarily). Financially incorrect
                    is never acceptable. This principle resolves every ambiguous trade-off in payment
                    system design.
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
                  <li><span>1.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann (O&apos;Reilly) — Chapters 7-9 on transactions, consistency, and stream processing</li>
                  <li><span>2.</span>&quot;Payment Systems in the U.S.&quot; by Carol Coye Benson and Scott Loftesness — Comprehensive overview of card payment infrastructure</li>
                  <li><span>3.</span>Stripe Engineering Blog — &quot;Idempotency Keys: How Stripe Performs Safe Retries&quot; (Brandur Leach)</li>
                  <li><span>4.</span>&quot;System Design Interview Vol. 2&quot; by Alex Xu — Chapter on Payment System Design</li>
                  <li><span>5.</span>PCI Security Standards Council — PCI DSS v4.0 Requirements and Testing Procedures</li>
                  <li><span>6.</span>&quot;Double-Entry Bookkeeping for Developers&quot; — Square Engineering Blog</li>
                  <li><span>7.</span>&quot;Building a Modern Bank Backend&quot; by Monzo Engineering — Event sourcing for financial systems</li>
                  <li><span>8.</span>&quot;Exactly-once Semantics are Possible&quot; by Jay Kreps — Kafka exactly-once processing guarantees</li>
                  <li><span>9.</span>ISO 8583 Financial Transaction Card Originated Messages — Card network message standard</li>
                  <li><span>10.</span>&quot;Reconciliation at Scale&quot; by Adyen Engineering — How payment processors handle settlement matching</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 's3', name: 'S3 (Archive)', icon: '🪣' },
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

export default PaymentSystem;