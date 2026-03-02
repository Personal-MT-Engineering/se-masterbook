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
  { id: 'config-language', label: 'Configuration Language' },
  { id: 'state-management', label: 'State Management' },
  { id: 'dependency-graph', label: 'Dependency Graph Engine' },
  { id: 'provider-system', label: 'Provider Plugin System' },
  { id: 'drift-detection', label: 'Drift Detection' },
  { id: 'collaboration', label: 'Multi-Team Collaboration' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling & Performance' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function InfrastructureAsCode() {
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
            <h1 className="problem-detail__title">Design an Infrastructure as Code Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 HashiCorp, AWS, Google, Microsoft, Pulumi</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Architecture</span>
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
                    <span className="summary-box__item-value">Design a platform that provisions and manages cloud infrastructure through declarative configuration files</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100K+ orgs, 10M+ managed resources, 500K+ daily plan/apply runs</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">State consistency, dependency graph resolution, provider extensibility, drift detection, blast radius control</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">DAG execution engine, plugin RPC system, remote state backends, policy-as-code, module registry</span>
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
                  Infrastructure as Code (IaC) is the practice of managing and provisioning computing infrastructure
                  through machine-readable configuration files rather than interactive configuration tools or manual
                  processes. What started as simple shell scripts has evolved into sophisticated platforms like
                  HashiCorp Terraform, AWS CloudFormation, Pulumi, and Google Deployment Manager.
                </p>
                <p>
                  The core promise is powerful: describe your desired infrastructure state in a declarative file,
                  and the platform will figure out how to make reality match that description. This means creating
                  new resources, updating existing ones, and destroying resources that are no longer needed, all
                  while respecting dependencies, managing state, and enforcing organizational policies.
                </p>
                <p>
                  As of today, <TechTooltip techId="terraform">Terraform</TechTooltip> alone manages over{' '}
                  <strong>1 billion resources</strong> across tens of thousands of organizations. HashiCorp Cloud
                  Platform processes over <strong>500,000 plan/apply runs per day</strong>. AWS CloudFormation
                  handles millions of stack operations daily. Designing a system like this tests your ability to
                  build compilers, graph engines, distributed state machines, and extensible plugin architectures.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This question is especially popular at HashiCorp, AWS, and cloud-native companies.
                    Interviewers look for depth in state management, dependency resolution, and how you handle
                    partial failures during infrastructure provisioning. Start with the configuration language
                    design and work outward to execution and collaboration.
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
                  mental model a senior engineer or interviewer expects you to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about servers or databases, ask: <strong>what does the system actually do?</strong>{' '}
                  An IaC platform, at its core, performs four fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Parse:</strong> Read human-written configuration and convert it into a structured representation of desired infrastructure state.</li>
                  <li><strong>Plan:</strong> Compare the desired state against current reality (stored state) and compute the minimal set of changes (a diff).</li>
                  <li><strong>Apply:</strong> Execute those changes against real cloud APIs in the correct dependency order, handling failures gracefully.</li>
                  <li><strong>Store:</strong> Persist the resulting state so future operations know what already exists.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>plan/apply asymmetry</strong>. Plans are read-only,
                  safe, and frequent. Applies are write-heavy, dangerous, and must be serialized. This single
                  observation drives the architecture toward separating the planning engine from the execution
                  engine and implementing strong locking around applies.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you start with "Let me decompose IaC into parse, plan, apply,
                    and store phases," they immediately know you understand the domain deeply.
                    This is the mental model that Terraform, CloudFormation, and Pulumi all share.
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
                        <th>Why It's Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Management & Locking</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>State is the single source of truth mapping config to real resources. Corruption means orphaned infrastructure. Concurrent applies can create race conditions that provision duplicate resources or destroy active ones.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dependency Graph Resolution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Resources have complex interdependencies (a subnet depends on a VPC, an EC2 instance depends on a subnet AND a security group). Must resolve a DAG correctly and maximize parallelism without violating ordering constraints.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Partial Failure Recovery</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>If resource 5 of 20 fails to create, the state file must accurately reflect that 4 succeeded and 16 were never attempted. Rollback is not always possible (you cannot un-create a DNS record that already propagated).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Plugin Architecture</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must support 3,000+ provider plugins across every cloud and SaaS platform. Plugins must be versioned, sandboxed, and communicate with the core engine via a stable API contract.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Configuration Language</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must be declarative yet expressive enough for conditionals, loops, and modules. Too simple and users cannot express real infrastructure. Too complex and it becomes a general-purpose language with all its pitfalls.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Detection</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Real infrastructure drifts from desired state (manual console changes, auto-scaling events). Must detect and reconcile without destroying user modifications that were intentional.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> State management is the hardest problem. This is where 40% of our
                  design effort should go. State corruption in an IaC platform can orphan millions of dollars
                  of cloud resources or accidentally destroy production infrastructure.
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
                    <strong>500K plan/apply runs per day (~6 runs/sec)</strong> — Each run may touch 50-500
                    resources. That is 3M-300M resource operations per day. Each operation involves an API call
                    to a cloud provider with 100ms-30s latency. Parallelism within each run is critical.
                  </li>
                  <li>
                    <strong>10M+ managed resources</strong> — State files for large organizations can exceed
                    100MB. Serializing/deserializing, diffing, and locking these files must be efficient.
                    Naive JSON parsing of a 100MB state file takes 2-5 seconds.
                  </li>
                  <li>
                    <strong>3,000+ provider plugins</strong> — Each provider (AWS, GCP, Azure, Datadog,
                    GitHub, etc.) may have 500+ resource types with distinct CRUD schemas.
                    The plugin system must handle versioning, discovery, and isolation.
                  </li>
                  <li>
                    <strong>100K+ organizations with RBAC</strong> — Multiple teams within an org must share
                    state without stepping on each other. Policy enforcement (no public S3 buckets, all
                    resources must be tagged) must be evaluated before any apply.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a DAG-based
                    execution engine not because it is elegant, but because infrastructure resources have
                    inherent ordering constraints that a simple sequential list cannot express. A VPC must
                    exist before a subnet, and a subnet before an instance. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  The IaC platform has two distinct runtime modes that inform our architecture:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pure CLI (Local Only)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Great for individual developers. Fails for teams: no state locking, no policy enforcement, no audit trail. Terraform started here and had to add Terraform Cloud for team use.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fully Server-Side</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Great for enterprise governance. But developers want fast local iteration: edit config, run plan, see diff in 5 seconds. Sending every plan to a remote server adds latency and friction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid CLI + Cloud Backend</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>CLI handles parsing, planning, and local dev. Cloud backend handles remote state storage, locking, policy enforcement, run history, and team collaboration. Best of both worlds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The hybrid approach is not chosen for convenience. It is forced by
                  the dual nature of the user base: individual developers who need fast iteration and enterprise
                  teams who need governance. Terraform Cloud, Pulumi Service, and Spacelift all converged on
                  this exact model independently, confirming it is the natural architecture for IaC platforms.
                </p>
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 20, marginBottom: 16, color: '#60a5fa' }}>
                  Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li>Users write declarative configuration files describing desired infrastructure state</li>
                  <li>The system parses configuration and builds a dependency graph of all resources</li>
                  <li><strong>Plan:</strong> Compare desired state with current state and produce an execution plan showing creates, updates, and deletes</li>
                  <li><strong>Apply:</strong> Execute the plan against real cloud provider APIs in dependency order</li>
                  <li>Persist state after each successful apply, mapping logical resource names to real cloud resource IDs</li>
                  <li>Support modules (reusable configuration packages) with a module registry</li>
                  <li>Extensible provider plugin system supporting AWS, GCP, Azure, and 3,000+ other services</li>
                  <li>Drift detection: compare real infrastructure against stored state to find manual changes</li>
                  <li>Import existing infrastructure into state management without recreation</li>
                  <li>Workspace/project isolation for managing multiple environments (dev, staging, prod)</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Non-Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li><strong>Consistency:</strong> State must never diverge from reality. A partially applied change must leave state accurate for what was actually provisioned.</li>
                  <li><strong>Correctness:</strong> Resources must be created/destroyed in valid dependency order. A subnet must never be created before its VPC.</li>
                  <li><strong>Idempotency:</strong> Running the same apply twice must produce no changes on the second run.</li>
                  <li><strong>Performance:</strong> Plan operations on 500 resources in under 30 seconds. Apply operations parallelized to 10x faster than sequential.</li>
                  <li><strong>Extensibility:</strong> Adding a new cloud provider must not require changes to the core engine.</li>
                  <li><strong>Blast radius control:</strong> Limit the scope of any single apply to prevent accidental destruction of unrelated resources.</li>
                  <li><strong>Auditability:</strong> Full history of who applied what changes, when, with approval workflows.</li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scope for Interview</strong>
                    In a 50-minute interview, focus on: (1) configuration parsing and dependency graph,
                    (2) state management with locking, (3) plan/apply execution engine, and (4) provider
                    plugin architecture. Drift detection and policy enforcement are excellent extensions
                    if time permits.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CAPACITY ============ */}
          <section id="capacity">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Capacity Estimation
                </h2>
                <p>
                  Let us derive the scale requirements from real-world IaC platform usage
                  (based on publicly available HashiCorp and AWS CloudFormation data):
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Derivation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Organizations</td>
                        <td>100,000+</td>
                        <td>Enterprise and SMB customers using the managed platform</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total managed resources</td>
                        <td>10M+</td>
                        <td>Average org manages 100 resources, large enterprises manage 100K+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily plan/apply runs</td>
                        <td>500,000</td>
                        <td>~5 runs/org/day average, ~6 runs/second peak</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average resources per run</td>
                        <td>50-500</td>
                        <td>Small module: 10 resources. Full environment: 500+ resources</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State file sizes</td>
                        <td>10KB - 500MB</td>
                        <td>Small project: 10KB. Enterprise monolith: 500MB+ with 50K resources</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan execution time</td>
                        <td>5-120 seconds</td>
                        <td>Depends on resource count and provider API latency for refresh</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Apply execution time</td>
                        <td>30s - 45 min</td>
                        <td>Simple changes: 30s. Full environment spinup: 30-45 min (RDS alone takes 10 min)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider plugins</td>
                        <td>3,000+</td>
                        <td>AWS alone has 1,200+ resource types across 200+ services</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallelism per run</td>
                        <td>10 (default)</td>
                        <td>Configurable 1-256. Limited by cloud API rate limits, not compute</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State storage (total)</td>
                        <td>~50TB</td>
                        <td>100K orgs x average 500MB including version history</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: IaC is Latency-Bound, Not Throughput-Bound</strong>
                    <br />
                    Unlike systems like Instagram where the challenge is QPS, IaC platforms are bottlenecked
                    by cloud API latency. Creating an RDS database takes 10-15 minutes regardless of how fast
                    your engine is. The optimization target is maximizing parallelism within dependency constraints
                    and minimizing unnecessary API calls (via state diffing), not raw throughput.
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
                  The IaC platform follows a <strong>pipeline architecture</strong> where configuration flows
                  through a series of transformation stages: parsing, graph construction, planning, policy
                  evaluation, and execution. This is conceptually similar to a compiler pipeline, which is
                  not a coincidence: IaC platforms are essentially compilers that target cloud APIs instead
                  of machine code.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15,23,42,0.6)', borderRadius: 16, padding: '32px 16px', border: '1px solid rgba(99,102,241,0.15)', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 620" style={{ width: '100%', maxWidth: 1000, display: 'block', margin: '0 auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="iac-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="0.5" />
                      </pattern>
                      <linearGradient id="iac-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                      <linearGradient id="iac-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="iac-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <linearGradient id="iac-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <linearGradient id="iac-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#0891b2" />
                      </linearGradient>
                      <filter id="iac-glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>
                    <rect width="1000" height="620" fill="url(#iac-grid)" />

                    {/* Title */}
                    <text x="500" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">IaC Platform Architecture</text>

                    {/* User/CLI - Left */}
                    <rect x="30" y="80" width="130" height="60" rx="12" fill="url(#iac-blue)" opacity="0.9" filter="url(#iac-glow)" />
                    <text x="95" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">User / CLI</text>
                    <text x="95" y="124" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">terraform plan/apply</text>

                    {/* Config Parser */}
                    <rect x="210" y="80" width="130" height="60" rx="12" fill="url(#iac-green)" opacity="0.9" filter="url(#iac-glow)" />
                    <text x="275" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Config Parser</text>
                    <text x="275" y="124" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">HCL / DSL Lexer</text>

                    {/* Dependency Graph */}
                    <rect x="390" y="80" width="130" height="60" rx="12" fill="url(#iac-orange)" opacity="0.9" filter="url(#iac-glow)" />
                    <text x="455" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Dependency Graph</text>
                    <text x="455" y="124" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">DAG Builder</text>

                    {/* Plan Engine */}
                    <rect x="570" y="80" width="130" height="60" rx="12" fill="url(#iac-cyan)" opacity="0.9" filter="url(#iac-glow)" />
                    <text x="635" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Plan Engine</text>
                    <text x="635" y="124" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">Diff Calculator</text>

                    {/* Provider Plugins */}
                    <rect x="750" y="80" width="130" height="60" rx="12" fill="url(#iac-red)" opacity="0.9" filter="url(#iac-glow)" />
                    <text x="815" y="106" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Provider Plugins</text>
                    <text x="815" y="124" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9">gRPC / RPC Bridge</text>

                    {/* Arrows - Main Flow */}
                    <line x1="160" y1="110" x2="210" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#iac-arrow)" />
                    <line x1="340" y1="110" x2="390" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#iac-arrow)" />
                    <line x1="520" y1="110" x2="570" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#iac-arrow)" />
                    <line x1="700" y1="110" x2="750" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#iac-arrow)" />
                    <defs>
                      <marker id="iac-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa" />
                      </marker>
                    </defs>

                    {/* Cloud APIs - Far Right */}
                    <rect x="800" y="190" width="160" height="120" rx="12" fill="rgba(99,102,241,0.1)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
                    <text x="880" y="215" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="700">Cloud APIs</text>
                    <text x="880" y="240" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">AWS / GCP / Azure</text>
                    <text x="880" y="258" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Datadog / GitHub</text>
                    <text x="880" y="276" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Kubernetes / DNS</text>
                    <text x="880" y="294" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">3,000+ providers</text>
                    <line x1="815" y1="140" x2="860" y2="190" stroke="#f87171" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#iac-arrow)" />

                    {/* State Store - Bottom Center */}
                    <rect x="350" y="220" width="160" height="70" rx="12" fill="rgba(16,185,129,0.15)" stroke="rgba(16,185,129,0.4)" strokeWidth="1.5" />
                    <text x="430" y="248" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">State Store</text>
                    <text x="430" y="268" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">S3 / PostgreSQL / Consul</text>
                    <text x="430" y="282" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">+ DynamoDB Lock Table</text>
                    {/* Arrow from Plan Engine down to State Store */}
                    <line x1="635" y1="140" x2="510" y2="225" stroke="#6ee7b7" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#iac-arrow)" />
                    {/* Arrow from State Store to Graph */}
                    <line x1="430" y1="220" x2="455" y2="140" stroke="#6ee7b7" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#iac-arrow)" />

                    {/* Policy Engine - Bottom Left */}
                    <rect x="80" y="220" width="160" height="70" rx="12" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.4)" strokeWidth="1.5" />
                    <text x="160" y="248" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">Policy Engine</text>
                    <text x="160" y="268" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Sentinel / OPA</text>
                    <text x="160" y="282" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Policy-as-Code</text>
                    {/* Arrow from Plan Engine down to Policy Engine */}
                    <line x1="600" y1="140" x2="240" y2="228" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#iac-arrow)" />

                    {/* Module Registry - Bottom Right */}
                    <rect x="580" y="220" width="160" height="70" rx="12" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5" />
                    <text x="660" y="248" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="700">Module Registry</text>
                    <text x="660" y="268" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Versioned Modules</text>
                    <text x="660" y="282" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">Public + Private</text>
                    {/* Arrow from Config Parser down to Module Registry */}
                    <line x1="275" y1="140" x2="600" y2="240" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#iac-arrow)" />

                    {/* Run Queue & Workers Section */}
                    <rect x="30" y="340" width="940" height="130" rx="16" fill="rgba(99,102,241,0.05)" stroke="rgba(99,102,241,0.15)" strokeWidth="1" />
                    <text x="500" y="365" textAnchor="middle" fill="#a5b4fc" fontSize="13" fontWeight="700">Cloud Backend (Remote Execution)</text>

                    {/* Run Queue */}
                    <rect x="70" y="385" width="140" height="55" rx="10" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="1" />
                    <text x="140" y="410" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Run Queue</text>
                    <text x="140" y="426" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">FIFO per workspace</text>

                    {/* Worker Pool */}
                    <rect x="270" y="385" width="140" height="55" rx="10" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="1" />
                    <text x="340" y="410" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Worker Pool</text>
                    <text x="340" y="426" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">Sandboxed Executors</text>

                    {/* VCS Integration */}
                    <rect x="470" y="385" width="140" height="55" rx="10" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="1" />
                    <text x="540" y="410" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">VCS Integration</text>
                    <text x="540" y="426" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">GitHub / GitLab hooks</text>

                    {/* Audit Log */}
                    <rect x="670" y="385" width="140" height="55" rx="10" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="1" />
                    <text x="740" y="410" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Audit Log</text>
                    <text x="740" y="426" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">Immutable history</text>

                    {/* Cost Estimation */}
                    <rect x="850" y="385" width="100" height="55" rx="10" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="1" />
                    <text x="900" y="410" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="700">Cost Est.</text>
                    <text x="900" y="426" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">Infracost</text>

                    {/* Arrows between queue and workers */}
                    <line x1="210" y1="412" x2="270" y2="412" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#iac-arrow)" />
                    <line x1="410" y1="412" x2="470" y2="412" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#iac-arrow)" />
                    <line x1="610" y1="412" x2="670" y2="412" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#iac-arrow)" />
                    <line x1="810" y1="412" x2="850" y2="412" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#iac-arrow)" />

                    {/* Monitoring Section */}
                    <rect x="30" y="510" width="940" height="90" rx="16" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.15)" strokeWidth="1" />
                    <text x="500" y="540" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">Observability Layer</text>

                    <text x="160" y="570" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Prometheus Metrics</text>
                    <text x="380" y="570" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Grafana Dashboards</text>
                    <text x="600" y="570" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Structured Logging</text>
                    <text x="820" y="570" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="10">Distributed Tracing</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Component Responsibilities
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Responsibility</th>
                        <th>Key Technology</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Config Parser</td>
                        <td>Lex and parse HCL/DSL files into an Abstract Syntax Tree, resolve variables and expressions, expand modules</td>
                        <td>Custom lexer/parser (Go), HCL library</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dependency Graph</td>
                        <td>Build a directed acyclic graph of all resources, detect cycles, determine execution order</td>
                        <td>DAG library, topological sort</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Engine</td>
                        <td>Diff desired state against current state, compute creates/updates/deletes, estimate blast radius</td>
                        <td>Custom diff engine, state deserializer</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Plugins</td>
                        <td>Translate abstract resource operations into concrete cloud API calls (CRUD per resource type)</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip>, plugin protocol, schema registry</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Store</td>
                        <td>Persist resource mappings (logical name to cloud ID), support locking, versioning, encryption</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> + <TechTooltip techId="postgresql">DynamoDB</TechTooltip> for locks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Engine</td>
                        <td>Evaluate organizational policies against planned changes before apply (e.g., no public buckets)</td>
                        <td>Sentinel, OPA/Rego</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Module Registry</td>
                        <td>Store, version, and distribute reusable configuration packages</td>
                        <td>Semver, content-addressed storage</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONFIGURATION LANGUAGE ============ */}
          <section id="config-language">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Declarative Configuration Language Design
                </h2>
                <p>
                  The configuration language is the user-facing surface of the entire platform. It must be
                  declarative (describe what, not how), expressive enough for real-world infrastructure, and
                  simple enough that operations engineers who are not full-time developers can use it confidently.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Language Design Choices
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Examples</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom DSL</td>
                        <td>HCL (Terraform), CUE</td>
                        <td>Optimized for infrastructure domain, prevents Turing-complete pitfalls, clean syntax</td>
                        <td>Learning curve, limited ecosystem, must build tooling (LSP, formatters) from scratch</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>General-Purpose Language</td>
                        <td>Pulumi (TypeScript/Python/Go), CDK</td>
                        <td>Full language power, existing tooling, familiar to developers, IDE support for free</td>
                        <td>Can write arbitrary side effects, harder to statically analyze, plan becomes execution</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Serialization</td>
                        <td>YAML (CloudFormation), JSON</td>
                        <td>Universal format, zero learning curve, great for machine generation</td>
                        <td>No variables, no loops, no conditionals without template hacks. Verbose at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: Custom DSL (HCL-style)</strong>. The reasoning is that infrastructure
                  configuration is a constrained domain where declarativeness is a feature, not a limitation.
                  Being unable to write <code>while(true)</code> in your infrastructure config is a good thing.
                </p>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">HCL (Terraform-style Configuration)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Declare a provider
