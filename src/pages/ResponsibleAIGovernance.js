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
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'model-cards', label: 'Model Cards & Documentation' },
  { id: 'bias-auditing', label: 'Bias Auditing & Fairness' },
  { id: 'compliance', label: 'Compliance Framework' },
  { id: 'approval-workflow', label: 'Approval Workflow' },
  { id: 'audit-trail', label: 'Audit Trail & Lineage' },
  { id: 'incident-response', label: 'Incident Response' },
  { id: 'monitoring', label: 'Monitoring & Observability' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ResponsibleAIGovernance() {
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
            <h1 className="problem-detail__title">Design a Responsible AI Governance System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #81</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Google, Microsoft, IBM, Anthropic, Meta</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Security</span>
              <span className="tag tag--caching">Testing</span>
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
                    <span className="summary-box__item-value">Design a platform that governs the full lifecycle of AI models from development through deployment, ensuring fairness, compliance, and accountability</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K+ models in production, 500+ data scientists, 50+ regulatory jurisdictions, millions of audit events per day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Bias detection at scale, multi-jurisdiction compliance, real-time model monitoring, automated incident response</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">MLflow, Kafka, PostgreSQL, Elasticsearch, Redis, Kubernetes, Prometheus, Grafana</span>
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
                  As artificial intelligence systems increasingly make decisions that affect human lives — from loan
                  approvals and hiring decisions to medical diagnoses and criminal sentencing — the need for robust
                  governance frameworks has become a critical engineering challenge, not merely a policy exercise.
                  A Responsible AI Governance System ensures that every model deployed in production meets defined
                  standards for fairness, transparency, safety, and regulatory compliance.
                </p>
                <p>
                  The scale of this problem is staggering. Large enterprises like Google, Microsoft, and Meta operate
                  <strong> tens of thousands of ML models</strong> simultaneously. Each model must be tracked through
                  its entire lifecycle: training data provenance, bias auditing, risk assessment, approval workflows,
                  deployment gating, continuous monitoring, and incident response. Without a centralized governance
                  system, organizations face regulatory fines (up to 6% of global revenue under the EU AI Act),
                  reputational damage, and real-world harm to individuals.
                </p>
                <p>
                  This system design problem tests your ability to build infrastructure that enforces accountability
                  at scale. It combines elements of ML pipeline design, event-driven architecture, compliance
                  automation, and observability — making it a favorite at companies deeply invested in AI safety.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is not about building an ML model. It is about building the infrastructure that
                    governs ML models. Think of it as the "CI/CD for responsible AI" — a system that enforces
                    quality gates, compliance checks, and audit trails before any model reaches production.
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
                  Designing an AI governance system requires thinking beyond traditional software systems. We must
                  reason about <strong>regulatory constraints as first-class requirements</strong>, treat model
                  metadata as a critical data plane, and build enforcement mechanisms that cannot be bypassed.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Governance Lifecycle
                </h3>
                <p>
                  Every AI model passes through a lifecycle with governance checkpoints. Before designing any
                  infrastructure, we must map this lifecycle:
                </p>
                <ul className="inline-list">
                  <li><strong>Development Phase:</strong> Data collection, feature engineering, model training. Governance concern: data provenance and consent tracking.</li>
                  <li><strong>Evaluation Phase:</strong> Bias auditing, fairness testing, performance benchmarking. Governance concern: ensuring metrics meet thresholds before progression.</li>
                  <li><strong>Review Phase:</strong> Risk classification, human review, compliance verification. Governance concern: appropriate oversight based on model risk tier.</li>
                  <li><strong>Deployment Phase:</strong> Staged rollout, canary analysis, A/B testing. Governance concern: deployment gates that block non-compliant models.</li>
                  <li><strong>Production Phase:</strong> Continuous monitoring, drift detection, incident response. Governance concern: automated alerting and model recall capabilities.</li>
                </ul>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you start by mapping the governance lifecycle instead of jumping to technology choices,
                    you demonstrate that you understand the domain. AI governance is fundamentally about
                    process enforcement through technology, not technology for its own sake.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all governance tasks are equally complex. We rank them to allocate design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bias Detection at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must evaluate fairness across dozens of demographic slices for thousands of models. Metrics like equalized odds require access to sensitive attributes and careful statistical analysis. Results must be legally defensible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Jurisdiction Compliance</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>EU AI Act, NIST AI RMF, ISO 42001, sector-specific regulations (ECOA for lending, EEOC for hiring). Rules conflict across jurisdictions. Must map each model to applicable regulations dynamically.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Trail Integrity</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Every decision, approval, and metric evaluation must be immutably logged. Auditors must be able to reconstruct the exact state of any model at any point in time. Tamper-proof logging at millions of events per day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Card Generation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Automated extraction of model metadata, training details, performance metrics, and limitations. Must be versioned and kept in sync with model artifacts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Approval Workflows</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Dynamic routing of review requests based on risk tier. Escalation policies, timeout handling, conflict-of-interest detection. Similar to existing workflow engines but with AI-specific requirements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Incident Response</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Rapid model rollback, stakeholder notification, root cause analysis. Time-sensitive — a biased model in production causes ongoing harm every second it runs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers shape the architecture. A governance system for a large enterprise must handle:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10K+ models in production</strong> — Each with metadata, model cards, audit histories, and
                    monitoring configurations. A single <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> instance
                    can handle this model registry, but audit logs at this scale need
                    a dedicated store.
                  </li>
                  <li>
                    <strong>5M+ audit events per day</strong> — Every model prediction in high-risk categories must be
                    logged with input features, output decisions, and confidence scores. This is a write-heavy
                    append-only workload ideal for <TechTooltip techId="kafka">Kafka</TechTooltip> with downstream
                    indexing in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip>.
                  </li>
                  <li>
                    <strong>500+ concurrent data scientists</strong> — Submitting models for review, running bias audits,
                    generating model cards. The API layer must handle bursts during end-of-sprint submission deadlines.
                  </li>
                  <li>
                    <strong>50+ regulatory jurisdictions</strong> — Each with different requirements. The compliance
                    engine must evaluate models against a dynamic rule set that changes as regulations evolve.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Governance Paradox</strong>
                    The governance system must not become a bottleneck that slows down AI development. If
                    compliance checks take days, teams will find workarounds. The system must be fast enough
                    (minutes, not days) that following the governed path is easier than bypassing it. This is
                    a critical design constraint that drives automation at every stage.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design the Enforcement Model
                </h3>
                <p>
                  The governance system must be <strong>a hard gate, not a soft suggestion</strong>. This means:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Model Registry as Source of Truth',
                      desc: 'No model can be deployed without being registered. The registry stores all metadata, model cards, and approval status. Deployment pipelines query the registry before proceeding.',
                    },
                    {
                      title: 'Policy-as-Code',
                      desc: 'Compliance rules are encoded as executable policies (OPA/Rego), not documents. Policies are versioned, tested, and deployed like code. This ensures consistent enforcement and auditability.',
                    },
                    {
                      title: 'Immutable Audit Log',
                      desc: 'Every state transition, approval, rejection, and metric evaluation is logged to an append-only store. Logs cannot be modified or deleted, even by administrators.',
                    },
                    {
                      title: 'Automated Bias Testing Pipeline',
                      desc: 'Bias audits run automatically on model submission. Results are attached to the model record. Failing thresholds blocks progression to the next stage.',
                    },
                    {
                      title: 'Continuous Post-Deployment Monitoring',
                      desc: 'Production models are continuously evaluated for drift, performance degradation, and fairness violations. Automated alerts trigger incident response workflows.',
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
                    Many candidates design the governance system as an optional advisory layer. In practice,
                    governance must be integrated into the deployment pipeline as a mandatory gate. If a model
                    can reach production without passing through governance, the system has failed.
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
                  The requirements for an AI governance system are shaped by both technical needs and regulatory
                  obligations. Unlike most system design problems, <strong>regulatory compliance is a hard
                  functional requirement</strong>, not a nice-to-have.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Central model registry with versioned metadata and model cards</li>
                      <li>Automated bias auditing across demographic groups with configurable fairness metrics</li>
                      <li>Multi-jurisdiction compliance engine (EU AI Act, NIST AI RMF, ISO 42001)</li>
                      <li>Risk-tiered approval workflows with role-based review boards</li>
                      <li>Complete data lineage tracking from training data to production predictions</li>
                      <li>Immutable audit trail for all governance decisions and state transitions</li>
                      <li>Automated model card generation with version history</li>
                      <li>Incident response system with model recall and rollback capabilities</li>
                      <li>Real-time fairness monitoring for production models</li>
                      <li>Policy-as-code engine for automated compliance verification</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.99% uptime — governance cannot be a single point of failure)</li>
                      <li>Bias audit completion within 15 minutes for standard models</li>
                      <li>Compliance check latency under 30 seconds per model</li>
                      <li>Audit log query response under 5 seconds for any time range</li>
                      <li>Support for 10K+ registered models with full history</li>
                      <li>Tamper-proof audit logs with cryptographic integrity verification</li>
                      <li>Model recall execution within 5 minutes of incident declaration</li>
                      <li>Multi-region deployment for data residency compliance</li>
                      <li>Role-based access control with principle of least privilege</li>
                      <li>API-first design for integration with existing ML platforms</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Shape the Architecture</strong>
                    <br />
                    <strong>{"\"Tamper-proof audit logs\""}</strong> — This requirement eliminates any mutable database as
                    the primary audit store. We need append-only storage with cryptographic chaining (similar
                    to blockchain concepts but without the distributed consensus overhead). This drives us toward
                    an event-sourced architecture with <TechTooltip techId="kafka">Kafka</TechTooltip> as the immutable log.
                    <br /><br />
                    <strong>{"\"Bias audit within 15 minutes\""}</strong> — A full fairness evaluation across 20+ demographic
                    slices with multiple metrics (demographic parity, equalized odds, disparate impact) on a
                    large dataset requires significant compute. This pushes us toward distributed evaluation jobs
                    on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with auto-scaling.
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
                  Back-of-envelope calculations help us size the infrastructure. The governance system is
                  metadata-heavy but not data-heavy compared to the models themselves.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12 }}>
                  Model Registry Storage
                </h3>
                <div className="code-block" style={{ marginTop: 8 }}>
                  <div className="code-block__header">Capacity Math</div>
                  <pre className="code-block__content">
{`Models in registry:           10,000 active, 50,000 total (with history)
Metadata per model:           ~50 KB (model card, config, metrics, lineage)
Total registry storage:       50,000 x 50 KB = 2.5 GB
Model artifacts (references): Stored externally in S3/GCS, only URIs in registry

Verdict: PostgreSQL handles this easily on a single primary + replicas.`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12 }}>
                  Audit Event Volume
                </h3>
                <div className="code-block" style={{ marginTop: 8 }}>
                  <div className="code-block__header">Audit Log Sizing</div>
                  <pre className="code-block__content">
{`Governance events per day:    ~500K (approvals, reviews, status changes)
Prediction audit logs per day: ~5M (high-risk model predictions)
Average event size:            ~2 KB (structured JSON with context)
Daily audit storage:           5.5M x 2 KB = 11 GB/day
Monthly:                       ~330 GB/month
Yearly:                        ~4 TB/year (with 7-year retention = 28 TB)

Write QPS:                     5.5M / 86,400 = ~64 events/sec average
Peak write QPS:                ~300 events/sec (business hours burst)

Verdict: Kafka handles ingestion. Elasticsearch for search/queries.
         S3 for long-term archival with lifecycle policies.`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12 }}>
                  Bias Audit Compute
                </h3>
                <div className="code-block" style={{ marginTop: 8 }}>
                  <div className="code-block__header">Fairness Evaluation Sizing</div>
                  <pre className="code-block__content">
{`Models submitted per day:      ~50 (new versions + new models)
Bias audits per model:         1 full audit per submission
Average evaluation dataset:    100K samples
Demographic slices per audit:  20 (age, gender, race, etc.)
Metrics per slice:             5 (demographic parity, equalized odds,
                               disparate impact, calibration, predictive parity)
Total metric computations:     50 x 20 x 5 = 5,000/day

Compute per audit:             ~10 min on 4 vCPUs
Daily compute:                 50 x 10 min = 500 CPU-minutes = ~8.3 CPU-hours

Verdict: A Kubernetes cluster with 10 worker nodes handles this
         with room for burst capacity during deadline periods.`}
                  </pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scale Insight</strong>
                    Unlike systems like Instagram where the primary challenge is data volume, the governance
                    system challenge is <strong>data integrity and query complexity</strong>. We need to answer
                    questions like: "Show me every model that was approved by reviewer X and later had a
                    fairness violation" — which requires rich indexing, not raw throughput.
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
                  The AI Governance System follows an event-driven microservices architecture with a central
                  model registry as the source of truth. The pipeline enforces a strict stage-gate model: no
                  model progresses to the next stage without passing all checks at the current stage.
                </p>

                {/* Architecture SVG Diagram */}
                <div className="architecture-diagram" style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: '#0f172a', borderRadius: 12, padding: 16 }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">
                      Responsible AI Governance System - Architecture Overview
                    </text>

                    {/* Pipeline Flow Boxes */}
                    {/* Model Development */}
                    <rect x="30" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="95" y="82" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Model</text>
                    <text x="95" y="97" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Development</text>

                    {/* Arrow */}
                    <line x1="160" y1="85" x2="185" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Risk Assessment */}
                    <rect x="185" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#f59e0b" strokeWidth="2" />
                    <text x="250" y="82" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Risk</text>
                    <text x="250" y="97" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="600">Assessment</text>

                    {/* Arrow */}
                    <line x1="315" y1="85" x2="340" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Bias Audit */}
                    <rect x="340" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#ef4444" strokeWidth="2" />
                    <text x="405" y="82" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Bias</text>
                    <text x="405" y="97" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Audit</text>

                    {/* Arrow */}
                    <line x1="470" y1="85" x2="495" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Compliance Check */}
                    <rect x="495" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="560" y="82" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Compliance</text>
                    <text x="560" y="97" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Check</text>

                    {/* Arrow */}
                    <line x1="625" y1="85" x2="650" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Approval Workflow */}
                    <rect x="650" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#10b981" strokeWidth="2" />
                    <text x="715" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Approval</text>
                    <text x="715" y="97" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Workflow</text>

                    {/* Arrow */}
                    <line x1="780" y1="85" x2="805" y2="85" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Deployment Gate */}
                    <rect x="805" y="60" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#06b6d4" strokeWidth="2" />
                    <text x="870" y="82" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Deployment</text>
                    <text x="870" y="97" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Gate</text>

                    {/* Arrow down from Deployment Gate to Monitoring */}
                    <line x1="870" y1="110" x2="870" y2="140" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Monitoring */}
                    <rect x="805" y="140" width="130" height="50" rx="8" fill="#1e3a5f" stroke="#f43f5e" strokeWidth="2" />
                    <text x="870" y="162" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="600">Production</text>
                    <text x="870" y="177" textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="600">Monitoring</text>

                    {/* Central Services Layer */}
                    <text x="550" y="155" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">
                      Supporting Services
                    </text>

                    {/* Model Registry */}
                    <rect x="50" y="175" width="200" height="80" rx="8" fill="#172554" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="150" y="200" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="700">Model Registry</text>
                    <text x="150" y="218" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL + MLflow</text>
                    <text x="150" y="233" textAnchor="middle" fill="#94a3b8" fontSize="9">Metadata, Cards, Versions</text>
                    <text x="150" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">Artifact References (S3)</text>

                    {/* Model Card Generator */}
                    <rect x="280" y="175" width="200" height="80" rx="8" fill="#172554" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="380" y="200" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">Model Card Generator</text>
                    <text x="380" y="218" textAnchor="middle" fill="#94a3b8" fontSize="9">Automated Documentation</text>
                    <text x="380" y="233" textAnchor="middle" fill="#94a3b8" fontSize="9">Performance Summaries</text>
                    <text x="380" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">Limitation Disclosures</text>

                    {/* Fairness Engine */}
                    <rect x="510" y="175" width="200" height="80" rx="8" fill="#172554" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="610" y="200" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="700">Fairness Engine</text>
                    <text x="610" y="218" textAnchor="middle" fill="#94a3b8" fontSize="9">Bias Metrics Computation</text>
                    <text x="610" y="233" textAnchor="middle" fill="#94a3b8" fontSize="9">Threshold Evaluation</text>
                    <text x="610" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">Distributed on K8s</text>

                    {/* Compliance Engine */}
                    <rect x="740" y="175" width="200" height="80" rx="8" fill="#172554" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="840" y="200" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Compliance Engine</text>
                    <text x="840" y="218" textAnchor="middle" fill="#94a3b8" fontSize="9">Policy-as-Code (OPA/Rego)</text>
                    <text x="840" y="233" textAnchor="middle" fill="#94a3b8" fontSize="9">Regulation Mapping</text>
                    <text x="840" y="248" textAnchor="middle" fill="#94a3b8" fontSize="9">Checklist Automation</text>

                    {/* Event Bus */}
                    <rect x="50" y="285" width="890" height="40" rx="8" fill="#1a1a2e" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="6 3" />
                    <text x="550" y="310" textAnchor="middle" fill="#c084fc" fontSize="12" fontWeight="700">
                      Event Bus (Kafka) — All governance events published as immutable records
                    </text>

                    {/* Data Stores Layer */}
                    <text x="550" y="355" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">
                      Data Stores and Logging
                    </text>

                    {/* Audit Log */}
                    <rect x="50" y="370" width="170" height="75" rx="8" fill="#172554" stroke="#10b981" strokeWidth="1.5" />
                    <text x="135" y="395" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Audit Log Store</text>
                    <text x="135" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Append-only + Hash Chain</text>
                    <text x="135" y="428" textAnchor="middle" fill="#94a3b8" fontSize="9">Elasticsearch + S3 Archive</text>

                    {/* Decision Store */}
                    <rect x="240" y="370" width="170" height="75" rx="8" fill="#172554" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="325" y="395" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">Decision Store</text>
                    <text x="325" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Prediction Logging</text>
                    <text x="325" y="428" textAnchor="middle" fill="#94a3b8" fontSize="9">Input/Output Capture</text>

                    {/* Metrics Store */}
                    <rect x="430" y="370" width="170" height="75" rx="8" fill="#172554" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="515" y="395" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">Metrics Store</text>
                    <text x="515" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>
                    <text x="515" y="428" textAnchor="middle" fill="#94a3b8" fontSize="9">Fairness Time Series</text>

                    {/* Lineage Store */}
                    <rect x="620" y="370" width="170" height="75" rx="8" fill="#172554" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="705" y="395" textAnchor="middle" fill="#f472b6" fontSize="11" fontWeight="700">Lineage Graph</text>
                    <text x="705" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Data Provenance DAG</text>
                    <text x="705" y="428" textAnchor="middle" fill="#94a3b8" fontSize="9">MongoDB Document Store</text>

                    {/* Incident Tracker */}
                    <rect x="810" y="370" width="170" height="75" rx="8" fill="#172554" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="895" y="395" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Incident Tracker</text>
                    <text x="895" y="413" textAnchor="middle" fill="#94a3b8" fontSize="9">Response Orchestration</text>
                    <text x="895" y="428" textAnchor="middle" fill="#94a3b8" fontSize="9">Model Recall Engine</text>

                    {/* Connecting Lines from Pipeline to Services */}
                    <line x1="95" y1="110" x2="150" y2="175" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="405" y1="110" x2="610" y2="175" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="560" y1="110" x2="840" y2="175" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
                    <line x1="250" y1="110" x2="380" y2="175" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />

                    {/* Connecting Lines from Services to Event Bus */}
                    <line x1="150" y1="255" x2="150" y2="285" stroke="#334155" strokeWidth="1" />
                    <line x1="380" y1="255" x2="380" y2="285" stroke="#334155" strokeWidth="1" />
                    <line x1="610" y1="255" x2="610" y2="285" stroke="#334155" strokeWidth="1" />
                    <line x1="840" y1="255" x2="840" y2="285" stroke="#334155" strokeWidth="1" />

                    {/* Connecting Lines from Event Bus to Data Stores */}
                    <line x1="135" y1="325" x2="135" y2="370" stroke="#334155" strokeWidth="1" />
                    <line x1="325" y1="325" x2="325" y2="370" stroke="#334155" strokeWidth="1" />
                    <line x1="515" y1="325" x2="515" y2="370" stroke="#334155" strokeWidth="1" />
                    <line x1="705" y1="325" x2="705" y2="370" stroke="#334155" strokeWidth="1" />
                    <line x1="895" y1="325" x2="895" y2="370" stroke="#334155" strokeWidth="1" />

                    {/* Risk Tier Classification Legend */}
                    <rect x="50" y="475" width="430" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                    <text x="265" y="500" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
                      Risk Tier Classifications
                    </text>

                    {/* Tier 1 - Unacceptable */}
                    <rect x="70" y="515" width="390" height="35" rx="4" fill="#450a0a" stroke="#dc2626" strokeWidth="1" />
                    <text x="85" y="537" fill="#fca5a5" fontSize="10" fontWeight="700">TIER 1 — PROHIBITED</text>
                    <text x="260" y="537" fill="#94a3b8" fontSize="9">Social scoring, real-time biometric ID, manipulative AI</text>

                    {/* Tier 2 - High Risk */}
                    <rect x="70" y="558" width="390" height="35" rx="4" fill="#451a03" stroke="#f59e0b" strokeWidth="1" />
                    <text x="85" y="580" fill="#fbbf24" fontSize="10" fontWeight="700">TIER 2 — HIGH RISK</text>
                    <text x="255" y="580" fill="#94a3b8" fontSize="9">Credit decisions, hiring, medical diagnosis, law enforcement</text>

                    {/* Tier 3 - Limited Risk */}
                    <rect x="70" y="601" width="390" height="35" rx="4" fill="#052e16" stroke="#10b981" strokeWidth="1" />
                    <text x="85" y="623" fill="#6ee7b7" fontSize="10" fontWeight="700">TIER 3 — LIMITED RISK</text>
                    <text x="268" y="623" fill="#94a3b8" fontSize="9">Chatbots, content recommendation, spam detection</text>

                    {/* Tier 4 - Minimal Risk */}
                    <rect x="70" y="644" width="390" height="35" rx="4" fill="#0c1a2e" stroke="#3b82f6" strokeWidth="1" />
                    <text x="85" y="666" fill="#93c5fd" fontSize="10" fontWeight="700">TIER 4 — MINIMAL RISK</text>
                    <text x="260" y="666" fill="#94a3b8" fontSize="9">Video game AI, email filters, auto-complete</text>

                    {/* Incident Response SLAs */}
                    <rect x="510" y="475" width="470" height="230" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                    <text x="745" y="500" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
                      Incident Response SLAs
                    </text>

                    <rect x="530" y="515" width="430" height="28" rx="4" fill="#1e293b" />
                    <text x="545" y="534" fill="#94a3b8" fontSize="9" fontWeight="600">Severity</text>
                    <text x="660" y="534" fill="#94a3b8" fontSize="9" fontWeight="600">Acknowledge</text>
                    <text x="770" y="534" fill="#94a3b8" fontSize="9" fontWeight="600">Mitigate</text>
                    <text x="870" y="534" fill="#94a3b8" fontSize="9" fontWeight="600">Resolve</text>

                    <text x="545" y="564" fill="#fca5a5" fontSize="9" fontWeight="600">SEV-1 (Active Harm)</text>
                    <text x="675" y="564" fill="#e2e8f0" fontSize="9">5 min</text>
                    <text x="780" y="564" fill="#e2e8f0" fontSize="9">15 min</text>
                    <text x="880" y="564" fill="#e2e8f0" fontSize="9">4 hours</text>

                    <text x="545" y="588" fill="#fbbf24" fontSize="9" fontWeight="600">SEV-2 (Bias Detected)</text>
                    <text x="675" y="588" fill="#e2e8f0" fontSize="9">15 min</text>
                    <text x="780" y="588" fill="#e2e8f0" fontSize="9">1 hour</text>
                    <text x="880" y="588" fill="#e2e8f0" fontSize="9">24 hours</text>

                    <text x="545" y="612" fill="#6ee7b7" fontSize="9" fontWeight="600">SEV-3 (Drift Alert)</text>
                    <text x="675" y="612" fill="#e2e8f0" fontSize="9">1 hour</text>
                    <text x="780" y="612" fill="#e2e8f0" fontSize="9">4 hours</text>
                    <text x="880" y="612" fill="#e2e8f0" fontSize="9">72 hours</text>

                    <text x="545" y="636" fill="#93c5fd" fontSize="9" fontWeight="600">SEV-4 (Compliance Gap)</text>
                    <text x="675" y="636" fill="#e2e8f0" fontSize="9">4 hours</text>
                    <text x="780" y="636" fill="#e2e8f0" fontSize="9">24 hours</text>
                    <text x="880" y="636" fill="#e2e8f0" fontSize="9">1 week</text>

                    <text x="545" y="664" fill="#c4b5fd" fontSize="9" fontWeight="600">SEV-5 (Documentation)</text>
                    <text x="675" y="664" fill="#e2e8f0" fontSize="9">24 hours</text>
                    <text x="780" y="664" fill="#e2e8f0" fontSize="9">1 week</text>
                    <text x="880" y="664" fill="#e2e8f0" fontSize="9">30 days</text>

                    {/* Arrowhead Marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Architecture Key Insight</strong>
                    The event bus (<TechTooltip techId="kafka">Kafka</TechTooltip>) is the backbone of the system.
                    Every governance action — model registration, bias audit result, compliance check, approval
                    decision — is published as an immutable event. This enables: (1) tamper-proof audit trails,
                    (2) decoupled services that react to events, (3) replay capability for debugging and compliance audits.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL CARDS & DOCUMENTATION ============ */}
          <section id="model-cards">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📄</span>
                  Model Cards and Documentation
                </h2>
                <p>
                  Model cards are standardized documents that describe a machine learning model — its intended
                  use, training data, performance metrics, limitations, and ethical considerations. Inspired by
                  the seminal 2019 paper by Margaret Mitchell et al. at Google, model cards serve as the
                  {"\"nutrition label\""} for AI models. Our system automates their generation, versioning,
                  and enforcement.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Model Card Generation
                </h3>
                <p>
                  Manual model card creation is error-prone and inconsistent. Our system extracts metadata
                  automatically from the ML pipeline and enriches it with human-provided context:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Model Card Schema</div>
                  <pre className="code-block__content">
{`{
  "model_card_version": "2.1.0",
  "model_id": "credit-scoring-v3.2.1",
  "generated_at": "2026-01-15T10:30:00Z",
  "auto_generated_fields": {
    "model_type": "XGBoost Classifier",
    "framework": "scikit-learn 1.4.2",
    "training_dataset": {
      "name": "credit_bureau_2025_q4",
      "size": "12.4M records",
      "date_range": "2024-01-01 to 2025-12-31",
      "source_hash": "sha256:a3f8c2..."
    },
    "performance_metrics": {
      "accuracy": 0.923,
      "precision": 0.891,
      "recall": 0.847,
      "f1_score": 0.868,
      "auc_roc": 0.952
    },
    "fairness_metrics": {
      "demographic_parity_ratio": 0.87,
      "equalized_odds_ratio": 0.91,
      "disparate_impact_ratio": 0.85
    },
    "feature_importance_top10": [
      "debt_to_income_ratio",
      "credit_history_length",
      "payment_history_score"
    ]
  },
  "human_provided_fields": {
    "intended_use": "Consumer credit scoring for loan amounts < $50K",
    "out_of_scope_uses": [
      "Mortgage underwriting",
      "Employment screening"
    ],
    "known_limitations": [
      "Reduced accuracy for applicants with < 2 years credit history",
      "Not validated for international credit records"
    ],
    "ethical_considerations": "Model should not be sole decision maker. Human review required for denials.",
    "contact": "ml-credit-team@company.com"
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Version Tracking and Diffing
                </h3>
                <p>
                  Every model card is versioned in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with
                  full diff history. When a model is retrained or updated, the system generates a new model card
                  version and highlights changes from the previous version — similar to a Git diff for model
                  documentation.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Source</th>
                        <th>Update Trigger</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance Metrics</td>
                        <td>Evaluation pipeline output</td>
                        <td>Model retraining or evaluation dataset change</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fairness Metrics</td>
                        <td>Bias audit engine results</td>
                        <td>Bias audit completion or threshold update</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Summary</td>
                        <td>Data catalog integration</td>
                        <td>Dataset version change or schema modification</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Known Limitations</td>
                        <td>Human annotation via UI</td>
                        <td>Manual update by model owner or reviewer</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment History</td>
                        <td>Deployment pipeline events</td>
                        <td>Each deployment, rollback, or canary analysis</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  Model cards are stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> as JSONB
                  documents, enabling flexible schema evolution while maintaining query capabilities. The model
                  artifact itself (weights, binaries) is stored in <TechTooltip techId="s3">S3</TechTooltip> with
                  the registry holding only the reference URI and SHA-256 hash for integrity verification.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Integration with MLflow</strong>
                    The model registry is built on top of <TechTooltip techId="mlflow">MLflow</TechTooltip> Model
                    Registry, extended with governance-specific metadata. MLflow handles experiment tracking and
                    artifact management natively. Our governance layer adds the compliance metadata, approval
                    status, and audit trail that MLflow does not provide out of the box.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BIAS AUDITING & FAIRNESS ============ */}
          <section id="bias-auditing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Bias Auditing and Fairness Metrics
                </h2>
                <p>
                  The fairness engine is the most technically complex component of the governance system. It
                  evaluates models against multiple fairness criteria across demographic groups, producing a
                  comprehensive bias report that either approves the model for progression or blocks it with
                  specific remediation guidance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Fairness Metric Definitions and Thresholds
                </h3>
                <p>
                  There is no single definition of {"\"fairness\""} — different metrics capture different notions
                  of equity. Our system supports multiple metrics because different use cases require different
                  fairness guarantees. The model owner selects the applicable metrics based on the use case,
                  and the governance team sets the minimum thresholds.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Definition</th>
                        <th>Threshold</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demographic Parity</td>
                        <td>P(Y_hat=1 | A=a) is equal across groups A</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Ratio greater than or equal to 0.80</td>
                        <td>When equal selection rates are legally mandated (e.g., hiring)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Equalized Odds</td>
                        <td>TPR and FPR are equal across groups</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Difference less than or equal to 0.10</td>
                        <td>When both false positives and false negatives matter (e.g., medical diagnosis)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Disparate Impact</td>
                        <td>Selection rate ratio between groups</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Ratio greater than or equal to 0.80 (4/5ths rule)</td>
                        <td>Legally required under ECOA and EEOC guidelines for lending and employment</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Calibration</td>
                        <td>P(Y=1 | score=s) is equal across groups for each score s</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Max deviation less than or equal to 0.05</td>
                        <td>When predicted probabilities must be trustworthy (e.g., risk scoring)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predictive Parity</td>
                        <td>PPV (precision) is equal across groups</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Ratio greater than or equal to 0.85</td>
                        <td>When positive predictions must be equally reliable across groups</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Counterfactual Fairness</td>
                        <td>Prediction unchanged when sensitive attribute is flipped</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Flip rate less than or equal to 5%</td>
                        <td>When individual-level fairness is required, not just group-level</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Frequencies by Risk Tier
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Risk Tier</th>
                        <th>Pre-Deployment Audit</th>
                        <th>Production Monitoring</th>
                        <th>Full Re-Audit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fca5a5' }}>Tier 2 — High Risk</td>
                        <td>Full audit + external review</td>
                        <td>Continuous (real-time metrics)</td>
                        <td>Every 90 days or on any retrain</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Tier 3 — Limited Risk</td>
                        <td>Full automated audit</td>
                        <td>Daily batch evaluation</td>
                        <td>Every 180 days or on major retrain</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#93c5fd' }}>Tier 4 — Minimal Risk</td>
                        <td>Automated spot check</td>
                        <td>Weekly batch evaluation</td>
                        <td>Annually</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Bias Audit Pipeline Architecture
                </h3>
                <p>
                  The bias audit runs as a distributed job on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>.
                  When a model is submitted for review, the governance system triggers an audit job that:
                </p>
                <ul className="inline-list">
                  <li>Pulls the model artifact from <TechTooltip techId="s3">S3</TechTooltip> and loads it into an evaluation container</li>
                  <li>Retrieves the designated evaluation dataset (stratified by demographic groups)</li>
                  <li>Computes all applicable fairness metrics across every demographic slice</li>
                  <li>Generates a structured bias report with pass/fail status per metric</li>
                  <li>Publishes results to <TechTooltip techId="kafka">Kafka</TechTooltip> for downstream consumption</li>
                  <li>Caches recent audit results in <TechTooltip techId="redis">Redis</TechTooltip> for fast retrieval by the approval UI</li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Bias Audit Result Example</div>
                  <pre className="code-block__content">
{`{
  "audit_id": "ba-20260115-credit-v3.2.1",
  "model_id": "credit-scoring-v3.2.1",
  "status": "FAIL",
  "overall_pass": false,
  "evaluation_dataset": "credit_eval_stratified_2025q4",
  "sample_size": 150000,
  "results_by_group": {
    "gender": {
      "demographic_parity_ratio": 0.92,  // PASS (>= 0.80)
      "equalized_odds_diff": 0.07,       // PASS (<= 0.10)
      "disparate_impact_ratio": 0.91,    // PASS (>= 0.80)
      "status": "PASS"
    },
    "race_ethnicity": {
      "demographic_parity_ratio": 0.74,  // FAIL (< 0.80)
      "equalized_odds_diff": 0.14,       // FAIL (> 0.10)
      "disparate_impact_ratio": 0.72,    // FAIL (< 0.80)
      "status": "FAIL"
    },
    "age_group": {
      "demographic_parity_ratio": 0.88,  // PASS
      "equalized_odds_diff": 0.05,       // PASS
      "disparate_impact_ratio": 0.86,    // PASS
      "status": "PASS"
    }
  },
  "remediation_suggestions": [
    "Re-examine feature 'zip_code' — highly correlated with race (r=0.73)",
    "Consider reweighting training samples for underrepresented groups",
    "Apply post-processing calibration to equalize odds across racial groups"
  ],
  "blocking": true,
  "next_allowed_action": "REMEDIATE_AND_RESUBMIT"
}`}
                  </pre>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Impossibility Theorem</strong>
                    It is mathematically proven that no classifier can simultaneously satisfy demographic parity,
                    equalized odds, and calibration (except in trivial cases). This means the governance system
                    must allow model owners to select which fairness criteria apply based on use case and legal
                    requirements. The system enforces the selected criteria, not all criteria at once.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COMPLIANCE FRAMEWORK ============ */}
          <section id="compliance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📜</span>
                  Compliance Framework
                </h2>
                <p>
                  The compliance engine maps each model to its applicable regulations and evaluates conformance
                  through a policy-as-code approach. Instead of manual checklists reviewed by legal teams (which
                  take weeks), the system encodes regulatory requirements as executable rules that can be
                  evaluated programmatically in seconds.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Regulatory Landscape
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Regulation</th>
                        <th>Jurisdiction</th>
                        <th>Key Requirements</th>
                        <th>Penalty for Non-Compliance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EU AI Act</td>
                        <td>European Union</td>
                        <td>Risk classification, conformity assessment, human oversight, transparency obligations</td>
                        <td style={{ color: '#ef4444' }}>Up to 6% of global revenue or 35M EUR</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NIST AI RMF 1.0</td>
                        <td>United States</td>
                        <td>Risk management framework: Govern, Map, Measure, Manage functions</td>
                        <td style={{ color: '#f59e0b' }}>Voluntary but expected for federal contractors</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ISO 42001</td>
                        <td>International</td>
                        <td>AI management system standard: policy, planning, support, operation, evaluation</td>
                        <td style={{ color: '#f59e0b' }}>Loss of certification / contract eligibility</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ECOA / Reg B</td>
                        <td>United States</td>
                        <td>Fair lending: adverse action notices, prohibited bases, disparate impact analysis</td>
                        <td style={{ color: '#ef4444' }}>CFPB enforcement actions, class action lawsuits</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>EEOC Guidelines</td>
                        <td>United States</td>
                        <td>Employment non-discrimination: 4/5ths rule, job-relatedness, business necessity</td>
                        <td style={{ color: '#ef4444' }}>EEOC investigations, consent decrees, litigation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Compliance Checklist Engine
                </h3>
                <p>
                  Each regulation is decomposed into machine-evaluable checklist items. The compliance engine
                  runs these checks against the model metadata, model card, and bias audit results:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">EU AI Act — High-Risk System Checklist (Automated)</div>
                  <pre className="code-block__content">
{`COMPLIANCE_CHECKS = {
  "eu_ai_act_high_risk": [
    {
      "id": "EUAI-HR-001",
      "requirement": "Risk management system established",
      "check": "model.risk_tier IS NOT NULL AND model.risk_assessment_date IS NOT NULL",
      "evidence": "risk_assessment_record"
    },
    {
      "id": "EUAI-HR-002",
      "requirement": "Training data governance documented",
      "check": "model_card.training_dataset.provenance IS NOT NULL
                AND model_card.training_dataset.consent_basis IS NOT NULL",
      "evidence": "data_lineage_record"
    },
    {
      "id": "EUAI-HR-003",
      "requirement": "Bias testing completed with acceptable results",
      "check": "bias_audit.status == 'PASS'
                AND bias_audit.date >= model.last_training_date",
      "evidence": "bias_audit_report"
    },
    {
      "id": "EUAI-HR-004",
      "requirement": "Human oversight mechanism defined",
      "check": "model.human_oversight_config IS NOT NULL
                AND model.human_oversight_config.type IN
                  ['human_in_the_loop', 'human_on_the_loop', 'human_in_command']",
      "evidence": "oversight_configuration"
    },
    {
      "id": "EUAI-HR-005",
      "requirement": "Technical documentation complete",
      "check": "model_card.completeness_score >= 0.95
                AND model_card.human_provided_fields.intended_use IS NOT NULL
                AND model_card.human_provided_fields.known_limitations IS NOT NULL",
      "evidence": "model_card_record"
    },
    {
      "id": "EUAI-HR-006",
      "requirement": "Logging and traceability enabled",
      "check": "model.prediction_logging_enabled == true
                AND model.audit_trail_enabled == true",
      "evidence": "monitoring_configuration"
    },
    {
      "id": "EUAI-HR-007",
      "requirement": "Accuracy and robustness validated",
      "check": "model.performance_metrics.accuracy >= model.accuracy_threshold
                AND model.adversarial_testing.completed == true",
      "evidence": "evaluation_report"
    },
    {
      "id": "EUAI-HR-008",
      "requirement": "Cybersecurity measures in place",
      "check": "model.security_review.completed == true
                AND model.input_validation_enabled == true
                AND model.adversarial_attack_resistance_tested == true",
      "evidence": "security_review_report"
    }
  ]
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Regulation Mapping
                </h3>
                <p>
                  Models are automatically mapped to applicable regulations based on their metadata:
                </p>
                <ul className="inline-list">
                  <li><strong>Deployment geography:</strong> A model deployed in the EU triggers EU AI Act checks. One deployed only in the US triggers NIST AI RMF checks.</li>
                  <li><strong>Use case category:</strong> A credit scoring model triggers ECOA/Reg B checks. A hiring model triggers EEOC checks.</li>
                  <li><strong>Risk tier:</strong> High-risk models require the full compliance suite. Minimal-risk models require only basic documentation.</li>
                  <li><strong>Data sensitivity:</strong> Models using protected attributes trigger additional fairness requirements regardless of use case.</li>
                </ul>

                <p style={{ marginTop: 16 }}>
                  The mapping rules are stored as policy-as-code in a version-controlled repository and
                  evaluated by the compliance engine at runtime. When regulations change, the rules are
                  updated and all affected models are flagged for re-evaluation. The
                  <TechTooltip techId="redis">Redis</TechTooltip> cache stores the current regulation-to-model
                  mappings for fast lookup during compliance checks.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Compliance as Continuous Process</strong>
                    Regulations evolve. When the EU AI Act adds a new requirement, the compliance engine can
                    evaluate all 10K+ registered models against the new rule in minutes and flag those that
                    are now non-compliant. Without automation, this would take a legal team months.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ APPROVAL WORKFLOW ============ */}
          <section id="approval-workflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✅</span>
                  Approval Workflow and Model Risk Assessment
                </h2>
                <p>
                  The approval workflow routes models through the appropriate review process based on their
                  risk tier. Higher-risk models require more reviewers, longer review periods, and external
                  validation. The workflow engine enforces these rules automatically — a Tier 2 model physically
                  cannot reach production without the required approvals.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Risk-Tiered Review Requirements
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Risk Tier</th>
                        <th>Review Board</th>
                        <th>Approvals Required</th>
                        <th>Review Period</th>
                        <th>External Review</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fca5a5' }}>Tier 2 — High Risk</td>
                        <td>AI Ethics Board + Legal + Domain Expert</td>
                        <td style={{ fontWeight: 600 }}>3 of 5 board members</td>
                        <td>Minimum 5 business days</td>
                        <td style={{ color: '#fca5a5', fontWeight: 600 }}>Required</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Tier 3 — Limited Risk</td>
                        <td>ML Lead + Product Owner</td>
                        <td style={{ fontWeight: 600 }}>2 of 3 reviewers</td>
                        <td>Minimum 2 business days</td>
                        <td style={{ color: '#94a3b8' }}>Optional</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#93c5fd' }}>Tier 4 — Minimal Risk</td>
                        <td>ML Lead or Peer Review</td>
                        <td style={{ fontWeight: 600 }}>1 reviewer</td>
                        <td>No minimum</td>
                        <td style={{ color: '#94a3b8' }}>Not required</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Risk Assessment Flow
                </h3>
                <p>
                  The risk assessment is performed when a model is first registered. The model owner answers
                  a structured questionnaire, and the system automatically assigns a risk tier based on the
                  responses. The tier can be overridden by the AI Ethics Board with documented justification.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Risk Assessment Questionnaire (Automated Scoring)</div>
                  <pre className="code-block__content">
{`RISK_FACTORS = [
  {
    "question": "Does the model make decisions about individuals?",
    "weight": 3,
    "high_risk_answer": true,
    "examples": "Loan approval, hiring, medical diagnosis"
  },
  {
    "question": "Can the model cause financial harm to individuals?",
    "weight": 3,
    "high_risk_answer": true,
    "examples": "Credit scoring, insurance pricing, fraud detection"
  },
  {
    "question": "Does the model use protected attributes (directly or via proxies)?",
    "weight": 2,
    "high_risk_answer": true,
    "examples": "Age, gender, race, disability status"
  },
  {
    "question": "Is the model deployed in a regulated industry?",
    "weight": 2,
    "high_risk_answer": true,
    "examples": "Financial services, healthcare, employment, law enforcement"
  },
  {
    "question": "Does the model affect physical safety?",
    "weight": 3,
    "high_risk_answer": true,
    "examples": "Autonomous vehicles, medical devices, infrastructure control"
  },
  {
    "question": "Is the model's output used without human review?",
    "weight": 2,
    "high_risk_answer": true,
    "examples": "Fully automated decisions, real-time filtering"
  },
  {
    "question": "Does the model operate on sensitive personal data?",
    "weight": 1,
    "high_risk_answer": true,
    "examples": "Health records, financial data, biometrics"
  }
]

SCORING: {
  "total_score >= 12": "TIER 2 — HIGH RISK",
  "total_score >= 6":  "TIER 3 — LIMITED RISK",
  "total_score >= 0":  "TIER 4 — MINIMAL RISK"
  // TIER 1 (PROHIBITED) is manually assigned by AI Ethics Board
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Workflow Engine Implementation
                </h3>
                <p>
                  The approval workflow is implemented as a state machine with states persisted in
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> and state transitions published
                  to <TechTooltip techId="kafka">Kafka</TechTooltip>. The workflow engine supports:
                </p>
                <ul className="inline-list">
                  <li><strong>Automatic escalation:</strong> If a review is not completed within the SLA period, it escalates to the next level of reviewers with notification alerts.</li>
                  <li><strong>Conflict of interest detection:</strong> A reviewer who authored or trained the model cannot approve it. The system enforces separation of duties.</li>
                  <li><strong>Conditional approval:</strong> Reviewers can approve with conditions (e.g., "approved for 90-day pilot only" or "approved with enhanced monitoring").</li>
                  <li><strong>Rejection with remediation:</strong> Rejected models receive structured feedback linked to specific failing criteria, with suggested remediation steps.</li>
                  <li><strong>Emergency fast-track:</strong> For business-critical models, a compressed review process that still requires all governance checks but with shorter SLAs. Requires VP-level sponsor.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>State Machine Design</strong>
                    The workflow states are: SUBMITTED, RISK_ASSESSED, BIAS_AUDITED, COMPLIANCE_CHECKED,
                    IN_REVIEW, APPROVED, CONDITIONALLY_APPROVED, REJECTED, DEPLOYED, RECALLED. Each transition
                    has preconditions (previous state checks must pass) and postconditions (audit log entry,
                    notification dispatch). The state machine is the enforcement mechanism — it is impossible
                    to transition from SUBMITTED to DEPLOYED without passing through every intermediate state.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUDIT TRAIL & LINEAGE ============ */}
          <section id="audit-trail">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Audit Trail and Data Lineage
                </h2>
                <p>
                  The audit trail is the foundation of accountability. Every action in the governance system
                  is logged immutably — from model registration to production predictions. When a regulator asks
                  {"\"Why was this loan denied?\""}, the system must reconstruct the complete chain: which model
                  made the prediction, who approved it, what data was it trained on, what bias testing was done,
                  and what the model's inputs and outputs were for that specific decision.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Data Provenance Tracking
                </h3>
                <p>
                  Data lineage tracks the complete history of every dataset used to train or evaluate a model.
                  The lineage graph is stored in <TechTooltip techId="mongodb">MongoDB</TechTooltip> as a directed
                  acyclic graph (DAG) connecting data sources, transformations, and model artifacts:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Data Lineage Record</div>
                  <pre className="code-block__content">
{`{
  "lineage_id": "lin-credit-v3.2.1",
  "model_id": "credit-scoring-v3.2.1",
  "data_sources": [
    {
      "source_id": "ds-credit-bureau-2025",
      "name": "National Credit Bureau Records",
      "type": "structured_tabular",
      "records": 12400000,
      "date_range": "2024-01-01 to 2025-12-31",
      "consent_basis": "legitimate_interest",
      "pii_fields": ["ssn_hash", "dob", "zip_code"],
      "data_quality_score": 0.94,
      "hash": "sha256:b4e7f1..."
    },
    {
      "source_id": "ds-internal-loan-history",
      "name": "Internal Loan Performance Data",
      "type": "structured_tabular",
      "records": 3200000,
      "date_range": "2020-01-01 to 2025-12-31",
      "consent_basis": "contractual_obligation",
      "pii_fields": ["account_id", "loan_amount"],
      "data_quality_score": 0.97,
      "hash": "sha256:c9a2d3..."
    }
  ],
  "transformations": [
    {
      "step": 1,
      "operation": "join",
      "inputs": ["ds-credit-bureau-2025", "ds-internal-loan-history"],
      "join_key": "customer_id_hash",
      "output_records": 8900000,
      "code_commit": "git:abc123"
    },
    {
      "step": 2,
      "operation": "feature_engineering",
      "description": "Computed debt_to_income_ratio, credit_utilization, payment_consistency_score",
      "output_features": 47,
      "code_commit": "git:def456"
    },
    {
      "step": 3,
      "operation": "stratified_split",
      "train_size": 0.70,
      "validation_size": 0.15,
      "test_size": 0.15,
      "stratification_key": "default_status",
      "random_seed": 42
    }
  ],
  "model_artifact": {
    "uri": "s3://ml-artifacts/credit-scoring/v3.2.1/model.pkl",
    "hash": "sha256:e8f4a7...",
    "size_bytes": 24567890,
    "framework": "xgboost-2.0.3",
    "training_duration_hours": 4.2,
    "training_compute": "4x NVIDIA A100 on Kubernetes"
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Decision Logging for High-Risk Models
                </h3>
                <p>
                  For Tier 2 (high-risk) models, every individual prediction is logged with sufficient context
                  to reconstruct and explain the decision. This is legally required under the EU AI Act and
                  ECOA for adverse actions in lending:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Prediction Audit Log Entry</div>
                  <pre className="code-block__content">
{`{
  "prediction_id": "pred-20260115-a8c3f2",
  "timestamp": "2026-01-15T14:23:07.892Z",
  "model_id": "credit-scoring-v3.2.1",
  "model_version_hash": "sha256:e8f4a7...",
  "request_context": {
    "api_caller": "loan-origination-service",
    "use_case": "personal_loan_underwriting",
    "jurisdiction": "US-CA"
  },
  "input_features": {
    "debt_to_income_ratio": 0.34,
    "credit_history_length_months": 84,
    "payment_consistency_score": 0.91,
    "credit_utilization": 0.42,
    "num_recent_inquiries": 2
    // Sensitive attributes NOT used as input features
    // but tracked for post-hoc fairness analysis
  },
  "output": {
    "decision": "DENY",
    "probability_default": 0.38,
    "confidence": 0.87,
    "risk_tier": "high"
  },
  "explainability": {
    "top_contributing_features": [
      {"feature": "debt_to_income_ratio", "contribution": 0.31},
      {"feature": "credit_utilization", "contribution": 0.24},
      {"feature": "num_recent_inquiries", "contribution": 0.18}
    ],
    "adverse_action_reasons": [
      "Debt-to-income ratio exceeds threshold",
      "High credit utilization relative to available credit",
      "Recent credit inquiries suggest elevated credit-seeking behavior"
    ]
  }
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Immutable Log Architecture
                </h3>
                <p>
                  The audit log must be tamper-proof. We achieve this through a three-layer architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Layer 1 — Event Ingestion:</strong>{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> acts as the initial append-only log. Events
                    are produced by all governance services. Kafka's immutable log semantics ensure that once
                    written, events cannot be modified. Retention is set to 30 days for hot data.
                  </li>
                  <li>
                    <strong>Layer 2 — Indexed Search:</strong>{' '}
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> consumes from Kafka and
                    indexes audit events for fast querying. This enables auditors to search across millions
                    of events by model ID, reviewer, date range, or any metadata field in under 5 seconds.
                  </li>
                  <li>
                    <strong>Layer 3 — Long-term Archive:</strong>{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> stores compressed audit logs with cryptographic
                    hash chains. Each batch of events is hashed and the hash of the previous batch is
                    included, creating a verifiable chain. Lifecycle policies manage retention (7 years for
                    financial models per regulatory requirements).
                  </li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Hash Chain Verification</strong>
                    The hash chain on <TechTooltip techId="s3">S3</TechTooltip> works like a lightweight
                    blockchain: each archived batch contains the SHA-256 hash of the previous batch. To verify
                    integrity, an auditor can recompute the hash chain from the beginning. Any tampering in
                    the middle would break the chain. This provides cryptographic proof that no audit records
                    have been modified or deleted since creation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INCIDENT RESPONSE ============ */}
          <section id="incident-response">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚨</span>
                  Incident Response and Model Recall
                </h2>
                <p>
                  When a production model is found to be causing harm — through bias, degraded performance,
                  security vulnerability, or compliance violation — the governance system must respond rapidly.
                  The incident response system is designed for speed: a biased model in production causes
                  ongoing harm every second it operates.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Incident Severity Classification
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Severity</th>
                        <th>Description</th>
                        <th>Example</th>
                        <th>Automatic Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fca5a5' }}>SEV-1: Active Harm</td>
                        <td>Model actively causing measurable harm to individuals</td>
                        <td>Credit model rejecting qualified applicants from a specific ethnic group at 3x the rate of others</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Immediate model recall (automatic)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>SEV-2: Bias Detected</td>
                        <td>Fairness metrics have crossed threshold in production</td>
                        <td>Demographic parity ratio dropped below 0.80 in production monitoring</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Shadow mode + fallback model activation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#6ee7b7' }}>SEV-3: Drift Alert</td>
                        <td>Model performance or data distribution has significantly shifted</td>
                        <td>Prediction accuracy dropped 5% over 2 weeks due to distribution shift</td>
                        <td style={{ color: '#10b981' }}>Alert + automated retraining trigger</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#93c5fd' }}>SEV-4: Compliance Gap</td>
                        <td>New regulation or policy update creates a compliance gap</td>
                        <td>EU AI Act amendment requires additional documentation not yet provided</td>
                        <td style={{ color: '#3b82f6' }}>Flag model for re-review within SLA</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#c4b5fd' }}>SEV-5: Documentation</td>
                        <td>Model card or documentation is incomplete or outdated</td>
                        <td>Model card has not been updated in 180+ days despite retraining</td>
                        <td style={{ color: '#8b5cf6' }}>Notification to model owner</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Recall Process
                </h3>
                <p>
                  Model recall is the most critical incident response action. When a SEV-1 incident is declared,
                  the system executes a fully automated recall sequence:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Detection and Declaration',
                      desc: 'Monitoring system detects threshold breach OR human files incident report. SEV-1 is declared either automatically (when fairness metric exceeds critical threshold) or manually by on-call engineer.',
                    },
                    {
                      title: 'Immediate Traffic Diversion (T+0 to T+2 minutes)',
                      desc: 'The deployment gate immediately routes all traffic away from the recalled model to the designated fallback model (typically the previous approved version). No new predictions are served by the recalled model.',
                    },
                    {
                      title: 'Stakeholder Notification (T+2 to T+5 minutes)',
                      desc: 'Automated notifications sent to: model owner, AI Ethics Board, legal team, affected product teams, and executive sponsor. Includes incident summary, affected time window, and estimated impact.',
                    },
                    {
                      title: 'Impact Assessment (T+5 minutes to T+4 hours)',
                      desc: 'Automated analysis of all predictions made by the recalled model during the incident window. Identifies affected individuals/decisions. Generates impact report with counts and demographic breakdowns.',
                    },
                    {
                      title: 'Remediation Planning (T+4 hours to T+24 hours)',
                      desc: 'Root cause analysis initiated. Remediation plan drafted: model retraining, data correction, affected-decision review, or policy update. Plan reviewed and approved by AI Ethics Board.',
                    },
                    {
                      title: 'Post-Incident Review (T+1 week)',
                      desc: 'Blameless post-mortem conducted. Systemic improvements identified. Monitoring thresholds updated if needed. Findings published internally to prevent recurrence.',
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Fallback Model Strategy
                </h3>
                <p>
                  Every production model must have a designated fallback model registered in the governance
                  system. The fallback policy follows this priority order:
                </p>
                <ul className="inline-list">
                  <li><strong>Previous approved version:</strong> The most recent model version that passed all governance checks. This is the default fallback for most models.</li>
                  <li><strong>Rule-based baseline:</strong> A simple, interpretable model (logistic regression or decision tree) that has been extensively validated. Lower accuracy but guaranteed fairness properties.</li>
                  <li><strong>Human-in-the-loop:</strong> Route all decisions to human reviewers. Used when no automated fallback is acceptable (e.g., medical diagnosis in some jurisdictions).</li>
                  <li><strong>Service degradation:</strong> Disable the AI-powered feature entirely and fall back to a non-AI workflow. Used as a last resort when even the baseline model is suspect.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Recall SLA Enforcement</strong>
                    The 5-minute SLA for SEV-1 model recall means the recall mechanism must be fully automated.
                    Human approval is not required and would be too slow. The governance system has pre-authorized
                    automatic recall when specific conditions are met (e.g., fairness metric below critical
                    threshold for more than 60 consecutive seconds). The on-call engineer is notified after
                    the recall, not before.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING & OBSERVABILITY ============ */}
          <section id="monitoring">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring and Observability
                </h2>
                <p>
                  Production monitoring is where governance moves from theory to practice. A model that passes
                  all pre-deployment checks can still develop problems in production due to data drift,
                  concept drift, or changes in the population being served. The monitoring layer provides
                  continuous visibility into model behavior and automatically triggers incident response when
                  thresholds are breached.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Monitoring Stack
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>Technology</th>
                        <th>What It Monitors</th>
                        <th>Alert Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></td>
                        <td>CPU, memory, latency, error rates, pod health</td>
                        <td>Seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Performance</td>
                        <td>Custom metrics exporter + <TechTooltip techId="prometheus">Prometheus</TechTooltip></td>
                        <td>Accuracy, precision, recall, prediction distribution</td>
                        <td>Minutes (batch) to seconds (streaming)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fairness Metrics</td>
                        <td>Fairness monitor + <TechTooltip techId="kafka">Kafka</TechTooltip> Streams</td>
                        <td>Demographic parity, equalized odds, disparate impact (windowed)</td>
                        <td>5-minute windows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Drift</td>
                        <td>Statistical drift detector</td>
                        <td>Feature distribution shifts (KS test, PSI, Jensen-Shannon divergence)</td>
                        <td>Hourly batch</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Events</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                        <td>Governance event patterns, anomalous approval rates, bypass attempts</td>
                        <td>Near real-time</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Fairness Monitoring Thresholds
                </h3>
                <p>
                  Production fairness monitoring uses a two-tier alerting system. Warning thresholds trigger
                  investigation; critical thresholds trigger automatic incident response:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">Fairness Alert Configuration</div>
                  <pre className="code-block__content">
{`monitoring_config:
  model_id: "credit-scoring-v3.2.1"
  risk_tier: "TIER_2_HIGH_RISK"

  fairness_alerts:
    demographic_parity_ratio:
      warning_threshold: 0.85    # Investigate
      critical_threshold: 0.75   # Auto-recall (SEV-1)
      window_size: "1h"
      min_samples: 500           # Minimum predictions before alerting

    equalized_odds_diff:
      warning_threshold: 0.12
      critical_threshold: 0.18
      window_size: "1h"
      min_samples: 500

    disparate_impact_ratio:
      warning_threshold: 0.83
      critical_threshold: 0.75   # Below 4/5ths rule = legal violation
      window_size: "1h"
      min_samples: 500

  performance_alerts:
    accuracy_degradation:
      warning_threshold: 0.03    # 3% drop from baseline
      critical_threshold: 0.07   # 7% drop from baseline
      baseline: 0.923
      window_size: "24h"

    prediction_volume_anomaly:
      warning_threshold: 2.0     # 2x normal volume
      critical_threshold: 0.1    # 90% drop in volume (possible outage)
      window_size: "1h"

  data_drift_alerts:
    feature_drift_psi:
      warning_threshold: 0.1     # Population Stability Index
      critical_threshold: 0.25
      evaluation_frequency: "6h"
      features_to_monitor: ["debt_to_income_ratio", "credit_utilization",
                             "payment_consistency_score"]`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Governance Dashboard
                </h3>
                <p>
                  The <TechTooltip techId="grafana">Grafana</TechTooltip> governance dashboard provides
                  organization-wide visibility into AI risk posture. Key dashboard panels include:
                </p>
                <ul className="inline-list">
                  <li><strong>Model Health Overview:</strong> Traffic light view of all production models — green (healthy), yellow (warning), red (critical/recalled). Filterable by risk tier, team, and use case.</li>
                  <li><strong>Compliance Status:</strong> Percentage of models in compliance by regulation. Drill-down to see which specific checks are failing per model.</li>
                  <li><strong>Fairness Trends:</strong> Time-series charts of fairness metrics for high-risk models. Overlay threshold lines and incident markers.</li>
                  <li><strong>Approval Pipeline:</strong> Current models in review, average review duration, bottleneck identification. SLA compliance rate per review board.</li>
                  <li><strong>Incident History:</strong> Timeline of past incidents with severity, time-to-resolution, and affected model count. Trend analysis for recurring issues.</li>
                  <li><strong>Audit Activity:</strong> Volume of audit events over time. Anomaly detection for unusual patterns (e.g., spike in model submissions before a deadline).</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Executive Reporting</strong>
                    The governance dashboard generates automated weekly reports for the Chief AI Officer and
                    board of directors. Reports include: number of models in production by risk tier, compliance
                    posture changes, incidents and their resolution, and upcoming regulatory deadlines. This
                    transforms AI governance from an engineering concern into a board-level discussion.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
          <section id="tradeoffs">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Trade-offs and Architectural Decisions
                </h2>
                <p>
                  Every architectural choice involves trade-offs. Here we document the key decisions made in
                  this design and the reasoning behind each choice.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Choice Made</th>
                        <th>Alternative</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Store</td>
                        <td style={{ color: '#10b981' }}>Kafka + Elasticsearch + S3</td>
                        <td>Blockchain / Distributed ledger</td>
                        <td>Blockchain adds unnecessary consensus overhead. Hash-chained S3 archives provide equivalent tamper-evidence without the performance penalty. We need fast writes and queries, not distributed consensus.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Engine</td>
                        <td style={{ color: '#10b981' }}>OPA/Rego (Policy-as-Code)</td>
                        <td>Hardcoded rules in application code</td>
                        <td>Regulations change frequently. Decoupling policy from code allows legal and compliance teams to update rules without engineering deployments. Rego is purpose-built for policy evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Registry</td>
                        <td style={{ color: '#10b981' }}>MLflow + PostgreSQL extension</td>
                        <td>Custom-built registry from scratch</td>
                        <td>MLflow provides proven experiment tracking, artifact management, and model versioning. We extend it with governance metadata rather than reimplementing these capabilities.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fairness Monitoring</td>
                        <td style={{ color: '#10b981' }}>Streaming (Kafka Streams) for Tier 2</td>
                        <td>Batch-only (daily cron jobs)</td>
                        <td>For high-risk models, a biased prediction every second causes ongoing harm. Daily batch monitoring means up to 24 hours of undetected bias. Streaming provides 5-minute detection windows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lineage Storage</td>
                        <td style={{ color: '#10b981' }}>MongoDB (document store)</td>
                        <td>Graph database (Neo4j)</td>
                        <td>Lineage graphs are deep but not wide. Most queries are "show me the lineage of model X" (single traversal). MongoDB handles this with embedded documents. A graph DB adds operational complexity without proportional benefit at our scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Integration</td>
                        <td style={{ color: '#10b981' }}>API gateway with governance sidecar</td>
                        <td>Embedded governance library in each service</td>
                        <td>A sidecar pattern on Kubernetes ensures governance checks cannot be bypassed. An embedded library could be patched out by a rogue team. The sidecar is managed centrally by the platform team.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Automatic vs Manual Recall</td>
                        <td style={{ color: '#10b981' }}>Automatic for SEV-1, manual for others</td>
                        <td>All manual (human decides)</td>
                        <td>SEV-1 incidents involve active harm. The 5-minute SLA is too tight for human decision-making. Pre-authorized automatic recall with post-hoc human review balances speed with accountability.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Fundamental Tension: Speed vs. Safety
                </h3>
                <p>
                  The deepest trade-off in AI governance is between <strong>deployment velocity</strong> and
                  <strong> safety assurance</strong>. Every governance check adds latency to the deployment
                  pipeline. Too many checks and teams circumvent the system. Too few checks and harmful models
                  reach production.
                </p>
                <p>
                  Our design resolves this by making the governed path the fastest path:
                </p>
                <ul className="inline-list">
                  <li><strong>Automation reduces latency:</strong> Automated bias audits complete in 15 minutes, not 2 weeks of manual review. Automated compliance checks take 30 seconds, not a week of legal review.</li>
                  <li><strong>Risk-tiered requirements reduce burden:</strong> Tier 4 (minimal risk) models go through a lightweight check that adds only minutes to the deployment pipeline. Only Tier 2 (high risk) models face the full review gauntlet.</li>
                  <li><strong>Self-service tools empower teams:</strong> Data scientists can run bias audits locally before submission, catch issues early, and fix them without waiting for a governance review. The pre-submission toolkit mirrors the production audit pipeline exactly.</li>
                  <li><strong>Fast feedback loops:</strong> When a model fails a check, the rejection includes specific, actionable remediation steps — not a vague "failed bias audit." This reduces the iteration time from days to hours.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Signal</strong>
                    Discussing this tension demonstrates maturity. A junior candidate designs either for
                    maximum speed or maximum safety. A senior candidate designs for both by using automation
                    and risk tiering to make governance fast enough that it is not a bottleneck, while still
                    ensuring that every high-risk model receives appropriate scrutiny.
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
                  References
                </h2>
                <p>
                  The following resources provide deeper context for the concepts discussed in this design:
                </p>
                <ul className="inline-list" style={{ marginTop: 16 }}>
                  <li><span>1.</span>Mitchell et al., "Model Cards for Model Reporting" (2019) — The foundational paper on model documentation standards from Google Research</li>
                  <li><span>2.</span>EU Artificial Intelligence Act (2024) — Full text of the regulation establishing harmonized rules on AI in the European Union</li>
                  <li><span>3.</span>NIST AI Risk Management Framework 1.0 (2023) — US government framework for managing risks associated with AI systems</li>
                  <li><span>4.</span>ISO/IEC 42001:2023 — International standard for AI management systems</li>
                  <li><span>5.</span>Barocas, Hardt, Narayanan, "Fairness and Machine Learning: Limitations and Opportunities" — Comprehensive textbook on algorithmic fairness</li>
                  <li><span>6.</span>Chouldechova, "Fair prediction with disparate impact: A study of bias in recidivism prediction instruments" (2017) — Proof of the impossibility theorem for fairness metrics</li>
                  <li><span>7.</span>Google PAIR, "Responsible AI Practices" — Industry guidelines for responsible AI development</li>
                  <li><span>8.</span>Microsoft Responsible AI Standard v2 (2022) — Enterprise framework for responsible AI governance at scale</li>
                  <li><span>9.</span>Anthropic, "Core Views on AI Safety" — Perspective on building safe, beneficial AI systems</li>
                  <li><span>10.</span>Gebru et al., "Datasheets for Datasets" (2021) — Standardized documentation for datasets used in ML</li>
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
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'mlflow', name: 'MLflow', icon: '🔬' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📊' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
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

export default ResponsibleAIGovernance;
