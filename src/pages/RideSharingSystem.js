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
  { id: 'geospatial-matching', label: 'Geospatial Matching' },
  { id: 'location-tracking', label: 'Location Tracking' },
  { id: 'surge-pricing', label: 'Surge Pricing' },
  { id: 'eta-routing', label: 'ETA & Route Optimization' },
  { id: 'trip-lifecycle', label: 'Trip Lifecycle' },
  { id: 'supply-positioning', label: 'Supply Positioning' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RideSharingSystem() {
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
            <h1 className="problem-detail__title">Design a Ride-Sharing System (like Uber)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Uber, Lyft, DiDi, Grab, Bolt</span>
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
                    <span className="summary-box__item-value">Design a scalable ride-sharing platform matching riders with nearby drivers in real-time</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100M+ users, 20M daily rides, 5M concurrent drivers, location updates every 4 seconds</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Geospatial matching under 3s, real-time location tracking, surge pricing, ETA accuracy</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, Redis Geospatial, Kafka, PostgreSQL, Cassandra, gRPC, OSRM</span>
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
                  Uber is a ride-sharing platform that connects riders with nearby drivers through a mobile application.
                  Launched in 2010, it has revolutionized urban transportation and now operates in over 10,000 cities
                  across 72 countries. The platform processes <strong>over 20 million trips daily</strong>, tracking
                  the real-time location of millions of drivers simultaneously.
                </p>
                <p>
                  What makes ride-sharing fundamentally different from other system design problems is its
                  <strong> spatial-temporal nature</strong>. Unlike a social network where data is indexed by user IDs,
                  a ride-sharing system must answer the question: {"\""}Who is the best available driver within 5 km
                  of this GPS coordinate, right now?{"\""} This requires geospatial indexing, real-time location
                  streaming, and sub-second matching decisions — all at massive scale.
                </p>
                <p>
                  Designing a system like Uber is one of the most challenging system design interview questions.
                  It tests your ability to handle real-time geospatial data, build low-latency matching algorithms,
                  manage complex state machines (the trip lifecycle), and reason about supply-demand economics
                  through dynamic pricing.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Always start by clarifying the scope with your interviewer. {"\""}Design Uber{"\""} can mean
                    anything from ride matching to food delivery. Focus on the core ride-sharing flow first:
                    ride request, driver matching, real-time tracking, trip completion, and payment. Expand to
                    surge pricing, ETA estimation, and supply positioning if time permits.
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
                  operations. A ride-sharing system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Location ingestion:</strong> Continuously receive and index GPS coordinates from millions of active drivers (write-heavy, real-time).</li>
                  <li><strong>Spatial matching:</strong> Given a rider location, find the optimal nearby driver and pair them (read-heavy, latency-critical).</li>
                  <li><strong>Trip state management:</strong> Track the lifecycle of each ride through discrete states: requested, matched, en-route, in-progress, completed, paid.</li>
                  <li><strong>Pricing and billing:</strong> Calculate fares dynamically based on distance, time, demand, and supply — then process payment atomically.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals the <strong>real-time spatial nature</strong> of
                  the system. Unlike Instagram (read-heavy, eventually consistent), a ride-sharing system must
                  process location updates every 4 seconds from 5 million drivers simultaneously and match
                  riders to drivers within 3 seconds. This observation drives the entire architecture toward
                  in-memory geospatial indexing and event-driven processing.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's"} Perspective</strong>
                    When an interviewer hears you identify that the core challenge is {"\""}spatial-temporal data
                    at scale{"\""} rather than generic CRUD, they immediately know you understand what makes
                    this problem unique compared to other system design questions.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geospatial Matching</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must find the nearest available driver among 5M moving objects in under 3 seconds. Traditional B-tree indexes cannot perform radius queries efficiently. Requires specialized spatial indexes (geohash, quadtree, R-tree).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Location Tracking</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>5M drivers sending GPS updates every 4 seconds equals 1.25M location writes per second. Each update must be indexed for spatial queries within milliseconds. Traditional databases cannot handle this write throughput with spatial indexing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA Estimation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must account for real-time traffic, road closures, historical patterns, and graph-based routing. A naive straight-line distance is useless in cities with one-way streets and highways.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Surge Pricing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must balance supply and demand in real-time across thousands of geographic zones. Too high and riders leave; too low and drivers have no incentive to serve high-demand areas.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trip State Machine</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must handle concurrent state transitions, retries, driver cancellations, and payment failures without data corruption. A classic distributed state machine problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Processing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Integrate with Stripe/Braintree. Hold authorization at ride start, capture at completion. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Geospatial matching and real-time location tracking are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer will spend most of the time probing
                  your spatial indexing and matching strategy.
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
                    <strong>~1.25M location writes/second</strong> — A single PostgreSQL instance handles ~10K writes/sec
                    with good hardware. We need 125x that capacity. This rules out any traditional relational
                    database as the primary location store. We need an in-memory data structure.
                  </li>
                  <li>
                    <strong>Under 3 seconds matching latency</strong> — The matching service must query the spatial index,
                    rank candidates, send offers to drivers, and receive acceptance — all within 3 seconds.
                    This means the spatial query itself must complete in under 50ms.
                  </li>
                  <li>
                    <strong>20M trips/day across 10,000 cities</strong> — Each city has different road networks,
                    traffic patterns, and regulations. The system must be horizontally partitioned by geography.
                  </li>
                  <li>
                    <strong>GPS accuracy of 5-10 meters</strong> — At geohash precision 7 (approximately 150m x150m cells),
                    we can locate drivers to a city block. Precision 8 (approximately 38m x 19m) narrows to
                    a specific street segment but increases index cardinality by 32x.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The {"\""}Why{"\""} Framework</strong>
                    Every technology choice should answer: {"\""}Why this and not something simpler?{"\""} If a simpler
                    solution works, use it. We use <TechTooltip techId="redis">Redis</TechTooltip> Geospatial
                    instead of PostgreSQL PostGIS for driver locations not because Redis is {"\""}better,{"\""} but
                    because PostGIS physically cannot handle 1.25M spatial writes/second with concurrent
                    radius queries. The constraint forced the choice.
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
                        <td>The location tracking service needs 100x more instances than the payment service. A monolith would waste resources by scaling everything together. Also, a location tracking bug should never bring down payment processing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolith, but SOA typically implies shared databases and heavyweight protocols. The location service needs its own in-memory store; the trip service needs its own transactional database. Data ownership must be per-service.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices + Event-Driven</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent deployment, independent scaling, independent data stores. The location service can scale to 500 instances while the payment service stays at 20. Kafka events decouple services: a trip completion event triggers payment, rating, analytics, and driver availability update independently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The microservices + event-driven architecture is chosen because the real-time
                  nature of the system demands it. Location updates flow as a stream (event-driven), matching must
                  react in real-time (event-driven), and trip state transitions trigger cascading actions (event-driven).
                  A request-response monolith would create tight coupling between these fundamentally asynchronous workflows.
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and communication patterns. This gives the interviewer (and you) a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into geospatial matching. Design the spatial index, matching algorithm, and driver selection strategy. This is where you prove depth.',
                    },
                    {
                      title: 'Real-Time Location Pipeline',
                      desc: 'Design the location ingestion, indexing, and query path. This is the highest-throughput component and defines the system\'s performance ceiling.',
                    },
                    {
                      title: 'Trip Lifecycle State Machine',
                      desc: 'Define every state, every transition, and every failure mode. This is the backbone of the business logic.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your Redis cluster handle 1.25M GEOADD/sec? Does your Kafka cluster sustain the event throughput? Numbers catch wishful thinking.',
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
                    Many candidates treat ride-sharing as a standard CRUD application and jump to drawing a
                    generic microservices diagram. Without first understanding that the core challenge is
                    geospatial indexing of moving objects, you will draw the wrong boxes. The thought
                    process above ensures every component exists for a reason you can articulate.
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
                      <li>Riders can request a ride by specifying pickup and dropoff locations</li>
                      <li>System matches riders with the nearest available driver in under 3 seconds</li>
                      <li>Drivers can accept or decline ride requests</li>
                      <li>Both rider and driver see real-time location updates on a map</li>
                      <li>System calculates fare based on distance, time, and dynamic pricing</li>
                      <li>System provides accurate ETA for pickup and destination arrival</li>
                      <li>Riders and drivers can rate each other after trip completion</li>
                      <li>Payment is processed automatically at trip completion</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime SLA)</li>
                      <li>Low latency matching (&lt;3 seconds end-to-end)</li>
                      <li>Location update processing (&lt;100ms per update)</li>
                      <li>Support 5M+ concurrent active drivers</li>
                      <li>Handle 20M+ trips per day globally</li>
                      <li>ETA accuracy within 2 minutes for 90% of trips</li>
                      <li>Strong consistency for payment and trip state</li>
                      <li>Eventual consistency acceptable for location data (4-second staleness)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\""}Matching under 3 seconds{"\""}</strong> — This constraint means we cannot query a
                    traditional database for nearby drivers. A PostGIS radius query on 5M rows takes 200-500ms.
                    Adding network latency, ranking, and driver notification, we would blow past 3 seconds.
                    This forces us to use an in-memory spatial index (<TechTooltip techId="redis">Redis</TechTooltip> Geospatial)
                    where the same query completes in under 2ms.
                    <br /><br />
                    <strong>{"\""}Strong consistency for trips{"\""}</strong> — A trip cannot be in {"\""}completed{"\""} state
                    in the Trip Service while still showing {"\""}in-progress{"\""} in the Payment Service. This
                    is why trip state transitions use synchronous writes to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with
                    ACID guarantees, while location data uses eventually consistent Redis.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core ride-sharing flow: ride request, driver matching,
                    real-time tracking, trip management, and payment. We cover surge pricing and ETA as
                    deep-dives. We will not cover ride pools (shared rides), scheduled rides, or Uber Eats
                    in detail, but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">100M+</div>
                    <div className="estimation-card__label">Monthly Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">20M</div>
                    <div className="estimation-card__label">Daily Trips</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5M</div>
                    <div className="estimation-card__label">Concurrent Drivers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1.25M/s</div>
                    <div className="estimation-card__label">Location Updates</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Location Write QPS</td>
                        <td>5M drivers / 4s interval</td>
                        <td><code>~1,250,000/s</code></td>
                        <td>No disk-based database can handle this. Must use in-memory store (Redis Geospatial).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Location QPS</td>
                        <td>1.25M x 3 (rush hour factor)</td>
                        <td><code>~3,750,000/s</code></td>
                        <td>Even Redis single-node peaks at ~500K ops/s. Need a sharded Redis cluster with 8+ nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Matching QPS</td>
                        <td>20M trips / 86,400s</td>
                        <td><code>~230/s</code></td>
                        <td>Low QPS but each match involves spatial query + ranking + notification. Matching itself is not the bottleneck; the spatial query underneath it is.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Matching QPS</td>
                        <td>230 x 10 (rush hour spike)</td>
                        <td><code>~2,300/s</code></td>
                        <td>Must auto-scale matching service instances. Each match must complete in under 3 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Location Data per Day</td>
                        <td>1.25M/s x 50B per update x 86,400s</td>
                        <td><code>~5.4 TB/day</code></td>
                        <td>Historical location data for analytics/ML. Store in Cassandra or S3 with time-series partitioning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Driver Index Memory</td>
                        <td>5M drivers x 100B (ID + lat/lng + metadata)</td>
                        <td><code>~500 MB</code></td>
                        <td>Easily fits in a single Redis node. But we shard by city/region for query locality and fault isolation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Connections</td>
                        <td>5M drivers + ~2M active riders</td>
                        <td><code>~7M concurrent</code></td>
                        <td>Each WebSocket server handles ~50K connections. Need 140+ WebSocket server instances.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy, Latency-Critical System</strong>
                    Unlike Instagram (read-heavy, eventually consistent), Uber is <strong>write-heavy for
                    location data</strong> (1.25M writes/sec) and <strong>latency-critical for matching</strong> (under
                    3 seconds). This dual constraint means we need an in-memory write path (Redis for location)
                    combined with strong consistency for business-critical state (PostgreSQL for trips). The
                    architecture must serve two fundamentally different data access patterns simultaneously.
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
                      title: 'Why Redis Geospatial for Driver Locations?',
                      desc: 'Constraint: 1.25M location writes/sec + sub-50ms spatial queries. PostgreSQL with PostGIS handles ~10K spatial writes/sec. We need 125x that. Redis GEOADD handles 500K+ ops/sec per node. A sharded Redis cluster with 8 nodes handles 4M ops/sec — enough for peak load. Redis GEORADIUS returns all drivers within a radius in O(N+log(M)) where N is the result count and M is the total members. For a 5km radius in a typical city, this returns in under 2ms.',
                    },
                    {
                      title: 'Why Kafka for Location Streaming?',
                      desc: 'Constraint: 1.25M location events/sec must be consumed by multiple services (location indexer, trip tracker, analytics, ETA engine). If each service pulled from the source, the driver app would be called 4 times per update. Kafka decouples: drivers publish once, and each consumer group (location indexer, analytics, etc.) consumes independently. Kafka also provides buffering — if the analytics consumer falls behind, location indexing is unaffected. A 3-node Kafka cluster handles 2M+ messages/sec.',
                    },
                    {
                      title: 'Why gRPC Between Services (Not REST)?',
                      desc: 'Constraint: The matching service makes 10-20 internal calls per match (spatial query, ETA calculation, pricing, driver profile lookup). At 100ms per REST call (JSON serialization + HTTP overhead), 20 calls would take 2 seconds — consuming most of the 3-second budget. gRPC uses Protocol Buffers (binary serialization, 10x smaller than JSON) and HTTP/2 (multiplexed streams, connection reuse). Each call drops to 5-10ms. 20 calls complete in 100-200ms.',
                    },
                    {
                      title: 'Why a Dedicated Matching Service?',
                      desc: 'Constraint: Matching logic is the most complex business logic in the system. It involves spatial queries, ETA estimation, driver scoring (rating, acceptance rate, vehicle type), fairness constraints (round-robin among nearby drivers), and real-time supply/demand awareness. Embedding this in the API Gateway or Trip Service would create a god service. A dedicated Matching Service can be independently scaled, tested, and iterated (Uber changes their matching algorithm weekly).',
                    },
                    {
                      title: 'Why PostgreSQL for Trips (Not Cassandra)?',
                      desc: 'Constraint: Trip state transitions must be ACID-compliant. When a trip moves to "completed," the fare must be finalized, the driver must be freed, and the payment must be authorized — atomically. If any step fails, all must roll back. Cassandra does not support multi-row transactions. PostgreSQL\'s SERIALIZABLE isolation level guarantees exactly this. The trip write QPS (~230/s) is well within PostgreSQL\'s capacity.',
                    },
                    {
                      title: 'Why WebSockets (Not HTTP Polling)?',
                      desc: 'Constraint: Riders see driver location update in real-time (every 4 seconds). With HTTP polling, 2M active riders polling every 4 seconds equals 500K requests/sec of pure overhead. Each request creates a new TCP connection, TLS handshake, and HTTP header overhead (~2KB). WebSockets maintain a persistent connection — the server pushes 50-byte location updates with zero overhead. Bandwidth drops by 40x.',
                    },
                    {
                      title: 'Why Geographic Sharding?',
                      desc: 'Constraint: A driver in New York will never be matched with a rider in London. Spatial queries are inherently local. By sharding the driver location index by city/region, each Redis shard contains only the drivers in one geographic region. This means spatial queries scan a smaller dataset (50K drivers in a city vs. 5M globally), improving query latency by 100x. It also provides fault isolation — a Redis node failure in NYC does not affect Tokyo.',
                    },
                    {
                      title: 'Why a Separate Pricing Engine?',
                      desc: 'Constraint: Pricing changes constantly based on real-time supply/demand. Uber updates surge multipliers every 2 minutes per geographic zone. This is a separate computation pipeline (demand prediction, supply counting, multiplier calculation) that runs on its own schedule, independent of ride requests. Coupling it with the Trip Service would mean redeploying trip logic every time a pricing formula changes. A dedicated Pricing Engine also enables A/B testing of pricing strategies without affecting ride matching.',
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
                    Notice that we did not start with {"\""}let us use Kafka{"\""} or {"\""}let us use Redis.{"\""} We started
                    with constraints (1.25M writes/sec, 3-second matching, ACID trips) and derived the technology choices.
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
                  Now that we have justified every component, let us see how they connect. The system uses a{' '}
                  <strong>microservices + event-driven architecture</strong> organized around the core ride-sharing
                  flow. Data flows through multiple paths: the location streaming path (high-throughput, eventually
                  consistent), the ride matching path (latency-critical), and the trip management path (ACID-compliant).
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(148, 163, 184, 0.1)', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, display: 'block', margin: '0 auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                      <linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <rect width="1000" height="720" fill="url(#grid)" />

                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Ride-Sharing System Architecture</text>

                    {/* Client Layer */}
                    <rect x="60" y="50" width="180" height="50" rx="10" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="150" y="72" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Rider App</text>
                    <text x="150" y="88" textAnchor="middle" fill="#64748b" fontSize="9">iOS / Android / Web</text>

                    <rect x="760" y="50" width="180" height="50" rx="10" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="850" y="72" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Driver App</text>
                    <text x="850" y="88" textAnchor="middle" fill="#64748b" fontSize="9">GPS Streaming / WebSocket</text>

                    {/* API Gateway */}
                    <rect x="350" y="130" width="300" height="50" rx="10" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="500" y="152" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">API Gateway</text>
                    <text x="500" y="168" textAnchor="middle" fill="#64748b" fontSize="9">Auth, Rate Limiting, Routing, Load Balancing</text>

                    {/* Arrows from clients to gateway */}
                    <line x1="150" y1="100" x2="400" y2="130" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,3" opacity="0.6" />
                    <line x1="850" y1="100" x2="600" y2="130" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,3" opacity="0.6" />

                    {/* Service Layer */}
                    {/* Matching Service */}
                    <rect x="60" y="230" width="170" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" filter="url(#glow)" />
                    <text x="145" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Matching Service</text>
                    <text x="145" y="272" textAnchor="middle" fill="#64748b" fontSize="9">Spatial Query + Ranking</text>

                    {/* Trip Service */}
                    <rect x="260" y="230" width="170" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="345" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Trip Service</text>
                    <text x="345" y="272" textAnchor="middle" fill="#64748b" fontSize="9">State Machine / ACID</text>

                    {/* Location Tracker */}
                    <rect x="460" y="230" width="170" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="545" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Location Tracker</text>
                    <text x="545" y="272" textAnchor="middle" fill="#64748b" fontSize="9">GPS Ingestion / Indexing</text>

                    {/* Payment Service */}
                    <rect x="660" y="230" width="150" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="735" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Payment Service</text>
                    <text x="735" y="272" textAnchor="middle" fill="#64748b" fontSize="9">Billing / Stripe</text>

                    {/* Notification Service */}
                    <rect x="840" y="230" width="140" height="60" rx="10" fill="rgba(16,185,129,0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="910" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Notification Svc</text>
                    <text x="910" y="272" textAnchor="middle" fill="#64748b" fontSize="9">Push / SMS / WebSocket</text>

                    {/* Arrows from gateway to services */}
                    <line x1="420" y1="180" x2="145" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="460" y1="180" x2="345" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="540" y1="180" x2="545" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />
                    <line x1="580" y1="180" x2="735" y2="230" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3" opacity="0.5" />

                    {/* Engine Layer */}
                    {/* ETA Engine */}
                    <rect x="80" y="340" width="160" height="55" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="160" y="363" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">ETA Engine</text>
                    <text x="160" y="379" textAnchor="middle" fill="#64748b" fontSize="9">OSRM / Traffic / Dijkstra</text>

                    {/* Pricing Engine */}
                    <rect x="270" y="340" width="160" height="55" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="350" y="363" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Pricing Engine</text>
                    <text x="350" y="379" textAnchor="middle" fill="#64748b" fontSize="9">Surge / Dynamic Pricing</text>

                    {/* Supply Positioning */}
                    <rect x="460" y="340" width="170" height="55" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="545" y="363" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Supply Positioning</text>
                    <text x="545" y="379" textAnchor="middle" fill="#64748b" fontSize="9">Demand Prediction / Heatmaps</text>

                    {/* Arrows from services to engines */}
                    <line x1="145" y1="290" x2="160" y2="340" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
                    <line x1="145" y1="290" x2="350" y2="340" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
                    <line x1="345" y1="290" x2="160" y2="340" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />

                    {/* Kafka Event Bus */}
                    <rect x="140" y="430" width="720" height="45" rx="10" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="500" y="452" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Kafka Event Bus</text>
                    <text x="500" y="466" textAnchor="middle" fill="#64748b" fontSize="9">Location Events | Trip Events | Payment Events | Pricing Events</text>

                    {/* Arrows to Kafka */}
                    <line x1="345" y1="290" x2="345" y2="430" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="545" y1="290" x2="545" y2="430" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="735" y1="290" x2="735" y2="430" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />

                    {/* Data Layer */}
                    {/* Redis Geospatial */}
                    <rect x="60" y="520" width="170" height="60" rx="10" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.5" filter="url(#glow)" />
                    <text x="145" y="543" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Redis Geospatial</text>
                    <text x="145" y="559" textAnchor="middle" fill="#64748b" fontSize="9">Driver Location Index</text>
                    <text x="145" y="572" textAnchor="middle" fill="#64748b" fontSize="8">GEOADD / GEORADIUS</text>

                    {/* PostgreSQL */}
                    <rect x="260" y="520" width="160" height="60" rx="10" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="340" y="543" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="340" y="559" textAnchor="middle" fill="#64748b" fontSize="9">Trips / Users / Payments</text>
                    <text x="340" y="572" textAnchor="middle" fill="#64748b" fontSize="8">ACID Transactions</text>

                    {/* Cassandra */}
                    <rect x="450" y="520" width="160" height="60" rx="10" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="530" y="543" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="600">Cassandra</text>
                    <text x="530" y="559" textAnchor="middle" fill="#64748b" fontSize="9">Location History</text>
                    <text x="530" y="572" textAnchor="middle" fill="#64748b" fontSize="8">Time-Series Partitioning</text>

                    {/* Elasticsearch */}
                    <rect x="640" y="520" width="160" height="60" rx="10" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="720" y="543" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="720" y="559" textAnchor="middle" fill="#64748b" fontSize="9">Trip Search / Analytics</text>
                    <text x="720" y="572" textAnchor="middle" fill="#64748b" fontSize="8">Geo Aggregations</text>

                    {/* S3 */}
                    <rect x="830" y="520" width="140" height="60" rx="10" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="900" y="543" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">S3</text>
                    <text x="900" y="559" textAnchor="middle" fill="#64748b" fontSize="9">Trip Receipts / Logs</text>
                    <text x="900" y="572" textAnchor="middle" fill="#64748b" fontSize="8">Long-term Storage</text>

                    {/* Arrows from Kafka to data stores */}
                    <line x1="300" y1="475" x2="145" y2="520" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="400" y1="475" x2="340" y2="520" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="500" y1="475" x2="530" y2="520" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="600" y1="475" x2="720" y2="520" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />

                    {/* Monitoring Layer */}
                    <rect x="200" y="630" width="600" height="45" rx="10" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.3)" strokeWidth="1" />
                    <text x="500" y="652" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Monitoring: Prometheus + Grafana</text>
                    <text x="500" y="666" textAnchor="middle" fill="#64748b" fontSize="9">Matching Latency | Location Lag | Trip State Distribution | ETA Accuracy</text>

                    {/* Connection arrows from services to Redis */}
                    <line x1="145" y1="290" x2="145" y2="520" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,3" opacity="0.6" />
                    <text x="110" y="410" fill="#fca5a5" fontSize="8" transform="rotate(-90, 110, 410)">GEORADIUS</text>

                    {/* Connection from Location Tracker to Redis */}
                    <line x1="510" y1="290" x2="200" y2="520" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="6,3" opacity="0.5" />
                    <text x="380" y="410" fill="#fca5a5" fontSize="8">GEOADD</text>

                    {/* Legend */}
                    <rect x="60" y="690" width="10" height="10" rx="2" fill="#3b82f6" opacity="0.6" />
                    <text x="76" y="699" fill="#94a3b8" fontSize="9">Client Layer</text>
                    <rect x="170" y="690" width="10" height="10" rx="2" fill="#10b981" opacity="0.6" />
                    <text x="186" y="699" fill="#94a3b8" fontSize="9">Services</text>
                    <rect x="250" y="690" width="10" height="10" rx="2" fill="#f59e0b" opacity="0.6" />
                    <text x="266" y="699" fill="#94a3b8" fontSize="9">Engines</text>
                    <rect x="330" y="690" width="10" height="10" rx="2" fill="#ef4444" opacity="0.6" />
                    <text x="346" y="699" fill="#94a3b8" fontSize="9">Event Bus + Data</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer (Rider App + Driver App)',
                      desc: 'Two distinct mobile apps with different responsibilities. Rider App: request rides, view ETA, track driver, process payment. Driver App: receive ride offers, navigate, stream GPS location every 4 seconds via WebSocket. Why WebSocket instead of HTTP polling? A driver sending location every 4 seconds via HTTP would create 21,600 TCP connections per day per driver. WebSocket maintains one persistent connection. At 5M drivers, this saves 108 billion unnecessary TCP handshakes per day.',
                    },
                    {
                      title: 'Edge Layer (API Gateway + Load Balancer)',
                      desc: 'API Gateway handles JWT authentication, rate limiting (prevent ride-request spam), and intelligent routing. WebSocket connections from driver apps bypass the API Gateway and connect directly to the Location Tracker via dedicated WebSocket servers. Why separate WebSocket servers? Because WebSocket connections are stateful and long-lived, while REST API calls are stateless and short-lived. Mixing them on the same servers makes scaling and deployment complex.',
                    },
                    {
                      title: 'Service Layer (5 Core Microservices)',
                      desc: 'Matching Service (find and assign drivers), Trip Service (manage ride lifecycle), Location Tracker (ingest and index GPS data), Payment Service (billing and settlements), Notification Service (push notifications and real-time updates). Each service communicates via gRPC for synchronous calls and Kafka for asynchronous events. Why gRPC? Because the matching service makes 10-20 internal calls per ride request and needs sub-10ms per call.',
                    },
                    {
                      title: 'Engine Layer (ETA, Pricing, Supply)',
                      desc: 'Three specialized computation engines that run on their own schedules. ETA Engine: pre-computes travel times using OSRM and real-time traffic data. Pricing Engine: recalculates surge multipliers every 2 minutes per zone. Supply Positioning Engine: predicts demand 30 minutes ahead and suggests driver repositioning. These are separated from core services because they are computationally intensive and operate on different time horizons.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Kafka serves as the central nervous system. Location events (1.25M/s), trip state change events (230/s), payment events, and pricing update events all flow through Kafka. Each consumer group processes events independently. Why Kafka over RabbitMQ? Kafka\'s log-based architecture handles 1.25M msgs/sec sustainably. RabbitMQ\'s message broker model struggles above 100K msgs/sec because it must track individual message acknowledgments.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'Redis Geospatial for real-time driver locations (write: 1.25M/s, read: sub-2ms spatial queries). PostgreSQL for trip data, user profiles, and payments (ACID transactions). Cassandra for location history (5.4TB/day time-series data). Elasticsearch for trip search and geo-analytics. S3 for trip receipts, driver documents, and long-term logs. Each store is chosen for its specific access pattern — no single database excels at all of them.',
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

          {/* ============ GEOSPATIAL MATCHING ============ */}
          <section id="geospatial-matching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📍</span>
                  Deep Dive: Geospatial Matching
                </h2>
                <p>
                  The matching engine is the heart of the ride-sharing system. It must answer the question:
                  {"\""}Given a rider at coordinates (40.7128, -74.0060), which available driver should be assigned
                  to this ride?{"\""} This is not a simple {"\""}find the nearest point{"\""} problem — it involves spatial
                  indexing, multi-criteria ranking, and real-time constraints.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Geohashing: Turning 2D Coordinates into 1D Lookups
                </h3>
                <p>
                  The fundamental challenge: a standard B-tree index (used by PostgreSQL, MySQL) sorts data in
                  one dimension. GPS coordinates are two-dimensional (latitude, longitude). A B-tree can efficiently
                  find all rows where <code>latitude = 40.7</code>, but cannot efficiently find all rows where
                  <code> latitude BETWEEN 40.7 AND 40.8 AND longitude BETWEEN -74.1 AND -74.0</code> — this requires
                  a full scan of one dimension.
                </p>
                <p>
                  <strong>Geohashing</strong> solves this by encoding a 2D coordinate into a 1D string. The algorithm
                  recursively bisects the world into quadrants, alternating between longitude and latitude splits.
                  Each split appends a bit (0 for left/bottom, 1 for right/top). After sufficient splits, the
                  resulting binary string is Base32-encoded into a human-readable hash like <code>dr5ru7</code>.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Geohash Precision</th>
                        <th>Cell Size</th>
                        <th>Use Case</th>
                        <th>Why This Precision</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4 characters</td>
                        <td>~39km x 19.5km</td>
                        <td>Regional supply/demand monitoring</td>
                        <td>A metro area fits in 1-4 cells. Good for surge pricing zones and demand prediction at the city level.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5 characters</td>
                        <td>~4.9km x 4.9km</td>
                        <td>Initial driver search radius</td>
                        <td>A 5km radius is the typical maximum pickup distance. Querying one geohash-5 cell plus its 8 neighbors covers a 15km x 15km area.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>6 characters</td>
                        <td>~1.2km x 0.6km</td>
                        <td>Fine-grained driver ranking</td>
                        <td>Within this cell, ETA differences between drivers are minutes, not seconds. Useful for ranking the top 5 candidates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>7 characters</td>
                        <td>~150m x 150m</td>
                        <td>Precise pickup coordination</td>
                        <td>At this precision, the driver and rider are on the same block. Used for the final {"\""}arrive at pickup{"\""} navigation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Quadtrees: An Alternative Spatial Index
                </h3>
                <p>
                  While geohashing is used for the primary lookup, <strong>quadtrees</strong> provide a complementary
                  approach for dynamic spatial partitioning. A quadtree recursively divides 2D space into four
                  quadrants. When a quadrant contains more than a threshold number of drivers (e.g., 100),
                  it splits into four children. Sparse areas remain as large cells; dense areas (airports,
                  downtown) subdivide into tiny cells.
                </p>
                <p>
                  <strong>Why both geohash and quadtree?</strong>{' '}
                  <TechTooltip techId="redis">Redis</TechTooltip> Geospatial uses geohashing internally for its
                  GEOADD/GEORADIUS operations — this handles the hot path (find drivers within 5km). The quadtree
                  is used by the Supply Positioning engine to define variable-size demand zones: downtown Manhattan
                  might be subdivided into 200m cells while rural New Jersey uses 10km cells.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Matching Algorithm: Step by Step
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Spatial Query (2ms)',
                      desc: 'Call Redis GEORADIUS with rider\'s coordinates and a 5km radius. Redis returns all available driver IDs within the radius, sorted by distance. Typical result: 10-50 drivers in urban areas. If fewer than 3 results, expand radius to 8km and retry.',
                    },
                    {
                      title: 'Step 2: Filter Candidates (1ms)',
                      desc: 'Remove drivers who are: already on a trip, have a vehicle type mismatch (rider requested UberX but driver is UberXL), have low acceptance rates (<60%), or are heading away from the rider (vector dot product of driver heading and rider direction is negative).',
                    },
                    {
                      title: 'Step 3: ETA Estimation (10-30ms)',
                      desc: 'For top 5 candidates (by straight-line distance), call the ETA Engine with (driver_location, rider_location) pairs. ETA uses OSRM (Open Source Routing Machine) with real-time traffic overlays. Returns actual driving time, not straight-line distance. A driver 3km away on the highway may arrive faster than one 1km away in traffic.',
                    },
                    {
                      title: 'Step 4: Score and Rank (1ms)',
                      desc: 'Score = w1 * (1/ETA) + w2 * driver_rating + w3 * acceptance_rate + w4 * fairness_bonus. The fairness_bonus ensures drivers who have waited longest get priority (prevents starvation). Weights are tuned via A/B testing. Select the top-scored driver.',
                    },
                    {
                      title: 'Step 5: Dispatch Offer (via WebSocket)',
                      desc: 'Send a ride offer to the selected driver via their WebSocket connection. Driver has 15 seconds to accept. If declined or timed out, offer goes to the next-ranked driver. After 3 rejections, notify the rider that no drivers are available and suggest trying again.',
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
                    <strong>Why Not Just Nearest Driver?</strong>
                    <br />
                    The nearest driver by straight-line distance is often not the best choice. A driver 500m
                    away across a river with no nearby bridge has a 15-minute ETA. A driver 2km away on the
                    same road has a 3-minute ETA. This is why Step 3 (ETA estimation with actual road network)
                    is essential. Uber found that switching from nearest-distance to nearest-ETA matching
                    reduced average pickup times by 20%.
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Matching Latency Budget</strong>
                    <br />
                    Total budget: 3 seconds. Spatial query: 2ms. Filtering: 1ms. ETA calls (5 parallel): 30ms.
                    Scoring: 1ms. WebSocket dispatch: 5ms. Driver decision: up to 15 seconds. With 3 retries,
                    worst case is 45 seconds. But 85% of rides are matched on the first offer, so the p85
                    latency is under 16 seconds total (with 15s driver acceptance window).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LOCATION TRACKING ============ */}
          <section id="location-tracking">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛰️</span>
                  Deep Dive: Location Tracking and Updates
                </h2>
                <p>
                  The location tracking pipeline is the highest-throughput component in the system. It must
                  ingest <strong>1.25 million GPS updates per second</strong>, index each update for spatial
                  queries within milliseconds, and forward relevant updates to riders tracking their driver.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why 4-Second Update Interval?
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Interval</th>
                        <th>Updates/sec (5M drivers)</th>
                        <th>UX Quality</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1 second</td>
                        <td>5,000,000</td>
                        <td>Smooth animation, 0.5% battery drain increase</td>
                        <td style={{ color: '#ef4444' }}>Too expensive at 5M drivers. Would need 40+ Redis nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4 seconds</td>
                        <td>1,250,000</td>
                        <td>Slightly jerky on map, but interpolated client-side. Acceptable.</td>
                        <td style={{ color: '#10b981' }}>Optimal trade-off. 8-10 Redis nodes at peak.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10 seconds</td>
                        <td>500,000</td>
                        <td>Noticeable teleportation on map. Poor rider experience.</td>
                        <td style={{ color: '#ef4444' }}>Too slow. Driver appears to jump between locations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30 seconds</td>
                        <td>167,000</td>
                        <td>Driver location severely outdated. Matching accuracy degrades.</td>
                        <td style={{ color: '#ef4444' }}>Matching a driver who was at a location 30 seconds ago is useless in a city.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Location Ingestion Pipeline
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Driver App Sends GPS (every 4s)',
                      desc: 'The driver app captures GPS coordinates from the device sensor and sends a compact payload via WebSocket: {driver_id, lat, lng, heading, speed, timestamp}. Payload size: ~50 bytes. At 1.25M/sec, total bandwidth: ~62.5 MB/s inbound.',
                    },
                    {
                      title: 'WebSocket Server Receives and Batches',
                      desc: 'A fleet of 140+ WebSocket servers each handle ~35K persistent connections. Incoming location updates are batched into micro-batches (every 100ms) and published to Kafka as a single message per batch. This reduces Kafka message count by 10x while adding only 100ms of latency.',
                    },
                    {
                      title: 'Kafka Distributes to Consumer Groups',
                      desc: <>
                        <TechTooltip techId="kafka">Kafka</TechTooltip> topic: <code>driver-locations</code> with 256 partitions.
                        Partitioned by <code>city_id</code> to ensure all drivers in a city go to the same consumer
                        within each consumer group. Three consumer groups: (1) Location Indexer, (2) Trip Tracker,
                        (3) Analytics Pipeline. Each group processes independently.
                      </>,
                    },
                    {
                      title: 'Location Indexer Updates Redis',
                      desc: <>
                        The Location Indexer consumer calls <TechTooltip techId="redis">Redis</TechTooltip>{' '}
                        <code>GEOADD</code> to update the driver{"'"}s position in the geospatial index. Redis uses a
                        sorted set with geohash-encoded scores, making GEOADD an O(log N) operation. At 1.25M/s,
                        this is the heaviest write load in the system. We shard Redis by city: NYC drivers in shard-1,
                        LA drivers in shard-2, etc.
                      </>,
                    },
                    {
                      title: 'Trip Tracker Forwards to Riders',
                      desc: 'The Trip Tracker consumer checks if the driver is currently on an active trip. If yes, it looks up the associated rider and pushes the location update to the rider\'s WebSocket connection. This creates the real-time "driver approaching" animation on the rider\'s map. Only active trip locations are forwarded — idle driver locations are indexed but not streamed to any rider.',
                    },
                    {
                      title: 'Analytics Pipeline Persists to Cassandra',
                      desc: <>
                        The Analytics consumer writes all location data to <TechTooltip techId="cassandra">Cassandra</TechTooltip> for
                        historical analysis. Partition key: <code>(driver_id, date)</code>. Clustering key: <code>timestamp</code>.
                        This stores the full trajectory of every driver every day. Used for: route optimization ML training,
                        driver fraud detection (GPS spoofing), and traffic pattern analysis. Writes: 5.4 TB/day.
                      </>,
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
                    <strong>Client-Side Location Interpolation</strong>
                    <br />
                    Since location updates arrive every 4 seconds, the rider{"'"}s map would show the driver jumping
                    between positions. The client app uses <strong>linear interpolation</strong> to animate the driver
                    icon smoothly between known positions. The client receives position P1 at T=0s and P2 at T=4s,
                    then animates along the vector from P1 to P2 over 4 seconds. This creates the illusion of
                    real-time tracking while only consuming 1/4 the bandwidth of 1-second updates.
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
                  Deep Dive: Surge Pricing and Dynamic Pricing
                </h2>
                <p>
                  Surge pricing is the economic mechanism that balances supply and demand in real-time. When
                  demand exceeds supply in a geographic zone, prices increase to incentivize more drivers to
                  enter the zone and to reduce marginal ride requests. Without surge, high-demand areas would
                  have zero available drivers and 100% request failure rates.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Supply-Demand Algorithm
                </h3>
                <p>
                  The Pricing Engine divides each city into hexagonal zones (H3 grid cells, approximately 1km
                  across). Every 2 minutes, for each zone, it computes:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Surge Multiplier Calculation (per zone, every 2 minutes)
function calculateSurgeMultiplier(zone_id):
    // Count active riders requesting rides in this zone
    demand = countRideRequests(zone_id, last_5_minutes) / 5  // requests per minute

    // Count available (idle) drivers in this zone
    supply = countAvailableDrivers(zone_id)  // from Redis Geospatial

    // Supply-demand ratio
    ratio = demand / max(supply, 1)  // avoid division by zero

    // Surge curve: exponential growth above threshold
    if ratio <= 0.8:
        return 1.0          // No surge: supply exceeds demand
    elif ratio <= 1.2:
        return 1.0 + (ratio - 0.8) * 0.5   // Mild: 1.0x - 1.2x
    elif ratio <= 2.0:
        return 1.2 + (ratio - 1.2) * 1.25  // Moderate: 1.2x - 2.2x
    elif ratio <= 4.0:
        return 2.2 + (ratio - 2.0) * 0.9   // High: 2.2x - 4.0x
    else:
        return min(ratio * 1.1, 8.0)        // Cap at 8.0x (regulatory)

    // Smooth with exponential moving average to prevent oscillation
    prev = getSurgeMultiplier(zone_id)
    return 0.7 * calculated + 0.3 * prev`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Hexagonal Zones (H3)?
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Grid Type</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Square Grid</td>
                        <td style={{ color: '#f59e0b' }}>Partial</td>
                        <td>Diagonal neighbors are 1.41x farther than edge neighbors. This creates artifacts: surge can appear in a diagonal cell while the adjacent cell has no surge, confusing drivers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geohash Rectangles</td>
                        <td style={{ color: '#f59e0b' }}>Partial</td>
                        <td>Geohash cells are rectangular, not square. At high latitudes, cells become very elongated. This distorts supply/demand measurements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>H3 Hexagons</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>All neighbors are equidistant (no diagonal problem). Uniform area across latitudes. Hierarchical (each hex contains 7 child hexes at the next resolution). Uber invented H3 specifically for this use case.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Preventing Surge Oscillation
                </h3>
                <p>
                  A naive surge algorithm creates oscillation: prices spike, riders stop requesting, prices drop,
                  riders flood back, prices spike again. This {"\""}sawtooth{"\""} pattern is bad for both riders and drivers.
                  We use three stabilization techniques:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Exponential Moving Average (EMA):</strong> Each new surge multiplier is blended with
                    the previous value (70% new, 30% old). This dampens sudden spikes and smooths the curve.
                  </li>
                  <li>
                    <strong>Ramp-up/Ramp-down asymmetry:</strong> Surge increases can happen quickly (within 2 minutes)
                    but decreases are gradual (over 10 minutes). This prevents premature price drops that would
                    cause drivers to leave a zone before demand is truly satisfied.
                  </li>
                  <li>
                    <strong>Demand prediction:</strong> The ML model predicts demand 15-30 minutes ahead (using
                    historical patterns, events, weather). Surge begins ramping up <em>before</em> demand materializes,
                    attracting drivers preemptively.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Regulatory Constraints</strong>
                    <br />
                    Many jurisdictions cap surge pricing (e.g., 3x max in some US states, banned entirely in
                    some Indian cities during emergencies). The Pricing Engine must be configurable per city
                    with regulatory caps. During declared emergencies (hurricanes, earthquakes), surge is
                    automatically disabled — this is not just ethical but legally required.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ETA & ROUTING ============ */}
          <section id="eta-routing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗺️</span>
                  Deep Dive: ETA and Route Optimization
                </h2>
                <p>
                  ETA (Estimated Time of Arrival) is shown to riders at multiple points: before requesting
                  a ride ({"\""}drivers are 3 min away{"\""}) , after matching ({"\""}your driver arrives in 4 min{"\""} ),
                  and during the trip ({"\""}arriving in 12 min{"\""} ). Inaccurate ETAs directly erode user trust.
                  Uber targets 90% of ETAs to be accurate within 2 minutes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Routing Stack
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Road Network Graph (OSRM)',
                      desc: 'The foundation is a directed graph where nodes are intersections and edges are road segments with weights (travel time). OSRM (Open Source Routing Machine) pre-processes OpenStreetMap data into a contraction hierarchy — a pre-computed shortcut graph that answers shortest-path queries in 1-5ms instead of Dijkstra\'s 100-500ms on the raw graph.',
                    },
                    {
                      title: 'Real-Time Traffic Overlay',
                      desc: 'OSRM\'s static edge weights are adjusted with real-time traffic data. Source: aggregated GPS speeds from active drivers. For each road segment, we compute the 85th percentile speed from all drivers who traversed it in the last 10 minutes. Segments with no recent data fall back to historical averages for that time-of-day and day-of-week.',
                    },
                    {
                      title: 'ML-Based ETA Correction',
                      desc: 'Even with real-time traffic, OSRM underestimates ETAs by 15-20% (it does not account for traffic lights, parking maneuvers, or rider wait time). A gradient-boosted tree model is trained on millions of historical trips to learn a correction factor. Features: OSRM raw ETA, time of day, weather, pickup location type (airport vs. residential), driver historical speed.',
                    },
                    {
                      title: 'Continuous ETA Updates',
                      desc: 'Once a trip starts, ETA is recalculated every 30 seconds using the driver\'s current position, current traffic, and remaining route. If the driver deviates from the suggested route, a new route is computed instantly. The rider sees the ETA count down (or up, in traffic) in real-time.',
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
                  Dijkstra vs. Contraction Hierarchies vs. A*
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Query Time</th>
                        <th>Pre-processing</th>
                        <th>Fits?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{"Dijkstra's"} Algorithm</td>
                        <td>100-500ms per query</td>
                        <td>None</td>
                        <td style={{ color: '#ef4444' }}>Too slow. At 2,300 matching requests/sec peak, each needing 5 ETA calls, we would need 11,500 routing queries/sec. At 300ms each, that is 3,450 CPU-seconds per second.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A* Search</td>
                        <td>20-100ms per query</td>
                        <td>None (uses heuristic)</td>
                        <td style={{ color: '#f59e0b' }}>3-5x faster than Dijkstra with a good heuristic, but still too slow for 11,500 queries/sec without massive parallelism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contraction Hierarchies (CH)</td>
                        <td>1-5ms per query</td>
                        <td>Hours (one-time per graph update)</td>
                        <td style={{ color: '#10b981' }}>100x faster than Dijkstra. 11,500 queries/sec at 3ms each equals 34.5 CPU-seconds/sec — handled by a 40-core server. Pre-processing runs overnight when the road graph changes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>ETA Accuracy Metrics</strong>
                    <br />
                    Uber measures ETA accuracy with three metrics:
                    <strong> Mean Absolute Error (MAE)</strong> — average absolute difference between predicted and actual arrival time (target: under 2 minutes).
                    <strong> P90 Error</strong> — 90% of predictions are within this error (target: 3 minutes).
                    <strong> Directional bias</strong> — whether the system systematically over- or under-estimates (target: symmetric). Over-estimation is slightly preferred because riders tolerate early arrivals better than late ones.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRIP LIFECYCLE ============ */}
          <section id="trip-lifecycle">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Deep Dive: Trip Lifecycle Management
                </h2>
                <p>
                  Every ride passes through a deterministic state machine. State transitions must be
                  <strong> atomic and idempotent</strong> — a network retry should never create a duplicate charge
                  or assign two drivers to the same rider. The Trip Service manages this state machine with{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> ACID transactions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Trip State Machine
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Triggered By</th>
                        <th>Actions</th>
                        <th>Failure Handling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>REQUESTED</td>
                        <td>Rider taps {"\""}Request Ride{"\"" }</td>
                        <td>Create trip record in PostgreSQL. Call Matching Service. Start 60-second timeout.</td>
                        <td>If no driver matched within 60s, transition to CANCELLED. Refund any hold.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MATCHED</td>
                        <td>Driver accepts ride offer</td>
                        <td>Update trip with driver_id. Mark driver as unavailable in Redis. Notify rider with driver details and ETA. Start driver tracking for rider.</td>
                        <td>If driver cancels before pickup, re-enter REQUESTED state and re-run matching. Increment driver cancel count.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EN_ROUTE_PICKUP</td>
                        <td>Matching confirmed, driver heading to rider</td>
                        <td>Stream driver location to rider. Update ETA every 30 seconds. Detect if driver is deviating from route.</td>
                        <td>If driver is stationary for more than 5 minutes, auto-prompt with {"\""}Are you still heading to pickup?{"\""}</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ARRIVED_PICKUP</td>
                        <td>Driver GPS within 100m of pickup for 30+ seconds</td>
                        <td>Notify rider {"\""}Your driver has arrived.{"\""} Start 5-minute wait timer. Driver can mark {"\""}Rider not found{"\""} after 5 minutes.</td>
                        <td>If rider does not appear in 5 minutes, charge cancellation fee. Driver freed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IN_PROGRESS</td>
                        <td>Driver taps {"\""}Start Trip{"\"" }</td>
                        <td>Record trip_start_time and start_location. Begin fare meter (distance + time). Authorize payment hold for estimated fare.</td>
                        <td>If payment hold fails, notify driver to collect cash or cancel. Critical: never start a trip without a valid payment method.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>COMPLETED</td>
                        <td>Driver taps {"\""}End Trip{"\""} at destination</td>
                        <td>Record end_time and end_location. Calculate final fare. Capture payment. Mark driver available. Prompt both parties for rating. Publish TripCompleted event to Kafka.</td>
                        <td>If payment capture fails, retry 3 times. If still failing, queue for manual review. Never block the driver from their next ride.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CANCELLED</td>
                        <td>Rider or driver cancels, or timeout</td>
                        <td>Determine cancellation fee (based on who cancelled and when). Release payment hold. Free driver. Update cancellation metrics.</td>
                        <td>Idempotent: multiple cancel requests for the same trip result in one cancellation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why PostgreSQL for Trip State (Not Event Sourcing)?
                </h3>
                <p>
                  Event sourcing (storing every state change as an immutable event and deriving current state
                  by replaying events) is a valid alternative. However, for trip management, it adds
                  unnecessary complexity. The trip lifecycle has at most 7 states and 10 transitions — this
                  is simple enough for a single <code>UPDATE trips SET state = $1 WHERE trip_id = $2 AND state = $3</code>{' '}
                  with optimistic concurrency control. The <code>AND state = $3</code> clause ensures that only
                  the expected transition happens — if two concurrent requests try to transition the same trip,
                  only one succeeds.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Idempotency in Trip Operations</strong>
                    <br />
                    Every trip state transition includes a <code>transition_id</code> (UUID generated client-side).
                    The Trip Service stores processed transition IDs in a deduplication table. If the same
                    transition_id is received twice (due to network retry), the second request returns the
                    same response without re-executing the transition. This prevents double-charging riders
                    and double-assigning drivers. At Uber{"'"}s scale, approximately 2-3% of requests are retries.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SUPPLY POSITIONING ============ */}
          <section id="supply-positioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Deep Dive: Supply Positioning
                </h2>
                <p>
                  Supply positioning solves the problem of <strong>driver idle time and rider wait time
                  simultaneously</strong>. If all idle drivers congregate at the airport while downtown has
                  zero supply, downtown riders wait 15 minutes while airport drivers earn nothing. The Supply
                  Positioning engine predicts where demand will appear and guides idle drivers there preemptively.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Demand Prediction Model
                </h3>
                <p>
                  The ML model predicts ride demand per zone for the next 15-30 minutes using:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Weight</th>
                        <th>Why This Feature Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Historical demand (same hour, same day-of-week)</td>
                        <td>High</td>
                        <td>Monday 8am demand is remarkably consistent week over week. The commute pattern is the strongest signal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-time demand trend (last 15 min)</td>
                        <td>High</td>
                        <td>If requests in a zone doubled in the last 15 minutes, demand is likely still rising. Captures concert/event endings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weather conditions</td>
                        <td>Medium</td>
                        <td>Rain increases ride demand by 30-50% in most cities. Snow increases it by 100%+. API integration with weather services.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Local events (concerts, sports)</td>
                        <td>Medium</td>
                        <td>A stadium with 50,000 attendees at game-end creates a demand spike in one zone. Event calendars are integrated.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Nearby zone spillover</td>
                        <td>Low</td>
                        <td>High surge in one zone pushes some riders to request from adjacent zones. Models the spatial diffusion of demand.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Driver Heat Maps and Incentives
                </h3>
                <p>
                  The driver app displays a <strong>heat map</strong> overlay showing zones with predicted high demand.
                  The color gradient represents expected earnings: cool blue (low demand, low earnings) to hot
                  red (high demand, high earnings with surge). This gives drivers information to make their own
                  positioning decisions.
                </p>
                <p>
                  For more direct positioning, the system offers <strong>quest incentives</strong>: {"\""}Complete 3 rides
                  in Zone X between 5pm-7pm for a $15 bonus.{"\""} These are generated by the Supply Positioning
                  engine based on predicted supply gaps and tuned so the incentive cost is less than the revenue
                  gained from additional completed rides.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🗺️',
                      title: 'Heat Map Generation',
                      desc: 'Every 5 minutes, the engine computes a demand heatmap for each city. For each H3 hex zone: predicted_demand - current_supply = deficit. Positive deficit zones are colored orange/red. The heatmap is pushed to all idle driver apps via WebSocket.',
                    },
                    {
                      icon: '🎯',
                      title: 'Repositioning Suggestions',
                      desc: 'Idle drivers receive personalized suggestions: "Drive 2km north for 40% more ride requests." The suggestion considers the driver\'s current location, zone deficits, competing drivers also heading there, and estimated repositioning time.',
                    },
                    {
                      icon: '💵',
                      title: 'Quest Incentives',
                      desc: 'The engine generates targeted incentives when heatmaps alone are insufficient. Cost per incentive must be less than incremental revenue. Example: $10 bonus costs Uber $10 but enables $45 in rides that would otherwise be lost (rider would switch to subway).',
                    },
                    {
                      icon: '📈',
                      title: 'Feedback Loop',
                      desc: 'Repositioning effectiveness is measured: did the driver complete a ride within 10 minutes of repositioning? If yes, the suggestion was valuable. This feedback trains the next iteration of the prediction model, creating a virtuous cycle.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Mandatory Repositioning?</strong>
                    <br />
                    Drivers are independent contractors, not employees. Uber cannot mandate where they drive.
                    The system can only suggest and incentivize. This economic constraint means the Supply
                    Positioning engine must make the incentive attractive enough that rational drivers choose
                    to reposition voluntarily. This is a mechanism design problem (a branch of game theory),
                    not just an engineering problem.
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
                  The database design uses a <strong>polyglot persistence strategy</strong>. Each data store
                  is chosen for its specific access pattern. This is a direct consequence of having three
                  fundamentally different data types: real-time spatial data, transactional business data,
                  and high-volume time-series data.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Driver Locations (real-time)</td>
                        <td><code>Redis Geospatial</code></td>
                        <td>1.25M writes/sec, radius queries</td>
                        <td>In-memory, O(log N) GEOADD, O(N+log M) GEORADIUS. No disk-based DB handles this write rate with spatial indexing. Data is ephemeral — if Redis restarts, drivers re-report within 4 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trips</td>
                        <td><code>PostgreSQL</code></td>
                        <td>ACID state transitions, fare calculations</td>
                        <td>Trip state must be strongly consistent. A trip cannot be simultaneously IN_PROGRESS and COMPLETED. PostgreSQL SERIALIZABLE isolation prevents race conditions. Write QPS (~230/s) is well within capacity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Users and Drivers</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Read by ID, email lookup, profile updates</td>
                        <td>User data requires strong consistency (if a driver is deactivated, they must be immediately unable to accept rides). ACID protects against concurrent profile updates. Dataset is manageable (~100M rows).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Location History</td>
                        <td><code>Cassandra</code></td>
                        <td>5.4TB/day append-only, read by driver_id + time range</td>
                        <td>Write-optimized, partition by (driver_id, date). No disk-based relational DB handles 5.4TB/day. Cassandra{"'"}s LSM-tree storage is designed for exactly this: fast appends, sequential reads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Surge Pricing State</td>
                        <td><code>Redis (Hash)</code></td>
                        <td>Read/write per zone every 2 min, read on every ride request</td>
                        <td>Surge multipliers are read on every ride request (230/s) and written every 2 minutes per zone (~8K zones/city). Redis hash provides O(1) read/write. Data is small (~100KB per city) and can be recomputed if lost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Trip Search and Analytics</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search, geo-aggregations, analytics queries</td>
                        <td>{"\""}Find all trips in Manhattan last Tuesday between 5-6pm with fare above $50{"\""} — this requires geo-filtering, time-range filtering, and value-range filtering simultaneously. Elasticsearch{"'"}s inverted index + BKD tree handles all three efficiently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Core Schema (PostgreSQL)
                </h3>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Trips table (the central business entity)
CREATE TABLE trips (
    trip_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rider_id        UUID NOT NULL REFERENCES users(user_id),
    driver_id       UUID REFERENCES drivers(driver_id),
    state           VARCHAR(20) NOT NULL DEFAULT 'REQUESTED',

    -- Locations
    pickup_lat      DECIMAL(9,6) NOT NULL,
    pickup_lng      DECIMAL(9,6) NOT NULL,
    dropoff_lat     DECIMAL(9,6) NOT NULL,
    dropoff_lng     DECIMAL(9,6) NOT NULL,

    -- Fare
    base_fare       DECIMAL(10,2),
    distance_km     DECIMAL(8,2),
    duration_min    DECIMAL(8,2),
    surge_multiplier DECIMAL(4,2) DEFAULT 1.00,
    total_fare      DECIMAL(10,2),

    -- Timestamps
    requested_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    matched_at      TIMESTAMPTZ,
    pickup_at       TIMESTAMPTZ,
    dropoff_at      TIMESTAMPTZ,
    cancelled_at    TIMESTAMPTZ,

    -- Idempotency
    transition_id   UUID,

    -- Constraints
    CONSTRAINT valid_state CHECK (state IN (
        'REQUESTED', 'MATCHED', 'EN_ROUTE_PICKUP',
        'ARRIVED_PICKUP', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'
    ))
);

-- Index for driver lookup (active trips)
CREATE INDEX idx_trips_driver_active
    ON trips(driver_id) WHERE state NOT IN ('COMPLETED', 'CANCELLED');

-- Index for rider history
CREATE INDEX idx_trips_rider_time
    ON trips(rider_id, requested_at DESC);`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sharding Strategy</strong>
                    <br />
                    Trips in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> are sharded by <code>city_id</code>.
                    Why city-based and not rider-based? Because the most common queries are {"\""}all active trips in
                    city X{"\""} (for operational dashboards) and {"\""}trips near location Y{"\""} (for support). City-based
                    sharding co-locates geographically related trips. A rider in NYC will only have trips on the
                    NYC shard, so rider-specific queries are also efficient. Cross-city queries (rare) require
                    scatter-gather across shards.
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
                  The API is the contract between client and server. We use <strong>RESTful conventions</strong> for
                  rider-facing APIs (request rides, view history) and <strong>WebSocket</strong> for real-time
                  data (location streaming, trip status updates). Internal service-to-service communication uses{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for low-latency binary communication.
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
                        <td><code>/api/v1/rides/estimate</code></td>
                        <td>Get fare estimate and ETA</td>
                        <td>Called before requesting a ride. Returns estimated fare range, surge multiplier, and pickup ETA. Non-binding — actual fare is calculated at trip end.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/rides</code></td>
                        <td>Request a ride</td>
                        <td>Creates a trip in REQUESTED state. Triggers matching asynchronously. Returns trip_id immediately. Client polls or listens via WebSocket for match notification.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/rides/:id</code></td>
                        <td>Get trip details and current state</td>
                        <td>Returns full trip object including driver details (once matched), real-time ETA, and fare breakdown. Used as fallback when WebSocket is unavailable.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/rides/:id/cancel</code></td>
                        <td>Cancel a ride</td>
                        <td>Idempotent. Checks cancellation policy (free within 2 min, fee after). Returns cancellation_fee if applicable. Frees driver atomically.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/rides/:id/rate</code></td>
                        <td>Rate the trip</td>
                        <td>1-5 stars with optional comment. Updates driver/rider aggregate rating. Ratings below 3 trigger a support review workflow.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>WS</code></td>
                        <td><code>/ws/v1/driver/location</code></td>
                        <td>Driver location streaming</td>
                        <td>Persistent WebSocket. Driver sends lat/lng every 4 seconds. Server acknowledges and forwards to active rider if on a trip. Binary protocol (protobuf) for minimal overhead.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>WS</code></td>
                        <td><code>/ws/v1/rider/updates</code></td>
                        <td>Real-time trip updates for rider</td>
                        <td>Receives: driver location, ETA updates, state changes (matched, arrived, trip started, etc.). Replaces polling with push. Reconnects automatically on disconnect.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Ride Request Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "trip_id": "t_8f14e45f-ceea-4679-a1b2-f1d2c3e4f5a6",
  "state": "MATCHED",
  "driver": {
    "driver_id": "d_a1b2c3d4",
    "name": "Michael S.",
    "rating": 4.92,
    "vehicle": {
      "make": "Toyota",
      "model": "Camry",
      "year": 2023,
      "color": "Silver",
      "license_plate": "ABC 1234"
    },
    "location": {
      "lat": 40.7138,
      "lng": -74.0050
    },
    "photo_url": "https://cdn.rideshare.com/drivers/d_a1b2c3d4.jpg"
  },
  "pickup": {
    "lat": 40.7128,
    "lng": -74.0060,
    "address": "123 Broadway, New York, NY"
  },
  "dropoff": {
    "lat": 40.7580,
    "lng": -73.9855,
    "address": "Times Square, New York, NY"
  },
  "eta_pickup_seconds": 240,
  "eta_dropoff_seconds": 1080,
  "fare_estimate": {
    "min": 18.50,
    "max": 24.00,
    "surge_multiplier": 1.2,
    "currency": "USD"
  },
  "matched_at": "2026-02-16T14:30:05Z"
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Fare Estimate Is a Range (Not Exact)</strong>
                    <br />
                    The fare depends on the actual route taken and real-time traffic, both of which are unknown
                    at request time. Showing a range ({"\""}$18.50 - $24.00{"\""}) sets honest expectations. The
                    final fare is calculated at trip end using actual distance and duration. If the final fare
                    exceeds the high estimate by more than 20%, it is automatically capped and the difference
                    is absorbed by the platform (rider trust is worth more than the few dollars lost).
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
                  estimation. We do not apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🌍',
                      title: 'Geographic Sharding',
                      desc: <>The most impactful scaling strategy for ride-sharing. Shard <TechTooltip techId="redis">Redis</TechTooltip> by city (NYC shard, LA shard, London shard). A ride request in NYC only queries the NYC shard — it never touches London data. This reduces the search space by 100x and provides fault isolation. A Redis failure in one city does not affect another.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'In-Memory Hot Path',
                      desc: <>The hot path (location write → spatial query → match) is 100% in-memory via <TechTooltip techId="redis">Redis</TechTooltip>. No disk I/O on the critical path. PostgreSQL is only accessed for trip state transitions (230/s) — well within its capacity. This separation ensures the high-throughput path (1.25M/s) never contends with the transactional path.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Event-Driven Decoupling',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples location ingestion from indexing, analytics, and trip tracking. If the analytics consumer falls behind, matching is unaffected. Kafka retains messages for 72 hours — any consumer can catch up after an outage without data loss. Consumer groups can be independently scaled by adding instances.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Service-Level Scaling',
                      desc: 'Each microservice scales independently. Location Tracker: 200 instances (handling 1.25M events/sec). Matching Service: 50 instances (230 matches/sec with complex logic). Payment Service: 20 instances (230 payments/sec, mostly waiting on external APIs). This saves 80% of compute cost compared to scaling a monolith uniformly.',
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active regions: US-East, EU-West, AP-Southeast, AP-South. Each region is self-contained with its own Redis, PostgreSQL, and Kafka clusters. A rider in Mumbai connects to the AP-South region (20ms latency) instead of US-East (200ms). Cross-region replication is only needed for user profiles — trips and locations are always region-local.',
                    },
                    {
                      icon: '📊',
                      title: 'Read Replicas and CQRS',
                      desc: <>Trip history queries (rider viewing past trips, support agents investigating issues) hit <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> read replicas, not the primary. The primary only handles state transitions. <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> serves analytical queries (trip search, geo-aggregations). This is a CQRS pattern: write model (PostgreSQL primary) is separate from read models (replicas + Elasticsearch).</>,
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
                  ask: {"\""}What would fail first if traffic doubled?{"\""}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Hot Shard</td>
                        <td>One city (e.g., NYC) has 10x more drivers than average, overloading its Redis shard</td>
                        <td>Sub-shard large cities into boroughs/zones (Manhattan shard, Brooklyn shard). Use consistent hashing within a city for further distribution.</td>
                        <td>Location updates for all NYC drivers stall. Matching stops for 2M+ riders.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Server Crash</td>
                        <td>A WebSocket server handling 50K driver connections crashes. 50K drivers go dark.</td>
                        <td>Drivers auto-reconnect to a different server within 5 seconds (exponential backoff). During reconnect, the last known location (4 seconds old) is still valid for matching.</td>
                        <td>50K drivers temporarily unavailable. Riders in those areas see increased wait times for 5-10 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag on Location</td>
                        <td>Location Indexer consumers cannot keep up during peak hours (3.75M events/sec)</td>
                        <td>Auto-scale consumer group instances. Increase Kafka partitions (256 to 512). Drop location updates older than 8 seconds (they are stale anyway).</td>
                        <td>Driver locations in Redis become stale. Matching sends riders to where drivers were 30 seconds ago. Pickup times increase dramatically.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA Engine Overload</td>
                        <td>During peak matching (2,300/s x 5 ETA calls = 11,500 routing queries/sec), the OSRM cluster saturates</td>
                        <td>Cache popular routes (airport to downtown) in Redis with 5-minute TTL. Pre-compute ETA matrix for top 100 pickup/dropoff pairs per city. Fall back to straight-line distance with speed estimate if OSRM is unavailable.</td>
                        <td>Matching degrades to nearest-distance (not nearest-ETA). Pickup times increase by 20% but rides still complete.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Connection Exhaustion</td>
                        <td>50 microservice instances each with 20 connection pools = 1000 connections to PostgreSQL primary</td>
                        <td>PgBouncer connection pooling in front of PostgreSQL. Reduce to 100 actual connections with transaction-level pooling. Route read-only queries to replicas.</td>
                        <td>Trip state transitions fail. Rides cannot complete. Payment processing halts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Surge Pricing Thundering Herd</td>
                        <td>New Year{"'"}s Eve: 10x normal demand in all zones simultaneously. Surge computation spikes.</td>
                        <td>Pre-compute surge for known high-demand events. Rate-limit surge recalculation to prevent oscillation. Cap at regulatory maximum. Stagger zone updates to avoid CPU spike.</td>
                        <td>Pricing engine crashes. All rides priced at 1.0x during highest demand, causing 100% driver utilization and 0% availability for new riders.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: {"\""}The
                    biggest risk in this design is Kafka consumer lag during peak location ingestion. If the
                    Location Indexer falls behind by more than 8 seconds, we are matching drivers to stale
                    positions. Here is how I would mitigate it...{"\""} This instantly signals senior-level thinking.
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
                  making the {"\""}right{"\""} choice — it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis for locations (not PostgreSQL PostGIS)</td>
                        <td>1.25M writes/sec, sub-2ms spatial queries</td>
                        <td>Volatile storage — data lost on restart. No complex spatial queries (polygons, intersections).</td>
                        <td>Location data is inherently ephemeral (4-second TTL). Losing it on restart is harmless — drivers re-report in 4 seconds. We do not need complex spatial queries; GEORADIUS (circle) is sufficient for matching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4-second location interval</td>
                        <td>4x less throughput than 1-second, 4x less bandwidth, 4x less battery drain</td>
                        <td>Location staleness up to 4 seconds. Slightly jerky map animation.</td>
                        <td>At city driving speeds (30 km/h), a car moves ~33 meters in 4 seconds. This is within GPS accuracy (5-10m). The interpolation on the client side makes the animation appear smooth. Users do not perceive the difference.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC internally (not REST)</td>
                        <td>10x lower serialization overhead, multiplexed connections, type safety via protobuf</td>
                        <td>Harder to debug (binary format), browser incompatible (no direct web client calls), steeper learning curve</td>
                        <td>Internal services never communicate with browsers directly (that is the API Gateway{"'"}s job). The 10x performance gain is essential when the matching service makes 20 internal calls per ride request within a 3-second budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geographic sharding</td>
                        <td>100x smaller search space per query, fault isolation, data locality</td>
                        <td>Cross-city queries require scatter-gather. Shard rebalancing when cities grow.</td>
                        <td>Cross-city rides do not exist (you cannot Uber from NYC to London). 99.99% of queries are within a single city. The rare cross-city analytics query can tolerate the scatter-gather overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for location, strong for trips</td>
                        <td>Decoupled systems, higher throughput for location writes</td>
                        <td>A matched driver{"'"}s location may be 4 seconds stale when the rider first sees them on the map</td>
                        <td>A 4-second stale location means the driver icon is at most 33 meters off. By the time the rider processes the information, the driver has moved anyway. Trip consistency is non-negotiable — you cannot charge someone for a trip that did not happen.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contraction hierarchies (not real-time Dijkstra)</td>
                        <td>1-5ms routing queries instead of 100-500ms</td>
                        <td>Pre-processing takes hours. Cannot instantly reflect road closures.</td>
                        <td>Road networks change infrequently (once/month for new construction). Real-time traffic is overlaid as edge weight adjustments, not graph structure changes. The 100x query speedup is worth the preprocessing cost. Emergency road closures are handled by marking edges as impassable in the weight overlay.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    The ride-sharing system is a <strong>mixed CP/AP system</strong>. The location index
                    (Redis) is <strong>AP</strong> — during a network partition, both sides continue accepting
                    location updates, but a rider and driver on different sides of the partition cannot be
                    matched. This is acceptable: better to have slightly fewer matches than to halt the entire
                    system.
                    <br /><br />
                    The trip state machine (PostgreSQL) is <strong>CP</strong> — during a partition, a trip
                    state transition blocks until the primary is reachable. This is mandatory: allowing two
                    conflicting state transitions (e.g., COMPLETED and CANCELLED) would corrupt financial data
                    and create unresolvable disputes.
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
                  <li><span>1.</span>{"\""}Uber Engineering Blog: Scaling Uber's Real-Time Market Platform{"\""} — Uber Engineering (architecture deep-dive)</li>
                  <li><span>2.</span>{"\""}H3: Uber's Hexagonal Hierarchical Spatial Index{"\""} — Uber Engineering (the geospatial grid system Uber invented)</li>
                  <li><span>3.</span>{"\""}Designing Data-Intensive Applications{"\""} by Martin Kleppmann (O{"'"}Reilly) — Chapters on stream processing and distributed systems</li>
                  <li><span>4.</span>{"\""}System Design Interview Vol. 2{"\""} by Alex Xu — Chapter on proximity service design and geospatial indexing</li>
                  <li><span>5.</span>{"\""}OSRM: Open Source Routing Machine{"\""} — The open-source routing engine used for ETA calculations</li>
                  <li><span>6.</span>{"\""}Geohash in Theory and Practice{"\""} — A comprehensive guide to geohashing for spatial indexing</li>
                  <li><span>7.</span>{"\""}Uber's Real-Time Push Platform{"\""} — How Uber handles millions of WebSocket connections</li>
                  <li><span>8.</span>{"\""}Dynamic Pricing in Ride-Sharing Platforms{"\""} — Academic paper on surge pricing game theory</li>
                  <li><span>9.</span>{"\""}Redis Geospatial Data Structures{"\""} — Official Redis documentation on GEO commands</li>
                  <li><span>10.</span>{"\""}Building Microservices{"\""} by Sam Newman (O{"'"}Reilly) — Service decomposition and event-driven architecture patterns</li>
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
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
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

export default RideSharingSystem;
