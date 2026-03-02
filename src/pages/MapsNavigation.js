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
  { id: 'tile-rendering', label: 'Map Tile Rendering' },
  { id: 'routing-engine', label: 'Routing Engine' },
  { id: 'traffic', label: 'Real-Time Traffic' },
  { id: 'geocoding', label: 'Geocoding & Reverse Geocoding' },
  { id: 'poi-search', label: 'POI Search & Discovery' },
  { id: 'navigation', label: 'Turn-by-Turn Navigation' },
  { id: 'database', label: 'Database Design' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MapsNavigation() {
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
            <h1 className="problem-detail__title">Design a Maps and Navigation System (like Google Maps)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Apple, Uber, Mapbox, HERE</span>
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
                    <span className="summary-box__item-value">Design a global-scale maps and navigation platform with real-time routing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1B+ users, 150M daily navigations, 50B+ tiles served/day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Tile rendering at scale, real-time routing, traffic integration, offline maps</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Graph databases, contraction hierarchies, vector tiles, CDN, Kafka, Redis</span>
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
                  Google Maps is the most widely used mapping application in the world, serving over{' '}
                  <strong>1 billion monthly active users</strong> across 220+ countries and territories.
                  Launched in 2005, it has evolved from a simple web-based map viewer into a comprehensive
                  navigation platform that provides real-time directions, traffic information, street-level
                  imagery, and local business discovery.
                </p>
                <p>
                  The system processes approximately <strong>150 million navigation requests daily</strong>,
                  serves over <strong>50 billion map tiles per day</strong>, and ingests real-time GPS probe
                  data from hundreds of millions of devices to provide live traffic estimates. The underlying
                  road network graph contains over <strong>1 billion road segments</strong> globally, and the
                  total map dataset exceeds <strong>20 petabytes</strong> of geospatial data.
                </p>
                <p>
                  Designing a system like Google Maps is one of the most challenging system design questions
                  asked at top tech companies. It tests your understanding of graph algorithms, geospatial
                  data structures, real-time stream processing, and globally distributed systems. Unlike
                  typical CRUD applications, a maps system requires deep algorithmic knowledge combined
                  with massive-scale infrastructure.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The scope of "Design Google Maps" is enormous. In an interview, clarify which aspects
                    the interviewer wants to focus on. Common focal points include: the tile serving
                    pipeline, the routing engine, or the real-time traffic system. Each alone could fill
                    a 45-minute interview. Start broad, then deep-dive where the interviewer directs.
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
                  A maps system is fundamentally different from typical web applications. It is not a
                  CRUD system with users and posts. It is a <strong>geospatial computation engine</strong>{' '}
                  layered on top of a massive, continuously updated dataset. The mental model we need
                  is closer to a scientific computing system than a social media platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose into Core Capabilities
                </h3>
                <p>
                  Strip away the brand name and reduce the system to its fundamental operations.
                  A mapping platform, at its core, does five things:
                </p>
                <ul className="inline-list">
                  <li><strong>Render:</strong> Display a visual map at any location and zoom level (tile serving).</li>
                  <li><strong>Route:</strong> Compute the optimal path between two or more points (shortest path on a weighted graph).</li>
                  <li><strong>Locate:</strong> Convert between addresses and coordinates (geocoding and reverse geocoding).</li>
                  <li><strong>Search:</strong> Find points of interest near a location (spatial indexing and ranking).</li>
                  <li><strong>Navigate:</strong> Guide the user in real-time with turn-by-turn instructions, re-routing on deviation.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>read-dominated, compute-intensive</strong> nature
                  of the system. Users almost never write data directly. Instead, the system continuously
                  ingests sensor data (GPS probes, traffic cameras) and pre-computes results (tiles, routes)
                  for fast reads. This observation drives the entire architecture toward pre-computation
                  and aggressive caching.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you start by identifying that a maps system is fundamentally a pre-computation
                    and caching problem rather than a real-time computation problem, you immediately
                    demonstrate systems-level thinking. Most candidates jump to "run Dijkstra on every
                    request" which does not scale.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank sub-problems by complexity to know
                  where to invest our design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Routing Engine</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>1 billion road segments, shortest path must return in under 500ms. Naive Dijkstra on the full graph would take minutes. Requires advanced preprocessing (contraction hierarchies).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Traffic</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Ingesting GPS probe data from hundreds of millions of devices in real-time. Must map-match noisy GPS to road segments, estimate flow speeds, and propagate updates to routing within seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tile Rendering and Serving</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Billions of tiles across 20+ zoom levels. Pre-rendering all tiles would require exabytes of storage. Must balance pre-rendering vs. on-demand rendering with aggressive CDN caching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Turn-by-Turn Navigation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Continuous GPS tracking, deviation detection, real-time re-routing. Must work in low-connectivity areas with offline map data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geocoding</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Parsing ambiguous address strings across 200+ countries with different formats. Requires NLP and large address databases. Well-studied problem with established solutions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>POI Search</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Spatial search with text matching and ranking. Solved by geospatial indexes (R-tree, geohash) plus Elasticsearch. Not the core challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The routing engine and real-time traffic system are the hardest
                  problems. Together they consume 70% of design effort. An interviewer will probe your
                  understanding of contraction hierarchies, A* heuristics, and GPS map-matching.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force
                  architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~580K tile requests per second</strong> — At peak, 50 billion tiles/day
                    concentrated during daylight hours globally. No single origin can serve this.
                    A multi-tier CDN with edge caching is mandatory.
                  </li>
                  <li>
                    <strong>~1,700 route requests per second</strong> — 150M navigations/day. Each route
                    computation on the raw graph would take 2-5 seconds. At 1,700 QPS, we would need
                    thousands of CPU cores running Dijkstra simultaneously. Pre-processed graph structures
                    (contraction hierarchies) reduce route computation to under 1 millisecond.
                  </li>
                  <li>
                    <strong>500M GPS probe updates per minute</strong> — Hundreds of millions of
                    phones reporting location every 1-3 seconds. This is a stream processing problem
                    requiring Kafka and Flink at massive scale.
                  </li>
                  <li>
                    <strong>20+ PB of geospatial data</strong> — Satellite imagery, street-level photos,
                    3D building models, road geometry, POI databases. Must be stored, versioned, and
                    served globally. Object storage with CDN is the only viable approach.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Pre-Computation Principle</strong>
                    The most important architectural insight for a maps system: <strong>anything that can
                    be computed ahead of time, should be</strong>. Map tiles are pre-rendered. Routing
                    graphs are pre-processed with contraction hierarchies. Geocoding indexes are pre-built.
                    The only truly real-time computation is integrating live traffic into pre-computed routes.
                    This principle reduces the hot path from minutes of computation to milliseconds of lookup.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style
                </h3>
                <p>
                  A maps system has unique architectural constraints that differ from typical web applications:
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
                        <td>Tile rendering requires GPU instances. Routing requires massive RAM for graph structures. Traffic processing requires stream processors. These cannot share the same deployment unit.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each subsystem (tiles, routing, traffic, search, geocoding) has radically different compute profiles. The tile server is IO-bound, the routing engine is CPU-and-memory-bound, traffic processing is stream-oriented. Independent scaling is essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture (Batch + Stream)</td>
                        <td style={{ color: '#10b981' }}>Partially</td>
                        <td>Traffic data processing naturally fits lambda architecture: batch layer for historical patterns, speed layer for real-time GPS probes. Tiles use a batch pipeline. Routing uses pre-computed structures updated periodically.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> We adopt a microservices architecture with batch and stream
                  processing pipelines. The tile pipeline is entirely batch (pre-render, cache, serve).
                  The traffic pipeline is a classic lambda architecture. The routing engine uses
                  pre-computed data structures refreshed on a schedule. Each service scales independently
                  based on its unique resource profile.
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
                      desc: 'Draw the boxes and arrows. Identify services (tile server, routing engine, traffic service, geocoder, POI search, navigation engine), data stores, and communication patterns.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Components',
                      desc: 'Zoom into tile rendering (vector vs. raster, zoom levels), routing (contraction hierarchies, A*), and traffic integration (GPS map-matching, speed estimation). These three areas prove depth.',
                    },
                    {
                      title: 'Data Model and Access Patterns',
                      desc: 'Define how road graphs, tile data, POIs, and traffic state are stored. The access pattern drives the storage choice: spatial lookups require geospatial indexes, graph traversal requires adjacency lists.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define the contract for tile requests, route computation, geocoding, and search. Include protocol choices (HTTP/2 for tiles, gRPC for internal services, WebSocket for navigation tracking).',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the CDN handle 580K tile requests per second? Does the routing cluster have enough RAM for the contracted graph? Do Kafka partitions handle 500M GPS probes per minute?',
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
                    Many candidates treat a maps system like a regular web app: "put routes in a database,
                    query on request." This ignores the fact that shortest-path computation on a billion-node
                    graph is an NP-hard-adjacent problem that requires sophisticated preprocessing. If you do
                    not mention contraction hierarchies or similar techniques, the interviewer will know you
                    have not studied this domain.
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
                  In an interview, discuss these with the interviewer to scope the problem.
                  <strong> Requirements shape every architectural decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Display interactive maps with pan, zoom, and rotation</li>
                      <li>Compute routes between origin and destination (driving, walking, cycling, transit)</li>
                      <li>Provide turn-by-turn navigation with voice guidance</li>
                      <li>Show real-time traffic conditions on the map</li>
                      <li>Geocode addresses to coordinates and reverse geocode coordinates to addresses</li>
                      <li>Search for points of interest (restaurants, gas stations, etc.) near a location</li>
                      <li>Provide estimated time of arrival (ETA) that updates in real-time</li>
                      <li>Support offline map downloads for navigation without connectivity</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime — navigation failures are safety-critical)</li>
                      <li>Low latency tile loading (under 100ms for cached tiles at CDN edge)</li>
                      <li>Route computation under 500ms for city-scale, under 2s for cross-country</li>
                      <li>Traffic data freshness within 30-60 seconds of real conditions</li>
                      <li>Global coverage: 220+ countries with consistent quality</li>
                      <li>Support 1B+ monthly active users with 150M daily navigations</li>
                      <li>ETA accuracy within 10-15% of actual travel time</li>
                      <li>Offline mode must work for pre-downloaded regions without network</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Route computation under 500ms"</strong> — This single constraint eliminates
                    naive Dijkstra on the full road graph. On a graph with 1 billion edges, Dijkstra
                    explores millions of nodes. At ~1 microsecond per node expansion, that is seconds
                    of computation. We need contraction hierarchies, which pre-process the graph to
                    enable queries in under 1 millisecond by exploring only thousands of nodes.
                    <br /><br />
                    <strong>"Traffic freshness within 30-60 seconds"</strong> — This means we cannot
                    batch-process traffic data hourly. We need a real-time stream processing pipeline
                    (Kafka plus Flink) that ingests GPS probes, map-matches them, estimates speeds, and
                    publishes updates continuously. This is the most operationally complex part of the system.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on: tile serving, routing, real-time traffic, geocoding,
                    POI search, and turn-by-turn navigation. We will not cover Street View, 3D buildings,
                    indoor maps, or transit schedule integration in detail, but will note how they fit
                    into the architecture.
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
                  Back-of-the-envelope calculations for a maps system differ from typical web apps.
                  The dominant workloads are tile serving (bandwidth-heavy), route computation
                  (CPU-heavy), and traffic ingestion (stream-processing-heavy). Each drives different
                  infrastructure decisions.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B+</div>
                    <div className="estimation-card__label">Monthly Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50B</div>
                    <div className="estimation-card__label">Tiles Served / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">150M</div>
                    <div className="estimation-card__label">Daily Navigations</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~580K</div>
                    <div className="estimation-card__label">Tile QPS (peak)</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tile Serve QPS</td>
                        <td>50B / 86,400s</td>
                        <td><code>~580,000</code></td>
                        <td>No single origin handles this. Multi-tier CDN with 200+ edge PoPs is mandatory. CDN absorbs 95%+ of requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Route Compute QPS</td>
                        <td>150M / 86,400s</td>
                        <td><code>~1,700</code></td>
                        <td>With contraction hierarchies (under 1ms per query), a cluster of 50-100 servers handles this easily. Without CH, would need 10,000+ servers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPS Probe Ingestion</td>
                        <td>300M devices x 1 update/3s</td>
                        <td><code>~100M events/min</code></td>
                        <td>Classic stream processing problem. Kafka with 1000+ partitions, processed by Flink cluster. Cannot use batch processing — data must be fresh within 30s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tile Storage (all zoom levels)</td>
                        <td>See tile count table below</td>
                        <td><code>~100 TB (vector), ~2 PB (raster)</code></td>
                        <td>Vector tiles are 20x smaller than raster. This alone justifies the vector tile approach. Storage in S3 with CDN for hot tiles.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Road Graph Size</td>
                        <td>1B segments x 100 bytes per edge</td>
                        <td><code>~100 GB raw, ~30 GB contracted</code></td>
                        <td>Contracted graph fits in RAM on a single high-memory server (256 GB). Replicate across 50-100 servers for QPS scaling. No database needed for hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Tile Bandwidth</td>
                        <td>50B tiles x 20 KB avg (vector)</td>
                        <td><code>~1 PB/day</code></td>
                        <td>CDN egress at this scale costs approximately $50K-100K/day. Tile size optimization (compression, vector format) directly impacts infrastructure cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global Map Dataset</td>
                        <td>Imagery + road data + POIs + 3D</td>
                        <td><code>~20+ PB total</code></td>
                        <td>Stored in S3 with lifecycle policies. Hot data (current tiles) in standard tier, historical imagery in cold storage (Glacier).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Tile Count by Zoom Level
                </h3>
                <p>
                  Understanding tile counts is critical because it determines storage requirements and
                  the feasibility of pre-rendering versus on-demand rendering:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Zoom Level</th>
                        <th>Tile Count</th>
                        <th>Coverage</th>
                        <th>Pre-render Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0</td>
                        <td><code>1</code></td>
                        <td>Entire world in one tile</td>
                        <td>Always pre-rendered</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5</td>
                        <td><code>1,024</code></td>
                        <td>Country-level</td>
                        <td>Always pre-rendered</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10</td>
                        <td><code>~1 million</code></td>
                        <td>City-level</td>
                        <td>Pre-rendered for populated areas</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>15</td>
                        <td><code>~1 billion</code></td>
                        <td>Street-level</td>
                        <td>Pre-rendered for high-traffic areas; on-demand for rural</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>18</td>
                        <td><code>~69 billion</code></td>
                        <td>Building-level</td>
                        <td>On-demand with caching. Only 5-10% of tiles ever requested.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>22 (max)</td>
                        <td><code>~17 trillion</code></td>
                        <td>Centimeter-level</td>
                        <td>Always on-demand. Used only for satellite imagery zoom.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Hybrid Rendering Strategy</strong>
                    The tile count grows by 4x per zoom level (each tile splits into 4 children). At zoom
                    level 18, there are 69 billion tiles — but 70% of the world is ocean and another 20%
                    is uninhabited land. Only about 5-10% of tiles at high zoom levels are ever requested.
                    Pre-rendering all of them would waste petabytes of storage. The solution: pre-render
                    zoom levels 0-14 globally, pre-render 15-18 for populated areas, and render everything
                    else on-demand with aggressive caching.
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
                  Every component in the architecture exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Multi-Tier CDN?',
                      desc: 'Constraint: 580K tile QPS, 1 PB/day egress, users on every continent, <100ms tile load. A single tile origin serving 580K QPS would need ~93 Gbps sustained bandwidth — impossible for one data center. A CDN with 200+ edge PoPs worldwide caches tiles at the edge. When a user in Tokyo pans the map, tiles are served from a Tokyo edge server (5ms) instead of a US origin (150ms). The CDN absorbs 95%+ of tile traffic. Without it, the system physically cannot function.',
                    },
                    {
                      title: 'Why a Tile Server (not just a CDN)?',
                      desc: 'Constraint: 69 billion possible tiles at zoom 18 alone. We cannot pre-render all of them. The tile server renders tiles on-demand when the CDN has a cache miss. It reads raw geospatial data (road geometry, building footprints, labels) and generates a vector or raster tile in 10-50ms. The rendered tile is cached in Redis (L2 cache) and the CDN (L1 cache). Subsequent requests for the same tile skip rendering entirely.',
                    },
                    {
                      title: 'Why a Dedicated Routing Engine (not a database query)?',
                      desc: 'Constraint: Shortest path on 1 billion edges in <500ms. No database can do this. Shortest path is a graph traversal problem, not a query problem. The routing engine loads the entire contracted road graph into RAM (~30 GB) and performs bidirectional search on the contracted graph in <1ms. This is 1000x faster than even a graph database like Neo4j because there is no disk I/O, no query parsing, no serialization — just in-memory pointer chasing.',
                    },
                    {
                      title: 'Why Kafka + Flink for Traffic?',
                      desc: 'Constraint: 100M GPS probes per minute, traffic freshness within 30 seconds. This is a classic stream processing problem. Kafka ingests the firehose of GPS data with ordering guarantees per road segment. Flink processes the stream: map-matches GPS points to road segments, computes rolling average speeds per segment, and publishes updated traffic state. Why Flink over Spark Streaming? Flink provides true event-time processing and millisecond-level latency. Spark Streaming operates in micro-batches (seconds), too slow for 30-second freshness.',
                    },
                    {
                      title: 'Why Redis for Traffic State Cache?',
                      desc: 'Constraint: The routing engine needs current traffic speeds for every road segment. There are ~1 billion segments, each with a current speed value (8 bytes). Total: ~8 GB. This fits easily in a Redis cluster. Redis provides <1ms reads, which is critical because the routing engine reads traffic data for thousands of segments per route computation. Any slower storage would dominate route latency.',
                    },
                    {
                      title: 'Why Elasticsearch for POI Search?',
                      desc: 'Constraint: "Find coffee shops near me" requires combining geospatial proximity (within 2km radius) with text relevance (matching "coffee") and business attributes (open now, highly rated). This is a compound query across three dimensions. Elasticsearch natively supports geo_distance queries combined with full-text search and structured filters in a single query. PostgreSQL with PostGIS could do this, but Elasticsearch is 10x faster for read-heavy search workloads because of its inverted index plus geospatial tree design.',
                    },
                    {
                      title: 'Why Offline Map Bundles (not just caching)?',
                      desc: 'Constraint: Navigation must work without connectivity. A user driving through a rural area with no cell service must still receive turn-by-turn directions. Network-level caching is insufficient because you cannot predict which tiles will be needed. Instead, we pre-package entire regions (city, state, country) as downloadable bundles containing vector tiles, road graph data, and POI indexes. The client runs a local routing engine on the device using the bundled graph data.',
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
                    with constraints (latency, throughput, freshness) and derived the technology choices.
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
                  follows a microservices architecture with distinct data pipelines for tiles,
                  routing, traffic, and search. Data flows through pre-computation pipelines (batch)
                  and real-time pipelines (stream) simultaneously.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', height: 'auto' }}>
                    {/* Background Grid */}
                    <defs>
                      <linearGradient id="maps-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="maps-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="maps-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="maps-grad-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="maps-grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="maps-grad-teal" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#0d9488" stopOpacity="0.9" />
                      </linearGradient>
                      <marker id="maps-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                      </marker>
                      <marker id="maps-arrow-orange" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>

                    {/* Title */}
                    <text x="450" y="28" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Maps and Navigation System - High-Level Architecture</text>

                    {/* Client Layer */}
                    <rect x="340" y="45" width="220" height="44" rx="8" fill="url(#maps-grad-blue)" />
                    <text x="450" y="63" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">CLIENT LAYER</text>
                    <text x="450" y="79" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9">Mobile Apps / Web / Embedded SDKs</text>

                    {/* Arrow: Client -> CDN/LB */}
                    <line x1="450" y1="89" x2="450" y2="115" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />

                    {/* CDN + Load Balancer */}
                    <rect x="280" y="115" width="340" height="40" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
                    <text x="450" y="132" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">CDN (Tile Cache) + API Gateway + Load Balancer</text>
                    <text x="450" y="148" textAnchor="middle" fill="#94a3b8" fontSize="8">95% tile hit rate | Auth | Rate Limiting | Routing</text>

                    {/* Arrows from CDN to services */}
                    <line x1="330" y1="155" x2="115" y2="195" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />
                    <line x1="400" y1="155" x2="310" y2="195" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />
                    <line x1="450" y1="155" x2="450" y2="195" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />
                    <line x1="500" y1="155" x2="590" y2="195" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />
                    <line x1="570" y1="155" x2="775" y2="195" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />

                    {/* Service Layer */}
                    {/* Tile Server */}
                    <rect x="30" y="195" width="170" height="52" rx="8" fill="url(#maps-grad-green)" />
                    <text x="115" y="215" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Tile Server</text>
                    <text x="115" y="230" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Vector/Raster rendering</text>
                    <text x="115" y="241" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">On-demand + pre-rendered</text>

                    {/* Routing Engine */}
                    <rect x="220" y="195" width="170" height="52" rx="8" fill="url(#maps-grad-purple)" />
                    <text x="305" y="215" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Routing Engine</text>
                    <text x="305" y="230" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Contraction Hierarchies</text>
                    <text x="305" y="241" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">A* + CH | under 1ms queries</text>

                    {/* Search / Geocoder */}
                    <rect x="410" y="195" width="170" height="52" rx="8" fill="url(#maps-grad-orange)" />
                    <text x="495" y="215" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Search Service</text>
                    <text x="495" y="230" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Geocoding + POI Search</text>
                    <text x="495" y="241" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Elasticsearch + geohash</text>

                    {/* Navigation Engine */}
                    <rect x="600" y="195" width="170" height="52" rx="8" fill="url(#maps-grad-red)" />
                    <text x="685" y="215" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Navigation Engine</text>
                    <text x="685" y="230" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Turn-by-turn guidance</text>
                    <text x="685" y="241" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Re-routing + ETA updates</text>

                    {/* Arrow: Navigation -> Routing */}
                    <line x1="600" y1="221" x2="390" y2="221" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" markerEnd="url(#maps-arrow-orange)" />
                    <text x="495" y="215" textAnchor="middle" fill="#f59e0b" fontSize="7" dy="-4" />

                    {/* Infrastructure Layer - Kafka + Redis */}
                    <rect x="30" y="280" width="840" height="50" rx="8" fill="rgba(30, 41, 59, 0.8)" stroke="rgba(100, 116, 139, 0.3)" strokeWidth="1" />
                    <text x="450" y="298" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">INFRASTRUCTURE LAYER</text>

                    {/* Kafka */}
                    <rect x="50" y="290" width="130" height="30" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="115" y="309" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Kafka (GPS Probes)</text>

                    {/* Redis - Traffic Cache */}
                    <rect x="200" y="290" width="150" height="30" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="275" y="309" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Redis (Traffic State)</text>

                    {/* Redis - Tile Cache */}
                    <rect x="370" y="290" width="140" height="30" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="440" y="309" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Redis (Tile Cache L2)</text>

                    {/* Flink */}
                    <rect x="530" y="290" width="160" height="30" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="0.8" />
                    <text x="610" y="309" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="600">Flink (Traffic Processing)</text>

                    {/* gRPC */}
                    <rect x="710" y="290" width="140" height="30" rx="6" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="0.8" />
                    <text x="780" y="309" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="600">gRPC (Internal Comms)</text>

                    {/* Arrows from services to infrastructure */}
                    <line x1="115" y1="247" x2="115" y2="280" stroke="#64748b" strokeWidth="1" markerEnd="url(#maps-arrow)" />
                    <line x1="305" y1="247" x2="275" y2="280" stroke="#64748b" strokeWidth="1" markerEnd="url(#maps-arrow)" />
                    <line x1="495" y1="247" x2="440" y2="280" stroke="#64748b" strokeWidth="1" markerEnd="url(#maps-arrow)" />
                    <line x1="685" y1="247" x2="610" y2="280" stroke="#64748b" strokeWidth="1" markerEnd="url(#maps-arrow)" />

                    {/* Traffic Service */}
                    <rect x="190" y="365" width="180" height="52" rx="8" fill="url(#maps-grad-teal)" />
                    <text x="280" y="385" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Traffic Service</text>
                    <text x="280" y="400" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">GPS map-matching</text>
                    <text x="280" y="411" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Speed estimation | Flow analysis</text>

                    {/* Arrow from Kafka/Flink to Traffic */}
                    <line x1="280" y1="330" x2="280" y2="365" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#maps-arrow)" />

                    {/* Geocoder */}
                    <rect x="530" y="365" width="170" height="52" rx="8" fill="url(#maps-grad-orange)" />
                    <text x="615" y="385" textAnchor="middle" fill="white" fontSize="10" fontWeight="600">Geocoder</text>
                    <text x="615" y="400" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Address parsing + NLP</text>
                    <text x="615" y="411" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">Forward + Reverse geocoding</text>

                    {/* Arrow from Search to Geocoder */}
                    <line x1="540" y1="247" x2="590" y2="365" stroke="#64748b" strokeWidth="1" strokeDasharray="4" markerEnd="url(#maps-arrow)" />

                    {/* Data Layer */}
                    <rect x="30" y="450" width="840" height="160" rx="8" fill="rgba(15, 23, 42, 0.6)" stroke="rgba(100, 116, 139, 0.2)" strokeWidth="1" />
                    <text x="450" y="470" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">DATA LAYER</text>

                    {/* Map Data Store */}
                    <rect x="50" y="485" width="160" height="48" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="0.8" />
                    <text x="130" y="505" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">Map Data Store (S3)</text>
                    <text x="130" y="520" textAnchor="middle" fill="#64748b" fontSize="8">Road geometry, imagery, 3D</text>

                    {/* Road Graph */}
                    <rect x="230" y="485" width="160" height="48" rx="6" fill="rgba(139, 92, 246, 0.15)" stroke="#8b5cf6" strokeWidth="0.8" />
                    <text x="310" y="505" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontWeight="600">Road Graph (In-Memory)</text>
                    <text x="310" y="520" textAnchor="middle" fill="#64748b" fontSize="8">CH-preprocessed, 30 GB</text>

                    {/* POI Index */}
                    <rect x="410" y="485" width="160" height="48" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="0.8" />
                    <text x="490" y="505" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="600">POI Index (Elasticsearch)</text>
                    <text x="490" y="520" textAnchor="middle" fill="#64748b" fontSize="8">200M+ businesses, geohash</text>

                    {/* Address DB */}
                    <rect x="590" y="485" width="140" height="48" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="0.8" />
                    <text x="660" y="505" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="600">Address DB (PostgreSQL)</text>
                    <text x="660" y="520" textAnchor="middle" fill="#64748b" fontSize="8">Geocoding reference data</text>

                    {/* Cassandra - Traffic History */}
                    <rect x="750" y="485" width="110" height="48" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="0.8" />
                    <text x="805" y="505" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="600">Cassandra</text>
                    <text x="805" y="520" textAnchor="middle" fill="#64748b" fontSize="8">Traffic history</text>

                    {/* Monitoring */}
                    <rect x="50" y="548" width="200" height="36" rx="6" fill="rgba(99, 102, 241, 0.1)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="0.8" />
                    <text x="150" y="568" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontWeight="600">Prometheus + Grafana (Monitoring)</text>

                    {/* K8s */}
                    <rect x="270" y="548" width="200" height="36" rx="6" fill="rgba(99, 102, 241, 0.1)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="0.8" />
                    <text x="370" y="568" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontWeight="600">Kubernetes (Orchestration)</text>

                    {/* Docker */}
                    <rect x="490" y="548" width="200" height="36" rx="6" fill="rgba(99, 102, 241, 0.1)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="0.8" />
                    <text x="590" y="568" textAnchor="middle" fill="#a5b4fc" fontSize="8" fontWeight="600">Docker (Containerization)</text>

                    {/* Arrows from services to data layer */}
                    <line x1="115" y1="330" x2="130" y2="485" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3" />
                    <line x1="305" y1="330" x2="310" y2="485" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3" />
                    <line x1="495" y1="330" x2="490" y2="485" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3" />
                    <line x1="280" y1="417" x2="805" y2="485" stroke="#ef4444" strokeWidth="1" strokeDasharray="3" />
                    <line x1="615" y1="417" x2="660" y2="485" stroke="#10b981" strokeWidth="1" strokeDasharray="3" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Mobile apps (iOS, Android), web, and embedded SDKs (for Uber, Lyft, etc.). Communicates via HTTPS for tiles and API calls, WebSocket for real-time navigation updates. The client performs significant local computation: rendering vector tiles into pixels, GPS interpolation between updates, and local route guidance between server check-ins. Why vector tiles? Because the client can rotate, tilt, and style the map without requesting new tiles from the server.',
                    },
                    {
                      title: 'Edge Layer (CDN + API Gateway + Load Balancer)',
                      desc: 'CDN intercepts tile requests — this is the highest-volume traffic (95%+ of all requests). API Gateway handles auth and rate limiting for routing, search, and geocoding APIs. Load Balancer distributes traffic across service instances. Why separate CDN from API Gateway? Tile serving is a static file delivery problem (CDN-native). Routing and search are dynamic computation problems (need app servers).',
                    },
                    {
                      title: 'Service Layer (4 Core Services)',
                      desc: 'Tile Server (rendering and serving map tiles), Routing Engine (path computation with CH), Search Service (geocoding and POI discovery), Navigation Engine (real-time guidance and re-routing). Each has fundamentally different compute profiles: Tile Server is I/O-bound, Routing Engine is memory-bound, Search Service uses Elasticsearch, Navigation Engine is stateful (tracks active sessions).',
                    },
                    {
                      title: 'Processing Layer (Traffic Service + Geocoder)',
                      desc: 'Traffic Service consumes GPS probe data from Kafka, map-matches to road segments, estimates speeds, and publishes to Redis. Geocoder parses addresses using NLP and looks up coordinates in the address database. These are backend-only services not directly exposed to clients.',
                    },
                    {
                      title: 'Data Layer (Polyglot Persistence)',
                      desc: 'S3 for raw map data (geometry, imagery), in-memory for road graph (CH-preprocessed), Elasticsearch for POI search, PostgreSQL for address data, Cassandra for traffic history, Redis for live traffic state and tile cache. Each store is chosen for its specific access pattern.',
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

          {/* ============ MAP TILE RENDERING ============ */}
          <section id="tile-rendering">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗺️</span>
                  Deep Dive: Map Tile Rendering and Serving
                </h2>
                <p>
                  Map tile rendering is the foundation of the visual experience. Every pixel the user
                  sees on the map comes from a tile. The design decisions here directly impact load times,
                  bandwidth costs, and the ability to customize the map appearance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Vector Tiles vs. Raster Tiles
                </h3>
                <p>
                  This is the most important decision in the tile serving pipeline. Modern systems
                  (Google Maps, Mapbox, Apple Maps) have all migrated from raster to vector tiles.
                  Here is why:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Property</th>
                        <th>Raster Tiles</th>
                        <th>Vector Tiles</th>
                        <th>Winner</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Format</td>
                        <td>Pre-rendered PNG/JPEG images</td>
                        <td>Protobuf-encoded geometry + labels</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Avg Size</td>
                        <td>50-200 KB per tile</td>
                        <td>10-30 KB per tile (5-10x smaller)</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rotation / Tilt</td>
                        <td>Pixelated — image distorts when rotated</td>
                        <td>Crisp — geometry re-rendered on client GPU</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Styling</td>
                        <td>Fixed — server pre-renders with one style</td>
                        <td>Dynamic — client applies styles (dark mode, custom themes)</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Smooth Zoom</td>
                        <td>Discrete zoom levels — snaps between levels</td>
                        <td>Continuous — zoom to any fractional level</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client CPU</td>
                        <td>Low — just display an image</td>
                        <td>Higher — must render geometry on GPU</td>
                        <td style={{ color: '#f59e0b' }}>Raster</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server Storage</td>
                        <td>~2 PB for global coverage</td>
                        <td>~100 TB for global coverage</td>
                        <td style={{ color: '#10b981' }}>Vector</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Decision:</strong> Use vector tiles as the primary format. The 5-10x bandwidth
                  reduction alone saves millions of dollars per year at Google Maps scale. The ability
                  to rotate, tilt, and re-style without server round-trips provides a superior user experience.
                  Fall back to raster tiles only for satellite imagery (which is inherently raster data).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tile Serving Pipeline
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Client Requests Tile (z/x/y)',
                      desc: 'The client calculates which tiles are visible in the current viewport based on the center coordinate and zoom level. Tiles are addressed by a (z, x, y) tuple: zoom level, column, and row. The client requests all visible tiles in parallel via HTTP/2.',
                    },
                    {
                      title: 'CDN Edge Cache (L1) - Hit Rate: 85-95%',
                      desc: 'The CDN checks its edge cache. Popular areas (cities, highways) have extremely high hit rates because millions of users view the same tiles. A tile for downtown Manhattan at zoom 15 might be requested 100,000 times per day. Cache-Control headers: max-age=86400 for base tiles, max-age=300 for traffic overlay tiles.',
                    },
                    {
                      title: 'Redis Tile Cache (L2) - Hit Rate: 95-99% of CDN misses',
                      desc: <>On CDN miss, the request goes to the origin. A <TechTooltip techId="redis">Redis</TechTooltip> cluster serves as an L2 cache, holding recently rendered tiles in memory. This catches tiles that are requested frequently but not cached at all CDN edge locations. Redis responds in under 1ms, far faster than re-rendering.</>,
                    },
                    {
                      title: 'Tile Render (for cache misses)',
                      desc: <>On L2 miss, the tile server renders the tile from raw data. It reads road geometry, building footprints, water bodies, and label data from <TechTooltip techId="s3">S3</TechTooltip>-backed geospatial storage. The rendering pipeline: clip geometry to tile bounds, simplify for zoom level, encode as Protobuf (Mapbox Vector Tile format). Rendering takes 10-50ms depending on data density.</>,
                    },
                    {
                      title: 'Cache Population + Response',
                      desc: 'The freshly rendered tile is written to Redis (L2) and returned to the CDN (which caches it at the edge). The client receives the tile and renders it on the device GPU using WebGL or Metal/Vulkan. Total end-to-end latency: 5ms (CDN hit), 15ms (Redis hit), 50-100ms (render miss).',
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
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Traffic Overlay Tiles</strong>
                    Traffic conditions are displayed as a separate tile layer overlaid on the base map.
                    Traffic tiles have a short TTL (60-300 seconds) because traffic changes rapidly.
                    The traffic tile server reads current segment speeds from{' '}
                    <TechTooltip techId="redis">Redis</TechTooltip> and color-codes road segments
                    (green/yellow/red). These tiles are regenerated frequently but are lightweight
                    (only contain colored line segments, no labels or geometry).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ROUTING ENGINE ============ */}
          <section id="routing-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧭</span>
                  Deep Dive: Routing Engine
                </h2>
                <p>
                  The routing engine is the algorithmic heart of the maps system. It answers the
                  question: "What is the fastest path from A to B?" This is a weighted shortest-path
                  problem on a graph with over 1 billion edges. Getting this right requires
                  understanding why naive approaches fail and how contraction hierarchies solve the problem.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Dijkstra and A* Are Not Enough
                </h3>
                <p>
                  The most common mistake in interviews: "We will run Dijkstra's algorithm on the road
                  graph." Let us quantify why this fails:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Nodes Explored</th>
                        <th>Time (1B edge graph)</th>
                        <th>Suitable for Production?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dijkstra</td>
                        <td>Millions (explores all directions)</td>
                        <td>2-10 seconds</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>No — too slow at 1,700 QPS</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A* (with Euclidean heuristic)</td>
                        <td>Hundreds of thousands (directed toward goal)</td>
                        <td>500ms - 2 seconds</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Marginal — too slow for cross-country</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bidirectional A*</td>
                        <td>Tens of thousands</td>
                        <td>100-500ms</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Acceptable for short routes only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contraction Hierarchies (CH)</td>
                        <td>Hundreds to low thousands</td>
                        <td>0.1 - 1ms</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Yes — 1000x faster than Dijkstra</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  How Contraction Hierarchies Work
                </h3>
                <p>
                  Contraction hierarchies (CH) is a preprocessing technique that adds "shortcut" edges
                  to the graph, enabling queries to skip over unimportant intermediate nodes. The
                  intuition: when driving from New York to Los Angeles, you do not need to consider
                  every residential street in Kansas. CH pre-computes that "from highway exit A to
                  highway exit B takes 45 minutes" as a single shortcut edge.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Preprocessing: Node Ordering (Offline, 2-6 hours)',
                      desc: 'Assign each node an "importance" level. Highway intersections are more important than residential cul-de-sacs. The ordering heuristic considers: number of edges, how many shortest paths pass through this node, geographic position. This is a one-time batch job run when the map data is updated (weekly).',
                    },
                    {
                      title: 'Preprocessing: Contraction (Offline, 2-6 hours)',
                      desc: 'Process nodes from least to most important. For each node v, compute whether removing v from the graph requires adding shortcut edges to preserve shortest-path distances between v\'s neighbors. If removing a gas station node between two highway nodes would lengthen the shortest path, add a shortcut edge directly connecting the highway nodes with the weight equal to the sum through v. The result: a hierarchical graph where long-distance travel uses only high-importance nodes.',
                    },
                    {
                      title: 'Query: Bidirectional Search on CH (Online, under 1ms)',
                      desc: 'For a query from source s to target t: run forward Dijkstra from s, but only explore edges going to MORE important nodes (upward search). Simultaneously run backward Dijkstra from t, also going upward. The searches meet at a high-importance node in the middle (typically a highway). The CH property guarantees this finds the shortest path. Because both searches only go "upward" in the hierarchy, they explore only hundreds of nodes instead of millions.',
                    },
                    {
                      title: 'Path Unpacking',
                      desc: 'The resulting path contains shortcut edges. To get the actual road-level turn-by-turn directions, we recursively unpack each shortcut edge back to the original road segments. This adds ~0.5ms but only happens once per route (not per query).',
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
                  Routing Graph Sizes
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Region</th>
                        <th>Nodes</th>
                        <th>Edges</th>
                        <th>Raw Size</th>
                        <th>CH Size (in-memory)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>United States</td>
                        <td>~24 million</td>
                        <td>~58 million</td>
                        <td>~6 GB</td>
                        <td>~2 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Europe</td>
                        <td>~43 million</td>
                        <td>~107 million</td>
                        <td>~11 GB</td>
                        <td>~4 GB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global (all roads)</td>
                        <td>~500 million</td>
                        <td>~1 billion</td>
                        <td>~100 GB</td>
                        <td>~30 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 12 }}>
                  The global CH graph at 30 GB fits in memory on a single 256 GB server. We replicate
                  this across 50-100 servers for QPS scaling and availability. Each server is a stateless
                  routing worker that loads the same graph on startup. No database is needed for the
                  hot path — it is pure in-memory computation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Integrating Live Traffic into Routes
                </h3>
                <p>
                  Contraction hierarchies assume static edge weights (travel times). But traffic
                  changes edge weights dynamically. How do we combine CH with live traffic?
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Customizable Contraction Hierarchies (CCH):</strong> An extension of CH that allows
                    edge weights to be updated without full reprocessing. The CH structure (node ordering and
                    shortcuts) is pre-computed once. When traffic changes, we update only the edge weights and
                    re-run a fast "customization" step (2-5 seconds for the entire graph) instead of full
                    preprocessing (2-6 hours). This is run every 30-60 seconds.
                  </li>
                  <li>
                    <strong>Penalty-based approach:</strong> For real-time queries, apply traffic penalties
                    as multipliers to base edge weights. A road segment with severe congestion gets a 3x
                    multiplier on its travel time. The CH query then finds the shortest path considering
                    current conditions. This is faster than CCH but slightly less optimal.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>ETA Accuracy</strong>
                    Google Maps achieves ETA accuracy within <strong>10-15% of actual travel time</strong>{' '}
                    for most routes. This comes from: (1) historical traffic patterns per road segment per
                    time-of-day per day-of-week, (2) real-time GPS probe data, (3) machine learning models
                    that predict future traffic based on current trends and events. The ML model is the
                    secret sauce — it predicts that traffic on I-405 will get worse in 20 minutes because
                    it is 5:00 PM on a Friday, and adjusts the ETA accordingly.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME TRAFFIC ============ */}
          <section id="traffic">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚦</span>
                  Deep Dive: Real-Time Traffic Integration
                </h2>
                <p>
                  Real-time traffic is what transforms a static routing engine into a live navigation
                  system. It ingests GPS probe data from hundreds of millions of devices, estimates
                  current road speeds, and feeds this information back into the routing engine and
                  map tiles. This is the most operationally complex subsystem.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  GPS Probe Data Pipeline
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'GPS Data Collection (Device)',
                      desc: 'Every device running Google Maps (or a Google Play Services app with location permission) periodically reports its GPS position: (latitude, longitude, timestamp, speed, bearing, accuracy). Reports are batched on-device every 1-3 seconds to reduce network overhead. Approximately 300 million devices contribute probe data at any moment.',
                    },
                    {
                      title: <>Ingestion via <TechTooltip techId="kafka">Kafka</TechTooltip> (1000+ partitions)</>,
                      desc: 'GPS probes arrive at ingestion endpoints and are published to Kafka. Partitioning strategy: by geographic region (geohash prefix) so that all probes for a city go to the same partition. This enables locality-aware processing. At 100M+ events per minute, Kafka runs with 1000+ partitions across multiple clusters.',
                    },
                    {
                      title: <>Map Matching via <TechTooltip techId="flink">Flink</TechTooltip></>,
                      desc: 'Raw GPS coordinates are noisy (5-15 meter accuracy). A GPS point at (40.7128, -74.0060) could be on any of 3 nearby roads. The map-matching algorithm uses a Hidden Markov Model (HMM) to determine which road segment the device is actually on, considering: GPS accuracy, road network topology, previous position, speed, and heading. This is the most computationally expensive step.',
                    },
                    {
                      title: 'Speed Estimation per Segment',
                      desc: 'After map-matching, we know which road segment each device is on and how fast it is moving. Flink aggregates speeds per road segment using a time-windowed average: take all probe speeds for segment X in the last 60 seconds, compute the median (more robust than mean — a single stopped GPS probe does not skew the result). Segments with fewer than 3 probes use historical averages for that time-of-day.',
                    },
                    {
                      title: <>Publish to <TechTooltip techId="redis">Redis</TechTooltip> + <TechTooltip techId="cassandra">Cassandra</TechTooltip></>,
                      desc: 'Updated segment speeds are written to Redis (for real-time consumption by the routing engine and traffic tile renderer) and Cassandra (for historical analysis and ML model training). Redis holds ~8 GB of traffic state (1B segments x 8 bytes per speed value). Updates propagate every 15-30 seconds.',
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
                  Traffic Update Frequencies
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Update Frequency</th>
                        <th>Why This Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPS probe ingestion</td>
                        <td>Continuous (1-3 seconds per device)</td>
                        <td>Faster updates improve accuracy. Slower would miss traffic events.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segment speed estimation</td>
                        <td>Every 15-30 seconds</td>
                        <td>Balances freshness with statistical significance. Need enough probes per segment for reliable median.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Routing graph weight update (CCH)</td>
                        <td>Every 30-60 seconds</td>
                        <td>CCH customization takes 2-5 seconds. Running every 30s keeps routes current while leaving headroom for processing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic overlay tiles</td>
                        <td>Every 60-300 seconds (TTL)</td>
                        <td>Traffic tiles are visual only. 1-5 minute staleness is acceptable for the colored overlay. Shorter TTLs would overwhelm the tile renderer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ETA updates (during navigation)</td>
                        <td>Every 15-30 seconds</td>
                        <td>Users expect ETA to update regularly. Too frequent causes "flickering" ETAs. 15-30s is a comfortable visual cadence.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Privacy Considerations</strong>
                    GPS probe data is extremely sensitive. All data must be anonymized before processing:
                    device IDs are replaced with rotating anonymous tokens, individual traces are never
                    stored (only aggregated segment speeds), and the system enforces a minimum threshold
                    of 5 devices per segment before publishing speed data (to prevent tracking individuals
                    on low-traffic roads). Differential privacy techniques add noise to protect individual
                    trajectories.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GEOCODING ============ */}
          <section id="geocoding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📍</span>
                  Deep Dive: Geocoding and Reverse Geocoding
                </h2>
                <p>
                  Geocoding converts human-readable addresses into geographic coordinates (latitude,
                  longitude). Reverse geocoding does the opposite. These seem simple but are surprisingly
                  complex at global scale because address formats vary wildly across countries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Forward Geocoding Pipeline
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Address Parsing (NLP)',
                      desc: 'Parse the input string into structured components: street number, street name, city, state, country, postal code. This is harder than it sounds: "1600 Amphitheatre Parkway, Mountain View, CA" is structured, but "the coffee shop next to Central Park" is not. The parser uses a combination of rule-based tokenizers (for structured addresses) and ML models (for fuzzy or natural-language inputs).',
                    },
                    {
                      title: 'Candidate Generation',
                      desc: <>Query the address database (<TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with PostGIS and trigram indexes) for candidate matches. Use fuzzy matching to handle typos ("Amphetheatre" instead of "Amphitheatre"). Generate 5-20 candidates ranked by string similarity and geographic plausibility.</>,
                    },
                    {
                      title: 'Candidate Ranking',
                      desc: 'Score each candidate based on: (1) string edit distance from the input, (2) geographic context (if the user is in California, a result in California ranks higher than one in New York), (3) popularity (frequently searched addresses rank higher), (4) recency of the address data. Return the top result with a confidence score.',
                    },
                    {
                      title: 'Interpolation for Missing Addresses',
                      desc: 'Many addresses are not in the database. If we know that 100 Main St is at coordinate A and 200 Main St is at coordinate B, we can interpolate that 150 Main St is approximately at the midpoint. This technique, called address range interpolation, is stored per road segment and fills gaps in the address database.',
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
                  Reverse Geocoding
                </h3>
                <p>
                  Reverse geocoding converts a coordinate (40.7128, -74.0060) into an address
                  ("1 Wall Street, New York, NY 10005"). This is used when a user drops a pin
                  on the map or when displaying the user's current location as an address.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Spatial index lookup:</strong> Use a geospatial index (R-tree or S2 cells) to find
                    the nearest road segment to the given coordinate. The road segment has an associated
                    address range.
                  </li>
                  <li>
                    <strong>Interpolate within range:</strong> Based on the position along the road segment,
                    interpolate the house number. If the coordinate is 60% of the way between "100 Main St"
                    and "200 Main St," the address is approximately "160 Main St."
                  </li>
                  <li>
                    <strong>Enrich with context:</strong> Add city, state, country, and postal code from
                    administrative boundary polygons that contain the coordinate. These boundaries are
                    pre-loaded as polygon datasets with spatial indexing.
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Global Address Challenges</strong>
                    Address formats vary dramatically: Japan uses block numbers instead of street addresses,
                    many developing nations have no formal street names, and some countries use completely
                    different geocoding systems (like the UK's postcodes or What3words). The geocoder must
                    handle all of these with country-specific parsing rules and address databases. Google
                    maintains separate address databases for 220+ countries, each with its own format.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ POI SEARCH ============ */}
          <section id="poi-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Deep Dive: Points of Interest Search and Discovery
                </h2>
                <p>
                  POI search answers queries like "restaurants near me," "gas stations along my route,"
                  or "coffee shops open now." It combines geospatial proximity with text relevance,
                  business attributes, and personalization.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  POI Search Architecture
                </h3>
                <p>
                  The POI index contains over <strong>200 million business listings</strong> globally.
                  Each listing includes: name, category, coordinates, address, hours of operation,
                  rating, review count, price level, photos, and more.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Primary index: <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></strong>{' '}
                    — Stores all POI data with both full-text indexes (for name and category search) and
                    geospatial indexes (for proximity queries). A single Elasticsearch query can express:
                    "restaurants within 2km of (lat, lng) matching 'sushi' that are open now, sorted by
                    rating." This compound query is why we use Elasticsearch over simpler alternatives.
                  </li>
                  <li>
                    <strong>Geohash partitioning:</strong> POIs are partitioned across Elasticsearch shards by
                    geohash prefix. This ensures that a search for "coffee near me" only hits the shard(s)
                    containing POIs in my geographic area, not the entire global index.
                  </li>
                  <li>
                    <strong>Along-route search:</strong> For "gas stations along my route," the system
                    generates a series of geospatial queries at intervals along the route polyline and
                    merges results. The search corridor is typically 1-5km wide on each side of the route.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  POI Ranking Signals
                </h3>
                <div className="table-wrapper">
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Proximity</td>
                        <td>High</td>
                        <td>Users overwhelmingly prefer closer results. A mediocre restaurant 500m away often beats a great one 5km away.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relevance</td>
                        <td>High</td>
                        <td>Text match between query and POI name/category. BM25 scoring for text relevance, boosted by exact matches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rating / Popularity</td>
                        <td>Medium</td>
                        <td>Higher-rated and more-reviewed places surface higher. Bayesian average prevents new businesses with one 5-star review from outranking established ones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recency of Reviews</td>
                        <td>Medium</td>
                        <td>A place that was great 3 years ago but has recent negative reviews should rank lower. Freshness of signal matters.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business Status</td>
                        <td>High (filter)</td>
                        <td>Closed businesses are filtered out. "Open now" is determined by comparing current time with business hours in the local timezone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Personalization</td>
                        <td>Low-Medium</td>
                        <td>Past visits, saved places, and cuisine preferences personalize rankings. A user who frequently visits Japanese restaurants sees sushi places ranked higher.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Tip: Along-Route Search</strong>
                    If the interviewer asks about "find gas stations along my route," the key insight is
                    that you cannot simply search in a circle around the user's current position. You need
                    to search along the future path. The approach: sample points along the route polyline
                    at regular intervals (every 5-10 km), run a proximity search at each point, deduplicate
                    results, and rank by detour time (how much extra driving to reach the gas station and
                    rejoin the route).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TURN-BY-TURN NAVIGATION ============ */}
          <section id="navigation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚗</span>
                  Deep Dive: Turn-by-Turn Navigation
                </h2>
                <p>
                  Turn-by-turn navigation is the real-time system that guides a user from origin to
                  destination. Unlike route computation (a one-time query), navigation is a
                  <strong> stateful, long-lived session</strong> that continuously tracks the user's
                  position, provides instructions, updates the ETA, and re-routes when necessary.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Navigation Session Lifecycle
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Route Computation',
                      desc: 'User selects a destination. The routing engine computes the optimal path using CH with live traffic weights. The route is returned as: (1) a polyline (sequence of coordinates), (2) a list of maneuvers (turns, merges, exits) with instruction text, (3) estimated time and distance for each segment. Multiple alternative routes may be computed simultaneously.',
                    },
                    {
                      title: 'Navigation Session Start',
                      desc: 'The navigation engine creates a stateful session on the server. The session tracks: the planned route, the user\'s current position along the route, upcoming maneuvers, and the live ETA. The client establishes a WebSocket connection for real-time updates. The session is stored in-memory on the navigation server with backup in Redis for failover.',
                    },
                    {
                      title: 'Continuous Position Tracking',
                      desc: 'The client sends GPS updates every 1-3 seconds. The server snap-matches the GPS coordinate to the planned route (determining exactly where the user is on the route). If the GPS is within 50 meters of the route, the user is "on-route." The server computes: distance to next maneuver, current instruction ("In 300 meters, turn right on Elm St"), and updated ETA.',
                    },
                    {
                      title: 'Deviation Detection and Re-routing',
                      desc: 'If the user\'s GPS position is more than 50 meters from the route for 3 consecutive updates (to avoid false positives from GPS noise or brief detours), the server triggers a re-route. The routing engine computes a new route from the current position to the original destination, considering current traffic. Re-routing must complete in under 2 seconds to avoid the user driving further off-route without guidance.',
                    },
                    {
                      title: 'Proactive Re-routing (Traffic Aware)',
                      desc: 'Even when the user is on-route, the navigation engine periodically checks if a faster route has become available (e.g., an accident cleared on a parallel highway). Every 2-5 minutes, the engine re-computes the route in the background. If a significantly faster route exists (saving more than 5 minutes or 20%), the user is notified: "A faster route is available. Save 8 minutes."',
                    },
                    {
                      title: 'Session End',
                      desc: 'When the user arrives within 50 meters of the destination (or manually ends navigation), the session is closed. The route and actual trajectory are logged for analytics, ETA model training, and map data quality improvement (if the user deviated consistently at a certain point, the road data may be incorrect).',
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
                  Offline Maps
                </h3>
                <p>
                  Navigation must work without connectivity. A user driving through a rural area
                  or an international traveler without data roaming must still receive guidance.
                  The offline architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Region-based downloads:</strong> Users pre-download map packages for specific
                    regions (city, state, country). A package contains: vector tiles for all zoom levels in
                    the region, the CH-preprocessed road graph for the region, POI data, and address data.
                    Sizes range from 50 MB (a city) to 5 GB (a large country).
                  </li>
                  <li>
                    <strong>On-device routing engine:</strong> The mobile client includes a lightweight
                    routing engine that loads the downloaded CH graph into memory and computes routes locally.
                    On a modern smartphone, a CH query on a country-sized graph takes 5-10ms — fast enough
                    for real-time re-routing.
                  </li>
                  <li>
                    <strong>Incremental updates:</strong> Map data changes frequently (new roads, closed
                    businesses). The client downloads incremental diffs rather than full packages. A weekly
                    diff is typically 1-5% of the full package size.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Design Decision: Client-Heavy Architecture</strong>
                    Unlike most web services that push all logic to the server, a maps client is
                    computationally significant. It renders vector tiles on the GPU, interpolates GPS
                    between server updates, provides voice guidance, and can compute routes offline.
                    This reduces server load by 10x and provides a responsive experience even with
                    poor connectivity. The trade-off: larger app size (200-400 MB) and more complex
                    client engineering.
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
                  A maps system uses <strong>polyglot persistence</strong> more aggressively than
                  almost any other system. The data types — spatial geometry, graph structures,
                  time-series traffic data, text search indexes, and binary tile blobs — each demand
                  different storage engines.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Road Graph</td>
                        <td><code>In-Memory (Custom)</code></td>
                        <td>Graph traversal, neighbor lookup, edge weight read</td>
                        <td>The routing engine needs sub-microsecond access to graph edges during CH search. No database — even an in-memory one like Redis — can match raw pointer-based adjacency list traversal. The graph is loaded from <TechTooltip techId="s3">S3</TechTooltip> on service startup.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Map Tiles (raw data)</td>
                        <td><code><TechTooltip techId="s3">S3</TechTooltip></code></td>
                        <td>Write once (on map update), read on CDN miss</td>
                        <td>Tiles are immutable blobs (10-200 KB). S3 is the natural choice for billions of small objects with high durability. Pre-rendered tiles stored by z/x/y key path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Live Traffic State</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>Write: every 15-30s per segment. Read: thousands of lookups per route query.</td>
                        <td>~8 GB total (1B segments x 8 bytes). Fits in a single Redis cluster. Sub-millisecond reads are critical because the routing engine reads traffic for thousands of segments per query.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic History</td>
                        <td><code><TechTooltip techId="cassandra">Cassandra</TechTooltip></code></td>
                        <td>Time-series writes (append-only), range reads by segment + time</td>
                        <td>Historical traffic data for ML training and pattern analysis. Cassandra excels at time-series with its clustering key on timestamp. Partition key is segment_id, clustering key is timestamp. Enables queries like "all speeds for segment X on Fridays between 5-6 PM."</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>POIs</td>
                        <td><code><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></code></td>
                        <td>Compound queries: geo + text + filters</td>
                        <td>200M+ POIs. Queries combine geospatial proximity, full-text search, and structured filters (open now, rating above 4). No other database handles this compound query pattern as efficiently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Addresses</td>
                        <td><code><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> + PostGIS</code></td>
                        <td>Geocoding lookups, reverse geocoding spatial queries</td>
                        <td>Address data requires both text search (fuzzy matching on street names) and spatial queries (nearest address to coordinate). PostgreSQL with PostGIS and trigram indexes provides both. The dataset is relatively small (~2B addresses, fits on a sharded cluster).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Navigation Sessions</td>
                        <td><code><TechTooltip techId="redis">Redis</TechTooltip></code></td>
                        <td>Stateful per-user session, read/write every 1-3s</td>
                        <td>Navigation sessions are ephemeral (duration of the trip). Redis provides fast read/write for session state. If a server crashes, the session can be reconstructed from the client-side route and current GPS position.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Storage Estimates for Global Map Data</strong>
                    <br />
                    Road geometry (vector data): ~500 GB. Satellite imagery: ~15 PB. Street-level
                    imagery (Street View): ~5 PB. 3D building models: ~200 TB. POI data: ~50 GB.
                    Address database: ~100 GB. Pre-rendered tiles (all zoom levels): ~100 TB (vector),
                    ~2 PB (raster). Traffic history (1 year): ~500 TB. Total: approximately{' '}
                    <strong>20+ PB</strong>. The vast majority is imagery, which is stored in{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> with lifecycle policies moving older
                    imagery to cold storage.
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
                  The API serves both end-user applications and third-party developers (Maps SDK).
                  We use REST for stateless queries (tiles, routes, geocoding) and WebSocket for
                  stateful navigation sessions. Internal service-to-service communication uses{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for lower latency and type safety.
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
                        <td><code>/tiles/v1/{'{z}'}/{'{x}'}/{'{y}'}.mvt</code></td>
                        <td>Fetch a vector tile</td>
                        <td>URL structure enables CDN caching by path. .mvt extension indicates Mapbox Vector Tile format. Cache-Control: max-age=86400 for base tiles.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/directions</code></td>
                        <td>Compute route</td>
                        <td>Query params: origin, destination, mode (driving/walking/cycling/transit), alternatives (boolean), departure_time. Returns polyline, maneuvers, ETA, distance, traffic-aware travel time.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/geocode</code></td>
                        <td>Forward geocoding</td>
                        <td>Query params: address (string), bounds (optional viewport bias), language. Returns array of candidates with confidence scores and formatted addresses.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/reverse-geocode</code></td>
                        <td>Reverse geocoding</td>
                        <td>Query params: lat, lng. Returns structured address. Used when user taps on map or for displaying current location as text.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/places/search</code></td>
                        <td>POI search</td>
                        <td>Query params: query, lat, lng, radius, type (optional category), open_now (boolean). Returns ranked POI list with details, photos, ratings.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/navigation/start</code></td>
                        <td>Start navigation session</td>
                        <td>Body: route_id, origin, destination. Returns session_id and WebSocket URL. Upgrades to WebSocket for real-time updates.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>WS</code></td>
                        <td><code>/ws/v1/navigation/{'{session_id}'}</code></td>
                        <td>Navigation stream</td>
                        <td>Bidirectional: client sends GPS updates, server sends maneuver instructions, ETA updates, and re-route notifications. Binary protocol (protobuf) for minimal bandwidth.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Route API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "routes": [
    {
      "route_id": "r_abc123",
      "summary": "I-280 S and US-101 S",
      "distance_meters": 52400,
      "duration_seconds": 2580,
      "duration_in_traffic_seconds": 3120,
      "polyline": "encoded_polyline_string...",
      "bounds": {
        "northeast": { "lat": 37.7749, "lng": -122.1194 },
        "southwest": { "lat": 37.3382, "lng": -122.4194 }
      },
      "legs": [
        {
          "start_address": "1 Hacker Way, Menlo Park, CA",
          "end_address": "1 Infinite Loop, Cupertino, CA",
          "steps": [
            {
              "instruction": "Head south on Hacker Way",
              "distance_meters": 350,
              "duration_seconds": 45,
              "maneuver": "depart",
              "polyline": "encoded_step_polyline..."
            },
            {
              "instruction": "Turn right onto Bayfront Expy",
              "distance_meters": 1200,
              "duration_seconds": 90,
              "maneuver": "turn-right",
              "polyline": "encoded_step_polyline..."
            }
          ]
        }
      ],
      "traffic_speed_entries": [
        { "offset_meters": 0, "length_meters": 5000, "speed": "NORMAL" },
        { "offset_meters": 5000, "length_meters": 3000, "speed": "SLOW" },
        { "offset_meters": 8000, "length_meters": 44400, "speed": "NORMAL" }
      ]
    }
  ],
  "geocoded_waypoints": [
    { "status": "OK", "place_id": "ChIJ..." },
    { "status": "OK", "place_id": "ChIJ..." }
  ]
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Encoded Polylines?</strong>
                    <br />
                    A route from San Francisco to Los Angeles might contain 10,000+ coordinate pairs.
                    Sending them as JSON arrays of lat/lng objects would be enormous. Google's encoded
                    polyline format compresses coordinates using delta encoding and base64, reducing
                    size by 5-10x. The client decodes on the fly. This is a bandwidth optimization
                    that matters when millions of route requests happen per hour.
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
                  estimation. A maps system has unique scaling challenges because different subsystems
                  are bottlenecked on different resources: tiles on bandwidth, routing on memory,
                  traffic on stream processing throughput.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🌐',
                      title: 'Multi-Tier CDN for Tiles',
                      desc: <>The CDN is the most critical scaling component. 95% of tile requests never reach the origin. We use a two-tier CDN: L1 edge PoPs (200+ locations) serve the most popular tiles, L1 misses go to regional CDN shields (10 locations) before hitting origin. This reduces origin load by 99%+ and keeps tile latency under 50ms for 95th percentile globally.</>,
                    },
                    {
                      icon: '🧠',
                      title: 'Stateless Routing Workers',
                      desc: 'Each routing server loads the same CH graph into memory on startup (~30 GB). Servers are completely stateless — any server can handle any routing request. Horizontal scaling is trivial: add more servers. At 1,700 QPS with each server handling 50-100 queries/second, we need 20-35 routing servers. Auto-scaling adds servers during peak hours.',
                    },
                    {
                      icon: '📨',
                      title: 'Kafka Partitioning for Traffic',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> traffic topic is partitioned by geohash prefix. Each partition is consumed by a dedicated <TechTooltip techId="flink">Flink</TechTooltip> task slot. Adding partitions and Flink workers scales linearly. Geographic partitioning ensures locality — all probes for a region are processed together, enabling efficient map-matching.</>,
                    },
                    {
                      icon: '🗺️',
                      title: 'Geographic Sharding',
                      desc: <>Unlike user-based systems, maps data is naturally geographically partitioned. <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> POI index, <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> address database, and tile caches are all sharded by geography. A search in Tokyo only hits Japan shards. This provides data locality and reduces cross-shard queries to near zero.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Pre-computation Pipeline',
                      desc: 'Tiles, CH graphs, and geocoding indexes are pre-computed in batch pipelines running on hundreds of machines. These pipelines run weekly (when map data updates) and take 6-12 hours. The output is deployed atomically: new tile set replaces old, new CH graph replaces old. Immutable deployments prevent partial-update inconsistencies.',
                    },
                    {
                      icon: '📊',
                      title: 'Multi-Region Deployment',
                      desc: <>Active-active in 5+ regions (US-East, US-West, EU, Asia-Pacific, South America). Each region has full tile cache, routing engine, and search capability. User requests route to nearest region via DNS. Cross-region replication for map data updates is eventually consistent (minutes). <TechTooltip techId="prometheus">Prometheus</TechTooltip> and <TechTooltip techId="grafana">Grafana</TechTooltip> monitor per-region health.</>,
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
                  A senior engineer anticipates where the system will break under stress. Here are
                  the most likely bottlenecks and how we address each one. Interviewers often ask:
                  "What breaks first if traffic doubles?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDN Cache Miss Storm</td>
                        <td>Map data update deploys new tiles, invalidating the entire CDN cache simultaneously</td>
                        <td>Staggered rollout: invalidate tiles region by region over 2-4 hours. Use versioned tile URLs (v2/z/x/y) so old and new tiles coexist. CDN shield absorbs miss storms.</td>
                        <td>All tile requests hit origin simultaneously. Origin collapses under 580K QPS. Users see blank maps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Routing Engine Memory Pressure</td>
                        <td>Graph size grows as new roads are added globally. CH preprocessing increases graph size by 2-3x with shortcuts.</td>
                        <td>Graph segmentation by continent. Each routing server loads only relevant regions. A request from Europe goes to a server with the Europe graph. Cross-continent routes are stitched from regional results.</td>
                        <td>OOM kills on routing servers. Routes fail completely until server restarts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag (Traffic)</td>
                        <td>GPS probe volume spikes during rush hour in multiple time zones simultaneously</td>
                        <td>Auto-scale Flink workers. Kafka retention set to 4 hours — if lag exceeds threshold, older probes are dropped (graceful degradation: stale traffic is better than no traffic).</td>
                        <td>Traffic data becomes stale. Routes are computed with outdated speeds. ETAs become inaccurate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Tile (Viral Location)</td>
                        <td>A viral event (concert, disaster) causes millions of users to view the same tile area simultaneously</td>
                        <td>CDN handles this naturally — the tile is cached after the first request. The risk is the first few requests before caching. CDN request coalescing collapses concurrent misses into one origin request.</td>
                        <td>Minor — CDN absorbs the spike after initial cache fill. Sub-second impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Navigation Session Overload</td>
                        <td>Major city rush hour: millions of concurrent navigation sessions, each sending GPS every 1-3 seconds</td>
                        <td>Reduce server-side update frequency during overload (accept GPS every 5s instead of 1s). Client-side navigation continues with local interpolation. Graceful degradation.</td>
                        <td>Navigation servers saturated. ETA updates lag. Re-routing becomes slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Geocoding Latency Spike</td>
                        <td>Ambiguous addresses generate many candidates, each requiring scoring. Complex NLP parsing for non-standard inputs.</td>
                        <td>Set timeout at 200ms. If scoring is not complete, return top candidates from fast path (string matching only, skip ML ranking). Cache frequent geocoding queries in Redis.</td>
                        <td>Users wait 2-3 seconds for address suggestions. Poor autocomplete experience.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks signals senior-level thinking. Say: "The biggest
                    operational risk in this design is CDN cache invalidation during map data updates.
                    A full cache flush at 580K QPS would take down the tile origin. Here is how I would
                    mitigate it with staggered rollout and versioned URLs..." This demonstrates real
                    production experience thinking.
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
                  making the "right" choice but being able to <strong>articulate what you are giving up
                  and why the trade-off is worth it</strong> for the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector tiles over raster</td>
                        <td>5-10x smaller tiles, client-side styling, smooth rotation/zoom</td>
                        <td>Higher client CPU usage, requires WebGL/GPU on device, more complex client code</td>
                        <td>At 50B tiles/day, the bandwidth savings alone justify the decision. Modern smartphones have capable GPUs. The rendering cost is negligible compared to network savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contraction hierarchies over plain A*</td>
                        <td>1000x faster queries (under 1ms vs. seconds), enables real-time traffic re-routing</td>
                        <td>6-12 hours preprocessing when map data changes, 2-3x more memory for shortcut edges</td>
                        <td>Map data changes weekly, not in real-time. The preprocessing cost is amortized. Memory is cheap ($5/GB/month). Sub-millisecond queries are non-negotiable at 1,700 QPS.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>In-memory road graph (not a database)</td>
                        <td>Sub-microsecond edge traversal, no serialization overhead, no network hops</td>
                        <td>30 GB RAM per routing server, cold start takes minutes to load graph, no ad-hoc queries</td>
                        <td>The routing engine performs millions of edge traversals per second. Even Redis (1 microsecond per operation) would be 100x too slow for graph traversal. In-memory is the only viable option.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka + Flink for traffic (not batch)</td>
                        <td>30-second traffic freshness, real-time ETA updates, immediate incident detection</td>
                        <td>Operational complexity of stream processing, higher infrastructure cost, harder debugging</td>
                        <td>Traffic that is 5 minutes stale routes users into traffic jams. 30-second freshness is a competitive requirement. The operational complexity is the cost of real-time systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client-heavy architecture</td>
                        <td>Offline capability, reduced server load by 10x, responsive feel even on poor connections</td>
                        <td>Larger app size (200-400 MB), more complex client engineering, harder to update (app store approval)</td>
                        <td>Navigation is safety-critical — it must work without internet. Server-dependent navigation would fail in tunnels, rural areas, and international travel. Offline is non-negotiable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid tile rendering (pre-render + on-demand)</td>
                        <td>Storage reduced from petabytes to terabytes, only render what is needed</td>
                        <td>Cache miss latency (50-100ms vs. 5ms for cached), cold start for unpopular areas</td>
                        <td>Pre-rendering all tiles at all zoom levels would require exabytes of storage. 90% of tiles at high zoom are never requested (oceans, deserts). Hybrid approach saves millions in storage costs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Practice</strong>
                    <br />
                    A maps system is an <strong>AP system</strong> (Availability + Partition Tolerance).
                    During a network partition between US and EU data centers, both regions continue
                    serving routes and tiles (availability), but a map data update deployed in the US
                    may not appear in EU tiles for several minutes (consistency is sacrificed). This is
                    the correct trade-off: a user in Berlin seeing a slightly outdated map is acceptable.
                    Navigation failing because of a cross-region consistency check is not.
                    <br /><br />
                    Exception: Traffic data is region-local. Traffic in New York does not replicate to
                    Tokyo. Each region processes its own GPS probes independently. This eliminates
                    cross-region consistency concerns for the most latency-sensitive data.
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
                  <li><span>1.</span>"Contraction Hierarchies: Faster and Simpler Hierarchical Routing in Road Networks" by Robert Geisberger et al. (Karlsruhe Institute of Technology)</li>
                  <li><span>2.</span>"How Google Maps Works" - Google Engineering Blog (tile rendering and traffic pipeline)</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on stream processing and batch processing</li>
                  <li><span>4.</span>"Mapbox Vector Tile Specification" — The open standard for vector tile encoding used by Mapbox, Google, and Apple Maps</li>
                  <li><span>5.</span>"OSRM: Open Source Routing Machine" — Open-source implementation of contraction hierarchies for road routing</li>
                  <li><span>6.</span>"Real-Time Map Matching for GPS Trajectories" — Hidden Markov Model approach to map-matching noisy GPS data</li>
                  <li><span>7.</span>"System Design Interview Vol. 2" by Alex Xu — Chapter on proximity service and location-based systems</li>
                  <li><span>8.</span>"S2 Geometry Library" by Google — The spatial indexing system used internally by Google for geographic data partitioning</li>
                  <li><span>9.</span>"Customizable Contraction Hierarchies" by Julian Dibbelt et al. — Extension of CH that supports dynamic edge weights (traffic integration)</li>
                  <li><span>10.</span>"Building and Scaling a Real-Time Traffic System" — Uber Engineering Blog on traffic estimation from GPS probes</li>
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
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'flink', name: 'Apache Flink', icon: '🔄' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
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

export default MapsNavigation;
