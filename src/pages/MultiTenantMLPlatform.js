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
  { id: 'tenant-isolation', label: 'Tenant Isolation' },
  { id: 'gpu-cluster', label: 'GPU Cluster Management' },
  { id: 'notebook-environment', label: 'Notebook & Experiment Environment' },
  { id: 'model-lifecycle', label: 'Model Development Lifecycle' },
  { id: 'cost-attribution', label: 'Cost Attribution & Chargeback' },
  { id: 'governance', label: 'Governance & Compliance' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function MultiTenantMLPlatform() {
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
            <h1 className="problem-detail__title">Design a Multi-Tenant ML Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Amazon, Microsoft, Databricks, Anyscale</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Security</span>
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
                    <span className="summary-box__item-value">Design a shared ML platform that serves hundreds of teams with strict isolation, fair GPU scheduling, and cost transparency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500+ tenants, 10,000+ GPUs, 50,000+ experiments/day, petabytes of training data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Tenant isolation, GPU scheduling fairness, cost attribution, model governance, noisy neighbor prevention</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Kafka, PostgreSQL, S3, MLflow, Prometheus, Spark, gRPC</span>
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
                  A Multi-Tenant ML Platform is the internal (or SaaS) infrastructure that enables hundreds of teams
                  within an organization to develop, train, validate, deploy, and monitor machine learning models
                  without each team needing to manage its own GPU clusters, storage systems, or deployment pipelines.
                  Think of it as the operating system for ML at enterprise scale.
                </p>
                <p>
                  Companies like Google (Vertex AI), Amazon (SageMaker), Microsoft (Azure ML), Databricks (MLflow + Unity Catalog),
                  and Anyscale (Ray) have built platforms that serve thousands of internal and external tenants.
                  The fundamental challenge is not any single ML operation — training a model or serving predictions
                  are well-understood problems. The challenge is doing it for <strong>hundreds of teams simultaneously</strong>{' '}
                  while maintaining isolation, fairness, cost accountability, and governance.
                </p>
                <p>
                  This system design problem is increasingly common at senior and staff-level interviews because it tests
                  your ability to reason about <strong>shared infrastructure at scale</strong> — a skill that separates
                  platform engineers from application engineers. You must think about scheduling theory, security boundaries,
                  resource economics, and compliance frameworks, all within a single cohesive architecture.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    The interviewer is not testing whether you can design a model training pipeline. They are testing
                    whether you can design a platform that serves many teams with competing resource demands. Focus your
                    time on isolation, scheduling, and cost attribution — these are the differentiators that make this
                    problem hard.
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
                  Before thinking about <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> or GPUs, ask:
                  what does this platform actually do? Strip away the brand names and reduce it to fundamental operations.
                  A Multi-Tenant ML Platform, at its core, does five things:
                </p>
                <ul className="inline-list">
                  <li><strong>Experimentation:</strong> Data scientists write code in notebooks, iterate on features and models, and track experiment metrics.</li>
                  <li><strong>Training:</strong> The platform allocates GPU/CPU resources, runs distributed training jobs, and stores resulting model artifacts.</li>
                  <li><strong>Serving:</strong> Trained models are deployed as low-latency prediction endpoints that handle real-time inference traffic.</li>
                  <li><strong>Governance:</strong> Every model, dataset, and experiment has an audit trail. Sensitive data access is controlled per tenant.</li>
                  <li><strong>Cost management:</strong> Every GPU-hour, storage byte, and API call is metered and attributed to the correct tenant for chargeback.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>multi-dimensional sharing problem</strong>. Unlike a typical
                  web application where tenants share stateless compute, an ML platform shares GPUs (expensive,
                  scarce), storage (petabytes of training data), and long-running stateful workloads (training jobs
                  that run for hours or days). Each dimension has its own isolation and fairness requirements.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When a candidate says "the hard part is not training models — it is sharing GPUs fairly across
                    teams while preventing one team from starving another," the interviewer immediately knows this
                    person has operated real ML infrastructure.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all features are equally difficult. We rank sub-problems by complexity to know where to
                  spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>{"Why It's Hard"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Scheduling and Fairness</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>GPUs are the scarcest, most expensive resource. 500 teams compete for 10,000 GPUs. Fair sharing, preemption, gang scheduling for distributed training, and quota enforcement must all work together. A naive FIFO queue leads to starvation; a pure priority queue leads to abuse.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tenant Isolation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Tenants must not see each other{"'"}s data, models, or experiments. A bug in Tenant A{"'"}s code must not crash Tenant B{"'"}s training job. Network, compute, storage, and metadata isolation must be enforced at every layer — and it must be performant.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost Attribution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>GPUs are shared via time-slicing and preemption. How do you attribute cost when Tenant A{"'"}s job was preempted by Tenant B, then rescheduled? Shared infrastructure costs (control plane, networking, monitoring) must be allocated fairly. Granularity matters: per-job, per-experiment, per-team, per-department.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Governance</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Regulated industries require model approval workflows, bias audits, and full lineage from training data to production deployment. This is more policy than engineering, but the platform must enforce it.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Notebook Environment</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>JupyterHub is well-understood. The challenge is integrating it with GPU scheduling and tenant isolation, not running notebooks themselves.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU scheduling fairness is the hardest problem. This is where 50% of our
                  design effort should go. An interviewer will spend most of the time probing how you handle resource
                  contention between tenants.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>10,000 GPUs across 500 tenants</strong> — Average of 20 GPUs per tenant, but demand is
                    bursty: some teams need 512 GPUs for one large training run, then zero for a week. Static
                    partitioning wastes 60-70% of capacity. Dynamic scheduling is mandatory.
                  </li>
                  <li>
                    <strong>50,000 experiments/day</strong> — Each experiment involves launching containers, mounting
                    storage, pulling images, and scheduling GPUs. At 50K/day, the control plane processes ~35
                    scheduling decisions per minute. Scheduling latency must be under 30 seconds.
                  </li>
                  <li>
                    <strong>Petabytes of training data</strong> — Each tenant may have 10-100TB of training data.
                    Data locality matters: a training job should run in the same availability zone as its data
                    to avoid cross-AZ bandwidth costs ($0.01/GB adds up to millions at this scale).
                  </li>
                  <li>
                    <strong>99.9% platform availability</strong> — A 4-hour platform outage blocks 500 teams.
                    At an average engineering cost of $150/hour, a single outage costs $300K in lost productivity.
                    The control plane must be highly available, even if individual training jobs can tolerate restarts.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>{"The \"Why\" Framework"}</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    a custom GPU scheduler instead of the default <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                    scheduler not because custom is "better," but because the default scheduler does not understand
                    gang scheduling (all-or-nothing allocation for distributed training), fair-share queuing across
                    tenants, or GPU topology-aware placement. The constraint forced the choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate Clusters per Tenant</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Maximum isolation but catastrophic utilization. 500 separate Kubernetes clusters, each with idle GPUs. Average utilization drops to 15-20%. GPU cost at $3/hour means millions wasted monthly. Operational burden of managing 500 clusters is unsustainable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Shared Cluster, No Isolation</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Maximum utilization but no isolation. One tenant{"'"}s runaway job consumes all GPUs. Data leaks between tenants. No cost attribution possible. Unacceptable for enterprise or regulated environments.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared Cluster with Logical Isolation</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Shared physical infrastructure with namespaces, network policies, RBAC, and resource quotas providing logical isolation. GPU utilization targets 70-80%. Cost is metered per tenant. The control plane enforces boundaries while the data plane shares resources efficiently.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The shared-cluster-with-logical-isolation approach is not a compromise —
                  it is the only architecture that satisfies all three requirements simultaneously: high GPU utilization
                  (economic), strong tenant boundaries (security), and operational simplicity (one control plane).
                  This is exactly how Google{"'"}s Borg, Microsoft{"'"}s Singularity, and Amazon{"'"}s SageMaker work internally.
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
                      desc: 'Draw the boxes and arrows. Identify the API gateway, service layer, GPU cluster, storage, and cross-cutting concerns (auth, billing, monitoring). This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive Tenant Isolation',
                      desc: 'Zoom into namespace isolation, network policies, compute sandboxing, and data access controls. This is where you prove you understand the security model.',
                    },
                    {
                      title: 'Deep-Dive GPU Scheduling',
                      desc: 'Design the fair-share scheduler, quota system, preemption policy, and gang scheduling algorithm. This is the hardest algorithmic component.',
                    },
                    {
                      title: 'Cost Attribution Pipeline',
                      desc: 'Define how GPU-seconds, storage bytes, and network traffic are metered, aggregated, and attributed to tenants. This is where the business model meets engineering.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does your scheduler handle 35 decisions/minute? Does your metering pipeline handle 10M events/hour? Does the control plane database handle the metadata load? Numbers catch wishful thinking.',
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
                    Many candidates spend 20 minutes designing a model training pipeline (data loading, gradient
                    computation, checkpointing) and 5 minutes on multi-tenancy. The interviewer already knows you
                    can train a model. They want to see how you design the shared infrastructure layer — the scheduling,
                    isolation, and cost management that make the platform viable for hundreds of teams.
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
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Tenants can launch interactive notebook sessions with configurable GPU/CPU resources</li>
                      <li>Tenants can submit distributed training jobs with automatic GPU scheduling</li>
                      <li>Tenants can track experiments with metrics, parameters, and artifact versioning</li>
                      <li>Tenants can deploy trained models as auto-scaling prediction endpoints</li>
                      <li>Platform administrators can set per-tenant resource quotas and priorities</li>
                      <li>Cost attribution provides per-job, per-experiment, and per-tenant billing breakdowns</li>
                      <li>Model registry supports approval workflows and deployment gates</li>
                      <li>Full audit trail for data access, model changes, and resource usage</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>GPU cluster utilization target of 70-80% (up from 15-20% with static partitioning)</li>
                      <li>Job scheduling latency under 30 seconds (time from submission to GPU allocation)</li>
                      <li>Strict tenant data isolation (Tenant A cannot access Tenant B{"'"}s data or models)</li>
                      <li>No noisy neighbor effects (one tenant{"'"}s workload cannot degrade another{"'"}s)</li>
                      <li>Platform control plane availability of 99.9% (8.7 hours downtime/year max)</li>
                      <li>Prediction endpoint latency under 100ms p99 per tenant SLA</li>
                      <li>Support for 500+ concurrent tenants and 10,000+ GPUs</li>
                      <li>Cost attribution accuracy within 2% of actual resource consumption</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"70-80% GPU utilization target"</strong> — This single number eliminates static partitioning
                    and forces dynamic scheduling with oversubscription. If each tenant owns dedicated GPUs, utilization
                    drops to 15-20% because ML workloads are bursty. The platform must pool resources and allocate
                    dynamically, which introduces every hard problem: fairness, preemption, and priority.
                    <br /><br />
                    <strong>"No noisy neighbor effects"</strong> — This requires compute isolation beyond just
                    Kubernetes namespaces. We need cgroup limits, network bandwidth throttling, and I/O rate limiting.
                    A tenant running a massive data preprocessing job must not saturate the shared network fabric and
                    slow down another tenant{"'"}s distributed training communication.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the platform infrastructure: scheduling, isolation, cost attribution,
                    and governance. We will not deep-dive into specific ML algorithms, feature engineering pipelines,
                    or model architectures — those are tenant concerns, not platform concerns.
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
                    <div className="estimation-card__value">500+</div>
                    <div className="estimation-card__label">Tenants</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K</div>
                    <div className="estimation-card__label">GPUs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">Experiments/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$2.6M</div>
                    <div className="estimation-card__label">Daily GPU Cost</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cost per Day</td>
                        <td>10,000 GPUs x $11/hr (A100) x 24hrs</td>
                        <td><code>$2.64M/day</code></td>
                        <td>Every 1% improvement in utilization saves $9.6M/year. Scheduling optimization is the highest-ROI engineering work.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduling Decisions</td>
                        <td>50,000 experiments / 1,440 minutes</td>
                        <td><code>~35/min</code></td>
                        <td>Scheduler must make decisions in under 30s. Simple FIFO is insufficient; we need a priority queue with fair-share logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data Volume</td>
                        <td>500 tenants x 50TB avg</td>
                        <td><code>~25 PB</code></td>
                        <td>Per-tenant storage partitioning on <TechTooltip techId="s3">S3</TechTooltip> with bucket-level IAM policies. Cross-AZ transfer costs dominate if data locality is ignored.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metering Events</td>
                        <td>10,000 GPUs x 60 samples/min</td>
                        <td><code>~600K/min</code></td>
                        <td>Metering pipeline must handle 10M events/hour. Batch processing (every 5 min) is acceptable; real-time is not needed for billing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Artifacts Storage</td>
                        <td>50K experiments x 2GB avg model</td>
                        <td><code>~100 TB/day</code></td>
                        <td>Model registry must handle high write throughput. Lifecycle policies delete old experiment artifacts after 30 days; only promoted models are retained long-term.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction QPS (all tenants)</td>
                        <td>500 tenants x 1,000 QPS avg</td>
                        <td><code>~500K QPS</code></td>
                        <td>Serving infrastructure must auto-scale per tenant independently. Shared inference cluster with per-tenant rate limits.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata Store Writes</td>
                        <td>50K experiments x 100 metric points each</td>
                        <td><code>~5M rows/day</code></td>
                        <td>Fits comfortably in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with time-based partitioning. No need for a specialized time-series DB for metadata alone.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Utilization is the North Star Metric</strong>
                    The read-write ratio in Instagram drives feed caching. Here, the GPU cost-utilization ratio drives
                    every scheduling decision. At $2.64M/day, the difference between 50% utilization and 80% utilization
                    is <strong>$288M/year</strong>. This single economic reality is why companies invest enormous
                    engineering effort in custom GPU schedulers rather than using off-the-shelf solutions.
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
                      title: 'Why an API Gateway with RBAC?',
                      desc: 'Constraint: 500 tenants with different permission levels (admin, data scientist, viewer). Every API call must be authenticated AND authorized against the tenant\'s RBAC policy. Without a centralized gateway, every microservice independently validates tokens and checks permissions — a maintenance nightmare and a security risk (one service forgets a check = data leak). The gateway terminates TLS, validates JWT tokens, enforces tenant-scoped RBAC, and applies per-tenant rate limits before any request reaches the service layer.',
                    },
                    {
                      title: 'Why a Custom GPU Scheduler (not default Kubernetes)?',
                      desc: 'Constraint: Distributed training requires gang scheduling (all N GPUs allocated atomically, or none). The default Kubernetes scheduler allocates pods individually — it might place 7 of 8 required pods and then wait indefinitely for the 8th, wasting 7 GPUs. We need a scheduler that understands: (1) gang scheduling for distributed training, (2) fair-share queuing across tenants, (3) GPU topology awareness (NVLink connectivity matters for multi-GPU jobs), and (4) preemption policies. The Volcano or Yunikorn scheduler frameworks provide this foundation.',
                    },
                    {
                      title: 'Why Kubernetes Namespaces for Tenant Isolation?',
                      desc: 'Constraint: 500 tenants must be isolated but share the same physical cluster. Kubernetes namespaces provide: (1) resource quotas (CPU, memory, GPU limits per tenant), (2) network policies (tenant A\'s pods cannot communicate with tenant B\'s pods), (3) RBAC scoping (a tenant\'s service account can only access their namespace), and (4) pod security policies (tenants cannot run privileged containers or mount host paths). This is softer than VM-level isolation but sufficient for most enterprise use cases and avoids the 30% overhead of nested virtualization.',
                    },
                    {
                      title: 'Why Kafka for the Metering Pipeline?',
                      desc: 'Constraint: 600K metering events/minute must be collected, aggregated, and stored without data loss. If a metering consumer crashes, we cannot lose billing data — that leads to incorrect chargebacks and erodes trust. Kafka provides durable, ordered event streams with configurable retention. Metering producers emit GPU utilization, storage usage, and API call events. Consumers aggregate these into 5-minute billing windows stored in PostgreSQL. If a consumer crashes, it resumes from the last committed offset — zero data loss.',
                    },
                    {
                      title: 'Why S3 for Per-Tenant Storage?',
                      desc: 'Constraint: 25PB of training data, strict per-tenant access control, and cost-effective storage tiering. S3 provides: (1) bucket-level IAM policies for tenant isolation, (2) object lifecycle policies to move cold data to cheaper tiers, (3) server-side encryption with per-tenant KMS keys, and (4) virtually unlimited capacity. The alternative — shared NFS or HDFS — cannot scale to 25PB with per-tenant encryption and access control without massive operational complexity.',
                    },
                    {
                      title: 'Why MLflow for Experiment Tracking?',
                      desc: 'Constraint: 50,000 experiments/day must be tracked with metrics, parameters, and artifact lineage. Each tenant needs their own experiment namespace. MLflow provides: (1) experiment and run tracking with metric logging, (2) model registry with versioning and stage transitions, (3) artifact storage integration with S3, and (4) a REST API for programmatic access. The alternative — building from scratch — would take 6+ months and produce an inferior product. MLflow is the de facto standard because it solves this exact problem.',
                    },
                    {
                      title: 'Why Prometheus and Grafana for Monitoring?',
                      desc: 'Constraint: 10,000 GPUs must be monitored for utilization, temperature, memory usage, and errors. Platform operators need cluster-wide views; tenants need per-namespace views. Prometheus scrapes GPU metrics (via DCGM exporter) every 15 seconds, storing time-series data with tenant labels. Grafana provides tenant-scoped dashboards using namespace-based filtering. The alternative — CloudWatch alone — lacks the GPU-specific metrics and the multi-tenant dashboard isolation that Grafana\'s organization feature provides.',
                    },
                    {
                      title: 'Why gRPC Between Internal Services?',
                      desc: 'Constraint: The scheduler, metering service, and model serving infrastructure exchange high-frequency, low-latency messages. REST over HTTP/1.1 adds parsing overhead and does not support streaming. gRPC over HTTP/2 provides: (1) binary serialization (Protobuf) — 10x smaller than JSON, (2) bidirectional streaming for real-time metric reporting, (3) built-in code generation for type-safe service contracts, and (4) native support for deadlines and cancellation. For the external tenant-facing API, we still use REST for compatibility with notebooks and CLI tools.',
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
                    Notice that we did not start with "let{"'"}s use Kafka" or "let{"'"}s use Kubernetes." We started
                    with constraints (GPU cost, tenant isolation, metering accuracy) and derived the technology
                    choices. This is the difference between a junior engineer who lists technologies and a senior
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
                  Now that we have justified every component, let{"'"}s see how they connect. The system
                  follows a layered architecture where tenant requests flow through an API gateway into
                  isolated service domains, all backed by a shared GPU cluster with a custom scheduler.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 720" style={{ width: '100%', maxWidth: 900, background: '#0f172a', borderRadius: 12, border: '1px solid #1e293b' }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Multi-Tenant ML Platform Architecture</text>

                    {/* Tenant Users */}
                    <rect x="50" y="50" width="120" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="110" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tenant A Users</text>
                    <rect x="200" y="50" width="120" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="260" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tenant B Users</text>
                    <rect x="350" y="50" width="120" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="410" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tenant C Users</text>
                    <text x="510" y="77" fill="#64748b" fontSize="13">...</text>
                    <rect x="540" y="50" width="120" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="600" y="77" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Tenant N Users</text>

                    {/* Arrows down to API Gateway */}
                    <line x1="110" y1="95" x2="400" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="260" y1="95" x2="400" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="410" y1="95" x2="400" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="600" y1="95" x2="400" y2="130" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />

                    {/* API Gateway */}
                    <rect x="280" y="130" width="240" height="45" rx="8" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="2" />
                    <text x="400" y="157" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">API Gateway + Rate Limiting</text>

                    {/* Arrow to Auth */}
                    <line x1="400" y1="175" x2="400" y2="200" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />

                    {/* Auth / RBAC */}
                    <rect x="300" y="200" width="200" height="40" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5" />
                    <text x="400" y="224" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Auth / RBAC / Tenant Context</text>

                    {/* Arrows to 3 services */}
                    <line x1="340" y1="240" x2="150" y2="280" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="400" y1="240" x2="400" y2="280" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="460" y1="240" x2="680" y2="280" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Notebook Service */}
                    <rect x="50" y="280" width="200" height="50" rx="8" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
                    <text x="150" y="300" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Notebook Service</text>
                    <text x="150" y="318" textAnchor="middle" fill="#64748b" fontSize="9">JupyterHub + Kernels</text>

                    {/* Training Service */}
                    <rect x="290" y="280" width="220" height="50" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="400" y="300" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Training Service</text>
                    <text x="400" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Job Orchestration + Experiments</text>

                    {/* Serving Service */}
                    <rect x="560" y="280" width="200" height="50" rx="8" fill="#1e293b" stroke="#f472b6" strokeWidth="1.5" />
                    <text x="660" y="300" textAnchor="middle" fill="#f9a8d4" fontSize="11" fontWeight="600">Model Serving Service</text>
                    <text x="660" y="318" textAnchor="middle" fill="#64748b" fontSize="9">Inference Endpoints + A/B</text>

                    {/* Arrows down to GPU Cluster */}
                    <line x1="150" y1="330" x2="400" y2="380" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="400" y1="330" x2="400" y2="380" stroke="#475569" strokeWidth="1.5" />
                    <line x1="660" y1="330" x2="400" y2="380" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />

                    {/* GPU Cluster */}
                    <rect x="200" y="380" width="400" height="60" rx="10" fill="#1a1a2e" stroke="#ef4444" strokeWidth="2" />
                    <text x="400" y="405" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">Shared GPU Cluster</text>
                    <text x="400" y="425" textAnchor="middle" fill="#64748b" fontSize="10">10,000 GPUs | Kubernetes + Custom Scheduler</text>

                    {/* Quota Manager - left side */}
                    <rect x="30" y="395" width="140" height="35" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
                    <text x="100" y="416" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Quota Manager</text>
                    <line x1="170" y1="412" x2="200" y2="410" stroke="#f59e0b" strokeWidth="1" />

                    {/* Billing - right side */}
                    <rect x="630" y="375" width="140" height="35" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1" />
                    <text x="700" y="396" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Billing / Metering</text>
                    <line x1="630" y1="392" x2="600" y2="400" stroke="#a78bfa" strokeWidth="1" />

                    {/* Monitoring - right side */}
                    <rect x="630" y="420" width="140" height="35" rx="6" fill="#1e293b" stroke="#34d399" strokeWidth="1" />
                    <text x="700" y="441" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">Monitoring</text>
                    <line x1="630" y1="437" x2="600" y2="430" stroke="#34d399" strokeWidth="1" />

                    {/* Arrows to Per-Tenant Storage */}
                    <line x1="300" y1="440" x2="150" y2="490" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="400" y1="440" x2="400" y2="490" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />
                    <line x1="500" y1="440" x2="650" y2="490" stroke="#475569" strokeWidth="1" strokeDasharray="4,3" />

                    {/* Per-Tenant Storage boxes */}
                    <rect x="50" y="490" width="180" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="140" y="510" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Tenant A Storage</text>
                    <text x="140" y="525" textAnchor="middle" fill="#64748b" fontSize="9">S3 + Encryption</text>

                    <rect x="280" y="490" width="180" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="370" y="510" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Tenant B Storage</text>
                    <text x="370" y="525" textAnchor="middle" fill="#64748b" fontSize="9">S3 + Encryption</text>

                    <rect x="560" y="490" width="180" height="45" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="650" y="510" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="600">Tenant N Storage</text>
                    <text x="650" y="525" textAnchor="middle" fill="#64748b" fontSize="9">S3 + Encryption</text>

                    {/* Shared Data Layer */}
                    <rect x="100" y="570" width="600" height="50" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="400" y="592" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Shared Control Plane: PostgreSQL (Metadata) | MLflow (Experiments) | Kafka (Events) | Redis (Cache)</text>
                    <text x="400" y="610" textAnchor="middle" fill="#64748b" fontSize="9">Logically partitioned by tenant_id | Encrypted at rest</text>

                    {/* Arrows from storage to shared layer */}
                    <line x1="140" y1="535" x2="250" y2="570" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="370" y1="535" x2="400" y2="570" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="650" y1="535" x2="550" y2="570" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Legend */}
                    <rect x="50" y="650" width="700" height="50" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
                    <circle cx="80" cy="675" r="6" fill="#3b82f6" />
                    <text x="92" y="679" fill="#94a3b8" fontSize="9">Tenant Layer</text>
                    <circle cx="180" cy="675" r="6" fill="#34d399" />
                    <text x="192" y="679" fill="#94a3b8" fontSize="9">Compute</text>
                    <circle cx="260" cy="675" r="6" fill="#f59e0b" />
                    <text x="272" y="679" fill="#94a3b8" fontSize="9">Orchestration</text>
                    <circle cx="370" cy="675" r="6" fill="#ef4444" />
                    <text x="382" y="679" fill="#94a3b8" fontSize="9">GPU Cluster</text>
                    <circle cx="470" cy="675" r="6" fill="#a78bfa" />
                    <text x="482" y="679" fill="#94a3b8" fontSize="9">Cross-cutting</text>
                    <circle cx="570" cy="675" r="6" fill="#f472b6" />
                    <text x="582" y="679" fill="#94a3b8" fontSize="9">Serving</text>

                    {/* Arrow marker */}
                    <defs>
                      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#60a5fa" />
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
                      title: 'Tenant Layer (Users)',
                      desc: 'Data scientists, ML engineers, and platform admins from 500+ teams access the platform via web UI (notebooks), CLI tools, and SDK libraries. Each request carries a tenant ID and JWT token. Why not a per-tenant frontend? Because the UI is identical for all tenants — only the data it shows differs. A single frontend with tenant-scoped API calls is simpler to maintain.',
                    },
                    {
                      title: 'Edge Layer (API Gateway + Auth/RBAC)',
                      desc: 'The API gateway authenticates every request, extracts the tenant context, enforces per-tenant rate limits, and routes to the appropriate service. Auth/RBAC is a separate service because permission logic is complex (team leads can approve models, data scientists can launch jobs, viewers can only read dashboards) and must be updated independently of the gateway.',
                    },
                    {
                      title: 'Service Layer (Notebook + Training + Serving)',
                      desc: 'Three core services, each with different scaling profiles. Notebook Service manages interactive sessions (stateful, low concurrency per tenant). Training Service orchestrates batch jobs (high GPU demand, bursty). Serving Service manages inference endpoints (latency-sensitive, auto-scaling). Why three and not one? Because a notebook session requires a persistent container for hours, while a prediction needs a stateless container for milliseconds. Their lifecycle and resource models are fundamentally different.',
                    },
                    {
                      title: 'Compute Layer (Shared GPU Cluster)',
                      desc: 'A single Kubernetes cluster with 10,000 GPUs, managed by a custom scheduler that understands gang scheduling, fair-share queues, and preemption. The Quota Manager enforces per-tenant GPU/CPU/memory limits. Why one cluster and not many? Because statistical multiplexing means that bursty workloads from different tenants fill each other\'s idle gaps, achieving 70-80% utilization vs. 15-20% with dedicated clusters.',
                    },
                    {
                      title: 'Storage Layer (Per-Tenant + Shared Control Plane)',
                      desc: 'Training data is stored in per-tenant S3 buckets with tenant-specific KMS encryption keys. The control plane metadata (experiments, models, billing records) lives in shared PostgreSQL and Redis instances, logically partitioned by tenant_id. Why separate data-plane storage but shared control-plane storage? Because training data is large (petabytes) and sensitive (requires per-tenant encryption), while metadata is small (gigabytes) and benefits from cross-tenant queries (platform-wide analytics).',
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

          {/* ============ TENANT ISOLATION ============ */}
          <section id="tenant-isolation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Deep Dive: Tenant Isolation
                </h2>
                <p>
                  Tenant isolation is the foundation of a multi-tenant platform. Without it, nothing else matters —
                  no team will trust a platform where their proprietary models or training data could leak to a
                  competitor. We enforce isolation at four layers: namespace, network, compute, and data.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Layer 1: Namespace Isolation
                </h3>
                <p>
                  Every tenant gets a dedicated <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> namespace.
                  The namespace is the primary isolation boundary for all tenant resources — pods, services,
                  config maps, secrets, and service accounts.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Namespace Setup per Tenant</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: v1
kind: Namespace
metadata:
  name: tenant-acme-corp
  labels:
    platform.io/tenant-id: "acme-corp"
    platform.io/tier: "enterprise"
    platform.io/cost-center: "cc-4521"
---
apiVersion: v1
kind: ResourceQuota
metadata:
  name: gpu-quota
  namespace: tenant-acme-corp
spec:
  hard:
    requests.nvidia.com/gpu: "64"    # Max 64 GPUs simultaneously
    requests.cpu: "256"               # Max 256 CPU cores
    requests.memory: "1Ti"            # Max 1TB memory
    pods: "200"                       # Max 200 pods
---
apiVersion: v1
kind: LimitRange
metadata:
  name: default-limits
  namespace: tenant-acme-corp
spec:
  limits:
  - default:
      cpu: "4"
      memory: "16Gi"
    defaultRequest:
      cpu: "1"
      memory: "4Gi"
    type: Container`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why namespace-level quotas?</strong> Without them, a single runaway job from Tenant A
                  could consume all 10,000 GPUs, starving every other tenant. ResourceQuota ensures that even if
                  Tenant A submits 1,000 jobs, they can never exceed their allocated 64 GPUs. The LimitRange
                  provides sane defaults so that a data scientist who forgets to specify resource limits does not
                  accidentally request 128GB of memory for a notebook that needs 4GB.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Layer 2: Network Isolation
                </h3>
                <p>
                  Namespace isolation alone is not enough. By default, Kubernetes allows all pods to communicate
                  with all other pods across namespaces. We must enforce network policies to prevent cross-tenant traffic.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Network Policy</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-cross-tenant
  namespace: tenant-acme-corp
spec:
  podSelector: {}         # Applies to ALL pods in this namespace
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          platform.io/tenant-id: "acme-corp"   # Only same tenant
    - namespaceSelector:
        matchLabels:
          platform.io/system: "true"            # Platform services
  egress:
  - to:
    - namespaceSelector:
        matchLabels:
          platform.io/tenant-id: "acme-corp"
    - namespaceSelector:
        matchLabels:
          platform.io/system: "true"
  - to:                                         # Allow S3 access
    - ipBlock:
        cidr: 0.0.0.0/0
    ports:
    - port: 443
      protocol: TCP`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why is network isolation critical for ML?</strong> Distributed training jobs use
                  NCCL (NVIDIA Collective Communications Library) which opens high-bandwidth network channels
                  between GPU nodes. Without network policies, a malicious tenant could sniff gradient traffic
                  from another tenant{"'"}s distributed training run, potentially reconstructing proprietary model
                  weights. Network policies ensure that NCCL traffic is confined to the tenant{"'"}s namespace.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Layer 3: Compute Isolation
                </h3>
                <p>
                  Even with namespace and network isolation, compute resources can leak information or cause
                  interference. We enforce compute isolation at three levels:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Mechanism</th>
                        <th>What It Prevents</th>
                        <th>Implementation</th>
                        <th>Overhead</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cgroup Limits</td>
                        <td>CPU and memory overuse. Tenant A{"'"}s preprocessing job cannot steal CPU from Tenant B{"'"}s training.</td>
                        <td>Kubernetes resource requests/limits enforced via Linux cgroups v2</td>
                        <td>Near zero — kernel-level enforcement</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Isolation (MIG/MPS)</td>
                        <td>GPU memory and compute sharing. NVIDIA Multi-Instance GPU partitions a single A100 into up to 7 isolated instances.</td>
                        <td>NVIDIA MIG for strong isolation; MPS for time-sharing when MIG granularity is too coarse</td>
                        <td>MIG: 0% overhead (hardware partitioning). MPS: 5-10% overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod Security Standards</td>
                        <td>Container escape. Tenants cannot run privileged containers, mount host filesystems, or access the Kubernetes API.</td>
                        <td>PodSecurity admission controller with "restricted" profile</td>
                        <td>Near zero — admission-time check</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>I/O Bandwidth Limits</td>
                        <td>Disk and network bandwidth hogging. A data loading pipeline cannot saturate shared NVMe drives or network fabric.</td>
                        <td>blkio cgroup for disk; tc (traffic control) for network bandwidth per pod</td>
                        <td>1-3% throughput reduction</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Isolation Layer 4: Data Isolation
                </h3>
                <p>
                  Data isolation is arguably the most critical layer. Training data often contains PII, trade
                  secrets, or regulated information. We enforce data isolation at three levels:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Storage-level:</strong> Each tenant gets dedicated <TechTooltip techId="s3">S3</TechTooltip> buckets
                    with tenant-specific KMS encryption keys. Even if someone gains raw access to the
                    underlying storage, they cannot decrypt another tenant{"'"}s data without their KMS key.
                  </li>
                  <li>
                    <strong>Access-control-level:</strong> IAM policies enforce that a tenant{"'"}s service account
                    can only access their S3 prefix. Cross-tenant access requires explicit data-sharing agreements
                    approved by both tenant admins and platform governance.
                  </li>
                  <li>
                    <strong>Metadata-level:</strong> The experiment tracking database (<TechTooltip techId="postgresql">PostgreSQL</TechTooltip>)
                    uses Row-Level Security (RLS) policies. Every query is automatically filtered by tenant_id —
                    even if application code has a bug that forgets the WHERE clause, the database enforces it.
                  </li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SQL - Row-Level Security for Tenant Isolation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Enable RLS on experiment tables
ALTER TABLE experiments ENABLE ROW LEVEL SECURITY;

-- Policy: tenants can only see their own experiments
CREATE POLICY tenant_isolation ON experiments
  USING (tenant_id = current_setting('app.current_tenant')::uuid);

-- Every database connection sets the tenant context
-- (set by the API gateway after JWT validation)
SET app.current_tenant = 'acme-corp-uuid';

-- This query now automatically returns only acme-corp experiments
-- Even without a WHERE clause!
SELECT * FROM experiments;  -- RLS adds WHERE tenant_id = '...'`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Defense in Depth</strong>
                    No single isolation mechanism is sufficient. We layer four mechanisms so that a failure in
                    any one layer is caught by the others. If a network policy misconfiguration allows cross-tenant
                    traffic, the data encryption prevents data reading. If an RLS policy has a bug, the S3 IAM
                    policy prevents direct storage access. This defense-in-depth approach is standard in
                    enterprise-grade multi-tenant platforms.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GPU CLUSTER MANAGEMENT ============ */}
          <section id="gpu-cluster">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Deep Dive: GPU Cluster Management
                </h2>
                <p>
                  The GPU cluster is the most expensive and most contended resource in the platform.
                  At $2.64M/day, every scheduling decision has real dollar impact. This section covers
                  the four pillars of GPU management: scheduling, quotas, fair sharing, and preemption.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scheduling Architecture
                </h3>
                <p>
                  The default <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> scheduler treats each pod independently.
                  For ML workloads, this is fundamentally broken. A distributed training job with 8 workers must
                  get all 8 GPUs or none — partially allocated workers sit idle, wasting resources. We use
                  a custom scheduler (built on the Volcano framework) that understands ML-specific scheduling patterns.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scheduling Feature</th>
                        <th>What It Does</th>
                        <th>Why ML Needs It</th>
                        <th>Default K8s Support</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gang Scheduling</td>
                        <td>All-or-nothing pod group allocation. Either all N pods in a job get resources, or none do.</td>
                        <td>Distributed training with PyTorch DDP or Horovod requires all workers to start simultaneously. Partial allocation = 100% waste.</td>
                        <td style={{ color: '#ef4444' }}>Not supported</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Topology-Aware Placement</td>
                        <td>Places multi-GPU jobs on nodes with optimal NVLink/NVSwitch connectivity.</td>
                        <td>GPU-to-GPU communication bandwidth varies 10x between NVLink-connected GPUs (600 GB/s) and PCIe (32 GB/s). Wrong placement = 10x slower training.</td>
                        <td style={{ color: '#ef4444' }}>Not supported</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fair-Share Queuing</td>
                        <td>Allocates cluster capacity proportionally to tenant quotas, not FIFO.</td>
                        <td>FIFO lets the first tenant to submit jobs consume all GPUs. Fair-share ensures every tenant gets their proportional allocation.</td>
                        <td style={{ color: '#ef4444' }}>Not supported</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preemption</td>
                        <td>Higher-priority jobs can evict lower-priority jobs to reclaim resources.</td>
                        <td>A production model retraining job should preempt an exploratory notebook to meet SLA deadlines.</td>
                        <td style={{ color: '#f59e0b' }}>Basic only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Elastic Scaling</td>
                        <td>Jobs can run with fewer GPUs than requested and scale up when resources free.</td>
                        <td>A job requesting 64 GPUs might start with 32 and add more as they become available, rather than waiting indefinitely for all 64.</td>
                        <td style={{ color: '#ef4444' }}>Not supported</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Quota System: Guaranteed vs. Opportunistic Resources
                </h3>
                <p>
                  Static quotas waste resources — if Tenant A has a quota of 100 GPUs but only uses 30, those
                  70 GPUs sit idle. We implement a two-tier quota system:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Quota Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Tenant quota configuration
tenant: acme-corp
quotas:
  guaranteed:
    gpus: 64              # Always available, cannot be preempted
    cpu_cores: 256
    memory_gb: 1024
  opportunistic:
    gpus: 128             # Can use up to 128 if cluster has capacity
    cpu_cores: 512        # Opportunistic jobs can be preempted
    memory_gb: 2048
  priority_class: standard  # Options: critical, standard, best-effort

# Scheduling behavior:
# 1. Jobs using guaranteed quota run at "standard" priority — not preemptible
# 2. Jobs exceeding guaranteed (using opportunistic) run at "best-effort"
# 3. Best-effort jobs are preempted when guaranteed jobs need resources
# 4. Within the same priority, fair-share ordering applies`}</pre>
                  </div>
                </div>
                <p>
                  <strong>Why two tiers?</strong> Guaranteed quotas provide predictability — Tenant A knows they always
                  have 64 GPUs. Opportunistic quotas provide utilization — when the cluster is 50% idle, tenants can
                  burst beyond their guaranteed allocation. The combination achieves both tenant satisfaction (predictable
                  access) and platform economics (high utilization).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Fair-Share Scheduling Algorithm
                </h3>
                <p>
                  The fair-share algorithm ensures that no tenant is starved, even under heavy load. We use a
                  variant of Dominant Resource Fairness (DRF) — the same algorithm used in YARN and Mesos:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Simplified DRF Scheduler Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def schedule_next_job(pending_jobs, tenant_usage, cluster_capacity):
    """
    Dominant Resource Fairness (DRF) scheduling.
    Selects the tenant with the smallest dominant resource share.
    """
    best_job = None
    min_dominant_share = float('inf')

    for job in pending_jobs:
        tenant = job.tenant_id
        usage = tenant_usage[tenant]

        # Calculate dominant resource share for this tenant
        gpu_share = usage.gpus / cluster_capacity.gpus
        cpu_share = usage.cpus / cluster_capacity.cpus
        mem_share = usage.memory / cluster_capacity.memory
        dominant_share = max(gpu_share, cpu_share, mem_share)

        # Tenant with smallest dominant share gets scheduled next
        if dominant_share < min_dominant_share:
            if can_gang_schedule(job, cluster_capacity - total_usage):
                min_dominant_share = dominant_share
                best_job = job

    return best_job

