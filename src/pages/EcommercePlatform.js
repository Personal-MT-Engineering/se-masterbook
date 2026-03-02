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
  { id: 'product-catalog', label: 'Product Catalog & Search' },
  { id: 'cart-session', label: 'Shopping Cart & Sessions' },
  { id: 'order-processing', label: 'Order Processing Pipeline' },
  { id: 'inventory', label: 'Inventory Management' },
  { id: 'checkout-payment', label: 'Checkout & Payment Flow' },
  { id: 'recommendations', label: 'Recommendation Engine' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'dataflow', label: 'Data Flow' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function EcommercePlatform() {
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
            <h1 className="problem-detail__title">Design an E-Commerce Platform (like Amazon)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 60 min read</span>
              <span className="problem-detail__meta-item">🏢 Amazon, Shopify, eBay, Walmart, Alibaba</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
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
                    <span className="summary-box__item-value">Design a scalable e-commerce platform handling product catalog, cart, orders, payments, and fulfillment</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">300M+ products, 100K orders/sec at peak (Prime Day), 500M+ active buyers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Inventory consistency, order processing pipeline, distributed checkout, search at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, PostgreSQL, Redis, Kafka, Elasticsearch, S3, Saga Pattern</span>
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
                  Amazon is the world's largest e-commerce platform, processing over <strong>1.6 million packages
                  shipped per day</strong> and hosting more than <strong>300 million products</strong> across its
                  marketplace. During Prime Day 2023, Amazon processed over <strong>375 million items sold
                  worldwide</strong>, generating an estimated $12.7 billion in revenue within 48 hours.
                </p>
                <p>
                  Designing a system like Amazon is one of the most comprehensive system design interview questions
                  because it touches nearly every distributed systems concept: transactional consistency, inventory
                  management, payment processing, search and recommendations, event-driven architecture, and
                  real-time order tracking. It tests your ability to reason about complex state machines,
                  distributed transactions, and the interplay between availability and consistency.
                </p>
                <p>
                  Unlike social media platforms where eventual consistency is broadly acceptable, e-commerce demands
                  a nuanced mix: product search can be eventually consistent, but inventory deductions and payment
                  processing require strong guarantees. A user must never be charged for an out-of-stock item, and
                  two users must never successfully purchase the last unit of the same product.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The scope of "Design Amazon" is enormous. In a 45-minute interview, focus on the core
                    flow: product search, add to cart, checkout, and order processing. Mention fulfillment,
                    recommendations, and seller management as extensions. Let the interviewer guide which
                    areas to deep-dive.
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
                  Before thinking about servers or databases, ask: <strong>what does the system actually
                  do?</strong> An e-commerce platform, at its core, orchestrates five fundamental flows:
                </p>
                <ul className="inline-list">
                  <li><strong>Browse path:</strong> A buyer searches for products, applies filters, and views product details (read-heavy, latency-sensitive).</li>
                  <li><strong>Cart path:</strong> A buyer adds items to a shopping cart, which must persist across sessions and devices (stateful, user-specific).</li>
                  <li><strong>Transaction path:</strong> A buyer checks out, pays, and the system reserves inventory atomically (write-heavy, consistency-critical).</li>
                  <li><strong>Fulfillment path:</strong> The order moves through picking, packing, shipping, and delivery (long-running, state-machine driven).</li>
                  <li><strong>Seller path:</strong> Sellers list products, manage inventory, and receive payouts (separate write path, eventually consistent with buyer view).</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>fundamental tension</strong> in e-commerce: the browse
                  path needs extreme read performance (millions of searches per second), while the transaction
                  path needs strong consistency (no double-selling). These conflicting requirements make a single
                  technology choice impossible and force a polyglot architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you identify the browse-vs-transaction tension upfront,
                    they know you understand why e-commerce is harder than a typical CRUD app. This single
                    observation justifies the entire microservices architecture.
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
                        <th>Why It is Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inventory Consistency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Two buyers clicking "Buy Now" on the last item at the same instant. Distributed locks, optimistic concurrency, and reservation patterns needed. Cannot use eventual consistency here.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Order Processing (Saga)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Checkout spans multiple services (inventory, payment, fraud). No single database transaction. Requires distributed saga pattern with compensating actions on failure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Search at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>300M products with faceted search (category, price range, ratings, brand). Autocomplete with typo tolerance. Full-text search combined with structured filters. Requires specialized search infrastructure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shopping Cart</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must merge guest cart with logged-in cart. Must persist across devices. Must reflect real-time price and availability changes. Deceptively complex state management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Processing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Idempotency is critical (charge exactly once). PCI compliance. Multiple payment methods. Refund workflows. Well-understood patterns but high consequences for bugs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendations</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Collaborative filtering over 500M users and 300M products. Must be real-time for "customers also bought" and batch for "recommended for you." Separate ML pipeline.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Inventory consistency and order processing are the hardest problems.
                  This is where 50% or more of the design effort should go. An interviewer will probe your understanding
                  of distributed transactions and the saga pattern.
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
                    <strong>100K orders/sec at peak</strong> — A single PostgreSQL instance handles about 10K TPS
                    with good hardware. We need sharding, caching, and asynchronous processing to absorb peak load.
                    This rules out a single relational database for order writes.
                  </li>
                  <li>
                    <strong>300M product catalog</strong> — A SQL query with JOINs across categories, attributes,
                    and reviews at this scale takes seconds. Full-text search with faceted filtering requires a
                    dedicated search engine like Elasticsearch.
                  </li>
                  <li>
                    <strong>70% cart abandonment rate</strong> — Industry average. Carts are created 3-4x more often
                    than orders. Cart storage must be cheap and fast. Redis is ideal for session-based carts; persistent
                    carts need database backing.
                  </li>
                  <li>
                    <strong>Sub-100ms search latency</strong> — Users abandon searches that take more than 200ms.
                    Product search must hit a pre-built index, not a live database. CDN caching for popular queries
                    is essential.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for product search not because
                    it is trendy, but because PostgreSQL full-text search cannot handle faceted queries over 300M
                    documents with sub-100ms latency. The constraint forced the choice.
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
                        <td>Search needs 500 instances during Prime Day while payment processing needs 50. A monolith forces scaling everything together. A search bug deployment would risk bringing down checkout. Unacceptable for a revenue-critical system.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation than monolith, but SOA typically implies shared databases and an Enterprise Service Bus. We need independent data ownership so the inventory database schema can evolve without affecting the search index.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent deployment, independent scaling, independent data stores. Product Service scales horizontally for reads. Order Service scales for write throughput. Payment Service has strict PCI isolation. Each team owns their service end-to-end.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> Amazon itself pioneered the microservices architecture precisely because
                  of e-commerce scaling challenges. The "two-pizza team" rule emerged from the need for independent
                  service ownership. The Product Catalog team deploys 50 times per day without coordinating with
                  the Payment team. This organizational scalability is as important as technical scalability.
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
                      desc: 'Draw the services, data stores, and communication patterns. Identify the critical path (search to checkout) and the async paths (fulfillment, notifications, analytics).',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the order processing pipeline. Design the saga pattern, inventory reservation, and payment flow. This is where you prove depth and senior-level thinking.',
                    },
                    {
                      title: 'Database Schema and Access Patterns',
                      desc: 'Define the data model based on how data is queried. Products need denormalized documents for search. Orders need normalized tables for transactional integrity. The access pattern drives the schema.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the contract between client and server. Include search with faceted filters, cart operations, and the multi-step checkout flow. Pagination, idempotency keys, and error handling are essential.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can our Redis cluster hold 200M active carts? Can our Elasticsearch cluster handle 50K searches per second? Numbers catch wishful thinking.',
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
                    Many candidates draw a generic microservices diagram and then struggle when asked "how does
                    checkout work if the payment succeeds but inventory reservation fails?" Without first
                    understanding the distributed transaction problem, you will design a system that loses money
                    or double-charges customers. The thought process above ensures every component exists for
                    a reason you can articulate.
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
                      <li>Buyers can search and browse a product catalog with filters</li>
                      <li>Buyers can view detailed product pages with images, reviews, and pricing</li>
                      <li>Buyers can add/remove items to/from a shopping cart</li>
                      <li>Buyers can check out with multiple payment methods</li>
                      <li>System processes orders through an order state machine</li>
                      <li>Inventory is tracked and reserved during checkout</li>
                      <li>Sellers can list products and manage inventory</li>
                      <li>Buyers receive order status notifications</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime, especially checkout)</li>
                      <li>Low latency search (&lt;100ms p99 for product queries)</li>
                      <li>Strong consistency for inventory and payment operations</li>
                      <li>Eventual consistency acceptable for search index and recommendations</li>
                      <li>Handle 100K orders/sec during peak events (Prime Day)</li>
                      <li>Support 300M+ product catalog with faceted search</li>
                      <li>Cart must persist across sessions and devices</li>
                      <li>Payment processing must be exactly-once (idempotent)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Strong consistency for inventory"</strong> — This single requirement eliminates eventual
                    consistency approaches for the checkout path. If two users try to buy the last item, exactly
                    one must succeed and one must fail. This forces us to use pessimistic or optimistic locking
                    with version checks on the inventory database, which is fundamentally different from how we
                    design social media feeds.
                    <br /><br />
                    <strong>"100K orders/sec at peak"</strong> — Normal traffic is about 5K orders/sec. Prime Day
                    is 20x normal. This 20x peak-to-average ratio means we cannot provision for peak permanently
                    (too expensive) but must auto-scale. The order pipeline must handle backpressure gracefully
                    using message queues rather than synchronous processing.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the buyer-side flow: search, cart, checkout, order processing,
                    and inventory. We will not cover seller onboarding, reviews, advertising, or warehouse
                    management in detail, but will note how they fit into the architecture.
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
                    <div className="estimation-card__value">300M</div>
                    <div className="estimation-card__label">Products</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Active Buyers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K/s</div>
                    <div className="estimation-card__label">Peak Orders</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~50K</div>
                    <div className="estimation-card__label">Search QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search QPS (Normal)</td>
                        <td>500M DAU x 8 searches / 86,400s</td>
                        <td><code>~46,000</code></td>
                        <td>Requires dedicated search cluster. PostgreSQL LIKE queries on 300M rows would take seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Search QPS</td>
                        <td>46K x 5 (Prime Day peak factor)</td>
                        <td><code>~230,000</code></td>
                        <td>Elasticsearch cluster must auto-scale. Cache popular queries at CDN/Redis layer to absorb spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Order QPS (Normal)</td>
                        <td>~10M orders/day / 86,400s</td>
                        <td><code>~115</code></td>
                        <td>Normal load is manageable. But Prime Day pushes 100K/s. Must design for peak, not average.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cart Operations/sec</td>
                        <td>3-4x order rate (70% abandonment)</td>
                        <td><code>~400K/s peak</code></td>
                        <td>Carts are created/updated far more often than converted. Redis is mandatory for cart storage on the hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Catalog Size</td>
                        <td>300M products x 5KB avg metadata</td>
                        <td><code>~1.5 TB</code></td>
                        <td>Fits in Elasticsearch cluster. Need 50-100 nodes with replicas for query throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Image Storage</td>
                        <td>300M x 8 images x 500KB avg</td>
                        <td><code>~1.2 PB</code></td>
                        <td>Object storage (S3) required. CDN serves images. No traditional filesystem can handle this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active Cart Cache Size</td>
                        <td>50M concurrent sessions x 2KB avg</td>
                        <td><code>~100 GB</code></td>
                        <td>Fits in a Redis cluster (5-10 nodes with 32GB each). Validates the in-memory cart strategy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Peak-to-Average Ratio Drives Architecture</strong>
                    The normal-to-peak ratio is approximately <strong>20:1</strong> for orders and <strong>5:1</strong>{' '}
                    for search. This extreme burstiness means we cannot use fixed provisioning. The architecture
                    must include message queues to buffer order bursts and auto-scaling policies to add search
                    capacity. If the ratio were 1.5:1, we could simply over-provision by 50% and use a simpler design.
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
                      title: 'Why an API Gateway?',
                      desc: 'Constraint: Multiple microservices, each with distinct auth requirements (buyer JWT vs. seller API keys vs. internal service tokens). The API Gateway centralizes authentication, rate limiting (prevent bot abuse during flash sales), request routing, and SSL termination. Without it, every microservice independently implements auth and rate limiting — a maintenance nightmare and security risk.',
                    },
                    {
                      title: 'Why Separate Product and Order Services?',
                      desc: 'Constraint: Product browsing is read-heavy (50K QPS) while ordering is write-heavy (100K TPS at peak). Coupling them in one service means a checkout surge causes search degradation. Separating them lets Product Service scale horizontally for reads (add more read replicas) while Order Service scales for write throughput (add more shards). Different scaling profiles demand different services.',
                    },
                    {
                      title: 'Why Elasticsearch for Product Search?',
                      desc: 'Constraint: 300M products, faceted search (filter by category + price range + brand + rating + availability simultaneously), autocomplete with typo tolerance, and sub-100ms latency. PostgreSQL full-text search lacks faceted aggregation performance. Elasticsearch uses inverted indexes with doc-value fields for aggregations, handling all these query types in a single request. It is a secondary index — PostgreSQL remains the source of truth for product data.',
                    },
                    {
                      title: 'Why Redis for Shopping Carts?',
                      desc: 'Constraint: 400K cart operations per second at peak, sub-10ms latency, must support guest users without a database account. Redis handles this trivially with hash data structures (HSET cart:session_id product_id quantity). Cart data is ephemeral (TTL of 30 days) and small (~2KB per cart). The trade-off: Redis data can be lost on node failure. We mitigate this with Redis Cluster replication and periodic async persistence to a database for logged-in users.',
                    },
                    {
                      title: 'Why Kafka for Order Processing?',
                      desc: 'Constraint: During Prime Day, 100K orders/sec hit the system. Processing each order involves 5+ steps (validate inventory, charge payment, notify seller, update analytics, send confirmation). If the Order Service called each downstream service synchronously, any slow service would cause checkout timeouts. Kafka decouples the critical path: Order Service publishes an OrderCreated event and returns success to the buyer. Downstream services consume events at their own pace. If the notification service is slow, payment processing is unaffected.',
                    },
                    {
                      title: 'Why PostgreSQL for Orders (not Cassandra)?',
                      desc: 'Constraint: Orders require ACID transactions — deducting inventory and creating an order record must be atomic. If the system crashes between these two operations, we either oversell (inventory deducted but no order) or lose revenue (order created but inventory not deducted). PostgreSQL provides multi-table transactions within a shard. Cassandra does not support multi-row transactions. The trade-off: PostgreSQL requires sharding for scale, but the consistency guarantee is non-negotiable for financial data.',
                    },
                    {
                      title: 'Why S3 for Product Images?',
                      desc: 'Constraint: 1.2PB of product images, each product has 8+ images in multiple resolutions. Images are write-once-read-many (a product image is uploaded once and served millions of times). S3 provides unlimited capacity, 11 nines durability, and native CDN integration. At $0.023/GB/month, storing 1.2PB costs about $28K/month — a fraction of what custom storage infrastructure would cost.',
                    },
                    {
                      title: 'Why a CDN is Not Optional?',
                      desc: 'Constraint: 500M daily active buyers worldwide, each viewing 20+ product images per session. That is 10 billion image requests per day. A single origin serving this would need ~1.2 Tbps bandwidth. A CDN caches images at 400+ edge locations. When a buyer in Mumbai views a product, the image is served from a Mumbai edge server (5ms) instead of a US origin (200ms). The CDN absorbs 95%+ of image traffic.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Elasticsearch." We started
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
                  follows a microservices architecture organized into layers. Each layer has a specific
                  responsibility, and data flows through well-defined service boundaries.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', maxWidth: 900, background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: 20 }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">E-Commerce Platform - High-Level Architecture</text>

                    {/* Client Layer */}
                    <rect x="320" y="50" width="260" height="44" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="77" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Clients (Web / Mobile / API)</text>

                    {/* Arrow: Client to Gateway */}
                    <line x1="450" y1="94" x2="450" y2="120" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* CDN */}
                    <rect x="680" y="50" width="140" height="44" rx="8" fill="#1e3a2f" stroke="#10b981" strokeWidth="1.5" />
                    <text x="750" y="77" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">CDN (Images)</text>

                    {/* API Gateway */}
                    <rect x="300" y="120" width="300" height="44" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="450" y="147" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="600">API Gateway (Auth, Rate Limit, Routing)</text>

                    {/* Arrow: Gateway to Services */}
                    <line x1="350" y1="164" x2="130" y2="210" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="420" y1="164" x2="310" y2="210" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="480" y1="164" x2="490" y2="210" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="540" y1="164" x2="670" y2="210" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="580" y1="164" x2="830" y2="210" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Service Layer */}
                    {/* Product Service */}
                    <rect x="50" y="210" width="160" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="130" y="232" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Product Service</text>
                    <text x="130" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">(Catalog, Details)</text>

                    {/* Cart Service */}
                    <rect x="230" y="210" width="160" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="310" y="232" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Cart Service</text>
                    <text x="310" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">(Add, Remove, Merge)</text>

                    {/* Order Service */}
                    <rect x="410" y="210" width="160" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="490" y="232" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Order Service</text>
                    <text x="490" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">(Checkout, Saga)</text>

                    {/* Payment Service */}
                    <rect x="590" y="210" width="160" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="670" y="232" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Payment Service</text>
                    <text x="670" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">(Charge, Refund)</text>

                    {/* Notification Service */}
                    <rect x="770" y="210" width="120" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="830" y="232" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Notification</text>
                    <text x="830" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">(Email, Push, SMS)</text>

                    {/* Search + Recommendation side services */}
                    <rect x="50" y="290" width="160" height="44" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="130" y="317" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Search Service</text>

                    <rect x="50" y="350" width="160" height="44" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="130" y="377" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="600">Recommendation Engine</text>

                    {/* Arrows from Product to Search/Rec */}
                    <line x1="130" y1="260" x2="130" y2="290" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="130" y1="334" x2="130" y2="350" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Kafka Event Bus */}
                    <rect x="260" y="300" width="520" height="40" rx="8" fill="#2d1b1b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="520" y="325" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Kafka Event Bus (OrderCreated, InventoryReserved, PaymentProcessed, etc.)</text>

                    {/* Arrows from services to Kafka */}
                    <line x1="490" y1="260" x2="490" y2="300" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="670" y1="260" x2="670" y2="300" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="310" y1="260" x2="310" y2="300" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Kafka to Notification */}
                    <line x1="770" y1="320" x2="830" y2="260" stroke="#ef4444" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Inventory Service */}
                    <rect x="350" y="370" width="180" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="440" y="392" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Inventory Service</text>
                    <text x="440" y="408" textAnchor="middle" fill="#94a3b8" fontSize="9">(Reserve, Deduct, Restock)</text>

                    {/* Fulfillment Service */}
                    <rect x="560" y="370" width="180" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="650" y="392" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Fulfillment Service</text>
                    <text x="650" y="408" textAnchor="middle" fill="#94a3b8" fontSize="9">(Pick, Pack, Ship, Track)</text>

                    {/* Arrow Kafka to Inventory/Fulfillment */}
                    <line x1="440" y1="340" x2="440" y2="370" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
                    <line x1="650" y1="340" x2="650" y2="370" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Arrow Inventory to Fulfillment */}
                    <line x1="530" y1="395" x2="560" y2="395" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowhead)" />

                    {/* Data Layer */}
                    <text x="450" y="460" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="600" letterSpacing="2">DATA LAYER</text>
                    <line x1="100" y1="468" x2="800" y2="468" stroke="#334155" strokeWidth="1" strokeDasharray="4" />

                    {/* PostgreSQL */}
                    <rect x="50" y="480" width="140" height="50" rx="8" fill="#0f2a1e" stroke="#10b981" strokeWidth="1.5" />
                    <text x="120" y="502" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="120" y="518" textAnchor="middle" fill="#94a3b8" fontSize="9">(Users, Orders, Inventory)</text>

                    {/* Redis */}
                    <rect x="210" y="480" width="140" height="50" rx="8" fill="#2a1e0f" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="280" y="502" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Redis Cluster</text>
                    <text x="280" y="518" textAnchor="middle" fill="#94a3b8" fontSize="9">(Carts, Sessions, Cache)</text>

                    {/* Elasticsearch */}
                    <rect x="370" y="480" width="160" height="50" rx="8" fill="#1e1a2e" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="450" y="502" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="450" y="518" textAnchor="middle" fill="#94a3b8" fontSize="9">(Product Search Index)</text>

                    {/* S3 */}
                    <rect x="550" y="480" width="120" height="50" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="610" y="502" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">S3</text>
                    <text x="610" y="518" textAnchor="middle" fill="#94a3b8" fontSize="9">(Product Images)</text>

                    {/* MongoDB */}
                    <rect x="690" y="480" width="140" height="50" rx="8" fill="#1e2a1e" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="760" y="502" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="600">MongoDB</text>
                    <text x="760" y="518" textAnchor="middle" fill="#94a3b8" fontSize="9">(Product Catalog)</text>

                    {/* Monitoring */}
                    <rect x="300" y="560" width="300" height="40" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1" strokeDasharray="3" />
                    <text x="450" y="585" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Prometheus + Grafana (Monitoring, Alerting, SLOs)</text>

                    {/* Arrowhead definition */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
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
                      title: 'Client Layer',
                      desc: 'Web app (React), mobile apps (iOS, Android), and third-party seller APIs. Communicates with backend via REST APIs. Why REST over GraphQL? E-commerce pages have well-defined data shapes (product page always needs the same fields). REST is simpler to cache at CDN and API Gateway level. GraphQL adds complexity without significant benefit here. WebSocket used only for real-time order tracking.',
                    },
                    {
                      title: 'Edge Layer (CDN + API Gateway)',
                      desc: 'CDN serves static assets and product images (95%+ hit rate for popular products). API Gateway handles authentication, rate limiting (critical during flash sales to prevent bot abuse), and routing. The gateway also implements circuit breakers: if Payment Service is down, checkout returns a friendly error instead of hanging for 30 seconds.',
                    },
                    {
                      title: 'Core Services (Product, Cart, Order, Payment)',
                      desc: 'Each service owns a bounded context. Product Service manages catalog reads. Cart Service manages session state. Order Service orchestrates the checkout saga. Payment Service handles PCI-compliant payment processing in an isolated network segment. Why 4 core services and not 15? We split when scaling needs diverge or security boundaries require isolation (Payment must be PCI-isolated).',
                    },
                    {
                      title: 'Event Infrastructure (Kafka)',
                      desc: 'Kafka provides asynchronous communication between services. OrderCreated events trigger inventory reservation, payment processing, notification dispatch, and analytics — all in parallel, all independently. If one consumer fails, others are unaffected. Kafka retains events for 7 days, enabling replay for debugging and recovery.',
                    },
                    {
                      title: 'Backend Services (Inventory, Fulfillment, Search, Recommendations)',
                      desc: 'These services react to events and maintain their own specialized data stores. Inventory Service tracks stock levels with strong consistency. Fulfillment Service manages the pick-pack-ship workflow. Search Service maintains the Elasticsearch index. Recommendation Engine processes user behavior for personalized suggestions.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'PostgreSQL for transactional data (orders, inventory, users) — ACID guarantees required. Redis for session data and carts — speed required. Elasticsearch for product search — full-text with facets required. S3 for images — unlimited capacity required. MongoDB for product catalog — flexible schema for diverse product attributes required. Each store is chosen for its specific access pattern.',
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
                  The database design uses a <strong>polyglot persistence strategy</strong>. This is not
                  a buzzword — it is a direct consequence of having access patterns that no single database
                  can serve well. E-commerce has the widest diversity of data access patterns of any common
                  system design problem.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Database Choice Rationale: The "Why" Behind Each Decision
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Products (Catalog)</td>
                        <td><code>MongoDB</code></td>
                        <td>Read by ID, flexible attributes per category</td>
                        <td>A laptop has "RAM" and "screen size"; a shirt has "color" and "material." Relational schemas require either sparse columns (wasteful) or EAV tables (slow). <TechTooltip techId="mongodb">MongoDB</TechTooltip> stores each product as a document with category-specific attributes. Flexible schema means adding a new product category requires zero schema migrations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Search</td>
                        <td><code>Elasticsearch</code></td>
                        <td>Full-text search, faceted filters, autocomplete</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> uses inverted indexes for text and doc-value columns for aggregations. A single query can filter by category, price range, brand, and rating while computing facet counts — impossible with B-tree indexes in a relational database at 300M documents.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orders</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Transactional writes, read by order_id or user_id</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> provides ACID transactions. Creating an order + deducting inventory + recording payment must be atomic within a shard. Financial data tolerates zero inconsistency. Sharded by user_id with consistent hashing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inventory</td>
                        <td><code>PostgreSQL</code></td>
                        <td>Read-modify-write with optimistic locking</td>
                        <td>Inventory updates use <code>UPDATE inventory SET quantity = quantity - 1 WHERE product_id = X AND quantity &gt; 0</code> with row-level locking. This atomic check-and-decrement prevents overselling. NoSQL databases lack this transactional guarantee.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shopping Carts</td>
                        <td><code>Redis + PostgreSQL</code></td>
                        <td>Frequent updates, session-scoped, merge on login</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> serves the hot path (sub-1ms reads/writes). For logged-in users, carts are asynchronously persisted to PostgreSQL for cross-device sync and durability. Guest carts live only in Redis with a 30-day TTL.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Sessions</td>
                        <td><code>Redis</code></td>
                        <td>High-frequency reads on every request</td>
                        <td>Every API request validates the session. At 500K+ requests/sec, hitting a database for session lookup would require massive connection pools. Redis handles this with sub-1ms latency and horizontal scaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Images</td>
                        <td><code>AWS S3</code></td>
                        <td>Write once, read many, never update</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> provides unlimited capacity at $0.023/GB. 1.2PB of images with 11 nines durability. Native CDN integration via CloudFront. No filesystem can match this at this scale and price.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Sharding Strategy and Why</strong>
                    <br />
                    Orders in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> are sharded by{' '}
                    <code>user_id</code>. Why? Because the most common query is "get all orders for this user."
                    Sharding by user_id ensures all of a user's orders live on the same shard, making this
                    query a single-shard operation (fast). If we sharded by order_id, fetching a user's order
                    history would scatter-gather across all shards (slow).
                    <br /><br />
                    Inventory is sharded by <code>product_id</code> because the access pattern is always
                    "check/update inventory for this product." Each product's inventory lives on exactly one
                    shard, enabling single-shard atomic updates. Hot products (e.g., a PS5 on launch day) may
                    cause hot shard issues — mitigated by splitting inventory across virtual shards per warehouse.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Core Schema Design
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Orders Schema (PostgreSQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Orders table (sharded by user_id)
CREATE TABLE orders (
    order_id        BIGINT PRIMARY KEY,    -- Snowflake ID
    user_id         BIGINT NOT NULL,       -- Shard key
    status          VARCHAR(20) NOT NULL,  -- PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
    total_amount    DECIMAL(12,2) NOT NULL,
    currency        CHAR(3) DEFAULT 'USD',
    shipping_address JSONB NOT NULL,
    payment_method_id BIGINT REFERENCES payment_methods(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);

-- Order items (co-located with orders on same shard)
CREATE TABLE order_items (
    id              BIGINT PRIMARY KEY,
    order_id        BIGINT REFERENCES orders(order_id),
    product_id      BIGINT NOT NULL,
    seller_id       BIGINT NOT NULL,
    quantity        INTEGER NOT NULL,
    unit_price      DECIMAL(10,2) NOT NULL,
    status          VARCHAR(20) DEFAULT 'PENDING'
);

-- Inventory (sharded by product_id)
CREATE TABLE inventory (
    product_id      BIGINT NOT NULL,
    warehouse_id    BIGINT NOT NULL,
    quantity         INTEGER NOT NULL CHECK (quantity >= 0),
    reserved        INTEGER NOT NULL DEFAULT 0,
    version         INTEGER NOT NULL DEFAULT 1,  -- Optimistic locking
    PRIMARY KEY (product_id, warehouse_id)
);

-- Inventory reservation uses optimistic locking:
-- UPDATE inventory SET reserved = reserved + 1, version = version + 1
-- WHERE product_id = ? AND warehouse_id = ? AND version = ? AND quantity - reserved > 0;`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Product Document (MongoDB)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "_id": "prod_abc123",
  "title": "Apple MacBook Pro 16-inch M3 Max",
  "slug": "apple-macbook-pro-16-m3-max",
  "seller_id": "seller_xyz789",
  "category_path": ["Electronics", "Computers", "Laptops"],
  "brand": "Apple",
  "price": {
    "amount": 3499.00,
    "currency": "USD",
    "discount_pct": 0
  },
  "attributes": {
    "processor": "M3 Max",
    "ram_gb": 36,
    "storage_gb": 1000,
    "screen_size_inches": 16.2,
    "color": "Space Black"
  },
  "images": [
    "https://cdn.example.com/products/prod_abc123/main.webp",
    "https://cdn.example.com/products/prod_abc123/side.webp"
  ],
  "rating": { "average": 4.7, "count": 2843 },
  "inventory_status": "IN_STOCK",
  "created_at": "2025-11-15T10:30:00Z"
}`}</pre>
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
                  The API is the contract between client and server. Design decisions here affect
                  every frontend developer and third-party integration. We use <strong>RESTful conventions</strong>{' '}
                  with JWT authentication. Every endpoint is versioned (<code>/api/v1/</code>). Critical
                  write operations include an <code>Idempotency-Key</code> header to prevent double-charges.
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
                        <td><code>/api/v1/products/search</code></td>
                        <td>Search products with filters</td>
                        <td>Routed to Elasticsearch. Supports faceted filters (category, price_min, price_max, brand, rating). Returns facet counts for UI filter badges. Cursor-based pagination.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/products/:id</code></td>
                        <td>Get product details</td>
                        <td>Returns full product document from MongoDB. Includes real-time inventory status from Redis cache. Heavy CDN caching (5-minute TTL) for popular products.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/cart/items</code></td>
                        <td>Add item to cart</td>
                        <td>Writes to Redis (session-scoped). Validates product exists and is in stock before adding. Returns updated cart with real-time prices. Guest users use session_id; logged-in users use user_id.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>DELETE</code></td>
                        <td><code>/api/v1/cart/items/:product_id</code></td>
                        <td>Remove item from cart</td>
                        <td>Idempotent — removing a non-existent item returns 200 (not 404). This prevents race conditions when multiple tabs modify the same cart.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/checkout</code></td>
                        <td>Initiate checkout</td>
                        <td>Starts the order saga. Reserves inventory, calculates final price (apply coupons, tax, shipping). Returns a checkout_session with payment options. Requires Idempotency-Key header.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/orders/:id/pay</code></td>
                        <td>Submit payment</td>
                        <td>Processes payment via payment gateway. Idempotent via Idempotency-Key. On success, confirms the order and triggers fulfillment. On failure, releases inventory reservation.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/orders</code></td>
                        <td>List user orders</td>
                        <td>Returns paginated order history. Cursor-based pagination by created_at. Includes order status and tracking info. Single-shard query (sharded by user_id).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "results": [
    {
      "product_id": "prod_abc123",
      "title": "Apple MacBook Pro 16-inch M3 Max",
      "price": 3499.00,
      "rating": 4.7,
      "review_count": 2843,
      "image_url": "https://cdn.example.com/products/prod_abc123/thumb.webp",
      "in_stock": true,
      "prime_eligible": true,
      "seller": "Apple Official"
    }
  ],
  "facets": {
    "brand": [
      { "value": "Apple", "count": 142 },
      { "value": "Dell", "count": 98 },
      { "value": "Lenovo", "count": 87 }
    ],
    "price_ranges": [
      { "range": "0-500", "count": 1203 },
      { "range": "500-1000", "count": 845 },
      { "range": "1000-2000", "count": 432 },
      { "range": "2000+", "count": 156 }
    ],
    "rating": [
      { "value": "4+", "count": 1891 },
      { "value": "3+", "count": 2304 }
    ]
  },
  "total_count": 2636,
  "next_cursor": "eyJzY29yZSI6IDEuMjMsICJpZCI6ICJwcm9kX2FiYzEyMyJ9",
  "has_more": true
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Idempotency Keys for Checkout</strong>
                    <br />
                    Network failures are inevitable. If a buyer clicks "Pay" and their connection drops after
                    the server processes the payment but before the response arrives, the client will retry.
                    Without idempotency, the buyer gets charged twice. With an <code>Idempotency-Key</code>{' '}
                    header (a client-generated UUID), the server recognizes the retry, returns the original
                    response, and does not process payment again. Stripe, Amazon, and every payment API uses
                    this pattern. It is not optional.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PRODUCT CATALOG & SEARCH ============ */}
          <section id="product-catalog">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Product Catalog and Search
                </h2>
                <p>
                  Product search is the entry point to the entire e-commerce funnel. If search is slow or
                  returns irrelevant results, buyers leave. Amazon reports that every 100ms of added latency
                  costs 1% of revenue. At $500B annual revenue, that is $5B per 100ms.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Faceted Search Architecture
                </h3>
                <p>
                  Faceted search allows users to filter by multiple dimensions simultaneously: "Laptops under
                  $1000 from Dell with 4+ star rating and free shipping." Each filter is a "facet," and the
                  search results must update facet counts dynamically (e.g., after selecting "Dell," the brand
                  facet shows only Dell products, but the price facet updates to show counts within that subset).
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Indexing Pipeline',
                      desc: 'When a seller creates or updates a product in MongoDB, a Change Data Capture (CDC) event is published to Kafka. The Search Indexer service consumes this event, transforms the product document into an Elasticsearch-optimized format (denormalized with seller name, category breadcrumbs, computed fields like "prime_eligible"), and upserts it into the Elasticsearch index. Latency: product appears in search within 5-30 seconds of creation.',
                    },
                    {
                      title: 'Query Processing',
                      desc: 'User search queries hit the Search Service, which constructs an Elasticsearch bool query: text match on title/description (must clause), filter clauses for category/brand/price/rating (filter context, no scoring overhead), and aggregation clauses for facet counts. The query runs against a cluster of 50-100 Elasticsearch nodes with 2 replicas each for redundancy and read throughput.',
                    },
                    {
                      title: 'Autocomplete and Typo Tolerance',
                      desc: 'Autocomplete uses a dedicated Elasticsearch index with edge n-gram tokenization. As the user types "macb", the index matches "macbook" without waiting for the full query. Typo tolerance uses fuzzy matching (Levenshtein distance of 1-2). "mackbook" matches "macbook." These features run on a separate, smaller Elasticsearch cluster to isolate performance from the main search cluster.',
                    },
                    {
                      title: 'Search Ranking',
                      desc: 'Results are ranked by a combination of text relevance (BM25 score), sales velocity (products selling faster rank higher), review quality, seller reputation, and sponsored placement (paid ads). The ranking formula is a weighted combination, with weights tuned by A/B testing. Personalization (boosting brands the user has purchased before) is applied as a re-ranking step.',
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

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Elasticsearch Query (Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "query": {
    "bool": {
      "must": [
        { "multi_match": { "query": "laptop", "fields": ["title^3", "description", "brand^2"] } }
      ],
      "filter": [
        { "term": { "category": "Electronics.Computers.Laptops" } },
        { "range": { "price.amount": { "gte": 500, "lte": 1500 } } },
        { "range": { "rating.average": { "gte": 4.0 } } },
        { "term": { "inventory_status": "IN_STOCK" } }
      ]
    }
  },
  "aggs": {
    "brands": { "terms": { "field": "brand.keyword", "size": 20 } },
    "price_ranges": {
      "range": { "field": "price.amount", "ranges": [
        { "to": 500 }, { "from": 500, "to": 1000 },
        { "from": 1000, "to": 2000 }, { "from": 2000 }
      ]}
    },
    "avg_rating": { "avg": { "field": "rating.average" } }
  },
  "size": 20,
  "search_after": [1.23, "prod_abc123"]
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why search_after Instead of Offset Pagination</strong>
                    <br />
                    Elasticsearch's <code>from + size</code> pagination scans and discards all preceding results.
                    At page 100 with size 20, it processes 2000 documents and throws away 1980. Beyond page 500
                    (10,000 results), Elasticsearch refuses the query entirely. <code>search_after</code> uses
                    a cursor (the sort values of the last result) to seek directly to the next page — O(1)
                    regardless of depth. This is essential for "infinite scroll" product listings.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SHOPPING CART & SESSION MANAGEMENT ============ */}
          <section id="cart-session">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛒</span>
                  Shopping Cart and Session Management
                </h2>
                <p>
                  The shopping cart is deceptively complex. It appears simple (a list of product IDs and
                  quantities), but the real challenges are: guest-to-user cart merging, cross-device
                  synchronization, real-time price and availability updates, and handling the 70% abandonment
                  rate efficiently.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Persistent vs. Session Cart
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Session Cart (Guest)</th>
                        <th>Persistent Cart (Logged In)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> only (keyed by session_id cookie)</td>
                        <td>Redis (hot) + PostgreSQL (durable)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Durability</td>
                        <td>Lost if Redis node fails (acceptable — guest has no account)</td>
                        <td>Survives Redis failures via database fallback</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TTL</td>
                        <td>30 days (then auto-expires)</td>
                        <td>No expiration (persists indefinitely)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-device</td>
                        <td>No (tied to browser cookie)</td>
                        <td>Yes (synced via user_id)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Merge on Login</td>
                        <td colSpan={2}>When a guest logs in, session cart items are merged into their persistent cart. Conflicts (same product in both) take the higher quantity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Cart Data Model in Redis
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Redis Commands</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Add item to cart (Redis Hash)
HSET cart:user_123 prod_abc123 '{"qty":2,"price":3499.00,"added_at":"2026-02-16T10:00:00Z"}'
HSET cart:user_123 prod_def456 '{"qty":1,"price":29.99,"added_at":"2026-02-16T10:05:00Z"}'

# Get all cart items
HGETALL cart:user_123

# Remove item
HDEL cart:user_123 prod_abc123

# Set TTL for guest carts
EXPIRE cart:session_abc 2592000  # 30 days in seconds

# Cart merge on login (Lua script for atomicity)
-- For each item in guest cart:
--   If item exists in user cart, take max(guest_qty, user_qty)
--   If item does not exist, add it
-- Delete guest cart after merge`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Cart Abandonment and Price Changes</strong>
                    <br />
                    70% of carts are abandoned. This means most cart data is never used. Storing all carts
                    in a durable database wastes resources. Redis with TTL-based expiration is the right
                    default. For logged-in users, we async-persist to PostgreSQL every 30 seconds — not on
                    every cart modification.
                    <br /><br />
                    When a buyer returns to their cart after days, product prices and availability may have
                    changed. The Cart Service re-validates all items on cart load: checks current prices,
                    checks inventory status, and displays "price changed" or "out of stock" badges. The
                    cart never guarantees a price — only the checkout flow locks in pricing.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ORDER PROCESSING PIPELINE ============ */}
          <section id="order-processing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Order Processing Pipeline
                </h2>
                <p>
                  Order processing is the heart of e-commerce and the hardest distributed systems problem
                  in this design. A single order touches inventory, payment, fraud detection, tax calculation,
                  seller notification, and fulfillment. These operations span multiple services with independent
                  databases — no single transaction can encompass them all.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Order State Machine
                </h3>
                <p>
                  Every order follows a deterministic state machine. Each transition is triggered by an event,
                  and invalid transitions are rejected. This prevents impossible states like "DELIVERED before
                  SHIPPED" and enables clear error handling at every step.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Order State Machine</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`CART
  ↓ [checkout initiated]
PENDING_INVENTORY
  ↓ [inventory reserved]        → CANCELLED (insufficient stock)
PENDING_PAYMENT
  ↓ [payment authorized]        → CANCELLED (payment declined)
PENDING_FRAUD_CHECK
  ↓ [fraud check passed]        → CANCELLED (fraud detected)
CONFIRMED
  ↓ [sent to fulfillment]
PROCESSING
  ↓ [items picked and packed]
SHIPPED
  ↓ [carrier confirms delivery]
DELIVERED
  ↓ [return window expires or return initiated]
COMPLETED / RETURNED

At any state: CANCELLED (buyer-initiated or system-initiated)
             → triggers compensating actions (refund, inventory release)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Saga Pattern: Why and How
                </h3>
                <p>
                  Traditional database transactions (BEGIN, operations, COMMIT) cannot span multiple
                  microservices. The inventory database is on a different server than the payment database.
                  Two-phase commit (2PC) is theoretically possible but practically unusable at scale: it
                  locks resources across services, any participant failure blocks all others, and it does
                  not work across heterogeneous systems (PostgreSQL + Stripe API).
                </p>
                <p>
                  The <strong>Saga pattern</strong> replaces one distributed transaction with a sequence of
                  local transactions, each with a compensating action that undoes its effect on failure:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Reserve Inventory',
                      desc: 'Inventory Service decrements available stock and increments reserved stock using optimistic locking (WHERE version = expected_version). If stock is insufficient, the saga aborts immediately — no payment is attempted. Compensating action: release the reservation (increment available, decrement reserved).',
                    },
                    {
                      title: 'Step 2: Authorize Payment',
                      desc: 'Payment Service sends an authorization request to the payment gateway (Stripe, PayPal). This places a hold on the buyer\'s funds without capturing them. If authorization fails (insufficient funds, fraud flag), the saga triggers the inventory compensation. Compensating action: void the authorization.',
                    },
                    {
                      title: 'Step 3: Fraud Check',
                      desc: 'Fraud Detection Service scores the transaction based on buyer history, shipping address anomalies, and ML-based risk assessment. Runs asynchronously for most orders (low-risk pass within 100ms). High-risk orders are queued for manual review. Compensating action: void payment authorization + release inventory.',
                    },
                    {
                      title: 'Step 4: Confirm Order',
                      desc: 'Order Service transitions the order to CONFIRMED. Publishes OrderConfirmed event to Kafka. This triggers seller notification, buyer confirmation email, analytics recording, and fulfillment initiation. No compensating action needed at this point — the order is committed.',
                    },
                    {
                      title: 'Step 5: Capture Payment',
                      desc: 'Payment Service captures the authorized amount (converts the hold into an actual charge). This happens after confirmation to ensure we only charge for orders we can fulfill. Some merchants delay capture until shipment. Compensating action: issue refund.',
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
                    <strong>Choreography vs. Orchestration</strong>
                    <br />
                    There are two saga implementation styles. <strong>Choreography:</strong> each service
                    publishes events and other services react. No central coordinator. Pros: loosely coupled,
                    no single point of failure. Cons: hard to track overall order status, complex debugging.{' '}
                    <strong>Orchestration:</strong> an Order Orchestrator service coordinates the saga, calling
                    each service in sequence. Pros: clear flow, easy monitoring. Cons: the orchestrator is a
                    potential bottleneck.
                    <br /><br />
                    For e-commerce checkout, <strong>orchestration is preferred</strong> because the flow is
                    sequential (you must reserve inventory before authorizing payment), the business logic is
                    complex (retry policies differ per step), and observability is critical (support agents
                    need to see exactly where an order failed). Amazon uses an orchestrator for order processing.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Order Processing Latency Target</strong>
                    <br />
                    The entire checkout saga (from "Place Order" click to "Order Confirmed" screen) must
                    complete in under <strong>3 seconds</strong>. At 100K orders/sec during Prime Day, this
                    means 300K concurrent saga executions. The orchestrator must be stateless (saga state stored
                    in the database, not in memory) to scale horizontally. Each saga step targets sub-500ms
                    latency, with aggressive timeouts and circuit breakers to fail fast on downstream issues.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INVENTORY MANAGEMENT ============ */}
          <section id="inventory">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Inventory Management
                </h2>
                <p>
                  Inventory management is the most consistency-critical component in the entire system.
                  Overselling (accepting an order for an out-of-stock item) damages customer trust and
                  triggers costly compensations. Underselling (showing "out of stock" when items are available)
                  loses revenue. The system must be both accurate and fast.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Distributed Inventory Model
                </h3>
                <p>
                  Amazon has 200+ fulfillment centers worldwide. A single product's inventory is distributed
                  across multiple warehouses. The inventory model tracks three quantities per product per warehouse:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Quantity Type</th>
                        <th>Definition</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Physical Stock</td>
                        <td>Actual units physically present in the warehouse</td>
                        <td>100 units on shelves</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reserved</td>
                        <td>Units held for in-progress orders (inventory reserved but not yet shipped)</td>
                        <td>15 units reserved for pending orders</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Available</td>
                        <td>Physical - Reserved = units that can be sold</td>
                        <td>100 - 15 = 85 units available</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Reservation Pattern (Preventing Overselling)
                </h3>
                <p>
                  When two buyers simultaneously attempt to purchase the last item, only one must succeed.
                  We use <strong>optimistic concurrency control</strong> with version numbers:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Atomic Inventory Reservation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Attempt to reserve 1 unit (optimistic locking)
