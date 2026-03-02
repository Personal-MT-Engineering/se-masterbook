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
  { id: 'device-ingestion', label: 'Device Protocol & Data Ingestion' },
  { id: 'timeseries-pipeline', label: 'Time-Series Data Pipeline' },
  { id: 'alerting-engine', label: 'Real-Time Alerting Engine' },
  { id: 'dashboard', label: 'Patient Dashboard & Visualization' },
  { id: 'privacy-compliance', label: 'Data Privacy & HIPAA Compliance' },
  { id: 'edge-computing', label: 'Edge Computing & Offline Support' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function IoTHealthMonitoring() {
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
            <h1 className="problem-detail__title">Design a Health Monitoring IoT Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Apple, Fitbit, Garmin, Philips, Amazon</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--data-engineering">Data Engineering</span>
              <span className="tag tag--monitoring">Monitoring</span>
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
                    <span className="summary-box__item-value">Design a platform that ingests real-time vital signs from millions of wearable devices, processes time-series health data, and triggers critical alerts within seconds</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ devices, 500K concurrent connections, 5M+ data points per second</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Sub-10s critical alert latency, HIPAA compliance, edge computing for offline scenarios, time-series data at massive scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">MQTT, Kafka, Flink, InfluxDB, Redis, Kubernetes, gRPC</span>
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
                  A Health Monitoring IoT Platform collects real-time biometric data from wearable devices
                  (smartwatches, chest straps, pulse oximeters, continuous glucose monitors) and transforms
                  that data into actionable health insights. These platforms power products like Apple Health,
                  Fitbit, and clinical remote patient monitoring (RPM) systems used by hospitals.
                </p>
                <p>
                  The global remote patient monitoring market is projected to reach <strong>$175 billion by 2028</strong>.
                  With an aging population and the rise of chronic disease management, the demand for platforms that
                  can process millions of concurrent biometric streams in real time is growing exponentially.
                  The COVID-19 pandemic accelerated adoption of at-home health monitoring by over 5 years.
                </p>
                <p>
                  Designing this system is a compelling interview problem because it combines <strong>IoT protocol design</strong>,{' '}
                  <strong>time-series data engineering</strong>, <strong>real-time stream processing</strong>,{' '}
                  <strong>regulatory compliance (HIPAA)</strong>, and <strong>edge computing</strong> into a single
                  cohesive architecture. It tests breadth across multiple domains that rarely appear together
                  in traditional web application design problems.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is unique because it has a hard real-time constraint: a critical alert (cardiac
                    arrest, dangerous blood oxygen drop) must reach medical staff within 10 seconds. Unlike social
                    media where eventual consistency is fine, here delayed data can mean loss of life. Lead with
                    this constraint to show you understand the domain.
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
                  mental model a senior engineer or interviewer expects you to follow for an IoT health platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Data Flows
                </h3>
                <p>
                  Before thinking about servers, databases, or any technology, ask: <strong>what does the
                  system actually do?</strong> An IoT health monitoring platform, at its core, has four data flows:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Wearable devices continuously emit sensor readings (heart rate, SpO2, temperature, ECG) that must be collected reliably.</li>
                  <li><strong>Process path:</strong> Raw sensor data must be cleaned, aggregated into time windows, and analyzed for anomalies in near-real-time.</li>
                  <li><strong>Alert path:</strong> Critical health events must trigger notifications to medical staff within seconds, not minutes.</li>
                  <li><strong>Query path:</strong> Clinicians and patients query historical health data for trends, reports, and diagnostics.</li>
                </ul>
                <p>
                  This decomposition reveals a key asymmetry: the system is <strong>write-dominated</strong>.
                  10 million devices emitting data every second produce 5M+ writes per second, but clinicians
                  query dashboards perhaps a few thousand times per second. This single observation drives the
                  architecture toward write-optimized time-series storage and stream processing.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you distinguish between the "hot path" (real-time alerts that
                    must complete in under 10 seconds) and the "warm path" (dashboards that can tolerate
                    30-second staleness), they immediately know you understand the domain constraints.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Alert Engine</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must evaluate complex rules and ML anomaly detection across 5M data points/sec with a 10-second end-to-end SLA. False negatives can be fatal; false positives cause alert fatigue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time-Series Ingestion at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>5M writes/sec of structured time-series data with out-of-order arrival, device clock skew, and the need for exactly-once semantics. No traditional RDBMS handles this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HIPAA Compliance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Every piece of data is Protected Health Information (PHI). Encryption at rest and in transit, audit logs for every access, consent management, and data retention policies are legally mandated.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge Computing and Offline Mode</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Devices lose connectivity (airplane mode, rural areas). Critical alerts must still fire locally. Data must be buffered and synced without loss when connectivity returns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device Fleet Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>10M devices with different firmware versions, sensor capabilities, and battery constraints. OTA updates must be staged and rolled back safely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Patient Dashboard</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard time-series visualization. Well-understood problem with existing charting libraries and pre-aggregated data.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The real-time alert engine is the hardest problem. This is where 40% of our
                  design effort should go. An interviewer will probe deeply into how you guarantee sub-10-second
                  alert delivery while minimizing false positives.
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
                    <strong>5M data points/sec ingestion</strong> — A single PostgreSQL instance handles ~10K writes/sec.
                    We would need 500 PostgreSQL instances just for writes. This rules out any relational DB for raw
                    time-series data. We need a purpose-built time-series database.
                  </li>
                  <li>
                    <strong>10-second alert SLA</strong> — Data must traverse: device to gateway to broker to stream
                    processor to alert engine to notification. Each hop must contribute minimal latency. This rules out
                    batch processing (Spark jobs every 5 minutes) and forces stream processing (Flink with sub-second windowing).
                  </li>
                  <li>
                    <strong>500K concurrent MQTT connections</strong> — A single MQTT broker handles ~50K connections.
                    We need a clustered broker setup with at least 10 nodes. Connection state must be distributed.
                  </li>
                  <li>
                    <strong>HIPAA mandates encryption everywhere</strong> — TLS 1.3 for transit, AES-256 for storage,
                    per-patient encryption keys, and complete audit trails. This adds 10-15% compute overhead that
                    must be factored into capacity planning.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use InfluxDB
                    instead of PostgreSQL for time-series data not because InfluxDB is "better," but because
                    PostgreSQL physically cannot sustain 5M writes/sec with time-based queries that span weeks
                    of data across billions of rows. The constraint forced the choice.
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
                        <td>Cannot scale ingestion independently from alerting. The MQTT broker, stream processor, and dashboard API have entirely different resource profiles (network I/O vs. CPU vs. memory). Coupling them wastes resources and creates deployment risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>The classic batch + speed layer pattern works conceptually but maintaining two separate code paths (batch and real-time) for the same logic is operationally expensive. We want a unified stream-first approach.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Kafka as the central event bus. Each service (ingestion, processing, alerting, storage) consumes events independently, scales independently, and fails independently. Flink provides unified stream processing that eliminates the need for a separate batch layer.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The event-driven microservices architecture is chosen because the system
                  is fundamentally a data pipeline, not a request-response application. Data flows from devices
                  through processing stages to storage and alerts. Each stage has different scaling characteristics:
                  the MQTT broker needs network bandwidth, Flink needs CPU for anomaly detection, InfluxDB needs
                  fast disk I/O for writes, and the dashboard API needs memory for query caches.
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
                      desc: 'Draw the data flow from device to dashboard. Identify the ingestion layer, processing layer, storage layer, and serving layer. This gives the interviewer (and you) a mental map of how data moves through the system.',
                    },
                    {
                      title: 'Deep-Dive the Alert Engine',
                      desc: 'Zoom into the real-time alerting pipeline. Design the rule evaluation, anomaly detection, alert routing, and escalation logic. This is where you prove depth and domain understanding.',
                    },
                    {
                      title: 'Time-Series Data Model',
                      desc: 'Define the schema for vital signs storage based on how data is queried: by patient over time ranges, by metric type, and by alert correlation. The access pattern drives the schema.',
                    },
                    {
                      title: 'HIPAA Compliance Layer',
                      desc: 'Design encryption, consent management, audit logging, and data retention. In healthcare IoT, compliance is not an afterthought — it is a first-class architectural concern that affects every component.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does your InfluxDB cluster handle 5M writes/sec? Does the Flink pipeline process within the 10-second SLA? Can the MQTT broker cluster sustain 500K connections? Numbers catch wishful thinking.',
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
                    Many candidates treat this as a generic "IoT data pipeline" and miss the healthcare-specific
                    constraints entirely. HIPAA compliance, alert latency SLAs, and clinical workflow integration
                    are what separate a good answer from a great one. Always anchor your design in the domain.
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
                      <li>Ingest real-time vital signs from wearable devices (heart rate, SpO2, blood pressure, temperature, ECG, glucose)</li>
                      <li>Support multiple device protocols (MQTT, CoAP, BLE via gateway)</li>
                      <li>Process and store time-series health data with configurable retention</li>
                      <li>Trigger real-time alerts when vital signs exceed thresholds or anomalies are detected</li>
                      <li>Provide patient dashboards with historical trend visualization</li>
                      <li>Support clinician dashboards with multi-patient monitoring views</li>
                      <li>Manage device fleet (registration, firmware updates, health checks)</li>
                      <li>Enforce patient consent and data access controls</li>
                      <li>Generate periodic health summary reports</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Critical alert latency under 10 seconds end-to-end</li>
                      <li>High availability (99.99% uptime — max 52 min downtime/year)</li>
                      <li>Support 10M+ registered devices, 500K concurrent connections</li>
                      <li>Sustain 5M+ data points per second write throughput</li>
                      <li>Full HIPAA compliance (encryption, audit trails, BAAs)</li>
                      <li>Data durability — zero tolerance for data loss on health records</li>
                      <li>Graceful degradation during network outages (edge processing)</li>
                      <li>Horizontal scalability to accommodate fleet growth</li>
                      <li>Data retention: 7 days hot, 90 days warm, 7 years cold (regulatory)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Critical alert latency under 10 seconds"</strong> — This single constraint eliminates
                    all batch-oriented architectures. You cannot use a Spark job that runs every 5 minutes. You
                    must use a stream processor (Flink) that evaluates every data point as it arrives. This is the
                    most important design driver.
                    <br /><br />
                    <strong>"HIPAA compliance"</strong> — This is not optional. Violations carry penalties up to
                    $1.5 million per incident. Every component that touches patient data must encrypt it, log access,
                    and enforce role-based permissions. This adds latency (TLS handshakes, encryption overhead) that
                    must be budgeted within the 10-second SLA.
                    <br /><br />
                    <strong>"7-year data retention"</strong> — At 5M points/sec, one year of raw data is approximately
                    150 PB. Storing 7 years of raw data is economically impossible. This forces a tiered storage
                    strategy with aggressive downsampling for older data.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we will focus on the core platform: data ingestion, time-series processing,
                    real-time alerting, HIPAA compliance, and edge computing. We will not cover EHR (Electronic
                    Health Record) integration, insurance billing, or telemedicine video in detail, but will note
                    how they connect to the architecture.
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
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Registered Devices</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Concurrent Connections</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5M/s</div>
                    <div className="estimation-card__label">Data Points Ingested</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;10s</div>
                    <div className="estimation-card__label">Critical Alert SLA</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Points per Device</td>
                        <td>6 sensors x 1 reading/sec avg</td>
                        <td><code>~6/sec per device</code></td>
                        <td>Some sensors (ECG) emit at 250Hz; others (temperature) at 0.1Hz. Average across device types is ~6 points/sec.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Ingestion Rate</td>
                        <td>500K active devices x 6 pts/sec + burst</td>
                        <td><code>~5M points/sec</code></td>
                        <td>Exceeds any single database write capacity. Must use a distributed write pipeline (Kafka + TSDB cluster).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ingestion</td>
                        <td>5M x 3 (morning health check peak)</td>
                        <td><code>~15M points/sec</code></td>
                        <td>Auto-scaling needed. MQTT broker and Kafka must handle 3x burst without dropping messages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Raw Storage</td>
                        <td>5M pts/sec x 100 bytes x 86,400s</td>
                        <td><code>~43 TB/day</code></td>
                        <td>Cannot store raw data indefinitely. Downsampling from 1-second to 1-minute resolution after 7 days reduces storage by 60x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Yearly Storage (downsampled)</td>
                        <td>43TB x 7 days + 0.7TB x 358 days</td>
                        <td><code>~550 TB/year</code></td>
                        <td>Manageable with tiered storage. Hot tier (SSD) for 7 days, warm tier (HDD) for 90 days, cold tier (S3 Glacier) for 7 years.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MQTT Broker Capacity</td>
                        <td>500K connections / 50K per broker</td>
                        <td><code>10+ broker nodes</code></td>
                        <td>Need clustered MQTT (EMQX or VerneMQ) with shared subscriptions. Single broker is a SPOF and capacity bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Evaluation Rate</td>
                        <td>5M points/sec x avg 3 rules/point</td>
                        <td><code>~15M rule evals/sec</code></td>
                        <td>Cannot evaluate rules in a database query loop. Must use in-stream rule evaluation (Flink CEP) for real-time performance.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Write-Heavy System with Real-Time Constraint</strong>
                    The write-to-read ratio is approximately <strong>1000:1</strong>. This is the opposite of
                    a social media feed. Combined with the 10-second alert SLA, this drives us toward
                    a streaming-first architecture where data is processed as it flows through the pipeline,
                    not stored and then queried. The database serves historical queries, not the hot path.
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
                      title: 'Why MQTT (Not HTTP)?',
                      desc: 'Constraint: Wearable devices have limited battery, bandwidth, and compute. HTTP adds 500+ bytes of headers per request. MQTT adds 2-5 bytes of overhead. At 6 messages/sec per device, MQTT saves ~3KB/sec per device in bandwidth — critical when multiplied by 500K devices. MQTT also supports QoS levels (0=at-most-once, 1=at-least-once, 2=exactly-once), persistent sessions (device reconnects and receives missed messages), and last-will messages (broker detects device disconnect). HTTP has none of these IoT-specific features.',
                    },
                    {
                      title: 'Why Kafka as the Central Bus?',
                      desc: 'Constraint: 5M data points/sec must be routed to multiple consumers (stream processor, TSDB writer, audit logger, alert engine) independently. If the MQTT broker tried to push to each consumer directly, a slow consumer would back-pressure the broker and affect all devices. Kafka decouples producers from consumers. Each consumer group reads at its own pace. If the TSDB writer falls behind, the alert engine is unaffected. Kafka also provides durable, replayable logs — if we need to reprocess a day of data (new alert rule deployed retroactively), we replay from Kafka without touching devices.',
                    },
                    {
                      title: 'Why Apache Flink (Not Spark Streaming)?',
                      desc: 'Constraint: 10-second alert SLA requires true per-event processing. Spark Structured Streaming processes data in micro-batches (minimum ~100ms intervals, typically 1-5 seconds). Flink processes each event individually with sub-millisecond latency. For our alert engine, a Flink CEP (Complex Event Processing) operator can detect "3 consecutive SpO2 readings below 90%" within milliseconds of the third reading arriving. Spark would wait for the next micro-batch boundary. That difference can be 5+ seconds — half our SLA budget.',
                    },
                    {
                      title: 'Why InfluxDB (Not Cassandra)?',
                      desc: 'Constraint: Time-series queries ("average heart rate for patient X between 2pm and 4pm yesterday") must return in under 500ms across billions of data points. Cassandra can store time-series data, but its query engine is not optimized for time-range aggregations. InfluxDB has purpose-built features: automatic time-based sharding, built-in downsampling (continuous queries), columnar storage for compression (10:1 ratio on health data), and a query language (Flux/InfluxQL) designed for time-series operations like moving averages, derivatives, and percentiles.',
                    },
                    {
                      title: 'Why Redis for Alert State?',
                      desc: 'Constraint: The alert engine must track per-patient state (current threshold, escalation level, suppression window) across millions of patients with sub-millisecond lookup. Redis stores this state in memory. When a heart rate reading arrives, Flink looks up the patient\'s current alert thresholds from Redis in <1ms, evaluates the rule, and updates the state. Storing this in a disk-based database would add 5-10ms per lookup, and at 5M lookups/sec, that would require a massive database cluster just for state management.',
                    },
                    {
                      title: 'Why Edge Computing (BLE Gateway)?',
                      desc: 'Constraint: Devices lose connectivity (elevator, airplane, rural hospital). A patient wearing a cardiac monitor in an area with poor WiFi must still receive critical alerts. The BLE gateway runs a lightweight alert engine locally. It evaluates basic threshold rules (heart rate > 200 or < 30) on-device. If triggered, it sounds a local alarm immediately (0 latency) and queues the alert for cloud delivery when connectivity returns. This is the "belt and suspenders" approach — cloud for sophisticated ML-based anomaly detection, edge for life-critical basic thresholds.',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: The platform has 15+ microservices with vastly different resource profiles. The MQTT bridge needs network bandwidth, Flink needs CPU and memory, the TSDB writer needs disk I/O, and the dashboard API needs horizontal pod scaling based on request count. Kubernetes provides per-service resource allocation, auto-scaling (HPA), rolling deployments (zero-downtime firmware-rule updates), and health checks. In healthcare, zero-downtime deployment is not a luxury — it is a regulatory requirement.',
                    },
                    {
                      title: 'Why gRPC Between Internal Services?',
                      desc: 'Constraint: Internal service-to-service communication happens millions of times per second (alert engine calling notification service, dashboard API calling TSDB). REST/JSON adds serialization overhead (~2ms per call). gRPC uses Protocol Buffers (binary serialization, 10x smaller payloads) and HTTP/2 (multiplexed connections, header compression). At 1M internal RPC calls/sec, gRPC saves ~30% latency and ~60% bandwidth compared to REST. The trade-off is tooling complexity — debugging binary protocols is harder than JSON. But at this scale, the performance gain is non-negotiable.',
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
                    Notice that we did not start with "let us use Kafka" or "let us use Flink." We started
                    with constraints (latency, throughput, compliance) and derived the technology choices.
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
                  follows an <strong>event-driven microservices architecture</strong> organized as a data pipeline.
                  Data flows left-to-right from devices through processing stages to storage and alerting.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 680" style={{ width: '100%', minWidth: 800, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <linearGradient id="grad-device" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-ingest" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-process" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-store" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="grad-serve" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#dc2626" stopOpacity="0.15" />
                      </linearGradient>
                    </defs>

                    {/* Layer Labels */}
                    <text x="70" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">DEVICES</text>
                    <text x="230" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">INGESTION</text>
                    <text x="440" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">EVENT BUS</text>
                    <text x="640" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">PROCESSING</text>
                    <text x="860" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">STORAGE + ALERTS</text>
                    <text x="1020" y="30" fill="#94a3b8" fontSize="11" fontWeight="600" textAnchor="middle">SERVING</text>

                    {/* Device Layer */}
                    <rect x="20" y="50" width="100" height="50" rx="8" fill="url(#grad-device)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="70" y="72" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Smartwatch</text>
                    <text x="70" y="88" fill="#94a3b8" fontSize="9" textAnchor="middle">HR, SpO2, Accel</text>

                    <rect x="20" y="120" width="100" height="50" rx="8" fill="url(#grad-device)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="70" y="142" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">ECG Patch</text>
                    <text x="70" y="158" fill="#94a3b8" fontSize="9" textAnchor="middle">250Hz ECG</text>

                    <rect x="20" y="190" width="100" height="50" rx="8" fill="url(#grad-device)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="70" y="212" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Glucose Monitor</text>
                    <text x="70" y="228" fill="#94a3b8" fontSize="9" textAnchor="middle">CGM, 5min</text>

                    <rect x="20" y="260" width="100" height="50" rx="8" fill="url(#grad-device)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="70" y="282" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">BP Cuff</text>
                    <text x="70" y="298" fill="#94a3b8" fontSize="9" textAnchor="middle">Periodic readings</text>

                    {/* BLE Gateway */}
                    <rect x="165" y="110" width="130" height="70" rx="10" fill="url(#grad-ingest)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="230" y="135" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">BLE Gateway</text>
                    <text x="230" y="152" fill="#93c5fd" fontSize="9" textAnchor="middle">Protocol Translation</text>
                    <text x="230" y="168" fill="#93c5fd" fontSize="9" textAnchor="middle">Edge Alerting</text>

                    {/* MQTT Broker */}
                    <rect x="165" y="210" width="130" height="70" rx="10" fill="url(#grad-ingest)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="230" y="235" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">MQTT Broker</text>
                    <text x="230" y="252" fill="#93c5fd" fontSize="9" textAnchor="middle">Cluster (EMQX)</text>
                    <text x="230" y="268" fill="#93c5fd" fontSize="9" textAnchor="middle">500K connections</text>

                    {/* Device Registry */}
                    <rect x="165" y="310" width="130" height="55" rx="10" fill="url(#grad-ingest)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="230" y="333" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Device Registry</text>
                    <text x="230" y="352" fill="#93c5fd" fontSize="9" textAnchor="middle">Auth, OTA, Health</text>

                    {/* Kafka */}
                    <rect x="370" y="130" width="140" height="80" rx="10" fill="url(#grad-process)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="440" y="158" fill="#e2e8f0" fontSize="13" fontWeight="700" textAnchor="middle">Apache Kafka</text>
                    <text x="440" y="178" fill="#6ee7b7" fontSize="9" textAnchor="middle">vitals.raw | vitals.processed</text>
                    <text x="440" y="193" fill="#6ee7b7" fontSize="9" textAnchor="middle">alerts | audit-log</text>

                    {/* Flink */}
                    <rect x="570" y="80" width="140" height="70" rx="10" fill="url(#grad-process)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="640" y="105" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">Apache Flink</text>
                    <text x="640" y="122" fill="#6ee7b7" fontSize="9" textAnchor="middle">Stream Processing</text>
                    <text x="640" y="137" fill="#6ee7b7" fontSize="9" textAnchor="middle">Windowing, Anomaly Det.</text>

                    {/* Alert Engine */}
                    <rect x="570" y="175" width="140" height="70" rx="10" fill="url(#grad-serve)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="640" y="200" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">Alert Engine</text>
                    <text x="640" y="217" fill="#fca5a5" fontSize="9" textAnchor="middle">Rules + ML Anomaly</text>
                    <text x="640" y="232" fill="#fca5a5" fontSize="9" textAnchor="middle">SLA: &lt;10s</text>

                    {/* Redis - Alert State */}
                    <rect x="570" y="270" width="140" height="50" rx="10" fill="url(#grad-store)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="640" y="292" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Redis Cluster</text>
                    <text x="640" y="308" fill="#fcd34d" fontSize="9" textAnchor="middle">Alert State + Cache</text>

                    {/* InfluxDB */}
                    <rect x="780" y="80" width="140" height="60" rx="10" fill="url(#grad-store)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="850" y="105" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">InfluxDB Cluster</text>
                    <text x="850" y="122" fill="#fcd34d" fontSize="9" textAnchor="middle">Time-Series (Hot)</text>

                    {/* S3 Cold Storage */}
                    <rect x="780" y="160" width="140" height="55" rx="10" fill="url(#grad-store)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="850" y="183" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">S3 / Glacier</text>
                    <text x="850" y="200" fill="#fcd34d" fontSize="9" textAnchor="middle">Cold Storage (7yr)</text>

                    {/* PostgreSQL */}
                    <rect x="780" y="235" width="140" height="55" rx="10" fill="url(#grad-store)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="850" y="258" fill="#e2e8f0" fontSize="12" fontWeight="700" textAnchor="middle">PostgreSQL</text>
                    <text x="850" y="275" fill="#fcd34d" fontSize="9" textAnchor="middle">Patients, Consent, Config</text>

                    {/* Compliance Service */}
                    <rect x="370" y="310" width="140" height="55" rx="10" fill="url(#grad-serve)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="440" y="333" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Compliance Service</text>
                    <text x="440" y="352" fill="#fca5a5" fontSize="9" textAnchor="middle">Encryption, Audit, HIPAA</text>

                    {/* Dashboard */}
                    <rect x="960" y="80" width="120" height="60" rx="10" fill="url(#grad-serve)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="1020" y="105" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Patient Dashboard</text>
                    <text x="1020" y="122" fill="#fca5a5" fontSize="9" textAnchor="middle">Trends + History</text>

                    {/* Medical Staff */}
                    <rect x="960" y="160" width="120" height="60" rx="10" fill="url(#grad-serve)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="1020" y="183" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Medical Staff</text>
                    <text x="1020" y="200" fill="#fca5a5" fontSize="9" textAnchor="middle">Alerts + Monitor</text>

                    {/* Notification Service */}
                    <rect x="780" y="310" width="140" height="55" rx="10" fill="url(#grad-serve)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="850" y="333" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Notification Service</text>
                    <text x="850" y="352" fill="#fca5a5" fontSize="9" textAnchor="middle">SMS, Push, Pager</text>

                    {/* Elasticsearch */}
                    <rect x="570" y="345" width="140" height="50" rx="10" fill="url(#grad-store)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="640" y="367" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Elasticsearch</text>
                    <text x="640" y="383" fill="#fcd34d" fontSize="9" textAnchor="middle">Audit Logs + Search</text>

                    {/* Prometheus + Grafana */}
                    <rect x="370" y="400" width="140" height="50" rx="10" fill="url(#grad-ingest)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="440" y="422" fill="#e2e8f0" fontSize="11" fontWeight="600" textAnchor="middle">Prometheus + Grafana</text>
                    <text x="440" y="438" fill="#93c5fd" fontSize="9" textAnchor="middle">Platform Monitoring</text>

                    {/* Arrows: Devices to Gateway */}
                    <line x1="120" y1="75" x2="165" y2="130" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />
                    <line x1="120" y1="145" x2="165" y2="145" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="120" y1="215" x2="165" y2="215" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="120" y1="285" x2="165" y2="255" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />

                    {/* Gateway to MQTT */}
                    <line x1="230" y1="180" x2="230" y2="210" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* MQTT to Kafka */}
                    <line x1="295" y1="245" x2="370" y2="180" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* MQTT to Device Registry */}
                    <line x1="230" y1="280" x2="230" y2="310" stroke="#3b82f6" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />

                    {/* Kafka to Flink */}
                    <line x1="510" y1="155" x2="570" y2="120" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* Kafka to Alert Engine */}
                    <line x1="510" y1="175" x2="570" y2="200" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* Kafka to Compliance */}
                    <line x1="440" y1="210" x2="440" y2="310" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrowhead-green)" strokeDasharray="4,3" />

                    {/* Flink to InfluxDB */}
                    <line x1="710" y1="110" x2="780" y2="110" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Flink to Alert Engine */}
                    <line x1="640" y1="150" x2="640" y2="175" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Alert Engine to Redis */}
                    <line x1="640" y1="245" x2="640" y2="270" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Alert Engine to Notification */}
                    <line x1="710" y1="210" x2="780" y2="330" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead-red)" />

                    {/* InfluxDB to Dashboard */}
                    <line x1="920" y1="110" x2="960" y2="110" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* InfluxDB to S3 */}
                    <line x1="850" y1="140" x2="850" y2="160" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />

                    {/* Notification to Medical Staff */}
                    <line x1="920" y1="330" x2="1020" y2="220" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead-red)" />

                    {/* Compliance to Elasticsearch */}
                    <line x1="510" y1="340" x2="570" y2="365" stroke="#ef4444" strokeWidth="1" markerEnd="url(#arrowhead)" strokeDasharray="4,3" />

                    {/* Legend */}
                    <rect x="20" y="430" width="320" height="55" rx="8" fill="rgba(15, 23, 42, 0.8)" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="1" />
                    <text x="35" y="450" fill="#94a3b8" fontSize="10" fontWeight="600">LEGEND:</text>
                    <line x1="35" y1="465" x2="60" y2="465" stroke="#60a5fa" strokeWidth="2" />
                    <text x="65" y="469" fill="#94a3b8" fontSize="9">Data flow</text>
                    <line x1="120" y1="465" x2="145" y2="465" stroke="#ef4444" strokeWidth="2" />
                    <text x="150" y="469" fill="#94a3b8" fontSize="9">Alert path (&lt;10s)</text>
                    <line x1="230" y1="465" x2="255" y2="465" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4,3" />
                    <text x="260" y="469" fill="#94a3b8" fontSize="9">Async / periodic</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Device Layer (Wearables + BLE Gateway)',
                      desc: 'Wearable devices (smartwatches, ECG patches, CGMs, BP cuffs) transmit sensor data via BLE to a nearby gateway (smartphone or bedside hub). The gateway translates BLE payloads to MQTT messages and provides edge alerting for connectivity-loss scenarios. Why BLE and not WiFi directly? BLE consumes 10-100x less power than WiFi. A smartwatch battery lasts 7 days on BLE versus 8 hours on continuous WiFi. Battery life is non-negotiable for health monitoring devices worn 24/7.',
                    },
                    {
                      title: 'Ingestion Layer (MQTT Broker Cluster + Device Registry)',
                      desc: 'The MQTT broker cluster (EMQX or VerneMQ) accepts 500K persistent connections. Devices publish to topics like "devices/{device_id}/vitals/{metric}". The Device Registry (backed by PostgreSQL) authenticates devices via X.509 certificates, tracks firmware versions, and manages OTA updates. Why not a REST API? MQTT maintains persistent connections, eliminating the TCP handshake overhead (200-500ms) on every message. At 6 messages/sec per device, REST would require 3M TCP connections/sec just for handshakes.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'Kafka receives all messages from the MQTT broker bridge. Topics are partitioned by patient_id to guarantee ordering per patient (critical for time-series correctness). Kafka serves as the system\'s central nervous system — every downstream consumer reads from Kafka independently. Why Kafka and not RabbitMQ? Kafka provides durable, replayable logs. If we deploy a new anomaly detection model and want to backtest it against the last 7 days of data, we replay from Kafka. RabbitMQ deletes messages after consumption.',
                    },
                    {
                      title: 'Processing Layer (Flink + Alert Engine)',
                      desc: 'Apache Flink consumes from Kafka and performs: data validation (reject corrupt readings), windowed aggregations (5-sec sliding windows for smoothing), anomaly detection (statistical models), and enrichment (join with patient metadata). The Alert Engine evaluates threshold rules and ML-based anomaly scores in real time. Why a dedicated alert engine separate from Flink? Separation of concerns — Flink handles stateless transformations, the alert engine manages stateful per-patient alert logic (escalation, suppression, cooldowns) backed by Redis.',
                    },
                    {
                      title: 'Storage Layer (InfluxDB + S3 + PostgreSQL)',
                      desc: 'Polyglot persistence: InfluxDB for hot time-series data (7 days, SSD), S3/Glacier for cold archival (7 years, regulatory), PostgreSQL for relational data (patients, consent, configurations, alert rules). Elasticsearch for audit log search and compliance reporting. Why not one database for everything? InfluxDB excels at time-series writes (5M/sec) but cannot enforce relational integrity. PostgreSQL excels at ACID transactions but cannot handle time-series scale. Each database is chosen for its access pattern.',
                    },
                    {
                      title: 'Serving Layer (Dashboard + Notifications)',
                      desc: 'The Patient Dashboard queries pre-aggregated data from InfluxDB. The Medical Staff interface receives real-time alert push via WebSocket. The Notification Service dispatches critical alerts via SMS, push notification, and pager (for on-call physicians). Why multiple notification channels? Healthcare requires escalation. If a physician does not acknowledge an alert within 2 minutes via push, the system escalates to SMS. If still unacknowledged in 5 minutes, it pages the on-call team. Redundancy saves lives.',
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

          {/* ============ DEVICE PROTOCOL & DATA INGESTION ============ */}
          <section id="device-ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📡</span>
                  Device Protocol and Data Ingestion
                </h2>
                <p>
                  The ingestion layer is the front door of the entire platform. It must handle diverse device
                  protocols, authenticate millions of devices, and deliver data to{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> with minimal latency and zero data loss.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Protocol Comparison: Why MQTT Wins for Health IoT
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Protocol</th>
                        <th>Overhead</th>
                        <th>Battery Impact</th>
                        <th>QoS Support</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MQTT</td>
                        <td>2-5 bytes header</td>
                        <td>Very Low (persistent connection)</td>
                        <td>QoS 0, 1, 2 (at-most-once to exactly-once)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Primary protocol</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CoAP</td>
                        <td>4 bytes header</td>
                        <td>Very Low (UDP-based)</td>
                        <td>Confirmable/Non-confirmable</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Constrained devices only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HTTP/REST</td>
                        <td>500+ bytes header</td>
                        <td>High (TCP handshake per request)</td>
                        <td>None (application-level retry)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Rejected for continuous streaming</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket</td>
                        <td>2-14 bytes frame</td>
                        <td>Medium (persistent TCP)</td>
                        <td>None (application-level)</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Dashboard only, not devices</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  BLE Gateway Architecture
                </h3>
                <p>
                  Most wearable devices communicate via Bluetooth Low Energy (BLE), not WiFi or cellular directly.
                  The BLE gateway (typically a smartphone app or a bedside hub) serves three critical functions:
                </p>
                <ul className="inline-list">
                  <li><strong>Protocol translation:</strong> Converts BLE GATT characteristic notifications into MQTT messages. Each BLE service UUID maps to an MQTT topic.</li>
                  <li><strong>Local buffering:</strong> When cloud connectivity is lost, the gateway stores up to 24 hours of data in a local SQLite database and syncs when connectivity returns (store-and-forward pattern).</li>
                  <li><strong>Edge alerting:</strong> Runs a lightweight rule engine that evaluates basic threshold alerts (heart rate below 30 or above 220 BPM) locally. If triggered, sounds a local alarm immediately — zero dependency on cloud connectivity.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  MQTT Topic Structure
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">MQTT Topics</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Vital signs data (device → cloud)
devices/{device_id}/vitals/heart_rate
devices/{device_id}/vitals/spo2
devices/{device_id}/vitals/ecg
devices/{device_id}/vitals/temperature
devices/{device_id}/vitals/blood_pressure
devices/{device_id}/vitals/glucose

# Device management (cloud → device)
devices/{device_id}/commands/config_update
devices/{device_id}/commands/firmware_update
devices/{device_id}/commands/sampling_rate

# Device status (device → cloud)
devices/{device_id}/status/battery
devices/{device_id}/status/connectivity
devices/{device_id}/status/last_will    # Auto-published on disconnect`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Sensor Data Rates by Type
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sensor</th>
                        <th>Sampling Rate</th>
                        <th>Payload Size</th>
                        <th>Daily Volume per Device</th>
                        <th>MQTT QoS</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Heart Rate</td>
                        <td>1 Hz</td>
                        <td>~20 bytes</td>
                        <td>~1.7 MB</td>
                        <td>QoS 1 (at-least-once)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SpO2</td>
                        <td>1 Hz</td>
                        <td>~20 bytes</td>
                        <td>~1.7 MB</td>
                        <td>QoS 1</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ECG</td>
                        <td>250 Hz</td>
                        <td>~4 bytes/sample, batched 250/sec</td>
                        <td>~86 MB</td>
                        <td>QoS 0 (at-most-once, high volume)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temperature</td>
                        <td>0.1 Hz (every 10s)</td>
                        <td>~15 bytes</td>
                        <td>~130 KB</td>
                        <td>QoS 1</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blood Pressure</td>
                        <td>On-demand (~4x/day)</td>
                        <td>~40 bytes</td>
                        <td>~160 bytes</td>
                        <td>QoS 2 (exactly-once)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Glucose (CGM)</td>
                        <td>0.003 Hz (every 5 min)</td>
                        <td>~25 bytes</td>
                        <td>~7.2 KB</td>
                        <td>QoS 1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Different QoS Levels?</strong>
                    <br />
                    ECG data at 250Hz generates massive volume. Using QoS 2 (exactly-once) would require the broker
                    to track delivery state for every sample — 250 state entries per second per device. At 500K devices,
                    that is 125M state entries per second. QoS 0 (fire-and-forget) is used because occasional dropped
                    ECG samples are clinically acceptable (cardiologists analyze waveform patterns, not individual samples).
                    Blood pressure readings are infrequent but clinically critical (treatment decisions depend on exact values),
                    so QoS 2 guarantees no duplicates or losses.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Device Authentication Flow
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Device Provisioning (Factory)',
                      desc: 'During manufacturing, each device receives a unique X.509 certificate signed by the platform CA. The certificate\'s Common Name (CN) contains the device_id. The private key is stored in the device\'s secure element (hardware-backed, tamper-resistant).',
                    },
                    {
                      title: 'MQTT Connection with Mutual TLS',
                      desc: 'Device connects to the MQTT broker using TLS 1.3 with client certificate authentication (mTLS). The broker verifies the certificate chain against the platform CA. No username/password needed — certificates are more secure and cannot be phished.',
                    },
                    {
                      title: 'Device Registry Validation',
                      desc: 'Broker calls the Device Registry to verify the device is registered, not revoked, and associated with a valid patient. If the device has been reported stolen or the patient has revoked consent, the connection is rejected immediately.',
                    },
                    {
                      title: 'Session Establishment',
                      desc: 'A persistent MQTT session is created with a clean_session=false flag. If the device disconnects and reconnects, it receives any messages published while it was offline (QoS 1/2 messages are queued by the broker). The last-will message is configured to publish a "device offline" status after 30 seconds of no keepalive.',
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

          {/* ============ TIME-SERIES DATA PIPELINE ============ */}
          <section id="timeseries-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Time-Series Data Pipeline
                </h2>
                <p>
                  The time-series pipeline is the backbone of the platform. It transforms raw sensor
                  readings into clean, aggregated, queryable health data stored in{' '}
                  <TechTooltip techId="influxdb">InfluxDB</TechTooltip> with{' '}
                  <TechTooltip techId="flink">Apache Flink</TechTooltip> as the stream processor.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Data Processing Stages
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Stage 1: Validation and Deduplication',
                      desc: 'Flink\'s first operator validates incoming readings. Heart rate must be 0-300 BPM. SpO2 must be 0-100%. Temperature must be 25-45 celsius. Out-of-range values are flagged as sensor errors, not patient emergencies. Deduplication uses a keyed state (device_id + timestamp) with a 60-second window to catch MQTT QoS 1 redeliveries. At 5M points/sec, this state requires ~500MB of memory across the Flink cluster.',
                    },
                    {
                      title: 'Stage 2: Timestamp Normalization',
                      desc: 'Devices have imprecise clocks. A smartwatch might report a timestamp 3 seconds in the future or 10 seconds in the past. Flink uses event-time processing with watermarks: it waits for a configurable "allowed lateness" (15 seconds) before closing a window. Late-arriving data is handled via side outputs and merged later. This is critical — without timestamp normalization, windowed aggregations (average heart rate over 5 minutes) would produce incorrect results.',
                    },
                    {
                      title: 'Stage 3: Windowed Aggregation',
                      desc: 'Flink computes sliding window aggregates: 5-second tumbling windows for real-time dashboards, 1-minute windows for trend analysis, and 1-hour windows for daily summaries. Each window computes min, max, mean, median, and standard deviation per patient per metric. These pre-computed aggregates are written to InfluxDB, reducing dashboard query load by 60x compared to querying raw data.',
                    },
                    {
                      title: 'Stage 4: Enrichment',
                      desc: 'Raw readings are joined with patient metadata (age, medical conditions, medication) from a Redis-cached copy of the PostgreSQL patient table. A heart rate of 120 BPM has different clinical significance for a 25-year-old athlete (normal during exercise) versus a 75-year-old cardiac patient (potentially dangerous at rest). Enrichment adds context that the alert engine needs for accurate evaluation.',
                    },
                    {
                      title: 'Stage 5: Multi-Tier Write',
                      desc: 'Processed data is written to three destinations simultaneously via Kafka consumer groups: (1) InfluxDB for hot time-series queries (7-day retention), (2) S3 in Parquet format for cold archival (7-year retention, columnar for efficient analytics), (3) The alert engine topic for real-time rule evaluation. Flink\'s exactly-once sink connectors ensure no duplicate writes even if a task manager restarts.',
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
                  InfluxDB Data Model
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">InfluxDB Line Protocol</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Measurement: vitals
# Tags (indexed): patient_id, device_id, metric_type, device_model
# Fields (not indexed): value, confidence, battery_pct
# Timestamp: nanosecond precision

vitals,patient_id=P001,device_id=D123,metric_type=heart_rate,device_model=watch_v3 value=78.0,confidence=0.95,battery_pct=67 1708099200000000000
vitals,patient_id=P001,device_id=D123,metric_type=spo2,device_model=watch_v3 value=97.0,confidence=0.98,battery_pct=67 1708099200000000000
vitals,patient_id=P001,device_id=D456,metric_type=glucose,device_model=cgm_v2 value=112.0,confidence=0.92,battery_pct=45 1708099200000000000

# Pre-aggregated (1-minute windows)
vitals_1m,patient_id=P001,metric_type=heart_rate min=72.0,max=85.0,mean=78.3,stddev=3.2,count=60 1708099200000000000

# Pre-aggregated (1-hour windows)
vitals_1h,patient_id=P001,metric_type=heart_rate min=65.0,max=110.0,mean=76.8,stddev=8.1,count=3600 1708099200000000000`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Data Retention and Downsampling Policy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Resolution</th>
                        <th>Retention</th>
                        <th>Storage</th>
                        <th>Cost per TB/month</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot</td>
                        <td>Raw (1-second)</td>
                        <td>7 days</td>
                        <td><TechTooltip techId="influxdb">InfluxDB</TechTooltip> on NVMe SSD</td>
                        <td>~$230</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm</td>
                        <td>1-minute aggregates</td>
                        <td>90 days</td>
                        <td><TechTooltip techId="influxdb">InfluxDB</TechTooltip> on HDD</td>
                        <td>~$45</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold</td>
                        <td>1-hour aggregates + raw Parquet</td>
                        <td>7 years</td>
                        <td><TechTooltip techId="s3">S3 Glacier</TechTooltip></td>
                        <td>~$4</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Downsample Instead of Keep Everything?</strong>
                    <br />
                    Raw data at 5M points/sec for 7 years would require approximately 1 exabyte of storage.
                    At S3 standard pricing, that is $23M per month. Downsampling from 1-second to 1-minute resolution
                    after 7 days reduces the volume by 60x. After 90 days, downsampling to 1-hour reduces it by another
                    60x. The raw Parquet archive in Glacier is kept for regulatory compliance but costs only $4/TB/month.
                    Total cost drops from $23M/month to approximately $150K/month — a 150x reduction.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME ALERTING ENGINE ============ */}
          <section id="alerting-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚨</span>
                  Real-Time Alerting Engine
                </h2>
                <p>
                  The alerting engine is the most safety-critical component of the entire platform.
                  A missed alert can result in patient harm. A false positive causes alert fatigue,
                  which in turn causes clinicians to ignore real alerts. The engine must be both
                  fast (under 10 seconds end-to-end) and accurate.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Latency Budget
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Budget</th>
                        <th>Component</th>
                        <th>Optimization</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Device to Gateway</td>
                        <td><code>500ms</code></td>
                        <td>BLE + MQTT publish</td>
                        <td>BLE connection interval tuned to 50ms for critical metrics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gateway to Broker</td>
                        <td><code>200ms</code></td>
                        <td>MQTT over TLS</td>
                        <td>TLS session resumption eliminates handshake after first connection</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Broker to Kafka</td>
                        <td><code>50ms</code></td>
                        <td>MQTT-Kafka bridge</td>
                        <td>Co-located in same AZ, direct memory transfer via shared buffer</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka to Flink</td>
                        <td><code>100ms</code></td>
                        <td>Kafka consumer</td>
                        <td>Consumer poll interval set to 50ms, dedicated topic partition for critical metrics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink Processing</td>
                        <td><code>200ms</code></td>
                        <td>Validation + enrichment</td>
                        <td>Patient metadata cached in Flink operator state, no external lookups on hot path</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Evaluation</td>
                        <td><code>100ms</code></td>
                        <td>Rule engine + <TechTooltip techId="redis">Redis</TechTooltip> state</td>
                        <td>Rules compiled to bytecode, Redis co-located, pipeline commands</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notification Dispatch</td>
                        <td><code>500ms</code></td>
                        <td>SMS / Push / Pager</td>
                        <td>Pre-established connections to notification providers, priority queues</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Total Budget</td>
                        <td><code style={{ color: '#ef4444', fontWeight: 700 }}>1,650ms</code></td>
                        <td>End-to-end</td>
                        <td>Well within 10-second SLA. Remaining 8.35s is safety margin for retries and bursts.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Alert Rule Types
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📏',
                      title: 'Static Threshold Rules',
                      desc: 'Simple boundary checks: heart rate > 180 BPM or SpO2 < 88%. Configured per patient based on their medical profile. These rules catch acute, obvious emergencies. Evaluated in sub-millisecond per data point. Example: IF heart_rate > patient.hr_upper_threshold FOR 3 consecutive readings THEN ALERT severity=CRITICAL.',
                    },
                    {
                      icon: '📈',
                      title: 'Trend-Based Rules',
                      desc: 'Detects concerning trends: heart rate increasing by more than 20 BPM over 5 minutes, or SpO2 dropping 5% in 10 minutes. Uses Flink windowed aggregation. Catches gradual deterioration that static thresholds miss. Example: IF derivative(spo2, 10min) < -0.5%/min THEN ALERT severity=WARNING.',
                    },
                    {
                      icon: '🤖',
                      title: 'ML Anomaly Detection',
                      desc: 'A per-patient baseline model (lightweight isolation forest) trained on 7 days of historical data. Detects deviations from the patient\'s personal normal pattern. Heart rate of 100 BPM is normal for one patient but anomalous for another who typically rests at 60 BPM. Model inference takes ~5ms per data point using ONNX runtime embedded in the Flink operator.',
                    },
                    {
                      icon: '🔗',
                      title: 'Composite (CEP) Rules',
                      desc: 'Complex Event Processing rules that correlate multiple sensor streams: IF heart_rate > 150 AND spo2 < 90 AND temperature > 38.5 WITHIN 60 seconds THEN ALERT severity=CRITICAL (potential septic shock). Flink CEP library handles temporal pattern matching across multiple event streams with sub-second latency.',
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
                  Alert Lifecycle and Escalation
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Alert Triggered',
                      desc: 'Rule fires. Alert created with severity (INFO, WARNING, CRITICAL), patient_id, triggering values, and timestamp. Written to Kafka "alerts" topic and Redis alert state simultaneously.',
                    },
                    {
                      title: 'Deduplication and Suppression',
                      desc: 'Redis checks if an identical alert fired within the suppression window (configurable, default 5 minutes for WARNING, 30 seconds for CRITICAL). Duplicate alerts are suppressed to prevent alert fatigue. The suppression window resets on acknowledgment.',
                    },
                    {
                      title: 'Notification Dispatch (T+0)',
                      desc: 'CRITICAL alerts: Push notification + SMS to assigned physician immediately. WARNING alerts: Push notification only. INFO alerts: Written to dashboard log, no active notification. All alerts are dispatched via the Notification Service using pre-established connections to APNs, FCM, and Twilio.',
                    },
                    {
                      title: 'Escalation (T+2min)',
                      desc: 'If the physician has not acknowledged the CRITICAL alert within 2 minutes (no ACK message received), the system escalates. The on-call physician team receives the alert. The original physician receives a second notification marked "UNACKNOWLEDGED - ESCALATED."',
                    },
                    {
                      title: 'Second Escalation (T+5min)',
                      desc: 'If still unacknowledged after 5 minutes, the charge nurse and department supervisor are paged. The alert is marked "ESCALATION_LEVEL_2" in the audit log. This multi-tier escalation ensures no critical alert is ever lost, even if the primary physician is unavailable.',
                    },
                    {
                      title: 'Resolution',
                      desc: 'Clinician acknowledges the alert via dashboard or mobile app. Acknowledgment includes an action taken (e.g., "Patient assessed, vitals stable" or "Medication adjusted"). The alert lifecycle is closed and the full timeline is written to the audit log for compliance.',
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
                    <strong>Alert Fatigue: The Silent Killer</strong>
                    <br />
                    Studies show that clinicians experience <strong>85-99% false positive rates</strong> in hospital
                    monitoring systems, leading to "alarm fatigue" where real alerts are ignored. Our multi-layered
                    approach (static + trend + ML + CEP) combined with per-patient baselines and intelligent
                    suppression windows reduces false positives by 60-70% compared to static-threshold-only systems.
                    This is not just a technical optimization — it directly impacts patient safety.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PATIENT DASHBOARD ============ */}
          <section id="dashboard">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📱</span>
                  Patient Dashboard and Visualization
                </h2>
                <p>
                  The dashboard serves two distinct user types with different needs: patients who want simple
                  health trends, and clinicians who need multi-patient monitoring with drill-down capabilities.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dashboard Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Technology</th>
                        <th>Purpose</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frontend</td>
                        <td>React + D3.js</td>
                        <td>Time-series charts, real-time updates</td>
                        <td>D3 handles custom ECG waveform rendering that no charting library supports out of the box. React manages component state for multi-patient views.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Updates</td>
                        <td>WebSocket + Server-Sent Events</td>
                        <td>Live vital signs on clinician dashboard</td>
                        <td>WebSocket for bidirectional communication (alert acknowledgment). SSE for unidirectional streaming (vital signs display). SSE is simpler and auto-reconnects.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API Layer</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> + REST Gateway</td>
                        <td>Query InfluxDB, manage alerts</td>
                        <td>Internal services use gRPC for performance. REST gateway exposes a human-friendly API for the frontend and third-party integrations (EHR systems).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query Cache</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>Cache pre-aggregated dashboard data</td>
                        <td>A clinician monitoring 30 patients refreshes the dashboard every 5 seconds. Without caching, that is 30 InfluxDB queries x 200 clinicians = 6K queries/5sec. Redis caches 1-minute aggregates, reducing InfluxDB load by 95%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dashboard Views
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🏥',
                      title: 'Clinician Multi-Patient View',
                      desc: 'Grid of patient cards showing current vitals (heart rate, SpO2, BP, temperature) with color-coded status (green=normal, yellow=warning, red=critical). Clicking a card expands to show 24-hour trends. Sorted by alert severity so the sickest patients are always at the top.',
                    },
                    {
                      icon: '👤',
                      title: 'Patient Personal Dashboard',
                      desc: 'Single-patient view with daily, weekly, and monthly trend charts. Highlights personal bests and concerning patterns in plain language ("Your heart rate was elevated on Tuesday — consider discussing with your doctor"). Exportable PDF reports for doctor visits.',
                    },
                    {
                      icon: '📈',
                      title: 'ECG Waveform Viewer',
                      desc: 'Real-time ECG trace rendered at 25mm/s (standard clinical paper speed). Supports pinch-to-zoom for detail, caliper measurement tools for interval analysis (PR, QRS, QT intervals). Historical ECG strips are stored as compressed binary in S3 and streamed on demand.',
                    },
                    {
                      icon: '📊',
                      title: 'Population Health Analytics',
                      desc: 'Aggregate view across all patients in a practice or hospital. Distribution of vitals, alert frequency heatmaps, device compliance rates. Powered by Spark batch jobs running on the S3 cold archive. Results are pre-computed nightly and cached for fast dashboard rendering.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Query Pattern Optimization</strong>
                    <br />
                    The dashboard never queries raw data directly. All views use pre-aggregated data from InfluxDB
                    continuous queries. The "Last 24 hours" view uses 1-minute aggregates (1,440 data points instead
                    of 86,400). The "Last 30 days" view uses 1-hour aggregates (720 points instead of 2.6M). This
                    pre-aggregation pattern keeps dashboard response times under 200ms regardless of the time range.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HIPAA COMPLIANCE ============ */}
          <section id="privacy-compliance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Data Privacy and HIPAA Compliance
                </h2>
                <p>
                  Every piece of data in this system is Protected Health Information (PHI) under HIPAA.
                  Compliance is not a feature — it is a legal requirement. Violations carry penalties of
                  $100 to $50,000 per violation, up to $1.5 million per year per violation category.
                  This section covers how HIPAA requirements influence every architectural decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  HIPAA Technical Safeguards
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>HIPAA Requirement</th>
                        <th>Implementation</th>
                        <th>Component Affected</th>
                        <th>Performance Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encryption in Transit</td>
                        <td>TLS 1.3 on all connections (MQTT, gRPC, HTTPS, inter-service)</td>
                        <td>Every network hop</td>
                        <td>~5% CPU overhead, ~2ms additional latency per connection setup (amortized over persistent connections)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encryption at Rest</td>
                        <td>AES-256 for all data stores. Per-patient encryption keys managed by AWS KMS with automatic rotation every 90 days.</td>
                        <td><TechTooltip techId="influxdb">InfluxDB</TechTooltip>, <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, <TechTooltip techId="s3">S3</TechTooltip>, <TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>~10% disk I/O overhead for InfluxDB, negligible for S3 (server-side encryption)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Access Controls</td>
                        <td>Role-Based Access Control (RBAC). Roles: Patient, Physician, Nurse, Admin. Each role has specific data access permissions. OAuth 2.0 + OIDC for authentication.</td>
                        <td>API Gateway, Dashboard, Admin Panel</td>
                        <td>~1ms per request for JWT validation and permission check</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Trail</td>
                        <td>Every data access logged: who accessed what patient data, when, from where. Logs are immutable (append-only <TechTooltip techId="kafka">Kafka</TechTooltip> topic) and stored in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> for search.</td>
                        <td>All services via middleware</td>
                        <td>~2ms per request for async audit log write to Kafka</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Patient Consent</td>
                        <td>Granular consent management. Patients control: which data types are collected, who can view their data, data sharing with third parties, and right-to-deletion (GDPR crossover).</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> consent table, API Gateway enforcement</td>
                        <td>~3ms per request for consent check (cached in Redis with 60s TTL)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Minimum Necessary</td>
                        <td>APIs return only the data fields the requesting role is authorized to see. A nurse may see vital signs but not psychiatric notes. Field-level filtering at the API Gateway.</td>
                        <td>API Gateway, gRPC interceptors</td>
                        <td>Negligible (compile-time field masking via protobuf field masks)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Consent Management Flow
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'Patient Onboarding',
                      desc: 'Patient creates account, reviews data collection policies, and grants granular consent. Consent records are stored in PostgreSQL with version history. Each consent change creates a new immutable record (append-only, previous versions are never modified).',
                    },
                    {
                      title: 'Consent Enforcement at Ingestion',
                      desc: 'When a device publishes data, the MQTT-Kafka bridge checks the patient\'s consent status in Redis (cached from PostgreSQL). If the patient has revoked consent for a specific data type (e.g., glucose monitoring), the data is dropped before it enters Kafka. This ensures no unauthorized data is ever stored.',
                    },
                    {
                      title: 'Consent Enforcement at Query Time',
                      desc: 'When a clinician queries patient data, the API Gateway checks (1) the clinician has an active care relationship with the patient, (2) the patient has consented to data sharing with this clinician, and (3) the requested data types are within the consent scope. Any violation returns HTTP 403 with an audit log entry.',
                    },
                    {
                      title: 'Right to Deletion',
                      desc: 'Patients can request deletion of their data. The system marks all data for the patient as "pending deletion" immediately (soft delete). A background job purges data from InfluxDB, S3, Elasticsearch, and Redis within 30 days. Audit logs and anonymized aggregate data are retained (permitted under HIPAA for treatment operations).',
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
                    <strong>Business Associate Agreements (BAAs)</strong>
                    <br />
                    HIPAA requires a signed BAA with every third-party service that handles PHI. This means
                    AWS (for S3, KMS, etc.), the MQTT broker vendor, the SMS provider (Twilio), and any monitoring
                    tool (<TechTooltip techId="grafana">Grafana</TechTooltip> Cloud). A common mistake is using
                    a cloud service that does not offer a BAA — this alone can trigger a HIPAA violation. AWS,
                    GCP, and Azure all offer BAAs. Many SaaS monitoring tools do not.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EDGE COMPUTING ============ */}
          <section id="edge-computing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Edge Computing and Offline Support
                </h2>
                <p>
                  Health monitoring cannot depend on perfect internet connectivity. Patients travel, live in
                  rural areas, or are in hospital zones with poor WiFi. The edge computing layer ensures
                  that critical functionality continues when the cloud is unreachable.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Edge Architecture Tiers
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Tier</th>
                        <th>Hardware</th>
                        <th>Capabilities</th>
                        <th>Offline Duration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 0: On-Device</td>
                        <td>Wearable MCU (ARM Cortex-M4)</td>
                        <td>Basic threshold alerts only. Heart rate extreme boundaries. Buffer last 5 minutes of readings in flash memory.</td>
                        <td>Indefinite (limited by battery)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 1: BLE Gateway</td>
                        <td>Smartphone or Raspberry Pi hub</td>
                        <td>Full threshold rules, simple trend detection, local alert with sound/vibration, SQLite buffer for 24 hours of data, store-and-forward to cloud.</td>
                        <td>24 hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 2: Hospital Edge Server</td>
                        <td>On-premise server (8-core, 32GB RAM)</td>
                        <td>Full Flink pipeline running locally. ML anomaly detection. Local InfluxDB for 7 days of data. Can operate the entire platform locally during cloud outage.</td>
                        <td>7 days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 3: Cloud</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster</td>
                        <td>Full platform. Long-term storage. Cross-institution analytics. ML model training. Population health insights.</td>
                        <td>N/A (primary)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Store-and-Forward Sync Protocol
                </h3>
                <p>
                  When the gateway detects cloud connectivity loss (MQTT keepalive timeout, typically 30 seconds),
                  it switches to offline mode:
                </p>
                <div className="step-flow">
                  {[
                    {
                      title: 'Offline Detection',
                      desc: 'MQTT keepalive fails. Gateway switches to local-only mode. All incoming sensor data is written to a local SQLite database with a sequence number. The local alert engine continues evaluating rules and triggering local notifications (sound, vibration, on-screen alert).',
                    },
                    {
                      title: 'Buffer Management',
                      desc: 'SQLite buffer has a 24-hour capacity (approximately 500MB for a typical device mix). If the buffer fills, the oldest non-critical data is dropped (temperature readings first, heart rate last). Critical data and alerts are never dropped — they use a reserved 20% of buffer space.',
                    },
                    {
                      title: 'Connectivity Restored',
                      desc: 'MQTT reconnects with clean_session=false. The gateway begins syncing buffered data to the cloud in chronological order. Data is sent in compressed batches (gzip, ~10:1 compression on repeated vital signs). Each batch receives an ACK from the MQTT broker before the next is sent.',
                    },
                    {
                      title: 'Cloud Reconciliation',
                      desc: 'The cloud ingestion pipeline receives late-arriving data with original timestamps. Flink\'s watermark mechanism handles out-of-order data gracefully. InfluxDB accepts writes with past timestamps. The alert engine re-evaluates rules on the late data but suppresses alerts that are no longer clinically relevant (e.g., a heart rate spike from 6 hours ago that has since normalized).',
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
                  Device Fleet Management
                </h3>
                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '📋',
                      title: 'Device Registry',
                      desc: 'Central database (PostgreSQL) tracking every device: serial number, model, firmware version, assigned patient, certificate status, last seen timestamp, battery level. Supports querying like "find all devices with firmware < 2.3 assigned to patients in cardiology department."',
                    },
                    {
                      icon: '🔄',
                      title: 'OTA Firmware Updates',
                      desc: 'Staged rollout: 1% canary, 10% early adopters, 100% general availability. Each stage runs for 24 hours with automatic rollback if crash rate exceeds 0.1%. Updates are downloaded in background over WiFi only (never cellular, to avoid data charges). Applied during charging to prevent battery death mid-update.',
                    },
                    {
                      icon: '❤️',
                      title: 'Device Health Monitoring',
                      desc: 'Prometheus collects device metrics: battery drain rate, BLE signal strength, sensor calibration drift, connection drop frequency. Grafana dashboards alert the operations team when a device batch shows anomalous behavior (e.g., battery draining 2x faster after firmware update).',
                    },
                    {
                      icon: '🔐',
                      title: 'Certificate Lifecycle',
                      desc: 'X.509 certificates have a 2-year validity. 90 days before expiry, the platform initiates certificate renewal via the device management MQTT topic. The device generates a new CSR, the platform signs it, and the new certificate is deployed. Revoked devices (stolen, decommissioned) are added to a CRL checked at every MQTT connection.',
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
                    <strong>Why Edge Computing is Non-Negotiable</strong>
                    <br />
                    In 2022, a major cloud outage (AWS us-east-1) lasted 7 hours. For a health monitoring platform
                    with no edge capability, this means 7 hours of no alerts for millions of patients. With edge
                    computing, the BLE gateway continues alerting locally, the hospital edge server runs the full
                    pipeline, and when cloud connectivity returns, all data syncs seamlessly. The edge is not a
                    nice-to-have — it is a patient safety requirement.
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
                  The platform exposes both REST APIs (for dashboard and third-party integrations) and{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> APIs (for internal service communication
                  and high-performance clients). All endpoints require OAuth 2.0 bearer tokens and enforce
                  RBAC permissions.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 16 }}>
                  Core REST Endpoints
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
                        <td><code>/api/v1/patients/:id/vitals</code></td>
                        <td>Query vital signs with time range and metric filters</td>
                        <td>Returns pre-aggregated data from InfluxDB. Supports resolution parameter (1min, 1hr, 1day) to control data density. Cursor-based pagination for large time ranges.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/patients/:id/vitals/latest</code></td>
                        <td>Get most recent reading for each vital sign</td>
                        <td>Served from Redis cache (sub-millisecond). Updated by the Flink pipeline on every new reading. Used by real-time dashboard tiles.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/patients/:id/alerts</code></td>
                        <td>List alerts with status filter (active, acknowledged, resolved)</td>
                        <td>Sorted by severity then timestamp. Includes full alert lifecycle (trigger time, escalation times, acknowledgment). Paginated.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/alerts/:id/acknowledge</code></td>
                        <td>Acknowledge a critical alert</td>
                        <td>Requires clinician role. Body includes action_taken (free text). Stops escalation timer. Creates audit log entry. Idempotent — acknowledging twice is a no-op.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/devices</code></td>
                        <td>Register a new device to a patient</td>
                        <td>Generates device certificate, creates registry entry, configures alert rules based on patient profile. Requires admin or physician role.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/patients/:id/alert-rules</code></td>
                        <td>Update patient-specific alert thresholds</td>
                        <td>Physicians customize thresholds per patient. Changes propagate to Flink and edge gateways within 30 seconds via Kafka configuration topic.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/patients/:id/consent</code></td>
                        <td>Get patient consent status</td>
                        <td>Returns granular consent for each data type and sharing scope. Used by the UI to show/hide consent toggles.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Vitals Query Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "patient_id": "P-2024-00142",
  "time_range": {
    "start": "2026-02-16T08:00:00Z",
    "end": "2026-02-16T14:00:00Z"
  },
  "resolution": "1min",
  "vitals": [
    {
      "metric": "heart_rate",
      "unit": "bpm",
      "data_points": [
        {
          "timestamp": "2026-02-16T08:00:00Z",
          "min": 68, "max": 75, "mean": 71.2, "stddev": 2.1
        },
        {
          "timestamp": "2026-02-16T08:01:00Z",
          "min": 70, "max": 78, "mean": 73.5, "stddev": 2.4
        }
      ],
      "alert_threshold": { "lower": 50, "upper": 120 }
    },
    {
      "metric": "spo2",
      "unit": "%",
      "data_points": [
        {
          "timestamp": "2026-02-16T08:00:00Z",
          "min": 96, "max": 99, "mean": 97.8, "stddev": 0.8
        }
      ],
      "alert_threshold": { "lower": 90, "upper": null }
    }
  ],
  "active_alerts": 0,
  "device_status": {
    "device_id": "D-WATCH-8832",
    "battery_pct": 72,
    "signal_strength": "strong",
    "last_seen": "2026-02-16T13:59:58Z"
  },
  "next_cursor": "eyJ0cyI6IjIwMjYtMDItMTZUMTQ6MDA6MDBaIn0=",
  "has_more": true
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Pre-Aggregated Data in API Responses</strong>
                    <br />
                    The API returns min, max, mean, and stddev per time bucket — not individual readings.
                    A 6-hour view at 1-minute resolution returns 360 data points instead of 21,600 raw readings.
                    This reduces payload size by 60x, chart rendering time by 10x, and InfluxDB query load by 60x.
                    If a clinician needs raw data (e.g., to examine an ECG waveform), they use the dedicated
                    raw data endpoint which streams data via Server-Sent Events.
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
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if device count doubled overnight?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MQTT Broker Connection Limit</td>
                        <td>Each broker handles ~50K persistent connections. Rapid device fleet growth exceeds cluster capacity.</td>
                        <td>Horizontal scaling with shared subscription groups. DNS-based load balancing across broker instances. Pre-provision 2x expected capacity.</td>
                        <td>New devices cannot connect. Existing connections may be dropped to free resources. Patients lose monitoring.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag on Alert Topic</td>
                        <td>Alert engine consumers cannot keep up during traffic spikes (e.g., morning wakeup surge when all devices resume reporting)</td>
                        <td>Increase partition count. Auto-scale Flink task managers. Separate critical-metric partitions with dedicated consumer capacity. <TechTooltip techId="kafka">Kafka</TechTooltip> retains messages for 7 days — no data loss.</td>
                        <td>Alert latency exceeds 10-second SLA. Critical alerts arrive late. Clinical harm risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InfluxDB Write Throughput</td>
                        <td>5M writes/sec sustained exceeds single-cluster capacity during peak hours</td>
                        <td>Write batching (accumulate 1000 points, flush every 100ms). Shard by patient_id hash. Use write-ahead log for durability during bursts. <TechTooltip techId="influxdb">InfluxDB</TechTooltip> Enterprise clustering across 10+ nodes.</td>
                        <td>Write failures cause data loss (unless Kafka retains). Dashboard shows stale data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Exhaustion</td>
                        <td>Alert state + query cache + latest readings for 10M devices exceeds cluster memory</td>
                        <td>TTL-based eviction (latest readings: 60s TTL, query cache: 300s TTL). Alert state never evicted (critical). <TechTooltip techId="redis">Redis</TechTooltip> cluster with 20 nodes (64GB each = 1.28TB total).</td>
                        <td>Cache misses fall through to InfluxDB, increasing query latency from 1ms to 50ms. Dashboard feels sluggish.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink Checkpoint Backpressure</td>
                        <td>Flink checkpoints (for exactly-once semantics) cause periodic latency spikes when state is large</td>
                        <td>Incremental checkpointing (only changed state). Checkpoint to S3 (fast, reliable). Reduce state size by expiring patient windows after inactivity. Unaligned checkpoints to avoid blocking data processing.</td>
                        <td>Processing latency doubles during checkpoints (every 60 seconds). Alert SLA violated intermittently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge Gateway Sync Storm</td>
                        <td>After a cloud outage, 500K gateways all try to sync buffered data simultaneously</td>
                        <td>Exponential backoff with jitter on reconnection. Server-side admission control (accept reconnections at 10K/minute rate). Priority queue for gateways with pending critical alerts.</td>
                        <td>MQTT broker overwhelmed by reconnection thundering herd. Kafka overwhelmed by burst writes. Cascading failure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is the reconnection thundering herd after a cloud outage. Here is
                    how I would mitigate it..." This instantly signals senior-level thinking and healthcare domain awareness.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>InfluxDB over PostgreSQL for time-series</td>
                        <td>100x better write throughput, built-in downsampling, 10:1 compression, time-optimized queries</td>
                        <td>No JOINs, no ACID transactions, limited query flexibility</td>
                        <td>Health data access patterns are always "metric X for patient Y over time range Z." We never need JOINs on time-series data. The access pattern perfectly fits a TSDB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MQTT QoS 0 for ECG data</td>
                        <td>10x throughput (no ACK overhead), lower battery consumption on device</td>
                        <td>Occasional dropped ECG samples (estimated 0.01% loss rate)</td>
                        <td>ECG analysis uses waveform patterns across thousands of samples. Missing 1 in 10,000 has zero clinical impact. The bandwidth and battery savings are significant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-patient encryption keys</td>
                        <td>Patient data isolation (compromising one key exposes only one patient), granular access revocation</td>
                        <td>Key management complexity, slight performance overhead for key lookup on every operation</td>
                        <td>HIPAA breach notification is per-patient. With a single key, a breach affects all patients (potentially millions of notifications). Per-patient keys limit blast radius.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggressive downsampling after 7 days</td>
                        <td>150x storage cost reduction, faster long-range queries</td>
                        <td>Cannot examine raw second-by-second data for events older than 7 days</td>
                        <td>Clinical decisions about past events are always made within 48 hours. Raw Parquet in S3 Glacier is available for forensic analysis if needed (6-12 hour retrieval time, acceptable for non-urgent investigation).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edge alerting with simple rules only</td>
                        <td>Works offline, zero cloud dependency for life-critical basic alerts</td>
                        <td>Cannot run ML anomaly detection on edge (too compute-intensive for gateway hardware)</td>
                        <td>Basic threshold alerts (heart rate extremes, SpO2 drops) catch 80% of critical events. The remaining 20% require cloud-based ML. This 80/20 split provides a strong safety net with minimal edge complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flink over Spark for stream processing</td>
                        <td>True per-event processing, sub-second latency, native CEP support</td>
                        <td>Smaller ecosystem, fewer pre-built connectors, steeper learning curve</td>
                        <td>The 10-second alert SLA is non-negotiable. Spark micro-batching adds 1-5 seconds of latency per stage. Flink processes events in under 10ms. The SLA forces the choice.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>CAP Theorem in Healthcare IoT</strong>
                    <br />
                    The alert engine is a <strong>CP subsystem</strong> (Consistency + Partition Tolerance). During a
                    network partition between Flink and the notification service, the system queues alerts and retries
                    until delivery is confirmed. It will NOT silently drop alerts for availability. A delayed alert
                    is better than a lost alert.
                    <br /><br />
                    The dashboard and historical queries are an <strong>AP subsystem</strong> (Availability + Partition
                    Tolerance). During a partition, the dashboard serves cached data with a "Data may be delayed"
                    banner. Stale vital signs on a dashboard are acceptable. A crashed dashboard is not.
                    <br /><br />
                    This dual approach — CP for alerts, AP for dashboards — is a deliberate design decision that
                    maps directly to the clinical criticality of each use case.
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
                  <li><span>1.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters 11-12 on stream processing and the future of data systems</li>
                  <li><span>2.</span>"MQTT Essentials" by HiveMQ — Comprehensive guide to MQTT protocol, QoS levels, and IoT patterns</li>
                  <li><span>3.</span>"Stream Processing with Apache Flink" by Fabian Hueske and Vasiliki Kalavri (O'Reilly) — CEP, windowing, and exactly-once semantics</li>
                  <li><span>4.</span>"HIPAA Security Rule Technical Safeguards" — U.S. Department of Health and Human Services</li>
                  <li><span>5.</span>"Time Series Databases: New Ways to Store and Access Data" by Ted Dunning and Ellen Friedman (O'Reilly)</li>
                  <li><span>6.</span>"Edge Computing for IoT: A Survey" — IEEE Internet of Things Journal, 2023</li>
                  <li><span>7.</span>"Alarm Fatigue: A Patient Safety Concern" — AACN Advanced Critical Care, clinical impact of false positive alerts</li>
                  <li><span>8.</span>"Apple Health Platform Architecture" — WWDC sessions on HealthKit data pipeline and privacy design</li>
                  <li><span>9.</span>"Building Event-Driven Microservices" by Adam Bellemare (O'Reilly) — Kafka-centric architecture patterns</li>
                  <li><span>10.</span>"InfluxDB Documentation: Schema Design Best Practices" — Tag vs. field decisions for time-series data modeling</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Apache Kafka', icon: '📨' },
                    { id: 'flink', name: 'Apache Flink', icon: '⚡' },
                    { id: 'influxdb', name: 'InfluxDB', icon: '📊' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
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

export default IoTHealthMonitoring;