# Example: Cluster has 1000 GPUs, 4000 CPUs, 16TB memory
# Tenant A: using 200 GPUs, 100 CPUs → dominant share = 200/1000 = 20%
# Tenant B: using 50 GPUs, 800 CPUs → dominant share = 800/4000 = 20%
# Tenant C: using 10 GPUs, 50 CPUs  → dominant share = 10/1000 = 1%
# → Tenant C gets scheduled next (smallest dominant share)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Preemption Policy
                </h3>
                <p>
                  Preemption is necessary but dangerous. If implemented carelessly, it wastes GPU-hours by killing
                  long-running training jobs that lose all progress. We implement a tiered preemption policy:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Priority</th>
                        <th>Use Case</th>
                        <th>Can Preempt</th>
                        <th>Preemption Grace Period</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444' }}>Critical</td>
                        <td>Production model retraining, SLA-bound inference</td>
                        <td>Standard, Best-effort</td>
                        <td>5 minutes (time to save checkpoint)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f59e0b' }}>Standard</td>
                        <td>Scheduled training jobs, team experiments</td>
                        <td>Best-effort only</td>
                        <td>10 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#10b981' }}>Best-effort</td>
                        <td>Exploratory notebooks, hyperparameter sweeps</td>
                        <td>Nothing</td>
                        <td>2 minutes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Grace period is critical.</strong> When a job is preempted, it receives a SIGTERM signal
                  and has N minutes to save a checkpoint to <TechTooltip techId="s3">S3</TechTooltip>. When rescheduled,
                  it resumes from the checkpoint instead of restarting from scratch. Without checkpointing support,
                  preempting a 12-hour training job wastes 12 GPU-hours. With it, only the last few minutes are lost.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>GPU Utilization Targets by Workload Type</strong>
                    <br />
                    Not all GPU utilization is created equal. Training jobs should target 85-95% GPU compute utilization
                    (the GPU is actively performing matrix operations). Notebook sessions average 5-15% because the
                    human is thinking between cell executions. Inference endpoints average 30-60% due to variable traffic.
                    The platform-wide 70-80% target is a weighted average across all workload types. Monitoring
                    with <TechTooltip techId="prometheus">Prometheus</TechTooltip> and <TechTooltip techId="grafana">Grafana</TechTooltip>{' '}
                    tracks per-tenant and per-workload-type utilization to identify waste.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NOTEBOOK ENVIRONMENT ============ */}
          <section id="notebook-environment">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📓</span>
                  Deep Dive: Notebook and Experiment Environment
                </h2>
                <p>
                  The notebook environment is the primary interface for data scientists. It must feel like
                  a personal development environment while running on shared infrastructure. This is where
                  the tension between isolation and resource efficiency is most visible.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Architecture: JupyterHub on Kubernetes
                </h3>
                <p>
                  We deploy JupyterHub as the notebook gateway. When a data scientist requests a notebook session,
                  JupyterHub spawns a dedicated pod in the tenant{"'"}s <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> namespace
                  with the requested GPU/CPU resources. The pod runs a pre-built <TechTooltip techId="docker">Docker</TechTooltip> image
                  with the tenant{"'"}s approved ML framework versions.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Notebook Pod Specification</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: v1
