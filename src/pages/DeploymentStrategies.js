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
  { id: 'blue-green', label: 'Blue-Green Architecture' },
  { id: 'canary', label: 'Canary Release Pipeline' },
  { id: 'rolling', label: 'Rolling Updates' },
  { id: 'rollback', label: 'Automated Rollback' },
  { id: 'feature-flags', label: 'Feature Flags' },
  { id: 'database-migrations', label: 'Database Migrations' },
  { id: 'architecture', label: 'System Architecture' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DeploymentStrategies() {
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
            <span className="problem-detail__difficulty problem-detail__difficulty--medium">
              Medium
            </span>
            <h1 className="problem-detail__title">Design a Blue-Green/Canary Deployment System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #25</span>
              <span className="problem-detail__meta-item">45 min read</span>
              <span className="problem-detail__meta-item">Netflix, Amazon, Google, Spotify, LinkedIn</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">CI/CD</span>
              <span className="tag tag--database">Monitoring</span>
              <span className="tag tag--api">Testing</span>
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
                    <span className="summary-box__item-value">Design a deployment orchestration system supporting blue-green, canary, and rolling update strategies with automated rollback</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1,000+ microservices, 50,000+ pods, 200+ deployments/day across multi-region clusters</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Zero-downtime traffic switching, canary metric analysis, automated rollback, database schema migrations</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Istio, Argo CD, Prometheus, Kafka, PostgreSQL, Redis, Consul</span>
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
                  <span className="content-section__title-icon">{"📌"}</span>
                  Introduction
                </h2>
                <p>
                  A deployment system is the backbone of modern software delivery. It determines how new code
                  reaches production, how risk is managed during rollouts, and how quickly teams can recover
                  from failures. At companies like Netflix, Amazon, and Google, deployments happen hundreds
                  of times per day across thousands of microservices.
                </p>
                <p>
                  The challenge is not simply copying files to servers. It is orchestrating a controlled,
                  observable, and reversible transition from one version of software to another without
                  disrupting the millions of users relying on the service. A single bad deployment at
                  Netflix could affect <strong>260 million subscribers</strong>. At Amazon, a deployment
                  failure during peak hours costs an estimated <strong>$220,000 per minute</strong>.
                </p>
                <p>
                  This problem asks you to design a system that supports three deployment strategies:{' '}
                  <strong>blue-green deployments</strong> for instant traffic switching,{' '}
                  <strong>canary releases</strong> for gradual rollout with metric comparison, and{' '}
                  <strong>rolling updates</strong> for resource-efficient progressive replacement.
                  The system must include automated health checks, rollback capabilities, feature flag
                  integration, and safe database migration orchestration.
                </p>

                <div className="note note--info">
                  <span className="note__icon">{"💡"}</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>{' '}
                    Deployment system design questions test your understanding of operational excellence.
                    Interviewers want to see that you understand the tradeoffs between deployment speed,
                    safety, and resource cost. Start by clarifying the deployment frequency, acceptable
                    downtime, and rollback SLA before proposing architecture.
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
                  <span className="content-section__title-icon">{"🧠"}</span>
                  Thought Process: How We Arrive at This Design
                </h2>
                <p>
                  Designing a deployment system is not about picking a CI/CD tool. It is about understanding
                  the <strong>risk model of software changes</strong> and building a system that minimizes
                  blast radius while maximizing deployment velocity. Here is the step-by-step reasoning.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the Deployment Risk Spectrum
                </h3>
                <p>
                  Every deployment carries risk. The question is how much risk you expose to users at any
                  given moment. We can rank deployment strategies by their risk profile:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Risk Level</th>
                        <th>Blast Radius</th>
                        <th>Rollback Speed</th>
                        <th>Resource Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recreate (Big Bang)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very High</td>
                        <td>100% of users</td>
                        <td>Minutes to hours</td>
                        <td>Low (1x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rolling Update</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Proportional to rollout</td>
                        <td>Minutes</td>
                        <td>Low (1.25x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blue-Green</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>0% until switch, then 100%</td>
                        <td>Seconds</td>
                        <td>High (2x)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Very Low</td>
                        <td>1% to 5% during analysis</td>
                        <td>Seconds</td>
                        <td>Medium (1.05x-1.25x)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> No single strategy is universally best. The right choice
                  depends on the service criticality, change risk, and resource budget. Our system must
                  support all three strategies and let teams choose per-deployment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Core Sub-Systems
                </h3>
                <p>
                  A deployment system is not one component. It is an orchestration of multiple sub-systems
                  that must work in concert:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-System</th>
                        <th>Responsibility</th>
                        <th>Complexity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deploy Controller</td>
                        <td>Orchestrates the deployment lifecycle: create, promote, rollback, complete</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic Manager</td>
                        <td>Controls traffic splitting between old and new versions via service mesh</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Health Analyzer</td>
                        <td>Collects and analyzes metrics from canary vs baseline to make promote/rollback decisions</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rollback Engine</td>
                        <td>Executes fast rollback by switching traffic or scaling down new version</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Flag Service</td>
                        <td>Enables/disables features independently of deployments for decoupled releases</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Migration Orchestrator</td>
                        <td>Coordinates database schema changes with application deployments safely</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip">
                  <span className="note__icon">{"🎯"}</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>{' '}
                    When you identify the Traffic Manager and Health Analyzer as separate, high-complexity
                    components, the interviewer knows you understand that deployment is fundamentally about
                    traffic control and observability, not just container orchestration.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive the State Machine
                </h3>
                <p>
                  Every deployment follows a state machine. Understanding this is critical because each
                  state transition has preconditions (health checks that must pass) and side effects
                  (traffic shifts that must happen atomically):
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Pending',
                      desc: 'Deployment is created and validated. Container images are verified, resource quotas are checked, and the deployment manifest is stored. No infrastructure changes yet.',
                    },
                    {
                      title: 'Provisioning',
                      desc: 'New version pods are created in the target environment (green environment for blue-green, canary pods for canary). The system waits for all readiness probes to pass before proceeding.',
                    },
                    {
                      title: 'Canary / Testing',
                      desc: 'A small percentage of traffic (1% initially) is routed to the new version. Metrics are collected for a configurable analysis window (typically 5-15 minutes per step). Health Analyzer compares canary metrics against baseline.',
                    },
                    {
                      title: 'Promoting',
                      desc: 'Traffic percentage increases through configured steps: 1% then 5% then 25% then 100%. Each step requires the Health Analyzer to confirm metrics are within error budget thresholds.',
                    },
                    {
                      title: 'Completed / Rolled Back',
                      desc: 'Either the new version receives 100% traffic and old version is drained, or a rollback has shifted all traffic back to the old version. Old resources are cleaned up after a configurable retention period.',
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
                  <span className="note__icon">{"⚠️"}</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>{' '}
                    Many candidates describe deployment as a two-state system (deploying / deployed). In
                    reality, it is a multi-step state machine where each transition must be guarded by health
                    checks. A deployment stuck in the Canary state because metrics are ambiguous is a real
                    operational scenario your system must handle gracefully.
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
                  <span className="content-section__title-icon">{"📋"}</span>
                  Requirements
                </h2>
                <p>
                  Before designing the deployment system, we must define functional and non-functional
                  requirements. In an interview, these requirements directly shape every architectural decision.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>{"✓"}</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support blue-green deployments with instant traffic switching</li>
                      <li>Support canary releases with configurable traffic percentages (1% to 100%)</li>
                      <li>Support rolling updates with configurable surge and max unavailable</li>
                      <li>Automated health checks comparing canary metrics against baseline</li>
                      <li>Automated rollback when error thresholds are breached</li>
                      <li>Feature flag integration for decoupling deployment from release</li>
                      <li>Database schema migration orchestration coordinated with app deployments</li>
                      <li>Deployment pipeline with approval gates for production environments</li>
                      <li>Multi-region deployment coordination with configurable rollout order</li>
                      <li>Audit trail for all deployment actions with full traceability</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>{"⚡"}</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Zero downtime during any deployment strategy</li>
                      <li>Rollback completion within 30 seconds for blue-green</li>
                      <li>Rollback completion within 2 minutes for canary and rolling</li>
                      <li>Support 200+ deployments per day across 1,000+ services</li>
                      <li>Metric analysis latency under 60 seconds per canary step</li>
                      <li>99.99% availability of the deployment control plane itself</li>
                      <li>Deployment state must survive controller restarts (crash recovery)</li>
                      <li>Traffic splitting accuracy within 0.5% of configured percentage</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">{"🧠"}</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Rollback within 30 seconds\""}</strong> {"—"} This requirement eliminates any rollback
                    strategy that involves redeploying the old version. We must keep the old version running
                    and ready to receive traffic. This is why blue-green keeps both environments hot and why
                    canary keeps the baseline pods alive until the deployment completes.
                    <br /><br />
                    <strong>{"\"Traffic splitting accuracy within 0.5%\""}</strong> {"—"} This rules out client-side
                    traffic splitting (unreliable due to client caching and DNS TTLs). We need server-side
                    traffic splitting via a service mesh like{' '}
                    <TechTooltip techId="istio">Istio</TechTooltip> that controls routing at the proxy layer.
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
                  <span className="content-section__title-icon">{"🧮"}</span>
                  Capacity Estimation
                </h2>
                <p>
                  Deployment systems have a different capacity profile than user-facing services. The primary
                  constraints are orchestration throughput, metric collection volume, and environment provisioning speed.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">200+</div>
                    <div className="estimation-card__label">Deploys / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1,000+</div>
                    <div className="estimation-card__label">Microservices</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50,000+</div>
                    <div className="estimation-card__label">Running Pods</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">{"<30s"}</div>
                    <div className="estimation-card__label">Rollback SLA</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deploy Events/sec</td>
                        <td>200 deploys x 5 stages x 10 events / 86,400s</td>
                        <td><code>~0.12 QPS</code></td>
                        <td>Low throughput. Single controller instance is sufficient, but we need HA for reliability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary Metrics Volume</td>
                        <td>50 concurrent canaries x 100 metrics x 1 sample/sec</td>
                        <td><code>~5,000 samples/sec</code></td>
                        <td>Prometheus handles this easily. Need retention policy for historical comparison data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Blue-Green Extra Capacity</td>
                        <td>Avg 20 pods/service x 10 concurrent B/G deploys</td>
                        <td><code>~200 extra pods</code></td>
                        <td>Must reserve cluster capacity for green environments. Autoscaling buffers are essential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Config Store Reads</td>
                        <td>50,000 pods x 1 config check/min</td>
                        <td><code>~833 QPS</code></td>
                        <td>Feature flags and deployment config must be served with low latency. Redis cache required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic Rule Updates</td>
                        <td>50 canary steps/hour x 3 regions</td>
                        <td><code>~150 updates/hour</code></td>
                        <td>Istio VirtualService updates. Must propagate to all Envoy sidecars within seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audit Log Volume</td>
                        <td>200 deploys x 50 events each x 1KB</td>
                        <td><code>~10 MB/day</code></td>
                        <td>Trivial storage. PostgreSQL is fine. Retention policy for compliance (90 days+).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"🎯"}</span>
                  <div className="note__content">
                    <strong>Key Insight: Control Plane vs Data Plane</strong>{' '}
                    The deployment system itself has low throughput (hundreds of operations per day), but
                    it controls infrastructure serving millions of requests per second. The bottleneck is
                    not compute or storage {"—"} it is <strong>correctness and reliability</strong>. A bug
                    in the deployment controller that routes 100% of traffic to an unhealthy version is
                    catastrophic. This is why the system must be designed for safety above all else.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BLUE-GREEN DEPLOYMENT ARCHITECTURE ============ */}
          <section id="blue-green">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🔵"}</span>
                  Blue-Green Deployment Architecture
                </h2>
                <p>
                  Blue-green deployment maintains two identical production environments. At any time, one
                  environment (blue) serves all live traffic while the other (green) is idle or running the
                  new version. Deployment is a single atomic traffic switch from blue to green. Rollback
                  is the reverse switch.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Traffic Switching Mechanism
                </h3>
                <p>
                  The traffic switch must be atomic {"—"} there must never be a moment where neither
                  environment is serving traffic or both environments are partially serving traffic in an
                  uncontrolled way. We achieve this using{' '}
                  <TechTooltip techId="istio">Istio VirtualService</TechTooltip> routing rules:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">yaml</span>
                    <span className="code-block__title">Istio VirtualService - Blue-Green Switch</span>
                  </div>
                  <pre className="code-block__body"><code>{`# Before switch: 100% to blue
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: payment-service
spec:
  hosts:
    - payment-service.prod.svc.cluster.local
  http:
    - route:
        - destination:
            host: payment-service-blue
            port:
              number: 8080
          weight: 100
        - destination:
            host: payment-service-green
            port:
              number: 8080
          weight: 0

# After switch: 100% to green (atomic update)
# The Deploy Controller patches this resource,
# and Envoy proxies pick up the change within ~2s`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Database Migration Coordination
                </h3>
                <p>
                  The hardest part of blue-green deployments is database compatibility. Both the blue and
                  green versions must be able to read/write the same database simultaneously during the
                  transition window. This requires the <strong>expand-and-contract</strong> migration pattern:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Expand (Before Deploy)',
                      desc: 'Add new columns/tables without removing old ones. The blue version ignores the new columns (backward compatible). The green version can use them. Example: adding a "display_name" column alongside the existing "name" column.',
                    },
                    {
                      title: 'Phase 2: Migrate (During Deploy)',
                      desc: 'Both versions run simultaneously. The green version writes to both old and new columns. A background job backfills existing data. Both blue and green can serve traffic correctly because both column sets are populated.',
                    },
                    {
                      title: 'Phase 3: Contract (After Stable)',
                      desc: 'Once the green version is stable and the old blue version is decommissioned, remove the old columns in the next deployment cycle. This is a separate deployment, not part of the current one.',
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
                  Blue-Green Cost and Resource Model
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Value</th>
                        <th>Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resource Overhead</td>
                        <td>2x (full duplicate environment)</td>
                        <td>Expensive. Only used for critical services where instant rollback justifies cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Switch Time</td>
                        <td>1-3 seconds (Envoy propagation)</td>
                        <td>Fastest rollback of any strategy. Ideal for payment services and auth systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Warm-up Requirement</td>
                        <td>Green must be fully warmed before switch</td>
                        <td>JVM services need JIT warm-up. Send synthetic traffic to green before switching.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Session Handling</td>
                        <td>Sessions must be externalized</td>
                        <td>Store sessions in <TechTooltip techId="redis">Redis</TechTooltip>, not in-process. Both blue and green read the same session store.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"✅"}</span>
                  <div className="note__content">
                    <strong>When to Use Blue-Green</strong>{' '}
                    Blue-green is best for services where rollback speed is the top priority and the team
                    can afford 2x resource cost. Payment processing, authentication, and API gateways are
                    typical candidates. For most other services, canary deployments provide better risk
                    management at lower cost.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CANARY RELEASE PIPELINE ============ */}
          <section id="canary">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🐤"}</span>
                  Canary Release Pipeline
                </h2>
                <p>
                  Canary releases route a small percentage of production traffic to the new version while
                  the majority continues to be served by the current version. The system compares metrics
                  between the canary and baseline populations to make automated promote/rollback decisions.
                  This is the <strong>gold standard</strong> for safe deployments at scale.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Traffic Splitting Steps
                </h3>
                <p>
                  The canary pipeline progresses through configurable traffic percentage steps. Each step
                  has an analysis window during which metrics are collected and compared:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Step</th>
                        <th>Traffic %</th>
                        <th>Analysis Window</th>
                        <th>Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Step 1</td>
                        <td><code>1%</code></td>
                        <td>10 minutes</td>
                        <td>Catch critical failures (crashes, exceptions, startup errors). Minimal user impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Step 2</td>
                        <td><code>5%</code></td>
                        <td>15 minutes</td>
                        <td>Detect latency regressions and error rate increases with statistical significance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Step 3</td>
                        <td><code>25%</code></td>
                        <td>15 minutes</td>
                        <td>Validate performance under meaningful load. Cache warming effects become visible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Step 4</td>
                        <td><code>50%</code></td>
                        <td>10 minutes</td>
                        <td>Final validation before full promotion. Resource utilization patterns are realistic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Step 5</td>
                        <td><code>100%</code></td>
                        <td>5 minutes (bake time)</td>
                        <td>Full traffic on new version. Old version kept alive for quick rollback during bake.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Metric Comparison Engine
                </h3>
                <p>
                  The Health Analyzer queries <TechTooltip techId="prometheus">Prometheus</TechTooltip>{' '}
                  for both canary and baseline metrics, then runs statistical analysis to determine if the
                  canary is healthy. The key metrics and their thresholds:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Comparison Method</th>
                        <th>Threshold (Error Budget)</th>
                        <th>Action on Breach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Rate (5xx)</td>
                        <td>Canary rate vs. baseline rate</td>
                        <td>Canary must not exceed baseline by more than 0.1%</td>
                        <td style={{ color: '#ef4444' }}>Immediate rollback</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P99 Latency</td>
                        <td>Mann-Whitney U test</td>
                        <td>Canary must not exceed baseline by more than 20%</td>
                        <td style={{ color: '#ef4444' }}>Pause and alert</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU Usage</td>
                        <td>Mean comparison</td>
                        <td>Canary must not exceed baseline by more than 30%</td>
                        <td style={{ color: '#f59e0b' }}>Warning, manual review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Usage</td>
                        <td>Mean comparison with trend analysis</td>
                        <td>Canary must not exceed baseline by more than 25%</td>
                        <td style={{ color: '#f59e0b' }}>Warning, manual review</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom Business Metrics</td>
                        <td>Configurable per service</td>
                        <td>Configurable per metric</td>
                        <td>Configurable (rollback/pause/warn)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">yaml</span>
                    <span className="code-block__title">Canary Analysis Configuration</span>
                  </div>
                  <pre className="code-block__body"><code>{`# canary-analysis.yaml
apiVersion: deploy.example.com/v1
kind: CanaryAnalysis
metadata:
  name: payment-service-canary
spec:
  steps:
    - weight: 1
      pause: { duration: 10m }
    - weight: 5
      pause: { duration: 15m }
    - weight: 25
      pause: { duration: 15m }
    - weight: 50
      pause: { duration: 10m }
    - weight: 100
      pause: { duration: 5m }  # bake time
  metrics:
    - name: error-rate
      query: |
        sum(rate(http_requests_total{status=~"5.*",
          app="{{ .canary }}"}[5m])) /
        sum(rate(http_requests_total{
          app="{{ .canary }}"}[5m])) * 100
      thresholdRange:
        max: 0.1  # 0.1% max error rate delta
      failureAction: rollback
    - name: p99-latency
      query: |
        histogram_quantile(0.99,
          sum(rate(http_request_duration_seconds_bucket{
            app="{{ .canary }}"}[5m])) by (le))
      thresholdRange:
        max: 1.2  # max 20% increase over baseline
      failureAction: pause
  rollbackOnFailure: true
  baselineRef:
    apiVersion: apps/v1
    kind: Deployment
    name: payment-service-stable`}</code></pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"💡"}</span>
                  <div className="note__content">
                    <strong>Statistical Significance Matters</strong>{' '}
                    At 1% traffic, a service handling 1,000 requests/second only sends 10 req/sec to the
                    canary. Detecting a 0.1% error rate increase requires at least 1,000 canary requests,
                    which takes ~100 seconds to accumulate. This is why the analysis window at 1% is longer.
                    The system must account for statistical power when making promote/rollback decisions.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ROLLING UPDATE MECHANICS ============ */}
          <section id="rolling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🔄"}</span>
                  Rolling Update Mechanics
                </h2>
                <p>
                  Rolling updates replace old version pods with new version pods incrementally. Unlike
                  blue-green (which requires 2x resources) or canary (which requires a service mesh for
                  traffic splitting), rolling updates use native{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> capabilities. They are the
                  most resource-efficient strategy but offer less control over traffic distribution.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Configuration Parameters
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Default</th>
                        <th>Description</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>maxSurge</td>
                        <td><code>25%</code></td>
                        <td>Maximum number of extra pods created above desired count during update</td>
                        <td>Higher = faster rollout but more resource usage</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>maxUnavailable</td>
                        <td><code>25%</code></td>
                        <td>Maximum number of pods that can be unavailable during update</td>
                        <td>Higher = faster rollout but reduced capacity during update</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>minReadySeconds</td>
                        <td><code>30</code></td>
                        <td>Time a new pod must be ready before it is considered available</td>
                        <td>Higher = safer (catches slow startup failures) but slower rollout</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>progressDeadlineSeconds</td>
                        <td><code>600</code></td>
                        <td>Time before a stalled rollout is marked as failed</td>
                        <td>Too low = false failure on slow starts. Too high = slow failure detection.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Readiness Probe Design
                </h3>
                <p>
                  Readiness probes are the safety mechanism that prevents traffic from reaching pods that
                  are not ready to serve. A poorly designed readiness probe is the number one cause of
                  deployment-related incidents:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">yaml</span>
                    <span className="code-block__title">Kubernetes Readiness Probe Configuration</span>
                  </div>
                  <pre className="code-block__body"><code>{`readinessProbe:
  httpGet:
    path: /healthz/ready
    port: 8080
  initialDelaySeconds: 10   # Wait for app startup
  periodSeconds: 5          # Check every 5 seconds
  failureThreshold: 3       # 3 failures = not ready
  successThreshold: 2       # 2 successes = ready again
  timeoutSeconds: 3         # Each check must respond in 3s

# The /healthz/ready endpoint should verify:
# 1. Application has finished initialization
# 2. Database connection pool is established
# 3. Cache connections are healthy
# 4. Dependent service connections are available
# 5. JVM warm-up is complete (if applicable)

# ANTI-PATTERN: Do NOT check external dependencies
# in liveness probes. A database outage should not
# cause pod restarts (cascading failure).`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rolling Update Timeline Example
                </h3>
                <p>
                  For a service with 10 replicas, maxSurge=25%, maxUnavailable=25%:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'T=0s: Start (10 old, 0 new)',
                      desc: 'Kubernetes creates 2 new pods (25% surge = ceil(10 * 0.25) = 3, but limited by available resources to 2). Simultaneously marks 2 old pods for termination (25% unavailable = 2).',
                    },
                    {
                      title: 'T=30s: First Batch Ready (8 old, 2 new)',
                      desc: 'New pods pass readiness probes after minReadySeconds (30s). Old terminated pods are drained. Kubernetes creates the next batch of 2 new pods and terminates 2 more old ones.',
                    },
                    {
                      title: 'T=60s: Second Batch Ready (6 old, 4 new)',
                      desc: 'Process continues. At every step, at least 8 pods (10 - maxUnavailable) are serving traffic. No user-visible downtime.',
                    },
                    {
                      title: 'T=120s: Third Batch Ready (3 old, 7 new)',
                      desc: 'More than half the fleet is now running the new version. If metrics look bad, kubectl rollout undo triggers a reverse rolling update.',
                    },
                    {
                      title: 'T=180s: Complete (0 old, 10 new)',
                      desc: 'All pods are running the new version. Old ReplicaSet is scaled to 0 but retained for rollback. Deployment status is marked as Complete.',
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
                  <span className="note__icon">{"⚠️"}</span>
                  <div className="note__content">
                    <strong>Rolling Update Limitation</strong>{' '}
                    Rolling updates do not provide fine-grained traffic control. You cannot route exactly 5%
                    of traffic to the new version {"—"} the traffic split is determined by the ratio of old to
                    new pods behind the load balancer. With 10 pods and 1 new pod, you get approximately 10%
                    traffic to the new version, not a precise 5%. For precise traffic control, use canary
                    deployments with a service mesh.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTOMATED ROLLBACK & HEALTH CHECKS ============ */}
          <section id="rollback">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🚨"}</span>
                  Automated Rollback and Health Checks
                </h2>
                <p>
                  Automated rollback is the safety net that makes aggressive deployment velocity possible.
                  Without it, teams deploy conservatively (weekly releases, manual verification), which
                  paradoxically increases risk by batching more changes together. The goal is to make
                  rollback so fast and reliable that deploying 20 times a day is safer than deploying once a week.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Rollback Decision Matrix
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Signal</th>
                        <th>Detection Method</th>
                        <th>Rollback Speed</th>
                        <th>Automation Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod Crash Loop</td>
                        <td>Kubernetes events (CrashLoopBackOff)</td>
                        <td>Immediate (seconds)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fully automated</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Readiness Probe Failure</td>
                        <td>Kubernetes readiness check</td>
                        <td>After progressDeadline</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fully automated</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Rate Spike</td>
                        <td><TechTooltip techId="prometheus">Prometheus</TechTooltip> alerting rules</td>
                        <td>30-60 seconds</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fully automated</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Regression</td>
                        <td>Canary metric comparison</td>
                        <td>60-120 seconds</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Auto with override</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resource Exhaustion</td>
                        <td>OOMKilled events, CPU throttling</td>
                        <td>30-60 seconds</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Fully automated</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business Metric Drop</td>
                        <td>Custom <TechTooltip techId="datadog">Datadog</TechTooltip> monitors</td>
                        <td>5-15 minutes</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Alert + manual confirm</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Rollback Implementation by Strategy
                </h3>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">pseudocode</span>
                    <span className="code-block__title">Rollback Controller Logic</span>
                  </div>
                  <pre className="code-block__body"><code>{`function executeRollback(deployment, reason):
  log.critical("Initiating rollback", deployment.id, reason)
  emit(Event.ROLLBACK_STARTED, deployment)

  switch deployment.strategy:
    case BLUE_GREEN:
      # Instant: flip traffic back to blue
      updateVirtualService(
        deployment.service,
        blueWeight: 100,
        greenWeight: 0
      )
      # Green environment stays alive for debugging
      # Cleanup after 24-hour retention period

    case CANARY:
      # Fast: set canary traffic to 0%
      updateVirtualService(
        deployment.service,
        stableWeight: 100,
        canaryWeight: 0
      )
      # Scale down canary pods
      scaleDeployment(deployment.canaryRef, replicas: 0)

    case ROLLING:
      # Slower: trigger reverse rolling update
      kubectl.rollout.undo(deployment.name)
      # Wait for old ReplicaSet to scale up
      waitForRollout(deployment.name, timeout: 300s)

  # Common: update deployment state
  deployment.state = ROLLED_BACK
  deployment.rollbackReason = reason
  deployment.rollbackTimestamp = now()
  persist(deployment)

  # Notify stakeholders
  notify(deployment.team, ROLLBACK_COMPLETE, reason)
  emit(Event.ROLLBACK_COMPLETED, deployment)`}</code></pre>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Health Check Architecture
                </h3>
                <p>
                  Health checks operate at three levels, each catching different categories of failure:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>What It Checks</th>
                        <th>Frequency</th>
                        <th>Failure Response</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L1: Infrastructure</td>
                        <td>Pod running, container not OOMKilled, readiness probe passing</td>
                        <td>Every 5 seconds</td>
                        <td>Remove pod from service, restart if liveness fails</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L2: Application</td>
                        <td>HTTP 200 on /healthz, response time under 3s, dependency connectivity</td>
                        <td>Every 10 seconds</td>
                        <td>Mark pod as not ready, trigger rollback if threshold breached</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>L3: Business</td>
                        <td>Error rates, latency percentiles, custom success metrics, conversion rates</td>
                        <td>Every 60 seconds</td>
                        <td>Pause canary progression, alert on-call, auto-rollback if critical</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"✅"}</span>
                  <div className="note__content">
                    <strong>Error Budget Model</strong>{' '}
                    The system uses an error budget approach inspired by Google SRE. Each service has a
                    defined error budget (e.g., 0.1% error rate over a 30-day window). A canary deployment
                    consumes error budget. If the canary would push the service over its monthly error budget,
                    the deployment is automatically paused for human review. This creates a self-regulating
                    system where services with recent incidents deploy more cautiously.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ FEATURE FLAGS INTEGRATION ============ */}
          <section id="feature-flags">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🚩"}</span>
                  Feature Flags Integration
                </h2>
                <p>
                  Feature flags decouple deployment from release. A deployment puts code on production servers.
                  A release makes that code active for users. By separating these two concepts, teams can
                  deploy code to production daily while releasing features on their own schedule. This
                  fundamentally changes the risk model: deploying code that is behind a disabled flag has
                  near-zero risk.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Feature Flag Architecture
                </h3>
                <p>
                  The feature flag service stores flag configurations in{' '}
                  <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for durability and serves
                  them via a <TechTooltip techId="redis">Redis</TechTooltip> cache for low-latency
                  lookups. SDKs in each service poll for flag updates every 30 seconds, with a local
                  in-process cache for zero-latency evaluation:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Flag Type</th>
                        <th>Use Case</th>
                        <th>Example</th>
                        <th>Deployment Interaction</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Boolean Kill Switch</td>
                        <td>Instant disable of a feature</td>
                        <td>enable_new_checkout: false</td>
                        <td>If canary fails, disable flag instead of full rollback</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Percentage Rollout</td>
                        <td>Gradual feature release to N% of users</td>
                        <td>new_search_algorithm: 10%</td>
                        <td>Independent of deployment. Can ramp to 50% without redeploying.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>User Targeting</td>
                        <td>Enable for specific users or segments</td>
                        <td>beta_users: [user_ids]</td>
                        <td>Internal dogfooding before canary deployment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Operational Toggle</td>
                        <td>Circuit breaker for degraded dependencies</td>
                        <td>use_recommendation_fallback: true</td>
                        <td>Can be toggled during deployment if dependency issues arise.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Flag Evaluation Flow
                </h3>
                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__lang">pseudocode</span>
                    <span className="code-block__title">Feature Flag Evaluation Pipeline</span>
                  </div>
                  <pre className="code-block__body"><code>{`function evaluateFlag(flagKey, userContext):
  # 1. Check local in-process cache (0ms latency)
  cached = localCache.get(flagKey)
  if cached and not cached.isExpired():
    return evaluate(cached.rules, userContext)

  # 2. Check Redis cache (~1ms latency)
  flag = redis.get("flags:" + flagKey)
  if flag is null:
    # 3. Fall back to PostgreSQL (~5ms latency)
    flag = db.query("SELECT * FROM flags WHERE key = ?", flagKey)
    redis.setex("flags:" + flagKey, 30, flag)

  # Update local cache
  localCache.set(flagKey, flag, ttl: 30s)

  # 4. Evaluate targeting rules
  return evaluate(flag.rules, userContext)

function evaluate(rules, userContext):
  for rule in rules:
    if rule.type == "percentage":
      # Consistent hashing ensures same user always
      # gets same result (no flickering)
      hash = murmur3(userContext.userId + rule.salt)
      if (hash % 100) < rule.percentage:
        return rule.value
    if rule.type == "user_list":
      if userContext.userId in rule.users:
        return rule.value
    if rule.type == "attribute":
      if matches(userContext, rule.attribute, rule.operator, rule.value):
        return rule.value
  return rules.defaultValue`}</code></pre>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"💡"}</span>
                  <div className="note__content">
                    <strong>Feature Flags + Canary = Defense in Depth</strong>{' '}
                    The most powerful pattern combines canary deployments with feature flags. Deploy the code
                    to all pods via canary (testing infrastructure stability), but keep the new feature behind
                    a flag (controlling user experience separately). If the canary succeeds but the feature
                    has a product issue, you toggle the flag off without any deployment. If the infrastructure
                    is unstable, the canary catches it before the feature is even enabled.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE SCHEMA MIGRATION STRATEGIES ============ */}
          <section id="database-migrations">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🗄️"}</span>
                  Database Schema Migration Strategies
                </h2>
                <p>
                  Database migrations are the most dangerous part of any deployment because they are often
                  irreversible. You can roll back application code in seconds, but rolling back a dropped
                  column requires restoring from backup. The deployment system must enforce safe migration
                  practices at the platform level.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Safe vs Unsafe Migration Operations
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>Safety Level</th>
                        <th>Risk</th>
                        <th>Safe Alternative</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ADD COLUMN (nullable)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Safe</td>
                        <td>None. Old code ignores new column.</td>
                        <td>N/A - already safe</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ADD COLUMN (NOT NULL)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Unsafe</td>
                        <td>Locks table. Old code inserts fail without default.</td>
                        <td>Add nullable first, backfill, then add constraint.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DROP COLUMN</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Unsafe</td>
                        <td>Old code referencing column crashes.</td>
                        <td>Remove code references first, drop column in next deploy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RENAME COLUMN</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Unsafe</td>
                        <td>Old code uses old name, new code uses new name.</td>
                        <td>Add new column, dual-write, migrate reads, drop old.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ADD INDEX</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Caution</td>
                        <td>CREATE INDEX locks table for writes on large tables.</td>
                        <td>Use CREATE INDEX CONCURRENTLY (PostgreSQL).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ALTER COLUMN TYPE</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Unsafe</td>
                        <td>Table rewrite locks table. Duration proportional to table size.</td>
                        <td>Add new column with new type, migrate data, switch code, drop old.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  The Expand-Contract Pattern in Detail
                </h3>
                <p>
                  Every schema change that affects existing columns must follow the expand-contract pattern
                  spread across multiple deployments. Here is a concrete example of renaming a column from{' '}
                  <code>username</code> to <code>display_name</code>:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Deploy 1: Expand - Add New Column',
                      desc: 'Migration: ALTER TABLE users ADD COLUMN display_name VARCHAR(255). Code: Write to both username AND display_name. Read from username (old column). This is backward-compatible; if we roll back, the old code simply ignores display_name.',
                    },
                    {
                      title: 'Deploy 2: Backfill Existing Data',
                      desc: 'Background job: UPDATE users SET display_name = username WHERE display_name IS NULL. Done in batches of 1000 rows with 100ms sleep between batches to avoid database overload. Code continues dual-writing.',
                    },
                    {
                      title: 'Deploy 3: Switch Reads',
                      desc: 'Code: Write to both columns. Read from display_name (new column). If rolled back, Deploy 2 code still works because username column is still populated. Feature flag controls which column is read.',
                    },
                    {
                      title: 'Deploy 4: Contract - Stop Dual-Write',
                      desc: 'Code: Write only to display_name. Read from display_name. The username column is now stale but still exists. Wait one full deployment cycle to confirm stability.',
                    },
                    {
                      title: 'Deploy 5: Contract - Drop Old Column',
                      desc: 'Migration: ALTER TABLE users DROP COLUMN username. This is safe now because no running code references the old column. The entire rename took 5 deploys over 2-3 days.',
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
                  <span className="note__icon">{"⚠️"}</span>
                  <div className="note__content">
                    <strong>Migration Linting</strong>{' '}
                    The deployment system should include a migration linter that runs in CI. It analyzes
                    SQL migration files and blocks unsafe operations (DROP COLUMN, ALTER TYPE, non-concurrent
                    index creation) before they reach production. Tools like squawk (for PostgreSQL) catch
                    these issues automatically. Prevention is always cheaper than rollback.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SYSTEM ARCHITECTURE ============ */}
          <section id="architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"🏗️"}</span>
                  High-Level System Architecture
                </h2>
                <p>
                  The deployment system follows a controller-based architecture where a central{' '}
                  <strong>Deploy Controller</strong> orchestrates all deployment strategies. It coordinates
                  with a <TechTooltip techId="istio">service mesh</TechTooltip> for traffic management,{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metric collection,
                  and <TechTooltip techId="argo-cd">Argo CD</TechTooltip> for GitOps-based reconciliation.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg
                    viewBox="0 0 900 680"
                    style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Background */}
                    <rect width="900" height="680" rx="12" fill="#0f172a" />

                    {/* Title */}
                    <text x="450" y="32" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">
                      Blue-Green / Canary Deployment System Architecture
                    </text>

                    {/* Deploy Controller */}
                    <rect x="340" y="55" width="220" height="50" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="2" />
                    <text x="450" y="78" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">Deploy Controller</text>
                    <text x="450" y="95" textAnchor="middle" fill="#64748b" fontSize="10">Orchestrates lifecycle</text>

                    {/* CI/CD Pipeline (left of controller) */}
                    <rect x="60" y="55" width="180" height="50" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                    <text x="150" y="78" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">CI/CD Pipeline</text>
                    <text x="150" y="95" textAnchor="middle" fill="#64748b" fontSize="10">GitHub Actions / Jenkins</text>

                    {/* Arrow: CI/CD -> Deploy Controller */}
                    <line x1="240" y1="80" x2="335" y2="80" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrowGray)" />
                    <text x="287" y="73" textAnchor="middle" fill="#64748b" fontSize="9">trigger</text>

                    {/* GitOps (right of controller) */}
                    <rect x="660" y="55" width="180" height="50" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="750" y="78" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Argo CD (GitOps)</text>
                    <text x="750" y="95" textAnchor="middle" fill="#64748b" fontSize="10">Desired state sync</text>

                    {/* Arrow: Controller -> GitOps */}
                    <line x1="560" y1="80" x2="655" y2="80" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#arrowPurple)" />
                    <text x="607" y="73" textAnchor="middle" fill="#8b5cf6" fontSize="9">reconcile</text>

                    {/* Arrow: Controller -> Load Balancer */}
                    <line x1="450" y1="105" x2="450" y2="145" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />

                    {/* Load Balancer / Service Mesh */}
                    <rect x="300" y="150" width="300" height="50" rx="8" fill="#1e3a5f" stroke="#06b6d4" strokeWidth="2" />
                    <text x="450" y="173" textAnchor="middle" fill="#67e8f9" fontSize="13" fontWeight="700">Istio Service Mesh / Envoy</text>
                    <text x="450" y="190" textAnchor="middle" fill="#64748b" fontSize="10">Traffic splitting and routing</text>

                    {/* Arrow: LB -> Blue */}
                    <line x1="380" y1="200" x2="200" y2="260" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arrowBlue)" />
                    <text x="270" y="225" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="600">100% (stable)</text>

                    {/* Arrow: LB -> Green */}
                    <line x1="520" y1="200" x2="700" y2="260" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowGreen)" />
                    <text x="630" y="225" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="600">0% (canary)</text>

                    {/* Blue Environment */}
                    <rect x="60" y="265" width="280" height="110" rx="10" fill="#172554" stroke="#3b82f6" strokeWidth="2" strokeDasharray="0" />
                    <text x="200" y="290" textAnchor="middle" fill="#93c5fd" fontSize="14" fontWeight="700">Blue Environment (v1.2)</text>

                    {/* Blue pods */}
                    <rect x="80" y="305" width="55" height="30" rx="4" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="107" y="324" textAnchor="middle" fill="#93c5fd" fontSize="9">Pod 1</text>
                    <rect x="145" y="305" width="55" height="30" rx="4" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="172" y="324" textAnchor="middle" fill="#93c5fd" fontSize="9">Pod 2</text>
                    <rect x="210" y="305" width="55" height="30" rx="4" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="237" y="324" textAnchor="middle" fill="#93c5fd" fontSize="9">Pod 3</text>
                    <rect x="275" y="305" width="55" height="30" rx="4" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1" />
                    <text x="302" y="324" textAnchor="middle" fill="#93c5fd" fontSize="9">Pod 4</text>

                    <text x="200" y="360" textAnchor="middle" fill="#64748b" fontSize="9">Stable - Serving Production Traffic</text>

                    {/* Green Environment */}
                    <rect x="560" y="265" width="280" height="110" rx="10" fill="#052e16" stroke="#10b981" strokeWidth="2" strokeDasharray="6 3" />
                    <text x="700" y="290" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="700">Green Environment (v1.3)</text>

                    {/* Green pods */}
                    <rect x="580" y="305" width="55" height="30" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="607" y="324" textAnchor="middle" fill="#6ee7b7" fontSize="9">Pod 1</text>
                    <rect x="645" y="305" width="55" height="30" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="672" y="324" textAnchor="middle" fill="#6ee7b7" fontSize="9">Pod 2</text>
                    <rect x="710" y="305" width="55" height="30" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="737" y="324" textAnchor="middle" fill="#6ee7b7" fontSize="9">Pod 3</text>
                    <rect x="775" y="305" width="55" height="30" rx="4" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
                    <text x="802" y="324" textAnchor="middle" fill="#6ee7b7" fontSize="9">Pod 4</text>

                    <text x="700" y="360" textAnchor="middle" fill="#64748b" fontSize="9">Canary - Receiving Test Traffic</text>

                    {/* Bottom Services Row */}

                    {/* Health Checker */}
                    <rect x="60" y="420" width="170" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="145" y="445" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Health Checker</text>
                    <text x="145" y="462" textAnchor="middle" fill="#64748b" fontSize="9">L1/L2/L3 health probes</text>

                    {/* Metrics Collector */}
                    <rect x="260" y="420" width="170" height="55" rx="8" fill="#1e293b" stroke="#f97316" strokeWidth="1.5" />
                    <text x="345" y="445" textAnchor="middle" fill="#fb923c" fontSize="12" fontWeight="600">Metrics Collector</text>
                    <text x="345" y="462" textAnchor="middle" fill="#64748b" fontSize="9">Prometheus + Grafana</text>

                    {/* Rollback Trigger */}
                    <rect x="460" y="420" width="170" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="545" y="445" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="600">Rollback Trigger</text>
                    <text x="545" y="462" textAnchor="middle" fill="#64748b" fontSize="9">Auto/manual rollback</text>

                    {/* Feature Flag Service */}
                    <rect x="660" y="420" width="180" height="55" rx="8" fill="#1e293b" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="750" y="445" textAnchor="middle" fill="#c084fc" fontSize="12" fontWeight="600">Feature Flag Service</text>
                    <text x="750" y="462" textAnchor="middle" fill="#64748b" fontSize="9">Consul + Redis cache</text>

                    {/* Arrows from environments to services */}
                    <line x1="200" y1="375" x2="145" y2="415" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
                    <line x1="700" y1="375" x2="145" y2="415" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" />
                    <line x1="200" y1="375" x2="345" y2="415" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" />
                    <line x1="700" y1="375" x2="345" y2="415" stroke="#f97316" strokeWidth="1" strokeDasharray="4 2" />

                    {/* Arrow: Rollback -> Controller */}
                    <line x1="545" y1="420" x2="470" y2="110" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrowRed)" />
                    <text x="525" y="270" textAnchor="middle" fill="#ef4444" fontSize="9" transform="rotate(-75, 525, 270)">rollback signal</text>

                    {/* Data Store Layer */}
                    <rect x="60" y="520" width="780" height="50" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="450" y="540" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Data Layer</text>
                    <text x="450" y="557" textAnchor="middle" fill="#64748b" fontSize="10">PostgreSQL (state) | Redis (cache/flags) | Kafka (events) | S3 (artifacts)</text>

                    {/* Arrow: services -> data layer */}
                    <line x1="145" y1="475" x2="200" y2="515" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
                    <line x1="345" y1="475" x2="345" y2="515" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
                    <line x1="545" y1="475" x2="500" y2="515" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
                    <line x1="750" y1="475" x2="650" y2="515" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />

                    {/* Event Bus */}
                    <rect x="60" y="590" width="780" height="45" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
                    <text x="450" y="610" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Event Bus (Kafka)</text>
                    <text x="450" y="625" textAnchor="middle" fill="#64748b" fontSize="10">deploy.started | deploy.promoted | deploy.rolledback | deploy.completed | metrics.analyzed</text>

                    {/* Arrow: data -> event bus */}
                    <line x1="450" y1="570" x2="450" y2="585" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />

                    {/* Legend */}
                    <rect x="60" y="650" width="12" height="12" rx="2" fill="#3b82f6" />
                    <text x="78" y="661" fill="#94a3b8" fontSize="10">Blue (stable)</text>
                    <rect x="170" y="650" width="12" height="12" rx="2" fill="#10b981" />
                    <text x="188" y="661" fill="#94a3b8" fontSize="10">Green (canary)</text>
                    <rect x="280" y="650" width="12" height="12" rx="2" fill="#f59e0b" />
                    <text x="298" y="661" fill="#94a3b8" fontSize="10">Health/Metrics</text>
                    <rect x="400" y="650" width="12" height="12" rx="2" fill="#ef4444" />
                    <text x="418" y="661" fill="#94a3b8" fontSize="10">Rollback</text>
                    <rect x="490" y="650" width="12" height="12" rx="2" fill="#a855f7" />
                    <text x="508" y="661" fill="#94a3b8" fontSize="10">Feature Flags</text>

                    {/* Arrow Markers */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#3b82f6" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#10b981" />
                      </marker>
                      <marker id="arrowGray" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#64748b" />
                      </marker>
                      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#8b5cf6" />
                      </marker>
                      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#ef4444" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Component-by-Component Reasoning
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Why a Deploy Controller (not just kubectl)?',
                      desc: 'kubectl apply is a one-shot command. It does not track multi-step canary progressions, compare metrics between versions, or coordinate database migrations. The Deploy Controller is a stateful operator that manages the entire deployment lifecycle as a state machine. It persists state to PostgreSQL so it can recover from crashes without losing deployment progress.',
                    },
                    {
                      title: 'Why Istio Service Mesh (not just Kubernetes Services)?',
                      desc: 'Native Kubernetes Services distribute traffic equally across all pods. You cannot route exactly 1% to canary pods. Istio VirtualService resources support weighted routing at the Envoy proxy level, enabling precise traffic splitting. Istio also provides mTLS between services (security), distributed tracing (observability), and circuit breaking (resilience) — all essential for safe deployments.',
                    },
                    {
                      title: 'Why Prometheus + Grafana (not just application logs)?',
                      desc: 'Logs tell you what happened. Metrics tell you how the system is performing. Canary analysis requires comparing numerical metrics (error rate, latency percentiles, throughput) between two populations with statistical rigor. Prometheus time-series data is designed for exactly this: PromQL can compute rates, percentiles, and comparisons across label sets (canary vs baseline) in milliseconds.',
                    },
                    {
                      title: 'Why Kafka for Events (not just database polling)?',
                      desc: 'Multiple systems need to react to deployment events: the dashboard (real-time updates), alerting (PagerDuty notifications), audit log (compliance), and analytics (deployment frequency tracking). Kafka decouples the Deploy Controller from all consumers. If the dashboard is down, deployment events are not lost — Kafka retains them for replay.',
                    },
                    {
                      title: 'Why Consul for Feature Flags (not a config file)?',
                      desc: 'Config files require a deployment to change. Feature flags must be toggleable in seconds without deploying. Consul provides a distributed key-value store with watch capabilities — when a flag changes, all subscribed services are notified within seconds. Combined with Redis caching, flag evaluation adds <1ms latency to each request.',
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
                  <span className="note__icon">{"✅"}</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>{' '}
                    Notice that we did not start with {"\"let's use Istio\""} or {"\"let's use Argo CD.\""} We started
                    with requirements (precise traffic control, stateful deployment lifecycle, metric-driven
                    decisions) and derived the technology choices. Each component exists because a specific
                    constraint demands it. In an interview, the justification IS the answer.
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
                  <span className="content-section__title-icon">{"🔍"}</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every deployment system has failure modes. Identifying them proactively and designing
                  mitigations is what separates a production-grade system from a prototype. Here are the
                  critical bottlenecks and how to address each one.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Envoy Config Propagation Delay</td>
                        <td>Traffic continues to old route for 2-5 seconds after VirtualService update</td>
                        <td>Accept eventual consistency for canary steps. For blue-green switch, use connection draining with a 10-second overlap where both versions serve traffic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deploy Controller Single Point of Failure</td>
                        <td>If controller crashes mid-deployment, state is lost and deployment is orphaned</td>
                        <td>Persist all state to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> before each state transition. On restart, the controller resumes from the last persisted state. Run 2+ controller replicas with leader election via <TechTooltip techId="consul">Consul</TechTooltip>.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prometheus Metric Lag</td>
                        <td>Canary decisions based on stale metrics (30-60 second scrape interval)</td>
                        <td>Use push-based metrics for critical signals (error rate, crash count). Use Prometheus recording rules to pre-aggregate canary vs baseline comparisons. Accept that analysis windows must be longer than scrape intervals.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database Migration Locks</td>
                        <td>Long-running ALTER TABLE blocks all writes to the table during deployment</td>
                        <td>Enforce online DDL tools (pt-online-schema-change for MySQL, CREATE INDEX CONCURRENTLY for PostgreSQL). Block unsafe migrations in CI pipeline. Use expand-and-contract pattern for all structural changes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency</td>
                        <td>New canary pods have cold caches, making latency comparison unfair</td>
                        <td>Warm up canary pods with synthetic traffic before routing real traffic. Exclude the first 2 minutes of canary data from metric comparison. Use separate warm-up step in the canary pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading Rollbacks</td>
                        <td>Service A rollback breaks Service B which depends on {"A's"} new API</td>
                        <td>Enforce backward-compatible API changes. Service mesh retries handle temporary version mismatches. Deploy dependent services in order with dependency graph awareness in the controller.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Flag Inconsistency</td>
                        <td>Different pods evaluate flags differently due to cache staleness</td>
                        <td>Use consistent hashing for percentage rollouts (deterministic per user). Keep cache TTL short (30s). Accept that a small window of inconsistency exists during flag propagation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"💡"}</span>
                  <div className="note__content">
                    <strong>The 2 AM Test</strong>{' '}
                    For every mitigation, ask: {"\"Would this work if triggered at 2 AM with no engineers online?\""}{' '}
                    Automated rollback must not require human intervention. If your rollback strategy depends
                    on someone reading an alert and clicking a button, it is not automated {"—"} it is
                    notification-assisted manual rollback. True automation means the system detects, decides,
                    and acts without human input.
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
                  <span className="content-section__title-icon">{"⚖️"}</span>
                  Trade-offs and Decisions
                </h2>
                <p>
                  Every architectural decision in the deployment system involves trade-offs. The ability to
                  articulate these trade-offs and justify your choices is what interviewers evaluate at the
                  senior/staff level.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>Option A</th>
                        <th>Option B</th>
                        <th>Our Choice and Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Traffic Control</td>
                        <td>DNS-based switching</td>
                        <td>Service mesh (Istio) weighted routing</td>
                        <td><strong>Istio.</strong> DNS TTLs make switching slow (minutes) and imprecise. Istio switches in seconds with exact percentage control. The cost is operational complexity of running a service mesh.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment State</td>
                        <td>In-memory (stateless controller)</td>
                        <td>Persisted to PostgreSQL</td>
                        <td><strong>PostgreSQL.</strong> A controller crash must not lose deployment state. The overhead of database writes (one per state transition) is negligible. We accept the PostgreSQL dependency as acceptable for a control plane.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary Analysis</td>
                        <td>Simple threshold comparison</td>
                        <td>Statistical hypothesis testing</td>
                        <td><strong>Hybrid.</strong> Use simple thresholds for critical metrics (error rate) and statistical tests (Mann-Whitney) for noisy metrics (latency). Pure statistics can delay decisions; pure thresholds miss subtle regressions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rollback Strategy</td>
                        <td>Keep old version running (hot standby)</td>
                        <td>Redeploy old version on rollback</td>
                        <td><strong>Hot standby.</strong> Redeploying takes minutes (image pull, startup, warmup). Hot standby rolls back in seconds. The cost is 2x resources during deployment window, which is acceptable for the rollback SLA of under 30 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Flags Storage</td>
                        <td>Dedicated flag service (LaunchDarkly)</td>
                        <td>Built-in with Consul + Redis</td>
                        <td><strong>Built-in.</strong> Reduces external dependencies and cost. Consul provides the distributed KV store, Redis provides the cache layer. Trade-off: we build and maintain the flag evaluation SDK ourselves.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Region Strategy</td>
                        <td>Deploy to all regions simultaneously</td>
                        <td>Sequential region rollout with canary per region</td>
                        <td><strong>Sequential.</strong> Deploy to a canary region first, validate, then promote to remaining regions. Slower but limits blast radius. A bug in the deployment itself (not the code) is caught before affecting all regions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Deployment Strategy Selection Guide
                </h3>
                <p>
                  Teams should choose their deployment strategy based on the risk profile of the change
                  and the criticality of the service:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Recommended Strategy</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Payment service, any change</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>Blue-Green</td>
                        <td>Instant rollback justifies 2x cost. Financial transactions cannot tolerate slow rollback.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API service, feature change</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Canary</td>
                        <td>Gradual rollout catches regressions at 1-5% traffic. Cost-effective with good observability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Internal tool, config change</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Rolling Update</td>
                        <td>Low risk, low cost. Native Kubernetes support. No service mesh required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Major database migration</td>
                        <td style={{ color: '#3b82f6', fontWeight: 600 }}>Blue-Green + Feature Flag</td>
                        <td>Deploy with flag disabled, verify migration, enable flag separately. Two rollback layers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-region critical service</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Canary per region, sequential</td>
                        <td>Canary in region 1, promote, then canary in region 2. Maximum blast radius containment.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">{"🎯"}</span>
                  <div className="note__content">
                    <strong>CAP Theorem Applied to Deployments</strong>{' '}
                    Deployment systems face their own version of the CAP theorem. You can optimize for two of
                    three properties: <strong>Speed</strong> (how fast the deployment completes),{' '}
                    <strong>Safety</strong> (how small the blast radius is), and{' '}
                    <strong>Cost</strong> (resource overhead). Blue-green optimizes for Speed + Safety but
                    sacrifices Cost (2x resources). Rolling updates optimize for Speed + Cost but sacrifice
                    Safety (less traffic control). Canary optimizes for Safety + Cost but sacrifices Speed
                    (longer analysis windows). Understanding this triangle helps you make principled
                    recommendations during an interview.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Key Deployment Metrics to Track
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Target</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Frequency</td>
                        <td>200+ per day (across all services)</td>
                        <td>DORA metric. Higher frequency = smaller changes = lower risk per deploy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lead Time for Changes</td>
                        <td>Under 1 hour (commit to production)</td>
                        <td>DORA metric. Fast lead time enables rapid iteration and quick fixes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Change Failure Rate</td>
                        <td>Under 5%</td>
                        <td>DORA metric. Percentage of deployments that require rollback or hotfix.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mean Time to Recovery</td>
                        <td>Under 5 minutes</td>
                        <td>DORA metric. Time from failure detection to rollback completion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary Catch Rate</td>
                        <td>Above 90%</td>
                        <td>Percentage of bad deploys caught by canary analysis before full promotion.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rollback Duration (P99)</td>
                        <td>Under 30 seconds (blue-green), under 2 minutes (canary)</td>
                        <td>Directly impacts user-facing downtime during incidents.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REFERENCES ============ */}
          <section id="references">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">{"📚"}</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>{"\"Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation\" by Jez Humble & David Farley"}</li>
                  <li><span>2.</span>{"\"Accelerate: The Science of Lean Software and DevOps\" by Nicole Forsgren, Jez Humble & Gene Kim — DORA metrics framework"}</li>
                  <li><span>3.</span>{"\"Site Reliability Engineering\" by Google — Chapter 8: Release Engineering"}</li>
                  <li><span>4.</span>{"\"Full Cycle Developers at Netflix\" — Netflix Tech Blog (deployment ownership model)"}</li>
                  <li><span>5.</span>{"\"Automated Canary Analysis at Netflix with Kayenta\" — Netflix Tech Blog"}</li>
                  <li><span>6.</span>{"\"Argo Rollouts: Progressive Delivery for Kubernetes\" — Argo Project Documentation"}</li>
                  <li><span>7.</span>{"\"Flagger: Progressive Delivery Operator for Kubernetes\" — Fluxcd.io"}</li>
                  <li><span>8.</span>{"\"Istio Traffic Management\" — Istio.io Documentation (VirtualService, DestinationRule)"}</li>
                  <li><span>9.</span>{"\"Evolutionary Database Design\" by Martin Fowler — Expand-and-contract migration pattern"}</li>
                  <li><span>10.</span>{"\"Deploying to Production 100+ Times a Day\" — Amazon Builders' Library"}</li>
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
                    { id: 'istio', name: 'Istio', icon: '🔺' },
                    { id: 'argo-cd', name: 'Argo CD', icon: '🔄' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'consul', name: 'Consul', icon: '🔗' },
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
                        <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{'\u2192'}</span>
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

export default DeploymentStrategies;
