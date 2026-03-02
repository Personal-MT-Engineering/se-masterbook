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
  { id: 'case-netflix', label: 'Case Study: Netflix' },
  { id: 'case-capital-one', label: 'Case Study: Capital One' },
  { id: 'case-airbnb', label: 'Case Study: Airbnb' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'strangler-fig', label: 'Strangler Fig Pattern' },
  { id: 'database-migration', label: 'Database Migration' },
  { id: 'api', label: 'API Design' },
  { id: 'cost-optimization', label: 'Cost & FinOps' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function CloudMigrationStrategy() {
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
            <h1 className="problem-detail__title">Design a Cloud Migration Strategy at Scale</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Netflix, Capital One, Airbnb, AWS, Google</span>
              <span className="problem-detail__meta-item">🏗️ Mixed System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--devops">DevOps</span>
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
                    <span className="summary-box__item-value">Design a strategy to migrate a large-scale on-premises infrastructure to the cloud with zero downtime</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1,000+ applications, petabytes of data, 8+ data centers, 3-7 year timeline</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Zero-downtime cutover, database migration, data gravity, compliance, cost optimization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Terraform, Kafka (CDC), Consul, Vault, Prometheus, Nginx</span>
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
                  Cloud migration is the most expensive, most risky, and most consequential architectural
                  decision a company can make. The global cloud infrastructure market surpassed{' '}
                  <strong>$600 billion in 2023</strong> and continues to grow at 20%+ annually. Yet studies
                  consistently show that <strong>30-40% of cloud migration projects fail or are abandoned</strong>,
                  costing enterprises millions in wasted effort and stranded investments.
                </p>
                <p>
                  This is not a question about spinning up EC2 instances. At scale, cloud migration is a
                  multi-year program that touches every team, every system, and every process in the
                  organization. Netflix took <strong>7 years</strong> (2008-2016). Capital One took{' '}
                  <strong>8 years</strong> (2012-2020). Airbnb spent <strong>3 years</strong> (2017-2020)
                  just migrating to <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. These are
                  not stories of failure -- these are the success stories.
                </p>
                <p>
                  In a system design interview, this problem tests fundamentally different skills than
                  designing a new system from scratch. Instead of building greenfield, you are dealing with
                  legacy constraints, data gravity, organizational resistance, regulatory compliance, and
                  the terrifying requirement of migrating a live production system without downtime. The
                  interviewer wants to see if you can think about systems holistically -- not just the
                  technical architecture, but the migration strategy, sequencing, risk management, and
                  rollback plans that make it actually work.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is deliberately open-ended. Start by asking what kind of company, what
                    scale, what regulatory constraints, and what timeline. A bank migrating to the cloud
                    is a fundamentally different problem than a SaaS startup consolidating onto a single
                    cloud provider. The requirements-gathering phase is where you demonstrate senior-level
                    thinking.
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
                  Thought Process: The 7 Rs of Cloud Migration
                </h2>
                <p>
                  Before writing a single line of migration code, you must classify every application in
                  your portfolio. AWS, Gartner, and industry practitioners have converged on seven
                  migration strategies, known as the <strong>7 Rs</strong>. Each application gets assigned
                  one R based on its business value, technical complexity, and cloud readiness.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>What It Means</th>
                        <th>When to Use</th>
                        <th>Effort</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rehost (Lift & Shift)</td>
                        <td>Move as-is to cloud VMs</td>
                        <td>Low-risk apps, tight deadlines, datacenter lease expiring</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Internal tools, static websites, simple CRUD apps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Replatform (Lift & Reshape)</td>
                        <td>Move with minor optimization</td>
                        <td>Apps that benefit from managed services without full rewrite</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Move self-managed MySQL to RDS, self-managed Redis to ElastiCache</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Refactor (Re-architect)</td>
                        <td>Rebuild for cloud-native</td>
                        <td>Core business apps that need elasticity, microservices, serverless</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High</td>
                        <td>Netflix: monolith to 700+ microservices</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Repurchase (Drop & Shop)</td>
                        <td>Switch to SaaS alternative</td>
                        <td>Commodity software with superior SaaS alternatives</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>On-prem CRM to Salesforce, on-prem email to Gmail/O365</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retire</td>
                        <td>Decommission entirely</td>
                        <td>Apps with no business value, duplicate functionality</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Minimal</td>
                        <td>Legacy reporting tools nobody uses, deprecated internal apps</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retain</td>
                        <td>Keep on-premises</td>
                        <td>Regulatory requirements, latency-sensitive, mainframe-dependent</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>None</td>
                        <td>SCADA systems, real-time trading engines, mainframe COBOL</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Relocate (Hypervisor-level)</td>
                        <td>Move VMware VMs to cloud VMware</td>
                        <td>VMware-heavy environments, VMware Cloud on AWS</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Large VMware estates moving to VMware Cloud on AWS</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When a candidate immediately starts discussing the 7 Rs and application portfolio
                    analysis, the interviewer knows they have real-world migration experience. The key
                    insight is that <strong>not every application should be migrated the same way</strong>.
                    A typical enterprise portfolio breaks down roughly as: 30% rehost, 25% replatform,
                    20% refactor, 10% repurchase, 10% retire, 5% retain.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Application Portfolio Discovery
                </h3>
                <p>
                  Before migrating anything, you must know what you have. Most enterprises cannot answer
                  basic questions: How many applications do we run? What are their dependencies? Which
                  ones are business-critical? This discovery phase typically takes 2-4 months and uses
                  tools like AWS Application Discovery Service, Flexera, or Cloudamize to automatically
                  map servers, dependencies, and traffic patterns.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Dependency Mapping & Wave Planning
                </h3>
                <p>
                  Applications are grouped into <strong>migration waves</strong> based on their
                  interdependencies. You cannot migrate Service A if it depends on Service B which is
                  still on-premises -- unless you set up network connectivity between cloud and on-prem.
                  Wave planning identifies which applications can be migrated together and in what order.
                  Start with low-risk, low-dependency applications (wave 1) and progress to critical
                  systems (wave N).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Landing Zone Setup
                </h3>
                <p>
                  Before the first application moves, you need the cloud foundation: VPC networking, IAM
                  policies, security groups, logging, monitoring, CI/CD pipelines, and compliance guardrails.
                  This is the <strong>landing zone</strong> -- the cloud equivalent of building the datacenter
                  before installing the first server. AWS Control Tower, Azure Landing Zones, and Google
                  Cloud Foundation Toolkit provide reference architectures. Using{' '}
                  <TechTooltip techId="terraform">Terraform</TechTooltip> to codify the entire landing zone
                  as Infrastructure as Code is non-negotiable for reproducibility and auditability.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Establish Hybrid Connectivity
                </h3>
                <p>
                  During migration, applications will exist in both on-prem and cloud simultaneously.
                  You need reliable, low-latency, high-bandwidth connectivity between environments.
                  Options include AWS Direct Connect (dedicated 1-100 Gbps links), site-to-site VPN
                  (encrypted over public internet), or cloud interconnect services. Most enterprises
                  use Direct Connect for production traffic and VPN as a backup. Latency between
                  on-prem and cloud is typically 5-20ms, which is acceptable for most API calls but
                  problematic for chatty protocols or database replication.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every migration decision should answer: "Why migrate this application, why now, and
                    why with this strategy?" If you cannot articulate clear business value -- cost savings,
                    scalability, developer velocity, or compliance -- the application should be in the
                    Retain bucket. Migration for migration's sake is the leading cause of project failure.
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
                  Cloud migration requirements are fundamentally different from greenfield system design.
                  You are not designing what the system should do -- you are designing how to move a
                  working system without breaking it. The functional requirements describe the migration
                  process itself, while non-functional requirements define the constraints under which
                  the migration must operate.
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Migrate 1,000+ applications from on-premises data centers to public cloud</li>
                      <li>Support all 7 Rs migration strategies per-application</li>
                      <li>Continuous data replication between source and target during migration</li>
                      <li>Automated testing and validation of migrated workloads</li>
                      <li>Blue-green deployment with instant rollback capability</li>
                      <li>Dependency-aware wave planning and execution</li>
                      <li>Migration progress dashboard with real-time status tracking</li>
                      <li>Automated DNS and traffic cutover with health checks</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Zero downtime during cutover (99.999% availability maintained)</li>
                      <li>Data loss tolerance: zero (RPO = 0 for critical systems)</li>
                      <li>Maximum acceptable cutover window: 4 hours for non-critical, 0 for critical</li>
                      <li>Regulatory compliance maintained throughout (SOC 2, PCI DSS, HIPAA, GDPR)</li>
                      <li>Network latency between hybrid environments &lt;20ms</li>
                      <li>Data encryption in transit and at rest at all times</li>
                      <li>Rollback to on-premises within 30 minutes for any migrated workload</li>
                      <li>Cost must not exceed 120% of current on-prem spend during migration</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Zero-Downtime Constraint Changes Everything</strong>
                    <br />
                    If you could afford downtime, migration would be trivial: shut down on-prem, copy data,
                    start cloud, update DNS. But zero downtime means the source and target must run
                    simultaneously, data must be continuously synchronized, and traffic must be shifted
                    gradually. This single constraint is what makes cloud migration a Hard-level system
                    design problem.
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
                  Migration capacity planning is not about steady-state throughput -- it is about
                  understanding the scale of what you are moving and how long it will take to move it.
                  The numbers below are based on a typical large enterprise with 5-10 data centers.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1,200</div>
                    <div className="estimation-card__label">Applications</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">15 PB</div>
                    <div className="estimation-card__label">Total Data</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">8</div>
                    <div className="estimation-card__label">Data Centers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">3-5 yrs</div>
                    <div className="estimation-card__label">Timeline</div>
                  </motion.div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 24 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Calculation</th>
                        <th>Result</th>
                        <th>Migration Implication</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Transfer Time</td>
                        <td>15 PB over 10 Gbps Direct Connect</td>
                        <td><code>~139 days</code></td>
                        <td>Cannot transfer all data over the wire. Use AWS Snowball for bulk transfer (50-80 TB per device).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Snowball Devices Needed</td>
                        <td>15 PB / 80 TB per Snowball Edge</td>
                        <td><code>~188 devices</code></td>
                        <td>Stagger shipments. Each device takes 5-7 days shipping + 2-3 days loading.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Migration Waves</td>
                        <td>1,200 apps / ~30 apps per wave</td>
                        <td><code>~40 waves</code></td>
                        <td>At 2-4 weeks per wave, total migration timeline is 2-4 years for execution alone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dual-Run Cost</td>
                        <td>On-prem + cloud running simultaneously</td>
                        <td><code>1.5-2x normal cost</code></td>
                        <td>Budget for 18-24 months of dual-running costs. This is the most expensive phase.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Team Size</td>
                        <td>~2 engineers per wave x 3-4 concurrent waves</td>
                        <td><code>15-25 engineers</code></td>
                        <td>Dedicated migration team plus application team involvement per wave.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Database Sync Lag</td>
                        <td>CDC replication over 10 Gbps link</td>
                        <td><code>&lt;5 seconds</code></td>
                        <td>Acceptable for eventual consistency. Critical transactions need synchronous replication.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annual On-Prem Cost</td>
                        <td>Hardware + power + cooling + staff + real estate</td>
                        <td><code>~$40-80M/yr</code></td>
                        <td>Cloud target: $25-50M/yr after optimization. Savings come from elasticity and managed services.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Data Gravity Is the Bottleneck</strong>
                    The limiting factor in any large migration is not compute -- it is data. Compute
                    can be provisioned in minutes. But moving 15 PB of data takes months. This is why
                    database migration strategy (CDC, dual-write, schema conversion) dominates the
                    technical discussion in any real migration program. The application migration is
                    the easy part.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CASE STUDY: NETFLIX ============ */}
          <section id="case-netflix">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎬</span>
                  Real Case Study: Netflix Migration (2008-2016)
                </h2>
                <p>
                  Netflix's migration to AWS is the most well-documented, most cited, and most
                  instructive cloud migration in history. It took <strong>seven years</strong>, cost
                  hundreds of millions of dollars, and fundamentally changed how the industry thinks
                  about cloud-native architecture. Every cloud migration strategy since has been
                  influenced by Netflix's approach.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Trigger: August 2008 Data Center Outage
                </h3>
                <p>
                  In August 2008, Netflix experienced a major corruption in their primary Oracle database
                  at their data center. The outage lasted three days, during which Netflix could not
                  ship DVDs to customers (this was before streaming dominated). The incident exposed a
                  fundamental truth: Netflix was a technology company running critical infrastructure
                  on hardware they were not experts at managing. CEO Reed Hastings and VP of Cloud
                  Architecture Adrian Cockcroft made the decision to move to Amazon Web Services.
                </p>
                <p>
                  The decision was controversial. In 2008, AWS was still nascent -- EC2 had only launched
                  in 2006. Moving a company's entire infrastructure to a startup cloud platform was
                  considered risky, even reckless. But Netflix's leadership recognized that their
                  competitive advantage was in content and recommendation algorithms, not in
                  operating data centers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Strategy: Strangler Fig, Not Lift-and-Shift
                </h3>
                <p>
                  Netflix made a critical early decision: they would <strong>not</strong> lift and shift.
                  Instead, they adopted the <strong>Strangler Fig pattern</strong> -- every new feature
                  and service would be built cloud-native on AWS, and existing functionality would be
                  gradually migrated as it needed updates. The on-premises monolith would slowly be
                  "strangled" as functionality moved to cloud microservices.
                </p>
                <p>
                  This decision meant the migration would take years instead of months, but it dramatically
                  reduced risk. At any point, if a cloud service failed, traffic could be routed back to
                  the on-prem monolith. There was no "big bang" cutover with a single point of failure.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Phase</th>
                        <th>Timeline</th>
                        <th>What Happened</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Phase 1: Non-critical systems</td>
                        <td>2009-2010</td>
                        <td>Moved encoding, analytics, and non-customer-facing systems to AWS. Built confidence in the platform.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Phase 2: Streaming API</td>
                        <td>2010-2012</td>
                        <td>Rebuilt the streaming API as microservices on AWS. This was the first customer-facing migration. Used Zuul as API gateway, Eureka for service discovery.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Phase 3: Data tier</td>
                        <td>2012-2014</td>
                        <td>Migrated from Oracle to <TechTooltip techId="cassandra">Cassandra</TechTooltip> and DynamoDB. This was the hardest phase -- data migration with zero downtime required dual-write and shadow-read validation for months.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Phase 4: Billing & member data</td>
                        <td>2014-2015</td>
                        <td>The most sensitive workload. Billing data migration required extensive compliance validation. Used dual-write with reconciliation to ensure zero data loss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Phase 5: Final datacenter shutdown</td>
                        <td>January 2016</td>
                        <td>Last on-premises data center was decommissioned. Netflix was fully on AWS with 700+ microservices.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Monolith to Microservices Transformation
                </h3>
                <p>
                  Netflix did not just move their monolithic Java application to EC2 instances. They
                  decomposed it into over <strong>700 microservices</strong>, each independently
                  deployable, scalable, and owned by a specific team. This was not the original plan --
                  it evolved organically as teams discovered that cloud-native architectures demanded
                  smaller, loosely-coupled services.
                </p>
                <p>
                  The decomposition forced Netflix to build an entire ecosystem of infrastructure tools
                  that they later open-sourced under the <strong>Netflix OSS</strong> umbrella:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Zuul:</strong> API gateway that routes millions of requests per second to
                    the correct microservice. Handles authentication, rate limiting, and canary routing.
                  </li>
                  <li>
                    <strong>Eureka:</strong> Service discovery registry. Each microservice registers
                    itself on startup and discovers other services without hardcoded endpoints. Essential
                    in a dynamic cloud environment where IPs change constantly.
                  </li>
                  <li>
                    <strong>Hystrix:</strong> Circuit breaker library. When a downstream service fails,
                    Hystrix prevents cascading failures by short-circuiting calls and returning fallback
                    responses. Netflix found that without circuit breakers, a single failing service
                    could bring down the entire platform within minutes.
                  </li>
                  <li>
                    <strong>Chaos Monkey:</strong> Randomly terminates production instances to ensure
                    services are resilient to failure. Born from the philosophy that in the cloud,
                    failure is not a matter of "if" but "when." Part of the broader Simian Army
                    (Chaos Gorilla, Latency Monkey, etc.).
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Database Migration: The Hardest Part
                </h3>
                <p>
                  Netflix's database migration from Oracle to{' '}
                  <TechTooltip techId="cassandra">Cassandra</TechTooltip> and DynamoDB was by far the
                  most challenging phase. Oracle is a relational database with ACID transactions, complex
                  joins, stored procedures, and decades of business logic embedded in SQL. Cassandra is
                  a NoSQL wide-column store with no joins, no transactions, and a completely different
                  data modeling philosophy.
                </p>
                <p>
                  The migration required <strong>remodeling every data access pattern</strong>. In Oracle,
                  you design tables normalized to third normal form and use JOINs at query time. In
                  Cassandra, you design tables around query patterns -- denormalizing aggressively so that
                  each query can be served by a single partition read. Netflix engineers had to reverse-engineer
                  every SQL query in the monolith, understand the underlying business requirement, and
                  redesign the data model for Cassandra.
                </p>
                <p>
                  The cutover used a dual-write strategy: writes went to both Oracle and Cassandra
                  simultaneously for weeks. A reconciliation process compared records between the two
                  databases and flagged discrepancies. Only when the discrepancy rate dropped to zero
                  did Netflix switch reads from Oracle to Cassandra. Even then, Oracle was kept as a
                  fallback for several months.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cost and Outcomes
                </h3>
                <p>
                  Netflix's AWS bill grew to over <strong>$1 million per month</strong> during the
                  migration (and has since grown to an estimated $9.6 million per month by 2020).
                  However, the cost of expanding their own data centers would have been significantly
                  higher -- Netflix estimated that building new data centers to handle their growth
                  (from 10 million to 200+ million subscribers during the migration period) would have
                  cost hundreds of millions in capital expenditure alone.
                </p>
                <p>
                  More importantly, the cloud enabled Netflix to expand to <strong>190 countries</strong> in
                  January 2016 -- launching in 130 new countries simultaneously. This would have been
                  impossible with owned data centers. The elasticity of AWS allowed Netflix to handle
                  massive traffic spikes (like the release of a new season of a popular show) without
                  over-provisioning hardware year-round.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Lesson from Netflix</strong>
                    <br />
                    Netflix did not "migrate to the cloud." They <strong>re-architected for the cloud</strong>.
                    The migration was not a infrastructure project -- it was a complete transformation of
                    how Netflix built, deployed, and operated software. The Strangler Fig pattern gave them
                    the safety to do this incrementally over 7 years without a single catastrophic failure.
                    If you only take one lesson from this case study, it is this: migration is a strategy
                    problem, not a technology problem.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CASE STUDY: CAPITAL ONE ============ */}
          <section id="case-capital-one">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏦</span>
                  Real Case Study: Capital One (2012-2020)
                </h2>
                <p>
                  Capital One's migration to AWS is the most significant cloud migration in the history
                  of regulated financial services. As the <strong>first major US bank to go all-in on
                  public cloud</strong>, Capital One faced challenges that no technology company had
                  ever encountered: satisfying banking regulators while moving customer financial data
                  to infrastructure they did not own or physically control.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Regulatory Gauntlet
                </h3>
                <p>
                  Capital One is regulated by three federal agencies: the <strong>Office of the Comptroller
                  of the Currency (OCC)</strong>, the <strong>Federal Deposit Insurance Corporation
                  (FDIC)</strong>, and the <strong>Federal Reserve</strong>. Each has strict requirements
                  about where customer data resides, how it is encrypted, who can access it, and how
                  it is audited. Moving to the cloud meant convincing all three regulators that AWS
                  infrastructure met the same security standards as a bank-owned data center.
                </p>
                <p>
                  Capital One's CTO Rob Alexander and cloud leadership team spent months in dialogue
                  with regulators before moving a single workload. They developed a <strong>shared
                  responsibility model</strong> that clearly delineated what AWS was responsible for
                  (physical security, hypervisor, network infrastructure) and what Capital One was
                  responsible for (data encryption, access control, application security, compliance
                  monitoring). This framework became a template for other banks to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Migration: 8 Data Centers, 1,000+ Applications
                </h3>
                <p>
                  Between 2012 and 2020, Capital One migrated over <strong>1,000 applications</strong> from
                  eight on-premises data centers to AWS. The migration was executed in carefully planned
                  waves, with each wave requiring sign-off from both engineering leadership and the
                  compliance team. No application could go live on AWS without passing a rigorous
                  security and compliance review.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Year</th>
                        <th>Milestone</th>
                        <th>Key Challenge</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2012-2013</td>
                        <td>Strategic decision to go cloud-first. Began building cloud team and governance framework.</td>
                        <td>Convincing the board and regulators. No precedent in US banking.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2014-2015</td>
                        <td>First production workloads on AWS. Built internal PaaS on top of AWS.</td>
                        <td>Developers unfamiliar with cloud. Built internal training programs (Cloud Custodian).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2016-2017</td>
                        <td>Migrated customer-facing banking applications. Achieved SOC 2 compliance on AWS.</td>
                        <td>Data residency requirements. Ensuring PII never left approved AWS regions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2018-2019</td>
                        <td>Migrated core banking systems. Achieved PCI DSS and FFIEC compliance.</td>
                        <td>Mainframe dependencies. Some COBOL systems had to be rewritten entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2020</td>
                        <td>Closed all 8 data centers. Became fully cloud-native on AWS.</td>
                        <td>Decommissioning data centers during COVID-19 pandemic required remote operations.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Security Architecture: The Driving Force
                </h3>
                <p>
                  For Capital One, security was not a feature -- it was <strong>the architecture</strong>.
                  Every design decision was made through the lens of security and compliance. Capital One
                  built several open-source tools to enforce security at scale:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Cloud Custodian:</strong> An open-source rules engine for cloud security,
                    compliance, and cost optimization. Capital One built it to automatically detect and
                    remediate policy violations across thousands of AWS accounts. For example, any S3
                    bucket created without encryption would be automatically encrypted or deleted within
                    minutes.
                  </li>
                  <li>
                    <strong>Custom KMS Integration:</strong> Capital One built a custom key management
                    layer on top of AWS KMS (Key Management Service), using{' '}
                    <TechTooltip techId="vault">Vault</TechTooltip> for application-level secrets.
                    Every piece of customer data was encrypted with customer-managed keys, ensuring
                    that even AWS administrators could not read the data.
                  </li>
                  <li>
                    <strong>Automated Compliance:</strong> Instead of manual compliance audits (which
                    take weeks and happen quarterly), Capital One built continuous compliance monitoring.
                    Every AWS resource was continuously checked against SOC 2, PCI DSS, and FFIEC
                    requirements. Non-compliant resources were flagged within seconds and remediated
                    automatically.
                  </li>
                  <li>
                    <strong>Network Isolation:</strong> Each application ran in its own VPC with strict
                    security groups. Inter-service communication used TLS mutual authentication. No
                    application could communicate with another without explicit network policy approval.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Internal PaaS: Abstracting AWS Complexity
                </h3>
                <p>
                  Capital One recognized that not every developer needed to be an AWS expert. They built
                  an internal Platform-as-a-Service on top of AWS that abstracted away infrastructure
                  complexity. Developers deployed applications using simple CLI commands without needing
                  to understand VPCs, security groups, IAM roles, or load balancers. The platform
                  automatically applied security policies, logging, monitoring, and compliance controls.
                </p>
                <p>
                  This internal PaaS used <TechTooltip techId="terraform">Terraform</TechTooltip> modules
                  for infrastructure provisioning, <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  for container orchestration, and <TechTooltip techId="consul">Consul</TechTooltip> for
                  service discovery and configuration management. The platform reduced the time to deploy
                  a new application from weeks (with manual infrastructure requests) to hours.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The 2019 Data Breach: A Sobering Lesson
                </h3>
                <p>
                  In July 2019, Capital One suffered a significant data breach when a former AWS employee
                  exploited a misconfigured web application firewall (WAF) to access over 100 million
                  customer records from Capital One's AWS environment. The breach was not caused by AWS
                  infrastructure being insecure -- it was caused by a Capital One configuration error.
                  This incident reinforced the shared responsibility model: the cloud provider secures
                  the infrastructure, but the customer is responsible for securing their own configurations.
                </p>
                <p>
                  After the breach, Capital One significantly expanded their automated security tooling,
                  added additional layers of WAF rules, and tightened their IAM policies. The incident
                  became a case study in the industry about the importance of proper cloud security
                  configuration.
                </p>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Lesson from Capital One</strong>
                    <br />
                    In regulated industries, <strong>compliance drives architecture more than technical
                    concerns</strong>. Capital One did not choose technologies based on performance
                    benchmarks -- they chose technologies based on whether they could satisfy their
                    regulators. The lesson for system design interviews: always ask about regulatory
                    constraints. They fundamentally change the design.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CASE STUDY: AIRBNB ============ */}
          <section id="case-airbnb">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏠</span>
                  Real Case Study: Airbnb Kubernetes Migration (2017-2020)
                </h2>
                <p>
                  Airbnb's migration story is different from Netflix and Capital One. Airbnb was already
                  on AWS -- they did not need to migrate from on-premises. Instead, they migrated from
                  manually managed EC2 instances provisioned with Chef to a fully orchestrated{' '}
                  <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> platform. This case study
                  illustrates that cloud migration is not always about moving to the cloud -- sometimes
                  it is about <strong>migrating to a better cloud architecture</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Problem: EC2 + Chef at Scale
                </h3>
                <p>
                  By 2017, Airbnb was running over <strong>1,000 services</strong> on EC2 instances
                  managed by Chef cookbooks. Each service had its own Chef recipe that described how
                  to provision an instance, install dependencies, configure the application, and start
                  the process. This approach had several problems:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Slow deployments:</strong> Launching a new service took days because
                    infrastructure provisioning, Chef cookbook writing, load balancer configuration, and
                    monitoring setup were all manual or semi-automated processes.
                  </li>
                  <li>
                    <strong>Configuration drift:</strong> Over time, instances diverged from their Chef
                    recipes due to manual SSH changes, failed Chef runs, and version mismatches. Two
                    instances running the same service might have different configurations.
                  </li>
                  <li>
                    <strong>Poor resource utilization:</strong> Each service owned dedicated EC2 instances,
                    leading to massive over-provisioning. Average CPU utilization across the fleet was
                    estimated at 10-15%, meaning 85-90% of compute spend was wasted.
                  </li>
                  <li>
                    <strong>No self-service:</strong> Developers needed to file tickets with the
                    infrastructure team to deploy new services, scale existing ones, or debug infrastructure
                    issues. The infrastructure team became a bottleneck.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  The Solution: OneTouch and Kubernetes
                </h3>
                <p>
                  Airbnb built an internal platform called <strong>OneTouch</strong> that provided
                  a self-service deployment experience on top of Kubernetes. Developers described their
                  service in a simple configuration file (not a Kubernetes YAML -- Airbnb abstracted
                  away Kubernetes complexity) and OneTouch handled everything: container building, registry
                  push, Kubernetes deployment, load balancer configuration, DNS setup,{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> monitoring integration,
                  and log aggregation.
                </p>
                <p>
                  The migration from EC2+Chef to Kubernetes was executed service-by-service over three
                  years. Airbnb used a pattern they called <strong>"traffic shifting"</strong>: for each
                  service being migrated, they would deploy the Kubernetes version alongside the EC2
                  version, then gradually shift traffic from EC2 to Kubernetes using weighted routing
                  at the load balancer. This was essentially a canary deployment at the infrastructure
                  level.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Before (EC2 + Chef)</th>
                        <th>After (Kubernetes + OneTouch)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>New service deploy time</td>
                        <td style={{ color: '#ef4444' }}>Days to weeks</td>
                        <td style={{ color: '#10b981' }}>Minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment frequency</td>
                        <td style={{ color: '#ef4444' }}>Weekly</td>
                        <td style={{ color: '#10b981' }}>Multiple times per day</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU utilization</td>
                        <td style={{ color: '#ef4444' }}>10-15%</td>
                        <td style={{ color: '#10b981' }}>40-60%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure tickets</td>
                        <td style={{ color: '#ef4444' }}>Hundreds per month</td>
                        <td style={{ color: '#10b981' }}>Near zero (self-service)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rollback time</td>
                        <td style={{ color: '#ef4444' }}>30-60 minutes</td>
                        <td style={{ color: '#10b981' }}>Seconds (Kubernetes rolling update)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Configuration drift</td>
                        <td style={{ color: '#ef4444' }}>Common</td>
                        <td style={{ color: '#10b981' }}>Impossible (immutable containers)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Migration Challenges
                </h3>
                <p>
                  The migration was not without significant challenges:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Stateful services:</strong> Some services stored local state on EC2 instance
                    EBS volumes. Kubernetes pods are ephemeral -- they can be rescheduled to any node at
                    any time. Stateful services had to be refactored to use external stores (
                    <TechTooltip techId="redis">Redis</TechTooltip>,{' '}
                    <TechTooltip techId="s3">S3</TechTooltip>, databases) before they could be
                    containerized.
                  </li>
                  <li>
                    <strong>Service discovery changes:</strong> On EC2, services found each other through
                    DNS entries that pointed to load balancers. On Kubernetes, service discovery uses
                    Kubernetes-native mechanisms (ClusterIP services, Ingress controllers). The migration
                    required updating thousands of service endpoints during the transition period.
                  </li>
                  <li>
                    <strong>Monitoring gaps:</strong> Existing{' '}
                    <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards were built for
                    EC2 instance metrics. Kubernetes introduces a new layer of metrics (pod health,
                    node pressure, scheduler latency) that teams needed to learn to interpret.
                  </li>
                  <li>
                    <strong>Developer education:</strong> Most Airbnb developers had no Kubernetes
                    experience. The platform team invested heavily in documentation, workshops, and
                    office hours. The OneTouch abstraction layer was essential -- most developers never
                    wrote Kubernetes YAML directly.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Lesson from Airbnb</strong>
                    <br />
                    Cloud migration is as much about <strong>developer experience</strong> as it is
                    about infrastructure. Airbnb did not ask developers to learn Kubernetes -- they
                    built a platform that made Kubernetes invisible. The technical migration was the
                    easy part; changing developer workflows and earning their trust in the new platform
                    was the hard part. In any migration, the people problem is bigger than the
                    technology problem.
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
                  The migration architecture is not the target system architecture -- it is the
                  architecture of the migration process itself. This is the system that orchestrates
                  the movement of applications, data, and traffic from source (on-premises) to target
                  (cloud) while maintaining zero downtime.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', padding: 24, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                  <svg viewBox="0 0 900 520" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
                    {/* Background */}
                    <defs>
                      <linearGradient id="onprem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e293b" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                      <linearGradient id="cloud-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1e1b4b" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                      <linearGradient id="pipeline-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#164e63" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* On-Prem Box */}
                    <rect x="20" y="30" width="220" height="460" rx="12" fill="url(#onprem-grad)" stroke="#334155" strokeWidth="1.5" />
                    <text x="130" y="60" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="14">ON-PREMISES DC</text>

                    <rect x="40" y="80" width="180" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="130" y="107" textAnchor="middle" fill="#e2e8f0" fontSize="11">Application Servers</text>

                    <rect x="40" y="140" width="180" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="130" y="167" textAnchor="middle" fill="#e2e8f0" fontSize="11">Databases (Oracle/MySQL)</text>

                    <rect x="40" y="200" width="180" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="130" y="227" textAnchor="middle" fill="#e2e8f0" fontSize="11">Storage (SAN/NAS)</text>

                    <rect x="40" y="260" width="180" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="130" y="287" textAnchor="middle" fill="#e2e8f0" fontSize="11">Message Queues</text>

                    <rect x="40" y="320" width="180" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="130" y="347" textAnchor="middle" fill="#e2e8f0" fontSize="11">Load Balancers</text>

                    <rect x="40" y="390" width="180" height="80" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4" />
                    <text x="130" y="420" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="600">CDC Agent</text>
                    <text x="130" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Captures DB changes</text>
                    <text x="130" y="455" textAnchor="middle" fill="#94a3b8" fontSize="9">in real-time</text>

                    {/* Migration Pipeline */}
                    <rect x="290" y="30" width="310" height="460" rx="12" fill="url(#pipeline-grad)" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="6" />
                    <text x="445" y="60" textAnchor="middle" fill="#0ea5e9" fontWeight="700" fontSize="14">MIGRATION PIPELINE</text>

                    <rect x="310" y="80" width="270" height="45" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="445" y="100" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Assessment & Discovery</text>
                    <text x="445" y="115" textAnchor="middle" fill="#94a3b8" fontSize="9">App profiling, dependency mapping</text>

                    <rect x="310" y="145" width="270" height="45" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="445" y="165" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Data Sync (CDC + Bulk)</text>
                    <text x="445" y="180" textAnchor="middle" fill="#94a3b8" fontSize="9">Continuous replication via Kafka</text>

                    <rect x="310" y="210" width="270" height="45" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="445" y="230" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Schema Conversion</text>
                    <text x="445" y="245" textAnchor="middle" fill="#94a3b8" fontSize="9">Oracle to PostgreSQL transforms</text>

                    <rect x="310" y="275" width="270" height="45" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="445" y="295" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Automated Testing</text>
                    <text x="445" y="310" textAnchor="middle" fill="#94a3b8" fontSize="9">Functional, perf, data validation</text>

                    <rect x="310" y="340" width="270" height="45" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="1" />
                    <text x="445" y="360" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">Traffic Shifting (Blue-Green)</text>
                    <text x="445" y="375" textAnchor="middle" fill="#94a3b8" fontSize="9">Gradual cutover with health checks</text>

                    <rect x="310" y="405" width="270" height="65" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="445" y="430" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="600">Validation & Rollback Gate</text>
                    <text x="445" y="448" textAnchor="middle" fill="#94a3b8" fontSize="9">Data consistency checks</text>
                    <text x="445" y="462" textAnchor="middle" fill="#94a3b8" fontSize="9">Performance benchmarks pass/fail</text>

                    {/* Cloud Box */}
                    <rect x="650" y="30" width="230" height="460" rx="12" fill="url(#cloud-grad)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="765" y="60" textAnchor="middle" fill="#8b5cf6" fontWeight="700" fontSize="14">CLOUD (AWS/GCP/Azure)</text>

                    <rect x="670" y="80" width="190" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="765" y="107" textAnchor="middle" fill="#e2e8f0" fontSize="11">Kubernetes Cluster</text>

                    <rect x="670" y="140" width="190" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="765" y="167" textAnchor="middle" fill="#e2e8f0" fontSize="11">Managed DB (RDS/Aurora)</text>

                    <rect x="670" y="200" width="190" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="765" y="227" textAnchor="middle" fill="#e2e8f0" fontSize="11">Object Storage (S3)</text>

                    <rect x="670" y="260" width="190" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="765" y="287" textAnchor="middle" fill="#e2e8f0" fontSize="11">Managed Kafka / SQS</text>

                    <rect x="670" y="320" width="190" height="45" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                    <text x="765" y="347" textAnchor="middle" fill="#e2e8f0" fontSize="11">ALB / CloudFront CDN</text>

                    <rect x="670" y="390" width="190" height="80" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4" />
                    <text x="765" y="420" textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="600">Monitoring Stack</text>
                    <text x="765" y="440" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>
                    <text x="765" y="455" textAnchor="middle" fill="#94a3b8" fontSize="9">CloudWatch, alerts</text>

                    {/* Arrows */}
                    <line x1="240" y1="102" x2="305" y2="102" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="240" y1="162" x2="305" y2="167" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="240" y1="430" x2="305" y2="167" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrowhead)" />
                    <line x1="585" y1="102" x2="665" y2="102" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="585" y1="167" x2="665" y2="162" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="585" y1="362" x2="665" y2="347" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Direct Connect label */}
                    <text x="445" y="500" textAnchor="middle" fill="#94a3b8" fontSize="10" fontStyle="italic">
                      Connected via AWS Direct Connect (10 Gbps dedicated link)
                    </text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Architecture Components Explained
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'CDC Agent (Source Side)',
                      desc: 'A Change Data Capture agent installed on the source database reads the transaction log (Oracle redo log, MySQL binlog, PostgreSQL WAL) and streams every INSERT, UPDATE, DELETE to a Kafka topic. This enables real-time data replication without impacting source database performance. Tools: Debezium, AWS DMS, Oracle GoldenGate.',
                    },
                    {
                      title: 'Migration Pipeline',
                      desc: 'Orchestrates the entire migration process. Assessment automatically profiles applications (CPU, memory, disk, network patterns). Data Sync establishes continuous replication. Schema Conversion transforms DDL/DML between database engines. Automated Testing validates functional correctness, performance benchmarks, and data consistency. Traffic Shifting gradually moves user traffic using weighted DNS or load balancer rules.',
                    },
                    {
                      title: 'Validation & Rollback Gate',
                      desc: 'The final checkpoint before full cutover. Automated data consistency checks compare row counts, checksums, and sample records between source and target databases. Performance benchmarks ensure the cloud deployment meets or exceeds on-prem latency and throughput. If any check fails, the gate blocks cutover and triggers rollback to on-prem automatically.',
                    },
                    {
                      title: 'Cloud Landing Zone',
                      desc: 'Pre-provisioned cloud infrastructure including VPCs, IAM policies, security groups, monitoring (Prometheus/Grafana), logging (ELK/CloudWatch), CI/CD pipelines, and compliance guardrails. Built entirely with Terraform for reproducibility. Every cloud resource is tagged with cost center, application owner, and migration wave for tracking.',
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

          {/* ============ STRANGLER FIG PATTERN ============ */}
          <section id="strangler-fig">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌿</span>
                  The Strangler Fig Pattern
                </h2>
                <p>
                  Named after the strangler fig tree that grows around a host tree and eventually replaces
                  it, this pattern is the gold standard for incremental migration. Instead of a risky
                  "big bang" cutover, the Strangler Fig pattern routes traffic through a facade (typically
                  a reverse proxy or API gateway) that selectively directs requests to either the old
                  (on-prem) or new (cloud) system. Over time, more and more routes are directed to the
                  cloud until the on-prem system handles no traffic and can be decommissioned.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  How It Works
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Deploy Facade / Reverse Proxy',
                      desc: 'Place an Nginx or API Gateway in front of the legacy system. All traffic flows through the facade. Initially, 100% of traffic routes to the on-prem system. The facade adds latency (typically <1ms) but provides the routing control needed for incremental migration.',
                    },
                    {
                      title: 'Build New Features Cloud-Native',
                      desc: 'All new feature development happens on the cloud platform. New API endpoints are registered in the facade and route directly to cloud services. The on-prem system is never modified for new features. This naturally shifts the "center of gravity" toward the cloud.',
                    },
                    {
                      title: 'Migrate Existing Features Incrementally',
                      desc: 'When an existing feature needs modification (bug fix, performance improvement, feature enhancement), rebuild it on the cloud instead of modifying the on-prem version. Update the facade routing to direct that feature\'s traffic to the cloud. Validate with canary testing.',
                    },
                    {
                      title: 'Decommission On-Prem',
                      desc: 'When all routes have been migrated to the cloud and the on-prem system receives zero traffic for a sustained period (typically 30-90 days), decommission the on-prem infrastructure. Keep backups for compliance retention periods.',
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
                  Nginx Routing Configuration Example
                </h3>
                <p>
                  Here is a practical example of how the Strangler Fig facade routes traffic using{' '}
                  <TechTooltip techId="nginx">Nginx</TechTooltip>. As migration progresses, routes are
                  moved from the on-prem upstream to the cloud upstream:
                </p>

                <pre style={{ background: '#0f172a', borderRadius: 12, padding: 20, overflowX: 'auto', fontSize: '0.85rem', lineHeight: 1.7, border: '1px solid rgba(99, 102, 241, 0.2)', marginTop: 16 }}>
                  <code style={{ color: '#e2e8f0' }}>{`# Strangler Fig Reverse Proxy Configuration
# Migration Phase: 60% cloud, 40% on-prem

upstream legacy_onprem {
    server 10.0.1.100:8080;    # On-prem app server 1
    server 10.0.1.101:8080;    # On-prem app server 2
    keepalive 32;
}

upstream cloud_services {
    server cloud-alb-1234.us-east-1.elb.amazonaws.com:443;
    keepalive 64;
}

# ---- Already migrated routes (100% cloud) ----

location /api/v2/users {
    proxy_pass https://cloud_services;
    proxy_set_header X-Migration-Source "cloud";
    proxy_set_header X-Request-ID $request_id;

    # Health check: fall back to on-prem if cloud is down
    proxy_next_upstream error timeout http_502 http_503;
    error_page 502 503 = @fallback_onprem;
}

location /api/v2/search {
    proxy_pass https://cloud_services;
    proxy_set_header X-Migration-Source "cloud";
}

location /api/v2/notifications {
    proxy_pass https://cloud_services;
    proxy_set_header X-Migration-Source "cloud";
}

# ---- Currently migrating (canary: 10% cloud, 90% on-prem) ----

location /api/v2/payments {
    # Split traffic using Nginx split_clients module
    split_clients "$request_id" $migration_backend {
        10%    cloud_services;
        *      legacy_onprem;
    }
    proxy_pass http://$migration_backend;
    proxy_set_header X-Migration-Phase "canary";

    # Log both responses for comparison
    access_log /var/log/nginx/migration_comparison.log migration_format;
}

# ---- Not yet migrated (100% on-prem) ----

location /api/v2/billing {
    proxy_pass http://legacy_onprem;
    proxy_set_header X-Migration-Source "onprem";
}

location /api/v2/reports {
    proxy_pass http://legacy_onprem;
    proxy_set_header X-Migration-Source "onprem";
}

# ---- Fallback handler ----

location @fallback_onprem {
    proxy_pass http://legacy_onprem;
    proxy_set_header X-Migration-Fallback "true";
    access_log /var/log/nginx/migration_fallbacks.log;
}`}</code>
                </pre>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Critical: Session Affinity During Migration</strong>
                    <br />
                    When splitting traffic between on-prem and cloud, ensure session affinity. A user
                    who starts a multi-step workflow (e.g., checkout) on the on-prem system must complete
                    it there. Switching mid-workflow to the cloud system where the session state does not
                    exist will cause errors. Use sticky sessions based on user ID or session cookie, not
                    random distribution.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATABASE MIGRATION ============ */}
          <section id="database-migration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  Database Migration Strategies
                </h2>
                <p>
                  Database migration is universally acknowledged as the hardest part of any cloud migration.
                  Applications are stateless and can be redeployed in minutes; databases contain years of
                  irreplaceable business data and cannot tolerate any loss. Every Netflix, Capital One,
                  and Airbnb engineer interviewed about their migration says the same thing: the database
                  migration was the most stressful, most time-consuming, and most technically challenging
                  phase.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Homogeneous vs. Heterogeneous Migration
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>Example</th>
                        <th>Difficulty</th>
                        <th>Tools</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Homogeneous</td>
                        <td>Oracle on-prem to Oracle on RDS</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>AWS DMS, Oracle Data Pump, native replication</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Heterogeneous</td>
                        <td>Oracle on-prem to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> on RDS</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>AWS SCT + DMS, Ora2Pg, manual schema rewrite</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  Heterogeneous migrations require <strong>schema conversion</strong> -- translating
                  Oracle PL/SQL stored procedures, triggers, sequences, and data types to PostgreSQL
                  equivalents. AWS Schema Conversion Tool (SCT) automates 60-80% of conversions, but
                  the remaining 20-40% requires manual rewriting. This is where most migration timelines
                  blow up.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  CDC-Based Continuous Replication
                </h3>
                <p>
                  Change Data Capture (CDC) is the foundation of zero-downtime database migration. A CDC
                  agent reads the source database's transaction log and streams every change to the target
                  database in near real-time. The source database is unaware of the CDC agent -- there is
                  no performance impact on production workloads.
                </p>

                <pre style={{ background: '#0f172a', borderRadius: 12, padding: 20, overflowX: 'auto', fontSize: '0.85rem', lineHeight: 1.7, border: '1px solid rgba(99, 102, 241, 0.2)', marginTop: 16 }}>
                  <code style={{ color: '#e2e8f0' }}>{`# CDC Pipeline: Source DB -> Debezium -> Kafka -> Target DB
# Using Debezium for CDC (captures Oracle redo log changes)

# 1. Debezium connector configuration (deployed on Kafka Connect)
{
  "name": "oracle-source-connector",
  "config": {
    "connector.class": "io.debezium.connector.oracle.OracleConnector",
    "database.hostname": "10.0.1.50",
    "database.port": "1521",
    "database.user": "cdc_reader",
    "database.dbname": "PRODDB",
    "database.server.name": "prod-oracle",
    "schema.include.list": "APP_SCHEMA",
    "table.include.list": "APP_SCHEMA.USERS,APP_SCHEMA.ORDERS,APP_SCHEMA.PAYMENTS",

    # Snapshot mode: initial bulk load + ongoing CDC
    "snapshot.mode": "initial",

    # Kafka topic naming
    "topic.prefix": "migration.cdc",

    # Handle schema changes gracefully
    "schema.history.internal.kafka.bootstrap.servers": "kafka:9092",
    "schema.history.internal.kafka.topic": "schema-changes.prod-oracle"
  }
}

# 2. Kafka Sink Connector (writes to target PostgreSQL)
{
  "name": "postgres-sink-connector",
  "config": {
    "connector.class": "io.confluent.connect.jdbc.JdbcSinkConnector",
    "connection.url": "jdbc:postgresql://target-rds.us-east-1.rds.amazonaws.com:5432/proddb",
    "topics.regex": "migration.cdc.APP_SCHEMA.*",
    "insert.mode": "upsert",
    "pk.mode": "record_key",
    "auto.create": "false",
    "auto.evolve": "false",

    # Transform Oracle types to PostgreSQL types
    "transforms": "unwrap,convertTimestamp",
    "transforms.unwrap.type": "io.debezium.transforms.ExtractNewRecordState",
    "transforms.convertTimestamp.type": "org.apache.kafka.connect.transforms.TimestampConverter$Value",
    "transforms.convertTimestamp.target.type": "Timestamp",
    "transforms.convertTimestamp.field": "CREATED_AT"
  }
}`}</code>
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Dual-Write Pattern for Zero-Downtime Cutover
                </h3>
                <p>
                  The dual-write pattern ensures zero data loss during the cutover moment. The application
                  writes to both the source and target databases simultaneously. Reads gradually shift
                  from source to target. Here is the sequence:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Bulk Load + CDC',
                      desc: 'Load historical data from source to target (days to weeks depending on data volume). Start CDC replication to capture changes that occur during the bulk load. After bulk load completes, CDC catches up the delta.',
                    },
                    {
                      title: 'Phase 2: Dual-Write Enabled',
                      desc: 'Application writes go to both databases. CDC is paused (dual-write replaces it). A reconciliation job compares records between source and target every hour, flagging any discrepancies. Fix discrepancies before proceeding.',
                    },
                    {
                      title: 'Phase 3: Shadow Reads',
                      desc: 'Application reads from the source database (primary) and simultaneously reads from the target database (shadow). Responses from both are compared but only the source response is returned to the user. This validates that the target database returns identical results.',
                    },
                    {
                      title: 'Phase 4: Read Cutover',
                      desc: 'When shadow reads show 100% consistency for 7+ days, switch primary reads to the target database. Source becomes the shadow. Monitor closely for any discrepancies.',
                    },
                    {
                      title: 'Phase 5: Write Cutover',
                      desc: 'Stop writing to the source database. Target is now the sole database. Keep the source running in read-only mode for 30-90 days as a rollback safety net.',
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
                  Schema Conversion Challenges
                </h3>
                <p>
                  Moving from Oracle to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> is not
                  a simple find-and-replace. Here are the most common conversion pain points:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Oracle Feature</th>
                        <th>PostgreSQL Equivalent</th>
                        <th>Conversion Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PL/SQL Stored Procedures</td>
                        <td>PL/pgSQL Functions</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard -- syntax differs significantly, package system has no equivalent</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SEQUENCES</td>
                        <td>SERIAL / IDENTITY columns</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Easy -- mostly automated</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Oracle NUMBER(38)</td>
                        <td>NUMERIC / BIGINT</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- precision/scale mapping needs validation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Oracle DATE (includes time)</td>
                        <td>TIMESTAMP</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- Oracle DATE includes time, PostgreSQL DATE does not</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Materialized Views (refresh on commit)</td>
                        <td>Materialized Views (manual refresh)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard -- no auto-refresh, need triggers or pg_cron</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Oracle Partitioning</td>
                        <td>PostgreSQL native partitioning</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- syntax differs, feature parity improved in PG 12+</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Pro Tip: Test with Production Traffic</strong>
                    <br />
                    Never trust schema conversion until you have replayed production queries against the
                    target database. Capture a day's worth of production SQL queries (sanitized),
                    replay them against PostgreSQL, and compare results. Edge cases in date handling,
                    NULL behavior, and implicit type casting will surface immediately.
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
                  API Design: Migration Management
                </h2>
                <p>
                  The migration platform exposes APIs for managing the lifecycle of each application
                  migration. These APIs are used by the migration team, CI/CD pipelines, and the
                  migration dashboard.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/migrations</code></td>
                        <td>Create a new migration plan for an application. Includes source config, target config, migration strategy (rehost/replatform/refactor), and schedule.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#60a5fa' }}>GET</code></td>
                        <td><code>/api/v1/migrations/&#123;id&#125;</code></td>
                        <td>Get detailed status of a migration including current phase, data sync lag, error counts, and health checks.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PUT</code></td>
                        <td><code>/api/v1/migrations/&#123;id&#125;/traffic</code></td>
                        <td>Adjust traffic split between source and target. Accepts percentage (0-100) with optional canary config.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/migrations/&#123;id&#125;/cutover</code></td>
                        <td>Initiate full cutover. Runs validation checks, shifts 100% traffic to target, marks source as standby.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#ef4444' }}>POST</code></td>
                        <td><code>/api/v1/migrations/&#123;id&#125;/rollback</code></td>
                        <td>Emergency rollback. Immediately shifts all traffic back to source. Resumes CDC replication.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#60a5fa' }}>GET</code></td>
                        <td><code>/api/v1/migrations/&#123;id&#125;/validation</code></td>
                        <td>Run data consistency validation. Compares row counts, checksums, and sample records between source and target.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#60a5fa' }}>GET</code></td>
                        <td><code>/api/v1/waves</code></td>
                        <td>List all migration waves with status, timeline, and dependency graph.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#60a5fa' }}>GET</code></td>
                        <td><code>/api/v1/dashboard/summary</code></td>
                        <td>Aggregated migration progress: total apps, migrated count, in-progress count, blocked count, estimated completion date.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Migration Status Response Example
                </h3>

                <pre style={{ background: '#0f172a', borderRadius: 12, padding: 20, overflowX: 'auto', fontSize: '0.85rem', lineHeight: 1.7, border: '1px solid rgba(99, 102, 241, 0.2)', marginTop: 16 }}>
                  <code style={{ color: '#e2e8f0' }}>{`// GET /api/v1/migrations/mig-2024-0847
{
  "migration_id": "mig-2024-0847",
  "application": "payment-service",
  "strategy": "replatform",
  "wave": 12,
  "status": "in_progress",
  "phase": "traffic_shifting",
  "source": {
    "type": "on_premises",
    "datacenter": "us-east-dc-3",
    "database": "oracle-12c",
    "servers": 8
  },
  "target": {
    "type": "aws",
    "region": "us-east-1",
    "database": "aurora-postgresql-15",
    "compute": "eks-cluster-prod"
  },
  "traffic_split": {
    "source_percent": 25,
    "target_percent": 75,
    "strategy": "weighted_round_robin",
    "sticky_sessions": true
  },
  "data_sync": {
    "method": "cdc_debezium",
    "replication_lag_ms": 1200,
    "records_synced": 847293847,
    "records_pending": 0,
    "last_sync_at": "2024-11-15T14:32:01Z"
  },
  "validation": {
    "row_count_match": true,
    "checksum_match": true,
    "sample_comparison": "pass",
    "last_validated_at": "2024-11-15T14:30:00Z"
  },
  "health_checks": {
    "source_healthy": true,
    "target_healthy": true,
    "latency_p99_ms": 45,
    "error_rate_percent": 0.01
  },
  "timeline": {
    "started_at": "2024-10-01T00:00:00Z",
    "estimated_cutover": "2024-11-20T02:00:00Z",
    "rollback_deadline": "2024-12-20T00:00:00Z"
  }
}`}</code>
                </pre>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST OPTIMIZATION & FINOPS ============ */}
          <section id="cost-optimization">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Cost Optimization & FinOps
                </h2>
                <p>
                  The promise of cloud migration is cost savings, but the reality is that many organizations
                  see their costs <strong>increase</strong> after migration -- sometimes by 2-3x. This
                  happens because they lift-and-shift oversized instances, leave resources running 24/7
                  that only need to run during business hours, and fail to take advantage of cloud pricing
                  models. FinOps (Financial Operations) is the practice of bringing financial accountability
                  to cloud spending.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Cloud Pricing Models Compared
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Pricing Model</th>
                        <th>Discount vs On-Demand</th>
                        <th>Commitment</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-Demand</td>
                        <td>Baseline (0%)</td>
                        <td>None</td>
                        <td>Variable workloads, dev/test environments, migration evaluation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reserved Instances (1yr)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>30-40% savings</td>
                        <td>1 year, specific instance type</td>
                        <td>Steady-state production workloads with predictable capacity</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reserved Instances (3yr)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>50-60% savings</td>
                        <td>3 years, specific instance type</td>
                        <td>Core infrastructure -- databases, base compute that will not change</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Savings Plans</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>20-50% savings</td>
                        <td>1-3 years, $/hr commitment</td>
                        <td>Flexible workloads where instance types may change</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot Instances</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>60-90% savings</td>
                        <td>None (can be interrupted)</td>
                        <td>Batch processing, CI/CD, fault-tolerant workloads, data processing</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Right-Sizing: The Biggest Quick Win
                </h3>
                <p>
                  Studies by AWS, RightScale, and Datadog consistently show that <strong>40-60% of cloud
                  instances are oversized</strong>. Organizations lift-and-shift their on-prem server
                  specs (which were already over-provisioned because adding hardware was slow and painful)
                  directly to cloud instance types. A server that was provisioned with 64 GB RAM because
                  it "might need it someday" becomes an r5.2xlarge at $0.504/hour when it actually needs
                  an m5.large at $0.096/hour.
                </p>
                <p>
                  Right-sizing should happen <strong>after migration, not during</strong>. First, get the
                  application running on the cloud with its current specs. Then use 2-4 weeks of{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> metrics to observe actual CPU,
                  memory, and I/O utilization. Downsize to the smallest instance type that meets peak
                  demand plus 20% headroom. AWS Compute Optimizer and Google Cloud Recommender automate
                  this analysis.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Total Cost of Ownership: On-Prem vs Cloud
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cost Category</th>
                        <th>On-Premises (Annual)</th>
                        <th>Cloud (Annual, Optimized)</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute</td>
                        <td>$12M (amortized over 5 years)</td>
                        <td>$8M (mix of RI + Spot)</td>
                        <td>Cloud wins with elasticity -- scale down nights/weekends saves 30%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage</td>
                        <td>$6M (SAN/NAS hardware + maintenance)</td>
                        <td>$3M (S3 + lifecycle tiering)</td>
                        <td>S3 Glacier for archives reduces storage cost by 90% for cold data</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Networking</td>
                        <td>$2M (switches, routers, ISP)</td>
                        <td>$4M (data egress charges)</td>
                        <td>Cloud networking is more expensive -- egress charges add up fast</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Staff (infra ops)</td>
                        <td>$8M (20+ infra engineers)</td>
                        <td>$4M (10 cloud engineers)</td>
                        <td>Managed services reduce ops headcount. Remaining staff are higher-skill.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Facilities</td>
                        <td>$5M (power, cooling, real estate, physical security)</td>
                        <td>$0</td>
                        <td>Eliminated entirely. This is often the most compelling argument for CFOs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Licensing</td>
                        <td>$4M (Oracle, VMware, Windows Server)</td>
                        <td>$1M (Linux, open-source DB)</td>
                        <td>Switching to PostgreSQL and Linux eliminates Oracle and VMware licensing</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><strong>Total</strong></td>
                        <td><strong>$37M/year</strong></td>
                        <td><strong>$20M/year</strong></td>
                        <td><strong>46% savings post-optimization</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Hidden Cost: Dual-Running Period</strong>
                    <br />
                    During the 2-4 year migration period, you are paying for <strong>both</strong> on-prem
                    and cloud simultaneously. This can increase total infrastructure spend by 50-100%.
                    CFOs must budget for this temporary cost spike. The savings only materialize after
                    data centers are fully decommissioned. This is why speed of migration matters --
                    every month of dual-running costs tens of thousands to millions of dollars.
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
                  Post-Migration Scaling Strategies
                </h2>
                <p>
                  Once applications are on the cloud, the real benefit unlocks: elastic scaling that was
                  impossible on-premises. On-prem, adding capacity meant ordering hardware (6-12 week lead
                  time), racking it, cabling it, installing the OS, and configuring it. In the cloud,
                  scaling happens in seconds. But automatic scaling requires proper architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Horizontal Pod Autoscaling (Kubernetes)
                </h3>
                <p>
                  For applications running on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>,
                  Horizontal Pod Autoscaler (HPA) automatically adjusts the number of pod replicas based
                  on CPU utilization, memory usage, or custom metrics from{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip>. The key is choosing the
                  right metric: CPU-based scaling works for compute-bound services, but queue-depth-based
                  scaling is better for async workers consuming from{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip>.
                </p>

                <pre style={{ background: '#0f172a', borderRadius: 12, padding: 20, overflowX: 'auto', fontSize: '0.85rem', lineHeight: 1.7, border: '1px solid rgba(99, 102, 241, 0.2)', marginTop: 16 }}>
                  <code style={{ color: '#e2e8f0' }}>{`# Kubernetes HPA with custom Prometheus metrics
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: payment-service-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: payment-service
  minReplicas: 3
  maxReplicas: 50
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
        - type: Pods
          value: 4
          periodSeconds: 60      # Add up to 4 pods per minute
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 10
          periodSeconds: 60      # Remove up to 10% of pods per minute
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
    - type: Pods
      pods:
        metric:
          name: http_requests_per_second
        target:
          type: AverageValue
          averageValue: "1000"    # Scale when avg RPS exceeds 1000 per pod`}</code>
                </pre>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Database Scaling Post-Migration
                </h3>
                <p>
                  Managed database services provide scaling options unavailable on-premises:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Read Replicas:</strong> Aurora <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>{' '}
                    supports up to 15 read replicas with sub-millisecond replication lag. Route read-heavy
                    queries to replicas, keeping the primary for writes.
                  </li>
                  <li>
                    <strong>Aurora Serverless v2:</strong> Automatically scales database compute from 0.5
                    to 128 ACUs (Aurora Capacity Units) based on demand. Ideal for variable workloads --
                    scales to zero during off-hours (dev/test) or handles traffic spikes without manual
                    intervention.
                  </li>
                  <li>
                    <strong>Global Databases:</strong> Aurora Global Database replicates across up to 5
                    AWS regions with sub-second replication lag. Provides disaster recovery and low-latency
                    reads for global users.
                  </li>
                  <li>
                    <strong>Connection Pooling:</strong> RDS Proxy pools database connections, reducing
                    the connection overhead that kills database performance at scale. A Kubernetes cluster
                    with 200 pods each opening 10 connections would require 2,000 database connections --
                    far beyond what most databases can handle efficiently. RDS Proxy multiplexes these
                    into a smaller pool.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Region Architecture
                </h3>
                <p>
                  Post-migration, organizations can deploy to multiple regions -- something that would
                  have required building new data centers on-prem. A multi-region architecture using{' '}
                  <TechTooltip techId="terraform">Terraform</TechTooltip> modules ensures identical
                  infrastructure across regions. Traffic is routed using AWS Route 53 latency-based
                  routing or Google Cloud global load balancing. Data replication between regions uses
                  managed services (Aurora Global Database, DynamoDB Global Tables, S3 Cross-Region
                  Replication) rather than custom-built solutions.
                </p>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Scaling Insight: Design for 10x, Plan for 100x</strong>
                    <br />
                    On-premises, you design for current load plus 20% headroom because adding capacity is
                    slow and expensive. In the cloud, you design your architecture to handle 10x current
                    load (auto-scaling handles the rest) and plan your cost model for 100x (to understand
                    what your cloud bill looks like if the business 100x's). The architecture must scale;
                    the cost model must remain sustainable.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Cloud migrations fail for predictable reasons. The following bottlenecks are observed
                  in nearly every large-scale migration program. Knowing them in advance allows you to
                  plan mitigations proactively.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Why It Happens</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Gravity</td>
                        <td>Large datasets (PBs) are physically difficult to move. Network bandwidth is finite.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical -- can delay entire program by months</td>
                        <td>Use AWS Snowball/Snowmobile for bulk transfer. Start data migration first. Use CDC for ongoing sync.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Bandwidth</td>
                        <td>Direct Connect links saturate during peak migration. On-prem to cloud latency adds 5-20ms to every call.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>High -- slows data replication and hybrid operations</td>
                        <td>Provision multiple Direct Connect links. Compress data in transit. Batch small writes into larger transfers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Skill Gaps</td>
                        <td>Teams are experts in on-prem tools (VMware, Oracle, F5) but not cloud services (EKS, Aurora, ALB).</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- slows migration velocity, increases error rates</td>
                        <td>Invest in training (AWS certifications). Hire cloud-experienced engineers. Pair on-prem experts with cloud experts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vendor Lock-in</td>
                        <td>Using cloud-specific services (Lambda, DynamoDB, BigQuery) creates dependencies that make switching providers expensive.</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- long-term strategic risk</td>
                        <td>Use portable abstractions (Kubernetes, Terraform, PostgreSQL) for core services. Accept lock-in for commodity services where the switching cost is low.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compliance Gaps</td>
                        <td>Cloud environments have different security models. Existing compliance controls (physical access logs, network segmentation) do not translate directly.</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical -- can block migration entirely for regulated industries</td>
                        <td>Engage compliance team from day one. Use tools like Cloud Custodian for automated compliance. Build compliance-as-code into landing zone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cultural Resistance</td>
                        <td>Teams fear job loss, distrust new technology, or resist changing workflows. "We've always done it this way."</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium -- manifests as slow adoption, shadow IT, and passive resistance</td>
                        <td>Show early wins. Involve resistors in design decisions. Demonstrate that cloud skills increase career value. Build internal platforms that simplify the developer experience.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The Non-Technical Bottleneck Nobody Talks About</strong>
                    <br />
                    In every migration post-mortem, the biggest surprise is that the <strong>technical
                    challenges were the easy part</strong>. The hard parts were organizational: getting
                    budget approval, aligning teams on priorities, training engineers, managing change
                    resistance, and maintaining executive sponsorship over a multi-year program. A
                    migration without a strong executive sponsor who shields the team from scope creep
                    and budget cuts will fail, regardless of the technical strategy.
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
                  Trade-offs & Decisions
                </h2>
                <p>
                  Every cloud migration involves irreversible decisions with long-term consequences.
                  These are the key trade-offs you must analyze and justify in a system design interview.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  1. Single Cloud vs. Multi-Cloud
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Single Cloud</th>
                        <th>Multi-Cloud</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Complexity</td>
                        <td style={{ color: '#10b981' }}>Low -- one set of tools, one billing system, one security model</td>
                        <td style={{ color: '#ef4444' }}>High -- must maintain expertise in 2-3 clouds, different APIs for everything</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vendor Lock-in Risk</td>
                        <td style={{ color: '#ef4444' }}>High -- provider can raise prices, change APIs, or deprecate services</td>
                        <td style={{ color: '#10b981' }}>Low -- negotiation leverage, can shift workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Optimization</td>
                        <td style={{ color: '#10b981' }}>Deeper discounts from committed spend with one provider</td>
                        <td style={{ color: '#f59e0b' }}>Can cherry-pick best-priced services from each provider, but overhead reduces savings</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best-of-Breed</td>
                        <td style={{ color: '#f59e0b' }}>Limited to one provider's services (e.g., must use DynamoDB instead of Spanner)</td>
                        <td style={{ color: '#10b981' }}>Can use BigQuery for analytics, AWS for compute, Azure for enterprise integration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation</td>
                        <td colSpan="2">Start single-cloud (Netflix chose AWS, Capital One chose AWS). Multi-cloud adds complexity that slows down migration. Consider multi-cloud only if regulatory requirements demand it or if specific workloads genuinely benefit from a different provider.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  2. Lift-and-Shift vs. Re-Architect
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Lift-and-Shift</th>
                        <th>Re-Architect</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Speed</td>
                        <td style={{ color: '#10b981' }}>Weeks per application</td>
                        <td style={{ color: '#ef4444' }}>Months to years per application</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud Benefits</td>
                        <td style={{ color: '#ef4444' }}>Minimal -- same inefficient architecture, just on VMs in the cloud</td>
                        <td style={{ color: '#10b981' }}>Full -- elasticity, managed services, serverless, auto-scaling</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Risk</td>
                        <td style={{ color: '#10b981' }}>Low -- application does not change, only the hosting environment</td>
                        <td style={{ color: '#ef4444' }}>High -- rewriting introduces new bugs, changes behavior</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Long-term Cost</td>
                        <td style={{ color: '#ef4444' }}>Often higher than on-prem (paying cloud prices for on-prem architecture)</td>
                        <td style={{ color: '#10b981' }}>Lower -- cloud-native apps use resources efficiently</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation</td>
                        <td colSpan="2">Use lift-and-shift for applications with short remaining lifespan, urgent datacenter exits, or low business value. Re-architect for core business applications that need to scale, evolve, and benefit from cloud-native services. Netflix chose re-architecture and it took 7 years. The payoff was worth it because Netflix's core business depends on its infrastructure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  3. Big Bang vs. Incremental Migration
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Big Bang</th>
                        <th>Incremental (Strangler Fig)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Downtime Risk</td>
                        <td style={{ color: '#ef4444' }}>High -- single cutover window, if it fails, rollback is expensive</td>
                        <td style={{ color: '#10b981' }}>Low -- each increment is small and independently rollback-able</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Timeline</td>
                        <td style={{ color: '#10b981' }}>Shorter total timeline (months, not years)</td>
                        <td style={{ color: '#ef4444' }}>Longer total timeline (years)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dual-Run Cost</td>
                        <td style={{ color: '#10b981' }}>Minimal -- short overlap period</td>
                        <td style={{ color: '#ef4444' }}>Significant -- years of paying for both environments</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation</td>
                        <td colSpan="2">Big bang is only appropriate for small, self-contained systems with acceptable downtime windows. For enterprise-scale migrations, incremental is the only responsible approach. Netflix, Capital One, and Airbnb all used incremental strategies. The higher dual-run cost is insurance against catastrophic failure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  4. Managed Services vs. Self-Managed
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Factor</th>
                        <th>Managed Services (RDS, EKS, MSK)</th>
                        <th>Self-Managed (EC2 + manual setup)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ops Overhead</td>
                        <td style={{ color: '#10b981' }}>Low -- provider handles patching, backups, failover</td>
                        <td style={{ color: '#ef4444' }}>High -- you manage everything: OS patches, DB backups, HA configuration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control</td>
                        <td style={{ color: '#ef4444' }}>Limited -- cannot SSH into RDS, cannot customize kernel parameters</td>
                        <td style={{ color: '#10b981' }}>Full -- complete control over every aspect of the stack</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost</td>
                        <td style={{ color: '#f59e0b' }}>10-30% premium over self-managed for the managed service itself</td>
                        <td style={{ color: '#f59e0b' }}>Lower hourly cost, but add 1-2 engineers for operations (which often costs more)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Portability</td>
                        <td style={{ color: '#ef4444' }}>Low for proprietary services (Aurora, DynamoDB). Medium for standards-based (RDS PostgreSQL).</td>
                        <td style={{ color: '#10b981' }}>High -- same setup works on any cloud or on-prem</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation</td>
                        <td colSpan="2">Default to managed services. The operational overhead of self-managing databases, Kubernetes clusters, and message queues is almost never worth it unless you have specific requirements that managed services cannot meet (e.g., custom PostgreSQL extensions not supported by RDS). Capital One used managed services extensively and reduced their ops team by 50%.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 24 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Meta-Decision: Reversibility</strong>
                    <br />
                    When evaluating trade-offs, consider <strong>reversibility</strong>. Choosing AWS over
                    GCP is partially reversible (you can migrate again, but it is expensive). Choosing
                    DynamoDB over PostgreSQL is harder to reverse (proprietary data model). Choosing a
                    monolith or microservices architecture is very hard to reverse. Spend more time on
                    decisions that are harder to undo. For easily reversible decisions, pick the simpler
                    option and move forward.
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
                  References & Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"Completing the Netflix Cloud Migration" - Netflix Technology Blog (February 2016)</li>
                  <li><span>2.</span>"A]ll In on the Cloud: How Capital One Completed Its Cloud Migration" - Capital One Tech Blog (2020)</li>
                  <li><span>3.</span>"Dynamic Kubernetes Cluster Scaling at Airbnb" - Airbnb Engineering & Data Science Blog (2019)</li>
                  <li><span>4.</span>"AWS Cloud Migration: 6 Strategies for Effective Migration" - AWS Well-Architected Framework</li>
                  <li><span>5.</span>"Migrate to Google Cloud: Getting Started" - Google Cloud Architecture Center</li>
                  <li><span>6.</span>"The Strangler Fig Application" - Martin Fowler (2004, updated 2019)</li>
                  <li><span>7.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) -- Chapter 4: Encoding and Evolution</li>
                  <li><span>8.</span>"Netflix: What Happens When You Press Play?" - High Scalability (Adrian Cockcroft talk summary)</li>
                  <li><span>9.</span>"Cloud Custodian: Rules Engine for Cloud Security" - Capital One Open Source</li>
                  <li><span>10.</span>"Building Microservices" by Sam Newman (O'Reilly) -- Chapter 13: Decomposing the Monolith</li>
                  <li><span>11.</span>"Chaos Engineering: System Resiliency in Practice" - Casey Rosenthal & Nora Jones (O'Reilly)</li>
                  <li><span>12.</span>"The Phoenix Project" by Gene Kim, Kevin Behr, and George Spafford -- Understanding organizational constraints</li>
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
                    { id: 'terraform', name: 'Terraform', icon: '🏗️' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'consul', name: 'Consul', icon: '🔍' },
                    { id: 'vault', name: 'Vault', icon: '🔐' },
                    { id: 'nginx', name: 'Nginx', icon: '⚡' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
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

export default CloudMigrationStrategy;