kind: Pod
metadata:
  name: notebook-ds-jane-doe
  namespace: tenant-acme-corp
  labels:
    platform.io/workload-type: notebook
    platform.io/user: jane-doe
    platform.io/priority: best-effort
spec:
  containers:
  - name: jupyter
    image: platform/notebook:pytorch-2.2-cuda12.1
    resources:
      requests:
        nvidia.com/gpu: 1
        cpu: "4"
        memory: "32Gi"
      limits:
        nvidia.com/gpu: 1
        cpu: "8"
        memory: "64Gi"
    volumeMounts:
    - name: user-workspace
      mountPath: /home/jovyan/work
    - name: tenant-data
      mountPath: /data
      readOnly: true
    env:
    - name: MLFLOW_TRACKING_URI
      value: "https://mlflow.platform.io"
    - name: MLFLOW_EXPERIMENT_NAME
      value: "acme-corp/jane-doe/exploration"
  volumes:
  - name: user-workspace
    persistentVolumeClaim:
      claimName: pvc-jane-doe
  - name: tenant-data
    csi:
      driver: s3.csi.aws.com
      volumeAttributes:
        bucketName: tenant-acme-corp-data`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Experiment Tracking Integration
                </h3>
                <p>
                  Every notebook session is automatically connected to <TechTooltip techId="mlflow">MLflow</TechTooltip> for
                  experiment tracking. When a data scientist calls <code>mlflow.log_metric()</code>, the metric is
                  stored in the shared MLflow server, tagged with the tenant ID and experiment name. This provides:
                </p>
                <ul className="inline-list">
                  <li><strong>Reproducibility:</strong> Every run records its code version (git SHA), hyperparameters, metrics, and environment (Docker image tag). Any experiment can be reproduced months later.</li>
                  <li><strong>Collaboration:</strong> Team members can view each other{"'"}s experiments within the same tenant namespace. Cross-tenant visibility is blocked by MLflow{"'"}s permission model.</li>
                  <li><strong>Artifact management:</strong> Model checkpoints, evaluation plots, and feature importance files are stored in <TechTooltip techId="s3">S3</TechTooltip> under the tenant{"'"}s artifact prefix, automatically versioned.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Environment Management
                </h3>
                <p>
                  "It works on my machine" is the bane of ML engineering. We standardize environments through
                  pre-built <TechTooltip techId="docker">Docker</TechTooltip> images:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Contents</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>notebook:pytorch-2.2-cuda12.1</code></td>
                        <td><TechTooltip techId="pytorch">PyTorch</TechTooltip> 2.2, CUDA 12.1, cuDNN 8.9, Jupyter, common data science libraries</td>
                        <td>Deep learning experimentation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>notebook:tensorflow-2.15-cuda12.1</code></td>
                        <td><TechTooltip techId="tensorflow">TensorFlow</TechTooltip> 2.15, CUDA 12.1, Jupyter, Keras</td>
                        <td>TensorFlow-based workflows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>notebook:spark-3.5</code></td>
                        <td><TechTooltip techId="spark">Apache Spark</TechTooltip> 3.5, PySpark, Jupyter, pandas, scikit-learn</td>
                        <td>Large-scale data processing and feature engineering</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}><code>notebook:custom</code></td>
                        <td>Tenant-provided Dockerfile built on platform base image</td>
                        <td>Custom frameworks or proprietary libraries</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Notebook GPU Idle Detection</strong>
                    Notebooks are the biggest source of GPU waste. A data scientist launches a GPU notebook, runs
                    a few cells, then goes to lunch — the GPU sits idle for hours. The platform implements an
                    idle detector that monitors GPU utilization via <TechTooltip techId="prometheus">Prometheus</TechTooltip>.
                    If GPU utilization is below 5% for 30 minutes, the user receives a warning. After 60 minutes,
                    the notebook is hibernated (state saved to disk, GPU released). The user can resume instantly
                    from the saved state. This single feature typically recovers 15-25% of wasted GPU capacity.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL DEVELOPMENT LIFECYCLE ============ */}
          <section id="model-lifecycle">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Deep Dive: Model Development Lifecycle
                </h2>
                <p>
                  The model lifecycle spans four stages: training, validation, deployment, and monitoring.
                  Each stage has tenant-specific isolation requirements and platform-wide governance controls.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 1: Distributed Training
                </h3>
                <p>
                  When a tenant submits a training job, the platform performs the following orchestration:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Job Admission',
                      desc: 'The Training Service validates the job spec (GPU count, Docker image, data paths), checks the tenant\'s quota, and enqueues the job with the custom scheduler. If the job exceeds the tenant\'s guaranteed quota, it is submitted as best-effort (preemptible).',
                    },
                    {
                      title: 'Resource Allocation (Gang Scheduling)',
                      desc: 'The scheduler waits until all N GPUs are available simultaneously. It selects nodes with optimal GPU topology — for 8-GPU jobs, it prefers nodes with 8 NVLink-connected GPUs over spreading across 8 single-GPU nodes. If resources are unavailable, the job waits in the fair-share queue.',
                    },
                    {
                      title: 'Training Execution',
                      desc: 'The platform launches N worker pods in the tenant\'s namespace, each with mounted data volumes and environment variables. A PyTorch DistributedDataParallel (DDP) or Horovod wrapper handles gradient synchronization across workers. MLflow automatically logs metrics every epoch.',
                    },
                    {
                      title: 'Checkpointing',
                      desc: 'Every 30 minutes (configurable), the training job saves a checkpoint to S3. If the job is preempted or fails, it resumes from the last checkpoint. Checkpoints are versioned and attributed to the experiment in MLflow.',
                    },
                    {
                      title: 'Completion and Artifact Storage',
                      desc: 'Upon completion, the final model artifact is stored in the tenant\'s S3 prefix and registered in the MLflow model registry with metadata: training data version, hyperparameters, final metrics, and training duration (for cost attribution).',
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
                  Stage 2: Model Validation
                </h3>
                <p>
                  Before any model reaches production, it passes through an automated validation pipeline:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Validation Check</th>
                        <th>What It Verifies</th>
                        <th>Automated?</th>
                        <th>Blocks Deployment?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Performance Regression</td>
                        <td>New model{"'"}s metrics must meet or exceed the current production model on the holdout test set</td>
                        <td>Yes</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bias and Fairness Audit</td>
                        <td>Model performance is measured across demographic subgroups. Disparate impact ratio must exceed 0.8.</td>
                        <td>Yes</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes (for regulated models)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Benchmark</td>
                        <td>P99 inference latency on representative hardware must be under the tenant{"'"}s SLA threshold</td>
                        <td>Yes</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Lineage Verification</td>
                        <td>Training data sources are verified against approved data catalogs. No unapproved PII usage.</td>
                        <td>Semi-auto</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Configurable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Approval</td>
                        <td>For high-risk models, a designated reviewer (team lead or ML governance officer) must approve</td>
                        <td>No</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Yes (for tier-1 models)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 3: Per-Tenant Deployment
                </h3>
                <p>
                  Model deployment creates an inference endpoint in the tenant{"'"}s namespace. The Serving Service
                  manages auto-scaling, canary rollouts, and A/B testing:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML - Model Deployment Spec</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: serving.platform.io/v1
kind: ModelDeployment
metadata:
  name: fraud-detector-v3
  namespace: tenant-acme-corp
spec:
  model:
    registry: mlflow
    name: fraud-detector
    version: 3
    artifact_uri: s3://tenant-acme-corp-models/fraud-detector/v3/
  serving:
    replicas:
      min: 2
      max: 20
    resources:
      requests:
        nvidia.com/gpu: 1        # T4 for inference
        cpu: "4"
        memory: "16Gi"
    autoscaling:
      metric: requests_per_second
      target: 100                 # Scale up when QPS > 100 per replica
  rollout:
    strategy: canary
    canary:
      weight: 10                  # Send 10% traffic to new version
      analysis:
        metrics:
        - name: error_rate
          threshold: 0.01         # Rollback if error rate > 1%
        - name: p99_latency_ms
          threshold: 100          # Rollback if p99 > 100ms
        interval: 5m
        count: 12                 # Analyze for 60 minutes before promoting`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage 4: Production Monitoring
                </h3>
                <p>
                  Deployed models are continuously monitored for performance degradation and data drift:
                </p>
                <ul className="inline-list">
                  <li><strong>Prediction monitoring:</strong> <TechTooltip techId="prometheus">Prometheus</TechTooltip> collects latency, throughput, error rate, and GPU utilization per endpoint. <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards are scoped per tenant.</li>
                  <li><strong>Data drift detection:</strong> Statistical tests (KS test, PSI) compare incoming feature distributions against the training distribution. Alerts fire when drift exceeds a configurable threshold.</li>
                  <li><strong>Model performance decay:</strong> If ground truth labels are available (e.g., fraud reports), the platform computes live accuracy metrics and triggers retraining pipelines via <TechTooltip techId="airflow">Airflow</TechTooltip> when performance drops.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: The Model Registry as a Deployment Gate</strong>
                    In a well-designed ML platform, no model reaches production without passing through the model
                    registry. The registry enforces stage transitions: None to Staging to Production to Archived.
                    Each transition triggers validation checks and, for regulated models, requires human approval.
                    This is the ML equivalent of a CI/CD pipeline with mandatory code review.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST ATTRIBUTION ============ */}
          <section id="cost-attribution">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Deep Dive: Cost Attribution and Chargeback
                </h2>
                <p>
                  At $2.64M/day in GPU costs alone, accurate cost attribution is not a nice-to-have — it is an
                  existential requirement. Without it, the platform becomes a "free-for-all" where teams over-consume
                  because they do not see the cost, leading to budget blowouts and executive scrutiny.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Metering Pipeline Architecture
                </h3>
                <p>
                  The metering pipeline collects, aggregates, and stores resource usage data in real-time.
                  Every GPU-second, CPU-second, storage byte, and API call is tracked:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Metering Event Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "event_type": "gpu_usage",
  "timestamp": "2026-02-16T14:30:00Z",
  "tenant_id": "acme-corp",
  "user_id": "jane-doe",
  "job_id": "train-fraud-v3-a1b2c3",
  "experiment_id": "exp-789",
  "namespace": "tenant-acme-corp",
  "resources": {
    "gpu_type": "A100-80GB",
    "gpu_count": 8,
    "gpu_utilization_pct": 87.3,
    "gpu_memory_used_gb": 62.1,
    "cpu_cores_used": 24.5,
    "memory_used_gb": 128.7,
    "network_egress_gb": 0.45,
    "storage_read_gb": 12.3
  },
  "quota_tier": "guaranteed",
  "priority_class": "standard",
  "workload_type": "training",
  "sample_interval_seconds": 60
}`}</pre>
                  </div>
                </div>
                <p>
                  Metering events are produced by <TechTooltip techId="prometheus">Prometheus</TechTooltip> exporters
                  on every GPU node and published to <TechTooltip techId="kafka">Kafka</TechTooltip>. A Flink or
                  <TechTooltip techId="spark">Spark</TechTooltip> Streaming consumer aggregates events into 5-minute
                  billing windows, computes costs, and writes to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cost Calculation Model
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource</th>
                        <th>Unit</th>
                        <th>Rate</th>
                        <th>Attribution Granularity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU (A100-80GB)</td>
                        <td>GPU-second</td>
                        <td>$0.00306/sec ($11.00/hr)</td>
                        <td>Per-job, per-experiment, per-user, per-tenant</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU (T4 - Inference)</td>
                        <td>GPU-second</td>
                        <td>$0.000139/sec ($0.50/hr)</td>
                        <td>Per-endpoint, per-model, per-tenant</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU</td>
                        <td>vCPU-second</td>
                        <td>$0.0000139/sec ($0.05/hr)</td>
                        <td>Per-job, per-notebook, per-tenant</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory</td>
                        <td>GB-second</td>
                        <td>$0.00000174/sec</td>
                        <td>Per-job, per-notebook, per-tenant</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Storage (S3)</td>
                        <td>GB-month</td>
                        <td>$0.023/GB/month</td>
                        <td>Per-bucket (tenant-level)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Egress</td>
                        <td>GB</td>
                        <td>$0.09/GB (cross-AZ)</td>
                        <td>Per-job, per-tenant</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Platform Overhead</td>
                        <td>% surcharge</td>
                        <td>15% of direct costs</td>
                        <td>Per-tenant (covers control plane, monitoring, shared infra)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Usage Dashboards
                </h3>
                <p>
                  Cost visibility is as important as cost accuracy. We provide three dashboard levels
                  via <TechTooltip techId="grafana">Grafana</TechTooltip>:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Platform Admin Dashboard:</strong> Total cluster utilization, per-tenant cost ranking,
                    quota utilization heatmap, scheduling queue depth, and waste identification (idle GPUs in notebooks,
                    low-utilization training jobs).
                  </li>
                  <li>
                    <strong>Tenant Admin Dashboard:</strong> Team-level cost breakdown, per-user spending, budget
                    burn rate, quota utilization vs. guaranteed allocation, top-10 most expensive experiments, and
                    cost trend over time (is spending growing faster than model performance improvement?).
                  </li>
                  <li>
                    <strong>Individual User Dashboard:</strong> Personal GPU usage, cost per experiment, comparison
                    against team average, and actionable recommendations (e.g., "Your last training job used 8 A100s
                    for 12 hours but GPU utilization was only 40%. Consider using 4 GPUs with gradient accumulation.").
                  </li>
                </ul>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Chargeback vs. Showback</strong>
                    <br />
                    <strong>Chargeback</strong> means the tenant{"'"}s budget is actually debited — real money moves between
                    cost centers. <strong>Showback</strong> means tenants see their costs but are not charged — costs are
                    informational only. Most organizations start with showback (less organizational friction) and
                    migrate to chargeback once teams trust the metering accuracy. Our 2% accuracy target enables
                    chargeback — anything above 5% error makes chargebacks contentious and politically toxic.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ GOVERNANCE & COMPLIANCE ============ */}
          <section id="governance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Deep Dive: Governance and Compliance
                </h2>
                <p>
                  In regulated industries (finance, healthcare, government), an ML platform is not just an
                  engineering system — it is a compliance boundary. Every model decision that affects customers
                  must be explainable, auditable, and reproducible. The platform must enforce governance
                  without becoming a bottleneck.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Data Access Governance
                </h3>
                <p>
                  Not all data within a tenant is accessible to all team members. We implement a fine-grained
                  data access control layer:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Access Level</th>
                        <th>Who Can Access</th>
                        <th>What They Can Do</th>
                        <th>Enforcement Mechanism</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Public (within tenant)</td>
                        <td>All team members</td>
                        <td>Read aggregated, anonymized datasets</td>
                        <td>S3 bucket policy + IAM role</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Restricted</td>
                        <td>Approved data scientists only</td>
                        <td>Read PII-containing datasets for model training</td>
                        <td>S3 Access Points + temporary credentials via STS</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Confidential</td>
                        <td>Named individuals with explicit approval</td>
                        <td>Access raw customer data for debugging or analysis</td>
                        <td>Just-in-time access via approval workflow + time-limited IAM policy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cross-Tenant</td>
                        <td>Approved members of both tenants</td>
                        <td>Read shared datasets (e.g., shared feature store)</td>
                        <td>Cross-account S3 access with dual approval + audit logging</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Approval Workflow
                </h3>
                <p>
                  The model registry enforces a state machine for model lifecycle transitions. Each transition
                  can require automated checks, human approvals, or both:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Model Lifecycle State Machine</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`State Transitions:

  [Experimental] ──── auto-register ──── > [Registered]
       |                                        |
       |  (logged via MLflow)                   |  trigger: mlflow.register_model()
       |                                        |  requires: experiment metrics logged
       |                                        v
       |                                  [Validation]
       |                                        |
       |                                        |  trigger: automated pipeline
       |                                        |  checks: performance, bias, latency
       |                                        |  gate: all checks must pass
       |                                        v
       |                                  [Staging]
       |                                        |
       |                                        |  trigger: deploy to staging env
       |                                        |  requires: validation pass
       |                                        |  gate: canary analysis (1 hour)
       |                                        v
       |                                  [Pending Approval]
       |                                        |
       |                                        |  trigger: canary success
       |                                        |  requires: human approval (tier-1)
       |                                        |           OR auto-approve (tier-2+)
       |                                        v
       |                                  [Production]
       |                                        |
       |                                        |  monitoring: continuous
       |                                        |  trigger: new version promoted
       |                                        v
       |                                  [Archived]

  Tier Classification:
    Tier 1: Customer-facing models (fraud, credit, recommendations)
            → Requires ML governance officer approval
    Tier 2: Internal optimization models (supply chain, pricing)
            → Requires team lead approval
    Tier 3: Experimental/internal-only models
            → Auto-approved if validation passes`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Audit Trail
                </h3>
                <p>
                  Every action on the platform is logged to an immutable audit trail. This is implemented as
                  an append-only event stream in <TechTooltip techId="kafka">Kafka</TechTooltip> with long-term
                  storage in <TechTooltip techId="s3">S3</TechTooltip> (Parquet format for efficient querying):
                </p>
                <ul className="inline-list">
                  <li><strong>Data access events:</strong> Who accessed which dataset, when, from which IP, and for what experiment. Enables compliance reporting for GDPR, HIPAA, and SOX.</li>
                  <li><strong>Model lifecycle events:</strong> Every stage transition (registered to staging to production), who approved it, what validation results were, and the exact model artifact hash.</li>
                  <li><strong>Resource usage events:</strong> GPU allocations, preemptions, quota changes, and cost center reassignments. Supports financial auditing.</li>
                  <li><strong>Security events:</strong> Failed authentication attempts, RBAC policy violations, cross-namespace access attempts, and privilege escalation detections.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Reproducibility = Compliance</strong>
                    In regulated industries, if a regulator asks "why did your model deny this customer{"'"}s loan
                    application?", you must be able to: (1) identify the exact model version that made the decision,
                    (2) reproduce the prediction given the same inputs, (3) show the training data and hyperparameters
                    that produced that model, and (4) demonstrate that the model passed bias and fairness audits. The
                    combination of <TechTooltip techId="mlflow">MLflow</TechTooltip> experiment tracking, S3 artifact
                    versioning, and the audit trail makes this possible without manual record-keeping.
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
                  The platform exposes a RESTful API for tenant-facing operations and uses{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for internal service-to-service communication.
                  Every endpoint requires a valid JWT token with tenant context and is subject to per-tenant rate limits.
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
                        <td><code>/api/v1/training/jobs</code></td>
                        <td>Submit a training job</td>
                        <td>Async — returns job_id immediately. Client polls or subscribes to webhook for completion. Sync would timeout for multi-hour jobs.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/training/jobs/:id</code></td>
                        <td>Get job status and metrics</td>
                        <td>Returns current state, GPU utilization, training metrics, and estimated time to completion. Cached in Redis for high QPS.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/notebooks</code></td>
                        <td>Launch a notebook session</td>
                        <td>Returns a URL for the Jupyter session. Pod creation is async; client polls until the notebook is ready (typically 30-60 seconds for GPU sessions).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/models/:name/deploy</code></td>
                        <td>Deploy a model version</td>
                        <td>Triggers the validation pipeline, then canary deployment. Returns a deployment_id for tracking rollout progress.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/serving/:endpoint/predict</code></td>
                        <td>Get model prediction</td>
                        <td>Synchronous, low-latency. Routed directly to the serving infrastructure, bypassing most middleware. Per-tenant rate limits enforced at gateway.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/billing/usage</code></td>
                        <td>Get usage and cost breakdown</td>
                        <td>Supports query params for date range, granularity (hourly/daily/monthly), and grouping (by job, user, experiment). Data from PostgreSQL billing tables.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/quotas</code></td>
                        <td>Get tenant quota and current usage</td>
                        <td>Returns guaranteed and opportunistic quotas, current utilization, and queued jobs. Cached in <TechTooltip techId="redis">Redis</TechTooltip> with 10-second TTL.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Training Job Submission Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - POST /api/v1/training/jobs</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "name": "fraud-detector-v3-training",
  "image": "platform/training:pytorch-2.2-cuda12.1",
  "command": ["python", "train.py", "--config", "config/fraud_v3.yaml"],
  "resources": {
    "gpu_type": "A100-80GB",
    "gpu_count": 8,
    "cpu_per_worker": 8,
    "memory_per_worker_gb": 64
  },
  "distributed": {
    "framework": "pytorch-ddp",
    "num_workers": 8
  },
  "data": {
    "training": "s3://tenant-acme-corp-data/fraud/train/",
    "validation": "s3://tenant-acme-corp-data/fraud/val/"
  },
  "experiment": {
    "name": "fraud-detection-q1-2026",
    "tags": { "team": "risk-ml", "sprint": "2026-q1-s3" }
  },
  "priority": "standard",
  "checkpoint": {
    "enabled": true,
    "interval_minutes": 30,
    "path": "s3://tenant-acme-corp-checkpoints/fraud-v3/"
  },
  "max_runtime_hours": 24,
  "notifications": {
    "on_complete": "slack://acme-ml-team",
    "on_failure": "pagerduty://risk-ml-oncall"
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Async Job Submission?</strong>
                    <br />
                    Training jobs can run for hours or days. A synchronous API that blocks until completion would
                    require holding open HTTP connections for hours — impractical and wasteful. Instead, the API
                    returns immediately with a job_id. The client can: (1) poll <code>GET /api/v1/training/jobs/:id</code>{' '}
                    for status, (2) register a webhook URL for completion callbacks, or (3) subscribe to a{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> topic for real-time status events. This pattern
                    is standard for long-running operations in cloud APIs (AWS Step Functions, GCP Operations).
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
                  <span className="content-section__title-icon">🚨</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  Every distributed system has bottlenecks. The mark of a senior engineer is identifying them
                  before they become incidents. Here are the most likely failure modes and how we mitigate them.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Unmitigated Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler Head-of-Line Blocking</td>
                        <td>A 512-GPU gang scheduling request blocks all other jobs while the scheduler tries to find 512 free GPUs</td>
                        <td>Backfill scheduling: while waiting for the large job, schedule smaller jobs that fit in the remaining gaps. Priority-based ordering ensures small high-priority jobs are not blocked by large low-priority ones.</td>
                        <td>Cluster sits 50% idle while one job waits for resources. Other tenants cannot run any jobs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Fragmentation</td>
                        <td>Cluster has 1,000 free GPUs but spread across 500 nodes with 2 free each. A job requesting 8 GPUs per node cannot be scheduled.</td>
                        <td>Defragmentation scheduling: periodically migrate running jobs to consolidate free GPUs on fewer nodes. Compaction runs during low-usage windows (nights, weekends).</td>
                        <td>Utilization drops despite available capacity. Tenants experience phantom queuing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Loading Bottleneck</td>
                        <td>500 concurrent training jobs all reading from S3, saturating the S3 request rate (5,500 GET/s per prefix)</td>
                        <td>Data caching layer: frequently accessed datasets are cached on local NVMe SSDs. Prefetch pipeline reads ahead of training. S3 prefix sharding distributes requests across multiple prefixes.</td>
                        <td>Training jobs spend 60% of time waiting for data instead of computing. GPU utilization drops to 30%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Control Plane Database Overload</td>
                        <td>50,000 experiments/day writing metrics to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>, combined with dashboard queries, overwhelms the database</td>
                        <td>Write-behind caching: metrics are buffered in <TechTooltip techId="redis">Redis</TechTooltip> and batch-written to PostgreSQL every 30 seconds. Read replicas serve dashboard queries. Time-based partitioning of experiment tables.</td>
                        <td>MLflow becomes unresponsive. Data scientists cannot log metrics or view experiment results.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Noisy Neighbor on Network</td>
                        <td>Tenant A runs all-reduce across 256 GPUs, saturating the network fabric. Tenant B{"'"}s distributed training, which needs only 8 GPUs, experiences 10x higher latency.</td>
                        <td>Network QoS (Quality of Service): DSCP marking for training traffic, with bandwidth guarantees per tenant. High-priority traffic gets dedicated bandwidth; best-effort traffic shares the remainder.</td>
                        <td>Small-job tenants experience unpredictable and unacceptable training times.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Checkpoint Storage Thundering Herd</td>
                        <td>1,000 training jobs all checkpoint to S3 at the same 30-minute interval, causing a burst of writes</td>
                        <td>Jittered checkpoint intervals: instead of exactly 30 minutes, each job checkpoints at 30 +/- random(0, 5) minutes. This spreads the write load over a 10-minute window.</td>
                        <td>S3 write latency spikes, some checkpoints fail, and preempted jobs lose progress.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you{"'"}ve built real systems. Say: "The
                    biggest risk in this design is scheduler head-of-line blocking when a large gang scheduling
                    request arrives. Here{"'"}s how I{"'"}d mitigate it with backfill scheduling..." This instantly
                    signals senior-level thinking.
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
                  making the "right" choice — it{"'"}s being able to <strong>articulate what you{"'"}re giving up
                  and why the trade-off is worth it</strong> given the specific requirements.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decision</th>
                        <th>What We Gain</th>
                        <th>What We Give Up</th>
                        <th>{"Why It's Worth It"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared cluster with logical isolation (vs. dedicated clusters)</td>
                        <td>70-80% GPU utilization, single operational surface, statistical multiplexing</td>
                        <td>Weaker isolation than physical separation, complexity of namespace policies, noisy neighbor risk</td>
                        <td>The economics are overwhelming. Dedicated clusters waste 60-70% of GPU capacity. At $2.64M/day, that is $1.7M/day wasted. The engineering cost of robust logical isolation is a fraction of the hardware savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom GPU scheduler (vs. default Kubernetes)</td>
                        <td>Gang scheduling, fair-share, topology awareness, elastic scaling</td>
                        <td>Maintenance burden of custom code, divergence from upstream Kubernetes, harder to hire engineers</td>
                        <td>The default scheduler physically cannot do gang scheduling. Without it, distributed training jobs waste GPUs waiting for partial allocations. This is a correctness requirement, not a nice-to-have.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Guaranteed + opportunistic quotas (vs. static or no quotas)</td>
                        <td>Predictable access for tenants + high cluster utilization</td>
                        <td>Implementation complexity, preemption logic, tenant confusion about two quota tiers</td>
                        <td>Static quotas waste capacity (idle GPUs cannot be used by others). No quotas leads to starvation. The two-tier model is the industry standard (used by YARN, Borg, Singularity) because it is the only approach that satisfies both predictability and utilization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preemption with checkpoint support (vs. no preemption)</td>
                        <td>Higher priority jobs always get resources, SLA compliance for production models</td>
                        <td>Wasted GPU-time for preempted jobs (last checkpoint interval), complexity of checkpoint/resume logic</td>
                        <td>Without preemption, a burst of low-priority exploratory jobs can prevent a critical production model retrain from running. With 30-minute checkpoints, preemption wastes at most 30 GPU-minutes per worker — a small price for SLA compliance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Row-Level Security in PostgreSQL (vs. application-level filtering)</td>
                        <td>Defense-in-depth: data isolation enforced by the database engine, not application code</td>
                        <td>Slight query overhead (RLS adds a WHERE clause to every query), harder to debug queries</td>
                        <td>Application bugs happen. A missing WHERE clause in a dashboard query could expose Tenant A{"'"}s experiment results to Tenant B. RLS makes this physically impossible — the database enforces it regardless of application logic. The 1-2% query overhead is negligible compared to the data breach risk.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MLflow as experiment tracker (vs. build custom)</td>
                        <td>Proven at scale, active community, extensive integrations, familiar to data scientists</td>
                        <td>Less control over features, dependency on open-source project{"'"}s roadmap, multi-tenancy requires customization</td>
                        <td>Building a custom experiment tracker would take 6+ engineer-months and produce an inferior product. MLflow{"'"}s multi-tenant isolation requires adding RLS and namespace-scoped access, which is 2 weeks of work — a 10x better investment.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Isolation-Utilization Spectrum</strong>
                    <br />
                    The fundamental tension in multi-tenant ML platforms is between <strong>isolation</strong> and{' '}
                    <strong>utilization</strong>. Maximum isolation (dedicated clusters per tenant) gives 100% isolation
                    but 15-20% utilization. Maximum sharing (single cluster, no isolation) gives 90%+ utilization but
                    zero isolation. Our architecture sits at the sweet spot: logical isolation with namespace boundaries,
                    network policies, and RLS achieves ~95% of the isolation of physical separation while maintaining
                    70-80% utilization. The remaining 5% isolation gap (e.g., side-channel attacks on shared hardware)
                    is accepted as a trade-off that only nation-state-level adversaries could exploit, which is outside
                    the threat model for most enterprise ML platforms.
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
                  <li><span>1.</span>{"\"Borg, Omega, and Kubernetes\" by Brendan Burns et al. (Google) — Lessons from 15 years of cluster management"}</li>
                  <li><span>2.</span>{"\"Singularity: Planet-Scale, Preemptive and Elastic Scheduling of AI Workloads\" — Microsoft Research (2022)"}</li>
                  <li><span>3.</span>{"\"Dominant Resource Fairness: Fair Allocation of Multiple Resource Types\" by Ali Ghodsi et al. (UC Berkeley) — The DRF algorithm used in YARN and Mesos"}</li>
                  <li><span>4.</span>{"\"MLflow: A Machine Learning Lifecycle Platform\" by Matei Zaharia et al. (Databricks)"}</li>
                  <li><span>5.</span>{"\"Kubernetes: Up and Running\" by Brendan Burns, Joe Beda, Kelsey Hightower (O'Reilly) — Namespaces, RBAC, and resource quotas"}</li>
                  <li><span>6.</span>{"\"Designing Data-Intensive Applications\" by Martin Kleppmann (O'Reilly) — Chapters on partitioning, replication, and stream processing"}</li>
                  <li><span>7.</span>{"\"Hidden Technical Debt in Machine Learning Systems\" by D. Sculley et al. (Google) — Why ML platforms need governance"}</li>
                  <li><span>8.</span>{"\"Volcano: A Kubernetes Native Batch System\" — CNCF project for gang scheduling and fair-share queuing"}</li>
                  <li><span>9.</span>{"\"Apache YuniKorn: Resource Scheduler for Kubernetes\" — Advanced scheduling with hierarchical queues"}</li>
                  <li><span>10.</span>{"\"NVIDIA Multi-Instance GPU User Guide\" — GPU partitioning for multi-tenant isolation"}</li>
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
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'mlflow', name: 'MLflow', icon: '🧪' },
                    { id: 'airflow', name: 'Airflow', icon: '🌊' },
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

export default MultiTenantMLPlatform;
