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
  { id: 'git-source-of-truth', label: 'Git as Single Source of Truth' },
  { id: 'reconciliation', label: 'Reconciliation Loop Design' },
  { id: 'multi-environment', label: 'Multi-Environment Management' },
  { id: 'drift-detection', label: 'Drift Detection & Remediation' },
  { id: 'secrets', label: 'Secrets Management' },
  { id: 'multi-cluster', label: 'Multi-Cluster & Multi-Tenant' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function GitOpsPlatform() {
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
            <span className="problem-detail__difficulty problem-detail__difficulty--medium">
              Medium
            </span>
            <h1 className="problem-detail__title">Design a GitOps Workflow Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 45 min read</span>
              <span className="problem-detail__meta-item">🏢 Weaveworks, Intuit, Google, Red Hat, GitLab</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">CI/CD</span>
              <span className="tag tag--scalability">Containers</span>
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
                    <span className="summary-box__item-value">Design a platform that uses Git repositories as the single source of truth for declarative infrastructure and application deployments</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500+ clusters, 10K+ applications, 50K+ daily deployments, sub-minute drift detection</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Reconciliation loop design, drift detection, multi-cluster orchestration, secrets management</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Argo CD, Helm, Kafka, PostgreSQL, Redis, Prometheus</span>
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
                  GitOps is an operational framework that applies DevOps best practices for infrastructure
                  automation — version control, collaboration, compliance, and CI/CD — to infrastructure
                  management. The core idea is deceptively simple: <strong>the desired state of your entire
                  system is declared in Git, and an automated process continuously ensures the actual
                  state matches</strong>.
                </p>
                <p>
                  Coined by Weaveworks in 2017, GitOps has become the de facto standard for managing{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>-based infrastructure at
                  companies like Intuit (managing 200+ clusters), Google (running GKE internally), and
                  Red Hat (OpenShift GitOps). The pattern eliminates manual kubectl commands, ad-hoc
                  scripts, and "who changed what" mysteries by making every infrastructure change a
                  Git commit with full audit trail.
                </p>
                <p>
                  Designing a GitOps platform tests your ability to reason about declarative systems,
                  convergence guarantees, distributed state reconciliation, and the operational challenges
                  of managing hundreds of clusters and thousands of applications across multiple environments.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying what "GitOps" means versus traditional CI/CD. In traditional CI/CD,
                    the pipeline pushes changes to the cluster. In GitOps, the cluster pulls desired state
                    from Git. This inversion is the key architectural insight that shapes everything.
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
                  System design is about <strong>deriving the architecture from first principles</strong>,
                  not memorizing diagrams. Here is the mental model we follow to arrive at a GitOps platform
                  design step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the buzzwords. A GitOps platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Observe:</strong> Watch Git repositories for changes to desired state declarations (manifests, Helm charts, Kustomize overlays).</li>
                  <li><strong>Diff:</strong> Compare the desired state in Git against the actual state in the target cluster.</li>
                  <li><strong>Act:</strong> Apply the delta to bring the actual state in line with desired state (reconciliation).</li>
                  <li><strong>Verify:</strong> Confirm the applied changes are healthy and report status back to operators.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>continuous reconciliation loop</strong> — the
                  heartbeat of any GitOps system. Unlike traditional CI/CD which runs once per commit,
                  the GitOps controller runs perpetually, ensuring the system converges to the declared state
                  even if someone manually changes something in the cluster.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate starts by saying "GitOps is fundamentally a control loop pattern, like
                    a thermostat — sense, compare, actuate," the interviewer knows you understand the
                    paradigm at its deepest level, not just the tooling.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank them to know where to spend design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reconciliation Loop</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must compare deeply nested Kubernetes manifests, handle three-way merges, deal with server-side defaults that make actual state differ from declared state even when nothing is wrong.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Cluster Orchestration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>500+ clusters across regions. Each cluster has different configurations, RBAC policies, and network topologies. Coordinating rollouts across all of them without a single point of failure is non-trivial.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Detection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Someone runs kubectl edit in production. The platform must detect the divergence within seconds, decide whether to auto-remediate or alert, and handle partial drifts without disrupting healthy workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Secrets in Git</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Git repos must be the source of truth, but secrets cannot be stored in plaintext. Need encryption at rest in Git with decryption at deploy time. Key rotation adds complexity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Environment Promotion</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Promoting from dev to staging to prod must be auditable, reversible, and safe. Each environment may have different configurations overlaid on the same base manifests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Git Repository Watching</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Webhooks plus polling as fallback. Well-understood pattern. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The reconciliation loop is the core engine. 50% of the
                  design effort should go there. Multi-cluster orchestration is the scaling challenge.
                  Together, they define whether the platform works at enterprise scale.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>500+ clusters with 10K+ applications</strong> — A centralized controller
                    managing all clusters would be a single point of failure. We need an agent-per-cluster
                    architecture where each cluster runs its own reconciliation controller.
                  </li>
                  <li>
                    <strong>50K+ deployments per day</strong> — At peak, roughly 3-5 deployments per
                    second. Git webhook delivery must be reliable, and the diff engine must be fast enough
                    to not become a bottleneck.
                  </li>
                  <li>
                    <strong>Sub-minute drift detection</strong> — The controller must poll or watch
                    cluster state frequently. With 10K applications per cluster, the Kubernetes API
                    server must handle the watch load without degradation.
                  </li>
                  <li>
                    <strong>Audit trail for compliance</strong> — Every state change must be traceable
                    to a Git commit. This means all state mutations must flow through Git, never directly
                    to the cluster. The platform must enforce this invariant.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Pull vs. Push Decision</strong>
                    The constraint "no direct cluster access" is what forces the pull-based model. In a
                    push model, a CI server needs credentials to every cluster — a massive security surface.
                    In a pull model, the agent inside the cluster pulls from Git. The cluster needs only
                    outbound access to the Git repo. No inbound ports, no shared credentials. The security
                    constraint derived the architecture.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  We evaluate three broad approaches:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Push (CI/CD)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A central server pushing to 500 clusters needs credentials for all of them, is a single point of failure, and cannot detect drift. If the CI server goes down, no deployments happen and no drift is corrected.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Pull (Single Controller)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>One controller pulling for all clusters avoids push credentials, but becomes a bottleneck and single point of failure. If it goes down, 500 clusters stop reconciling. Network latency to remote clusters adds delay.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Pull (Agent per Cluster)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each cluster runs its own GitOps agent. The agent pulls from Git, reconciles locally, and reports status to a central management plane. If the management plane goes down, clusters continue reconciling independently. No single point of failure for the critical path.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The distributed agent model is chosen because the primary
                  operation (reconciliation) must be resilient to central component failures. A cluster
                  in production cannot stop self-healing because a management dashboard is down. The
                  management plane is for observability and configuration, not for the critical reconciliation path.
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
                      desc: 'Draw the management plane, agent plane, Git repositories, and target clusters. Identify communication patterns. This gives the interviewer a mental map of the entire system.',
                    },
                    {
                      title: 'Deep-Dive the Reconciliation Engine',
                      desc: 'Zoom into the agent. How does it watch Git? How does it diff manifests? How does it apply changes safely? This is where you prove depth and understanding of Kubernetes internals.',
                    },
                    {
                      title: 'Multi-Environment Promotion',
                      desc: 'Design the Git repository structure and branching strategy. How does a change flow from dev to staging to production? How are environment-specific configs overlaid?',
                    },
                    {
                      title: 'Drift Detection and Auto-Remediation',
                      desc: 'Design the mechanism for detecting manual changes, deciding on remediation policy, and handling edge cases like legitimate emergency patches.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the Kubernetes API server handle the watch load? Can the diff engine process 10K applications within the reconciliation interval? Numbers catch wishful thinking.',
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
                    Many candidates describe GitOps as "just CI/CD with Git." This misses the fundamental
                    difference: CI/CD is event-driven (runs once on commit), while GitOps is
                    level-driven (continuously reconciles). A CI/CD pipeline that fails leaves the system
                    in an unknown state. A GitOps controller retries until convergence. This distinction
                    is critical for the interviewer.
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
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Git repositories serve as the single source of truth for all cluster state</li>
                      <li>Automated reconciliation detects and corrects drift between desired and actual state</li>
                      <li>Support multi-environment promotion (dev, staging, production)</li>
                      <li>Encrypted secrets management compatible with Git storage</li>
                      <li>Multi-cluster deployment from a single management plane</li>
                      <li>Role-based access control for teams and environments</li>
                      <li>Rollback to any previous Git commit with one action</li>
                      <li>Health checks and progressive delivery support (canary, blue-green)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.9% for management plane, 99.99% for agents)</li>
                      <li>Reconciliation interval under 3 minutes (configurable to 30 seconds)</li>
                      <li>Drift detection latency under 60 seconds</li>
                      <li>Support 500+ clusters and 10K+ applications</li>
                      <li>Deployment throughput of 50K+ per day across all clusters</li>
                      <li>Full audit trail with Git commit traceability</li>
                      <li>Rollback time under 60 seconds to any previous state</li>
                      <li>Agent must operate independently if management plane is unavailable</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Agent must operate independently"</strong> — This single requirement drives
                    the entire distributed architecture. If agents depended on the management plane for
                    reconciliation, a management plane outage would halt all drift correction across
                    500 clusters. By making agents autonomous, we ensure production workloads continue
                    self-healing even during management plane maintenance.
                    <br /><br />
                    <strong>"Rollback under 60 seconds"</strong> — This means rollback is a Git revert,
                    not a redeployment. Since every state is a commit, reverting to the previous commit
                    triggers the reconciliation loop to converge the cluster back. No rebuild, no
                    redeploy pipeline — just a Git operation.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core GitOps platform: reconciliation engine, drift
                    detection, multi-environment promotion, secrets, and multi-cluster management. We
                    will not cover the CI pipeline that builds container images (that is upstream of GitOps)
                    but will note how it integrates.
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
                  Back-of-the-envelope calculations eliminate technology options and force specific
                  design decisions. Each number below directly impacts the architecture.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Clusters</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Applications</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K+</div>
                    <div className="estimation-card__label">Daily Deploys</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;60s</div>
                    <div className="estimation-card__label">Drift Detection</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reconciliation Cycles/Day</td>
                        <td>10K apps x 480 cycles/day (3-min interval)</td>
                        <td><code>~4.8M</code></td>
                        <td>Each cycle involves a Git fetch + manifest diff + optional apply. The diff engine must be extremely efficient — no full re-render on every cycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Git Fetch QPS (per cluster)</td>
                        <td>20 apps/cluster avg x 1 fetch/3 min</td>
                        <td><code>~0.11 QPS</code></td>
                        <td>Low per-cluster, but 500 clusters means ~56 QPS to the Git server. Need webhook-based notification to reduce polling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>K8s API Watches (per cluster)</td>
                        <td>20 apps x ~5 resources each</td>
                        <td><code>~100 watches</code></td>
                        <td>Well within Kubernetes API server limits (supports thousands of watches). Use informer-based caching to minimize load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Throughput</td>
                        <td>50K deploys / 86,400s</td>
                        <td><code>~0.58/s avg</code></td>
                        <td>Average is low, but peak (post-merge bursts) could hit 10-20/s. Agents must handle concurrent reconciliations for different apps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Storage</td>
                        <td>50K events/day x 2KB avg x 365 days</td>
                        <td><code>~36 GB/year</code></td>
                        <td>Modest. A single PostgreSQL instance handles this easily. Compliance requires 7-year retention, so total is ~250GB.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Status Update Events</td>
                        <td>4.8M reconciliation cycles x status report</td>
                        <td><code>~55/s avg</code></td>
                        <td>Agents stream status to management plane. Must handle bursts when many apps reconcile simultaneously. Event streaming (Kafka) is appropriate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manifest Storage</td>
                        <td>10K apps x 50KB avg rendered manifest</td>
                        <td><code>~500 MB</code></td>
                        <td>Trivial. The diff engine can hold all rendered manifests in memory on the agent. No external storage needed for the hot path.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Control Plane vs. Data Plane</strong>
                    The numbers reveal that per-cluster load is modest (0.11 QPS Git fetches, 100 K8s watches),
                    but aggregate load across 500 clusters is significant. This validates the distributed
                    agent architecture: each agent handles its own modest load locally, and only lightweight
                    status updates flow to the central management plane.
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
                  Here we trace the logical chain from problem to solution for each major piece.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why a Per-Cluster Agent (not centralized)?',
                      desc: 'Constraint: 500 clusters across regions, agents must work during management plane outages. A centralized controller would need network access to every cluster API server (firewall nightmare) and would be a single point of failure. The per-cluster agent runs inside the cluster, has native API access, and operates independently. If the management plane goes offline for maintenance, all 500 clusters continue reconciling.',
                    },
                    {
                      title: 'Why Pull-Based (not Push)?',
                      desc: 'Constraint: Security — the CI server should not have kubectl credentials for production clusters. In a pull model, the agent inside the cluster has a read-only Git credential and native cluster access. No external system can write to the cluster. This reduces the attack surface from "any system with credentials" to "only the in-cluster agent." It also provides natural convergence: the agent keeps pulling until actual matches desired.',
                    },
                    {
                      title: 'Why Git (not a Config Database)?',
                      desc: 'Constraint: Full audit trail, easy rollback, collaboration via PRs. Git provides versioning, branching, merge conflict resolution, code review, and signed commits for free. A custom config database would need to reimplement all of these. Git is also universally understood by developers — no learning curve. The trade-off: Git is not a real-time database, so we supplement with webhooks for change notification.',
                    },
                    {
                      title: 'Why a Diff Engine (not just kubectl apply)?',
                      desc: 'Constraint: Must detect drift and show meaningful differences before applying. A blind kubectl apply would overwrite any changes without reporting what changed. The diff engine performs a three-way merge: (1) last applied state, (2) desired state from Git, (3) actual state in cluster. This reveals both intentional changes (from Git) and unintentional drift (manual edits) separately.',
                    },
                    {
                      title: 'Why Kafka for Status Events?',
                      desc: 'Constraint: 500 agents streaming status updates (reconciliation results, health checks, drift alerts) to the management plane at ~55 events/second with bursty peaks. A direct API call from each agent would couple agents to the management plane. Kafka decouples producers (agents) from consumers (dashboard, alerting, audit log). If the dashboard is down, events are retained in Kafka and processed when it recovers.',
                    },
                    {
                      title: 'Why a Management Plane at All?',
                      desc: 'Constraint: 500 clusters need centralized visibility, RBAC, and fleet-wide operations (rolling updates, policy enforcement). Without it, operators would need to SSH into each cluster to check status. The management plane provides a single pane of glass: which clusters are healthy, which apps are out of sync, which deployments are in progress. It is optional for the reconciliation path but essential for operations.',
                    },
                    {
                      title: 'Why Helm and Kustomize Support?',
                      desc: 'Constraint: Teams use different templating tools. Some prefer Helm charts for complex applications with many configurable values. Others prefer Kustomize for its patch-based approach that keeps base manifests readable. Supporting both avoids forcing a single tool and lets teams adopt GitOps incrementally without rewriting all their manifests.',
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
                    We did not start with "let us use Argo CD and Kafka." We started with constraints
                    (security, resilience, auditability) and derived each component. The justification IS
                    the answer in an interview. Any technology choice without a constraint backing it is
                    unjustified complexity.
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
                  Now that we have justified every component, here is how they connect. The system
                  follows a <strong>hub-and-spoke architecture</strong> with a central management plane
                  and distributed agents, connected by Git as the data plane and{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> as the event plane.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">GitOps Platform Architecture</text>

                    {/* Git Repository */}
                    <rect x="30" y="60" width="180" height="80" rx="10" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="2" />
                    <text x="120" y="90" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontWeight="700">Git Repository</text>
                    <text x="120" y="110" textAnchor="middle" fill="#94a3b8" fontSize="10">Desired State</text>
                    <text x="120" y="125" textAnchor="middle" fill="#94a3b8" fontSize="10">Manifests / Helm / Kustomize</text>

                    {/* Webhook / Polling */}
                    <rect x="280" y="60" width="160" height="80" rx="10" fill="rgba(234, 179, 8, 0.12)" stroke="#eab308" strokeWidth="2" />
                    <text x="360" y="90" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="700">Webhook / Polling</text>
                    <text x="360" y="110" textAnchor="middle" fill="#94a3b8" fontSize="10">Change Detection</text>
                    <text x="360" y="125" textAnchor="middle" fill="#94a3b8" fontSize="10">Commit SHA Tracking</text>

                    {/* Arrow: Git -> Webhook */}
                    <line x1="210" y1="100" x2="280" y2="100" stroke="#818cf8" strokeWidth="2" markerEnd="url(#arrowPurple)" />

                    {/* Management Plane */}
                    <rect x="520" y="50" width="350" height="100" rx="12" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="2" strokeDasharray="6 3" />
                    <text x="695" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Management Plane</text>

                    <rect x="535" y="82" width="100" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="585" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">Dashboard</text>
                    <text x="585" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9">UI / API</text>

                    <rect x="650" y="82" width="100" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="700" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">RBAC Engine</text>
                    <text x="700" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9">Policy / Auth</text>

                    <rect x="765" y="82" width="90" height="50" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="810" y="104" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">Audit Log</text>
                    <text x="810" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL</text>

                    {/* Notification Service */}
                    <rect x="30" y="190" width="160" height="70" rx="10" fill="rgba(244, 114, 182, 0.12)" stroke="#f472b6" strokeWidth="2" />
                    <text x="110" y="218" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Notification Service</text>
                    <text x="110" y="238" textAnchor="middle" fill="#94a3b8" fontSize="10">Slack / PagerDuty / Email</text>

                    {/* Kafka Event Bus */}
                    <rect x="260" y="190" width="200" height="70" rx="10" fill="rgba(251, 146, 60, 0.12)" stroke="#fb923c" strokeWidth="2" />
                    <text x="360" y="218" textAnchor="middle" fill="#fdba74" fontSize="13" fontWeight="700">Kafka Event Bus</text>
                    <text x="360" y="238" textAnchor="middle" fill="#94a3b8" fontSize="10">Status Events / Audit Stream</text>

                    {/* Arrow: Webhook -> Kafka */}
                    <line x1="360" y1="140" x2="360" y2="190" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowYellow)" />

                    {/* Arrow: Kafka -> Management */}
                    <line x1="460" y1="225" x2="520" y2="130" stroke="#fb923c" strokeWidth="2" markerEnd="url(#arrowOrange)" />

                    {/* Arrow: Kafka -> Notifications */}
                    <line x1="260" y1="225" x2="190" y2="225" stroke="#f472b6" strokeWidth="2" markerEnd="url(#arrowPink)" />

                    {/* Diff Engine */}
                    <rect x="540" y="190" width="160" height="70" rx="10" fill="rgba(59, 130, 246, 0.12)" stroke="#3b82f6" strokeWidth="2" />
                    <text x="620" y="218" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">Diff Engine</text>
                    <text x="620" y="238" textAnchor="middle" fill="#94a3b8" fontSize="10">3-Way Manifest Comparison</text>

                    {/* GitOps Controller / Agent Section */}
                    <rect x="120" y="310" width="660" height="130" rx="12" fill="rgba(99, 102, 241, 0.06)" stroke="#6366f1" strokeWidth="2" strokeDasharray="6 3" />
                    <text x="450" y="332" textAnchor="middle" fill="#a5b4fc" fontSize="12" fontWeight="700">GitOps Controller (Per-Cluster Agent)</text>

                    <rect x="140" y="345" width="130" height="80" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="205" y="372" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Git Syncer</text>
                    <text x="205" y="390" textAnchor="middle" fill="#94a3b8" fontSize="9">Fetch + Render</text>
                    <text x="205" y="404" textAnchor="middle" fill="#94a3b8" fontSize="9">Manifests</text>

                    <rect x="290" y="345" width="130" height="80" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="355" y="372" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Reconciler</text>
                    <text x="355" y="390" textAnchor="middle" fill="#94a3b8" fontSize="9">Apply / Prune</text>
                    <text x="355" y="404" textAnchor="middle" fill="#94a3b8" fontSize="9">Resources</text>

                    <rect x="440" y="345" width="130" height="80" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="505" y="372" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Health Checker</text>
                    <text x="505" y="390" textAnchor="middle" fill="#94a3b8" fontSize="9">Readiness / Liveness</text>
                    <text x="505" y="404" textAnchor="middle" fill="#94a3b8" fontSize="9">Progressive Delivery</text>

                    <rect x="590" y="345" width="170" height="80" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#818cf8" strokeWidth="1.5" />
                    <text x="675" y="372" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="600">Drift Detector</text>
                    <text x="675" y="390" textAnchor="middle" fill="#94a3b8" fontSize="9">Watch Cluster State</text>
                    <text x="675" y="404" textAnchor="middle" fill="#94a3b8" fontSize="9">Compare + Alert/Remediate</text>

                    {/* Arrows within Controller */}
                    <line x1="270" y1="385" x2="290" y2="385" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowPurpleSm)" />
                    <line x1="420" y1="385" x2="440" y2="385" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowPurpleSm)" />
                    <line x1="570" y1="385" x2="590" y2="385" stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#arrowPurpleSm)" />

                    {/* Arrow: Diff Engine -> Controller */}
                    <line x1="620" y1="260" x2="500" y2="310" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Arrow: Webhook -> Controller */}
                    <line x1="340" y1="140" x2="250" y2="310" stroke="#eab308" strokeWidth="2" markerEnd="url(#arrowYellow)" />

                    {/* Kubernetes Cluster */}
                    <rect x="170" y="490" width="560" height="110" rx="12" fill="rgba(34, 197, 94, 0.06)" stroke="#22c55e" strokeWidth="2" />
                    <text x="450" y="515" textAnchor="middle" fill="#86efac" fontSize="13" fontWeight="700">Kubernetes Cluster</text>

                    <rect x="195" y="530" width="110" height="55" rx="6" fill="rgba(34, 197, 94, 0.12)" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="250" y="553" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="600">Deployments</text>
                    <text x="250" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Pods / ReplicaSets</text>

                    <rect x="320" y="530" width="110" height="55" rx="6" fill="rgba(34, 197, 94, 0.12)" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="375" y="553" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="600">ConfigMaps</text>
                    <text x="375" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Secrets / Services</text>

                    <rect x="445" y="530" width="110" height="55" rx="6" fill="rgba(34, 197, 94, 0.12)" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="500" y="553" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="600">Ingress</text>
                    <text x="500" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">Network Policies</text>

                    <rect x="570" y="530" width="140" height="55" rx="6" fill="rgba(34, 197, 94, 0.12)" stroke="#22c55e" strokeWidth="1.5" />
                    <text x="640" y="553" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="600">Custom Resources</text>
                    <text x="640" y="570" textAnchor="middle" fill="#94a3b8" fontSize="9">CRDs / Operators</text>

                    {/* Arrow: Controller -> K8s */}
                    <line x1="355" y1="440" x2="355" y2="490" stroke="#22c55e" strokeWidth="2" markerEnd="url(#arrowGreen)" />
                    <text x="380" y="470" fill="#86efac" fontSize="9" fontWeight="600">Apply</text>

                    {/* Reconciliation Loop Arrow */}
                    <path d="M 730 490 Q 830 400 730 310" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 3" markerEnd="url(#arrowYellowDash)" />
                    <text x="810" y="400" fill="#fde047" fontSize="10" fontWeight="600" transform="rotate(90, 810, 400)">Reconciliation Loop</text>

                    {/* Arrow: Controller -> Kafka (status) */}
                    <line x1="450" y1="310" x2="400" y2="260" stroke="#fb923c" strokeWidth="2" markerEnd="url(#arrowOrange)" />
                    <text x="440" y="280" fill="#fdba74" fontSize="9" fontWeight="600">Status</text>

                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#818cf8" /></marker>
                      <marker id="arrowPurpleSm" markerWidth="6" markerHeight="5" refX="6" refY="2.5" orient="auto"><polygon points="0 0, 6 2.5, 0 5" fill="#818cf8" /></marker>
                      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#eab308" /></marker>
                      <marker id="arrowYellowDash" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#f59e0b" /></marker>
                      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#fb923c" /></marker>
                      <marker id="arrowPink" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#f472b6" /></marker>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#3b82f6" /></marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#22c55e" /></marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Git Layer (Source of Truth)',
                      desc: 'One or more Git repositories hold the declarative desired state for every environment and cluster. Developers commit changes via pull requests, which are reviewed and merged. Why Git and not a custom database? Because Git provides versioning, branching, code review, signed commits, and rollback for free. Every state change is a commit with author, timestamp, and message — a complete audit trail.',
                    },
                    {
                      title: 'Event Layer (Webhook + Kafka)',
                      desc: 'Git webhooks notify the platform of new commits. Kafka distributes events (new commits, reconciliation status, drift alerts) to downstream consumers. Why Kafka and not direct API calls? Because it decouples agents from the management plane. If the dashboard is offline, reconciliation events queue in Kafka. When the dashboard recovers, it replays events and catches up.',
                    },
                    {
                      title: 'Agent Layer (Per-Cluster Controllers)',
                      desc: 'Each cluster runs a GitOps agent composed of four sub-components: Git Syncer (fetches and renders manifests), Reconciler (applies changes to the cluster), Health Checker (verifies deployment health), and Drift Detector (watches for unauthorized changes). Why four components instead of one? Separation of concerns — drift detection runs on a different schedule than reconciliation, and health checking can be independently configured per application.',
                    },
                    {
                      title: 'Management Plane',
                      desc: 'A centralized service providing the dashboard UI, RBAC engine, and audit log. Not on the critical reconciliation path. Why separate from agents? Because operators need fleet-wide visibility (which clusters are healthy, which apps drifted) without SSH-ing into each cluster. The management plane aggregates status from all agents via Kafka.',
                    },
                    {
                      title: 'Target Layer (Kubernetes Clusters)',
                      desc: 'The actual infrastructure being managed. Each cluster runs standard Kubernetes workloads: Deployments, Services, ConfigMaps, Ingresses, and Custom Resources. The GitOps agent has cluster-admin access locally but no external system has direct write access — all changes flow through Git.',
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

          {/* ============ GIT AS SINGLE SOURCE OF TRUTH ============ */}
          <section id="git-source-of-truth">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📂</span>
                  Git as Single Source of Truth
                </h2>
                <p>
                  The Git repository structure is the foundation of a GitOps platform. Get it wrong
                  and every downstream process — environment promotion, RBAC, rollback — becomes painful.
                  The structure must encode the relationship between applications, environments, and clusters.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Repository Strategy: Monorepo vs. Polyrepo
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Monorepo</td>
                        <td>Atomic cross-app changes, single source to audit, simple webhook setup</td>
                        <td>Permission complexity (who can edit which path?), Git performance degrades at scale, blast radius of bad merges</td>
                        <td>Small-medium teams (under 50 apps), strong central platform team</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>App per Repo</td>
                        <td>Clear ownership boundaries, independent deploy cycles, fine-grained Git permissions</td>
                        <td>Cross-app changes require multiple PRs, harder to audit fleet-wide state</td>
                        <td>Large organizations with independent teams, microservices</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (recommended)</td>
                        <td>Base configs in monorepo, app-specific overrides in team repos. Balances governance with autonomy.</td>
                        <td>More complex to set up initially, need clear conventions</td>
                        <td>Enterprise scale (100+ apps), multiple teams with different cadences</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Recommended Repository Structure
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Directory Structure</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`gitops-platform/
├── clusters/                    # Cluster-specific configurations
│   ├── prod-us-east-1/
│   │   ├── kustomization.yaml   # References base + overlays
│   │   ├── cluster-config.yaml  # Cluster-level settings
│   │   └── apps/                # App references for this cluster
│   ├── prod-eu-west-1/
│   ├── staging-us-east-1/
│   └── dev-us-east-1/
├── apps/                        # Application definitions
│   ├── payment-service/
│   │   ├── base/                # Base manifests (shared across envs)
│   │   │   ├── deployment.yaml
│   │   │   ├── service.yaml
│   │   │   ├── hpa.yaml
│   │   │   └── kustomization.yaml
│   │   └── overlays/            # Environment-specific patches
│   │       ├── dev/
│   │       │   ├── replicas-patch.yaml
│   │       │   └── kustomization.yaml
│   │       ├── staging/
│   │       └── production/
│   │           ├── replicas-patch.yaml
│   │           ├── resource-limits-patch.yaml
│   │           └── kustomization.yaml
│   ├── user-service/
│   └── order-service/
├── infrastructure/              # Platform-level resources
│   ├── namespaces/
│   ├── network-policies/
│   ├── monitoring/              # Prometheus rules, Grafana dashboards
│   └── cert-manager/
└── policies/                    # OPA/Gatekeeper policies
    ├── require-labels.yaml
    ├── restrict-registries.yaml
    └── resource-quotas.yaml`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Branching Strategy
                </h3>
                <p>
                  The branching strategy determines how changes flow from development to production.
                  There are two dominant patterns in GitOps:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>How It Works</th>
                        <th>Trade-offs</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Branch per Environment</td>
                        <td>main = prod, staging branch = staging, dev branch = dev. Merging from dev to staging to main promotes changes.</td>
                        <td>Intuitive but creates merge conflicts. Branches can drift apart. Hard to see the full promotion path for a single change.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Directory per Environment (recommended)</td>
                        <td>Single main branch. Environments are directories (overlays). Promotion is a PR that copies/updates the overlay config from dev to staging to prod.</td>
                        <td>All state visible on one branch. No merge conflicts between environments. Slightly more complex directory structure but much simpler Git history.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Directory-per-Environment Wins</strong>
                    <br />
                    With branch-per-environment, you cannot see the complete system state at any point
                    in time without checking out three branches. With directory-per-environment, a single{' '}
                    <code>git log --all</code> shows every change to every environment. Auditors love
                    this. Additionally, automated promotion (updating the production overlay to match
                    staging) is a single PR on one branch, not a cross-branch merge that can introduce
                    conflicts.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RECONCILIATION LOOP DESIGN ============ */}
          <section id="reconciliation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Reconciliation Loop Design
                </h2>
                <p>
                  The reconciliation loop is the heartbeat of the GitOps platform. It continuously
                  compares desired state (Git) with actual state (cluster) and takes corrective action.
                  This is where <TechTooltip techId="argo-cd">Argo CD</TechTooltip> and Flux — the two
                  leading open-source implementations — spend most of their engineering effort.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pull-Based vs. Push-Based Reconciliation
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Push-Based (Traditional CI/CD)',
                      desc: 'A CI pipeline runs on git push, builds artifacts, and pushes them to the cluster using kubectl apply. The pipeline is the actor. If the pipeline fails midway, the cluster is in an unknown partial state. If someone manually edits the cluster, the pipeline does not notice until the next commit triggers it. There is no self-healing.',
                    },
                    {
                      title: 'Pull-Based (GitOps)',
                      desc: 'An agent inside the cluster continuously polls Git (or receives webhooks) for the desired state and compares it against actual cluster state. If they differ — whether due to a new Git commit OR a manual cluster edit — the agent corrects the drift. The agent is always running, always reconciling. Even without any Git commits, it will detect and fix drift caused by external factors.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: i === 1 ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: '0.7rem',
                        }}>
                          {i === 1 ? '✓' : '✗'}
                        </div>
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
                  Reconciliation Loop Internals
                </h3>
                <p>
                  Each reconciliation cycle follows a precise sequence. Understanding this sequence
                  is critical for debugging and performance tuning.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Git Fetch',
                      desc: 'The Git Syncer fetches the latest commit from the target branch/path. It uses shallow clones (depth=1) to minimize bandwidth. If the commit SHA has not changed since the last cycle, the remaining phases are skipped (short-circuit). This optimization reduces 90%+ of reconciliation cycles to a single lightweight Git operation.',
                    },
                    {
                      title: 'Phase 2: Manifest Rendering',
                      desc: 'Raw manifests, Helm charts, or Kustomize overlays are rendered into plain Kubernetes YAML. Helm templates are rendered with helm template (never helm install — the agent does not use Tiller). Kustomize overlays are applied with kustomize build. The output is a set of fully-resolved Kubernetes resources.',
                    },
                    {
                      title: 'Phase 3: Three-Way Diff',
                      desc: 'The diff engine compares three versions: (A) the last-applied state (stored as an annotation on each resource), (B) the desired state from Git, and (C) the actual state from the cluster API. Comparing A-B reveals intentional changes. Comparing A-C reveals drift. Comparing B-C reveals what needs to change. This three-way diff is essential — a two-way diff (B vs C) would flag server-side defaults (like auto-generated fields) as drift.',
                    },
                    {
                      title: 'Phase 4: Apply / Prune',
                      desc: 'Changed resources are applied using server-side apply (SSA). SSA handles field ownership correctly — the GitOps agent owns fields declared in Git, while other controllers (like HPA) own their fields. Deleted resources (present in cluster but not in Git) are pruned if the prune policy allows it. Resource ordering follows Kubernetes dependency rules (Namespaces before Deployments, CRDs before CRs).',
                    },
                    {
                      title: 'Phase 5: Health Assessment',
                      desc: 'After applying, the Health Checker evaluates whether the deployment is healthy. A Deployment is healthy when all replicas are available. A Service is healthy when endpoints are populated. Custom health checks can be defined per resource type. If health checks fail within a timeout, the sync is marked as "degraded" and alerts fire.',
                    },
                    {
                      title: 'Phase 6: Status Reporting',
                      desc: 'The agent publishes the reconciliation result (Synced, OutOfSync, Degraded, Unknown) to Kafka. The management plane consumes these events and updates the dashboard. If the app is OutOfSync or Degraded, notifications are dispatched via the Notification Service to Slack/PagerDuty.',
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
                  Reconciliation Timing Configuration
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Default</th>
                        <th>Range</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reconciliation Interval</td>
                        <td><code>3 minutes</code></td>
                        <td>30s - 10min</td>
                        <td>Shorter = faster drift correction, but higher Git server and K8s API load. 3 minutes is the sweet spot for most workloads.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook Trigger</td>
                        <td><code>Immediate</code></td>
                        <td>0s - debounced 10s</td>
                        <td>Webhooks bypass the polling interval for Git changes. Debouncing prevents thundering herd when many commits land in quick succession (e.g., a rebase).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retry Backoff</td>
                        <td><code>5s, 10s, 20s, 40s, 5min cap</code></td>
                        <td>Exponential with cap</td>
                        <td>Failed reconciliations retry with exponential backoff to avoid hammering a failing resource. Cap at 5 minutes prevents excessive delay for transient errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Health Check Timeout</td>
                        <td><code>5 minutes</code></td>
                        <td>30s - 30min</td>
                        <td>How long to wait for a deployment to become healthy before marking as degraded. Too short = false alarms on slow-starting apps. Too long = delayed alerting.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Level-Triggered vs. Edge-Triggered</strong>
                    <br />
                    The reconciliation loop is <strong>level-triggered</strong>: it acts on the current
                    state difference, not on the event that caused it. If three commits land in quick
                    succession, the agent does not apply them one by one — it compares the current Git
                    HEAD against the cluster and applies the net difference. This is inherently idempotent
                    and avoids the thundering herd problem of event-driven (edge-triggered) systems.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-ENVIRONMENT MANAGEMENT ============ */}
          <section id="multi-environment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌍</span>
                  Multi-Environment Management
                </h2>
                <p>
                  Managing dev, staging, and production environments with GitOps requires a careful
                  strategy for how configurations differ across environments while sharing a common base.
                  The goal: promote a change from dev to prod with confidence, not copy-paste.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Environment Promotion Pipeline
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Step 1: Developer Commits to Dev Overlay',
                      desc: 'A developer updates the image tag in apps/payment-service/overlays/dev/kustomization.yaml from v1.2.3 to v1.3.0. This is merged via PR with automated checks (linting, policy validation, dry-run rendering). The dev cluster agent detects the change and deploys within 30 seconds.',
                    },
                    {
                      title: 'Step 2: Automated Testing in Dev',
                      desc: 'Integration tests run against the dev cluster. Smoke tests verify the new version is functional. If tests pass, the CI system (e.g., GitHub Actions) opens a promotion PR that updates the staging overlay to v1.3.0. This PR is auto-generated — no manual editing.',
                    },
                    {
                      title: 'Step 3: Staging Deployment and Soak',
                      desc: 'The promotion PR is reviewed by a senior engineer (or auto-merged if policy allows). Once merged, the staging agent deploys. The change "soaks" in staging for a configurable period (e.g., 2 hours) while monitoring for error rate spikes, latency regressions, or resource anomalies.',
                    },
                    {
                      title: 'Step 4: Production Promotion',
                      desc: 'After the soak period, another PR promotes v1.3.0 to the production overlay. This PR requires manual approval from at least two reviewers (enforced by branch protection rules). Once merged, production agents deploy using a progressive rollout (canary at 5%, then 25%, then 100%) with automatic rollback on error rate thresholds.',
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
                  Environment Configuration Layering
                </h3>
                <p>
                  Each environment shares the same base manifests but overlays environment-specific
                  values. This is where <TechTooltip techId="helm">Helm</TechTooltip> values files or
                  Kustomize overlays shine:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Configuration</th>
                        <th>Dev</th>
                        <th>Staging</th>
                        <th>Production</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replicas</td>
                        <td>1</td>
                        <td>2</td>
                        <td>5-20 (HPA)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU Request</td>
                        <td>100m</td>
                        <td>250m</td>
                        <td>500m</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Limit</td>
                        <td>256Mi</td>
                        <td>512Mi</td>
                        <td>1Gi</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database</td>
                        <td>In-cluster PostgreSQL</td>
                        <td>RDS (small)</td>
                        <td>RDS Multi-AZ (large)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ingress Domain</td>
                        <td>*.dev.internal</td>
                        <td>*.staging.company.com</td>
                        <td>*.company.com</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log Level</td>
                        <td>DEBUG</td>
                        <td>INFO</td>
                        <td>WARN</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring</td>
                        <td>Basic alerts</td>
                        <td>Full <TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip></td>
                        <td>Full monitoring + PagerDuty integration</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Kustomize Production Overlay</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# apps/payment-service/overlays/production/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization

resources:
  - ../../base

namespace: payment-production

patches:
  - path: replicas-patch.yaml
  - path: resource-limits-patch.yaml
  - path: hpa-patch.yaml

images:
  - name: payment-service
    newTag: v1.3.0    # <-- This is what gets updated during promotion

configMapGenerator:
  - name: payment-config
    literals:
      - LOG_LEVEL=WARN
      - ENABLE_PROFILING=false
      - DB_POOL_SIZE=20`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Image Tags in Git (not Latest)?</strong>
                    <br />
                    Never use <code>:latest</code> tags in GitOps. The image tag in Git must be immutable
                    and specific (e.g., <code>v1.3.0</code> or a SHA digest). Why? Because Git is the source
                    of truth. If the tag is <code>:latest</code>, the same Git commit can produce
                    different deployments depending on when the image was pulled. This violates the
                    fundamental GitOps guarantee: same commit = same state. Additionally, rollback
                    would not work because reverting Git does not change which image <code>:latest</code>{' '}
                    points to.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DRIFT DETECTION & AUTO-REMEDIATION ============ */}
          <section id="drift-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Drift Detection and Auto-Remediation
                </h2>
                <p>
                  Drift occurs when the actual cluster state diverges from the desired state in Git.
                  This happens when someone runs <code>kubectl edit</code> directly, when a controller
                  modifies resources, or when an external system makes changes. The GitOps platform
                  must detect drift quickly and respond appropriately.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  How Drift Detection Works
                </h3>
                <p>
                  The Drift Detector uses <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  watch API to receive real-time notifications when any managed resource changes.
                  This is more efficient than periodic polling because the watch delivers events
                  immediately instead of waiting for the next reconciliation cycle.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Watch Registration',
                      desc: 'On startup, the Drift Detector registers watches for all resource types it manages (Deployments, Services, ConfigMaps, etc.). Kubernetes informers cache the full state locally, reducing API server load. The cache is updated in real-time via the watch stream.',
                    },
                    {
                      title: 'Change Detection',
                      desc: 'When a watched resource is modified, the informer callback fires. The Drift Detector compares the new actual state against the last-known desired state (cached from the most recent Git sync). Fields managed by the GitOps agent are compared; fields owned by other controllers (like HPA replica count) are ignored.',
                    },
                    {
                      title: 'Classification',
                      desc: 'Detected drift is classified: (a) Managed Field Drift — a field the GitOps agent owns was changed externally. This is a violation. (b) Unmanaged Field Drift — a field not in the Git manifest was added or changed. This may be legitimate (e.g., a status annotation added by a sidecar). (c) Resource Deletion — a resource declared in Git was deleted from the cluster.',
                    },
                    {
                      title: 'Policy Evaluation',
                      desc: 'The remediation policy determines the response. Options: auto-remediate (revert to Git state immediately), alert-only (notify but do not revert), or manual-approval (create a ticket and wait for human decision). Different policies can be applied per namespace, application, or resource type.',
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
                  Drift Response Policies
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Policy</th>
                        <th>Behavior</th>
                        <th>Use Case</th>
                        <th>Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auto-Remediate</td>
                        <td>Immediately revert drift to match Git desired state</td>
                        <td>Production environments where unauthorized changes are never acceptable</td>
                        <td>Could revert a legitimate emergency hotfix. Mitigated by emergency override mechanism.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Alert Only</td>
                        <td>Detect and notify via Slack/PagerDuty, but do not auto-correct</td>
                        <td>Development environments or resources with known external controllers (e.g., HPA-managed replicas)</td>
                        <td>Drift persists until someone manually corrects it. Risk of "alert fatigue" if drift is common.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manual Approval</td>
                        <td>Create a Git issue/PR with the detected drift and wait for human decision</td>
                        <td>Sensitive resources (RBAC roles, network policies) where auto-remediation could lock out operators</td>
                        <td>Slower response. Acceptable for non-critical config drift.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ignore</td>
                        <td>Explicitly exclude certain fields or resources from drift detection</td>
                        <td>Fields managed by external controllers (HPA replica count, cert-manager annotations)</td>
                        <td>Could miss legitimate issues if ignore rules are too broad.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Emergency Override Problem</strong>
                    <br />
                    What happens when production is on fire and an engineer needs to run{' '}
                    <code>kubectl scale deployment/api --replicas=50</code> right now, bypassing Git?
                    The auto-remediation policy would immediately revert this. Solution: implement a
                    "break glass" mechanism. The engineer annotates the resource with{' '}
                    <code>gitops.io/override=emergency-TICKET-1234</code>. The drift detector sees
                    this annotation and switches to alert-only mode for that resource for a configurable
                    window (e.g., 4 hours). During this time, the engineer creates a PR to make the
                    change permanent in Git. This preserves the audit trail while not blocking
                    emergency response.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Drift Detection Performance Metrics
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Target</th>
                        <th>How Measured</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Detection Latency</td>
                        <td><code>&lt;30 seconds</code></td>
                        <td>Time from kubectl edit to drift alert. Measured via <TechTooltip techId="prometheus">Prometheus</TechTooltip> histogram.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Remediation Latency</td>
                        <td><code>&lt;60 seconds</code></td>
                        <td>Time from drift detection to corrective apply. Includes policy evaluation and apply time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>False Positive Rate</td>
                        <td><code>&lt;1%</code></td>
                        <td>Drift alerts that were actually server-side defaults or controller-managed fields. Reduced by proper field ownership configuration.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Throughput</td>
                        <td><code>50K+/day</code></td>
                        <td>Total successful reconciliations across all clusters. Tracked in management plane dashboard.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rollback Time</td>
                        <td><code>&lt;60 seconds</code></td>
                        <td>Time from git revert merge to cluster convergence. Includes Git webhook delivery + reconciliation cycle.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SECRETS MANAGEMENT ============ */}
          <section id="secrets">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔐</span>
                  Secrets Management in GitOps
                </h2>
                <p>
                  Secrets management is the most frequently cited objection to GitOps: "You cannot
                  store secrets in Git." This is true for plaintext secrets, but there are well-established
                  patterns that maintain Git as the source of truth while keeping secrets encrypted.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Approaches Compared
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sealed Secrets</td>
                        <td>Encrypt secrets client-side with the cluster's public key. Only the in-cluster controller can decrypt. Encrypted blobs are safe to commit to Git.</td>
                        <td>Simple, Git-native, no external dependencies</td>
                        <td>Per-cluster keys (cannot share encrypted secrets across clusters), key rotation requires re-encryption of all secrets</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOPS + Age/KMS</td>
                        <td>Mozilla SOPS encrypts individual values within YAML files. Keys are stored in AWS KMS, GCP KMS, or Age. Only the values are encrypted; keys and structure remain readable.</td>
                        <td>Readable diffs (structure visible), supports multiple KMS providers, multi-recipient encryption</td>
                        <td>Requires KMS access from CI and cluster, adds tooling dependency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>External Secrets Operator</td>
                        <td>Git stores a reference (ExternalSecret CR) pointing to a secret in Vault/AWS Secrets Manager. The operator fetches the actual value at runtime and creates a Kubernetes Secret.</td>
                        <td>Secrets never touch Git (even encrypted), centralized secret management, rotation handled externally</td>
                        <td>Runtime dependency on external vault. If Vault is down, new pods cannot start (cannot mount secrets). Not purely GitOps since the actual secret value lives outside Git.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vault Agent Sidecar</td>
                        <td>HashiCorp Vault injects secrets directly into pods via a sidecar container. No Kubernetes Secret object created.</td>
                        <td>Most secure (secrets exist only in pod memory), automatic rotation</td>
                        <td>Adds sidecar resource overhead, tightly coupled to Vault, complex debugging</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Recommended Architecture: SOPS + External Secrets (Hybrid)
                </h3>
                <p>
                  For enterprise GitOps, we recommend a hybrid approach: use <strong>SOPS</strong> for
                  non-sensitive configuration secrets (API endpoints, feature flags with restricted values)
                  and <strong>External Secrets Operator</strong> for high-sensitivity secrets (database
                  passwords, API keys, TLS certificates). This balances Git-nativeness with security.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - External Secret Reference in Git</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# apps/payment-service/base/external-secret.yaml
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: payment-db-credentials
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secrets-manager
    kind: ClusterSecretStore
  target:
    name: payment-db-credentials
    creationPolicy: Owner
  data:
    - secretKey: username
      remoteRef:
        key: prod/payment-service/db
        property: username
    - secretKey: password
      remoteRef:
        key: prod/payment-service/db
        property: password`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Rotation Strategy</strong>
                    <br />
                    With External Secrets Operator, rotation is handled in the external vault (e.g.,
                    AWS Secrets Manager automatic rotation). The operator polls every{' '}
                    <code>refreshInterval</code> and updates the Kubernetes Secret when the external
                    value changes. The application pod picks up the new value on next restart or via
                    a sidecar file watcher. No Git commit is needed for rotation — the Git manifest
                    declares <em>which</em> secret to use, not <em>what</em> the value is.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-CLUSTER & MULTI-TENANT ============ */}
          <section id="multi-cluster">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌐</span>
                  Multi-Cluster and Multi-Tenant Support
                </h2>
                <p>
                  At enterprise scale, the platform must manage hundreds of clusters across regions
                  and cloud providers, serving multiple teams with isolated access controls. This is
                  where the architecture either scales gracefully or collapses under operational burden.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Cluster Architecture Patterns
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🏛️',
                      title: 'Hub-and-Spoke (recommended)',
                      desc: 'A central management cluster runs the management plane (dashboard, RBAC, fleet API). Each workload cluster runs its own GitOps agent. The hub coordinates but does not execute — agents are autonomous. If the hub goes down, spokes continue operating. This is the Argo CD ApplicationSet + multi-cluster pattern.',
                    },
                    {
                      icon: '🔗',
                      title: 'Flat Mesh',
                      desc: 'Every cluster is equal. No central hub. Each cluster manages itself. Fleet-wide visibility requires querying each cluster individually. Simpler to set up but harder to operate at scale. Works for small deployments (under 10 clusters).',
                    },
                    {
                      icon: '🌊',
                      title: 'Hierarchical',
                      desc: 'Regional hubs manage clusters within their region. A global hub manages regional hubs. Three levels of hierarchy. Useful for very large deployments (1000+ clusters) where a single hub cannot handle the status event volume. Adds latency for fleet-wide operations.',
                    },
                    {
                      icon: '📦',
                      title: 'App-of-Apps',
                      desc: 'A root application in Git defines all other applications. Each app can target a different cluster. The root app is the entry point that the management plane reconciles. Changes to which apps exist on which clusters are also Git-controlled. This is a deployment pattern more than an architecture pattern.',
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
                  Multi-Tenant RBAC Model
                </h3>
                <p>
                  Multi-tenancy means different teams share the same platform but have isolated access.
                  The RBAC model must control: who can deploy to which clusters, who can view/edit which
                  applications, and who can approve promotions to production.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Role</th>
                        <th>Scope</th>
                        <th>Permissions</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Platform Admin</td>
                        <td>Global</td>
                        <td>Full access to all clusters, applications, and policies</td>
                        <td>SRE/Platform team managing the GitOps infrastructure itself</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Team Lead</td>
                        <td>Project (set of apps)</td>
                        <td>Deploy to dev/staging, approve prod promotions, view all team apps</td>
                        <td>Engineering manager responsible for a microservice domain</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Developer</td>
                        <td>Application</td>
                        <td>Deploy to dev, view staging/prod status, cannot approve prod promotions</td>
                        <td>Individual contributor working on a specific service</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auditor</td>
                        <td>Global (read-only)</td>
                        <td>View all audit logs, deployment history, and drift events. Cannot modify anything.</td>
                        <td>Compliance officer reviewing change history for SOC2/HIPAA</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>RBAC Through Git</strong>
                    <br />
                    In a true GitOps model, RBAC is enforced at the Git layer, not just the platform layer.
                    GitHub/GitLab CODEOWNERS files restrict who can merge changes to production overlays.
                    Branch protection rules require approvals for production paths. The platform RBAC and
                    Git RBAC must be aligned — if a developer cannot merge to the prod directory in Git,
                    they should also not be able to trigger a prod sync from the dashboard.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Cluster Fleet Management
                </h3>
                <p>
                  When managing 500+ clusters, operators need fleet-wide operations. The management
                  plane provides:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Cluster Labels and Selectors:</strong> Clusters are tagged with metadata
                    (region=us-east, tier=production, team=payments). ApplicationSets use selectors to
                    target groups of clusters. Deploying an app to "all production clusters in US" is a
                    one-line selector, not 50 individual configurations.
                  </li>
                  <li>
                    <strong>Progressive Rollout Across Clusters:</strong> When updating a platform component
                    (e.g., <TechTooltip techId="nginx">NGINX</TechTooltip> ingress controller), roll out
                    to canary clusters first (5%), monitor for 30 minutes, then proceed to the rest.
                    This uses the same progressive delivery pattern as application deployments.
                  </li>
                  <li>
                    <strong>Cluster Health Dashboard:</strong> Aggregated view showing sync status per
                    cluster, number of drifted resources, reconciliation latency, and agent connectivity.
                    Powered by <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics scraped
                    from each agent and displayed in <TechTooltip techId="grafana">Grafana</TechTooltip>.
                  </li>
                  <li>
                    <strong>Cluster Registration:</strong> Adding a new cluster to the fleet is a Git
                    commit adding a cluster definition file. The management plane detects the new cluster,
                    provisions an agent (via <TechTooltip techId="terraform">Terraform</TechTooltip> or
                    a bootstrap script), and begins reconciliation. No manual SSH or kubectl configuration.
                  </li>
                </ul>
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
                  The management plane exposes a <TechTooltip techId="grpc">gRPC</TechTooltip> API
                  for agent communication and a REST API for the dashboard and external integrations.
                  All endpoints require authentication via JWT tokens with RBAC-scoped permissions.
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
                        <td><code>/api/v1/applications</code></td>
                        <td>List all applications with sync status</td>
                        <td>Paginated, filterable by cluster, project, sync status. Uses cursor pagination. Powers the main dashboard view.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/applications/:id/sync</code></td>
                        <td>Trigger manual sync for an application</td>
                        <td>Bypasses the polling interval for immediate reconciliation. Idempotent — triggering twice is a no-op if already synced. Useful after emergency Git commits.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/applications/:id/diff</code></td>
                        <td>Show diff between Git desired state and cluster actual state</td>
                        <td>Returns a structured diff (not raw text) so the UI can render colored add/remove views. Includes field-level ownership information.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/applications/:id/rollback</code></td>
                        <td>Rollback to a specific Git revision</td>
                        <td>Creates a git revert commit targeting the specified revision. Does not force-push or rewrite history. The revert commit triggers normal reconciliation.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/clusters</code></td>
                        <td>List all registered clusters with health status</td>
                        <td>Returns agent connectivity, last sync time, number of managed apps, and drift count per cluster.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/audit-log</code></td>
                        <td>Query audit trail of all deployments and drift events</td>
                        <td>Filterable by time range, cluster, application, and actor. Required for SOC2/HIPAA compliance. Stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with 7-year retention.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Application Status Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "application": {
    "name": "payment-service",
    "project": "payments-team",
    "cluster": "prod-us-east-1",
    "namespace": "payment-production",
    "source": {
      "repo_url": "https://github.com/company/gitops-platform",
      "path": "apps/payment-service/overlays/production",
      "target_revision": "main",
      "resolved_revision": "a1b2c3d4e5f6"
    },
    "sync_status": {
      "status": "Synced",
      "compared_to": {
        "source": "a1b2c3d4e5f6",
        "destination": "prod-us-east-1/payment-production"
      },
      "revision": "a1b2c3d4e5f6"
    },
    "health_status": {
      "status": "Healthy",
      "resources": [
        { "kind": "Deployment", "name": "payment-api", "status": "Healthy", "message": "3/3 replicas available" },
        { "kind": "Service", "name": "payment-api", "status": "Healthy", "message": "Endpoints populated" },
        { "kind": "HorizontalPodAutoscaler", "name": "payment-api", "status": "Healthy", "message": "Current replicas: 3" }
      ]
    },
    "last_synced_at": "2026-02-16T10:30:00Z",
    "drift_events_24h": 0
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why gRPC for Agent Communication</strong>
                    <br />
                    Agents stream status updates continuously via{' '}
                    <TechTooltip techId="grpc">gRPC</TechTooltip> bidirectional streaming. Why not
                    REST? Because REST requires agents to poll the management plane for instructions
                    (or use webhooks, which require inbound network access to the cluster). gRPC
                    streaming allows the agent to maintain a persistent outbound connection and receive
                    commands (force sync, change config) without any inbound ports. This aligns with
                    the security model: clusters only need outbound access.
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
                  bottlenecks in a GitOps platform and how we address each one. Interviewers often
                  ask: "What would fail first if you doubled the number of clusters?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Git Server Overload</td>
                        <td>500 agents polling the same repo every 3 minutes = 2.8 fetches/second sustained. During webhook failures, all agents fall back to polling simultaneously.</td>
                        <td>Use webhooks as primary notification (reduces polling to fallback only). Cache Git state in <TechTooltip techId="redis">Redis</TechTooltip> at the management plane. Agents fetch from cache instead of Git directly. Git mirror replicas for read scaling.</td>
                        <td>Git server responds with HTTP 429 (rate limit). Agents cannot fetch desired state. Reconciliation stalls until Git recovers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kubernetes API Server Throttling</td>
                        <td>Agent with 100+ watches on a large cluster overwhelms the API server, especially during mass reconciliation (e.g., after a platform-wide config change).</td>
                        <td>Use shared informers (one watch per resource type, not per app). Batch apply operations with server-side apply. Rate-limit reconciliation concurrency (max 10 concurrent syncs per agent).</td>
                        <td>API server returns HTTP 429. Other controllers (HPA, node autoscaler) are also throttled, impacting cluster stability beyond just GitOps.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manifest Rendering Bottleneck</td>
                        <td>Helm template rendering for complex charts (1000+ templates, multiple dependencies) can take 5-10 seconds. With 10K apps on a 3-minute cycle, rendering becomes the bottleneck.</td>
                        <td>Cache rendered manifests keyed by (chart version + values hash). Only re-render when inputs change. Pre-render on Git commit (webhook triggers async rendering). Use Kustomize where possible (10x faster than Helm rendering).</td>
                        <td>Reconciliation cycles exceed the configured interval. Apps are perpetually "catching up" and never fully sync.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Management Plane Single Point of Failure</td>
                        <td>All agents report status to one management plane instance. If it goes down, fleet visibility is lost.</td>
                        <td>Management plane is stateless (state in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> + Kafka). Run 3+ replicas behind a load balancer. Agents buffer status events locally and replay on reconnection. Critical: agents do NOT depend on management plane for reconciliation.</td>
                        <td>Dashboard shows stale data. Operators cannot see current cluster status. But reconciliation continues — this is a visibility outage, not a deployment outage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Burst of status events during fleet-wide rollout (500 clusters x 20 apps each = 10K events in minutes).</td>
                        <td>Auto-scale consumer instances. Partition by cluster_id for parallel processing. Status events are idempotent — replaying is safe. Use compacted topics for latest-status queries.</td>
                        <td>Dashboard shows stale sync status. Alerts are delayed. No impact on actual deployments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Secret Rotation During Rollout</td>
                        <td>External Secrets Operator refreshes a secret while a deployment is in progress, causing pods to restart mid-rollout.</td>
                        <td>Coordinate secret refresh with deployment windows. Use immutable secrets (new name per version) to avoid in-place updates. Separate refresh intervals for secrets (1h) from application reconciliation (3min).</td>
                        <td>Cascading pod restarts during deployment, potentially exceeding PodDisruptionBudget and causing partial outage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively say: "The biggest operational risk in this design is Git server overload
                    during webhook failures, because all 500 agents fall back to polling simultaneously.
                    Here is how I mitigate it with a Redis cache layer and jittered polling intervals..."
                    This instantly signals senior-level operational thinking.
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
                  making the "right" choice — it is being able to <strong>articulate what you are
                  giving up and why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pull-based over Push-based</td>
                        <td>Security (no inbound cluster access), self-healing (continuous reconciliation), drift detection for free</td>
                        <td>Slightly higher latency (polling interval) compared to immediate push. More infrastructure per cluster (agent pods).</td>
                        <td>Security is non-negotiable for production clusters. The 30-second polling latency is imperceptible for most workloads. Agent overhead is minimal (50MB RAM, 0.1 CPU).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed agents over Centralized controller</td>
                        <td>No single point of failure for reconciliation, works during management plane outages, scales linearly with clusters</td>
                        <td>More complex fleet management, agent version skew across clusters, harder to enforce global policies</td>
                        <td>Production workloads must self-heal regardless of management plane state. The complexity is manageable with automated agent upgrades and version reporting.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Directory-per-environment over Branch-per-environment</td>
                        <td>Single branch shows all state, no merge conflicts between environments, simpler audit trail</td>
                        <td>Less intuitive for developers used to branching workflows, requires careful directory naming conventions</td>
                        <td>Audit and compliance requirements demand a single timeline of all changes. Branch-per-env creates divergent histories that are nearly impossible to audit for SOC2.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>External Secrets over Sealed Secrets</td>
                        <td>Centralized secret management, automatic rotation, secrets never stored in Git (even encrypted)</td>
                        <td>Runtime dependency on external vault, not purely GitOps (secret values live outside Git)</td>
                        <td>For production secrets (DB passwords, API keys), the security benefit outweighs the GitOps purity compromise. The secret reference is still in Git — the value is in a purpose-built secret manager.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Auto-remediation over Alert-only drift response</td>
                        <td>Guaranteed convergence to desired state, unauthorized changes automatically reverted</td>
                        <td>Could revert legitimate emergency fixes, requires "break glass" mechanism to be robust</td>
                        <td>The entire value proposition of GitOps is that Git is the source of truth. If manual changes persist, Git is no longer authoritative. The break-glass mechanism handles emergencies without compromising the principle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Eventual consistency across clusters</td>
                        <td>No distributed locking, each cluster reconciles independently, resilient to network partitions</td>
                        <td>Different clusters may be at different versions for minutes during rollout</td>
                        <td>Strong consistency across 500 clusters would require distributed transactions spanning all of them — physically impossible with acceptable latency. Minutes of version skew is acceptable since clusters serve independent traffic via regional routing.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The GitOps Purity Spectrum</strong>
                    <br />
                    Pure GitOps says everything is in Git. But in practice, some things cannot or should
                    not be: secret values, dynamically generated resources (like Cert-Manager certificates),
                    and cluster-level state (node count, which is managed by the cloud autoscaler). The
                    pragmatic approach is to declare the <em>intent</em> in Git (ExternalSecret, Certificate,
                    NodePool) and let controllers materialize the actual resources. This is "GitOps at
                    the intent level" — a distinction worth making in an interview to show you understand
                    the real-world limitations of the pattern.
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
                  <li><span>1.</span>"GitOps: Operations by Pull Request" - Weaveworks (the original GitOps whitepaper)</li>
                  <li><span>2.</span>"Argo CD: Declarative GitOps CD for Kubernetes" - Argo Project Documentation</li>
                  <li><span>3.</span>"Flux: The GitOps Toolkit" - FluxCD Documentation (CNCF graduated project)</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapter 9 on consistency and consensus</li>
                  <li><span>5.</span>"Kubernetes Patterns" by Bilgin Ibryam and Roland Huss (O'Reilly) — Controller and operator patterns</li>
                  <li><span>6.</span>"How Intuit Does GitOps at Scale" - KubeCon 2022 Talk (200+ clusters, real-world architecture)</li>
                  <li><span>7.</span>"GitOps and Kubernetes" by Billy Yuen, Alexander Matyushentsev, et al. (Manning)</li>
                  <li><span>8.</span>"Sealed Secrets" - Bitnami Labs (encryption for GitOps secrets)</li>
                  <li><span>9.</span>"External Secrets Operator" - CNCF Sandbox Project Documentation</li>
                  <li><span>10.</span>"Progressive Delivery with Argo Rollouts" - Argo Project (canary and blue-green strategies)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'argo-cd', name: 'Argo CD', icon: '🔄' },
                    { id: 'helm', name: 'Helm', icon: '⛵' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'terraform', name: 'Terraform', icon: '🏗️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'nginx', name: 'NGINX', icon: '🌐' },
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

export default GitOpsPlatform;