UPDATE inventory
SET reserved = reserved + 1,
    version = version + 1
WHERE product_id = 'prod_abc123'
  AND warehouse_id = 'warehouse_us_east_1'
  AND version = 42                    -- Expected version
  AND (quantity - reserved) >= 1;     -- Sufficient available stock

-- If affected_rows = 0: either version mismatch (concurrent update)
--   or insufficient stock. Retry with fresh version or fail.
-- If affected_rows = 1: reservation succeeded.

-- Reservation has a TTL (10 minutes). If payment is not completed,
-- a background job releases the reservation:
UPDATE inventory
SET reserved = reserved - 1,
    version = version + 1
WHERE product_id = 'prod_abc123'
  AND warehouse_id = 'warehouse_us_east_1'
  AND reservation_id = 'res_xyz789'
  AND reserved > 0;`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Optimistic Locking Over Pessimistic Locking</strong>
                    <br />
                    Pessimistic locking (SELECT ... FOR UPDATE) holds a row lock until the transaction commits.
                    If 1000 buyers try to buy the same hot product simultaneously, 999 of them wait in a
                    lock queue. At 100K orders/sec, this creates severe contention and timeout cascades.
                    <br /><br />
                    Optimistic locking (version check) does not hold locks. All 1000 buyers read the current
                    version, attempt the UPDATE, and only one succeeds (the first to execute). The other 999
                    get affected_rows=0, re-read the current state, and retry or fail immediately. No waiting,
                    no lock queues. The trade-off: more retries under high contention, but total throughput
                    is much higher.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Inventory Consistency for Product Display
                </h3>
                <p>
                  Showing "In Stock" or "Only 3 left!" on the product page does not require real-time
                  accuracy. A 30-second delay is acceptable because the actual availability check happens
                  at checkout. We use a tiered approach:
                </p>
                <ul className="inline-list">
                  <li><strong>Product page:</strong> Reads from <TechTooltip techId="redis">Redis</TechTooltip> cache (updated every 30 seconds via Kafka events). Shows approximate availability.</li>
                  <li><strong>Cart addition:</strong> Soft check against Redis. Allows adding even if stock is low (validated at checkout).</li>
                  <li><strong>Checkout:</strong> Real-time check against <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with row-level locking. Strong consistency required here.</li>
                </ul>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CHECKOUT & PAYMENT FLOW ============ */}
          <section id="checkout-payment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💳</span>
                  Checkout and Payment Flow
                </h2>
                <p>
                  Checkout is the most revenue-critical flow in the system. Every millisecond of latency,
                  every confusing error message, and every unnecessary step costs conversions. Amazon's
                  one-click checkout patent was valued at billions because it removed friction from this flow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Step Checkout Flow
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Cart Validation',
                      desc: 'Re-validate all cart items: check current prices (prices may have changed since items were added), verify inventory availability, validate seller status (seller may have been suspended), and check shipping eligibility to the buyer\'s address. Display any changes to the buyer before proceeding. This prevents surprises at payment time.',
                    },
                    {
                      title: 'Step 2: Price Calculation',
                      desc: 'Calculate the final order total: item subtotal + shipping cost + tax (calculated per state/country using a tax service) - coupon discounts - loyalty points. Each component is calculated by a dedicated sub-service. The Price Calculation Service aggregates them. This total is locked for 10 minutes (the checkout session TTL). Price changes during this window do not affect the buyer.',
                    },
                    {
                      title: 'Step 3: Shipping Selection',
                      desc: 'Present available shipping options based on the buyer\'s address, item weights/dimensions, and carrier availability. Options include standard (5-7 days), express (2-day), and same-day (where available). Each option has a different cost and estimated delivery date. The Shipping Service queries carrier APIs (UPS, FedEx, USPS) in parallel and returns aggregated options.',
                    },
                    {
                      title: 'Step 4: Payment Method Selection',
                      desc: 'Buyer selects from saved payment methods or enters a new one. Payment information is tokenized client-side (Stripe.js, PayPal SDK) — raw card numbers never touch our servers (PCI compliance). The token is sent to our Payment Service, which communicates with the payment processor in an isolated, PCI-compliant network segment.',
                    },
                    {
                      title: 'Step 5: Order Placement',
                      desc: 'Buyer clicks "Place Order." The saga begins: reserve inventory, authorize payment, run fraud check. If all succeed, order is confirmed and the buyer sees a confirmation page with the order ID. Total time target: under 3 seconds. If any step fails, compensating actions unwind all previous steps and the buyer sees a specific error message.',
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
                  Payment Processing: Exactly-Once Semantics
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Problem</th>
                        <th>Solution</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network timeout on payment</td>
                        <td>Server processed payment but client did not receive response. Client retries.</td>
                        <td>Idempotency key: server recognizes the retry by the same key and returns the original result without re-charging.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server crash mid-payment</td>
                        <td>Payment authorized but order record not created. Money held but no order.</td>
                        <td>Write-ahead log: before calling the payment gateway, the saga step is recorded in the database. A recovery process detects orphaned authorizations and either completes or voids them.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Double-click on Pay button</td>
                        <td>Two payment requests sent within milliseconds.</td>
                        <td>Client-side: disable button after first click. Server-side: idempotency key (same as network timeout scenario).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partial order failure</td>
                        <td>Order has 3 items from different sellers. One seller's item goes out of stock mid-checkout.</td>
                        <td>The system can either fail the entire order or allow partial fulfillment (ship available items, cancel unavailable ones). Amazon uses partial fulfillment. Each order_item has its own status within the order.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Authorization vs. Capture: Why Two Steps?</strong>
                    <br />
                    Authorization places a hold on the buyer's funds. Capture actually transfers the money.
                    We separate these because: (1) We want to confirm the order before taking money. If fraud
                    check fails after payment, we would need to refund — which takes 5-10 business days.
                    Voiding an authorization is instant. (2) For multi-seller orders, we capture each seller's
                    portion separately, only when their items ship. This prevents paying a seller before they
                    fulfill. (3) Authorizations expire after 7 days. If an item is backordered, the authorization
                    is re-issued when the item becomes available.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RECOMMENDATION ENGINE ============ */}
          <section id="recommendations">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Recommendation Engine Integration
                </h2>
                <p>
                  Recommendations drive 35% of Amazon's revenue. "Customers who bought this also bought"
                  and "Recommended for you" are not simple features — they are backed by a sophisticated
                  ML pipeline that processes billions of user-item interactions daily.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Recommendation Types and Data Sources
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Recommendation Type</th>
                        <th>Algorithm</th>
                        <th>Latency</th>
                        <th>Where Shown</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frequently Bought Together</td>
                        <td>Co-purchase analysis (item-item collaborative filtering)</td>
                        <td>Pre-computed (batch, updated hourly)</td>
                        <td>Product detail page, cart page</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Customers Also Viewed</td>
                        <td>Session-based collaborative filtering</td>
                        <td>Pre-computed (batch, updated hourly)</td>
                        <td>Product detail page</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommended For You</td>
                        <td>User-item matrix factorization + deep learning</td>
                        <td>Near real-time (updated per session)</td>
                        <td>Home page, email campaigns</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Similar Products</td>
                        <td>Content-based filtering (product attributes + embeddings)</td>
                        <td>Pre-computed (batch, updated daily)</td>
                        <td>Product detail page, search results</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recently Viewed</td>
                        <td>Simple recency tracking per user</td>
                        <td>Real-time (Redis list per user)</td>
                        <td>Home page, sidebar</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Architecture of the Recommendation Pipeline
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Event Collection',
                      desc: <>All user interactions (views, clicks, add-to-cart, purchases, reviews) are published to <TechTooltip techId="kafka">Kafka</TechTooltip> as events. <TechTooltip techId="flink">Apache Flink</TechTooltip> processes these streams in real-time for session-level features and aggregates them for batch features. Events are also stored in S3 for offline training.</>,
                    },
                    {
                      title: 'Feature Engineering (Batch)',
                      desc: 'Daily batch jobs on the data lake compute features: purchase co-occurrence matrices, user preference vectors, product similarity embeddings. These features are stored in a feature store for both training and serving. Batch processing handles the full dataset (500M users x 300M products).',
                    },
                    {
                      title: 'Model Training',
                      desc: 'ML models are trained weekly on the latest data. Techniques include matrix factorization (ALS algorithm) for collaborative filtering, deep neural networks for personalized ranking, and gradient-boosted trees for click-through rate prediction. Models are evaluated on held-out data and deployed via A/B testing.',
                    },
                    {
                      title: 'Serving Layer',
                      desc: <>Pre-computed recommendations are stored in <TechTooltip techId="redis">Redis</TechTooltip> (keyed by user_id or product_id). When a buyer views a product page, the Recommendation Service reads pre-computed "frequently bought together" from Redis (&lt;5ms). For personalized homepage recommendations, a lightweight re-ranking model runs in real-time, adjusting pre-computed candidates based on the current session context.</>,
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
                    <strong>Why Pre-Compute Instead of Real-Time Inference?</strong>
                    <br />
                    Running a neural network inference for every product page view at 50K QPS would require
                    a massive GPU fleet. Instead, we pre-compute the top 50 recommendations per product and
                    per user, store them in Redis, and serve them in under 5ms. The re-ranking step (adjusting
                    order based on session context) is a lightweight linear model that runs on CPU in under 10ms.
                    This two-tier approach gives us personalization without the cost of real-time deep learning inference.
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
                  response to a measured constraint. The 20x Prime Day traffic spike drives most
                  scaling decisions.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '⚖️',
                      title: 'Horizontal Auto-Scaling',
                      desc: 'Each microservice runs on Kubernetes with Horizontal Pod Autoscaler. Scaling triggers: CPU > 70%, request latency p99 > threshold, or Kafka consumer lag > 10K messages. During Prime Day, pre-scaling warms up instances 30 minutes before the event. Why not vertical scaling? A single machine tops out at ~128 cores. Product Search alone needs 500+ Elasticsearch nodes during peak.',
                    },
                    {
                      icon: '⚡',
                      title: 'Multi-Tier Caching',
                      desc: <>L1: Browser cache (product images, 1yr TTL). L2: CDN edge cache (product pages, 5min TTL). L3: <TechTooltip techId="redis">Redis</TechTooltip> application cache (product data, inventory status, cart). L4: Database buffer pool. Each tier absorbs 90%+ of misses from the previous tier. By L4, only 0.01% of requests hit the actual database.</>,
                    },
                    {
                      icon: '🔀',
                      title: 'Database Sharding',
                      desc: <>Orders sharded by user_id (all user orders on one shard). Inventory sharded by product_id (all stock data for one product on one shard). <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> auto-shards its indices across nodes. MongoDB uses hash-based sharding on product_id for even distribution.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Async Event-Driven Processing',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> decouples the critical checkout path from downstream processing. After "Place Order" succeeds, the buyer sees confirmation in under 3 seconds. Seller notification, analytics, search index update, and recommendation model update happen asynchronously over the next seconds to minutes.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Deployment',
                      desc: 'Active-active data centers in US-East, EU-West, AP-Southeast. Product catalog and search are replicated across all regions (eventual consistency, 5-30 second lag). Orders are processed in the buyer\'s nearest region. Cross-region replication via Kafka MirrorMaker for event streams. Why multi-region? 200M+ international buyers cannot tolerate 200ms+ latency to a US-only deployment.',
                    },
                    {
                      icon: '📊',
                      title: 'Read Replicas and CQRS',
                      desc: 'Command Query Responsibility Segregation: writes go to the primary PostgreSQL instances (orders, inventory). Reads are served from dedicated read replicas or materialized views optimized for specific query patterns. Order history reads hit replicas. Inventory checks during browsing hit Redis cache. Only checkout hits the primary. This separates read and write scaling entirely.',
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

          {/* ============ DATA FLOW ============ */}
          <section id="dataflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Data Flow: End-to-End Order Lifecycle
                </h2>
                <p>
                  Let us trace a complete order from product search to delivery confirmation.
                  Understanding this end-to-end flow demonstrates how all components work together
                  and where each technology earns its place.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Detailed Order Flow with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'T+0ms: Buyer Searches "wireless headphones"',
                      desc: 'Request hits API Gateway, which validates JWT and routes to Search Service. Search Service constructs an Elasticsearch query with the buyer\'s filters. Elasticsearch returns results in 30-80ms. Response includes product IDs, titles, prices, images (CDN URLs), and facet counts. Total: ~100ms.',
                    },
                    {
                      title: 'T+5s: Buyer Views Product Detail Page',
                      desc: <>GET /api/v1/products/:id hits Product Service. Product data is served from <TechTooltip techId="redis">Redis</TechTooltip> cache (&lt;5ms) or <TechTooltip techId="mongodb">MongoDB</TechTooltip> on cache miss (~20ms). Inventory status (In Stock / Only 3 left!) from Redis cache. Recommendations (Frequently Bought Together) from Redis. Images served from CDN. Total: ~50ms.</>,
                    },
                    {
                      title: 'T+30s: Buyer Adds to Cart',
                      desc: 'POST /api/v1/cart/items writes to Redis hash (HSET cart:user_123 prod_id quantity). Soft inventory check against Redis (non-blocking). If item appears out of stock in cache, show warning but still allow add (final check at checkout). Cart Service asynchronously persists to PostgreSQL for logged-in users. Total: ~10ms.',
                    },
                    {
                      title: 'T+2min: Buyer Initiates Checkout',
                      desc: 'POST /api/v1/checkout triggers cart validation: re-check all prices, verify inventory, calculate tax (external tax API), apply coupons, compute shipping options. Creates a checkout_session with a 10-minute TTL. Returns the final order summary. Total: ~500ms.',
                    },
                    {
                      title: 'T+3min: Buyer Clicks "Place Order"',
                      desc: <>POST /api/v1/orders/:id/pay with Idempotency-Key header. The saga orchestrator begins:
                        (1) Reserve inventory via <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> atomic UPDATE (~50ms).
                        (2) Authorize payment via Stripe API (~800ms).
                        (3) Run fraud check (~100ms for low-risk).
                        (4) Confirm order, publish OrderConfirmed to <TechTooltip techId="kafka">Kafka</TechTooltip>.
                        Total: ~1.5-2.5s. Buyer sees "Order Confirmed!" page.</>,
                    },
                    {
                      title: 'T+3min to T+5min: Async Post-Order Processing',
                      desc: 'Kafka consumers process OrderConfirmed event independently: Notification Service sends confirmation email and push notification. Seller Service notifies the seller. Analytics Service records the conversion. Recommendation Service updates the user\'s purchase history. Search Service updates the product\'s sales velocity score.',
                    },
                    {
                      title: 'T+1hr to T+48hr: Fulfillment',
                      desc: 'Fulfillment Service assigns the order to the nearest warehouse with available stock. Warehouse management system (WMS) creates pick lists. Workers pick items, pack them, and hand off to carriers. Tracking number is generated and sent to the buyer. Order status transitions: PROCESSING, SHIPPED, OUT_FOR_DELIVERY, DELIVERED.',
                    },
                    {
                      title: 'T+2-5 days: Delivery and Completion',
                      desc: 'Carrier webhook notifies our system of delivery. Order status transitions to DELIVERED. Payment capture is finalized (if not already captured at shipment). Seller payout is scheduled. A 30-day return window opens. After the window closes, the order transitions to COMPLETED.',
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
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first during Prime Day?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inventory Hot Partition</td>
                        <td>PS5 launch: 1M buyers try to purchase 10K units simultaneously. Single product_id shard overwhelmed.</td>
                        <td>Split inventory across virtual sub-shards per warehouse. Use a distributed counter (Redis + Lua) for approximate stock check before hitting PostgreSQL. Queue excess requests.</td>
                        <td>Inventory database timeout. Checkout failures cascade. Lost revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>100K orders/sec at Prime Day peak. Post-order consumers cannot keep up with event volume.</td>
                        <td>Auto-scale consumer instances. Increase partition count for parallelism. Separate fast-path consumers (email confirmation) from slow-path (analytics). Kafka retains events for 7 days — no data loss.</td>
                        <td>Delayed order confirmations. Seller notifications late. Analytics data stale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elasticsearch Query Latency Spike</td>
                        <td>Complex faceted queries on 300M documents during traffic spike. Garbage collection pauses on JVM-based Elasticsearch.</td>
                        <td>Cache popular queries in Redis (top 10K searches cover 80% of traffic). Use Elasticsearch routing to send same-category queries to specialized nodes. Tune JVM heap size to avoid long GC pauses.</td>
                        <td>Search latency exceeds 200ms. Buyers abandon. Revenue lost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment Gateway Timeout</td>
                        <td>Stripe/PayPal experience degraded performance during high-traffic events. Authorization calls take 5+ seconds instead of 800ms.</td>
                        <td>Circuit breaker: if payment gateway latency exceeds 3 seconds, fail fast and show "try again." Support multiple payment gateways with automatic failover. Queue non-critical orders for retry.</td>
                        <td>Checkout hangs for 30 seconds. Buyers abandon cart. Double-charge risk if timeout handling is poor.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cart Redis Memory Pressure</td>
                        <td>During flash sales, millions of new carts are created simultaneously. Redis memory fills up.</td>
                        <td>LRU eviction policy on guest carts (oldest carts evicted first). Logged-in carts are persisted to PostgreSQL before eviction. Monitor memory usage and auto-scale Redis cluster.</td>
                        <td>Redis OOM errors. Cart operations fail. Buyers cannot add items.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDN Cache Stampede</td>
                        <td>New product launch: 500K buyers request the same product page before CDN has cached it.</td>
                        <td>Request coalescing at CDN edge (one request to origin, all others wait). Pre-warm CDN before major product launches. Use stale-while-revalidate cache headers for catalog pages.</td>
                        <td>Origin overloaded with 500K concurrent requests for the same page. Product page returns 503.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the inventory hot partition problem demonstrates you have thought
                    about real-world scenarios. Say: "The biggest risk during a flash sale is the inventory
                    hot shard. When 1 million buyers try to purchase the same limited item, here is how I would
                    handle it..." This instantly signals senior-level thinking and differentiates you from
                    candidates who only discuss the happy path.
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
                        <th>Why It is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Saga pattern over 2PC</td>
                        <td>No distributed locks, each service scales independently, no blocking waits</td>
                        <td>Complex compensating actions, eventual consistency between saga steps, harder debugging</td>
                        <td>At 100K orders/sec, 2PC would lock inventory rows across services for 800ms+ (payment gateway latency). 100K concurrent locks would deadlock the system. Sagas trade consistency window for throughput.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MongoDB for catalog (not PostgreSQL)</td>
                        <td>Flexible schema per product category, natural document model, no JOINs needed</td>
                        <td>No ACID transactions across products, weaker query capabilities vs SQL</td>
                        <td>A laptop has 20 attributes; a book has 5 completely different attributes. Relational EAV tables (entity-attribute-value) are 10x slower than document lookups. Product reads are always by product_id — no cross-product transactions needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency for search</td>
                        <td>Search cluster operates independently, no coupling to write path, higher availability</td>
                        <td>New products appear in search 5-30 seconds after creation, not instantly</td>
                        <td>A seller listing a new product does not need it to appear in search within milliseconds. The alternative (synchronous write to Elasticsearch on every product update) would couple the critical catalog write path to search availability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis for carts (not only database)</td>
                        <td>Sub-1ms cart operations, handles 400K ops/sec at peak, graceful degradation</td>
                        <td>Data loss risk on Redis node failure, dual-write complexity for persistent carts</td>
                        <td>70% of carts are abandoned. Storing all carts only in PostgreSQL wastes expensive database resources on data that is mostly thrown away. Redis TTL auto-cleans abandoned carts. The 30% that convert to orders are durably persisted.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Optimistic over pessimistic locking</td>
                        <td>No lock contention, higher throughput, no deadlocks</td>
                        <td>Retries needed on conflict, slightly more complex application logic</td>
                        <td>For a PS5 launch with 1M concurrent buyers on 10K units, pessimistic locking would queue 1M transactions on one row. Lock wait timeout after 30 seconds means 999K checkout failures. Optimistic locking fails fast and retries only when needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices (not monolith)</td>
                        <td>Independent scaling, deployment, and team ownership. PCI isolation for payments.</td>
                        <td>Network latency between services, distributed tracing complexity, operational overhead</td>
                        <td>Amazon has 10,000+ engineers. A monolith would mean 10,000 people deploying to one codebase. The Payment Service requires PCI DSS Level 1 compliance — isolating it in its own network segment is dramatically simpler as a microservice than as a module in a monolith.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice for E-Commerce</strong>
                    <br />
                    Unlike social media (which is predominantly AP — available and partition-tolerant),
                    e-commerce requires a <strong>nuanced mix of CP and AP subsystems</strong>:
                    <br /><br />
                    <strong>CP subsystems:</strong> Inventory management and payment processing choose consistency
                    over availability. During a network partition, it is better to reject orders (temporary
                    unavailability) than to oversell items (inconsistency that requires costly compensations).
                    <br /><br />
                    <strong>AP subsystems:</strong> Product search, recommendations, and product detail pages
                    choose availability. During a partition, showing slightly stale product data (5-second-old
                    price) is far better than showing an error page. The actual price is validated at checkout
                    (which is CP), so stale browse data causes no financial harm.
                    <br /><br />
                    This per-subsystem CAP analysis is what distinguishes a senior e-commerce architect from
                    someone who simply says "we choose AP" for the entire system.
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
                  <li><span>1.</span>"Amazon Architecture" - High Scalability (foundational microservices case study)</li>
                  <li><span>2.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 7-9 on transactions and consistency</li>
                  <li><span>3.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on E-commerce design patterns</li>
                  <li><span>4.</span>"Building Microservices" by Sam Newman (O'Reilly) — Saga pattern and service decomposition</li>
                  <li><span>5.</span>"Dynamo: Amazon's Highly Available Key-value Store" - Amazon (consistent hashing, eventual consistency)</li>
                  <li><span>6.</span>"Amazon DynamoDB: A Scalable, Predictably Performant, and Fully Managed NoSQL Database Service" - USENIX ATC 2022</li>
                  <li><span>7.</span>"Sagas" by Hector Garcia-Molina, Kenneth Salem (Princeton) — Original saga pattern paper</li>
                  <li><span>8.</span>"Elasticsearch: The Definitive Guide" — Faceted search and inverted index internals</li>
                  <li><span>9.</span>"Amazon Prime Day 2023 - Behind the Scenes" - AWS Blog (scaling strategies and traffic patterns)</li>
                  <li><span>10.</span>"Two Generals' Problem and Exactly-Once Delivery" — Why payment idempotency is fundamentally necessary</li>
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
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'mongodb', name: 'MongoDB', icon: '🍃' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'nginx', name: 'Nginx', icon: '🔄' },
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

export default EcommercePlatform;
