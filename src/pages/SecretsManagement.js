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
  { id: 'encryption', label: 'Encryption Architecture' },
  { id: 'auth-access', label: 'Authentication & Access Control' },
  { id: 'secret-engines', label: 'Secret Engines' },
  { id: 'dynamic-secrets', label: 'Dynamic Secrets & Leases' },
  { id: 'audit-compliance', label: 'Audit Logging & Compliance' },
  { id: 'ha-dr', label: 'HA & Disaster Recovery' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SecretsManagement() {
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
            <h1 className="problem-detail__title">Design a Secrets Management System (like Vault)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 HashiCorp, AWS, Google, CyberArk, Netflix</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Security</span>
              <span className="tag tag--database">Distributed Systems</span>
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
                    <span className="summary-box__item-value">Design a centralized secrets management platform for storing, accessing, and rotating credentials at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100K+ applications, 10M+ secrets, 50K+ read QPS, sub-10ms p99 latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Envelope encryption, dynamic secret generation, lease management, HA unsealing, compliance auditing</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">HSM, Shamir Secret Sharing, Consul, PostgreSQL, Kafka, mTLS, Raft Consensus</span>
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
                  A secrets management system is the infrastructure backbone that stores, controls access to, and
                  audits the use of sensitive credentials such as API keys, database passwords, TLS certificates,
                  encryption keys, and cloud IAM tokens. HashiCorp Vault, launched in 2015, is the de facto standard
                  for this problem space, used by thousands of organizations including Netflix, Stripe, and Adobe.
                </p>
                <p>
                  The fundamental challenge is deceptively simple: <strong>how do you securely store a secret that
                  other secrets depend on?</strong> This is the bootstrapping problem. Your database password is encrypted,
                  but what encrypts the encryption key? And what protects that key? This infinite regress is solved
                  through a combination of envelope encryption, Hardware Security Modules (HSMs), and Shamir Secret
                  Sharing, which together form the cryptographic foundation of any serious secrets management system.
                </p>
                <p>
                  Modern enterprises manage between <strong>10,000 and 10 million secrets</strong> across development,
                  staging, and production environments. Without a centralized secrets manager, credentials end up in
                  configuration files, environment variables, CI/CD pipelines, and even source code repositories.
                  A single leaked secret can compromise an entire infrastructure, as demonstrated by the 2023 Okta
                  breach where a stolen service account token provided lateral movement across customer environments.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests your understanding of cryptography fundamentals, access control models,
                    and distributed systems. Start by explaining the seal/unseal mechanism and envelope encryption
                    hierarchy before jumping into architecture boxes. Interviewers at companies like HashiCorp and
                    AWS want to see that you understand <em>why</em> the system needs these layers, not just <em>what</em> they are.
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
                  system actually do?</strong> A secrets management system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Store path:</strong> An operator or application writes a secret (API key, certificate, password) into the system.</li>
                  <li><strong>Retrieve path:</strong> An application or human reads a secret, authenticated and authorized by policy.</li>
                  <li><strong>Generate path:</strong> The system dynamically creates short-lived credentials (database users, cloud IAM tokens, PKI certificates) on demand.</li>
                  <li><strong>Rotate path:</strong> The system automatically replaces expiring or compromised credentials without application downtime.</li>
                </ul>
                <p>
                  This decomposition reveals a critical insight: unlike most systems where reads vastly outnumber writes,
                  a secrets manager has a <strong>high write rate for dynamic secrets</strong>. Every time a microservice
                  boots, it requests fresh database credentials. In a <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster
                  with 10,000 pods cycling every few hours, that is thousands of credential-generation writes per minute.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with "The unique challenge here is that secrets management
                    has both high read QPS for static secrets and high write QPS for dynamic credential generation,"
                    they know you understand the domain deeply, not just the generic system design framework.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seal/Unseal and Key Hierarchy</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>The bootstrapping problem: how do you protect the key that protects all other keys? Requires understanding of Shamir Secret Sharing, HSM integration, and envelope encryption chains.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Secret Generation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must create real credentials on external systems (databases, cloud providers) in real-time, manage their lifecycle with leases, and revoke them cleanly on expiry or emergency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High Availability with Seal State</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Unlike typical HA where any replica can serve requests, a sealed Vault node is useless. Unsealing requires human interaction or auto-unseal via HSM. This creates a unique HA challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Engine and Access Control</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Path-based ACL with deny-by-default. Must support identity-based policies, group inheritance, and integration with external identity providers (LDAP, OIDC).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Logging</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Every secret access must be logged for compliance. But logging must never block the critical path, and logs themselves contain sensitive metadata that must be protected.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static KV Secret Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood encrypted key-value storage. The encryption is the hard part; the storage itself is straightforward.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The seal/unseal mechanism and key hierarchy is the hardest problem. This is
                  where 40% of your design effort should go. An interviewer will probe your understanding of how the master
                  key is protected, how unsealing works, and what happens during a key rotation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Security Requirements
                </h3>
                <p>
                  Unlike most system design problems driven by scale, a secrets manager is driven by <strong>security
                  invariants</strong> that must never be violated, regardless of performance cost:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Zero plaintext at rest</strong> -- Every secret must be encrypted before it touches persistent
                    storage. This rules out any database that stores data unencrypted, and requires an encryption layer
                    between the application and the storage backend.
                  </li>
                  <li>
                    <strong>No single point of compromise</strong> -- No single person, server, or key should be able to
                    decrypt all secrets. This mandates Shamir Secret Sharing for the master key (requiring M-of-N operators)
                    or HSM-backed auto-unseal.
                  </li>
                  <li>
                    <strong>Complete audit trail</strong> -- Every read, write, and authentication attempt must be logged
                    with enough detail for forensic analysis but without exposing secret values. Compliance frameworks
                    (SOC 2, PCI DSS, HIPAA) require this.
                  </li>
                  <li>
                    <strong>Least-privilege by default</strong> -- Applications should only access the specific secrets
                    they need, for the minimum time needed. This drives the dynamic secrets and lease model.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Security-First Framework</strong>
                    Notice that we derived technology requirements from security invariants, not from scale numbers.
                    A secrets manager serving 100 requests per second has the same encryption requirements as one
                    serving 100,000. The security constraints are absolute; performance constraints are relative.
                    This is the key difference from designing a social media feed or a messaging system.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Encryption Architecture',
                      desc: 'Design the key hierarchy: master key, encryption keys, data encryption keys. Define envelope encryption and HSM integration. This is the cryptographic foundation everything else depends on.',
                    },
                    {
                      title: 'Authentication and Authorization',
                      desc: 'Define how applications and humans prove their identity (auth methods) and what they are allowed to access (policies). This gates every operation in the system.',
                    },
                    {
                      title: 'Secret Engines',
                      desc: 'Design the pluggable backends that store static secrets, generate dynamic credentials, issue PKI certificates, and manage cloud IAM tokens. Each engine is a separate subsystem.',
                    },
                    {
                      title: 'Lease and Lifecycle Management',
                      desc: 'Define how dynamic secrets are tracked, renewed, and revoked. The lease system is the mechanism that enforces time-bounded access and enables emergency credential revocation.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can the storage backend handle the write throughput from dynamic secret generation? Can the encryption layer process 50K decryption operations per second? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to drawing a load balancer and a database. A secrets management
                    system is fundamentally different from a CRUD application. If you do not explain the encryption
                    hierarchy and seal/unseal mechanism first, an interviewer at HashiCorp or AWS will immediately
                    know you are pattern-matching from generic system design templates rather than understanding
                    the domain.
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
                  <strong> Requirements gathering is not a formality -- it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Store and retrieve static secrets (KV store with versioning)</li>
                      <li>Generate dynamic, short-lived credentials for databases and cloud providers</li>
                      <li>Issue and manage X.509 certificates (PKI engine)</li>
                      <li>Authenticate via multiple methods (tokens, AppRole, Kubernetes, LDAP, OIDC)</li>
                      <li>Enforce path-based access control policies with deny-by-default</li>
                      <li>Manage secret leases with TTL, renewal, and revocation</li>
                      <li>Rotate encryption keys without re-encrypting all data</li>
                      <li>Produce tamper-evident audit logs for every operation</li>
                      <li>Support seal/unseal operations for root key protection</li>
                      <li>Enable multi-region replication for disaster recovery</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.999% uptime -- secrets are on the critical path)</li>
                      <li>Low latency secret reads (sub-10ms p99 for cached secrets)</li>
                      <li>Strong consistency for writes (a revoked secret must be immediately unreadable)</li>
                      <li>Zero plaintext secrets at rest in any storage layer</li>
                      <li>Horizontal scalability for read-heavy workloads (standby replicas)</li>
                      <li>Sub-second failover for HA active/standby topology</li>
                      <li>Compliance with SOC 2, PCI DSS, HIPAA, and FedRAMP</li>
                      <li>Support for 100K+ client applications and 10M+ stored secrets</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{'"'}Strong consistency for writes{'"'}</strong> -- Unlike Instagram where eventual consistency
                    is acceptable, a secrets manager MUST be strongly consistent. If an operator revokes a compromised
                    API key, that key must be immediately invalid everywhere. A 5-second eventual consistency window
                    could allow an attacker to exfiltrate data. This forces us to use Raft consensus (not gossip
                    protocol) for the storage backend and active/standby HA (not multi-active).
                    <br /><br />
                    <strong>{'"'}99.999% availability{'"'}</strong> -- This means at most 5.26 minutes of downtime per year.
                    Secrets are on the critical path for every application. If the secrets manager is down, no
                    application can authenticate to any database or external service. The entire infrastructure
                    halts. This is why HA and auto-unseal are non-negotiable.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on: KV secret storage, dynamic database credentials, PKI certificate
                    issuance, and the seal/unseal mechanism. We will not cover transit encryption-as-a-service or
                    SSH secret engine in detail, but will note how they fit into the architecture.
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
                  Back-of-the-envelope calculations for a secrets manager differ from typical web services.
                  The scale is not in billions of users but in <strong>breadth of integration</strong>: every
                  microservice, CI/CD pipeline, serverless function, and human operator is a client. The numbers
                  below directly constrain our storage backend, caching strategy, and replication topology.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100K</div>
                    <div className="estimation-card__label">Client Apps</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Stored Secrets</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~50K</div>
                    <div className="estimation-card__label">Read QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~5K</div>
                    <div className="estimation-card__label">Write QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static Secret Reads</td>
                        <td>100K apps x 30 secrets x 1 read/min avg</td>
                        <td><code>~50,000 QPS</code></td>
                        <td>Client-side caching with TTL is mandatory. Without it, the Vault cluster would need 50+ nodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic Secret Writes</td>
                        <td>20K pods x 15 min avg lease / 60s</td>
                        <td><code>~5,000 QPS</code></td>
                        <td>Each dynamic secret involves a storage write plus an external API call (database CREATE USER). External calls are the bottleneck, not storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lease Renewals</td>
                        <td>Active leases x renewal frequency</td>
                        <td><code>~3,000 QPS</code></td>
                        <td>Lease state must be durable (persisted, not in-memory). A node crash must not lose lease tracking or credentials become orphaned.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PKI Certificate Issuance</td>
                        <td>50K services x mTLS cert rotation/24h</td>
                        <td><code>~580/s peak</code></td>
                        <td>Certificate signing is CPU-intensive (RSA-2048 takes ~1ms). Requires dedicated compute or offloading to HSM.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage Size (Encrypted)</td>
                        <td>10M secrets x 4KB avg (encrypted + metadata)</td>
                        <td><code>~40 GB</code></td>
                        <td>Easily fits in a single Consul or PostgreSQL cluster. Storage capacity is not the bottleneck; IOPS is.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Volume</td>
                        <td>(50K + 5K + 3K) QPS x 1KB avg entry x 86,400s</td>
                        <td><code>~5 TB/day</code></td>
                        <td>Audit logs dwarf secret storage by 100x. Must be streamed to external sinks (S3, SIEM) and cannot be stored on the Vault cluster.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Key Rotation Throughput</td>
                        <td>10M secrets / 3600s (1-hour rotation window)</td>
                        <td><code>~2,800 re-wraps/s</code></td>
                        <td>Key rotation re-encrypts key metadata, not all data (envelope encryption benefit). Still requires sustained write throughput during rotation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Audit Logs Dominate Storage</strong>
                    The secrets themselves are tiny (~40 GB). The audit trail of who accessed what and when is
                    enormous (~5 TB/day, ~1.8 PB/year). This is the opposite of Instagram where media dominates.
                    The design must treat audit logging as a first-class data pipeline, not an afterthought.
                    Companies often underestimate this by 10x, leading to disk exhaustion on the Vault cluster.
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
                  Every box in the architecture diagram exists because a specific security constraint or
                  operational requirement demands it. Here we trace the logical chain from problem to solution
                  for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Envelope Encryption (not direct encryption)?',
                      desc: 'If every secret were encrypted directly by the master key, rotating the master key would require decrypting and re-encrypting ALL 10M secrets -- a multi-hour operation during which the system is vulnerable. Envelope encryption introduces a hierarchy: master key encrypts data encryption keys (DEKs), and DEKs encrypt secrets. Rotating the master key only re-encrypts the DEKs (thousands, not millions). This is the same pattern used by AWS KMS, Google Cloud KMS, and Azure Key Vault.',
                    },
                    {
                      title: 'Why Shamir Secret Sharing (not a simple passphrase)?',
                      desc: 'A single passphrase means one person can decrypt all secrets. Shamir splits the master key into N shares, requiring M-of-N to reconstruct (e.g., 3-of-5). No single operator, even a root admin, can unseal the system alone. This is not paranoia -- it is a compliance requirement for PCI DSS and FedRAMP. The alternative (a passphrase in a safe) creates a single point of compromise and does not scale to organizations with 100+ operators.',
                    },
                    {
                      title: 'Why an HSM for Auto-Unseal (not just Shamir)?',
                      desc: 'Shamir requires humans to provide key shares during every restart. In a Kubernetes cluster where pods restart frequently, this is operationally impossible. Auto-unseal delegates the master key protection to a Hardware Security Module (HSM) or cloud KMS. The HSM stores a "seal wrapping" key that encrypts the master key. When Vault starts, it calls the HSM to unwrap the master key automatically. The trade-off: you now depend on the HSM availability.',
                    },
                    {
                      title: 'Why Consul/Raft (not a generic database)?',
                      desc: 'The storage backend must provide strong consistency (linearizability). A read-after-write must always return the latest value -- if a secret is revoked, the next read MUST see the revocation. Consul uses Raft consensus, which guarantees this. A PostgreSQL replica with async replication would have a window where a revoked secret could still be read from a stale replica. Additionally, Consul provides built-in service discovery and health checking for HA.',
                    },
                    {
                      title: 'Why Active/Standby HA (not multi-active)?',
                      desc: 'Multi-active HA (all nodes accept writes) would require distributed consensus on every write, adding latency. More critically, the seal state creates a problem: if any node loses its in-memory master key, it becomes useless until re-unsealed. Active/standby with Raft-based leader election keeps the architecture simpler and ensures a single source of truth for seal state. Standby nodes forward requests to the active node, adding only one network hop (~1ms).',
                    },
                    {
                      title: 'Why Kafka for Audit Logs (not synchronous writes)?',
                      desc: 'At 58K operations/second, writing audit logs synchronously to a database would add 5-10ms per request and create a dependency: if the audit database is slow, secret access is slow. Kafka decouples the critical path (serve the secret) from the compliance path (log the access). Audit entries are published to a Kafka topic and consumed by downstream systems (S3 for long-term storage, SIEM for alerting, Elasticsearch for search). If Kafka is temporarily unavailable, Vault can buffer logs locally.',
                    },
                    {
                      title: 'Why mTLS Between All Components (not just HTTPS)?',
                      desc: 'HTTPS with server-side TLS proves the server identity to the client but not the reverse. In a zero-trust network, every component must prove its identity to every other component. mTLS (mutual TLS) ensures both sides present certificates. The Vault cluster issues its own internal certificates via the PKI engine, creating a self-bootstrapping trust chain. This prevents a compromised service from impersonating a Vault client.',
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
                    Notice that we did not start with "let us use Consul" or "let us use Kafka." We started
                    with security invariants (zero plaintext at rest, no single point of compromise, complete
                    audit trail) and derived the technology choices. The constraint forced the choice. In an
                    interview, the justification IS the answer.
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
                  follows a layered security architecture where every request passes through authentication,
                  authorization, and audit before reaching any secret engine.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="450" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Secrets Management System -- High-Level Architecture</text>

                    {/* Applications Layer */}
                    <rect x="30" y="55" width="840" height="65" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="1" />
                    <text x="50" y="75" fill="#60a5fa" fontSize="11" fontWeight="600">CLIENT APPLICATIONS</text>
                    <rect x="50" y="85" width="110" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="105" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">Microservices</text>
                    <rect x="180" y="85" width="110" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="235" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">CI/CD Pipelines</text>
                    <rect x="310" y="85" width="110" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="365" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">K8s Pods</text>
                    <rect x="440" y="85" width="110" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="495" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">Serverless Funcs</text>
                    <rect x="570" y="85" width="110" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="625" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">Human Operators</text>
                    <rect x="700" y="85" width="150" height="28" rx="6" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="775" y="103" textAnchor="middle" fill="#93c5fd" fontSize="10">Terraform / IaC</text>

                    {/* Arrow down to Auth */}
                    <line x1="450" y1="120" x2="450" y2="148" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <text x="470" y="138" fill="#94a3b8" fontSize="9">mTLS / Token</text>

                    {/* Auth Methods Layer */}
                    <rect x="130" y="148" width="640" height="60" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="150" y="168" fill="#34d399" fontSize="11" fontWeight="600">AUTHENTICATION METHODS</text>
                    <rect x="150" y="177" width="85" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="192" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">Token</text>
                    <rect x="245" y="177" width="85" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="287" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">AppRole</text>
                    <rect x="340" y="177" width="85" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="382" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">Kubernetes</text>
                    <rect x="435" y="177" width="85" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="477" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">LDAP</text>
                    <rect x="530" y="177" width="85" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="572" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">OIDC/JWT</text>
                    <rect x="625" y="177" width="130" height="24" rx="5" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" />
                    <text x="690" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="9">Cloud IAM (AWS/GCP)</text>

                    {/* Arrow down to Vault Core */}
                    <line x1="450" y1="208" x2="450" y2="235" stroke="#34d399" strokeWidth="2" markerEnd="url(#arrowGreen)" />
                    <text x="470" y="225" fill="#94a3b8" fontSize="9">Client Token</text>

                    {/* Vault Core */}
                    <rect x="180" y="235" width="540" height="110" rx="12" fill="rgba(139, 92, 246, 0.08)" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="2" />
                    <text x="450" y="256" textAnchor="middle" fill="#a78bfa" fontSize="13" fontWeight="700">VAULT CORE</text>

                    {/* Sub-components inside Vault Core */}
                    <rect x="200" y="265" width="120" height="32" rx="6" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" />
                    <text x="260" y="285" textAnchor="middle" fill="#c4b5fd" fontSize="10">Policy Engine</text>
                    <rect x="335" y="265" width="130" height="32" rx="6" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" />
                    <text x="400" y="285" textAnchor="middle" fill="#c4b5fd" fontSize="10">Token Store</text>
                    <rect x="480" y="265" width="120" height="32" rx="6" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" />
                    <text x="540" y="285" textAnchor="middle" fill="#c4b5fd" fontSize="10">Lease Manager</text>

                    <rect x="200" y="305" width="150" height="32" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="275" y="325" textAnchor="middle" fill="#fbbf24" fontSize="10">Encryption Barrier</text>
                    <rect x="365" y="305" width="120" height="32" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="425" y="325" textAnchor="middle" fill="#fbbf24" fontSize="10">Request Router</text>
                    <rect x="500" y="305" width="120" height="32" rx="6" fill="rgba(245, 158, 11, 0.15)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" />
                    <text x="560" y="325" textAnchor="middle" fill="#fbbf24" fontSize="10">Rollback Manager</text>

                    {/* Arrow down to Secret Engines */}
                    <line x1="450" y1="345" x2="450" y2="372" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrowPurple)" />

                    {/* Secret Engines Layer */}
                    <rect x="30" y="372" width="590" height="65" rx="10" fill="rgba(236, 72, 153, 0.08)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="50" y="392" fill="#f472b6" fontSize="11" fontWeight="600">SECRET ENGINES</text>
                    <rect x="50" y="402" width="90" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="95" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="9">KV Store</text>
                    <rect x="150" y="402" width="90" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="195" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="9">PKI Engine</text>
                    <rect x="250" y="402" width="100" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="300" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="9">Database Creds</text>
                    <rect x="360" y="402" width="100" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="410" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="9">Cloud IAM</text>
                    <rect x="470" y="402" width="90" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="515" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="9">Transit</text>
                    <rect x="570" y="402" width="40" height="28" rx="6" fill="rgba(236, 72, 153, 0.15)" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1" />
                    <text x="590" y="420" textAnchor="middle" fill="#f9a8d4" fontSize="8">SSH</text>

                    {/* HSM Box (side) */}
                    <rect x="660" y="372" width="210" height="65" rx="10" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1.5" />
                    <text x="765" y="392" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="600">HSM / CLOUD KMS</text>
                    <text x="765" y="412" textAnchor="middle" fill="#fca5a5" fontSize="9">Master Key Protection</text>
                    <text x="765" y="426" textAnchor="middle" fill="#fca5a5" fontSize="9">Auto-Unseal</text>
                    {/* Arrow from Vault Core to HSM */}
                    <line x1="720" y1="310" x2="765" y2="372" stroke="#f87171" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowRed)" />

                    {/* Arrow down to Storage Backend */}
                    <line x1="325" y1="437" x2="325" y2="465" stroke="#f472b6" strokeWidth="2" markerEnd="url(#arrowPink)" />

                    {/* Storage Backend Layer */}
                    <rect x="30" y="465" width="590" height="65" rx="10" fill="rgba(14, 165, 233, 0.08)" stroke="rgba(14, 165, 233, 0.3)" strokeWidth="1" />
                    <text x="50" y="485" fill="#38bdf8" fontSize="11" fontWeight="600">STORAGE BACKEND (Encrypted)</text>
                    <rect x="50" y="495" width="130" height="28" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="rgba(14, 165, 233, 0.3)" strokeWidth="1" />
                    <text x="115" y="513" textAnchor="middle" fill="#7dd3fc" fontSize="9">Consul (Raft)</text>
                    <rect x="195" y="495" width="130" height="28" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="rgba(14, 165, 233, 0.3)" strokeWidth="1" />
                    <text x="260" y="513" textAnchor="middle" fill="#7dd3fc" fontSize="9">Integrated Storage</text>
                    <rect x="340" y="495" width="130" height="28" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="rgba(14, 165, 233, 0.3)" strokeWidth="1" />
                    <text x="405" y="513" textAnchor="middle" fill="#7dd3fc" fontSize="9">PostgreSQL</text>
                    <rect x="485" y="495" width="120" height="28" rx="6" fill="rgba(14, 165, 233, 0.15)" stroke="rgba(14, 165, 233, 0.3)" strokeWidth="1" />
                    <text x="545" y="513" textAnchor="middle" fill="#7dd3fc" fontSize="9">DynamoDB</text>

                    {/* Audit Log Pipeline (side) */}
                    <rect x="660" y="465" width="210" height="65" rx="10" fill="rgba(251, 191, 36, 0.08)" stroke="rgba(251, 191, 36, 0.3)" strokeWidth="1" />
                    <text x="765" y="485" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">AUDIT LOG PIPELINE</text>
                    <text x="765" y="505" textAnchor="middle" fill="#fde68a" fontSize="9">Kafka / Syslog</text>
                    <text x="765" y="519" textAnchor="middle" fill="#fde68a" fontSize="9">S3 + SIEM + Elasticsearch</text>
                    {/* Arrow from Vault Core to Audit */}
                    <line x1="720" y1="335" x2="765" y2="465" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowYellow)" />

                    {/* Replication Layer */}
                    <rect x="30" y="555" width="840" height="65" rx="10" fill="rgba(99, 102, 241, 0.08)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="50" y="575" fill="#818cf8" fontSize="11" fontWeight="600">REPLICATION & DISASTER RECOVERY</text>
                    <rect x="50" y="585" width="160" height="28" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="130" y="603" textAnchor="middle" fill="#a5b4fc" fontSize="9">Performance Replicas</text>
                    <rect x="230" y="585" width="160" height="28" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="310" y="603" textAnchor="middle" fill="#a5b4fc" fontSize="9">DR Replicas (Standby)</text>
                    <rect x="410" y="585" width="180" height="28" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="500" y="603" textAnchor="middle" fill="#a5b4fc" fontSize="9">Cross-Region WAL Shipping</text>
                    <rect x="610" y="585" width="160" height="28" rx="6" fill="rgba(99, 102, 241, 0.15)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="690" y="603" textAnchor="middle" fill="#a5b4fc" fontSize="9">Raft Snapshot Backup</text>

                    {/* Arrow from storage to replication */}
                    <line x1="325" y1="530" x2="325" y2="555" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#arrowCyan)" />

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#34d399" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#a78bfa" />
                      </marker>
                      <marker id="arrowPink" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f472b6" />
                      </marker>
                      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#f87171" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#fbbf24" />
                      </marker>
                      <marker id="arrowCyan" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0,0 L8,3 L0,6" fill="#38bdf8" />
                      </marker>
                    </defs>

                    {/* Data flow label */}
                    <text x="450" y="660" textAnchor="middle" fill="#64748b" fontSize="10">All data encrypted in transit (mTLS) and at rest (AES-256-GCM)</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Applications connect via HTTPS/mTLS using client libraries (Go, Python, Java) or the CLI. Each client authenticates using one of several auth methods appropriate to its context: Kubernetes service accounts for pods, AppRole for CI/CD, OIDC for humans. The client library handles token renewal and secret caching, reducing load on the Vault cluster by 10-50x.',
                    },
                    {
                      title: 'Authentication Layer',
                      desc: 'Pluggable auth methods verify identity and issue a Vault token with attached policies. The token is the unified credential format -- regardless of how you authenticated (LDAP, K8s, OIDC), you get a token with a TTL and policy set. This decouples identity providers from the authorization model.',
                    },
                    {
                      title: 'Vault Core (Policy + Encryption + Routing)',
                      desc: 'The core is the security kernel. Every request passes through: (1) token validation, (2) policy evaluation (deny-by-default ACL), (3) request routing to the appropriate secret engine, (4) encryption barrier that encrypts data before storage. The encryption barrier ensures the storage backend never sees plaintext. Even if Consul is compromised, secrets remain encrypted.',
                    },
                    {
                      title: 'Secret Engines Layer',
                      desc: 'Pluggable backends that generate or store secrets. KV engine stores static key-value pairs. Database engine creates on-demand credentials. PKI engine issues X.509 certificates. Cloud IAM engine generates cloud provider tokens. Each engine is mounted at a path (e.g., secret/, pki/, database/) and operates independently.',
                    },
                    {
                      title: 'Storage Backend Layer',
                      desc: 'Durable, encrypted persistence. Consul with Raft consensus is the recommended backend for production. Integrated Storage (built-in Raft) eliminates the Consul dependency. All data is AES-256-GCM encrypted before reaching the storage backend. The backend stores only ciphertext -- it has no ability to decrypt anything.',
                    },
                    {
                      title: 'Replication and DR Layer',
                      desc: 'Performance replicas serve read requests in remote regions (EU, APAC) without crossing the WAN to the primary. DR replicas maintain a warm standby in a separate region that can be promoted in under 60 seconds. WAL shipping ensures all writes are replicated with minimal lag (sub-second in the same region, 1-5s cross-region).',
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

          {/* ============ ENCRYPTION ARCHITECTURE ============ */}
          <section id="encryption">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  Encryption Architecture
                </h2>
                <p>
                  The encryption architecture is the foundation of the entire system. It solves the bootstrapping
                  problem ("what encrypts the encryptor?") through a three-level key hierarchy and envelope
                  encryption. Understanding this hierarchy is critical for the interview.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Key Hierarchy (Three Levels)
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>Key Name</th>
                        <th>Protected By</th>
                        <th>Purpose</th>
                        <th>Rotation Period</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f87171' }}>Level 0 (Root)</td>
                        <td>Master Key</td>
                        <td>Shamir shares or HSM seal wrap</td>
                        <td>Encrypts the encryption key. Never leaves memory (or HSM). Reconstructed during unseal.</td>
                        <td>Annually or on compromise</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Level 1</td>
                        <td>Encryption Key (Keyring)</td>
                        <td>Master Key (AES-256-GCM)</td>
                        <td>Encrypts all data encryption keys and direct storage entries. Stored encrypted in the storage backend.</td>
                        <td>Quarterly (configurable)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#34d399' }}>Level 2</td>
                        <td>Data Encryption Keys (DEKs)</td>
                        <td>Encryption Key</td>
                        <td>Per-secret or per-path encryption keys. Each secret engine may have its own DEK for isolation.</td>
                        <td>Monthly or per-engine policy</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Envelope Encryption Flow
                </h3>
                <p>
                  When an application writes a secret (e.g., <code>secret/data/myapp/db-password</code>), the
                  following encryption chain executes:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Generate or Retrieve DEK',
                      desc: 'The encryption barrier checks if a DEK exists for this path. If not, it generates a new AES-256 key. The DEK is cached in memory for performance.',
                    },
                    {
                      title: 'Encrypt Secret with DEK',
                      desc: 'The plaintext secret is encrypted using the DEK with AES-256-GCM (authenticated encryption). The ciphertext includes a nonce and authentication tag to prevent tampering. Result: encrypted_secret = AES-GCM(DEK, plaintext).',
                    },
                    {
                      title: 'Encrypt DEK with Encryption Key',
                      desc: 'The DEK itself is encrypted using the current encryption key from the keyring. Result: wrapped_DEK = AES-GCM(encryption_key, DEK). This is the "envelope" -- the DEK is wrapped.',
                    },
                    {
                      title: 'Store Encrypted Bundle',
                      desc: 'The storage backend receives: wrapped_DEK + encrypted_secret + metadata (version, timestamp, key version). The storage backend NEVER sees any plaintext. Even a full database dump reveals nothing.',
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
                  Seal/Unseal Mechanism
                </h3>
                <p>
                  When a Vault server starts, it is in a <strong>sealed state</strong>. In this state, it has
                  access to the encrypted storage but <strong>cannot decrypt anything</strong> because the master
                  key is not in memory. The unseal process reconstructs the master key:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Unseal Method</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shamir Secret Sharing</td>
                        <td>Master key split into N shares (e.g., 5). M shares needed to reconstruct (e.g., 3). Operators provide shares one at a time via CLI/API.</td>
                        <td>No external dependency. True M-of-N trust model. Compliant with strictest security policies.</td>
                        <td>Requires human intervention on every restart. Does not work for auto-scaling or Kubernetes pod restarts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auto-Unseal (HSM)</td>
                        <td>Master key is encrypted ("seal wrapped") by an HSM or cloud KMS key. On startup, Vault calls the HSM to decrypt the master key.</td>
                        <td>Fully automated. Works with Kubernetes. Supports auto-scaling.</td>
                        <td>Adds dependency on HSM/KMS availability. If the HSM is down, Vault cannot unseal. Cloud KMS adds cross-service dependency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Transit Auto-Unseal</td>
                        <td>A secondary Vault cluster holds the seal wrapping key. The primary calls the secondary transit engine to unwrap.</td>
                        <td>No cloud KMS dependency. Keeps everything within Vault ecosystem.</td>
                        <td>Circular dependency risk: if both clusters are down, neither can unseal the other. Requires careful bootstrapping.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Key Rotation Without Downtime
                </h3>
                <p>
                  Key rotation is where envelope encryption pays dividends. When rotating the encryption key:
                </p>
                <ul className="inline-list">
                  <li><strong>New key added to keyring:</strong> A new encryption key (version N+1) is generated and added to the keyring. The keyring now contains both old and new keys.</li>
                  <li><strong>New writes use new key:</strong> All new encryption operations use key version N+1. The key version is stored alongside the ciphertext.</li>
                  <li><strong>Old data remains readable:</strong> When decrypting, the system reads the key version from metadata and uses the corresponding key from the keyring. No re-encryption needed.</li>
                  <li><strong>Background re-wrapping (optional):</strong> A background process can gradually re-encrypt old DEKs with the new key. This is not urgent -- the old key still works -- but reduces the window of exposure if the old key is somehow compromised.</li>
                  <li><strong>Old key retirement:</strong> After all data is re-wrapped, the old key can be removed from the keyring. This typically happens after 2-3 rotation cycles.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Re-Encrypt Everything on Rotation?</strong>
                    <br />
                    With 10M secrets and an average encryption operation taking 0.1ms, re-encrypting everything
                    would take ~17 minutes of sustained crypto operations. During this time, the system is under
                    heavy load and vulnerable to performance degradation. Envelope encryption avoids this entirely:
                    only the keyring entry (a few hundred bytes) is re-encrypted with the new master key. The 10M
                    secrets are untouched. This is O(1) vs O(N) -- a fundamental algorithmic improvement.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTHENTICATION & ACCESS CONTROL ============ */}
          <section id="auth-access">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Authentication and Access Control
                </h2>
                <p>
                  Authentication answers "who are you?" and authorization answers "what can you do?"
                  The secrets management system decouples these concerns through a token-based architecture
                  where multiple auth methods produce a unified token format.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Authentication Methods
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Auth Method</th>
                        <th>Use Case</th>
                        <th>How It Works</th>
                        <th>Token TTL</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AppRole</td>
                        <td>Machine-to-machine (CI/CD, scripts)</td>
                        <td>Two-part credential: role_id (public, like a username) + secret_id (private, like a password). Secret_id can be single-use for maximum security.</td>
                        <td>15 min - 1 hour</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><TechTooltip techId="kubernetes">Kubernetes</TechTooltip></td>
                        <td>Pods in K8s clusters</td>
                        <td>Pod presents its ServiceAccount JWT to Vault. Vault validates the JWT against the K8s API server. No secrets need to be injected into the pod at all.</td>
                        <td>Pod lifetime (tied to SA token)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OIDC/JWT</td>
                        <td>Human operators via SSO</td>
                        <td>Redirects to identity provider (Okta, Azure AD). After OIDC flow, Vault maps OIDC claims to policies. Supports MFA via the identity provider.</td>
                        <td>8 hours (workday session)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LDAP</td>
                        <td>Legacy enterprise environments</td>
                        <td>Binds to LDAP directory. Maps LDAP groups to Vault policies. Supports Active Directory.</td>
                        <td>8 hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AWS IAM</td>
                        <td>EC2 instances, Lambda functions</td>
                        <td>Instance presents its IAM role credentials. Vault calls AWS STS to verify. Zero-configuration for AWS workloads.</td>
                        <td>1 hour</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TLS Certificates</td>
                        <td>Services with existing PKI</td>
                        <td>Client presents a TLS certificate during mTLS handshake. Vault validates against a trusted CA chain.</td>
                        <td>Certificate validity period</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Policy Engine (Authorization)
                </h3>
                <p>
                  Policies are path-based ACL rules written in HCL (HashiCorp Configuration Language) or JSON.
                  The system is <strong>deny-by-default</strong>: a token with no policies can access nothing.
                  Policies are attached to tokens at authentication time.
                </p>

                <div style={{ background: 'rgba(15, 23, 42, 0.8)', borderRadius: 12, padding: 20, marginTop: 16, border: '1px solid rgba(99, 102, 241, 0.2)', overflowX: 'auto' }}>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.7 }}>
{`# Policy: "payments-team"
# Grants read access to payment secrets, deny access to PII

path "secret/data/payments/*" {
  capabilities = ["read", "list"]
}

path "secret/data/payments/+/config" {
  capabilities = ["read", "update"]
  # '+' matches a single path segment (any payment service)
}

path "database/creds/payments-db" {
  capabilities = ["read"]
  # Generate dynamic database credentials
}

path "pki/issue/payments-tls" {
  capabilities = ["update"]
  # Issue TLS certificates for payment services
}

# Explicit deny overrides any allow
path "secret/data/pii/*" {
  capabilities = ["deny"]
}`}
                  </pre>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Token Lifecycle
                </h3>
                <p>
                  Every authenticated session is represented by a token with specific properties:
                </p>
                <ul className="inline-list">
                  <li><strong>TTL (Time-to-Live):</strong> Token expires after this duration unless renewed. Typical values: 15 minutes for CI/CD, 1 hour for services, 8 hours for humans.</li>
                  <li><strong>Max TTL:</strong> Absolute upper bound. Even with renewals, the token cannot live beyond this. Forces re-authentication, which revalidates the identity against the auth backend.</li>
                  <li><strong>Policies:</strong> Set of policies (ACL rules) attached to the token. Determined by the auth method based on the authenticated identity.</li>
                  <li><strong>Orphan vs. Child:</strong> Child tokens are revoked when the parent is revoked (tree revocation). Orphan tokens are independent. Service tokens are typically orphan to prevent cascade revocation from operator logout.</li>
                  <li><strong>Periodic Tokens:</strong> Never expire as long as they are renewed within the TTL window. Used for long-running services that should not need to re-authenticate. Revocation is the only way to invalidate them.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Security Design Decision: Deny-by-Default</strong>
                    <br />
                    Most systems default to "allow unless denied" (e.g., network firewalls). A secrets manager
                    MUST default to "deny unless explicitly allowed." This means every path is inaccessible
                    until a policy grants it. A typo in a policy results in access denied (safe failure) rather
                    than unintended access (unsafe failure). This principle extends to the root token, which should
                    be generated during initialization and then revoked after initial setup. Running production
                    with a root token is the equivalent of running a database as root user.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECRET ENGINES ============ */}
          <section id="secret-engines">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Secret Engines
                </h2>
                <p>
                  Secret engines are pluggable components mounted at specific paths that either store,
                  generate, or transform secrets. Each engine is isolated: mounting a KV engine at{' '}
                  <code>secret/</code> and a database engine at <code>database/</code> creates two independent
                  subsystems with separate encryption and access control.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  KV (Key-Value) Secret Engine
                </h3>
                <p>
                  The simplest engine. Stores arbitrary key-value pairs with versioning. Version 2 (KV v2) supports:
                </p>
                <ul className="inline-list">
                  <li><strong>Versioned secrets:</strong> Up to N versions retained (configurable, default 10). Enables rollback if a bad secret is deployed.</li>
                  <li><strong>Check-and-set (CAS):</strong> Optimistic concurrency control. Write only succeeds if the current version matches the expected version. Prevents concurrent overwrites.</li>
                  <li><strong>Soft delete:</strong> Deleted versions are marked as destroyed but retained for audit. Hard delete permanently removes data.</li>
                  <li><strong>Metadata separation:</strong> Metadata (creation time, version, custom metadata) is stored at a separate path from the secret data. This allows listing secrets without reading their values.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  PKI (Public Key Infrastructure) Engine
                </h3>
                <p>
                  Issues X.509 certificates for <TechTooltip techId="grpc">mTLS</TechTooltip> service mesh, HTTPS endpoints,
                  and code signing. Eliminates the need for manual certificate management:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Purpose</th>
                        <th>TTL</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Root CA</td>
                        <td>Offline root certificate. Signs intermediate CAs. Stored in HSM, never exposed to network. Rotation: 10-20 years.</td>
                        <td>10-20 years</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Intermediate CA</td>
                        <td>Online CA managed by Vault. Signs leaf certificates. If compromised, revoke and re-issue from root CA.</td>
                        <td>1-5 years</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Leaf Certificates</td>
                        <td>Per-service certificates for mTLS. Auto-renewed before expiry. Short TTLs reduce revocation needs.</td>
                        <td>24-72 hours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Database Credential Engine
                </h3>
                <p>
                  Generates unique, short-lived credentials for <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>,
                  MySQL, MongoDB, and other databases. Each application gets its own username/password pair:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Application Requests Credentials',
                      desc: 'App calls GET /v1/database/creds/my-role. Vault authenticates the token and checks the policy.',
                    },
                    {
                      title: 'Vault Generates Unique Credentials',
                      desc: 'Vault connects to the target database using a pre-configured root connection. Executes a creation statement: CREATE ROLE "v-app-my-role-xyz" WITH LOGIN PASSWORD \'random\' VALID UNTIL \'2024-01-01T01:00:00Z\'.',
                    },
                    {
                      title: 'Lease Created and Tracked',
                      desc: 'Vault creates a lease (e.g., 1 hour TTL) and returns the credentials. The lease ID is stored in the lease manager for tracking.',
                    },
                    {
                      title: 'Credential Revocation on Expiry',
                      desc: 'When the lease expires (or is manually revoked), Vault connects to the database and executes: DROP ROLE "v-app-my-role-xyz". The credential ceases to exist.',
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
                  Cloud IAM Engine
                </h3>
                <p>
                  Generates temporary credentials for AWS, GCP, and Azure. Instead of distributing long-lived
                  cloud access keys, applications request short-lived credentials:
                </p>
                <ul className="inline-list">
                  <li><strong>AWS:</strong> Generates STS temporary credentials (access key + secret key + session token) with a specified IAM role. TTL: 15 min to 12 hours.</li>
                  <li><strong>GCP:</strong> Generates OAuth2 access tokens or service account keys. Supports rolesets for fine-grained IAM binding.</li>
                  <li><strong>Azure:</strong> Generates service principal credentials with role assignments. Supports managed identity integration.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Dynamic Secrets Are Superior to Static Secrets</strong>
                    <br />
                    Static database passwords are shared across all instances of a service. If one instance is
                    compromised, the attacker has the same credential as every other instance -- and you cannot
                    revoke it without updating all instances simultaneously. Dynamic secrets give each instance
                    a unique credential with a short TTL. If compromised, revoke that single credential. No other
                    instance is affected. The blast radius of a compromise shrinks from "entire service" to
                    "one container for one hour."
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DYNAMIC SECRETS & LEASE MANAGEMENT ============ */}
          <section id="dynamic-secrets">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⏱️</span>
                  Dynamic Secrets and Lease Management
                </h2>
                <p>
                  The lease system is the lifecycle manager for all dynamic secrets. Every dynamically generated
                  credential (database user, cloud token, PKI certificate) is associated with a lease that tracks
                  its TTL, renewal state, and revocation status.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Lease Lifecycle
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Description</th>
                        <th>Client Action</th>
                        <th>System Behavior</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#34d399' }}>Active</td>
                        <td>Credential is valid and in use. Lease TTL counting down.</td>
                        <td>Use credential normally. Optionally renew before TTL expires.</td>
                        <td>Lease timer running. No action until expiry or renewal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>Renewed</td>
                        <td>Client requested TTL extension. Lease extended to new TTL (up to max TTL).</td>
                        <td>PUT /v1/sys/leases/renew with lease_id and requested increment.</td>
                        <td>Reset TTL timer. Do not exceed max_ttl. Log renewal event.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Grace Period</td>
                        <td>TTL expired but grace window allows last-chance renewal.</td>
                        <td>Urgently renew or prepare for credential loss.</td>
                        <td>Short window (default 15s) before revocation is triggered.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Revoked</td>
                        <td>Credential destroyed on the target system (database DROP USER, etc.).</td>
                        <td>Must re-authenticate and request new credentials.</td>
                        <td>Execute revocation statement. Remove lease from store. Log revocation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Force Revoked</td>
                        <td>Emergency revocation triggered by operator (e.g., security incident).</td>
                        <td>Immediate credential invalidation. No grace period.</td>
                        <td>Revoke all leases under a path prefix. Bulk revocation for incident response.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Lease TTL Configuration
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Secret Type</th>
                        <th>Default TTL</th>
                        <th>Max TTL</th>
                        <th>Rationale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database credentials</td>
                        <td><code>1 hour</code></td>
                        <td><code>24 hours</code></td>
                        <td>Short enough to limit blast radius, long enough to avoid excessive credential churn on the database.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AWS STS tokens</td>
                        <td><code>1 hour</code></td>
                        <td><code>12 hours</code></td>
                        <td>AWS STS maximum session duration. Shorter is better for production; longer for development.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PKI certificates</td>
                        <td><code>72 hours</code></td>
                        <td><code>720 hours (30 days)</code></td>
                        <td>Short-lived certs reduce need for CRL/OCSP. Services renew at 2/3 of TTL.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vault tokens</td>
                        <td><code>15 min - 1 hour</code></td>
                        <td><code>24 hours</code></td>
                        <td>Token compromise window minimized. Client libraries handle transparent renewal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV secrets (static)</td>
                        <td><code>No lease</code></td>
                        <td><code>N/A</code></td>
                        <td>Static secrets do not expire. Rotation is managed externally or via rotation policies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Lease Store Design
                </h3>
                <p>
                  The lease store must handle high write throughput (3,000+ writes/second for renewals) and
                  support efficient range queries (find all leases expiring in the next 60 seconds):
                </p>
                <ul className="inline-list">
                  <li><strong>Storage format:</strong> Leases stored at <code>sys/expire/id/LEASE_ID</code> with expiry timestamp as indexed metadata. This enables prefix-based revocation (revoke all leases under <code>database/creds/payments-db/</code>).</li>
                  <li><strong>Expiry heap:</strong> In-memory min-heap ordered by expiry timestamp. The lease manager pops expired leases every second and triggers revocation. This avoids scanning all leases on every tick.</li>
                  <li><strong>Irrevocable leases:</strong> If a revocation fails (e.g., database is unreachable), the lease is marked as irrevocable and retried with exponential backoff. An alert is raised for manual intervention.</li>
                  <li><strong>Lease count limits:</strong> Configurable maximum (default 300,000). Prevents runaway dynamic secret generation from exhausting storage and memory. Returns HTTP 429 when limit is reached.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Orphaned Credential Problem</strong>
                    <br />
                    What happens if Vault creates a database user but crashes before recording the lease?
                    The credential exists on the database but Vault does not know about it -- an orphaned
                    credential. Solution: the rollback manager. Before creating the credential, Vault writes
                    a "write-ahead log" entry. If a crash occurs, on restart the rollback manager reads pending
                    operations and cleans up orphans. This is the same pattern databases use for crash recovery
                    (WAL/redo logs).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUDIT LOGGING & COMPLIANCE ============ */}
          <section id="audit-compliance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📋</span>
                  Audit Logging and Compliance
                </h2>
                <p>
                  Audit logging in a secrets management system is not optional -- it is a compliance requirement
                  for SOC 2, PCI DSS, HIPAA, and FedRAMP. Every single operation (authentication, secret read,
                  secret write, policy change, seal/unseal) must be logged with enough detail for forensic
                  analysis while never exposing actual secret values.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Log Architecture
                </h3>
                <p>
                  Vault supports multiple simultaneous audit devices. The critical design property:
                  <strong> if ALL configured audit devices fail to log an entry, the request is denied</strong>.
                  This means Vault will refuse to serve a secret rather than serve it without an audit trail.
                  Security trumps availability in this specific case.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Audit Device</th>
                        <th>Sink</th>
                        <th>Use Case</th>
                        <th>Volume Handling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>File</td>
                        <td>Local JSON file</td>
                        <td>Simple deployments. Log rotation via logrotate.</td>
                        <td>Limited by disk I/O. At 58K ops/s, generates ~5 TB/day. Requires fast NVMe storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Syslog</td>
                        <td>Syslog daemon (rsyslog, syslog-ng)</td>
                        <td>Enterprise environments with existing syslog infrastructure.</td>
                        <td>Syslog can buffer and forward. UDP risks message loss; TCP adds latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Socket</td>
                        <td>TCP/UDP socket</td>
                        <td>Streaming to <TechTooltip techId="kafka">Kafka</TechTooltip>, Fluentd, or custom collectors.</td>
                        <td>Best for high-volume. Kafka handles 5 TB/day easily with proper partitioning.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Log Entry Structure
                </h3>
                <div style={{ background: 'rgba(15, 23, 42, 0.8)', borderRadius: 12, padding: 20, marginTop: 16, border: '1px solid rgba(99, 102, 241, 0.2)', overflowX: 'auto' }}>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.7 }}>
{`{
  "time": "2024-01-15T10:23:45.123Z",
  "type": "response",
  "auth": {
    "client_token": "hmac-sha256:abc123...",
    "accessor": "hmac-sha256:def456...",
    "display_name": "kubernetes-payments-api",
    "policies": ["payments-read", "default"],
    "token_type": "service",
    "token_ttl": 3600
  },
  "request": {
    "id": "req-uuid-789",
    "operation": "read",
    "path": "secret/data/payments/stripe-key",
    "remote_address": "10.0.5.42",
    "namespace": "production/"
  },
  "response": {
    "data": {
      "stripe_api_key": "hmac-sha256:ghi789..."
    }
  }
}`}
                  </pre>
                </div>
                <p style={{ marginTop: 16 }}>
                  Notice: secret values are <strong>HMAC-hashed</strong> in audit logs, not logged in plaintext.
                  The HMAC allows correlation (same secret produces same hash) without exposing the value.
                  Token accessors are also hashed to prevent audit log compromise from enabling token reuse.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Pipeline at Scale
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Vault Audit Device',
                      desc: 'Writes audit entries to a socket or file. At 58K ops/s, this produces ~67 MB/s of JSON. The audit device is synchronous -- the request blocks until at least one device confirms the write.',
                    },
                    {
                      title: 'Kafka Ingestion',
                      desc: 'Audit entries flow to a Kafka topic (e.g., vault-audit) with 32 partitions. Kafka handles the burst capacity and provides durability. Retention: 7 days for hot replay, then archived.',
                    },
                    {
                      title: 'Stream Processing',
                      desc: 'A stream processor (Flink or Kafka Streams) applies real-time alerting rules: "alert if more than 100 failed auth attempts from one IP in 60 seconds" or "alert if root token is used."',
                    },
                    {
                      title: 'Long-Term Storage',
                      desc: 'Audit logs are archived to S3 (or equivalent object storage) in Parquet format, partitioned by date. Retention: 7 years for SOC 2 compliance, indefinite for some regulated industries. Cost at 1.8 PB/year: ~$42K/year on S3 Standard, ~$7K/year on S3 Glacier.',
                    },
                    {
                      title: 'SIEM Integration',
                      desc: 'Kafka consumer writes to Splunk, Elastic SIEM, or Sentinel for security analysts. Provides searchable dashboards, anomaly detection, and incident response workflows.',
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
                    <strong>Critical Design Choice: Audit Blocking Semantics</strong>
                    <br />
                    Vault's decision to block requests when audit logging fails is controversial. It means a
                    Kafka outage (if Kafka is the only audit device) would make Vault refuse ALL requests.
                    The mitigation: <strong>always configure at least two audit devices</strong>. A primary
                    (Kafka socket) and a fallback (local file). The request succeeds if ANY device logs it.
                    This provides both streaming ingestion and a local safety net.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HA & DISASTER RECOVERY ============ */}
          <section id="ha-dr">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏥</span>
                  High Availability and Disaster Recovery
                </h2>
                <p>
                  HA for a secrets manager is uniquely challenging because of the seal state. Unlike a typical
                  web service where any replica can serve requests, a Vault node must be unsealed before it can
                  do anything useful. This creates a two-dimensional availability problem: the node must be (1)
                  running and (2) unsealed.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  HA Topology: Active/Standby with Raft
                </h3>
                <p>
                  The production HA topology uses <TechTooltip techId="consul">Integrated Raft Storage</TechTooltip> with
                  an active/standby model:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Node Role</th>
                        <th>Responsibilities</th>
                        <th>Count</th>
                        <th>Failure Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#34d399' }}>Active (Leader)</td>
                        <td>Handles all reads and writes. Manages leases, generates dynamic secrets, signs certificates.</td>
                        <td>1</td>
                        <td>Standby promoted in 1-5 seconds via Raft leader election. Brief interruption for in-flight requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#60a5fa' }}>Standby (Voter)</td>
                        <td>Forwards requests to active node. Participates in Raft consensus. Ready for immediate promotion.</td>
                        <td>2-4</td>
                        <td>Reduced redundancy. Raft quorum maintained as long as N/2+1 nodes remain.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#fbbf24' }}>Performance Standby</td>
                        <td>Serves read requests locally. Writes forwarded to active. Reduces active node load by 60-80%.</td>
                        <td>0-10 (per region)</td>
                        <td>Read traffic shifts to active or other standbys. No data loss.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Failover Timeline
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Event</th>
                        <th>Time</th>
                        <th>What Happens</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>T+0s</td>
                        <td>Active node failure detected</td>
                        <td>Raft heartbeat timeout (default 1 second). Remaining nodes detect missing leader.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>T+1-3s</td>
                        <td>Leader election</td>
                        <td>Raft election timeout triggers. Standby nodes vote. New leader elected within 1-2 election rounds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>T+3-5s</td>
                        <td>New active node ready</td>
                        <td>New leader loads seal state, rebuilds in-memory caches (lease heap, token store). Auto-unseal triggers if configured.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>T+5s</td>
                        <td>Service restored</td>
                        <td>Load balancer health check passes. Client requests route to new active node. Total downtime: 3-5 seconds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Disaster Recovery (Cross-Region)
                </h3>
                <p>
                  DR replication maintains a warm standby cluster in a separate region for catastrophic failures
                  (entire region outage, data center loss):
                </p>
                <ul className="inline-list">
                  <li><strong>Replication mode:</strong> Asynchronous WAL streaming from primary to DR secondary. The secondary continuously applies write-ahead log entries but does not serve traffic.</li>
                  <li><strong>Replication lag:</strong> Typically 1-5 seconds cross-region. During a failover, up to 5 seconds of recent writes may be lost. This is acceptable because the alternative (synchronous cross-region replication) adds 50-100ms to every write.</li>
                  <li><strong>Promotion process:</strong> An operator runs <code>vault operator raft autopilot promote</code> on the DR secondary. The cluster promotes to active, generates a new root token, and begins serving traffic. Total promotion time: 30-60 seconds including DNS update.</li>
                  <li><strong>Split-brain prevention:</strong> The promoted DR cluster generates a new cluster ID. If the old primary comes back online, it cannot rejoin as active -- it must be demoted to a secondary and re-synced. This prevents two clusters from both thinking they are primary.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Backup and Recovery Strategy
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Backup Type</th>
                        <th>Frequency</th>
                        <th>RPO</th>
                        <th>RTO</th>
                        <th>Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raft Snapshot</td>
                        <td>Hourly (automated)</td>
                        <td>1 hour</td>
                        <td>15-30 minutes</td>
                        <td><TechTooltip techId="aws-s3">S3</TechTooltip> with versioning and cross-region replication</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WAL Streaming (DR)</td>
                        <td>Continuous</td>
                        <td>1-5 seconds</td>
                        <td>30-60 seconds</td>
                        <td>DR secondary cluster (separate region)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Seal Key Backup</td>
                        <td>On generation/rotation</td>
                        <td>N/A</td>
                        <td>Manual (requires M-of-N operators)</td>
                        <td>Physical safe deposit boxes, separate from data backups</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Critical Insight: Backups Are Useless Without Unseal Keys</strong>
                    <br />
                    A Raft snapshot contains only encrypted data. Without the master key (which requires Shamir
                    shares or HSM access), the backup is indistinguishable from random bytes. This is by design:
                    a stolen backup reveals nothing. But it also means your disaster recovery plan MUST include
                    the unseal key distribution. Store Shamir shares in geographically distributed physical safes,
                    not in the same data center as the Vault cluster. If you lose both the data and the keys,
                    recovery is impossible.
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
                  The API follows REST conventions with a versioned prefix (<code>/v1/</code>). All endpoints
                  require authentication via an <code>X-Vault-Token</code> header (except auth endpoints and
                  health checks). Responses include lease information for dynamic secrets.
                </p>

                <div style={{ background: 'rgba(15, 23, 42, 0.8)', borderRadius: 12, padding: 20, marginTop: 20, border: '1px solid rgba(99, 102, 241, 0.2)', overflowX: 'auto' }}>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', lineHeight: 1.7 }}>
{`# ========== STATIC SECRET OPERATIONS ==========

# Write a secret (KV v2)
POST /v1/secret/data/{path}
Headers: X-Vault-Token: s.AbCdEf123456
Body: {
  "options": { "cas": 3 },
  "data": { "api_key": "sk_live_abc123", "region": "us-east-1" }
}
Response: { "data": { "version": 4, "created_time": "2024-01-15T10:00:00Z" } }

# Read a secret
GET /v1/secret/data/{path}?version=4
Response: {
  "lease_id": "",
  "renewable": false,
  "data": {
    "data": { "api_key": "sk_live_abc123", "region": "us-east-1" },
    "metadata": { "version": 4, "created_time": "...", "destroyed": false }
  }
}

# ========== DYNAMIC SECRET OPERATIONS ==========

# Generate database credentials
GET /v1/database/creds/{role-name}
Response: {
  "lease_id": "database/creds/payments-db/abc123",
  "lease_duration": 3600,
  "renewable": true,
  "data": {
    "username": "v-approle-payments-abc123",
    "password": "A1b2C3d4E5-random-generated"
  }
}

# Renew a lease
PUT /v1/sys/leases/renew
Body: { "lease_id": "database/creds/payments-db/abc123", "increment": 3600 }
Response: { "lease_id": "...", "lease_duration": 3600, "renewable": true }

# Revoke a lease
PUT /v1/sys/leases/revoke
Body: { "lease_id": "database/creds/payments-db/abc123" }

# ========== PKI OPERATIONS ==========

# Issue a certificate
POST /v1/pki/issue/{role-name}
Body: {
  "common_name": "payments.service.internal",
  "alt_names": "payments.svc.cluster.local",
  "ttl": "72h"
}
Response: {
  "lease_id": "pki/issue/internal-tls/def456",
  "data": {
    "certificate": "-----BEGIN CERTIFICATE-----...",
    "private_key": "-----BEGIN RSA PRIVATE KEY-----...",
    "ca_chain": ["-----BEGIN CERTIFICATE-----..."],
    "serial_number": "39:dd:2e:90:..."
  }
}

# ========== SYSTEM OPERATIONS ==========

# Unseal (Shamir)
PUT /v1/sys/unseal
Body: { "key": "shamir-share-1-base64-encoded" }
Response: { "sealed": true, "t": 3, "n": 5, "progress": 1 }

# Health check
GET /v1/sys/health
Response: 200 (active), 429 (standby), 472 (DR secondary), 503 (sealed)`}
                  </pre>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>API Design Insight: Health Check Status Codes</strong>
                    <br />
                    The health endpoint returns different HTTP status codes for different states (200 for active,
                    429 for standby, 503 for sealed). This allows load balancers to route traffic only to the
                    active node without custom health check logic. A sealed node returns 503, so the load balancer
                    automatically removes it from the pool. This is a brilliant example of HTTP semantics enabling
                    infrastructure automation.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. Identifying them proactively and designing mitigations is what
                  separates a senior engineer from someone who has only read about systems but never operated them.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Without Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Active Node</td>
                        <td>All writes and most reads go through one node. At 50K QPS, CPU becomes the bottleneck.</td>
                        <td>Performance standbys serve read traffic locally. Only writes and dynamic secret generation hit the active node. Reduces active load by 60-80%.</td>
                        <td>Active node saturates at ~15K QPS. All clients experience degraded latency. Timeouts cascade.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lease Explosion</td>
                        <td>Runaway automation creates millions of dynamic secrets. Lease store grows unbounded. Expiry heap consumes all memory.</td>
                        <td>Configure max_lease_count (default 300K). Set aggressive default TTLs. Monitor lease count via <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics. Alert at 80% of limit.</td>
                        <td>OOM kill on Vault process. All dynamic secrets become untrackable. Orphaned credentials on all databases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unseal After Crash</td>
                        <td>Active node crashes. New leader elected but needs unsealing (if not using auto-unseal).</td>
                        <td>Always use auto-unseal (HSM or cloud KMS) in production. Standby nodes are pre-unsealed and ready for immediate promotion.</td>
                        <td>3 AM page. 3 operators must each enter their Shamir share. Downtime: 15-45 minutes while finding available operators.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Backpressure</td>
                        <td>Audit sink (Kafka) is slow or unavailable. Vault blocks requests until audit succeeds.</td>
                        <td>Configure two audit devices (Kafka + local file). Request succeeds if ANY device logs it. Local file provides buffer during Kafka outages.</td>
                        <td>Complete Vault unavailability during Kafka maintenance window. Every application in the infrastructure fails to authenticate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database Backend Slowdown</td>
                        <td>Dynamic secret generation involves calling external databases. If the target database is slow, credential generation blocks.</td>
                        <td>Connection pooling with timeouts on database engine connections. Circuit breaker pattern: after N failures, fast-fail for M seconds. Separate connection pools per database role.</td>
                        <td>One slow database causes thread pool exhaustion in Vault. Dynamic secrets for ALL databases become slow or unavailable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Certificate Signing Storm</td>
                        <td>All services request new certificates simultaneously (e.g., after a CA rotation or mass restart).</td>
                        <td>Stagger certificate expiry with jitter (renew at random point between 50-75% of TTL). Rate limit PKI issuance endpoint. Cache intermediate CA signing key in memory.</td>
                        <td>PKI engine overwhelmed. Certificate issuance latency spikes to 30+ seconds. Services cannot establish mTLS connections.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the "unseal after crash" problem demonstrates you understand the
                    operational reality of running a secrets manager. Say: "The biggest operational risk in this
                    design is the seal state during failures. Here is why auto-unseal via HSM is non-negotiable
                    in production, and here is the fallback plan if the HSM itself is unavailable..."
                    This instantly signals senior-level thinking.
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
                  making the "right" choice -- it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active/standby over multi-active</td>
                        <td>Simpler consistency model. No distributed locking needed. Single source of truth for seal state and lease tracking.</td>
                        <td>Write throughput limited to one node. Cannot horizontally scale writes.</td>
                        <td>Secrets workloads are read-heavy (10:1 ratio). Performance standbys handle reads. Write bottleneck only appears above ~15K write QPS, which is rare.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Envelope encryption over direct encryption</td>
                        <td>O(1) key rotation instead of O(N). Key hierarchy enables fine-grained key management. DEK isolation per engine.</td>
                        <td>Additional complexity. More keys to manage. Extra decryption layer adds ~0.05ms per operation.</td>
                        <td>Without envelope encryption, rotating a key for 10M secrets takes 17+ minutes of sustained crypto. With it, rotation is instant. The 0.05ms overhead is invisible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blocking audit over async audit</td>
                        <td>Guarantee: every served secret has an audit trail. Zero compliance gaps. Forensic completeness.</td>
                        <td>Audit failure causes service outage. Adds latency to every request (audit write on critical path).</td>
                        <td>For a secrets manager, unaudited access is worse than no access. A secret served without an audit trail is a compliance violation that can result in regulatory fines exceeding the cost of downtime.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Short-lived dynamic secrets over long-lived static secrets</td>
                        <td>Minimal blast radius on compromise. Automatic credential rotation. No shared secrets across instances.</td>
                        <td>Higher system complexity. More write load. Dependency on Vault availability for credential renewal.</td>
                        <td>A compromised static credential gives indefinite access until manually rotated (often days). A compromised dynamic credential expires in 1 hour automatically. The reduction in incident severity justifies the complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Integrated Raft over external Consul</td>
                        <td>Single binary deployment. No Consul cluster to manage. Fewer moving parts in production.</td>
                        <td>Lose Consul service discovery, health checking, and KV features. Must manage Raft cluster directly.</td>
                        <td>Running a 5-node Consul cluster alongside a 5-node Vault cluster doubles the operational surface. Most teams use <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for service discovery anyway, making Consul redundant for that purpose.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HSM auto-unseal over Shamir</td>
                        <td>Fully automated restarts. Compatible with auto-scaling and Kubernetes. No human intervention needed.</td>
                        <td>Dependency on HSM/cloud KMS availability. If the HSM is compromised, the attacker can unseal any cluster using that HSM.</td>
                        <td>Operational reality: Shamir-based unsealing means every pod restart, every kernel update, every failover requires human operators to provide key shares. In a Kubernetes environment with 100+ pod restarts per day, this is not feasible.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Security vs. Availability Trade-off</strong>
                    <br />
                    A secrets management system lives in constant tension between security and availability.
                    Maximum security would mean: Shamir-only unseal, no caching, synchronous audit to three
                    separate sinks, and 5-minute token TTLs. Maximum availability would mean: auto-unseal,
                    aggressive caching, async audit, and 24-hour tokens. The right balance depends on the
                    organization threat model and regulatory requirements.
                    <br /><br />
                    For most enterprises: HSM auto-unseal (availability) + blocking audit with dual sinks
                    (security) + 1-hour default TTLs (balance) + performance standbys (availability) is the
                    sweet spot that satisfies both SOC 2 auditors and on-call engineers.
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
                  <li><span>1.</span>"Vault Architecture" - HashiCorp Official Documentation (Seal/Unseal, Storage Backends, HA)</li>
                  <li><span>2.</span>"How to Share a Secret" by Adi Shamir (1979) - Original paper on Shamir Secret Sharing</li>
                  <li><span>3.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 5-7 on Replication and Consensus</li>
                  <li><span>4.</span>"Envelope Encryption" - AWS KMS Documentation (key hierarchy and wrapping concepts)</li>
                  <li><span>5.</span>"HashiCorp Vault Internals" - HashiCorp Learn (barrier, token store, expiration manager)</li>
                  <li><span>6.</span>"Zero Trust Networks" by Evan Gilman and Doug Barth (O'Reilly) - Identity-based security model</li>
                  <li><span>7.</span>"Raft Consensus Algorithm" by Diego Ongaro and John Ousterhout - Raft paper (leader election, log replication)</li>
                  <li><span>8.</span>"Netflix Secrets Management" - Netflix Tech Blog (large-scale Vault deployment patterns)</li>
                  <li><span>9.</span>"PKCS #11: Cryptographic Token Interface Standard" - OASIS (HSM integration specification)</li>
                  <li><span>10.</span>"NIST SP 800-57: Recommendation for Key Management" - Key lifecycle and rotation best practices</li>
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
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'consul', name: 'Consul', icon: '🔍' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'consistent-hashing', name: 'Consistent Hashing', icon: '#️⃣' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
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

export default SecretsManagement;
