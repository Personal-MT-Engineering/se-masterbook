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
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'inventory', label: 'Inventory & Seat Locking' },
  { id: 'waiting-room', label: 'Virtual Waiting Room' },
  { id: 'booking-flow', label: 'High-Concurrency Booking' },
  { id: 'payment', label: 'Payment & Reservation Timeout' },
  { id: 'search', label: 'Event Discovery & Search' },
  { id: 'flash-sales', label: 'Flash Sale Scalability' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function TicketBookingSystem() {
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
            <h1 className="problem-detail__title">Design a Ticket Booking System (like Ticketmaster)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Ticketmaster, StubHub, Eventbrite, Amazon, Booking.com</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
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
                    <span className="summary-box__item-value">Design a scalable ticket booking platform handling flash-sale concurrency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">50M+ users, 10M+ concurrent during flash sales, 500K+ events/year</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Seat locking under extreme concurrency, overbooking prevention, queue fairness</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, PostgreSQL, Redis, Kafka, Elasticsearch, Virtual Waiting Room</span>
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
                  A ticket booking system like Ticketmaster is one of the most challenging distributed systems
                  problems because it combines <strong>inventory management</strong> (finite, non-fungible resources),{' '}
                  <strong>extreme concurrency spikes</strong> (millions of users competing for thousands of seats
                  in seconds), and <strong>financial transactions</strong> (payments that must never double-charge
                  or oversell).
                </p>
                <p>
                  Ticketmaster processes over <strong>500 million tickets per year</strong> across more than{' '}
                  <strong>500,000 events</strong>. During a high-demand on-sale like Taylor Swift's Eras Tour,
                  the system faced <strong>14 million users</strong> competing for approximately{' '}
                  <strong>2.4 million tickets</strong> simultaneously. The 2022 incident, where the system
                  effectively collapsed under load, is now a canonical case study in system design interviews
                  for what happens when concurrency control and queue management fail.
                </p>
                <p>
                  This problem tests your ability to handle <strong>race conditions at massive scale</strong>,
                  design fair queuing systems, implement distributed locking without deadlocks, and build
                  payment flows that are both reliable and time-bounded.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The ticket booking problem is fundamentally different from e-commerce. In e-commerce,
                    inventory is fungible (one iPhone is the same as another). In ticket booking, each seat
                    is unique and non-fungible. This distinction drives the entire locking and reservation
                    architecture. Make sure to call this out immediately in your interview.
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
                  architecture from first principles</strong> by reasoning through constraints. Here is the
                  mental model that leads us to the correct design for a ticket booking system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the brand name. A ticket booking system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Discovery:</strong> A user searches for and browses available events.</li>
                  <li><strong>Selection:</strong> A user selects specific seats from a venue layout.</li>
                  <li><strong>Reservation:</strong> The system temporarily locks those seats to prevent double-booking while the user completes payment.</li>
                  <li><strong>Purchase:</strong> The user pays, and the reservation becomes a confirmed ticket.</li>
                </ul>
                <p>
                  This decomposition reveals the critical insight: <strong>the reservation step is the bottleneck</strong>.
                  Discovery is read-heavy and cacheable. Payment is handled by external processors. But
                  reservation requires <strong>distributed mutual exclusion</strong> over individual seat objects,
                  under extreme concurrency, with strict timeout semantics. This is where the design challenge lives.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you identify the reservation/locking mechanism as the core
                    challenge, they know you understand the problem at a fundamental level. Most candidates
                    waste time on CRUD operations and never get to the hard part.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank by complexity to know where to invest design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flash Sale Concurrency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Extreme</td>
                        <td>10M+ users arriving in a 30-second window competing for 50K seats. Traditional databases cannot handle this many concurrent lock acquisitions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seat Locking / Overbooking Prevention</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each seat is unique. If two users select the same seat simultaneously, exactly one must succeed. Distributed locks must be correct, performant, and deadlock-free.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Virtual Waiting Room</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must fairly queue millions of users, rate-limit admission, and handle bot detection. Queue position must be consistent even across server restarts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment with Timeout</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>User has N minutes to complete payment. If they abandon, seats must be released atomically. Payment failures must not leave seats in limbo.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Discovery and Search</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard search and filtering problem. Solved by Elasticsearch. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The flash sale concurrency problem and seat locking mechanism
                  are where 70% of your design effort should go. An interviewer will probe deeply into how
                  you handle 10 million users trying to book 50,000 seats simultaneously.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10M concurrent users in a 30-second window</strong> — translates to ~333K requests/second
                    during the surge. A single server handles ~5K QPS. We need 60+ servers just for the entry point,
                    plus a queuing mechanism to throttle downstream systems.
                  </li>
                  <li>
                    <strong>50K seats, each requiring an atomic lock</strong> — if we use database row-level locks,
                    that is 50K rows under extreme contention. PostgreSQL can handle this with proper indexing, but
                    only if we limit concurrent access via the waiting room.
                  </li>
                  <li>
                    <strong>7-minute payment window per reservation</strong> — at peak, 50K concurrent reservations
                    with 7-minute TTL means ~120 seat releases per second from abandoned carts. The timeout mechanism
                    must be reliable and precise.
                  </li>
                  <li>
                    <strong>Zero overbooking tolerance</strong> — unlike airlines, a concert venue cannot add more seats.
                    If seat A7 is sold to two people, one must be refunded and told the show is sold out. This is
                    unacceptable. Strong consistency is mandatory for the booking path.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a
                    virtual waiting room not because it is clever, but because without it, 10M concurrent
                    database connections would instantly crash any database. The queue is not optional — it
                    is a survival mechanism.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  We evaluate architecture options against our constraints:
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
                        <td>The waiting room needs to scale to 10M connections while the booking service needs to handle only 5K TPS. A monolith would require scaling both together, wasting resources massively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent scaling of each concern: waiting room scales to 10M connections, booking service scales to handle metered throughput, payment service scales independently. Kafka decouples booking confirmation from downstream processing (email, analytics).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Cold start latency (500ms+) is unacceptable for seat locking where milliseconds matter. However, serverless works well for non-critical paths like email notifications and analytics processing.</td>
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
                      desc: 'Draw the boxes and arrows. Identify the waiting room, booking service, seat lock manager, payment service, and their data stores. This gives the interviewer a mental map of how traffic flows from user to confirmed ticket.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the seat locking mechanism: optimistic vs pessimistic locking, distributed lock implementation with Redis, CAS (Compare-And-Swap) operations, and timeout handling. This is where you prove depth.',
                    },
                    {
                      title: 'Database Schema and Access Patterns',
                      desc: 'Define the data model for events, venues, seats, reservations, and tickets. The schema must support both "show me available seats for section B" and "atomically lock seat A7 if still available."',
                    },
                    {
                      title: 'Queue and Fairness Design',
                      desc: 'Design the virtual waiting room: how users enter the queue, how positions are assigned, how admission is rate-limited, and how bots are detected and rejected.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can the Redis cluster handle 50K concurrent lock operations? Does the PostgreSQL cluster support the required TPS for seat state transitions? Numbers catch wishful thinking.',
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
                    Many candidates start designing the event CRUD and search functionality. These are solved
                    problems. The interviewer wants to hear about concurrency control, seat locking, and queue
                    management. Spend at most 2 minutes on search and CRUD, then pivot to the hard parts.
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
                  Before diving into the design, let us define functional and non-functional requirements.
                  In an interview, you would discuss these with your interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can browse and search for events by name, location, date, and category</li>
                      <li>Users can view venue seating maps with real-time availability</li>
                      <li>Users can select and temporarily reserve specific seats</li>
                      <li>Users can complete purchase within a time-limited reservation window</li>
                      <li>System prevents double-booking of any individual seat</li>
                      <li>Users receive e-tickets via email and in-app after purchase</li>
                      <li>Event organizers can create events, set pricing tiers, and manage inventory</li>
                      <li>System supports a virtual waiting room for high-demand events</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Strong consistency for seat booking (no overbooking, ever)</li>
                      <li>Handle 10M+ concurrent users during flash sales</li>
                      <li>Seat selection latency under 500ms at p99</li>
                      <li>Reservation timeout reliably releases seats within 30 seconds of expiry</li>
                      <li>Fair queue ordering (first-come, first-served)</li>
                      <li>Bot detection and mitigation for high-demand events</li>
                      <li>Horizontal scalability for all stateless services</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Strong consistency for seat booking"</strong> — This is the defining constraint.
                    Unlike social media feeds (where eventual consistency is fine), a ticket booking system
                    cannot tolerate even one double-booking. If seat A7 shows as available, and two users click
                    "Reserve" simultaneously, exactly one must succeed and the other must see an error. This
                    rules out eventual consistency models and forces us toward pessimistic locking or CAS operations
                    on the critical booking path.
                    <br /><br />
                    <strong>"10M+ concurrent users"</strong> — This number is 200x higher than the number of seats.
                    If all 10M users hit the database directly, it would collapse instantly. This is why the
                    virtual waiting room is not a nice-to-have — it is a survival mechanism that meters access
                    to the booking system at a sustainable rate.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core booking flow: event discovery, seat selection,
                    reservation, and payment. We will not cover secondary market (resale), dynamic pricing
                    algorithms, or venue management portals in detail, but will note where they fit.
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
                  Back-of-the-envelope calculations for a ticket booking system must account for two very
                  different traffic profiles: <strong>normal operations</strong> (steady browsing) and{' '}
                  <strong>flash sales</strong> (extreme bursts). The flash sale profile drives every
                  critical design decision.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50M</div>
                    <div className="estimation-card__label">Registered Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Peak Concurrent</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Events / Year</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~333K</div>
                    <div className="estimation-card__label">Peak QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Normal Browse QPS</td>
                        <td>5M DAU x 5 searches / 86,400s</td>
                        <td><code>~290</code></td>
                        <td>Easily handled by a modest Elasticsearch cluster. Not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flash Sale Arrival Rate</td>
                        <td>10M users / 30 seconds</td>
                        <td><code>~333K/s</code></td>
                        <td>No booking system can process 333K seat locks/s. Virtual waiting room is mandatory to meter this down to ~5K/s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seat Lock Operations</td>
                        <td>5K admitted users/s x avg 2.5 seats</td>
                        <td><code>~12.5K/s</code></td>
                        <td>Within Redis capability (100K+ ops/s). PostgreSQL CAS operations can handle this with proper indexing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Reservations</td>
                        <td>5K/s x 420s (7-min window)</td>
                        <td><code>~2.1M</code></td>
                        <td>At most 2.1M active reservations at any time. Redis can track all lock states in memory (~500MB).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment TPS</td>
                        <td>~50% conversion x 5K admitted/s</td>
                        <td><code>~2.5K/s</code></td>
                        <td>Payment processors (Stripe, Adyen) handle this. Our system must handle idempotent retries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeout Releases</td>
                        <td>~50% abandon x 5K/s (7 min delayed)</td>
                        <td><code>~2.5K/s</code></td>
                        <td>Redis key expiry or scheduled job must release 2.5K seats/s reliably. Delayed queue pattern needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ticket Storage</td>
                        <td>500M tickets/yr x 2KB each</td>
                        <td><code>~1 TB/year</code></td>
                        <td>Modest. PostgreSQL with partitioning handles this. No need for NoSQL for ticket storage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Bimodal Traffic Pattern</strong>
                    Unlike Instagram (steady 58K QPS), a ticket booking system has a bimodal traffic
                    distribution. Normal traffic is 290 QPS. Flash sale traffic is 333,000 QPS — a{' '}
                    <strong>1,148x multiplier</strong>. This single observation means we cannot design for
                    average load. The virtual waiting room exists to absorb the spike and release it at a
                    rate the booking backend can sustain.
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
                      title: 'Why a Virtual Waiting Room?',
                      desc: 'Constraint: 10M users arrive in 30 seconds, but the booking system can safely handle ~5K seat lock operations per second. Without a queue, 10M users would simultaneously hit the database, causing connection pool exhaustion, lock contention timeouts, and cascading failures. The waiting room absorbs the spike — users connect to a lightweight WebSocket service that assigns queue positions and admits users at a controlled rate. Think of it as a load-shedding valve.',
                    },
                    {
                      title: 'Why Redis for Seat Locks (Not Database Locks)?',
                      desc: 'Constraint: 12.5K lock operations per second with sub-millisecond latency. PostgreSQL row-level locks work but hold database connections open for the entire reservation duration (7 minutes). At 2.1M concurrent reservations, that is 2.1M open database connections — impossible. Redis distributed locks (SETNX with TTL) use O(1) memory per lock, support automatic expiry (no stale locks), and handle 100K+ operations per second on a single node.',
                    },
                    {
                      title: 'Why PostgreSQL for Inventory (Not NoSQL)?',
                      desc: 'Constraint: Zero overbooking tolerance requires ACID transactions. When transitioning a seat from "available" to "reserved," we need a Compare-And-Swap: UPDATE seats SET status = "reserved" WHERE seat_id = X AND status = "available". If two users try simultaneously, exactly one UPDATE affects 1 row and the other affects 0 rows. This atomic conditional update is PostgreSQL\'s strength. Cassandra\'s eventual consistency model cannot guarantee this.',
                    },
                    {
                      title: 'Why Kafka for Async Processing?',
                      desc: 'Constraint: After a successful booking, 5+ downstream actions must happen (send e-ticket email, update analytics, notify event organizer, update search index, trigger fraud check). If the booking service called each synchronously, a slow email server would block ticket confirmation. Kafka decouples these: the booking service publishes a BookingConfirmed event, and each downstream service consumes independently. If email is slow, it does not affect ticket delivery.',
                    },
                    {
                      title: 'Why Elasticsearch for Event Search?',
                      desc: 'Constraint: Users search by artist name, venue, city, date range, genre, and price range. These multi-faceted queries with full-text matching, geo-spatial filtering, and faceted aggregations are exactly what Elasticsearch is built for. PostgreSQL could handle simple searches, but autocomplete ("Tay..." suggesting "Taylor Swift"), fuzzy matching, and relevance scoring would require extensive custom indexing.',
                    },
                    {
                      title: 'Why a Separate Payment Service?',
                      desc: 'Constraint: Payment processing involves third-party APIs (Stripe, PayPal) with their own latency profiles (500ms-3s), retry semantics, and failure modes. Coupling payment logic with booking logic would mean a Stripe outage takes down the entire booking flow. A separate service handles payment lifecycle independently: charge, refund, webhook handling. It communicates with the booking service via events.',
                    },
                    {
                      title: 'Why an API Gateway with Rate Limiting?',
                      desc: 'Constraint: Bot networks can generate 100K+ requests per second to buy tickets for resale. Without rate limiting at the edge, bots consume all queue positions before real users. The API Gateway enforces per-user rate limits, CAPTCHA verification for suspicious traffic, and IP-based throttling. It is the first line of defense before requests even reach the waiting room.',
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
                    Notice that we did not start with "let us use Redis" or "let us add a queue." We started
                    with constraints (10M users, 50K seats, zero overbooking) and derived the components.
                    The virtual waiting room is not a feature — it is a mathematical necessity given the ratio
                    of demand to supply. In an interview, the justification IS the answer.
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
                  follows an event-driven microservices architecture with a critical addition: a{' '}
                  <strong>virtual waiting room</strong> that acts as a traffic shaping layer between
                  users and the booking backend.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(56, 189, 248, 0.1)' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <linearGradient id="userGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="queueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="serviceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Ticket Booking System - High-Level Architecture</text>

                    {/* Users */}
                    <rect x="30" y="55" width="120" height="50" rx="10" fill="url(#userGrad)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="90" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Users</text>
                    <text x="90" y="93" textAnchor="middle" fill="#94a3b8" fontSize="9">10M+ concurrent</text>

                    {/* Arrow: Users -> API Gateway */}
                    <line x1="150" y1="80" x2="195" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* API Gateway + Rate Limiter */}
                    <rect x="200" y="55" width="130" height="50" rx="10" fill="url(#queueGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="265" y="75" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="265" y="93" textAnchor="middle" fill="#94a3b8" fontSize="9">Rate Limit + CAPTCHA</text>

                    {/* Arrow: Gateway -> Waiting Room */}
                    <line x1="330" y1="80" x2="375" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Virtual Waiting Room */}
                    <rect x="380" y="50" width="160" height="60" rx="10" fill="url(#queueGrad)" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                    <text x="460" y="72" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Virtual Waiting Room</text>
                    <text x="460" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">Queue + Fair Ordering</text>
                    <text x="460" y="103" textAnchor="middle" fill="#94a3b8" fontSize="8">WebSocket / SSE</text>

                    {/* Arrow: Waiting Room -> Booking Service */}
                    <line x1="460" y1="110" x2="460" y2="155" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <text x="480" y="138" fill="#94a3b8" fontSize="8">metered: ~5K/s</text>

                    {/* Queue Service (Redis) */}
                    <rect x="600" y="55" width="130" height="50" rx="10" fill="url(#dataGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="665" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Queue Store (Redis)</text>
                    <text x="665" y="93" textAnchor="middle" fill="#94a3b8" fontSize="9">Sorted Set + Positions</text>
                    <line x1="540" y1="80" x2="595" y2="80" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowhead)" />

                    {/* Booking Service */}
                    <rect x="370" y="160" width="180" height="55" rx="10" fill="url(#serviceGrad)" stroke="#10b981" strokeWidth="2" />
                    <text x="460" y="183" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Booking Service</text>
                    <text x="460" y="200" textAnchor="middle" fill="#94a3b8" fontSize="9">Reserve + Confirm + Cancel</text>

                    {/* Arrow: Booking -> Seat Lock Manager */}
                    <line x1="460" y1="215" x2="460" y2="260" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Seat Lock Manager */}
                    <rect x="370" y="265" width="180" height="55" rx="10" fill="url(#serviceGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="460" y="288" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Seat Lock Manager</text>
                    <text x="460" y="305" textAnchor="middle" fill="#94a3b8" fontSize="9">Distributed Locks + TTL</text>

                    {/* Redis Lock Store */}
                    <rect x="620" y="265" width="130" height="55" rx="10" fill="url(#dataGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="685" y="288" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Lock Store (Redis)</text>
                    <text x="685" y="305" textAnchor="middle" fill="#94a3b8" fontSize="9">SETNX + TTL 7min</text>
                    <line x1="550" y1="292" x2="615" y2="292" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Seat Lock -> Inventory DB */}
                    <line x1="460" y1="320" x2="460" y2="365" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Inventory Database */}
                    <rect x="370" y="370" width="180" height="55" rx="10" fill="url(#dataGrad)" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="460" y="393" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Inventory DB (PostgreSQL)</text>
                    <text x="460" y="410" textAnchor="middle" fill="#94a3b8" fontSize="9">Seats + Reservations + CAS</text>

                    {/* Payment Service */}
                    <rect x="140" y="265" width="160" height="55" rx="10" fill="url(#serviceGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="220" y="288" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Payment Service</text>
                    <text x="220" y="305" textAnchor="middle" fill="#94a3b8" fontSize="9">Stripe / Adyen + Idempotency</text>
                    <line x1="370" y1="190" x2="220" y2="260" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" />

                    {/* Confirmation / E-Ticket */}
                    <rect x="140" y="370" width="160" height="55" rx="10" fill="url(#serviceGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="220" y="393" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Confirmation Service</text>
                    <text x="220" y="410" textAnchor="middle" fill="#94a3b8" fontSize="9">E-Ticket + Email + QR</text>
                    <line x1="220" y1="320" x2="220" y2="365" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Kafka Event Bus */}
                    <rect x="150" y="470" width="560" height="40" rx="8" fill="rgba(249, 115, 22, 0.1)" stroke="#f97316" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="430" y="495" textAnchor="middle" fill="#fdba74" fontSize="12" fontWeight="700">Kafka Event Bus (BookingConfirmed, SeatReleased, PaymentProcessed)</text>
                    <line x1="460" y1="425" x2="460" y2="465" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowhead)" />
                    <line x1="220" y1="425" x2="220" y2="465" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowhead)" />

                    {/* Search Service */}
                    <rect x="30" y="160" width="140" height="50" rx="10" fill="url(#serviceGrad)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="100" y="180" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Search Service</text>
                    <text x="100" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">Elasticsearch</text>

                    {/* Cache */}
                    <rect x="750" y="160" width="120" height="50" rx="10" fill="url(#dataGrad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="810" y="180" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Event Cache</text>
                    <text x="810" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis (read-through)</text>
                    <line x1="550" y1="185" x2="745" y2="185" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrowhead)" />

                    {/* Downstream Consumers */}
                    <rect x="150" y="540" width="130" height="45" rx="8" fill="url(#userGrad)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="215" y="558" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Analytics</text>
                    <text x="215" y="573" textAnchor="middle" fill="#94a3b8" fontSize="8">Click-through, revenue</text>

                    <rect x="310" y="540" width="130" height="45" rx="8" fill="url(#userGrad)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="375" y="558" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Notification Svc</text>
                    <text x="375" y="573" textAnchor="middle" fill="#94a3b8" fontSize="8">Push + Email + SMS</text>

                    <rect x="470" y="540" width="130" height="45" rx="8" fill="url(#userGrad)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="535" y="558" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Fraud Detection</text>
                    <text x="535" y="573" textAnchor="middle" fill="#94a3b8" fontSize="8">Bot + scalper checks</text>

                    <line x1="215" y1="510" x2="215" y2="535" stroke="#f97316" strokeWidth="1" markerEnd="url(#arrowhead)" />
                    <line x1="375" y1="510" x2="375" y2="535" stroke="#f97316" strokeWidth="1" markerEnd="url(#arrowhead)" />
                    <line x1="535" y1="510" x2="535" y2="535" stroke="#f97316" strokeWidth="1" markerEnd="url(#arrowhead)" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Edge Layer (API Gateway + Rate Limiter)',
                      desc: 'The first line of defense. Rate-limits per user (max 10 requests/second), enforces CAPTCHA for high-demand events, blocks known bot IP ranges. Without this, bot networks would consume all queue positions before real users. The API Gateway also handles JWT validation, SSL termination, and routes requests to the appropriate service.',
                    },
                    {
                      title: 'Queue Layer (Virtual Waiting Room)',
                      desc: 'The traffic shaping layer. Accepts WebSocket connections from up to 10M users, assigns randomized but fair queue positions, and admits users to the booking flow at a controlled rate (~5K/s). Uses Redis Sorted Sets for O(log N) position tracking. This layer is the key innovation that prevents downstream systems from being overwhelmed.',
                    },
                    {
                      title: 'Booking Layer (Booking Service + Seat Lock Manager)',
                      desc: 'The core transactional layer. Booking Service orchestrates the reservation flow: acquire lock, update inventory, initiate payment, confirm or release. Seat Lock Manager handles distributed locks via Redis with automatic TTL expiry. These two services together enforce the invariant: no seat is ever sold twice.',
                    },
                    {
                      title: 'Payment Layer (Payment Service)',
                      desc: 'Handles the financial transaction lifecycle. Communicates with Stripe/Adyen for charge authorization. Uses idempotency keys to prevent double-charging on retries. Payment confirmation triggers seat status transition from "reserved" to "sold." Payment failure triggers seat release back to "available."',
                    },
                    {
                      title: 'Data Layer (PostgreSQL + Redis + Elasticsearch)',
                      desc: 'Polyglot persistence: PostgreSQL for ACID-compliant seat inventory (the source of truth for who owns what), Redis for distributed locks and caching (high-speed ephemeral state), Elasticsearch for event discovery (full-text search, geo-queries, faceted filtering). Each store is chosen for its specific access pattern.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Decouples the booking path from downstream processing. When a booking is confirmed, a single Kafka event triggers email delivery, analytics recording, search index updates, and fraud checks — all independently. If one consumer fails, others are unaffected. Kafka\'s durability guarantees no events are lost.',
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

          {/* ============ DATABASE DESIGN ============ */}
          <section id="database">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Design
                </h2>
                <p>
                  The database design for a ticket booking system prioritizes <strong>correctness over
                  throughput</strong>. Unlike social media where eventual consistency is acceptable, a
                  double-booked seat is an unrecoverable error. The schema is designed around two
                  invariants: (1) every seat has exactly one owner at any time, and (2) state transitions
                  are atomic and auditable.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Core Schema
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Events table
CREATE TABLE events (
    event_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(500) NOT NULL,
    artist_name     VARCHAR(300),
    venue_id        UUID REFERENCES venues(venue_id),
    event_date      TIMESTAMPTZ NOT NULL,
    category        VARCHAR(50),          -- concert, sports, theater
    on_sale_date    TIMESTAMPTZ NOT NULL,  -- when tickets go on sale
    status          VARCHAR(20) DEFAULT 'upcoming',
    total_seats     INT NOT NULL,
    available_seats INT NOT NULL,          -- denormalized counter
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Venues table
CREATE TABLE venues (
    venue_id    UUID PRIMARY KEY,
    name        VARCHAR(300) NOT NULL,
    city        VARCHAR(100),
    state       VARCHAR(50),
    country     VARCHAR(50),
    capacity    INT NOT NULL,
    seat_map    JSONB           -- section/row/seat layout
);

-- Seats table (the critical inventory table)
CREATE TABLE seats (
    seat_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id        UUID NOT NULL REFERENCES events(event_id),
    section         VARCHAR(20) NOT NULL,   -- 'A', 'B', 'GA' (general admission)
    row_number      VARCHAR(10),
    seat_number     INT,
    price_cents     BIGINT NOT NULL,
    status          VARCHAR(20) NOT NULL DEFAULT 'available',
                    -- available | locked | reserved | sold
    locked_by       UUID,                   -- user_id holding the lock
    locked_until    TIMESTAMPTZ,            -- lock expiry timestamp
    reservation_id  UUID,
    version         INT DEFAULT 0,          -- for optimistic locking (CAS)
    CONSTRAINT unique_event_seat UNIQUE (event_id, section, row_number, seat_number)
);
CREATE INDEX idx_seats_event_status ON seats(event_id, status);
CREATE INDEX idx_seats_locked_until ON seats(locked_until) WHERE status = 'locked';

-- Reservations table
CREATE TABLE reservations (
    reservation_id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL,
    event_id        UUID NOT NULL,
    status          VARCHAR(20) NOT NULL DEFAULT 'pending',
                    -- pending | confirmed | expired | cancelled
    total_cents     BIGINT NOT NULL,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    expires_at      TIMESTAMPTZ NOT NULL,   -- created_at + 7 minutes
    confirmed_at    TIMESTAMPTZ
);
CREATE INDEX idx_reservations_expires ON reservations(expires_at)
    WHERE status = 'pending';

-- Reservation Items (seats in a reservation)
CREATE TABLE reservation_items (
    reservation_id  UUID REFERENCES reservations(reservation_id),
    seat_id         UUID REFERENCES seats(seat_id),
    price_cents     BIGINT NOT NULL,
    PRIMARY KEY (reservation_id, seat_id)
);

-- Tickets (confirmed purchases)
CREATE TABLE tickets (
    ticket_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reservation_id  UUID REFERENCES reservations(reservation_id),
    seat_id         UUID REFERENCES seats(seat_id),
    user_id         UUID NOT NULL,
    event_id        UUID NOT NULL,
    qr_code         VARCHAR(200) UNIQUE,
    issued_at       TIMESTAMPTZ DEFAULT NOW()
);`}</pre>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seats / Inventory</td>
                        <td><code>PostgreSQL</code></td>
                        <td>CAS updates, range queries by event + status</td>
                        <td>ACID transactions guarantee no double-booking. The UPDATE ... WHERE status = &apos;available&apos; pattern is an atomic CAS that PostgreSQL handles natively. Row-level locking prevents race conditions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reservations</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Insert, update status, query by expiry time</td>
                        <td>Reservation lifecycle (pending to confirmed to expired) requires ACID. Foreign key constraints ensure referential integrity with seats. Partial indexes on status = &apos;pending&apos; accelerate timeout scans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Locks</td>
                        <td><code>Redis</code></td>
                        <td>SETNX with TTL, atomic check-and-set</td>
                        <td>Locks are ephemeral (7-minute TTL). Redis provides sub-millisecond lock acquisition, automatic expiry, and 100K+ ops/s. Using database locks would hold connections open for 7 minutes each.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Queue Positions</td>
                        <td><code>Redis</code></td>
                        <td>Sorted set operations (ZADD, ZRANK, ZRANGE)</td>
                        <td>Queue position lookup must be O(log N) for 10M users. Redis Sorted Sets provide exactly this with ZRANK returning a user&apos;s position in microseconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Search</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search, geo-queries, faceted filtering</td>
                        <td>Multi-field searches with relevance scoring, autocomplete, and geo-distance filtering are Elasticsearch&apos;s core strengths. The search index is eventually consistent with PostgreSQL (2-5 second lag).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event Cache</td>
                        <td><code>Redis</code></td>
                        <td>Read-through cache for event details and availability counts</td>
                        <td>Event detail pages are read 1000x more than they are updated. Caching in Redis reduces PostgreSQL load by 99%. Cache invalidation on seat status changes via Kafka events.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why the Version Column (Optimistic Locking)?</strong>
                    <br />
                    The <code>version</code> column on the seats table enables <strong>optimistic concurrency
                    control</strong>. The CAS operation is:{' '}
                    <code>UPDATE seats SET status = &apos;locked&apos;, version = version + 1 WHERE seat_id = X AND
                    status = &apos;available&apos; AND version = V</code>. If two concurrent requests read version 3,
                    only one UPDATE will match (the first one increments to 4, the second finds version 4
                    instead of 3 and affects 0 rows). This is the database-level safety net even if the{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> lock layer has a failure.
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
                  The API design reflects the booking lifecycle: discover, queue, select, reserve, pay,
                  confirm. Each endpoint is versioned (<code>/api/v1/</code>) and uses JWT authentication.
                  Rate limits are enforced at the API Gateway level.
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
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/events/search</code></td>
                        <td>Search events</td>
                        <td>Routed to Elasticsearch. Supports full-text, geo, date range, and category filters. Results cached in Redis for 60s TTL.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/events/:id/seats</code></td>
                        <td>Get available seats</td>
                        <td>Returns seat map with real-time availability. Availability counts served from Redis cache, individual seat status from PostgreSQL. Supports section filtering.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/events/:id/queue</code></td>
                        <td>Join waiting room</td>
                        <td>Returns queue position and estimated wait time. Establishes WebSocket connection for real-time position updates. Includes CAPTCHA token for bot prevention.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/queue/status</code></td>
                        <td>Check queue position</td>
                        <td>Polling fallback if WebSocket disconnects. Returns current position, estimated wait, and admission token when ready.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/reservations</code></td>
                        <td>Reserve seats</td>
                        <td>Requires valid admission token from waiting room. Atomically locks selected seats. Returns reservation with 7-minute countdown. Idempotent via client-generated idempotency key.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/reservations/:id/pay</code></td>
                        <td>Submit payment</td>
                        <td>Initiates payment via Stripe/Adyen. Uses idempotency key for safe retries. Returns payment intent ID for client-side 3DS confirmation if required.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>DELETE</code></td>
                        <td><code>/api/v1/reservations/:id</code></td>
                        <td>Cancel reservation</td>
                        <td>Releases locked seats back to available. Triggers refund if payment was authorized. Idempotent — cancelling twice is a no-op.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Reservation Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "reservation": {
    "reservation_id": "res_8f3a2b1c",
    "event": {
      "event_id": "evt_taylor_eras_nyc",
      "name": "Taylor Swift | The Eras Tour",
      "venue": "MetLife Stadium",
      "date": "2026-07-15T19:00:00Z"
    },
    "seats": [
      {
        "seat_id": "seat_a7_001",
        "section": "A",
        "row": "7",
        "seat_number": 1,
        "price": "$450.00"
      },
      {
        "seat_id": "seat_a7_002",
        "section": "A",
        "row": "7",
        "seat_number": 2,
        "price": "$450.00"
      }
    ],
    "total": "$900.00",
    "status": "pending",
    "created_at": "2026-02-16T10:00:00Z",
    "expires_at": "2026-02-16T10:07:00Z",
    "seconds_remaining": 420
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why the Admission Token Pattern?</strong>
                    <br />
                    The reservation endpoint requires a valid admission token issued by the waiting room.
                    This prevents users from bypassing the queue by directly calling the API. The token is
                    a signed JWT with a short TTL (2 minutes) containing the user ID and event ID. Even if
                    a bot discovers the API endpoint, it cannot reserve seats without first passing through
                    the rate-limited waiting room with CAPTCHA verification.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INVENTORY & SEAT LOCKING ============ */}
          <section id="inventory">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Inventory Management and Seat Locking
                </h2>
                <p>
                  Seat locking is the single most critical component in a ticket booking system. It must
                  guarantee that <strong>no seat is ever sold to two people</strong>, while remaining
                  performant enough to handle thousands of concurrent lock requests. We evaluate two
                  strategies and explain why the hybrid approach wins.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Optimistic vs Pessimistic Locking
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pessimistic Locking</td>
                        <td>SELECT ... FOR UPDATE on the seat row. Holds a database lock for the entire transaction.</td>
                        <td>Simple to reason about. Guarantees correctness. No retry logic needed.</td>
                        <td>Holds DB connections open. Causes lock contention under high concurrency. Risk of deadlocks with multi-seat orders.</td>
                        <td>Low-concurrency scenarios. Small events with less than 1K concurrent users.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimistic Locking (CAS)</td>
                        <td>UPDATE seats SET status = &apos;locked&apos;, version = version + 1 WHERE seat_id = X AND version = V. Retry on failure.</td>
                        <td>No long-held locks. High throughput. No deadlock risk.</td>
                        <td>High retry rate under extreme contention (same seat). Requires client retry logic.</td>
                        <td>High-concurrency scenarios. When contention per individual seat is moderate.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Our Hybrid Approach: Redis Lock + PostgreSQL CAS
                </h3>
                <p>
                  We use a <strong>two-layer locking strategy</strong>. The first layer is a{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> distributed lock that provides
                  fast, lightweight mutual exclusion. The second layer is a{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> CAS operation that
                  provides durable, ACID-compliant state transition. Both layers must succeed for a
                  reservation to be valid.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode - Seat Reservation Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`async function reserveSeats(userId, eventId, seatIds) {
  // Step 1: Acquire Redis distributed locks for all seats
  const lockKeys = seatIds.map(id => \`lock:seat:\${id}\`);
  const lockTTL = 420; // 7 minutes in seconds

  const locks = [];
  for (const key of lockKeys) {
    // SETNX: Set if Not Exists (atomic)
    const acquired = await redis.set(key, userId, 'NX', 'EX', lockTTL);
    if (!acquired) {
      // Seat already locked by another user — release any locks we acquired
      await releaseAllLocks(locks);
      throw new SeatUnavailableError('One or more seats are no longer available');
    }
    locks.push(key);
  }

  // Step 2: PostgreSQL CAS as the durability guarantee
  const result = await db.query(\`
    UPDATE seats
    SET status = 'locked',
        locked_by = $1,
        locked_until = NOW() + INTERVAL '7 minutes',
        version = version + 1
    WHERE seat_id = ANY($2)
      AND status = 'available'
      AND event_id = $3
    RETURNING seat_id
  \`, [userId, seatIds, eventId]);

  // Step 3: Verify ALL seats were locked
  if (result.rowCount !== seatIds.length) {
    // Some seats were not available in DB — rollback
    await releaseAllLocks(locks);
    await db.query(
      "UPDATE seats SET status = 'available', locked_by = NULL WHERE locked_by = $1",
      [userId]
    );
    throw new SeatUnavailableError('Seats became unavailable');
  }

  // Step 4: Create reservation record
  const reservation = await db.query(\`
    INSERT INTO reservations (user_id, event_id, status, total_cents, expires_at)
    VALUES ($1, $2, 'pending', $3, NOW() + INTERVAL '7 minutes')
    RETURNING reservation_id, expires_at
  \`, [userId, eventId, totalPrice]);

  // Step 5: Schedule timeout for automatic release
  await kafka.publish('reservation-timeouts', {
    reservation_id: reservation.reservation_id,
    expires_at: reservation.expires_at,
    seat_ids: seatIds
  });

  return reservation;
}`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Two Layers?</strong>
                    <br />
                    <TechTooltip techId="redis">Redis</TechTooltip> is the <strong>fast path</strong>: it
                    rejects 99% of conflicting requests in under 1ms, before they ever reach the database.
                    Without Redis, every seat selection would hit PostgreSQL, causing lock contention.{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> is the <strong>safety
                    net</strong>: if Redis fails (network partition, node crash), the CAS operation in
                    PostgreSQL still prevents overbooking. Redis is ephemeral and can lose data; PostgreSQL
                    is durable and is the source of truth.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Seat State Machine
                </h3>
                <p>
                  Every seat transitions through a well-defined state machine. Illegal transitions are
                  enforced both in application code and via database constraints:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>From State</th>
                        <th>To State</th>
                        <th>Trigger</th>
                        <th>TTL / Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>available</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>locked</td>
                        <td>User selects seat (lock acquired)</td>
                        <td>7 minutes (auto-expires to available)</td>
                      </tr>
                      <tr>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>locked</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>reserved</td>
                        <td>Payment authorized</td>
                        <td>Until payment capture (max 30 minutes)</td>
                      </tr>
                      <tr>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>reserved</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>sold</td>
                        <td>Payment captured successfully</td>
                        <td>Permanent (until event date)</td>
                      </tr>
                      <tr>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>locked</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>available</td>
                        <td>Lock timeout (7 min) or user cancels</td>
                        <td>Immediate</td>
                      </tr>
                      <tr>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>reserved</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>available</td>
                        <td>Payment failed or refunded</td>
                        <td>Immediate</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Overbooking Prevention: Defense in Depth</strong>
                    <br />
                    Three independent mechanisms prevent overbooking: (1) Redis SETNX fails if the key
                    already exists, (2) PostgreSQL CAS fails if status is not &apos;available&apos;, (3)
                    a UNIQUE constraint on (event_id, section, row_number, seat_number) with status = &apos;sold&apos;
                    prevents duplicate tickets at the database level. Even if layers 1 and 2 both fail
                    simultaneously (extremely unlikely), layer 3 catches it.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ VIRTUAL WAITING ROOM ============ */}
          <section id="waiting-room">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚦</span>
                  Virtual Waiting Room and Queue Management
                </h2>
                <p>
                  The virtual waiting room is the most critical scalability component. Without it, 10M
                  users hitting the booking system directly would cause instant cascading failure. The
                  waiting room converts a <strong>thundering herd</strong> into a{' '}
                  <strong>controlled flow</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Queue Architecture
                </h3>
                <p>
                  The waiting room uses <TechTooltip techId="redis">Redis</TechTooltip> Sorted Sets
                  as the backbone. Each user receives a score (timestamp of arrival + random jitter)
                  that determines their position. The admission controller polls the queue at a fixed
                  rate and issues admission tokens to the next batch of users.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode - Waiting Room</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// User joins the queue
async function joinQueue(userId, eventId, captchaToken) {
  // Step 1: Verify CAPTCHA (bot prevention)
  const isHuman = await verifyCaptcha(captchaToken);
  if (!isHuman) throw new BotDetectedError();

  // Step 2: Check if user already in queue
  const existingPosition = await redis.zscore(\`queue:\${eventId}\`, userId);
  if (existingPosition !== null) {
    return { position: await redis.zrank(\`queue:\${eventId}\`, userId) + 1 };
  }

  // Step 3: Add to sorted set with timestamp score
  // Small random jitter prevents users who click at the exact same
  // millisecond from having deterministic ordering by userId
  const score = Date.now() + Math.random() * 100;
  await redis.zadd(\`queue:\${eventId}\`, score, userId);

  // Step 4: Return position
  const position = await redis.zrank(\`queue:\${eventId}\`, userId) + 1;
  const totalInQueue = await redis.zcard(\`queue:\${eventId}\`);
  const estimatedWaitSeconds = Math.ceil(position / ADMISSION_RATE_PER_SECOND);

  return { position, totalInQueue, estimatedWaitSeconds };
}

// Admission controller (runs continuously)
async function admissionLoop(eventId) {
  const BATCH_SIZE = 200;       // admit 200 users per tick
  const TICK_INTERVAL_MS = 40;  // tick 25 times per second = 5000 users/s

  while (eventNotSoldOut(eventId)) {
    // Pop the next batch from the front of the queue
    const userIds = await redis.zpopmin(\`queue:\${eventId}\`, BATCH_SIZE);

    for (const userId of userIds) {
      // Issue a short-lived admission token (JWT, 2-minute TTL)
      const token = signAdmissionToken({ userId, eventId, exp: now() + 120 });

      // Notify user via WebSocket that they are admitted
      await websocket.send(userId, {
        type: 'ADMITTED',
        token: token,
        message: 'It is your turn! You have 2 minutes to select seats.'
      });
    }

    await sleep(TICK_INTERVAL_MS);
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Queue Fairness Algorithms
                </h3>
                <p>
                  Fair queuing is non-trivial. Several approaches exist, each with trade-offs:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FIFO (First Come, First Served)</td>
                        <td>Users ordered strictly by arrival time. First in queue = first to buy.</td>
                        <td>Simple, intuitive, perceived as fair by users.</td>
                        <td>Incentivizes early arrival (users refresh for hours). Bots with faster connections get ahead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Randomized Lottery</td>
                        <td>All users who join within a window (e.g., first 5 minutes) are randomly shuffled.</td>
                        <td>No advantage to arriving 1ms earlier. Reduces bot incentive. Used by Ticketmaster&apos;s Verified Fan.</td>
                        <td>Users who join early may be placed behind latecomers. Can feel unfair.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Our Choice)</td>
                        <td>Lottery for users arriving in the first 2-minute window. FIFO for everyone after.</td>
                        <td>Balances fairness (lottery removes bot advantage) with intuition (FIFO after initial window).</td>
                        <td>More complex to implement. Must clearly communicate rules to users.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rate Control: Admission Throttling
                </h3>
                <p>
                  The admission rate is not fixed — it is dynamically adjusted based on downstream
                  system health:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Base rate: 5,000 users/second</strong> — determined by PostgreSQL
                    transaction throughput for seat locking (~12.5K CAS operations/s at 2.5 seats per user).
                  </li>
                  <li>
                    <strong>Backpressure signal:</strong> If the booking service&apos;s p99 latency exceeds
                    500ms, the admission controller reduces the rate by 50%. If latency drops below 200ms,
                    rate increases by 25%. This creates a feedback loop that automatically adapts to system load.
                  </li>
                  <li>
                    <strong>Circuit breaker:</strong> If the booking service returns 5xx errors for more than
                    10 seconds, admission pauses entirely. Users in the queue see &quot;We are experiencing
                    high demand, please wait.&quot; Admission resumes when errors clear.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>WebSocket vs Polling for Queue Updates</strong>
                    <br />
                    With 10M users in the queue, each polling every 2 seconds, that is 5M requests/second
                    just for queue position checks. WebSocket connections are far more efficient: the server
                    pushes updates only when positions change. However, WebSocket requires sticky sessions
                    or a pub/sub layer (Redis Pub/Sub) for multi-server deployments. We use WebSocket with
                    Redis Pub/Sub as the broadcast mechanism, falling back to SSE (Server-Sent Events) for
                    clients that cannot maintain WebSocket connections.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HIGH-CONCURRENCY BOOKING FLOW ============ */}
          <section id="booking-flow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  High-Concurrency Booking Flow
                </h2>
                <p>
                  Even with the waiting room metering traffic to ~5,000 users per second, the booking
                  flow must handle significant concurrency. Multiple users may attempt to reserve the
                  same popular seats simultaneously. Here we detail the exact flow with distributed
                  locking semantics.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  End-to-End Booking Flow with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0ms: User Admitted from Queue',
                      desc: 'User receives admission token via WebSocket. Client redirects to seat selection page. Token is a signed JWT valid for 2 minutes containing user_id, event_id, and admission_timestamp.',
                    },
                    {
                      title: 'T+5s: User Selects Seats',
                      desc: 'Client displays interactive seat map. Available seats shown in green, locked/sold seats grayed out. Seat availability is fetched from Redis cache (sub-millisecond). The map refreshes every 3 seconds via SSE to reflect real-time lock changes.',
                    },
                    {
                      title: 'T+10s: Reserve Request Sent',
                      desc: 'User clicks "Reserve These Seats." Client sends POST /api/v1/reservations with admission token, selected seat IDs, and idempotency key. The idempotency key prevents duplicate reservations if the user double-clicks or the network retries.',
                    },
                    {
                      title: 'T+11ms: Redis Lock Acquisition',
                      desc: <>Booking service attempts SETNX on each seat key in <TechTooltip techId="redis">Redis</TechTooltip>. Keys: <code>lock:seat:seat_a7_001</code>, <code>lock:seat:seat_a7_002</code>. TTL: 420 seconds (7 minutes). If ANY key already exists, the entire batch fails and all acquired locks are released (all-or-nothing semantics).</>,
                    },
                    {
                      title: 'T+15ms: PostgreSQL CAS Operation',
                      desc: <>With Redis locks held, the service performs a single <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> UPDATE: <code>UPDATE seats SET status = &apos;locked&apos; WHERE seat_id IN (...) AND status = &apos;available&apos;</code>. If the affected row count does not match the number of requested seats, the transaction rolls back and Redis locks are released.</>,
                    },
                    {
                      title: 'T+20ms: Reservation Created',
                      desc: 'A reservation record is inserted into PostgreSQL with a 7-minute expiry. The reservation ID is returned to the client along with a countdown timer. The client is now on the payment page.',
                    },
                    {
                      title: 'T+30s-5min: User Enters Payment',
                      desc: 'User enters credit card details or selects a saved payment method. The client counts down from 7 minutes. If the timer reaches zero, the reservation auto-expires and seats are released.',
                    },
                    {
                      title: 'T+5min: Payment Processed',
                      desc: <>Payment service charges the card via Stripe. On success, a <TechTooltip techId="kafka">Kafka</TechTooltip> event (PaymentConfirmed) triggers the booking service to transition seat status from &apos;locked&apos; to &apos;sold&apos; and reservation status from &apos;pending&apos; to &apos;confirmed.&apos; Tickets are generated with unique QR codes.</>,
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
                  Distributed Lock Implementation Details
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode - Redlock Algorithm (Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// For production, we use Redlock across 5 Redis instances
// to tolerate individual Redis node failures

async function acquireSeatLocks(seatIds, userId, ttlSeconds) {
  const REDIS_INSTANCES = 5;
  const QUORUM = 3; // majority
  const CLOCK_DRIFT_MS = 50;

  for (const seatId of seatIds) {
    const lockKey = \`lock:seat:\${seatId}\`;
    const lockValue = \`\${userId}:\${uuid()}\`; // unique per attempt
    let acquiredCount = 0;
    const startTime = Date.now();

    // Try to acquire lock on all 5 Redis instances
    for (const instance of redisInstances) {
      try {
        const result = await instance.set(
          lockKey, lockValue, 'NX', 'PX', ttlSeconds * 1000
        );
        if (result === 'OK') acquiredCount++;
      } catch (e) {
        // Instance unreachable — skip, rely on quorum
      }
    }

    // Check if we achieved quorum within time budget
    const elapsed = Date.now() - startTime;
    const validityTime = (ttlSeconds * 1000) - elapsed - CLOCK_DRIFT_MS;

    if (acquiredCount >= QUORUM && validityTime > 0) {
      // Lock acquired successfully
      continue;
    } else {
      // Failed — release any partial locks and abort
      await releaseAllLocks(seatIds.slice(0, seatIds.indexOf(seatId) + 1));
      throw new LockAcquisitionError(\`Failed to lock seat \${seatId}\`);
    }
  }

  return true; // All seats locked
}`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Multi-Seat Ordering: Preventing Deadlocks</strong>
                    <br />
                    When a user selects multiple seats, we must acquire locks in a consistent order
                    (sorted by seat_id) to prevent deadlocks. Without ordering: User A locks seat 1 then
                    tries seat 2; User B locks seat 2 then tries seat 1 — both wait forever. With
                    consistent ordering: both users try seat 1 first, then seat 2. One succeeds immediately,
                    the other fails and retries.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PAYMENT & RESERVATION TIMEOUT ============ */}
          <section id="payment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💳</span>
                  Payment Integration and Reservation Timeout
                </h2>
                <p>
                  The payment flow in a ticket booking system is uniquely challenging because it operates
                  under a <strong>time constraint</strong>. The user has a fixed window (7 minutes) to
                  complete payment. If the window expires, seats must be released automatically and
                  made available to other users. The system must handle payment failures, retries, and
                  edge cases gracefully.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Payment State Machine
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Description</th>
                        <th>Next States</th>
                        <th>Timeout Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>pending</td>
                        <td>Reservation created, waiting for user to submit payment</td>
                        <td>payment_initiated, expired</td>
                        <td>Auto-expires after 7 minutes. Seats released.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#3b82f6' }}>payment_initiated</td>
                        <td>Payment request sent to processor (Stripe)</td>
                        <td>payment_authorized, payment_failed, expired</td>
                        <td>If no response in 30 seconds, retry. If 7-min window expires, cancel payment and release.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#8b5cf6' }}>payment_authorized</td>
                        <td>Card charged, funds held. Awaiting capture.</td>
                        <td>confirmed, refunded</td>
                        <td>Auto-captures after 5 seconds. If capture fails, retry 3 times then refund.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>confirmed</td>
                        <td>Payment captured. Tickets issued.</td>
                        <td>refunded (manual)</td>
                        <td>Terminal state. No timeout.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>expired</td>
                        <td>7-minute window elapsed. Seats released.</td>
                        <td>None (terminal)</td>
                        <td>Terminal state. User must rejoin queue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>payment_failed</td>
                        <td>Card declined or processing error.</td>
                        <td>payment_initiated (retry), expired</td>
                        <td>User may retry with different card if time remains.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Reservation Timeout Mechanism
                </h3>
                <p>
                  Reliably releasing seats after exactly 7 minutes is critical. We use a{' '}
                  <strong>three-layer timeout strategy</strong> to ensure no seat is ever stuck in a
                  locked state:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Layer 1: Redis Key Expiry (Primary)',
                      desc: 'Each seat lock in Redis has a TTL of 420 seconds (7 minutes). When the TTL expires, the key is automatically deleted. A Redis keyspace notification (configured with notify-keyspace-events Ex) triggers a callback that initiates the seat release in PostgreSQL. This is the fastest and most reliable timeout mechanism.',
                    },
                    {
                      title: 'Layer 2: Delayed Kafka Message (Secondary)',
                      desc: 'When a reservation is created, a delayed message is published to a Kafka topic with a 7-minute delay (using Kafka\'s timestamp-based consumer offset). A consumer processes these messages and checks if the reservation is still pending. If it is, the seats are released. This handles the case where Redis keyspace notifications fail.',
                    },
                    {
                      title: 'Layer 3: Periodic Sweep Job (Safety Net)',
                      desc: 'A cron job runs every 60 seconds, querying: SELECT * FROM reservations WHERE status = \'pending\' AND expires_at < NOW(). Any found reservations are expired, and their seats are released. This is the slowest mechanism (up to 60-second delay) but is the ultimate safety net against all other layers failing.',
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
                  Idempotent Payment Processing
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode - Payment with Idempotency</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`async function processPayment(reservationId, paymentMethod, idempotencyKey) {
  // Step 1: Check idempotency — has this exact request been processed?
  const existing = await db.query(
    'SELECT * FROM payment_attempts WHERE idempotency_key = $1',
    [idempotencyKey]
  );
  if (existing) return existing.result; // Return cached result

  // Step 2: Verify reservation is still valid (not expired)
  const reservation = await db.query(
    "SELECT * FROM reservations WHERE reservation_id = $1 AND status = 'pending'",
    [reservationId]
  );
  if (!reservation) throw new ReservationExpiredError();
  if (new Date(reservation.expires_at) < new Date()) {
    await expireReservation(reservationId);
    throw new ReservationExpiredError();
  }

  // Step 3: Call payment processor with idempotency key
  const charge = await stripe.charges.create({
    amount: reservation.total_cents,
    currency: 'usd',
    source: paymentMethod,
    idempotency_key: idempotencyKey, // Stripe deduplicates on their end too
    metadata: { reservation_id: reservationId }
  });

  // Step 4: Record payment attempt (for idempotency)
  await db.query(
    'INSERT INTO payment_attempts (idempotency_key, reservation_id, result) VALUES ($1,$2,$3)',
    [idempotencyKey, reservationId, charge]
  );

  // Step 5: Transition reservation and seats to confirmed
  await db.query("BEGIN");
  await db.query(
    "UPDATE reservations SET status = 'confirmed', confirmed_at = NOW() WHERE reservation_id = $1",
    [reservationId]
  );
  await db.query(
    "UPDATE seats SET status = 'sold' WHERE reservation_id = $1",
    [reservationId]
  );
  await db.query("COMMIT");

  // Step 6: Publish confirmation event
  await kafka.publish('booking-confirmed', {
    reservation_id: reservationId,
    user_id: reservation.user_id,
    event_id: reservation.event_id
  });

  return { success: true, ticket_ids: generateTickets(reservation) };
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why 7 Minutes?</strong>
                    <br />
                    The reservation timeout is a trade-off between user experience and inventory
                    utilization. Too short (2 minutes): users cannot enter payment details, leading to
                    frustration and abandonment. Too long (30 minutes): seats are locked for extended
                    periods while users decide, creating artificial scarcity and poor inventory turnover.
                    Industry data shows that 90% of users who intend to purchase complete checkout within
                    5 minutes. The 7-minute window captures 95%+ of genuine buyers while keeping lock
                    duration manageable. Ticketmaster and similar platforms use 5-10 minute windows.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVENT DISCOVERY & SEARCH ============ */}
          <section id="search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Event Discovery and Search
                </h2>
                <p>
                  Event discovery is the read-heavy, lower-complexity component of the system. While
                  not as challenging as the booking flow, it must support rich search capabilities
                  across 500K+ events with sub-100ms latency.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Search Architecture
                </h3>
                <p>
                  We use <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> as the
                  primary search engine, with <TechTooltip techId="redis">Redis</TechTooltip> as
                  a read-through cache for popular queries. The search index is kept in sync with{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> via{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> CDC (Change Data Capture) events.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Search Feature</th>
                        <th>Implementation</th>
                        <th>Why This Approach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full-Text Search</td>
                        <td>Elasticsearch with custom analyzers (edge n-gram for autocomplete)</td>
                        <td>Typing &quot;Tay&quot; instantly suggests &quot;Taylor Swift&quot; via prefix matching on edge n-grams. PostgreSQL LIKE queries are too slow for this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geo-Search</td>
                        <td>Elasticsearch geo_distance query with venue coordinates</td>
                        <td>&quot;Events within 50 miles of me&quot; requires geo-spatial indexing. Elasticsearch has native geo_point types with efficient spatial queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Faceted Filtering</td>
                        <td>Elasticsearch aggregations (category, date range, price bucket, city)</td>
                        <td>Users filter by &quot;Concerts in NYC under $100 this weekend.&quot; Elasticsearch computes facet counts in a single query. Doing this in SQL would require multiple GROUP BY queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trending Events</td>
                        <td>Redis sorted set tracking search/click frequency, decayed hourly</td>
                        <td>Trending is a time-decayed popularity score. Redis ZINCRBY with periodic score halving provides efficient, real-time trending computation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Availability Status</td>
                        <td>Redis cache with event_id to available_seat_count mapping</td>
                        <td>Search results show &quot;Almost Sold Out!&quot; badges. Querying PostgreSQL for each result is too slow. Redis counter updated on every seat state change via Kafka.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Search Consistency Trade-off</strong>
                    <br />
                    The Elasticsearch index is eventually consistent with PostgreSQL. When a new event is
                    created, it appears in search within 2-5 seconds. This is acceptable because event
                    creation is an administrative action (not time-critical). However, availability counts
                    shown in search results may be 1-2 seconds stale — a seat shown as &quot;available&quot;
                    in search results may already be locked by the time the user clicks through. The
                    booking flow handles this gracefully by showing real-time availability on the seat map page.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FLASH SALE SCALABILITY ============ */}
          <section id="flash-sales">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Scalability for Flash Sales (The Taylor Swift Problem)
                </h2>
                <p>
                  Flash sales represent the ultimate stress test for a ticket booking system. When
                  Taylor Swift tickets go on sale, <strong>14 million users</strong> arrive within seconds,
                  competing for approximately <strong>2.4 million tickets</strong>. This is not a theoretical
                  scenario — Ticketmaster faced exactly this in November 2022 and the system collapsed. Let
                  us design a system that survives it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Timeline of a Flash Sale
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'T-24h: Pre-Registration Opens',
                      desc: 'Verified Fan program: users register interest and complete identity verification 24 hours before the sale. This spreads load, identifies bots early, and creates a pre-sorted user pool. 14M users register. System pre-provisions Redis cluster, spins up waiting room WebSocket servers, and warms caches.',
                    },
                    {
                      title: 'T-5min: Waiting Room Opens',
                      desc: 'Users begin joining the virtual waiting room. The 2-minute lottery window opens. WebSocket servers accept 10M+ connections. Redis Sorted Set begins filling. Each connection consumes ~5KB of server memory. At 10M connections, that is ~50GB — distributed across 100 WebSocket servers (500MB each).',
                    },
                    {
                      title: 'T+0: Sale Begins',
                      desc: 'Lottery window closes. Users in the first 2-minute window are randomly shuffled. FIFO ordering begins for latecomers. The admission controller starts releasing users at 5,000/s. First users see the seat map within 1 second of sale start.',
                    },
                    {
                      title: 'T+0 to T+8min: Peak Booking Phase',
                      desc: 'At 5K users/s, after 8 minutes, 2.4M users have been admitted. Average 2 seats per order means ~1.2M orders with ~2.4M seats locked or sold. The PostgreSQL cluster handles ~12.5K CAS operations/s. Redis processes ~25K lock operations/s. Both well within capacity.',
                    },
                    {
                      title: 'T+8min: Sold Out (Best Case)',
                      desc: 'All 2.4M seats are sold. Remaining 11.6M users in the queue are notified: "This event is sold out. You have been placed on the waitlist." Waitlisted users are notified if seats become available from expired reservations or cancellations.',
                    },
                    {
                      title: 'T+8 to T+15min: Reservation Expiry Wave',
                      desc: 'Users who locked seats but abandoned checkout begin timing out (7-minute window). At ~50% abandonment, ~600K seats are released back to available. Waitlisted users are admitted in order to claim released seats. This cycle continues until all seats are genuinely sold.',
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
                  Infrastructure Scaling Strategy
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🚀',
                      title: 'Pre-Provisioned Capacity',
                      desc: <>We do NOT rely on auto-scaling for flash sales — it is too slow (2-5 minutes to spin up instances). Instead, we pre-provision infrastructure 1 hour before the sale: 100 WebSocket servers, 20 booking service instances, 50-node <TechTooltip techId="redis">Redis</TechTooltip> cluster, and <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> read replicas. After the sale, instances are scaled back down.</>,
                    },
                    {
                      icon: '🛡️',
                      title: 'Bot Mitigation',
                      desc: 'Multi-layer bot defense: CAPTCHA on queue entry, device fingerprinting, behavioral analysis (human click patterns vs bot patterns), IP rate limiting (max 3 accounts per IP), and Verified Fan identity verification. Detected bots are silently placed in a shadow queue that never admits them.',
                    },
                    {
                      icon: '📊',
                      title: 'Real-Time Monitoring',
                      desc: <><TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics with <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards showing: queue depth, admission rate, booking TPS, payment success rate, Redis lock hit/miss ratio, PostgreSQL transaction latency, and WebSocket connection count. Alert thresholds trigger automated responses (reduce admission rate, pause queue).</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Graceful Degradation',
                      desc: 'If the booking service becomes overloaded, the system degrades gracefully in order: (1) reduce admission rate, (2) disable seat map animations, (3) switch to simplified seat selection (section-only, no specific seats), (4) pause queue entirely with "please wait" message. At no point does the system return 500 errors to users.',
                    },
                    {
                      icon: '🌐',
                      title: 'CDN for Static Assets',
                      desc: 'Event pages, venue maps, artist images, and JavaScript bundles are served from CDN edge locations. During a flash sale, the CDN absorbs 99% of bandwidth. Only API calls (search, queue, booking) hit our servers. Without CDN, 10M users loading a 2MB page would require 20TB of bandwidth in 30 seconds.',
                    },
                    {
                      icon: '⚖️',
                      title: 'Database Read Replicas',
                      desc: <>Seat availability queries (read-heavy) go to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> read replicas. Only lock acquisition and state transitions (writes) go to the primary. This separates read and write workloads. With 5 read replicas, read capacity is 6x a single instance. Replication lag of less than 100ms is acceptable for availability displays.</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 24 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>What Went Wrong at Ticketmaster (November 2022)?</strong>
                    <br />
                    Ticketmaster&apos;s failure during the Taylor Swift Eras Tour sale was caused by multiple
                    compounding issues: (1) 3.5 billion system requests — 4x their previous record — overwhelmed
                    the waiting room infrastructure itself, (2) the Verified Fan pre-registration system
                    admitted too many users simultaneously, creating a thundering herd on the booking
                    backend, (3) bot traffic consumed a significant portion of capacity. Our design
                    addresses each: pre-provisioned infrastructure handles 4x peaks, the admission
                    controller enforces strict rate limits with backpressure, and multi-layer bot
                    detection filters malicious traffic before it reaches the queue.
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
                  bottlenecks specific to a ticket booking system and how we address each.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Connection Exhaustion</td>
                        <td>Each reservation holds a DB connection during the CAS transaction. At 5K/s with 20ms per transaction, pool fills up.</td>
                        <td>PgBouncer connection pooling. Keep CAS transactions under 5ms. Separate connection pools for reads vs writes.</td>
                        <td>&quot;Too many connections&quot; errors. All booking attempts fail. Cascading failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Pressure</td>
                        <td>10M users in the queue sorted set + 50K seat locks + event caches approach memory limits.</td>
                        <td>50-node Redis cluster with 128GB each = 6.4TB total. Queue entries are small (user_id + score = ~40 bytes). 10M entries = ~400MB. Well within capacity.</td>
                        <td>Redis eviction drops queue entries. Users lose their place in line. Major PR disaster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Server Overload</td>
                        <td>10M concurrent WebSocket connections consume ~50GB of memory across servers.</td>
                        <td>100 WebSocket servers with 100K connections each. Use lightweight event-loop frameworks (Node.js, Go) that handle 100K+ concurrent connections per process.</td>
                        <td>Users cannot join the queue. Drop new connections with a static &quot;queue is full&quot; page served from CDN.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Seat Contention</td>
                        <td>Front-row seats are attempted by thousands of users simultaneously. Redis SETNX fails for all but one.</td>
                        <td>Expected behavior — 99.9% of attempts fail, but SETNX is O(1) and returns immediately. The failed users see &quot;seat unavailable&quot; and can pick another seat. No retry storm.</td>
                        <td>Not a real bottleneck due to SETNX efficiency, but poor UX if seat map does not update in real time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale Seat Map</td>
                        <td>Users see seats as available that were locked 1 second ago. They click and get &quot;unavailable&quot; — frustrating UX.</td>
                        <td>Real-time seat map updates via SSE (Server-Sent Events). When a seat is locked, a Redis Pub/Sub message triggers SSE push to all users viewing that section. Updates in under 200ms.</td>
                        <td>Users waste their limited time clicking on already-taken seats. Higher abandonment rate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Processor Rate Limits</td>
                        <td>Stripe has rate limits (~10K requests/s). During peak, we may exceed this.</td>
                        <td>Use multiple payment processor accounts (load-balanced). Implement client-side retry with exponential backoff. Queue payment requests and process at sustainable rate.</td>
                        <td>Payment failures spike. Users see &quot;payment error&quot; despite valid cards. Revenue loss.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the Taylor Swift scenario demonstrates you understand real-world
                    failure modes. Say: &quot;The biggest risk is the waiting room itself being overwhelmed
                    by connection volume. Here is how I would mitigate it with pre-provisioned infrastructure
                    and tiered admission...&quot; This signals senior-level thinking.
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
                  making the &quot;right&quot; choice — it is being able to <strong>articulate what you
                  are giving up and why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Strong consistency for booking</td>
                        <td>Zero overbooking. Every seat has exactly one owner.</td>
                        <td>Lower throughput vs eventual consistency. Cannot use Cassandra for seat inventory.</td>
                        <td>A double-booked seat is an unrecoverable error — someone must be turned away from a sold-out concert. The reputational and legal costs far outweigh the throughput penalty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Virtual waiting room</td>
                        <td>System survives 10M+ concurrent users. Controlled, predictable load on backend.</td>
                        <td>Users wait in a queue (poor UX). Queue management is a complex distributed system itself.</td>
                        <td>Without it, the system crashes and nobody gets tickets. A controlled wait is better than a crashed website. Users accept queues for high-demand events (it is expected behavior).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis + PostgreSQL dual locking</td>
                        <td>Fast lock acquisition (Redis) with durable correctness guarantee (PostgreSQL).</td>
                        <td>Implementation complexity. Two systems to maintain. Potential inconsistency if Redis and PostgreSQL disagree.</td>
                        <td>Redis alone is not durable (data loss on crash). PostgreSQL alone is too slow under high contention. The dual approach gives us both speed and safety. PostgreSQL is always the source of truth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7-minute reservation timeout</td>
                        <td>Seats are not locked indefinitely by abandoned carts. Good inventory turnover.</td>
                        <td>Users with slow internet or payment issues may lose their seats. Frustrating UX for legitimate buyers.</td>
                        <td>At 50% abandonment, a 30-minute timeout would lock ~1.2M seats for 30 minutes. With only 2.4M total seats, half the inventory would be inaccessible. 7 minutes balances buyer time with inventory efficiency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lottery-based queue for first 2 minutes</td>
                        <td>Reduces bot advantage. Users do not need to click the exact millisecond sales open.</td>
                        <td>A user who arrived 30 seconds early might be placed behind someone who arrived 90 seconds later. Feels unfair.</td>
                        <td>Without the lottery, bots with sub-millisecond response times dominate the front of the queue. The lottery makes speed irrelevant within the window, leveling the playing field for humans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-provisioned (not auto-scaled) infrastructure</td>
                        <td>System is ready before the traffic spike hits. No cold-start delays.</td>
                        <td>Higher cost — we pay for 100 servers for 2 hours even though 95% of the time we need only 5.</td>
                        <td>Auto-scaling takes 2-5 minutes to provision new instances. A flash sale reaches peak load in 30 seconds. By the time auto-scaling kicks in, the system has already crashed. Pre-provisioning is the only reliable approach.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The ticket booking system is a <strong>CP system</strong> (Consistency + Partition
                    Tolerance) for the booking path. During a network partition, we choose to reject
                    bookings rather than risk overbooking. If the PostgreSQL primary is unreachable,
                    booking attempts fail with &quot;temporarily unavailable — please retry.&quot; Users
                    in the queue retain their position and are admitted once the partition heals.
                    <br /><br />
                    However, the search and discovery layer is an <strong>AP system</strong> — event
                    search continues to work even during partition, serving potentially stale data.
                    This is acceptable because showing a slightly outdated event list is far better
                    than showing nothing.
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
                  <li><span>1.</span>&quot;Designing Data-Intensive Applications&quot; by Martin Kleppmann (O&apos;Reilly) — Chapters 7-9 on transactions, consistency, and distributed systems</li>
                  <li><span>2.</span>&quot;System Design Interview Vol. 2&quot; by Alex Xu — Chapter on designing a ticket booking system</li>
                  <li><span>3.</span>&quot;Ticketmaster Technology Blog: How We Handle Scale&quot; — Engineering insights on handling high-demand events</li>
                  <li><span>4.</span>&quot;The Redlock Algorithm&quot; by Salvatore Sanfilippo (Redis creator) — Distributed locking with Redis</li>
                  <li><span>5.</span>&quot;How Ticketmaster Failed Taylor Swift Fans&quot; — Post-mortem analysis of the November 2022 incident</li>
                  <li><span>6.</span>&quot;Virtual Waiting Rooms: A Pattern for Flash Sales&quot; — Queue-it and Cloudflare Waiting Room documentation</li>
                  <li><span>7.</span>&quot;Optimistic Concurrency Control&quot; — Kung and Robinson, 1981 (the original paper on OCC)</li>
                  <li><span>8.</span>&quot;Dynamo: Amazon&apos;s Highly Available Key-value Store&quot; — Consistency and availability trade-offs</li>
                  <li><span>9.</span>&quot;Building Microservices&quot; by Sam Newman (O&apos;Reilly) — Service decomposition and distributed transactions</li>
                  <li><span>10.</span>&quot;The Art of Scalability&quot; by Martin Abbott and Michael Fisher — Scale Cube and capacity planning</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'nginx', name: 'Nginx', icon: '⚖️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default TicketBookingSystem;
