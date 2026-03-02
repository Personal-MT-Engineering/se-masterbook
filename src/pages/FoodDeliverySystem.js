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
  { id: 'marketplace', label: 'Three-Sided Marketplace' },
  { id: 'restaurant-management', label: 'Restaurant & Menu Management' },
  { id: 'dispatch', label: 'Order Dispatch & Assignment' },
  { id: 'tracking', label: 'Real-Time Delivery Tracking' },
  { id: 'surge-pricing', label: 'Surge Pricing & Demand Prediction' },
  { id: 'kitchen-display', label: 'Kitchen Display System' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'dataflow', label: 'Data Flow' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function FoodDeliverySystem() {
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
            <h1 className="problem-detail__title">Design a Food Delivery System (like DoorDash)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 DoorDash, Uber Eats, Grubhub, Instacart, Deliveroo</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Database</span>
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
                    <span className="summary-box__item-value">Design a scalable three-sided marketplace for food ordering, preparation, and delivery</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">25M+ daily orders, 500K+ restaurants, 5M+ dashers, peak 50K orders/min</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Real-time dispatch optimization, ETA prediction, surge pricing, three-sided matching</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, PostgreSQL, Redis, Kafka, Elasticsearch, Flink, gRPC</span>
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
                  A food delivery system like DoorDash is a <strong>three-sided marketplace</strong> that connects
                  customers who want food, restaurants that prepare it, and dashers (delivery drivers) who transport
                  it. Unlike two-sided marketplaces like Uber (rider and driver), food delivery introduces a third
                  party — the restaurant — whose preparation time, menu availability, and kitchen capacity must be
                  coordinated in real-time with dispatch and delivery logistics.
                </p>
                <p>
                  DoorDash processes over <strong>25 million orders per day</strong> across more than{' '}
                  <strong>500,000 merchant partners</strong> in 27 countries. During peak hours (Friday dinner,
                  Super Bowl Sunday), the system handles upwards of <strong>50,000 orders per minute</strong> with
                  an average delivery time target of <strong>35 minutes or less</strong>. The system must
                  simultaneously optimize for customer satisfaction (fast delivery, accurate ETA), restaurant
                  efficiency (batched orders, manageable pacing), and dasher earnings (minimal idle time, efficient
                  routes).
                </p>
                <p>
                  Designing a food delivery system is one of the most challenging system design interview questions
                  at top tech companies. It tests your ability to model a complex multi-party workflow, design
                  real-time dispatch algorithms, handle geographic search at scale, and reason about the interplay
                  between pricing, supply, and demand dynamics.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Food delivery is fundamentally different from ride-sharing. In ride-sharing, the driver IS the
                    product — they pick you up and drive you. In food delivery, there is a third party (the restaurant)
                    with its own preparation pipeline. The key insight is that dispatch must account for food prep time:
                    you want the dasher to arrive at the restaurant exactly when the food is ready, not 15 minutes early
                    (dasher waits, loses earnings) or 15 minutes late (food gets cold, customer unhappy).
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
                  system actually do?</strong> Strip away the brand name and reduce it to fundamental
                  operations. A food delivery system, at its core, orchestrates three concurrent workflows:
                </p>
                <ul className="inline-list">
                  <li><strong>Order placement:</strong> A customer browses restaurants, selects items, and places an order with payment.</li>
                  <li><strong>Kitchen orchestration:</strong> The restaurant receives the order, prepares the food, and signals when it is ready for pickup.</li>
                  <li><strong>Dispatch and delivery:</strong> The system matches an available dasher to the order, routes them to the restaurant, then to the customer, tracking location in real-time.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>temporal coupling problem</strong>. Unlike an e-commerce
                  system where you can ship a package whenever, food delivery has hard timing constraints: the food
                  must be picked up within minutes of being ready, the dasher must arrive at the customer while the
                  food is still warm, and the entire pipeline must complete in under 45 minutes. This single
                  observation drives the architecture toward real-time event processing and predictive dispatch.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you say "the core challenge is temporal coordination between three
                    independent parties with different latencies," they immediately know you understand the problem
                    deeply. Most candidates jump straight to "I need a database for orders" — that is necessary but
                    not the hard part.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dispatch and Dasher Matching</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must match orders to dashers in real-time considering location, current deliveries, restaurant prep time, traffic, and dasher preferences. This is a variant of the assignment problem (NP-hard) that must be solved within seconds at 50K orders/min.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA Prediction</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must predict total delivery time (prep + pickup travel + dropoff travel) within 5 minutes accuracy. Depends on restaurant speed (varies by order complexity), traffic (varies by time), and dasher behavior — all stochastic variables.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Surge Pricing and Demand Balancing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must dynamically price delivery fees based on real-time supply (available dashers) and demand (incoming orders) per geographic zone, updating every 2-5 minutes without causing price whiplash.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Location Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>5M+ dashers sending GPS updates every 4 seconds = 1.25M updates/second. Must be stored, indexed geospatially, and streamed to customers viewing their delivery map.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restaurant Search and Discovery</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Geo-filtered, ranked search across 500K+ restaurants with filters for cuisine, rating, delivery time, price, and current availability. Solved with Elasticsearch and geohashing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Processing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Stripe/Adyen handles card processing. The challenge is split payments (customer pays, restaurant gets share, dasher gets share, platform takes commission) but that is an accounting problem, not a scaling problem.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Dispatch optimization is the hardest problem. This is where 50% of our
                  design effort should go. An interviewer will spend most of the time probing your dispatch and matching logic,
                  because getting this wrong means either dashers wait idle (cost) or customers wait too long (churn).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We do not pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~17K orders/second at peak</strong> — Each order triggers 10+ downstream events
                    (payment capture, restaurant notification, dasher dispatch, ETA calculation, tracking init).
                    That is 170K events/second through the pipeline. A synchronous request-response architecture
                    would collapse under this load.
                  </li>
                  <li>
                    <strong>1.25M GPS updates/second</strong> — 5M active dashers each sending location every 4
                    seconds. This cannot go through REST APIs — the overhead per request would consume all bandwidth.
                    We need a lightweight protocol (WebSocket or gRPC streaming) and a time-series or geospatial store.
                  </li>
                  <li>
                    <strong>Sub-second dispatch decisions</strong> — When an order comes in, the dispatch engine must
                    evaluate thousands of nearby dashers, predict travel times, consider current assignments, and
                    assign within 1-2 seconds. This rules out batch processing — we need a real-time scoring engine
                    with pre-indexed geospatial data.
                  </li>
                  <li>
                    <strong>Geographic locality</strong> — Unlike Instagram where any server can serve any user,
                    food delivery is inherently local. An order in San Francisco only involves SF restaurants and
                    SF dashers. This means we can shard by geographic region, but it also means certain regions
                    (Manhattan at dinner time) create extreme hotspots.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use Kafka instead
                    of a simple message queue because we need multiple consumers processing the same order event
                    independently (dispatch, notifications, analytics, ETA updates). A simple queue delivers each
                    message to only one consumer. Kafka's consumer group model lets each downstream service consume
                    the full event stream independently. The constraint forced the choice.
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
                        <td>The dispatch engine needs sub-second latency with in-memory geospatial indexes. The payment service needs ACID transactions. The tracking service needs to handle 1.25M writes/sec. These have fundamentally incompatible scaling profiles — coupling them would mean the payment service's latency spike delays dispatch decisions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolith, but SOA's shared database pattern is incompatible with our needs. The dispatch engine needs Redis with geospatial indexes; the order service needs PostgreSQL with ACID. Different data stores per service are required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each service owns its data, scales independently, and communicates via events. The order lifecycle (placed, confirmed, preparing, ready, picked_up, delivered) maps naturally to an event-driven state machine. Kafka provides the event backbone.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> Event-driven microservices are chosen because an order's lifecycle spans
                  multiple services over 30-45 minutes. No single service owns the entire flow. Events (OrderPlaced,
                  FoodReady, DasherAssigned, DeliveryComplete) drive state transitions across services without tight
                  coupling. If the notification service goes down, dispatch still works. If the analytics pipeline lags,
                  customers are unaffected.
                </p>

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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. The three-sided marketplace means three client applications (customer app, restaurant tablet, dasher app) all interacting with shared backend services.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the dispatch engine. Design the dasher matching algorithm, batching strategy, and real-time scoring model. This is where you prove depth and where interviewers probe hardest.',
                    },
                    {
                      title: 'Database Schema and Access Patterns',
                      desc: 'Define the data model based on how data is queried. Orders are looked up by customer, by restaurant, and by dasher — three different access patterns requiring different indexes or denormalization.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define contracts for three different clients: customer-facing REST APIs, restaurant-facing APIs with WebSocket for real-time order notifications, and dasher-facing APIs with gRPC for high-frequency location streaming.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can our Redis cluster handle 1.25M geospatial writes/sec? Does our Kafka cluster handle 170K events/sec? Does the dispatch engine evaluate 1000 dashers per order within 100ms? Numbers catch wishful thinking.',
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
                    Many candidates treat food delivery as "Uber but with restaurants." This misses the fundamental
                    difference: in ride-sharing, dispatch happens once (match rider to driver). In food delivery,
                    dispatch must account for a third variable — restaurant preparation time — which is stochastic
                    and varies from 5 minutes (coffee) to 45 minutes (custom pizza). The dispatch engine must predict
                    this and time the dasher's arrival accordingly.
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
                      <li>Customers can browse nearby restaurants with geospatial search</li>
                      <li>Customers can view menus, customize items, and place orders</li>
                      <li>Restaurants receive orders in real-time and manage preparation status</li>
                      <li>System dispatches and matches dashers to orders automatically</li>
                      <li>Real-time GPS tracking of dasher from restaurant to customer</li>
                      <li>Dynamic pricing with surge multipliers based on supply and demand</li>
                      <li>ETA prediction for order preparation, pickup, and delivery</li>
                      <li>Support for order batching (one dasher picks up multiple orders)</li>
                      <li>Rating and review system for restaurants and dashers</li>
                      <li>Payment processing with split settlements (restaurant, dasher, platform)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.95% uptime — downtime = lost revenue for all three parties)</li>
                      <li>Low-latency dispatch (assign dasher within 2 seconds of order confirmation)</li>
                      <li>ETA accuracy within 5 minutes (p90) of actual delivery time</li>
                      <li>Handle 50K+ orders per minute during peak hours</li>
                      <li>Support 1.25M GPS updates per second from active dashers</li>
                      <li>Surge pricing updates every 2-5 minutes per geographic zone</li>
                      <li>Order status updates delivered to customer within 1 second</li>
                      <li>Payment consistency — no double charges, no missed payouts</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Assign dasher within 2 seconds"</strong> — This constraint eliminates batch-based dispatch
                    approaches (collect orders for 30 seconds, then optimize). We need a streaming dispatch engine that
                    evaluates and assigns in near-real-time. However, DoorDash actually uses a hybrid: individual orders
                    are assigned immediately, but the system continuously re-evaluates and may reassign if a better match
                    appears within a short window.
                    <br /><br />
                    <strong>"99.95% availability"</strong> — This means at most 4.38 hours of downtime per year. Every
                    minute of downtime means thousands of orders lost, restaurants with food going cold, and dashers
                    sitting idle. Unlike a social media platform where downtime is annoying, delivery downtime has
                    immediate financial impact on three parties simultaneously.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core order-to-delivery pipeline: restaurant discovery, order
                    placement, dispatch, tracking, and delivery. We will not cover grocery delivery (different
                    fulfillment model), catering (advance scheduling), or the merchant onboarding portal in detail,
                    but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">25M</div>
                    <div className="estimation-card__label">Daily Orders</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K/min</div>
                    <div className="estimation-card__label">Peak Orders</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1.25M/s</div>
                    <div className="estimation-card__label">GPS Updates</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~35 min</div>
                    <div className="estimation-card__label">Avg Delivery Time</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Order QPS</td>
                        <td>25M / 86,400s</td>
                        <td><code>~290</code></td>
                        <td>Manageable for app servers — but each order triggers 10+ downstream events.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Order QPS</td>
                        <td>50K/min / 60s</td>
                        <td><code>~833</code></td>
                        <td>5x average. 80% of orders happen during 4-hour lunch and dinner windows. Auto-scaling mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Events per Second (Peak)</td>
                        <td>833 orders x 12 events/order</td>
                        <td><code>~10,000</code></td>
                        <td>Kafka must handle 10K+ events/sec sustained. A single Kafka broker handles ~100K msg/sec — manageable with a small cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPS Updates/sec</td>
                        <td>5M dashers x 1 update / 4 sec</td>
                        <td><code>~1,250,000</code></td>
                        <td>REST is too heavyweight. Need gRPC streaming or UDP. Redis GEOADD handles 100K ops/sec per node — need 13+ Redis nodes for geo alone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Active Orders</td>
                        <td>833/sec x 35 min avg x 60</td>
                        <td><code>~1.75M</code></td>
                        <td>1.75M orders in-flight at peak. Each tracked with status, ETA, dasher location. Must fit in memory for real-time queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dispatch Evaluations/sec</td>
                        <td>833 orders x 500 candidate dashers</td>
                        <td><code>~416,000</code></td>
                        <td>Dispatch engine evaluates 416K dasher-order pairs per second. Each evaluation involves geo-distance, ETA, current load. Must be sub-millisecond per evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Storage (Orders)</td>
                        <td>25M orders x 5KB avg</td>
                        <td><code>~125 GB/day</code></td>
                        <td>Modest compared to media platforms. PostgreSQL with partitioning handles this. Archive after 90 days to cold storage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Compute-Heavy, Not Storage-Heavy</strong>
                    Unlike Instagram (storage-heavy: 200TB/day of media), food delivery is <strong>compute-heavy</strong>.
                    The challenge is not storing data — it is processing it in real-time. Dispatch optimization, ETA
                    prediction, surge pricing calculation, and route planning all require significant CPU/GPU compute
                    within tight latency budgets. This drives the architecture toward in-memory computation with
                    pre-indexed geospatial data rather than disk-based storage systems.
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
                      title: 'Why an API Gateway with Geographic Routing?',
                      desc: 'Constraint: Three different client types (customer app, restaurant tablet, dasher app) with different auth models, rate limits, and payload formats. The API Gateway centralizes auth, applies per-client rate limits (dashers send GPS every 4s — that is not abuse, but a customer sending 100 order requests/sec is). Geographic routing sends requests to the nearest regional backend because food delivery is inherently local — an SF order never needs to talk to the NYC data center.',
                    },
                    {
                      title: 'Why a Dedicated Dispatch Engine (not part of Order Service)?',
                      desc: 'Constraint: Dispatch requires sub-second latency with in-memory geospatial indexes, ML-based scoring, and continuous re-optimization. The Order Service handles CRUD operations on orders — it needs ACID transactions and PostgreSQL. Coupling dispatch into the Order Service would mean a surge in order creation slows down dispatch decisions, which delays dasher assignment, which makes food cold. Independent scaling: Order Service scales to handle write throughput; Dispatch Engine scales for compute-intensive matching.',
                    },
                    {
                      title: 'Why Kafka as the Event Backbone?',
                      desc: 'Constraint: An order lifecycle produces 12+ events consumed by 8+ downstream services independently. OrderPlaced triggers: payment capture, restaurant notification, dispatch initiation, ETA computation, analytics logging, fraud check, surge pricing update, and customer confirmation. If any consumer fails, others must be unaffected. Kafka\'s consumer group model provides exactly this: each service has its own consumer group processing the full event stream. If the analytics pipeline crashes, dispatch is completely unaffected.',
                    },
                    {
                      title: 'Why Redis for Geospatial Indexing (not PostGIS)?',
                      desc: 'Constraint: 1.25M GPS updates/sec with sub-millisecond geospatial queries. PostGIS (PostgreSQL extension) handles geospatial queries well but writes to disk — at 1.25M writes/sec, disk I/O becomes the bottleneck. Redis GEOADD/GEOSEARCH operates entirely in memory with O(log(N)) complexity. A single Redis node handles ~100K geospatial ops/sec. With 13+ nodes, we handle the full GPS update load with headroom for queries.',
                    },
                    {
                      title: 'Why PostgreSQL for Orders (not Cassandra)?',
                      desc: 'Constraint: Orders involve financial transactions requiring ACID guarantees. An order state must transition atomically (e.g., "confirmed" to "preparing" with payment captured). Double-charging a customer or paying a dasher twice is unacceptable. Cassandra offers eventual consistency — a read might return stale state, leading to duplicate dispatch. PostgreSQL with row-level locking ensures exactly-once state transitions. The write throughput (833 QPS peak) is well within PostgreSQL\'s capacity with sharding by geographic region.',
                    },
                    {
                      title: 'Why Elasticsearch for Restaurant Discovery?',
                      desc: 'Constraint: "Show me Thai restaurants near me, open now, with 4+ stars, delivering in under 30 min, under $20." This query combines geospatial filtering, text search, boolean filters, and custom scoring — all in one request. PostgreSQL can do each of these individually but combining them efficiently (geo + text + filters + custom ranking) in a single query is exactly what Elasticsearch was built for. It also supports autocomplete and fuzzy matching for restaurant name search.',
                    },
                    {
                      title: 'Why Apache Flink for Real-Time Analytics?',
                      desc: 'Constraint: Surge pricing must update every 2-5 minutes based on real-time order volume and dasher supply per geographic zone. This is a streaming aggregation problem — count orders and available dashers per geohash zone in a sliding window. Batch processing (run a query every 5 minutes) introduces up to 5 minutes of staleness. Flink processes the Kafka event stream continuously, maintaining running counts per zone with exactly-once semantics. When the order/dasher ratio exceeds a threshold, it emits a surge pricing event.',
                    },
                    {
                      title: 'Why gRPC for Dasher Communication (not REST)?',
                      desc: 'Constraint: Dashers send GPS coordinates every 4 seconds and receive dispatch assignments, navigation updates, and order status changes in real-time. REST requires a new TCP connection per request (or keep-alive with polling). gRPC uses HTTP/2 multiplexing: a single persistent connection carries bidirectional streams. The dasher streams location upstream while receiving dispatches downstream — all on one connection. Binary protobuf encoding reduces payload size by 60% compared to JSON, critical on mobile networks.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Redis." We started
                    with constraints (latency, throughput, consistency) and derived the technology choices.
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
                  follows an event-driven microservices architecture with three client entry points. Each
                  layer has a specific responsibility, and the order lifecycle flows through services via events.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 820" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(148,163,184,0.1)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="18" fontWeight="700">Food Delivery System — High-Level Architecture</text>

                    {/* Client Layer */}
                    <rect x="30" y="60" width="1040" height="70" rx="10" fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.3)" strokeWidth="1" />
                    <text x="55" y="82" fill="#60a5fa" fontSize="11" fontWeight="600">CLIENT LAYER</text>
                    <rect x="60" y="92" width="160" height="30" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="140" y="112" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Customer App</text>
                    <rect x="260" y="92" width="160" height="30" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="340" y="112" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Restaurant Tablet</text>
                    <rect x="460" y="92" width="160" height="30" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="540" y="112" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Dasher App</text>
                    <rect x="680" y="92" width="160" height="30" rx="6" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.4)" strokeWidth="1" />
                    <text x="760" y="112" textAnchor="middle" fill="#93c5fd" fontSize="12">Web Dashboard</text>

                    {/* Arrows from clients to gateway */}
                    <line x1="140" y1="122" x2="400" y2="160" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="340" y1="122" x2="440" y2="160" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
                    <line x1="540" y1="122" x2="550" y2="160" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Edge Layer */}
                    <rect x="30" y="150" width="1040" height="60" rx="10" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.25)" strokeWidth="1" />
                    <text x="55" y="172" fill="#34d399" fontSize="11" fontWeight="600">EDGE LAYER</text>
                    <rect x="280" y="170" width="180" height="30" rx="6" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1" />
                    <text x="370" y="190" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Load Balancer</text>
                    <rect x="500" y="170" width="180" height="30" rx="6" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1" />
                    <text x="590" y="190" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">API Gateway</text>
                    <rect x="720" y="170" width="140" height="30" rx="6" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.4)" strokeWidth="1" />
                    <text x="790" y="190" textAnchor="middle" fill="#6ee7b7" fontSize="12">Rate Limiter</text>

                    {/* Arrow from edge to services */}
                    <line x1="550" y1="200" x2="550" y2="230" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreen)" />

                    {/* Service Layer */}
                    <rect x="30" y="225" width="1040" height="200" rx="10" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.2)" strokeWidth="1" />
                    <text x="55" y="247" fill="#fbbf24" fontSize="11" fontWeight="600">SERVICE LAYER</text>

                    {/* Row 1 of services */}
                    <rect x="60" y="258" width="145" height="45" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.2" />
                    <text x="132" y="278" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Order Service</text>
                    <text x="132" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">CRUD, State Machine</text>

                    <rect x="225" y="258" width="145" height="45" rx="8" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.2" />
                    <text x="297" y="278" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Dispatch Engine</text>
                    <text x="297" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">Matching, Batching</text>

                    <rect x="390" y="258" width="145" height="45" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeWidth="1.2" />
                    <text x="462" y="278" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Restaurant Service</text>
                    <text x="462" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">Menu, Availability</text>

                    <rect x="555" y="258" width="145" height="45" rx="8" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1.2" />
                    <text x="627" y="278" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tracking Service</text>
                    <text x="627" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">GPS, ETA, Routing</text>

                    <rect x="720" y="258" width="145" height="45" rx="8" fill="rgba(34,197,94,0.12)" stroke="#22c55e" strokeWidth="1.2" />
                    <text x="792" y="278" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">Payment Service</text>
                    <text x="792" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">Charge, Split, Refund</text>

                    <rect x="885" y="258" width="145" height="45" rx="8" fill="rgba(236,72,153,0.12)" stroke="#ec4899" strokeWidth="1.2" />
                    <text x="957" y="278" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Pricing Service</text>
                    <text x="957" y="293" textAnchor="middle" fill="#a3a3a3" fontSize="9">Surge, Fees, Promos</text>

                    {/* Row 2 of services */}
                    <rect x="60" y="320" width="145" height="45" rx="8" fill="rgba(6,182,212,0.12)" stroke="#06b6d4" strokeWidth="1.2" />
                    <text x="132" y="340" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Search Service</text>
                    <text x="132" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">Discovery, Ranking</text>

                    <rect x="225" y="320" width="145" height="45" rx="8" fill="rgba(251,146,60,0.12)" stroke="#fb923c" strokeWidth="1.2" />
                    <text x="297" y="340" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="600">Notification Service</text>
                    <text x="297" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">Push, SMS, Email</text>

                    <rect x="390" y="320" width="145" height="45" rx="8" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" strokeWidth="1.2" />
                    <text x="462" y="340" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">ETA Service</text>
                    <text x="462" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">ML Prediction Model</text>

                    <rect x="555" y="320" width="145" height="45" rx="8" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" strokeWidth="1.2" />
                    <text x="627" y="340" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="600">Kitchen Display</text>
                    <text x="627" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">Prep Timing, Queue</text>

                    <rect x="720" y="320" width="145" height="45" rx="8" fill="rgba(20,184,166,0.12)" stroke="#14b8a6" strokeWidth="1.2" />
                    <text x="792" y="340" textAnchor="middle" fill="#5eead4" fontSize="11" fontWeight="600">User Service</text>
                    <text x="792" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">Auth, Profiles</text>

                    <rect x="885" y="320" width="145" height="45" rx="8" fill="rgba(163,163,163,0.12)" stroke="#a3a3a3" strokeWidth="1.2" />
                    <text x="957" y="340" textAnchor="middle" fill="#d4d4d4" fontSize="11" fontWeight="600">Analytics Service</text>
                    <text x="957" y="355" textAnchor="middle" fill="#a3a3a3" fontSize="9">Metrics, Reporting</text>

                    {/* Infrastructure Layer */}
                    <rect x="30" y="440" width="1040" height="70" rx="10" fill="rgba(168,85,247,0.06)" stroke="rgba(168,85,247,0.2)" strokeWidth="1" />
                    <text x="55" y="462" fill="#c084fc" fontSize="11" fontWeight="600">EVENT and CACHE LAYER</text>

                    <rect x="140" y="472" width="200" height="30" rx="6" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="1" />
                    <text x="240" y="492" textAnchor="middle" fill="#d8b4fe" fontSize="12" fontWeight="600">Apache Kafka</text>

                    <rect x="380" y="472" width="160" height="30" rx="6" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1" />
                    <text x="460" y="492" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Redis (Cache + Geo)</text>

                    <rect x="580" y="472" width="160" height="30" rx="6" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="660" y="492" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">Apache Flink</text>

                    <rect x="780" y="472" width="160" height="30" rx="6" fill="rgba(34,197,94,0.15)" stroke="#22c55e" strokeWidth="1" />
                    <text x="860" y="492" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="600">gRPC Streaming</text>

                    {/* Arrows from services to infra */}
                    <line x1="300" y1="365" x2="300" y2="440" stroke="rgba(168,85,247,0.4)" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="500" y1="365" x2="460" y2="440" stroke="rgba(168,85,247,0.4)" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="627" y1="303" x2="660" y2="440" stroke="rgba(59,130,246,0.4)" strokeWidth="1" strokeDasharray="4,4" />

                    {/* Data Layer */}
                    <rect x="30" y="530" width="1040" height="100" rx="10" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.2)" strokeWidth="1" />
                    <text x="55" y="552" fill="#34d399" fontSize="11" fontWeight="600">DATA LAYER</text>

                    <rect x="60" y="565" width="150" height="52" rx="8" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="135" y="585" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="135" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">Orders, Users, Payments</text>

                    <rect x="230" y="565" width="150" height="52" rx="8" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="305" y="585" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="305" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">Restaurant Search</text>

                    <rect x="400" y="565" width="150" height="52" rx="8" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1" />
                    <text x="475" y="585" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Redis Cluster</text>
                    <text x="475" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">Geo Index, Caching</text>

                    <rect x="570" y="565" width="150" height="52" rx="8" fill="rgba(168,85,247,0.1)" stroke="#a855f7" strokeWidth="1" />
                    <text x="645" y="585" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Cassandra</text>
                    <text x="645" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">GPS History, Analytics</text>

                    <rect x="740" y="565" width="150" height="52" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" strokeWidth="1" />
                    <text x="815" y="585" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">MongoDB</text>
                    <text x="815" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">Menus, Configs</text>

                    <rect x="910" y="565" width="150" height="52" rx="8" fill="rgba(6,182,212,0.1)" stroke="#06b6d4" strokeWidth="1" />
                    <text x="985" y="585" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">S3</text>
                    <text x="985" y="600" textAnchor="middle" fill="#a3a3a3" fontSize="9">Images, Archives</text>

                    {/* Monitoring Layer */}
                    <rect x="30" y="650" width="1040" height="55" rx="10" fill="rgba(244,63,94,0.05)" stroke="rgba(244,63,94,0.2)" strokeWidth="1" />
                    <text x="55" y="672" fill="#fb7185" fontSize="11" fontWeight="600">OBSERVABILITY</text>
                    <rect x="200" y="675" width="140" height="24" rx="5" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" strokeWidth="1" />
                    <text x="270" y="691" textAnchor="middle" fill="#fda4af" fontSize="10">Prometheus</text>
                    <rect x="370" y="675" width="140" height="24" rx="5" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" strokeWidth="1" />
                    <text x="440" y="691" textAnchor="middle" fill="#fda4af" fontSize="10">Grafana</text>
                    <rect x="540" y="675" width="140" height="24" rx="5" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" strokeWidth="1" />
                    <text x="610" y="691" textAnchor="middle" fill="#fda4af" fontSize="10">Distributed Tracing</text>
                    <rect x="710" y="675" width="140" height="24" rx="5" fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" strokeWidth="1" />
                    <text x="780" y="691" textAnchor="middle" fill="#fda4af" fontSize="10">Alerting</text>

                    {/* Order Flow Annotations */}
                    <text x="550" y="740" textAnchor="middle" fill="#94a3b8" fontSize="10" fontStyle="italic">
                      Order Flow: Customer App → Order Service → Dispatch Engine → Dasher Matching → Restaurant → Dasher → Tracking → Customer
                    </text>
                    <text x="550" y="758" textAnchor="middle" fill="#94a3b8" fontSize="10" fontStyle="italic">
                      Supporting: Pricing Service (surge), ETA Service (predictions), Payment Service (settlement)
                    </text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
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
                      title: 'Client Layer (Three Entry Points)',
                      desc: 'Customer App (iOS, Android, Web): browses restaurants, places orders, tracks deliveries. Restaurant Tablet: receives orders in real-time via WebSocket, updates preparation status, manages menu availability. Dasher App: streams GPS location via gRPC, receives dispatch assignments, navigates routes. Each client has fundamentally different interaction patterns: customers are request-response, restaurants are event-driven, dashers are streaming.',
                    },
                    {
                      title: 'Edge Layer (LB + Gateway + Rate Limiter)',
                      desc: 'Load Balancer distributes traffic across service instances with geographic affinity (SF traffic stays in the SF region). API Gateway handles authentication (JWT for customers, API keys for restaurants, device tokens for dashers), request routing, and protocol translation. Rate Limiter prevents abuse: customers are limited to 10 orders/minute; dasher GPS streams are unlimited but throttled if malformed.',
                    },
                    {
                      title: 'Service Layer (12 Microservices)',
                      desc: 'Each service owns a bounded context: Order Service (lifecycle management), Dispatch Engine (matching optimization), Restaurant Service (menu and availability), Tracking Service (GPS processing), Payment Service (financial transactions), Pricing Service (surge and fees), Search Service (restaurant discovery), Notification Service (multi-channel alerts), ETA Service (ML predictions), Kitchen Display (preparation queue), User Service (auth and profiles), Analytics Service (business intelligence). Why 12 services? Each has a distinct scaling profile and data ownership requirement.',
                    },
                    {
                      title: 'Event and Cache Layer (Kafka + Redis + Flink + gRPC)',
                      desc: 'Kafka provides asynchronous event distribution across all services. Redis serves dual purposes: application cache (menu data, user sessions) and geospatial index (dasher locations). Flink performs streaming aggregations for surge pricing. gRPC provides the bidirectional streaming channel between dashers and the backend. These are shared infrastructure, not owned by any single service.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'PostgreSQL for transactional data (orders, payments, users) — needs ACID. Elasticsearch for restaurant search — needs full-text + geo. Redis for real-time geospatial data — needs sub-millisecond reads. Cassandra for GPS history and analytics — needs high-throughput writes. MongoDB for restaurant menus and configurations — semi-structured, frequently changing documents. S3 for images and archives — cheap, durable blob storage.',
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

          {/* ============ THREE-SIDED MARKETPLACE ============ */}
          <section id="marketplace">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔺</span>
                  Deep Dive: Three-Sided Marketplace
                </h2>
                <p>
                  The fundamental challenge of food delivery is coordinating three independent parties with
                  conflicting incentives, different latency tolerances, and separate failure modes. Understanding
                  the marketplace dynamics is essential before diving into technical components.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Three Participants and Their Needs
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Participant</th>
                        <th>Primary Goal</th>
                        <th>System Interaction Pattern</th>
                        <th>Failure Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Customer</td>
                        <td>Fast delivery, accurate ETA, hot food</td>
                        <td>Request-response: browse, order, track. Reads outnumber writes 50:1. Tolerates 200ms latency on search, expects real-time tracking updates every 5 seconds.</td>
                        <td>Cancels order, requests refund, leaves 1-star review, churns to competitor. Cost per lost customer: $50-100 in lifetime value.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restaurant</td>
                        <td>Manageable order flow, no wasted food, fair prep time estimates</td>
                        <td>Event-driven: receives order push via WebSocket, updates status (accepted, preparing, ready). Needs the system to pace orders based on kitchen capacity — receiving 50 orders at once overwhelms a kitchen designed for 10 simultaneous orders.</td>
                        <td>Marks themselves as unavailable (pauses orders), food quality drops (bad reviews reduce future orders), partner leaves platform.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher</td>
                        <td>Maximum earnings per hour, minimal idle time, efficient routes</td>
                        <td>Streaming: sends GPS every 4 seconds, receives dispatch assignments, navigates via turn-by-turn directions. Needs to know when food will be ready so they arrive just in time — not 15 minutes early (wasted time) or 15 minutes late (cold food, angry customer).</td>
                        <td>Declines assignments, goes offline, switches to competing platform (Uber Eats). Dasher supply shortage causes delivery delays across the entire region.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Matching Problem: Why It Is NP-Hard
                </h3>
                <p>
                  At its core, dispatch is an <strong>assignment problem</strong>: given N orders and M available
                  dashers, find the optimal assignment that minimizes total delivery time while respecting constraints
                  (dasher capacity, restaurant prep time, customer ETA promise). The optimal solution requires
                  evaluating N x M combinations — at peak, that is 833 orders/sec x 500 candidate dashers = 416,000
                  evaluations per second, each involving geospatial distance calculations, travel time predictions,
                  and scoring.
                </p>
                <p>
                  DoorDash solves this with a <strong>greedy heuristic approach</strong> that runs in O(N log M)
                  instead of the optimal O(N! x M!) brute force. The algorithm:
                </p>
                <ul className="inline-list">
                  <li><strong>Step 1:</strong> For each new order, query <TechTooltip techId="redis">Redis</TechTooltip> GEOSEARCH to find all dashers within a radius (typically 5-10 km). This returns ~50-500 candidates in under 1ms.</li>
                  <li><strong>Step 2:</strong> Score each candidate using a weighted function: score = w1 x distance_to_restaurant + w2 x estimated_prep_time_alignment + w3 x dasher_current_load + w4 x dasher_acceptance_rate + w5 x order_value. The weights are tuned via ML models trained on historical delivery data.</li>
                  <li><strong>Step 3:</strong> Select the top-scoring dasher and send a dispatch offer. If the dasher declines (10-second timeout), offer to the next candidate. If no dasher accepts within 60 seconds, expand the search radius and increase the dasher payout (incentive).</li>
                  <li><strong>Step 4:</strong> Continuously re-evaluate. If a closer dasher becomes available (another delivery completed nearby), reassign if the swap reduces total delivery time by more than 5 minutes. This "re-dispatch" happens in 2-3% of orders.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Batching Efficiency</strong>
                    DoorDash's batching algorithm groups 2-3 orders for a single dasher when restaurants are near each
                    other and customer addresses are along a similar route. Batching improves dasher earnings per hour
                    by 15-20% and reduces delivery cost per order by 25%. However, it adds 5-10 minutes to each
                    customer's delivery time (they share a dasher). The system only batches when the added delay keeps
                    total delivery under the ETA promise. Batching rate at DoorDash: approximately 30% of orders.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RESTAURANT & MENU MANAGEMENT ============ */}
          <section id="restaurant-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🍽️</span>
                  Deep Dive: Restaurant Menu and Availability Management
                </h2>
                <p>
                  Restaurant menu management is deceptively complex. A menu is not static — items go in and
                  out of stock throughout the day, prices change for delivery vs. dine-in, modifiers have
                  complex dependency rules (e.g., "no avocado" only applies to items that have avocado), and
                  restaurant hours vary by day, holiday, and even weather. The system must serve accurate menu
                  data to millions of customers while accepting real-time updates from 500K+ restaurant partners.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Menu Data Model
                </h3>
                <p>
                  Restaurant menus are stored in <TechTooltip techId="mongodb">MongoDB</TechTooltip> because they are
                  semi-structured documents that vary wildly between restaurants. A pizza place has size/crust/topping
                  modifiers nested three levels deep. A coffee shop has simple items with milk/size options. A Chinese
                  restaurant has spice level and cooking style modifiers. Forcing this into a relational schema would
                  require dozens of junction tables and complex JOINs for every menu load.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Menu Document)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "restaurant_id": "rest_abc123",
  "menu_version": 47,
  "categories": [
    {
      "name": "Popular Items",
      "items": [
        {
          "item_id": "item_001",
          "name": "Classic Cheeseburger",
          "description": "1/3 lb Angus beef with cheddar",
          "base_price": 12.99,
          "delivery_price": 14.49,
          "prep_time_minutes": 15,
          "available": true,
          "image_url": "https://cdn.doordash.com/items/item_001.jpg",
          "modifier_groups": [
            {
              "name": "Size",
              "required": true,
              "max_selections": 1,
              "options": [
                { "name": "Single", "price_delta": 0 },
                { "name": "Double", "price_delta": 4.00 }
              ]
            },
            {
              "name": "Add-ons",
              "required": false,
              "max_selections": 5,
              "options": [
                { "name": "Bacon", "price_delta": 2.00 },
                { "name": "Avocado", "price_delta": 1.50 },
                { "name": "Extra Cheese", "price_delta": 1.00 }
              ]
            }
          ],
          "dietary_tags": ["contains-gluten", "contains-dairy"],
          "calories": 680
        }
      ]
    }
  ],
  "operating_hours": {
    "monday": [{ "open": "10:00", "close": "22:00" }],
    "friday": [
      { "open": "10:00", "close": "14:00" },
      { "open": "17:00", "close": "23:30" }
    ]
  },
  "estimated_prep_time_minutes": 20,
  "max_concurrent_orders": 15,
  "pause_status": false
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Real-Time Availability: The 86-ing Problem
                </h3>
                <p>
                  In restaurant terminology, "86-ing" means an item is no longer available. When a restaurant
                  runs out of avocado, every customer currently browsing that restaurant's menu must see the updated
                  availability. At 500K restaurants with an average of 50 items each, that is 25M item availability
                  states that can change at any moment.
                </p>
                <p>
                  The solution uses a <strong>two-tier caching strategy</strong>:
                </p>
                <ul className="inline-list">
                  <li><strong>Tier 1 — <TechTooltip techId="redis">Redis</TechTooltip> availability cache:</strong> A hash map per restaurant mapping item_id to availability (boolean). Updated in real-time when the restaurant marks an item as unavailable. TTL of 5 minutes as a safety net.</li>
                  <li><strong>Tier 2 — <TechTooltip techId="mongodb">MongoDB</TechTooltip> menu document:</strong> Full menu with availability baked in. Updated asynchronously via a Kafka consumer when availability changes. Serves as the source of truth.</li>
                  <li><strong>Client-side:</strong> When the customer opens a restaurant page, the app fetches the full menu from MongoDB (cached at CDN for 60 seconds) and overlays real-time availability from Redis. Stale menu for 60 seconds is acceptable; showing an unavailable item that the customer orders is not.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Order Throttling: Protecting the Kitchen</strong>
                    A restaurant with a max_concurrent_orders of 15 should never receive order 16, 17, 18 in rapid
                    succession. The Order Service checks the restaurant's active order count before accepting a new
                    order. If the count exceeds the threshold, the restaurant is temporarily hidden from search results
                    (not shown to new customers) and existing viewers see "busy — longer wait times." This pacing
                    mechanism prevents kitchen overwhelm, which would cause all 15+ orders to be late rather than
                    just the extra ones.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ORDER DISPATCH & ASSIGNMENT ============ */}
          <section id="dispatch">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Deep Dive: Order Dispatch and Assignment Algorithm
                </h2>
                <p>
                  The dispatch engine is the brain of the food delivery system. It must solve the assignment
                  problem in real-time: <strong>which dasher should pick up which order, and when should they
                  leave to arrive exactly when the food is ready?</strong> Getting this right by even 2 minutes
                  has measurable business impact — DoorDash reported that every minute reduction in wait time
                  increases order completion rate by 0.5%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dispatch Architecture
                </h3>
                <p>
                  The dispatch engine runs as an independent service with its own in-memory data structures.
                  It does not query databases on the hot path — all data is pre-loaded and maintained via
                  event streams from <TechTooltip techId="kafka">Kafka</TechTooltip>.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Data Source</th>
                        <th>Update Frequency</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher Location Index</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> GEOSEARCH</td>
                        <td>Every 4 seconds (GPS stream)</td>
                        <td>Find dashers near a restaurant. Returns candidates within radius in under 1ms.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher State Map</td>
                        <td>In-memory HashMap</td>
                        <td>Event-driven (on assignment, completion, online/offline)</td>
                        <td>Tracks each dasher's current status: idle, en_route_to_restaurant, waiting_at_restaurant, en_route_to_customer, completing_delivery. Prevents double-dispatching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Order Queue</td>
                        <td>Kafka consumer</td>
                        <td>Real-time (on OrderConfirmed events)</td>
                        <td>Priority queue of unassigned orders, sorted by creation time. Older orders get dispatched first to prevent starvation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prep Time Predictor</td>
                        <td>ETA Service (ML model)</td>
                        <td>Per-order (at order creation)</td>
                        <td>Predicts when food will be ready. Used to time dasher dispatch so arrival aligns with food readiness. Accuracy: within 3 minutes p80.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Travel Time Matrix</td>
                        <td>Pre-computed + real-time traffic</td>
                        <td>Pre-computed daily, adjusted real-time</td>
                        <td>Estimated travel time between any two geohash cells. Pre-computed for top 10K restaurant-to-zone pairs; computed on-demand for the rest.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Dispatch Algorithm: Step by Step
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Order Arrives: Predict Prep Time',
                      desc: 'When OrderConfirmed event arrives, the dispatch engine calls the ETA Service to predict food preparation time based on restaurant historical data, current kitchen load (active orders), time of day, and order complexity (number of items, customizations). Example: "This restaurant\'s average prep is 18 minutes, but they have 12 active orders (high load), so predicted prep = 25 minutes."',
                    },
                    {
                      title: 'Calculate Optimal Dispatch Time',
                      desc: 'dispatch_time = predicted_food_ready_time - estimated_dasher_travel_time_to_restaurant - buffer (2 min). If food will be ready at 6:45 PM and the nearest dasher is 8 minutes away, dispatch at 6:35 PM. The 2-minute buffer accounts for prediction error — better to arrive 2 minutes early than 2 minutes late (cold food costs more than dasher wait time).',
                    },
                    {
                      title: 'Immediate vs Delayed Dispatch',
                      desc: 'If dispatch_time is in the future (food not ready for a while), the order enters a delayed dispatch queue. A timer fires at dispatch_time. If dispatch_time is now or in the past (food ready soon or already ready), dispatch immediately. This prevents dashers from waiting at restaurants — the biggest source of dasher dissatisfaction and churn.',
                    },
                    {
                      title: 'Candidate Selection via Geospatial Query',
                      desc: 'Query Redis GEOSEARCH: "Find all dashers within 8 km of restaurant_location." Filter by: status = idle or about_to_complete (finishing current delivery within 5 minutes), vehicle type matches order (e.g., large orders need car, not bike), dasher preferences (some decline certain restaurants). Typical result: 50-200 candidates.',
                    },
                    {
                      title: 'Score and Rank Candidates',
                      desc: 'Each candidate scored: S = 0.35 * normalized_distance + 0.25 * prep_time_alignment + 0.15 * acceptance_rate + 0.10 * current_earnings_gap + 0.10 * customer_rating + 0.05 * batching_potential. Lower score = better match. Distance is weighted highest because it directly impacts delivery time. Prep_time_alignment measures how well the dasher\'s arrival aligns with food readiness.',
                    },
                    {
                      title: 'Offer to Best Candidate',
                      desc: 'Send dispatch offer to top-ranked dasher via gRPC stream. The offer includes: restaurant name, order value, estimated earnings, pickup distance, dropoff distance. Dasher has 30 seconds to accept or decline. If declined, offer to rank 2. If no dasher accepts within 90 seconds, increase payout by $2 and re-broadcast.',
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
                  Order Batching: The Multi-Pickup Optimization
                </h3>
                <p>
                  Batching combines 2-3 orders for one dasher when conditions are favorable. The batching
                  algorithm evaluates order pairs with a strict set of constraints:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Constraint</th>
                        <th>Threshold</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restaurant proximity</td>
                        <td>Within 0.5 km of each other</td>
                        <td>Dasher should not drive 5 km between pickups — that eliminates the batching benefit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dropoff route alignment</td>
                        <td>Second dropoff adds max 10 min to first delivery</td>
                        <td>Customer 1 should not wait an extra 20 minutes because the dasher is delivering to customer 2 in the opposite direction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prep time alignment</td>
                        <td>Food ready times within 5 min of each other</td>
                        <td>If order A is ready at 6:30 and order B at 6:50, the dasher waits 20 minutes for order B while order A gets cold.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA impact</td>
                        <td>Batched ETA stays within original promise</td>
                        <td>If the customer was promised 35 minutes, batching cannot push delivery to 50 minutes. The promise is sacred.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Batching Metrics at Scale</strong>
                    At DoorDash, approximately 30% of orders are batched. Batched orders reduce per-order delivery
                    cost by 25%, increase dasher earnings per hour by 15-20%, but add an average of 7 minutes to
                    delivery time for the second customer. The system only batches when the added delay does not
                    violate the ETA promise. Batching efficiency is measured as: (single_trip_distance * 2 -
                    batched_trip_distance) / (single_trip_distance * 2). Average batching efficiency: 35% distance
                    savings.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME TRACKING ============ */}
          <section id="tracking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📍</span>
                  Deep Dive: Real-Time Delivery Tracking and ETA
                </h2>
                <p>
                  Real-time tracking serves two purposes: it shows the customer where their dasher is (reducing
                  "where's my food?" support calls by 80%), and it feeds the ETA prediction model with live data
                  to continuously refine delivery time estimates.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  GPS Ingestion Pipeline
                </h3>
                <p>
                  5M active dashers send GPS coordinates every 4 seconds via <TechTooltip techId="grpc">gRPC</TechTooltip>{' '}
                  bidirectional streams. Each update is approximately 100 bytes (latitude, longitude, timestamp, speed,
                  heading, accuracy). Total ingestion rate: 1.25M updates/second, or approximately 125 MB/second.
                </p>

                <div className="step-flow">
                  {[
                    {
                      title: 'gRPC Stream Ingestion',
                      desc: 'Dasher app maintains a persistent gRPC stream to the Tracking Service. GPS coordinates are sent as protocol buffer messages — 60% smaller than JSON. The stream also carries downstream messages: dispatch offers, navigation updates, order status changes. One connection, bidirectional, persistent for the entire dasher session.',
                    },
                    {
                      title: 'Redis Geospatial Update',
                      desc: 'Each GPS update triggers a Redis GEOADD command that upserts the dasher\'s location in the geospatial index. Redis Cluster with 15+ nodes handles the 1.25M writes/sec. Key: dasher_locations (sorted set with geohash encoding). This index is queried by the Dispatch Engine to find nearby dashers.',
                    },
                    {
                      title: 'Kafka Event for Downstream Consumers',
                      desc: 'Each GPS update is also published to a Kafka topic (dasher_locations). Consumers: (1) ETA Service — updates delivery time prediction based on actual dasher speed and route. (2) Cassandra writer — persists GPS trail for analytics, disputes, and route optimization. (3) Customer notification — streams location to customer\'s tracking map via WebSocket.',
                    },
                    {
                      title: 'Customer-Facing WebSocket Fan-Out',
                      desc: 'When a customer is viewing their delivery tracking page, the frontend opens a WebSocket connection. The Tracking Service subscribes to the specific dasher\'s GPS stream and forwards updates to the customer at a reduced frequency (every 5 seconds instead of every 4 seconds — customers do not need sub-4-second precision). Connection is closed when delivery is complete or customer leaves the page.',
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
                  ETA Prediction Model
                </h3>
                <p>
                  The total delivery ETA shown to the customer is a composite of three independent predictions:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>ETA Component</th>
                        <th>Prediction Method</th>
                        <th>Accuracy Target</th>
                        <th>Key Variables</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Food Prep Time</td>
                        <td>Gradient-boosted trees (XGBoost)</td>
                        <td>Within 3 min (p80)</td>
                        <td>Restaurant historical data, current kitchen load, order complexity (item count, customization count), time of day, day of week</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher-to-Restaurant Travel</td>
                        <td>Graph-based routing + real-time traffic</td>
                        <td>Within 2 min (p80)</td>
                        <td>Dasher current location, route distance, current speed, traffic conditions, mode of transport (car, bike, walk)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restaurant-to-Customer Travel</td>
                        <td>Graph-based routing + historical patterns</td>
                        <td>Within 3 min (p80)</td>
                        <td>Route distance, traffic patterns for this time/day, building access complexity (apartment vs. house), dasher historical dropoff time at this address</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Total ETA = max(prep_time, dasher_to_restaurant) + restaurant_to_customer + buffer</strong>
                </p>
                <p>
                  The max() function is critical: if prep takes 20 minutes and dasher travel takes 8 minutes, the
                  dasher arrives at minute 8 and waits until minute 20. Total is driven by prep time, not travel.
                  Conversely, if prep takes 5 minutes (coffee shop) and dasher travel takes 12 minutes, total is
                  driven by travel. The ETA model updates every 30 seconds as new GPS data arrives, narrowing the
                  prediction error as delivery progresses.
                </p>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The ETA Ratchet Problem</strong>
                    Customers are psychologically upset when ETA increases (e.g., from 30 minutes to 40 minutes)
                    but happy when it decreases (40 to 30). DoorDash uses an ETA ratchet: the displayed ETA can
                    decrease but almost never increases. The initial ETA includes a pessimistic buffer (p80 estimate
                    + 5 minutes). As the delivery progresses and uncertainty decreases, the ETA tightens. This means
                    the customer almost always sees "arriving sooner than expected" rather than "your delivery is
                    delayed." The trade-off: initial ETA is slightly inflated, which may discourage some orders.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SURGE PRICING ============ */}
          <section id="surge-pricing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Deep Dive: Surge Pricing and Demand Prediction
                </h2>
                <p>
                  Surge pricing is not just about charging customers more — it is a <strong>market-clearing
                  mechanism</strong> that balances supply (available dashers) and demand (incoming orders) in
                  real-time. Without surge pricing, peak dinner hours would see 30-minute delays because there
                  are not enough dashers. With surge pricing, two things happen simultaneously: some customers
                  delay their order (reducing demand) and more dashers log on (increasing supply), bringing the
                  market back into equilibrium.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  How Surge Pricing Works
                </h3>
                <p>
                  The system divides each city into <strong>hexagonal geographic zones</strong> (approximately 2 km
                  across, using H3 geospatial indexing). For each zone, <TechTooltip techId="flink">Apache Flink</TechTooltip>{' '}
                  computes a real-time supply-demand ratio every 2 minutes:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode — Surge Multiplier Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Flink streaming job: runs every 2 minutes per zone
function calculateSurgeMultiplier(zone_id):
    // Count orders in this zone in the last 10-minute window
    order_rate = count(orders WHERE zone = zone_id AND time > now() - 10min) / 10

    // Count available dashers in this zone right now
    available_dashers = count(dashers WHERE zone = zone_id AND status = IDLE)

    // Supply-demand ratio
    ratio = order_rate / max(available_dashers, 1)

    // Map ratio to surge multiplier using a piecewise function
    if ratio < 0.5:
        return 1.0      // Surplus of dashers — no surge
    elif ratio < 1.0:
        return 1.0      // Balanced — no surge
    elif ratio < 1.5:
        return 1.25     // Mild demand excess
    elif ratio < 2.0:
        return 1.5      // Moderate demand excess
    elif ratio < 3.0:
        return 1.75     // High demand
    else:
        return 2.0      // Extreme demand (capped at 2x)

    // Smoothing: new_surge = 0.7 * calculated + 0.3 * previous_surge
    // Prevents abrupt jumps that confuse customers`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Surge Pricing Components
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Normal</th>
                        <th>1.5x Surge</th>
                        <th>2.0x Surge</th>
                        <th>Who Pays / Receives</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Delivery Fee</td>
                        <td>$3.99</td>
                        <td>$5.99</td>
                        <td>$7.99</td>
                        <td>Customer pays. Platform and dasher split.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher Base Pay</td>
                        <td>$4.00</td>
                        <td>$6.00</td>
                        <td>$8.00</td>
                        <td>Platform pays dasher. Funded by delivery fee + platform subsidy during growth.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Pay Bonus</td>
                        <td>$0.00</td>
                        <td>$1.50</td>
                        <td>$3.00</td>
                        <td>Platform pays dasher. Incentive to enter high-demand zones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small Order Fee</td>
                        <td>$2.49</td>
                        <td>$2.49</td>
                        <td>$2.49</td>
                        <td>Customer pays if subtotal is below $12. Does not surge — always flat.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Demand Prediction: Proactive Surge Management
                </h3>
                <p>
                  Rather than only reacting to current demand, the system predicts future demand to position
                  dashers proactively. The prediction model uses:
                </p>
                <ul className="inline-list">
                  <li><strong>Historical patterns:</strong> Friday dinner (6-8 PM) in Manhattan always surges. Pre-surge notifications are sent to dashers at 5:30 PM: "Earn $3 extra per delivery in Midtown from 6-8 PM."</li>
                  <li><strong>External events:</strong> Super Bowl Sunday, heavy rain, major sports game endings — all correlate with demand spikes. The system ingests weather APIs and local event calendars.</li>
                  <li><strong>Real-time signals:</strong> A sudden spike in restaurant page views (customers browsing but not ordering yet) predicts orders 10-15 minutes ahead. App opens in a zone predict demand 5 minutes ahead.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Surge Multiplier Guardrails</strong>
                    Surge is capped at 2.0x to prevent PR disasters ("DoorDash charges $50 delivery during
                    snowstorm"). The cap is configurable per market. Some markets (rural areas with fewer dashers)
                    have a higher cap (2.5x) because the baseline supply is so low that 2.0x is insufficient to
                    attract dashers. The multiplier also has a smoothing function: it can increase by at most 0.25x
                    per 2-minute cycle to prevent price whiplash (jumping from 1.0x to 2.0x in one cycle).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ KITCHEN DISPLAY SYSTEM ============ */}
          <section id="kitchen-display">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖥️</span>
                  Deep Dive: Kitchen Display System and Preparation Timing
                </h2>
                <p>
                  The Kitchen Display System (KDS) is the restaurant-facing interface that manages order flow
                  through the kitchen. It is not just a screen showing orders — it is an intelligent queuing
                  system that paces order preparation to align with dasher arrival times, preventing both
                  premature food sitting and dasher wait times.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Order Queue Management
                </h3>
                <p>
                  When a restaurant receives a delivery order, it enters a priority queue on the KDS tablet. The
                  queue is ordered not by arrival time, but by <strong>optimal start time</strong> — the time the
                  kitchen should begin preparing the order so that it finishes exactly when the dasher arrives.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode — Optimal Prep Start Time</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`function calculateOptimalStartTime(order):
    // When will the dasher arrive at the restaurant?
    dasher_eta = getDasherETA(order.assigned_dasher, order.restaurant)

    // How long will this order take to prepare?
    prep_duration = predictPrepTime(order.items, restaurant.current_load)

    // Buffer for packaging and handoff
    handoff_buffer = 2 minutes

    // Optimal start = dasher arrival - prep time - buffer
    start_time = dasher_eta - prep_duration - handoff_buffer

    // Constraint: never start before "now" (can't time-travel)
    return max(start_time, now())

// Example:
// Dasher ETA: 6:45 PM
// Prep duration: 15 minutes
// Optimal start: 6:28 PM (6:45 - 15 - 2)
// Kitchen sees: "Start preparing in 3 minutes"`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  KDS Display States
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Display Color</th>
                        <th>Meaning</th>
                        <th>System Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Queued</td>
                        <td style={{ color: '#94a3b8' }}>Gray</td>
                        <td>Order received but too early to start preparing</td>
                        <td>Timer counting down to optimal start time. Restaurant can override and start early.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Start Now</td>
                        <td style={{ color: '#3b82f6' }}>Blue (pulsing)</td>
                        <td>Optimal time to begin preparation</td>
                        <td>KDS plays alert sound. Order card moves to top of queue. Dasher has been dispatched.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preparing</td>
                        <td style={{ color: '#f59e0b' }}>Yellow</td>
                        <td>Kitchen has acknowledged and is actively preparing</td>
                        <td>Timer shows elapsed prep time. System updates ETA for customer. Dasher sees "food being prepared."</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ready</td>
                        <td style={{ color: '#10b981' }}>Green</td>
                        <td>Food is packaged and waiting for dasher pickup</td>
                        <td>Dasher receives push notification: "Food is ready for pickup." Timer shows wait time since ready. If dasher is more than 5 min away, system considers reassignment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Overdue</td>
                        <td style={{ color: '#ef4444' }}>Red</td>
                        <td>Prep time has exceeded predicted time by more than 10 minutes</td>
                        <td>Alert sent to restaurant manager. Customer ETA updated with apology notification. Dasher may be reassigned to avoid idle wait. System adjusts future prep predictions for this restaurant upward.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Preparation Timing Feedback Loop
                </h3>
                <p>
                  The KDS creates a closed-loop system that continuously improves prep time predictions:
                </p>
                <ul className="inline-list">
                  <li><strong>Data collection:</strong> Every order records (predicted_prep_time, actual_prep_time, items, time_of_day, kitchen_load). This data is written to <TechTooltip techId="cassandra">Cassandra</TechTooltip> for analytics.</li>
                  <li><strong>Model training:</strong> The ETA Service retrains its prep time model weekly using the latest 30 days of data per restaurant. Restaurants that consistently take longer than predicted get higher baseline estimates.</li>
                  <li><strong>Per-restaurant calibration:</strong> A new restaurant starts with the category average (e.g., "pizza restaurants average 18 min"). After 100 orders, the model has enough data to build a restaurant-specific prediction. After 1000 orders, accuracy reaches within 3 minutes (p80).</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Prep-Dispatch Coordination</strong>
                    The most impressive insight you can share in an interview: "The dispatch engine and kitchen
                    display system form a bidirectional feedback loop. Dispatch tells the kitchen WHEN to start
                    preparing (based on dasher ETA). The kitchen tells dispatch WHEN food is actually ready (which
                    may differ from prediction). If food is ready earlier than expected, dispatch can accelerate the
                    dasher. If food is late, dispatch can slow the dasher down or reassign to avoid a dasher idling
                    at the restaurant. This coordination is what separates a good delivery system from a great one."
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
                  The database design uses a <strong>polyglot persistence strategy</strong>. Each data store is
                  chosen for its specific access pattern — not because it is trendy, but because the access
                  pattern makes other options physically incapable of meeting latency or throughput requirements.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orders</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Read by order_id, customer_id, restaurant_id, dasher_id. State transitions require ACID.</td>
                        <td>Financial data. An order state transition (confirmed to preparing) must atomically update status AND capture payment authorization. Eventual consistency means potentially charging twice or not at all. Sharded by geographic region (orders in SF stay in SF shard).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Users and Dashers</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></code></td>
                        <td>Read by user_id, email lookup, phone verification</td>
                        <td>Strong consistency for authentication. If a dasher's account is suspended for fraud, the change must be immediately visible — eventual consistency would allow them to keep accepting orders.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Menus</td>
                        <td><code><TechTooltip techId="mongodb">MongoDB</TechTooltip></code></td>
                        <td>Read by restaurant_id. Complex nested document with variable structure.</td>
                        <td>Menus are deeply nested, semi-structured documents that vary wildly between restaurants. A relational schema would require 8+ tables with complex JOINs. MongoDB stores each menu as a single document — one read fetches the entire menu with all categories, items, and modifiers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher Locations</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip> (Geo)</code></td>
                        <td>Write: 1.25M/sec GEOADD. Read: GEOSEARCH "find dashers within 5km"</td>
                        <td>In-memory geospatial index with sub-millisecond operations. PostGIS cannot handle 1.25M writes/sec (disk I/O bottleneck). Redis GEOADD is O(log(N)) in-memory. 15-node cluster handles the full write load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPS History</td>
                        <td><code><TechTooltip techId="cassandra">Cassandra</TechTooltip></code></td>
                        <td>Write-heavy (1.25M/sec). Read by dasher_id + time range for route replay.</td>
                        <td>Time-series data with extreme write throughput. Partitioned by dasher_id, clustered by timestamp. Each dasher's GPS trail for a delivery is co-located on one node. No ACID needed — GPS data is append-only and immutable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restaurant Search</td>
                        <td><code><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></code></td>
                        <td>Complex queries: geo + text + filters + custom scoring</td>
                        <td>Combined geospatial filtering (within delivery radius), text search (restaurant name, cuisine), boolean filters (open now, 4+ stars), and custom ranking (relevance, popularity, delivery time). No single database does all four efficiently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Images</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Write once, read many. Restaurant photos, menu item images.</td>
                        <td>Object storage for media. Served via CDN. Total image storage is modest compared to social media (500K restaurants x ~50 images = ~25M images vs. Instagram's billions).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Order State Machine Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL — PostgreSQL Orders Table</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CREATE TABLE orders (
    order_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id     UUID NOT NULL REFERENCES users(user_id),
    restaurant_id   UUID NOT NULL,
    dasher_id       UUID REFERENCES dashers(dasher_id),

    -- State machine
    status          VARCHAR(20) NOT NULL DEFAULT 'pending',
    -- States: pending -> confirmed -> preparing -> ready ->
    --         picked_up -> en_route -> delivered
    -- Also: cancelled, refunded

    -- Financial
    subtotal        DECIMAL(10,2) NOT NULL,
    delivery_fee    DECIMAL(10,2) NOT NULL,
    surge_multiplier DECIMAL(3,2) DEFAULT 1.00,
    tip_amount      DECIMAL(10,2) DEFAULT 0.00,
    total_amount    DECIMAL(10,2) NOT NULL,

    -- Timing
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    confirmed_at    TIMESTAMP,
    prep_started_at TIMESTAMP,
    ready_at        TIMESTAMP,
    picked_up_at    TIMESTAMP,
    delivered_at    TIMESTAMP,

    -- ETA tracking
    estimated_prep_time   INTEGER, -- minutes
    estimated_delivery_time INTEGER, -- minutes
    actual_delivery_time  INTEGER, -- minutes (computed on delivery)

    -- Geo
    delivery_lat    DECIMAL(9,6) NOT NULL,
    delivery_lng    DECIMAL(9,6) NOT NULL,
    restaurant_lat  DECIMAL(9,6) NOT NULL,
    restaurant_lng  DECIMAL(9,6) NOT NULL,

    -- Metadata
    is_batched      BOOLEAN DEFAULT FALSE,
    batch_id        UUID,
    zone_id         VARCHAR(20) NOT NULL -- H3 geohash for sharding
);

-- Indexes for primary access patterns
CREATE INDEX idx_orders_customer ON orders(customer_id, created_at DESC);
CREATE INDEX idx_orders_restaurant ON orders(restaurant_id, created_at DESC);
CREATE INDEX idx_orders_dasher ON orders(dasher_id, status)
    WHERE status IN ('confirmed','preparing','ready','picked_up','en_route');
CREATE INDEX idx_orders_active ON orders(status, zone_id)
    WHERE status NOT IN ('delivered','cancelled','refunded');`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sharding Strategy</strong>
                    <br />
                    Orders are sharded by <code>zone_id</code> (H3 geographic zone), not by <code>customer_id</code>.
                    Why? Because the dispatch engine needs to query "all active orders in zone X" frequently. If
                    sharded by customer_id, this query would scatter across all shards. Sharding by zone co-locates
                    all orders in a geographic region on the same shard, making zone-level queries efficient.
                    <br /><br />
                    Trade-off: "Get all orders by customer X" now requires a cross-shard query. This is acceptable
                    because customer order history is a low-frequency read (viewed occasionally in the app) while
                    zone-level dispatch queries happen thousands of times per second.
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
                  The API design must serve three different clients with different interaction patterns.
                  Customer-facing APIs use REST for simplicity and cacheability. Restaurant-facing APIs use
                  WebSocket for real-time order push. Dasher-facing APIs use <TechTooltip techId="grpc">gRPC</TechTooltip>{' '}
                  for efficient bidirectional streaming. All APIs are versioned (<code>/api/v1/</code>) and
                  authenticated via JWT (customers/restaurants) or device certificates (dashers).
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Customer-Facing Endpoints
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
                        <td><code>/api/v1/restaurants?lat=...&lng=...&q=...</code></td>
                        <td>Search nearby restaurants</td>
                        <td>Routed to Elasticsearch. Combines geo-filter (within delivery radius), text search, and custom ranking. Response includes estimated delivery time per restaurant. Cached for 60 seconds per geohash cell.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/restaurants/:id/menu</code></td>
                        <td>Get restaurant menu</td>
                        <td>Fetches from MongoDB with Redis overlay for item availability. Large payload (10-50KB) — CDN-cached with 5-minute TTL. Availability overlay refreshes via separate endpoint.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/orders</code></td>
                        <td>Place an order</td>
                        <td>Validates items, calculates pricing (including surge), authorizes payment, creates order in PostgreSQL, publishes OrderPlaced event. Returns order_id and ETA. Entire flow must complete in under 3 seconds.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/orders/:id/track</code></td>
                        <td>Get order status and dasher location</td>
                        <td>Returns current order state, dasher GPS (if assigned), and updated ETA. Customers poll this every 10 seconds, or upgrade to WebSocket for push updates. Short-lived Redis cache (5s TTL) prevents database hammering.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/orders/:id/eta</code></td>
                        <td>Get updated ETA</td>
                        <td>Separated from tracking because ETA computation is expensive (ML model inference). Cached for 30 seconds. Returns breakdown: prep_remaining, pickup_travel, dropoff_travel.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Order Placement Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "order_id": "ord_7f3k2m9x",
  "status": "confirmed",
  "restaurant": {
    "restaurant_id": "rest_abc123",
    "name": "Joe's Burger Shack",
    "address": "123 Main St, San Francisco, CA"
  },
  "items": [
    {
      "item_id": "item_001",
      "name": "Classic Cheeseburger (Double)",
      "quantity": 2,
      "unit_price": 16.99,
      "modifiers": ["Extra Cheese", "No Onions"]
    }
  ],
  "pricing": {
    "subtotal": 33.98,
    "delivery_fee": 5.99,
    "surge_multiplier": 1.25,
    "service_fee": 4.08,
    "tip": 5.00,
    "total": 49.05
  },
  "eta": {
    "estimated_prep_minutes": 18,
    "estimated_delivery_minutes": 35,
    "estimated_arrival": "2026-02-16T19:15:00Z"
  },
  "tracking_url": "https://doordash.com/track/ord_7f3k2m9x",
  "created_at": "2026-02-16T18:40:00Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Three Communication Protocols?</strong>
                    <br />
                    <strong>REST for customers:</strong> Customers interact infrequently (browse, order, check status).
                    REST's request-response model matches this pattern. Responses are cacheable at CDN/gateway level.
                    <br /><br />
                    <strong>WebSocket for restaurants:</strong> Restaurants need instant order notifications (not 10-second
                    polling delays). WebSocket delivers order events within 100ms. The tablet keeps a persistent
                    connection during operating hours.
                    <br /><br />
                    <strong>gRPC for dashers:</strong> Dashers send GPS every 4 seconds and receive dispatch assignments,
                    navigation updates, and order status — all bidirectional on one connection. gRPC's protobuf encoding
                    saves 60% bandwidth vs JSON, critical on mobile networks. HTTP/2 multiplexing means one TCP connection
                    handles all streams.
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
                  <span className="content-section__title-icon">🔄</span>
                  Data Flow: End-to-End Order Lifecycle
                </h2>
                <p>
                  Let us trace a food delivery order from the customer's tap to the dasher's doorbell.
                  Understanding this end-to-end flow demonstrates how all components work together and where
                  each technology earns its place in the architecture.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Complete Order Flow with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0s: Customer Places Order',
                      desc: 'Customer taps "Place Order" in the app. POST /api/v1/orders hits the API Gateway, which validates JWT, checks rate limit, and routes to Order Service. Order Service validates items against the restaurant\'s current menu (Redis availability check), calculates total with surge multiplier from Pricing Service, and authorizes payment via Payment Service (Stripe hold, not capture).',
                    },
                    {
                      title: 'T+2s: Order Confirmed, Events Published',
                      desc: 'Order Service saves the order in PostgreSQL with status="confirmed" and publishes an OrderConfirmed event to Kafka. Customer receives order confirmation with initial ETA. Six downstream consumers begin processing independently: Dispatch Engine, Restaurant Service, Notification Service, ETA Service, Analytics Service, and Fraud Detection.',
                    },
                    {
                      title: 'T+3s: Restaurant Receives Order',
                      desc: 'Restaurant Service consumes the OrderConfirmed event and pushes the order to the restaurant\'s KDS tablet via WebSocket. The tablet plays an alert sound. The order appears in the "New Orders" queue with items, quantities, special instructions, and the optimal start time for preparation. Restaurant acknowledges receipt.',
                    },
                    {
                      title: 'T+5s: Dispatch Engine Evaluates Dashers',
                      desc: 'Dispatch Engine consumes OrderConfirmed event. Calls ETA Service for predicted prep time (18 min). Calculates optimal dispatch time = now + 18 min - 10 min travel - 2 min buffer = dispatch in 6 minutes. Queries Redis GEOSEARCH for dashers within 8 km of restaurant. Finds 120 candidates. Scores and ranks them.',
                    },
                    {
                      title: 'T+6min: Dasher Dispatched',
                      desc: 'At the calculated dispatch time, the top-ranked dasher receives a dispatch offer via gRPC stream. Offer shows: restaurant name (1.2 km away), estimated earnings ($8.50 + tip), dropoff distance (3.4 km). Dasher accepts within 5 seconds. Order status updated to "dasher_assigned." Customer sees "Dasher on the way to restaurant" with dasher name and photo.',
                    },
                    {
                      title: 'T+8min: Kitchen Starts Preparation',
                      desc: 'KDS alerts the kitchen that it is time to start this order (optimal start time reached). Cook acknowledges and begins preparation. Status updated to "preparing." Meanwhile, the dasher is driving to the restaurant. GPS updates stream in every 4 seconds, refining the arrival ETA.',
                    },
                    {
                      title: 'T+16min: Dasher Arrives, Food Almost Ready',
                      desc: 'Dasher arrives at restaurant (10 min drive). GPS confirms arrival (within 100m of restaurant). Order status = "dasher_at_restaurant." Food prep is at minute 8 of estimated 18 — about 10 more minutes. Dasher waits 2-3 minutes (the buffer works). Meanwhile, customer tracking map shows dasher dot at the restaurant.',
                    },
                    {
                      title: 'T+20min: Food Ready, Picked Up',
                      desc: 'Restaurant marks order as "ready" on KDS. Dasher receives push notification: "Order ready for pickup." Dasher picks up the food, confirms in app. Status = "picked_up." Payment authorization is captured (funds moved from hold to charged). ETA updates to dropoff-only estimate. Customer sees "Dasher has your food!"',
                    },
                    {
                      title: 'T+20-33min: En Route to Customer',
                      desc: 'Dasher navigates to customer using turn-by-turn directions. GPS streams to Tracking Service, which fans out to customer\'s WebSocket. ETA refines every 30 seconds based on actual speed and route progress. If the dasher is batched, they may stop at a second restaurant or deliver to another customer first.',
                    },
                    {
                      title: 'T+35min: Delivery Complete',
                      desc: 'Dasher arrives at customer address. Confirms delivery in app (with optional photo of dropoff). Status = "delivered." Payment settlement begins: restaurant gets 70%, dasher gets base pay + tip, platform takes 15-20% commission. Customer receives "Rate your delivery" prompt. All timing data (predicted vs actual) logged to Cassandra for model training.',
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
                  estimation. We do not apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🗺️',
                      title: 'Geographic Sharding',
                      desc: 'Food delivery is inherently local — an SF order never touches NYC infrastructure. We shard everything by geographic region: databases, Kafka topics, Redis clusters, and dispatch engines are all region-scoped. This provides natural isolation (NYC peak does not affect SF), enables compliance with data residency laws, and reduces cross-datacenter latency. Each region operates as an independent cell with its own full stack.',
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-Tier Caching',
                      desc: <>L1: Client-side (restaurant menus cached on device). L2: CDN edge (static assets, restaurant images). L3: <TechTooltip techId="redis">Redis</TechTooltip> application cache (active orders, dasher locations, menu availability). L4: Database query cache (PostgreSQL buffer pool). Each tier absorbs 90%+ of requests from the previous tier. By L4, only ~0.1% of original requests hit disk.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Event-Driven Decoupling',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples all services. When the Order Service saves an order, it publishes one event. Eight downstream services consume it independently, each at their own pace. If the Analytics Service has a 30-second lag, customer-facing services are unaffected. Kafka retains events for 7 days — if a consumer crashes, it replays from the last checkpoint with zero data loss.</>,
                    },
                    {
                      icon: '🤖',
                      title: 'Predictive Auto-Scaling',
                      desc: 'Instead of reactive auto-scaling (scale up when CPU exceeds 70%), we use predictive scaling based on historical patterns. Every Friday at 5 PM, dinner orders spike. The system pre-scales Dispatch Engine instances, Kafka consumers, and Redis memory at 4:30 PM — before the surge hits. This eliminates the 2-3 minute lag of reactive scaling during which customers experience degraded service.',
                    },
                    {
                      icon: '📊',
                      title: 'Read Replicas and CQRS',
                      desc: <>Order writes go to the <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> primary. Reads (customer viewing order history, restaurant viewing analytics) go to read replicas. For the dispatch engine, we use CQRS (Command Query Responsibility Segregation): order state is projected into an optimized in-memory view model updated via Kafka events. The dispatch engine never queries PostgreSQL directly — it reads from its own materialized view.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Cell-Based Architecture',
                      desc: 'Each metropolitan area runs as an independent "cell" with its own service instances, databases, and caches. Cells share nothing except the user auth service and global configuration. If the NYC cell has a catastrophic failure, SF, LA, and Chicago are completely unaffected. Cell boundaries are defined by delivery radius — no order ever spans two cells. This provides blast radius containment.',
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
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if order volume doubled overnight?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dispatch Engine Overload</td>
                        <td>Super Bowl Sunday: 3x normal peak orders in a 2-hour window. Dispatch must evaluate 3x more dasher-order pairs.</td>
                        <td>Pre-scale dispatch instances based on event calendar. Reduce candidate pool size (search 3km radius instead of 8km). Fall back to simpler scoring model under extreme load.</td>
                        <td>Dispatch latency increases from 2s to 30s. Dashers sit idle while orders queue up. Cascade: food gets cold, customers cancel, restaurants waste food.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dasher Supply Shortage</td>
                        <td>Rainy Friday evening: demand spikes but dashers do not want to drive in rain. Supply/demand ratio exceeds 3:1.</td>
                        <td>Surge pricing activates (higher dasher pay). Push notifications to offline dashers: "Earn $3 extra per delivery." Expand search radius to 15km. As last resort: increase customer ETA and show "high demand" warning.</td>
                        <td>Orders sit unassigned for 10+ minutes. Food prepared but no pickup. Restaurant stops accepting orders. Customers cancel and order from competitor.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Cluster Memory Pressure</td>
                        <td>GPS data for 5M dashers grows faster than eviction. Concurrent active orders consume cache slots.</td>
                        <td>Aggressive TTL on non-active dasher locations (30 seconds for idle dashers, 4 seconds for active). LRU eviction for menu cache. Separate Redis clusters for different data types (geo vs. cache) to prevent one from starving the other.</td>
                        <td>Redis evictions cause cache misses. Dispatch engine falls back to database queries (10x slower). Geospatial queries time out. Dasher matching degrades.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Analytics consumer processes slowly, creating backpressure on the Kafka broker that affects all topics.</td>
                        <td>Isolate critical topics (order events, dispatch events) on dedicated Kafka brokers. Non-critical consumers (analytics, ML training) run on separate clusters. Consumer lag alerts at 1000 messages trigger auto-scaling of consumer instances.</td>
                        <td>Order confirmations delayed. Restaurant does not receive order for minutes. Dasher dispatch delayed. Customer sees "processing" for too long and cancels.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Geographic Zone</td>
                        <td>Manhattan dinner rush: one geographic shard receives 10x the traffic of suburban shards. Database and cache for that zone become saturated.</td>
                        <td>Sub-shard hot zones into smaller cells. Manhattan is split into 20 sub-zones instead of one. Each sub-zone has its own database partition and Redis shard. Load balancer routes by sub-zone hash.</td>
                        <td>All orders in Manhattan experience high latency. Dispatch engine for Manhattan becomes the bottleneck for the entire NYC region.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Service Timeout</td>
                        <td>Stripe API experiences degraded performance (higher latency or intermittent 5xx errors). Every order placement now takes 10+ seconds.</td>
                        <td>Circuit breaker pattern: after 5 consecutive failures, stop calling Stripe and queue payments for retry. Accept orders with "payment pending" status. Capture payment asynchronously when Stripe recovers. Customer is charged eventually, not immediately.</td>
                        <td>No new orders can be placed. Revenue drops to zero. All three sides of the marketplace are impacted simultaneously.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is the dispatch engine becoming the bottleneck during extreme
                    demand spikes. Here is how I would mitigate it with graceful degradation: reduce candidate
                    pool size, use a simpler scoring model, and expand the dispatch time window from 2 seconds
                    to 10 seconds. The system degrades gracefully rather than failing catastrophically."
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Greedy dispatch over global optimization</td>
                        <td>Sub-second dispatch decisions, simple implementation</td>
                        <td>Globally optimal assignment (dasher A might be better for order B, but we assigned them to order A first)</td>
                        <td>Global optimization requires solving an NP-hard assignment problem in real-time. The greedy approach achieves 85-90% of optimal while running 1000x faster. The 10-15% gap is recovered by continuous re-evaluation and occasional re-dispatch.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL over Cassandra for orders</td>
                        <td>ACID transactions, strong consistency, complex queries</td>
                        <td>Limited horizontal write scaling (compared to Cassandra), single-region writes</td>
                        <td>Financial data demands ACID. A double-charge or missed payment is a trust-breaking event. PostgreSQL's 833 QPS peak is well within capacity with sharding. Cassandra's eventual consistency is unacceptable for payment-critical state transitions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pessimistic ETA (ratchet approach)</td>
                        <td>Customer satisfaction (ETA almost always decreases), fewer "late delivery" complaints</td>
                        <td>Initial ETA is 5-10 minutes longer than true estimate, which may discourage some price-sensitive orders</td>
                        <td>Customer NPS drops 15 points when ETA increases mid-delivery. It only increases 3 points when ETA decreases. The asymmetry makes pessimistic ETA the rational choice. DoorDash A/B tested this and saw 12% reduction in support contacts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geographic sharding over global database</td>
                        <td>Data locality, blast radius containment, compliance with data residency laws</td>
                        <td>Cross-region queries are expensive (customer moved from SF to NYC and wants order history)</td>
                        <td>99.9% of queries are within a single region (you order food where you are). The 0.1% cross-region queries (order history for relocated users) can be served from a read-only global secondary index with 1-2 second staleness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-driven over synchronous microservices</td>
                        <td>Loose coupling, independent scaling, fault isolation, event replay</td>
                        <td>Eventual consistency, debugging complexity (distributed tracing required), event ordering challenges</td>
                        <td>An order lifecycle spans 35+ minutes across 8+ services. Synchronous calls would create cascading failure chains. If the notification service is slow, it must not block dispatch. Kafka provides the decoupling. Distributed tracing (Jaeger) addresses the debugging complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Three protocols (REST + WebSocket + gRPC)</td>
                        <td>Optimal protocol per client type, bandwidth efficiency for dashers, real-time push for restaurants</td>
                        <td>Operational complexity (three protocol stacks to maintain, monitor, and debug)</td>
                        <td>A single protocol cannot serve all three client types efficiently. REST for 1.25M GPS updates/sec would require 3x the bandwidth and 5x the server instances. WebSocket for customer browsing would waste connection resources. The right protocol per use case reduces infrastructure cost by 40%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The food delivery system is a <strong>hybrid CP/AP system</strong>. Order state transitions
                    and payment processing use <strong>CP (PostgreSQL)</strong> — consistency is non-negotiable
                    for financial data. If a network partition prevents writing to the primary, order placement
                    fails with an error rather than risk inconsistency.
                    <br /><br />
                    Dasher location tracking and ETA display use <strong>AP (Redis + Cassandra)</strong> —
                    availability is prioritized. If a Redis node is temporarily unreachable, the system continues
                    with slightly stale dasher locations (4-8 seconds old). The customer sees a slightly outdated
                    map position, which is preferable to the tracking page being completely unavailable.
                    <br /><br />
                    This per-subsystem CAP trade-off is a hallmark of well-designed distributed systems. Not
                    every component needs the same consistency guarantee.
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
                  <li><span>1.</span>"Building DoorDash's Real-Time Dispatch Optimization" - DoorDash Engineering Blog</li>
                  <li><span>2.</span>"How DoorDash Manages Delivery Predictions at Scale" - DoorDash Engineering</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 11-12 on stream processing and event sourcing</li>
                  <li><span>4.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on food delivery and nearby service design</li>
                  <li><span>5.</span>"Uber's Real-Time Data Infrastructure" - Uber Engineering — gRPC streaming for location services</li>
                  <li><span>6.</span>"DoorDash's Geospatial Index" - DoorDash Engineering — Redis-based geospatial matching</li>
                  <li><span>7.</span>"How Uber Uses Apache Kafka for Real-Time Matching" - Confluent Blog</li>
                  <li><span>8.</span>"Apache Flink in Production at DoorDash" - Flink Forward Conference Talk</li>
                  <li><span>9.</span>"Building Reliable Food Delivery at Scale" - QCon Talk by DoorDash Principal Engineer</li>
                  <li><span>10.</span>"The H3 Geospatial Indexing System" - Uber Engineering — Hexagonal hierarchical geospatial index</li>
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
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'mongodb', name: 'MongoDB', icon: '🍃' },
                    { id: 'flink', name: 'Apache Flink', icon: '🔄' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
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

export default FoodDeliverySystem;