provider "aws" {
  region = var.region
}

# Reusable module reference
module "vpc" {
  source  = "registry.terraform.io/modules/vpc"
  version = "~> 3.0"

  cidr_block = "10.0.0.0/16"
  azs        = ["us-east-1a", "us-east-1b", "us-east-1c"]
}

# Resource with dependency (implicit via reference)
resource "aws_subnet" "app" {
  count      = 3
  vpc_id     = module.vpc.vpc_id          # implicit dependency
  cidr_block = cidrsubnet("10.0.0.0/16", 8, count.index)

  tags = merge(var.common_tags, {
    Name = "app-subnet-\${count.index}"
  })
}

# Resource with explicit dependency
resource "aws_instance" "web" {
  for_each      = toset(var.instance_names)
  ami           = data.aws_ami.ubuntu.id
  instance_type = var.instance_type
  subnet_id     = aws_subnet.app[0].id    # implicit dependency

  depends_on = [aws_iam_role_policy.web]  # explicit dependency

  lifecycle {
    create_before_destroy = true
    prevent_destroy       = var.environment == "production"
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Parser Architecture
                </h3>
                <p>
                  The configuration parser follows a three-phase compilation process:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Lexing & Parsing',
                      desc: 'Convert raw HCL text into an Abstract Syntax Tree (AST). Handle block structures, attribute expressions, string interpolation, and function calls. Report syntax errors with precise line/column numbers.',
                    },
                    {
                      title: 'Phase 2: Validation & Type Checking',
                      desc: 'Walk the AST and resolve all variable references, function calls, and expressions. Validate resource types against provider schemas. Check that required attributes are present and types match. This phase catches errors BEFORE any cloud API call.',
                    },
                    {
                      title: 'Phase 3: Graph Construction',
                      desc: 'Extract resource declarations and their inter-references to build a dependency DAG. Implicit dependencies come from attribute references (subnet.vpc_id = vpc.id). Explicit dependencies come from depends_on blocks. Detect cycles and report them as errors.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                          fontSize: '0.85rem',
                        }}>
                          {i + 1}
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

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just Use YAML?</strong>
                    <br />
                    CloudFormation uses YAML and requires <code>!Ref</code>, <code>!GetAtt</code>, and
                    {' '}<code>Fn::If</code> intrinsic functions that are bolted onto a format never designed
                    for programming. A 200-line HCL config becomes 500+ lines of YAML with nested intrinsics.
                    The custom DSL pays for itself in readability and maintainability at scale. Pulumi's approach
                    (real languages) is equally valid but trades static analyzability for expressiveness.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STATE MANAGEMENT ============ */}
          <section id="state-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🗄️</span>
                  State Management & Locking
                </h2>
                <p>
                  State is the most critical component of the entire IaC platform. The state file is the
                  mapping between your configuration's logical resource names and the real-world cloud
                  resource IDs. Without it, the platform has no way to know that{' '}
                  <code>aws_instance.web</code> in your config corresponds to <code>i-0abc123def456</code>{' '}
                  in AWS.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  State File Structure
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Simplified State File)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "version": 4,
  "terraform_version": "1.7.0",
  "serial": 42,
  "lineage": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "resources": [
    {
      "module": "module.vpc",
      "mode": "managed",
      "type": "aws_vpc",
      "name": "main",
      "provider": "provider.aws",
      "instances": [
        {
          "schema_version": 1,
          "attributes": {
            "id": "vpc-0abc123def456789",
            "cidr_block": "10.0.0.0/16",
            "enable_dns_support": true,
            "tags": { "Name": "production-vpc" }
          },
          "dependencies": []
        }
      ]
    },
    {
      "module": "module.vpc",
      "mode": "managed",
      "type": "aws_subnet",
      "name": "app",
      "provider": "provider.aws",
      "instances": [
        {
          "index_key": 0,
          "schema_version": 1,
          "attributes": {
            "id": "subnet-0def456789abc123",
            "vpc_id": "vpc-0abc123def456789",
            "cidr_block": "10.0.0.0/24"
          },
          "dependencies": [
            "module.vpc.aws_vpc.main"
          ]
        }
      ]
    }
  ]
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Remote State Backends
                </h3>
                <p>
                  Local state files (on the developer's machine) work for individual use but fail for teams.
                  Remote backends solve three problems: sharing, locking, and versioning.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Backend</th>
                        <th>Storage</th>
                        <th>Locking</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 + DynamoDB</td>
                        <td><TechTooltip techId="s3">S3 bucket</TechTooltip> with versioning enabled</td>
                        <td>DynamoDB table with conditional writes for distributed locking</td>
                        <td>AWS-native teams, most popular backend</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GCS</td>
                        <td>Google Cloud Storage bucket</td>
                        <td>Built-in object locking via generation numbers</td>
                        <td>GCP-native teams</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Azure Blob</td>
                        <td>Azure Storage Account container</td>
                        <td>Blob lease mechanism (15-60 second leases)</td>
                        <td>Azure-native teams</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Consul</td>
                        <td><TechTooltip techId="consul">Consul</TechTooltip> KV store</td>
                        <td>Consul sessions with TTL-based locking</td>
                        <td>HashiCorp ecosystem, on-premises</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip> table with BYTEA column</td>
                        <td>Advisory locks (pg_advisory_lock)</td>
                        <td>Teams with existing PostgreSQL infrastructure</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Terraform Cloud</td>
                        <td>Managed storage with encryption at rest</td>
                        <td>Server-side run queuing (implicit locking)</td>
                        <td>Teams wanting fully managed solution</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  State Locking Deep Dive
                </h3>
                <p>
                  Without locking, two engineers running <code>terraform apply</code> simultaneously on the
                  same workspace could read the same state, both compute plans based on that state, and both
                  attempt to create the same resource, resulting in duplicate infrastructure and a corrupted
                  state file.
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">DynamoDB Lock Table Schema</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Table: terraform-state-locks
Primary Key: LockID (String)

Lock Record:
{
  "LockID": "my-project/production/terraform.tfstate",
  "Info": {
    "ID": "a1b2c3d4-unique-lock-id",
    "Operation": "OperationTypeApply",
    "Who": "engineer@company.com",
    "Version": "1.7.0",
    "Created": "2026-02-16T10:30:00Z",
    "Path": "s3://tf-state/production/terraform.tfstate"
  }
}

Acquisition: DynamoDB PutItem with ConditionExpression:
  "attribute_not_exists(LockID)"
  → Succeeds: Lock acquired
  → ConditionalCheckFailedException: Lock held by someone else

Release: DynamoDB DeleteItem with ConditionExpression:
  "Info.ID = :expectedLockId"
  → Prevents releasing someone else's lock`}</pre>
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>State Corruption Scenarios</strong>
                    <br />
                    The most dangerous failure mode is a crash during apply. If the process dies after creating
                    resource 5 of 20 but before writing the updated state, the state file says 4 resources exist
                    but reality has 5. The 5th resource is "orphaned" — it exists in the cloud but is invisible
                    to the IaC platform. The solution: <strong>write state after every individual resource
                    operation</strong>, not just at the end. Terraform does this with incremental state updates.
                    This means the state file is always at most one resource behind reality.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  State File Size Analysis
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource Count</th>
                        <th>Typical State Size</th>
                        <th>Parse Time</th>
                        <th>Recommended Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1-50 resources</td>
                        <td>10-100 KB</td>
                        <td>&lt; 100ms</td>
                        <td>Single state file, no optimization needed</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>50-500 resources</td>
                        <td>100KB - 5MB</td>
                        <td>100-500ms</td>
                        <td>Single state file, consider splitting by lifecycle</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>500-5,000 resources</td>
                        <td>5-50MB</td>
                        <td>500ms - 3s</td>
                        <td>Split into multiple workspaces (network, compute, data)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5,000-50,000 resources</td>
                        <td>50-500MB</td>
                        <td>3-30s</td>
                        <td>Mandatory workspace splitting. Use state references across workspaces. Consider binary state format.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEPENDENCY GRAPH ============ */}
          <section id="dependency-graph">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Dependency Graph & Execution Engine
                </h2>
                <p>
                  The dependency graph is the brain of the IaC platform. It determines which resources can
                  be created in parallel and which must wait for others. Getting this wrong means either
                  provisioning failures (creating a subnet before its VPC) or unnecessary serialization
                  (waiting for unrelated resources when they could run in parallel).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  DAG Construction
                </h3>
                <p>
                  The engine builds a Directed Acyclic Graph where each node is a resource and each edge
                  represents a dependency. Dependencies come from three sources:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Implicit references:</strong> When resource A references an attribute of resource B
                    (e.g., <code>subnet_id = aws_subnet.app.id</code>), an edge B → A is created. This is the
                    most common dependency type, detected by analyzing expressions in the AST.
                  </li>
                  <li>
                    <strong>Explicit depends_on:</strong> When a resource declares <code>depends_on = [aws_iam_role.x]</code>,
                    a hard edge is added. Used when the dependency cannot be inferred from attribute references
                    (e.g., IAM policies that affect permissions but are not directly referenced).
                  </li>
                  <li>
                    <strong>Provider dependencies:</strong> All resources of a given provider implicitly depend
                    on the provider configuration block. The AWS provider must be initialized before any
                    AWS resource can be created.
                  </li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Go (DAG Construction Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`type Graph struct {
    nodes map[string]*ResourceNode
    edges map[string][]string  // adjacency list
}

func BuildGraph(config *Config) (*Graph, error) {
    g := NewGraph()

    // Phase 1: Add all resources as nodes
    for _, resource := range config.Resources {
        g.AddNode(resource.Address(), resource)
    }

    // Phase 2: Add implicit edges from reference analysis
    for _, resource := range config.Resources {
        refs := ExtractReferences(resource.Expressions)
        for _, ref := range refs {
            target := ResolveReference(ref, config)
            if target != nil {
                g.AddEdge(target.Address(), resource.Address())
            }
        }
    }

    // Phase 3: Add explicit depends_on edges
    for _, resource := range config.Resources {
        for _, dep := range resource.DependsOn {
            g.AddEdge(dep, resource.Address())
        }
    }

    // Phase 4: Validate - detect cycles
    if cycle := g.DetectCycle(); cycle != nil {
        return nil, fmt.Errorf("dependency cycle: %v", cycle)
    }

    return g, nil
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Parallel Execution with Semaphore
                </h3>
                <p>
                  Once the DAG is built, the execution engine walks it using a modified topological sort
                  that maximizes parallelism. Resources with no unmet dependencies are eligible for immediate
                  execution:
                </p>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Go (Parallel DAG Walker)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`func (g *Graph) Walk(parallelism int, apply func(node *ResourceNode) error) error {
    sem := make(chan struct{}, parallelism) // concurrency limiter
    var wg sync.WaitGroup
    errCh := make(chan error, len(g.nodes))
    completed := &sync.Map{}

    // Find root nodes (no dependencies)
    ready := g.RootNodes()

    var process func(nodes []*ResourceNode)
    process = func(nodes []*ResourceNode) {
        for _, node := range nodes {
            wg.Add(1)
            sem <- struct{}{} // acquire semaphore slot

            go func(n *ResourceNode) {
                defer wg.Done()
                defer func() { <-sem }() // release slot

                if err := apply(n); err != nil {
                    errCh <- fmt.Errorf("%s: %w", n.Address, err)
                    return
                }

                completed.Store(n.Address, true)

                // Find newly unblocked dependents
                var unblocked []*ResourceNode
                for _, dep := range g.Dependents(n.Address) {
                    if g.AllDependenciesMet(dep, completed) {
                        unblocked = append(unblocked, dep)
                    }
                }
                if len(unblocked) > 0 {
                    process(unblocked)
                }
            }(node)
        }
    }

    process(ready)
    wg.Wait()
    close(errCh)

    // Collect errors
    var errs []error
    for err := range errCh {
        errs = append(errs, err)
    }
    return errors.Join(errs...)
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Parallelism Limits & Blast Radius
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parallelism</th>
                        <th>Apply Time (100 resources)</th>
                        <th>Cloud API Impact</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1 (serial)</td>
                        <td>~30 minutes</td>
                        <td>Minimal, never hits rate limits</td>
                        <td>Debugging, sensitive production changes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>10 (default)</td>
                        <td>~5 minutes</td>
                        <td>Moderate, safe for most accounts</td>
                        <td>Standard development and production deploys</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>50</td>
                        <td>~2 minutes</td>
                        <td>High, may trigger API throttling</td>
                        <td>Large environment spinups with high API quotas</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>256 (max)</td>
                        <td>~1 minute</td>
                        <td>Very high, WILL trigger rate limits on most accounts</td>
                        <td>Only with dedicated API quotas and rate limit handling</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Blast Radius Analysis</strong>
                    <br />
                    Before every apply, the engine computes the "blast radius": the maximum number of
                    resources that could be affected if something goes wrong. A change to a VPC's CIDR
                    block has a blast radius of every resource in that VPC (potentially hundreds). The
                    platform can enforce limits: "No single apply may destroy more than 20 resources"
                    or "Changes affecting {'>'} 50% of managed resources require manual approval." Terraform
                    Cloud's "Sentinel" policies and custom run tasks enable exactly this.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PROVIDER SYSTEM ============ */}
          <section id="provider-system">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔌</span>
                  Provider Architecture & Plugin System
                </h2>
                <p>
                  The provider plugin system is what makes an IaC platform universal. Without it, the core
                  engine would need to know how to create an AWS EC2 instance, a GCP Cloud Run service, a
                  Datadog monitor, and a GitHub repository, all with different APIs, authentication methods,
                  and resource lifecycles. The plugin system abstracts all of this behind a uniform interface.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Plugin Protocol
                </h3>
                <p>
                  Each provider is a separate binary that communicates with the core engine via{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> over a local socket. This design provides
                  process isolation (a crashing provider does not crash the engine), language independence
                  (providers can be written in any language), and a stable API contract (the protocol buffer
                  definition is versioned independently).
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Protocol Buffers (Provider Plugin Protocol)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`service Provider {
  // Schema discovery
  rpc GetSchema(GetSchema.Request) returns (GetSchema.Response);

  // Provider lifecycle
  rpc Configure(Configure.Request) returns (Configure.Response);

  // Resource CRUD operations
  rpc ReadResource(ReadResource.Request) returns (ReadResource.Response);
  rpc PlanResourceChange(PlanResourceChange.Request) returns (PlanResourceChange.Response);
  rpc ApplyResourceChange(ApplyResourceChange.Request) returns (ApplyResourceChange.Response);

  // Import existing resources
  rpc ImportResourceState(ImportResourceState.Request) returns (ImportResourceState.Response);

  // Data source reads
  rpc ReadDataSource(ReadDataSource.Request) returns (ReadDataSource.Response);
}

message PlanResourceChange {
  message Request {
    string type_name = 1;           // "aws_instance"
    DynamicValue prior_state = 2;    // current state (null if creating)
    DynamicValue proposed_new_state = 3; // desired state from config
    DynamicValue config = 4;         // raw config values
    bytes prior_private = 5;         // provider-private metadata
  }
  message Response {
    DynamicValue planned_state = 1;  // what will exist after apply
    repeated AttributePath requires_replace = 2; // force new resource
    bytes planned_private = 3;
    repeated Diagnostic diagnostics = 4;
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider Lifecycle
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Discovery & Download',
                      desc: 'The engine reads required_providers from config, resolves versions from the registry, downloads the binary (with GPG signature verification), and caches it locally. Providers are content-addressed: same version always produces the same binary.',
                    },
                    {
                      title: 'Initialization & Schema Exchange',
                      desc: 'The engine launches the provider binary as a child process, establishes a gRPC connection, calls GetSchema() to learn all supported resource types and their attribute schemas. This schema is used for validation and plan computation.',
                    },
                    {
                      title: 'Configuration',
                      desc: 'The engine calls Configure() with the provider block values (region, credentials, etc.). The provider validates these and establishes connections to the cloud API. Authentication failures are reported here.',
                    },
                    {
                      title: 'Resource Operations',
                      desc: 'For each resource in the plan, the engine calls PlanResourceChange() (during plan) or ApplyResourceChange() (during apply). The provider translates these into actual cloud API calls: CreateSubnet(), ModifyInstance(), DeleteBucket(), etc.',
                    },
                    {
                      title: 'Shutdown',
                      desc: 'After all operations complete, the engine sends a shutdown signal and the provider process exits. Hanging providers are killed after a configurable timeout (default: 5 minutes).',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                          fontSize: '0.85rem',
                        }}>
                          {i + 1}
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Provider Ecosystem Scale
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Provider</th>
                        <th>Resource Types</th>
                        <th>Data Sources</th>
                        <th>Downloads (Monthly)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AWS</td>
                        <td>1,200+</td>
                        <td>600+</td>
                        <td>100M+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Azure</td>
                        <td>800+</td>
                        <td>400+</td>
                        <td>30M+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GCP</td>
                        <td>500+</td>
                        <td>300+</td>
                        <td>20M+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kubernetes</td>
                        <td>All K8s resources via CRDs</td>
                        <td>Dynamic</td>
                        <td>15M+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Datadog</td>
                        <td>60+</td>
                        <td>20+</td>
                        <td>5M+</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GitHub</td>
                        <td>80+</td>
                        <td>40+</td>
                        <td>10M+</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why gRPC and Not HTTP/REST?</strong>
                    <br />
                    Providers are called thousands of times per apply (once per resource operation).
                    gRPC uses HTTP/2 with multiplexing and Protocol Buffers for serialization, which is
                    10-50x faster than JSON over HTTP/1.1 for this pattern. Additionally, gRPC's streaming
                    enables providers to send progress updates during long-running operations (like RDS
                    creation) without polling.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DRIFT DETECTION ============ */}
          <section id="drift-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Drift Detection & Reconciliation
                </h2>
                <p>
                  Infrastructure drift occurs when the actual state of cloud resources diverges from what
                  the IaC platform believes to be true (stored state). This happens frequently in real-world
                  environments: someone edits a security group via the AWS console, an auto-scaler changes
                  instance counts, a cloud provider adds default tags, or a compliance tool modifies
                  configurations.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Drift Detection Flow
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Refresh: Read Current State from Cloud',
                      desc: 'For every resource in the state file, call the provider\'s ReadResource() RPC. This queries the real cloud API to get the current attribute values. For 500 resources with parallelism of 10, this takes about 30-60 seconds (dominated by API latency).',
                    },
                    {
                      title: 'Compare: Diff Real State vs. Stored State',
                      desc: 'For each resource, compare every attribute returned by the cloud API against what the state file records. Differences are categorized: attribute changed (e.g., instance type modified), resource deleted (cloud returned 404), or resource added outside of IaC.',
                    },
                    {
                      title: 'Classify: Determine Drift Severity',
                      desc: 'Not all drift is equal. A changed tag is low severity. A modified security group rule is high severity. A deleted VPC is critical. Classification enables alerting and prioritized remediation.',
                    },
                    {
                      title: 'Reconcile: Decide What to Do',
                      desc: 'Three options per drifted resource: (1) Overwrite drift — apply the config state to force the resource back to desired state. (2) Accept drift — update the config/state to match reality. (3) Ignore — flag it but take no action (common for auto-scaler managed attributes).',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                          fontSize: '0.85rem',
                        }}>
                          {i + 1}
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

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Drift Detection Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Latency</th>
                        <th>Completeness</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>On-Plan Refresh</td>
                        <td>Refresh all resources at the start of every plan operation</td>
                        <td>Adds 30-120s to every plan</td>
                        <td>100% — catches all drift before any changes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduled Scan</td>
                        <td>Cron job runs refresh every 1-24 hours, stores drift report</td>
                        <td>Background, no user-facing latency</td>
                        <td>Eventual — drift detected within scan interval</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven (CloudTrail)</td>
                        <td>Subscribe to cloud audit logs, detect changes to managed resources in real-time</td>
                        <td>Near real-time (seconds to minutes)</td>
                        <td>High — misses changes not logged (e.g., some data plane operations)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Selective Refresh</td>
                        <td>Only refresh resources that are about to change (in the current plan)</td>
                        <td>Fast — only refreshes affected resources</td>
                        <td>Partial — unrelated drift goes undetected</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>The ignore_changes Lifecycle Escape Hatch</strong>
                    <br />
                    Some attributes are expected to drift. Auto-scaling groups change their desired capacity.
                    Lambda functions update their last modified timestamp. ECS services adjust task counts.
                    The <code>lifecycle {'{'} ignore_changes = [desired_count] {'}'}</code> directive tells
                    the engine to skip these attributes during drift detection and planning. Without this,
                    every plan would show spurious diffs for auto-managed attributes.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COLLABORATION ============ */}
          <section id="collaboration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Multi-Team Collaboration & Policy Enforcement
                </h2>
                <p>
                  When multiple teams share an IaC platform, new challenges emerge: preventing one team
                  from breaking another team's infrastructure, enforcing organizational standards, managing
                  secrets, and providing audit trails for compliance.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Workspace Isolation Model
                </h3>
                <p>
                  The fundamental unit of isolation is the <strong>workspace</strong>. Each workspace has
                  its own state file, variables, and access controls. Teams can reference outputs from
                  other workspaces via <code>data.terraform_remote_state</code> without direct state access.
                </p>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Workspace Hierarchy</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Organization: "acme-corp"
├── Project: "platform-team"
│   ├── Workspace: "networking-prod"     (VPCs, subnets, transit gateways)
│   ├── Workspace: "networking-staging"
│   └── Workspace: "dns-global"          (Route53 zones)
├── Project: "backend-team"
│   ├── Workspace: "api-prod"            (ECS services, ALBs)
│   ├── Workspace: "api-staging"
│   └── Workspace: "databases-prod"      (RDS, ElastiCache)
├── Project: "data-team"
│   ├── Workspace: "analytics-prod"      (Redshift, Glue, S3)
│   └── Workspace: "ml-pipelines"        (SageMaker, Step Functions)
└── Project: "security-team"
    ├── Workspace: "iam-global"          (IAM roles, policies)
    └── Workspace: "guardduty-org"       (Security monitoring)

Cross-workspace reference:
  data "terraform_remote_state" "network" {
    backend   = "remote"
    workspace = "networking-prod"
    config = { organization = "acme-corp" }
  }

  resource "aws_ecs_service" "api" {
    subnets = data.terraform_remote_state.network.outputs.app_subnet_ids
  }`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Policy-as-Code: Sentinel & OPA
                </h3>
                <p>
                  Policy enforcement ensures that all infrastructure changes comply with organizational
                  standards. Policies are evaluated after planning but before applying, acting as a
                  programmable gate that can approve, soft-warn, or hard-deny changes.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Sentinel Policy (HashiCorp)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Policy: All S3 buckets must have encryption enabled
import "tfplan/v2" as tfplan

s3_buckets = filter tfplan.resource_changes as _, rc {
  rc.type is "aws_s3_bucket" and
  rc.change.actions contains "create"
}

encryption_enabled = rule {
  all s3_buckets as _, bucket {
    bucket.change.after.server_side_encryption_configuration is not null
  }
}

# Policy: No resources may be created without required tags
required_tags = ["Environment", "Team", "CostCenter"]

all_resources_tagged = rule {
  all tfplan.resource_changes as _, rc {
    rc.change.actions contains "create" implies
    all required_tags as tag {
      rc.change.after.tags contains tag
    }
  }
}

# Enforcement levels:
# - advisory: warn but allow apply
# - soft-mandatory: warn, can be overridden by org admin
# - hard-mandatory: block apply, no override possible
main = rule {
  encryption_enabled and all_resources_tagged
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">OPA/Rego Policy (Open Policy Agent)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`package terraform.policies

# Deny public S3 buckets
deny[msg] {
  resource := input.resource_changes[_]
  resource.type == "aws_s3_bucket"
  resource.change.after.acl == "public-read"
  msg := sprintf("S3 bucket '%s' must not be publicly readable", [resource.name])
}

# Enforce maximum instance size
deny[msg] {
  resource := input.resource_changes[_]
  resource.type == "aws_instance"
  not valid_instance_type(resource.change.after.instance_type)
  msg := sprintf("Instance '%s' uses disallowed type '%s'. Max: m5.2xlarge",
    [resource.name, resource.change.after.instance_type])
}

valid_instance_type(t) {
  allowed := {"t3.micro", "t3.small", "t3.medium", "m5.large", "m5.xlarge", "m5.2xlarge"}
  allowed[t]
}

# Enforce blast radius limit
deny[msg] {
  destroy_count := count([r | r := input.resource_changes[_]; r.change.actions[_] == "delete"])
  destroy_count > 20
  msg := sprintf("Destroying %d resources exceeds blast radius limit of 20", [destroy_count])
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  RBAC & Approval Workflows
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Role</th>
                        <th>Plan</th>
                        <th>Apply (Non-Prod)</th>
                        <th>Apply (Production)</th>
                        <th>State Access</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Viewer</td>
                        <td style={{ color: '#10b981' }}>Read plan output</td>
                        <td style={{ color: '#ef4444' }}>Denied</td>
                        <td style={{ color: '#ef4444' }}>Denied</td>
                        <td style={{ color: '#ef4444' }}>Denied</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Developer</td>
                        <td style={{ color: '#10b981' }}>Trigger plans</td>
                        <td style={{ color: '#10b981' }}>Auto-apply on merge</td>
                        <td style={{ color: '#f59e0b' }}>Requires approval</td>
                        <td style={{ color: '#ef4444' }}>Denied</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Team Lead</td>
                        <td style={{ color: '#10b981' }}>Trigger plans</td>
                        <td style={{ color: '#10b981' }}>Auto-apply</td>
                        <td style={{ color: '#10b981' }}>Can approve</td>
                        <td style={{ color: '#10b981' }}>Read-only</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Platform Admin</td>
                        <td style={{ color: '#10b981' }}>Full access</td>
                        <td style={{ color: '#10b981' }}>Full access</td>
                        <td style={{ color: '#10b981' }}>Full access</td>
                        <td style={{ color: '#10b981' }}>Read/Write + Lock Override</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Secrets Management Integration
                </h3>
                <p>
                  Infrastructure provisioning requires secrets: cloud credentials, database passwords, TLS
                  certificates. These must never appear in state files, plan outputs, or logs.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Provider credentials:</strong> Injected via environment variables or OIDC federation.
                    The platform itself never stores cloud credentials — it uses short-lived tokens from{' '}
                    <TechTooltip techId="vault">Vault</TechTooltip> or cloud-native IAM role assumption.
                  </li>
                  <li>
                    <strong>Sensitive outputs:</strong> Attributes marked as <code>sensitive = true</code> are
                    redacted in plan output and logs but still stored in state. State must be encrypted at rest.
                  </li>
                  <li>
                    <strong>State encryption:</strong> S3 backend uses SSE-KMS. Terraform Cloud encrypts state
                    with AES-256 using per-organization keys. Consul backend supports encryption via Vault transit.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>State Files Contain Secrets</strong>
                    <br />
                    This is the most common security mistake with IaC platforms. When you create an
                    RDS database with <code>password = "supersecret"</code>, that password is stored in
                    plaintext in the state file. Even if the attribute is marked sensitive, the state file
                    must contain it to detect drift. This is why state backend encryption and access control
                    are not optional — they are critical security requirements.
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
                  The cloud backend exposes a REST API for workspace management, run orchestration, and
                  state operations. The CLI communicates with this API for remote operations.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Core API Endpoints
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Endpoint</th>
                        <th>Method</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/workspaces</td>
                        <td>GET, POST</td>
                        <td>List/create workspaces within an organization</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/runs</td>
                        <td>POST</td>
                        <td>Queue a new plan/apply run for a workspace</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/runs/:id/actions/apply</td>
                        <td>POST</td>
                        <td>Confirm and apply a planned run</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/state-versions</td>
                        <td>GET, POST</td>
                        <td>Read/write state file versions with locking</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/plan-exports/:id</td>
                        <td>GET</td>
                        <td>Download plan output in JSON format for policy evaluation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>/api/v2/policy-checks/:run_id</td>
                        <td>GET</td>
                        <td>View policy evaluation results for a run</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Run Lifecycle
                </h3>
                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON (Create Run Request & Response)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// POST /api/v2/runs
{
  "data": {
    "type": "runs",
    "attributes": {
      "message": "Deploy new API gateway configuration",
      "auto-apply": false,
      "target-addrs": ["module.api_gateway"],
      "replace-addrs": []
    },
    "relationships": {
      "workspace": {
        "data": { "type": "workspaces", "id": "ws-abc123" }
      },
      "configuration-version": {
        "data": { "type": "configuration-versions", "id": "cv-def456" }
      }
    }
  }
}

// Response
{
  "data": {
    "id": "run-xyz789",
    "type": "runs",
    "attributes": {
      "status": "pending",
      "status-timestamps": {
        "queued-at": "2026-02-16T10:30:00Z"
      },
      "plan-only": false,
      "has-changes": null,
      "resource-additions": null,
      "resource-changes": null,
      "resource-destructions": null
    }
  }
}

// After plan completes (GET /api/v2/runs/run-xyz789)
{
  "data": {
    "id": "run-xyz789",
    "attributes": {
      "status": "planned",
      "has-changes": true,
      "resource-additions": 3,
      "resource-changes": 1,
      "resource-destructions": 0,
      "plan-execution-time": "12.4s",
      "policy-checks-passed": true,
      "cost-estimation": {
        "monthly-delta": "+$45.00",
        "monthly-total": "$2,340.00"
      }
    }
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why FIFO Run Queuing Per Workspace?</strong>
                    <br />
                    Runs within the same workspace must be serialized because they share state. If two plans
                    run concurrently, both read the same state, both compute changes, and the second apply
                    would be based on stale state. The FIFO queue ensures each run sees the result of the
                    previous one. Runs across different workspaces can safely execute in parallel since they
                    have independent state files.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCALING & PERFORMANCE ============ */}
          <section id="scaling">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📈</span>
                  Scaling & Performance
                </h2>
                <p>
                  Scaling an IaC platform requires addressing three distinct bottlenecks: the run execution
                  workers, the state storage layer, and the provider API rate limits. Each has a fundamentally
                  different scaling characteristic.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Worker Pool Architecture
                </h3>
                <p>
                  Each plan/apply run executes in an isolated worker. Workers are the most
                  resource-intensive component because they run the full IaC engine, load provider plugins,
                  and execute potentially hundreds of concurrent cloud API calls.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Container-based isolation:</strong> Each run gets a dedicated{' '}
                    <TechTooltip techId="docker">Docker</TechTooltip> container (or{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> pod) with the IaC engine binary,
                    required provider plugins, and the configuration code. Network policies restrict outbound
                    access to only approved cloud API endpoints.
                  </li>
                  <li>
                    <strong>Horizontal scaling:</strong> Add more worker nodes to handle more concurrent runs.
                    Each worker node can run 4-8 concurrent run containers depending on memory (each run typically
                    needs 512MB-2GB RAM for large state files).
                  </li>
                  <li>
                    <strong>Provider plugin caching:</strong> Provider binaries are cached in a shared layer
                    across workers. The AWS provider alone is 400MB+. Without caching, every run would download
                    400MB before starting.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Performance Benchmarks
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Operation</th>
                        <th>10 Resources</th>
                        <th>100 Resources</th>
                        <th>1,000 Resources</th>
                        <th>10,000 Resources</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Config Parse</td>
                        <td>&lt; 100ms</td>
                        <td>200ms</td>
                        <td>1.5s</td>
                        <td>8s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Graph Build</td>
                        <td>&lt; 10ms</td>
                        <td>50ms</td>
                        <td>300ms</td>
                        <td>2s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Refresh</td>
                        <td>2s</td>
                        <td>15s</td>
                        <td>90s</td>
                        <td>600s (10 min)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan Compute</td>
                        <td>&lt; 1s</td>
                        <td>3s</td>
                        <td>15s</td>
                        <td>120s</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Apply (parallelism=10)</td>
                        <td>30s</td>
                        <td>5 min</td>
                        <td>25 min</td>
                        <td>2+ hours</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State File Size</td>
                        <td>5 KB</td>
                        <td>200 KB</td>
                        <td>5 MB</td>
                        <td>100 MB</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory Usage</td>
                        <td>128 MB</td>
                        <td>256 MB</td>
                        <td>1 GB</td>
                        <td>4 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling Strategies by Layer
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'State Storage: Sharding by Organization',
                      desc: 'State files are stored in per-organization prefixes in S3. Large organizations with 10,000+ workspaces get dedicated S3 buckets to avoid prefix-based throttling (S3 throttles at 5,500 GET/3,500 PUT per second per prefix). DynamoDB lock tables use workspace ID as the partition key for natural distribution.',
                    },
                    {
                      title: 'Worker Pool: Auto-scaling with Queue Depth',
                      desc: 'Monitor the run queue depth per organization. Scale workers based on pending runs with a target of < 30 second queue wait time. Use Kubernetes Horizontal Pod Autoscaler or AWS Auto Scaling Groups. Each worker pod gets 2 CPU / 4GB RAM and can handle 2 concurrent runs.',
                    },
                    {
                      title: 'API Layer: Stateless + Load Balanced',
                      desc: 'The API tier is stateless — all session state lives in the database. Scale horizontally behind an ALB. Rate limit per organization (100 API calls/minute default) to prevent runaway automation from overwhelming the system.',
                    },
                    {
                      title: 'Provider API Rate Limits: Exponential Backoff',
                      desc: 'Cloud providers enforce strict rate limits (AWS: 10-20 API calls/second per service per account). The engine implements exponential backoff with jitter. For organizations with multiple workspaces hitting the same AWS account, the platform can queue provider calls across runs to avoid account-level throttling.',
                    },
                  ].map((step, i) => (
                    <div className="step-flow__item" key={i}>
                      <div className="step-flow__marker">
                        <div className="step-flow__number" style={{
                          background: 'linear-gradient(135deg, #10b981, #059669)',
                          fontSize: '0.85rem',
                        }}>
                          {i + 1}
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

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring with Prometheus & Grafana</strong>
                    <br />
                    Key metrics to track with <TechTooltip techId="prometheus">Prometheus</TechTooltip> and
                    visualize in <TechTooltip techId="grafana">Grafana</TechTooltip>: run queue depth per
                    organization, plan/apply duration percentiles (p50, p95, p99), provider API error rates,
                    state lock contention frequency, worker CPU/memory utilization, and drift detection coverage.
                    Alert on: queue depth {'>'} 50, apply duration {'>'} 30 minutes, state lock held {'>'} 10 minutes,
                    or provider error rate {'>'} 5%.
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
                  <span className="content-section__title-icon">🚧</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  Every system has bottlenecks. The mark of a senior engineer is identifying them before
                  they cause outages and having mitigation strategies ready.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Lock Contention</td>
                        <td>CI/CD triggers 10 runs simultaneously for the same workspace after a merge</td>
                        <td>FIFO run queue per workspace. Only one run acquires state lock at a time. Others wait in queue with configurable timeout (default: 20 minutes).</td>
                        <td>Lock acquisition failures, CI pipelines all fail, engineers manually retry creating more contention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large State File Parsing</td>
                        <td>Enterprise with 50,000 resources has a 500MB state file. Every plan parses the entire file.</td>
                        <td>State file splitting across workspaces (blast radius reduction). Binary state format instead of JSON. Incremental state loading (only load resources in the change set).</td>
                        <td>Every plan takes 30+ seconds just to load state. Engineers avoid making changes because the feedback loop is too slow.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cloud API Rate Limits</td>
                        <td>Apply with parallelism=50 on 200 AWS resources hits EC2 DescribeInstances rate limit</td>
                        <td>Per-provider rate limiter in the engine. Exponential backoff with jitter. Cross-run coordination for same-account operations. Configurable parallelism per provider.</td>
                        <td>API throttling causes random resource creation failures. Partial state corruption from failed applies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Provider Plugin Crashes</td>
                        <td>A community provider has a bug that panics on certain input combinations</td>
                        <td>Process isolation via gRPC. Crash detection and automatic restart with retry. Provider health checks. Circuit breaker pattern: if a provider crashes 3 times, fail the run rather than retry indefinitely.</td>
                        <td>Provider crash takes down the entire IaC engine process, corrupting state mid-apply for all resources, not just the ones using that provider.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dependency Cycle Introduction</td>
                        <td>Developer adds a circular reference between module A and module B that is only detected at plan time</td>
                        <td>Pre-commit validation hook that runs graph analysis. IDE plugin with real-time cycle detection. Clear error messages showing the exact cycle path.</td>
                        <td>Developer pushes config, CI queues a run, run fails after 2 minutes of initialization, developer waits 5 more minutes for the queue, iterates slowly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stale Plan Application</td>
                        <td>Developer runs plan at 10:00 AM, gets approval at 3:00 PM, applies at 3:05 PM. Infrastructure changed between plan and apply.</td>
                        <td>Plan expiration (default: 2 hours). Mandatory re-plan before apply if state serial has changed. "Speculative plan" on apply that compares current plan against fresh state.</td>
                        <td>Apply proceeds based on stale assumptions, potentially destroying resources that were created between plan and apply.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is a partial apply failure leaving state inconsistent with
                    reality. Here is how I would mitigate it with incremental state writes and a recovery
                    workflow..." This instantly signals senior-level thinking.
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
                  Trade-offs & Key Decisions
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
                        <th>Why It's Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Declarative over imperative</td>
                        <td>Idempotency, drift detection, plan preview, reproducibility</td>
                        <td>Cannot express arbitrary logic, steeper learning curve for procedural thinkers</td>
                        <td>Infrastructure provisioning requires predictability above flexibility. Knowing what WILL happen before it happens prevents outages. Imperative scripts cannot provide a plan/preview.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Custom DSL over general-purpose language</td>
                        <td>Static analysis, plan generation without execution, constrained surface area</td>
                        <td>New language to learn, limited ecosystem, cannot reuse existing libraries</td>
                        <td>A general-purpose language (Pulumi approach) can have side effects during planning. HCL can be fully analyzed without executing any code. This enables safe, read-only plan operations. Both approaches are valid; DSL optimizes for safety, GPL optimizes for developer experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Client-side state management</td>
                        <td>Works offline, no vendor dependency, fast local operations</td>
                        <td>No built-in locking, no collaboration, state can be lost if local disk fails</td>
                        <td>Essential for the local development experience. Teams layer remote backends for collaboration. This is the correct layered approach: simple by default, collaborative when configured.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gRPC plugin protocol over embedded SDKs</td>
                        <td>Process isolation, language-agnostic providers, independent versioning</td>
                        <td>IPC overhead (~1ms per call), provider binary distribution complexity</td>
                        <td>A crashing AWS provider must not crash the engine and corrupt state for unrelated GCP resources. The 1ms IPC overhead is negligible compared to 100ms+ cloud API latency. Process isolation is a hard requirement for reliability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plan/Apply separation</td>
                        <td>Preview before execution, approval workflows, policy checks, cost estimation</td>
                        <td>Two-phase commit complexity, stale plans, requires state refresh twice</td>
                        <td>In infrastructure management, destructive actions are irreversible (deleted databases, terminated instances). The ability to preview and approve changes before they happen is not a nice-to-have — it is a safety requirement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mutable state file over event log</td>
                        <td>Simple mental model, fast reads, easy to inspect current state</td>
                        <td>No built-in history (without versioning), harder to audit, risk of corruption</td>
                        <td>An event-sourced approach (log of all changes) would be more robust but adds complexity. State versioning (S3 versioning, PostgreSQL row versioning) provides sufficient history. The mutable model is the right starting point; event sourcing can be layered on for enterprise audit requirements.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Biggest Open Problem: State at Scale</strong>
                    <br />
                    The state file model works well for small to medium deployments (under 1,000 resources).
                    At enterprise scale (10,000+ resources), it becomes a bottleneck: large files are slow
                    to parse, lock contention increases, and a single state file becomes a blast radius
                    concern. The industry is actively exploring solutions: Terraform added{' '}
                    <code>moved</code> blocks for state refactoring, Pulumi uses a database backend instead
                    of files, and tools like Terragrunt promote workspace splitting. There is no consensus
                    on the "right" answer yet — this is a genuine unsolved problem in the IaC space.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Comparison with Real-World Platforms
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Terraform</th>
                        <th>Pulumi</th>
                        <th>CloudFormation</th>
                        <th>Our Design</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Language</td>
                        <td>HCL (custom DSL)</td>
                        <td>TypeScript/Python/Go</td>
                        <td>YAML/JSON</td>
                        <td>Custom DSL (HCL-style)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Storage</td>
                        <td>File (local/remote)</td>
                        <td>Managed service DB</td>
                        <td>AWS-managed (internal)</td>
                        <td>File with remote backends</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Plugin System</td>
                        <td>gRPC over local socket</td>
                        <td>gRPC + language SDKs</td>
                        <td>Internal (AWS only)</td>
                        <td>gRPC plugin protocol</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Cloud</td>
                        <td>3,000+ providers</td>
                        <td>100+ providers</td>
                        <td>AWS only</td>
                        <td>Extensible provider model</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Detection</td>
                        <td>On-plan refresh</td>
                        <td>On-plan refresh</td>
                        <td>Stack drift detection API</td>
                        <td>Hybrid (on-plan + scheduled)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Policy Engine</td>
                        <td>Sentinel (proprietary)</td>
                        <td>CrossGuard (TypeScript)</td>
                        <td>CloudFormation Guard</td>
                        <td>OPA/Rego (open standard)</td>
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
                  <span className="content-section__title-icon">📚</span>
                  References & Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"How Terraform Works" - HashiCorp Developer Documentation (official architecture guide)</li>
                  <li><span>2.</span>"Terraform Internals: Graph, State, and Providers" - HashiCorp Engineering Blog</li>
                  <li><span>3.</span>"Infrastructure as Code" by Kief Morris (O'Reilly, 2nd Edition) - The definitive book on IaC patterns</li>
                  <li><span>4.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 7-9 on consistency and distributed transactions</li>
                  <li><span>5.</span>"Terraform: Up & Running" by Yevgeniy Brikman (O'Reilly, 3rd Edition) - State management and module design patterns</li>
                  <li><span>6.</span>"Pulumi Architecture: How Pulumi Works Under the Hood" - Pulumi Engineering Blog</li>
                  <li><span>7.</span>"AWS CloudFormation Under the Hood" - AWS re:Invent 2023 (session DEV301)</li>
                  <li><span>8.</span>"Open Policy Agent Documentation" - OPA/Rego language reference for policy-as-code</li>
                  <li><span>9.</span>"HashiCorp Sentinel Documentation" - Policy-as-code framework for Terraform Enterprise</li>
                  <li><span>10.</span>"The Challenges of Infrastructure as Code at Scale" - InfoQ Architecture Conference Talk</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'terraform', name: 'Terraform', icon: '🏗️' },
                    { id: 'consul', name: 'Consul', icon: '🔍' },
                    { id: 'vault', name: 'Vault', icon: '🔐' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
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

export default InfrastructureAsCode;
