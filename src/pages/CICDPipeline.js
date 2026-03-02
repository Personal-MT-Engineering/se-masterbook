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
  { id: 'pipeline-architecture', label: 'Pipeline Architecture & DAG Execution' },
  { id: 'build-system', label: 'Build System Design' },
  { id: 'test-infrastructure', label: 'Test Infrastructure' },
  { id: 'artifact-management', label: 'Artifact Management' },
  { id: 'deployment-orchestration', label: 'Deployment Orchestration' },
  { id: 'developer-experience', label: 'Developer Experience' },
  { id: 'architecture-diagram', label: 'Architecture Diagram' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function CICDPipeline() {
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
            <h1 className="problem-detail__title">Design a CI/CD Pipeline at Scale</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Netflix, GitHub, CircleCI, GitLab</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">DevOps</span>
              <span className="tag tag--cloud">CI/CD</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--scalability">Scalability</span>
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
                    <span className="summary-box__item-value">Design a CI/CD pipeline that handles 10K+ builds/day with sub-10-minute feedback loops</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10,000+ daily builds, 50K+ test suites, 500+ microservices, 1000+ engineers</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">DAG execution, hermetic builds, test parallelism, flaky test detection, safe deployments</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Kafka, Redis, S3, Docker, Argo CD, Prometheus</span>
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
                  A CI/CD (Continuous Integration / Continuous Delivery) pipeline is the backbone of modern software
                  engineering. It automates the journey from a developer pushing code to that code running safely in
                  production. At companies like Google, Netflix, and GitHub, the CI/CD system is itself a distributed
                  system of enormous scale and complexity.
                </p>
                <p>
                  Google runs over <strong>10,000 builds per day</strong> across a monorepo with billions of lines of
                  code. Netflix deploys <strong>hundreds of times per day</strong> to production across thousands of
                  microservices. GitHub Actions processes <strong>millions of workflow runs daily</strong> for open-source
                  and enterprise customers alike. These systems must provide fast feedback (under 10 minutes for most
                  builds), guarantee correctness (hermetic, reproducible builds), and handle massive parallelism
                  (thousands of concurrent test executions).
                </p>
                <p>
                  Designing a CI/CD pipeline at scale is an increasingly common system design interview question,
                  particularly at DevOps-oriented companies and platform teams. It tests your understanding of
                  distributed task execution, build systems, artifact management, deployment strategies, and the
                  operational feedback loops that keep engineering velocity high.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Clarify the scope immediately. "CI/CD pipeline" can mean anything from a simple GitHub Actions
                    workflow to a full-blown internal developer platform. Ask: Are we designing for a monorepo or
                    polyrepo? How many engineers and services? What deployment targets (cloud, on-prem, hybrid)?
                    These constraints shape every subsequent decision.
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
                  A CI/CD pipeline is not a single system but a <strong>chain of distributed sub-systems</strong>,
                  each with distinct scaling characteristics. The key is to decompose the pipeline into its fundamental
                  stages and reason about each independently before connecting them.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Pipeline into Stages
                </h3>
                <p>
                  Every CI/CD pipeline, regardless of scale, follows the same fundamental flow:
                </p>
                <ul className="inline-list">
                  <li><strong>Trigger:</strong> A code change (push, PR, merge) initiates the pipeline.</li>
                  <li><strong>Build:</strong> Source code is compiled into executable artifacts.</li>
                  <li><strong>Test:</strong> Artifacts are validated through unit, integration, and end-to-end tests.</li>
                  <li><strong>Package:</strong> Validated artifacts are packaged (container images, tarballs) and stored.</li>
                  <li><strong>Deploy:</strong> Packages are rolled out to environments (dev, staging, production).</li>
                  <li><strong>Monitor:</strong> Deployed code is observed for regressions and anomalies.</li>
                </ul>
                <p>
                  This decomposition reveals that the pipeline is a <strong>directed acyclic graph (DAG)</strong>, not a
                  simple linear sequence. Tests can run in parallel after a build completes. Deployment to staging and
                  production can be gated by approvals. Understanding this DAG structure is foundational to the entire design.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When a candidate immediately recognizes the DAG nature of the pipeline and discusses parallel
                    execution, dependency resolution, and critical path optimization, it signals they have operated
                    real build systems at scale, not just configured YAML files.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all stages are equally challenging. We rank them to know where to invest design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build Caching and Reproducibility</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Hermetic builds require isolating all dependencies. Remote caching must handle cache invalidation correctly or you ship broken artifacts. Google spent years building Bazel to solve this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Test Parallelism and Flaky Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Running 50K tests quickly requires intelligent sharding across thousands of workers. Flaky tests erode trust in the entire pipeline. Detecting and quarantining them requires statistical analysis.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DAG Scheduling and Execution</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Executing thousands of concurrent pipeline DAGs with dependency ordering, resource constraints, and failure handling is a distributed scheduling problem akin to Kubernetes itself.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safe Production Deployments</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium-Hard</td>
                        <td>Canary deployments, blue-green, progressive rollouts, and automatic rollback require integration with observability systems and careful state management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Artifact Storage</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Container images can be multi-GB. With 10K builds/day, storage grows rapidly. Deduplication (layer-based for Docker) and garbage collection are necessary.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Webhook Ingestion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood event-driven pattern. Receive webhook, validate, enqueue. The challenge is at-least-once delivery and idempotency, not the ingestion itself.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Build caching and test infrastructure are where 60% of design effort
                  should go. These directly determine developer feedback time, which is the single most important
                  metric for engineering productivity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the architecture. Let us calculate what 10,000 builds per day actually means
                  for infrastructure:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~7 builds per minute sustained, ~35 at peak</strong> -- Each build spawns 10-100 parallel
                    tasks. At peak, the system must schedule 3,500 concurrent tasks. A single-node scheduler cannot
                    handle this; we need distributed task execution.
                  </li>
                  <li>
                    <strong>50K test cases per build, 10 min target</strong> -- Running 50K tests sequentially at 100ms
                    each would take 83 minutes. To hit 10 minutes, we need 500+ parallel test runners per build.
                    This rules out any fixed-pool worker approach.
                  </li>
                  <li>
                    <strong>~2TB of artifacts per day</strong> -- At 200MB average per build artifact across 10K builds.
                    With 30-day retention, that is 60TB of artifact storage. Object storage with deduplication
                    is mandatory.
                  </li>
                  <li>
                    <strong>100+ deployments per day to production</strong> -- Each deployment must be safe, observable,
                    and rollback-capable. Manual approval gates cannot scale; we need automated canary analysis.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Every technology choice follows from a constraint. We use{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for worker orchestration not because
                    it is popular, but because we need elastic scaling from 100 to 3,500 concurrent tasks within minutes.
                    We use <TechTooltip techId="kafka">Kafka</TechTooltip> as the event backbone not because it is trendy,
                    but because we need durable, ordered event processing with replay capability when workers fail.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic CI Server (Jenkins single-node)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Single point of failure. Cannot scale beyond one machine is capacity. Jenkins master becomes a bottleneck at 100+ concurrent builds. Every plugin runs in the same JVM process.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Controller-Worker with Static Pool</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better than monolithic, but a static worker pool wastes resources during low-traffic hours and cannot handle peak bursts. Scaling requires manual intervention.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices with Elastic Workers</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Pipeline events flow through a message queue. Stateless workers scale elastically via Kubernetes. Each pipeline stage (build, test, deploy) is an independent service that scales based on its own load profile.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Validate Bottom-Up
                </h3>
                <p>
                  Our design process follows a structured flow:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Pipeline Architecture',
                      desc: 'Define the DAG execution engine, event bus, and the relationship between pipeline stages. Identify the control plane (scheduling, state) vs. data plane (execution).',
                    },
                    {
                      title: 'Deep-Dive: Build System',
                      desc: 'Design hermetic builds, remote caching with content-addressable storage, and parallel compilation. This is where build times are won or lost.',
                    },
                    {
                      title: 'Deep-Dive: Test Infrastructure',
                      desc: 'Design test sharding, parallel execution, flaky test quarantine, and result aggregation. Test infrastructure is the #1 pain point at scale.',
                    },
                    {
                      title: 'Artifact Management and Container Registry',
                      desc: 'Design immutable artifact storage with deduplication, garbage collection, and promotion across environments.',
                    },
                    {
                      title: 'Deployment Orchestration',
                      desc: 'Design multi-environment rollout with canary analysis, approval gates, and automatic rollback. This is where safety meets velocity.',
                    },
                    {
                      title: 'Validate with Numbers',
                      desc: 'Verify that our Kubernetes cluster can handle 3,500 concurrent pods. Verify that Redis can track state for 10K pipelines. Verify that S3 throughput supports 2TB/day of artifacts.',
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
                    Many candidates describe CI/CD as a simple linear pipeline: build, test, deploy. At scale,
                    it is a distributed DAG execution engine with caching, parallelism, failure recovery, and
                    observability. The linear mental model will not impress an interviewer at Google or Netflix.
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
                  Before designing, we must scope the problem precisely. In an interview, discuss these with
                  the interviewer to align expectations.
                  <strong> The requirements directly determine which components we need and which we can skip.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Trigger pipelines from code pushes, pull requests, merges, and manual triggers</li>
                      <li>Execute build, test, and deploy stages as a DAG with dependency ordering</li>
                      <li>Support parallel test execution with intelligent sharding</li>
                      <li>Cache build artifacts and dependencies for faster subsequent builds</li>
                      <li>Store and version build artifacts and container images</li>
                      <li>Deploy to multiple environments (dev, staging, production) with approval gates</li>
                      <li>Support canary deployments, blue-green deployments, and automatic rollback</li>
                      <li>Provide real-time build logs and status notifications to developers</li>
                      <li>Detect and quarantine flaky tests automatically</li>
                      <li>Track DORA metrics (deployment frequency, lead time, change failure rate, MTTR)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Build feedback within 10 minutes for 95th percentile of builds</li>
                      <li>Support 10,000+ builds per day with burst capacity to 50 concurrent pipelines</li>
                      <li>99.9% pipeline availability (max 8.7 hours downtime per year)</li>
                      <li>Hermetic, reproducible builds (same input always produces same output)</li>
                      <li>Horizontal scalability for all pipeline stages</li>
                      <li>Secure execution (sandboxed builds, secret management, audit logging)</li>
                      <li>Artifact durability (no artifact loss after successful build)</li>
                      <li>Sub-second webhook-to-queue latency for pipeline triggering</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"10-minute feedback loop"</strong> -- This single requirement drives the entire build and test
                    architecture. Without aggressive caching and parallelism, a large monorepo build can take 60+ minutes.
                    The 10-minute target forces us to implement remote caching, incremental builds, and test sharding.
                    <br /><br />
                    <strong>"Hermetic builds"</strong> -- This means builds must not depend on anything outside the
                    declared inputs (no implicit system libraries, no network access during build). This requirement
                    drives us toward containerized build environments and content-addressable caching. Without
                    hermeticity, builds become non-reproducible, and cache hits become unreliable.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    We are designing the CI/CD platform itself -- the internal developer infrastructure. We are
                    not designing a SaaS CI/CD product (like CircleCI or GitHub Actions) which would add multi-tenancy,
                    billing, and marketplace concerns. Our scope is a platform serving 1,000+ engineers at a single
                    large engineering organization.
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
                  Back-of-the-envelope calculations are how we validate that our design is physically feasible.
                  Each number below directly informs a technology choice or sizing decision.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Daily Builds</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">Tests per Build</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">3,500</div>
                    <div className="estimation-card__label">Peak Concurrent Tasks</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">2 TB/day</div>
                    <div className="estimation-card__label">Artifact Volume</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build QPS (sustained)</td>
                        <td>10,000 builds / 86,400s</td>
                        <td><code>~0.12/s (7/min)</code></td>
                        <td>Low QPS per se, but each build spawns 10-100 parallel tasks. The task scheduling rate is 70-700/min.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Build QPS</td>
                        <td>7/min x 5 (peak factor, business hours)</td>
                        <td><code>~35/min</code></td>
                        <td>At peak, 35 builds x 100 tasks = 3,500 concurrent tasks. Kubernetes autoscaler must provision nodes in under 2 minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Test Execution Rate</td>
                        <td>50K tests / 10 min target</td>
                        <td><code>5,000 tests/min</code></td>
                        <td>At 100ms average per test, need 500+ parallel runners. Each runner is a Kubernetes pod with isolated resources.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Artifact Storage</td>
                        <td>10K builds x 200MB avg</td>
                        <td><code>~2 TB/day</code></td>
                        <td>With 30-day retention: 60TB. Docker layer deduplication reduces this by 60-80%. S3 with lifecycle policies is required.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build Log Volume</td>
                        <td>10K builds x 50 tasks x 5MB avg</td>
                        <td><code>~2.5 TB/day</code></td>
                        <td>Logs must be streamed in real-time (WebSocket) and archived for debugging. Elasticsearch for search, S3 for long-term storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Hit Ratio Target</td>
                        <td>Industry benchmark</td>
                        <td><code>80-95%</code></td>
                        <td>With 90% cache hit, only 1,000 builds/day require full compilation. This reduces compute costs by 10x and build time by 5-8x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Deployment Frequency</td>
                        <td>500 services x 0.2 deploys/service/day</td>
                        <td><code>~100 deploys/day</code></td>
                        <td>Need automated canary analysis. Human review of 100 deploys/day is infeasible. Automated rollback within 5 minutes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The Multiplier Effect</strong>
                    CI/CD has a unique scaling characteristic: each build multiplies into hundreds of tasks.
                    10K builds/day sounds modest, but it translates to 500K-1M individual task executions per day.
                    The system must be designed for <strong>task throughput</strong>, not build throughput. This
                    is why <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> is essential -- we need
                    elastic scheduling of ephemeral, isolated workloads at a rate no static infrastructure can match.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PIPELINE ARCHITECTURE & DAG EXECUTION ============ */}
          <section id="pipeline-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Pipeline Architecture and DAG Execution
                </h2>
                <p>
                  The core abstraction of our CI/CD system is the <strong>pipeline DAG</strong>. Every pipeline is
                  defined as a directed acyclic graph of stages, where edges represent dependencies. The DAG execution
                  engine is the heart of the system -- it determines what runs, when, and where.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Definition Model
                </h3>
                <p>
                  Pipelines are defined in a declarative YAML format stored alongside the code. This is critical:
                  the pipeline definition is version-controlled with the code it builds. A change to the build
                  process is reviewed just like any other code change.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# .pipeline/ci.yaml
pipeline:
  name: my-service
  triggers:
    - push: [main, "release/*"]
    - pull_request: [main]

  stages:
    build:
      image: build-hermetic:v3
      cache:
        key: "{{ hashFiles('go.sum', 'Dockerfile') }}"
        paths: [/cache/go-mod, /cache/build]
      steps:
        - run: make build
        - artifact: upload bin/my-service

    unit-tests:
      depends_on: [build]
      parallelism: 10
      image: test-runner:v2
      steps:
        - run: make test-unit SHARD=$SHARD_INDEX TOTAL=$SHARD_COUNT

    integration-tests:
      depends_on: [build]
      parallelism: 5
      image: test-runner:v2
      services: [postgres:15, redis:7]
      steps:
        - run: make test-integration SHARD=$SHARD_INDEX

    security-scan:
      depends_on: [build]
      image: security-scanner:v1
      steps:
        - run: trivy image my-service:$BUILD_SHA

    deploy-staging:
      depends_on: [unit-tests, integration-tests, security-scan]
      environment: staging
      steps:
        - run: deploy --env staging --image my-service:$BUILD_SHA

    deploy-production:
      depends_on: [deploy-staging]
      environment: production
      approval: required
      strategy: canary
      steps:
        - run: deploy --env production --canary --image my-service:$BUILD_SHA`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  DAG Execution Engine
                </h3>
                <p>
                  The execution engine is a distributed state machine that manages pipeline lifecycle. It has three
                  core responsibilities: <strong>dependency resolution</strong> (determine which stages are ready to run),{' '}
                  <strong>task scheduling</strong> (dispatch stages to workers), and <strong>state management</strong>{' '}
                  (track progress and handle failures).
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Responsibility</th>
                        <th>Technology</th>
                        <th>Why This Choice</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Controller</td>
                        <td>Manages pipeline state machine, resolves DAG dependencies, triggers next stages</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> + stateful service</td>
                        <td>Each pipeline state transition is an event. Kafka guarantees ordering per pipeline (partition by pipeline_id). Controller is stateless -- state is reconstructed from the event log.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Scheduler</td>
                        <td>Maps stages to Kubernetes pods, handles resource requests, manages queuing</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> API</td>
                        <td>Kubernetes already solves bin-packing, node affinity, resource limits, and pod lifecycle. We leverage its scheduler instead of building our own.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Store</td>
                        <td>Persists pipeline state, stage results, timing data</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Pipeline state requires ACID transactions (a stage transitioning from "running" to "passed" must be atomic). PostgreSQL handles the 10K pipelines/day write load easily.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot State Cache</td>
                        <td>Caches active pipeline states for fast dashboard reads and status checks</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip></td>
                        <td>The dashboard refreshes every 2 seconds for active builds. Querying PostgreSQL at this rate across 1000 engineers would be excessive. Redis serves as a read-through cache.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stage Lifecycle State Machine
                </h3>
                <p>
                  Every stage in the DAG follows a well-defined state machine. Understanding these transitions is
                  essential for handling failures, retries, and cancellations correctly:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">State Transitions</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`PENDING ──→ WAITING_DEPS ──→ QUEUED ──→ RUNNING ──→ PASSED
                                           │             │          │
                                           │             │          ├──→ FAILED ──→ RETRYING ──→ QUEUED
                                           │             │          │
                                           │             │          └──→ TIMED_OUT
                                           │             │
                                           │             └──→ CANCELLED
                                           │
                                           └──→ SKIPPED (when upstream fails)

Key transitions:
  WAITING_DEPS → QUEUED:  All upstream dependencies completed successfully
  WAITING_DEPS → SKIPPED: An upstream dependency failed (fail-fast behavior)
  RUNNING → FAILED:       Stage exit code != 0 or container OOM-killed
  FAILED → RETRYING:      Retry policy allows re-execution (max_retries > 0)
  RUNNING → TIMED_OUT:    Stage exceeded configured timeout`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Critical Path Optimization</strong>
                    <br />
                    The DAG engine computes the critical path -- the longest chain of dependent stages. If the
                    critical path is build (3 min) then integration-tests (7 min) then deploy-staging (2 min),
                    the minimum pipeline time is 12 minutes regardless of how much we parallelize other stages.
                    Optimizing CI/CD speed means identifying and shortening the critical path. The engine surfaces
                    this metric so teams know exactly where to focus optimization efforts.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ BUILD SYSTEM DESIGN ============ */}
          <section id="build-system">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏗️</span>
                  Build System Design
                </h2>
                <p>
                  The build system transforms source code into deployable artifacts. At scale, three properties
                  are non-negotiable: <strong>hermeticity</strong> (reproducible regardless of environment),{' '}
                  <strong>cacheability</strong> (avoid redundant work), and <strong>parallelism</strong> (exploit
                  multi-core and distributed compute).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Hermetic Build Environment
                </h3>
                <p>
                  A hermetic build depends only on its declared inputs. No implicit dependencies on the host OS,
                  installed tools, or network resources. This is achieved through containerized build environments:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Base images:</strong> Pre-built <TechTooltip techId="docker">Docker</TechTooltip> images
                    containing toolchains (Go 1.22, Node 20, JDK 21). Pinned to exact digests, not tags. A tag
                    like <code>:latest</code> can mutate; a digest like <code>@sha256:abc...</code> is immutable.
                  </li>
                  <li>
                    <strong>Dependency lockfiles:</strong> All external dependencies (go.sum, package-lock.json,
                    Cargo.lock) are checked into version control. The build fetches exactly the declared versions
                    from an internal mirror, never from the public internet.
                  </li>
                  <li>
                    <strong>Network isolation:</strong> Build containers have no outbound network access. All
                    dependencies must be pre-fetched and mounted. This prevents builds from silently depending
                    on external services that could change or become unavailable.
                  </li>
                  <li>
                    <strong>Filesystem sandboxing:</strong> Each build gets a fresh filesystem. No shared state
                    between builds. This eliminates "works on my machine" issues that arise from accumulated
                    state in long-lived build servers.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Remote Build Cache
                </h3>
                <p>
                  The remote cache is the single most impactful optimization in the entire pipeline. It turns a
                  10-minute build into a 30-second cache lookup for builds where only a few files changed.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Cache Layer</th>
                        <th>What It Caches</th>
                        <th>Key Strategy</th>
                        <th>Storage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dependency Cache</td>
                        <td>Downloaded packages (npm, Maven, Go modules)</td>
                        <td>Hash of lockfile (go.sum, package-lock.json)</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> with local SSD fallback</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compilation Cache</td>
                        <td>Object files, intermediate artifacts</td>
                        <td>Content-addressable: hash of (source + compiler + flags)</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> with <TechTooltip techId="redis">Redis</TechTooltip> metadata index</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Docker Layer Cache</td>
                        <td>Docker image layers from previous builds</td>
                        <td>Layer digest (content hash of layer contents)</td>
                        <td>Registry with local buildkit cache</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Test Result Cache</td>
                        <td>Test outcomes for unchanged code paths</td>
                        <td>Hash of (test binary + test data + environment)</td>
                        <td><TechTooltip techId="redis">Redis</TechTooltip> with TTL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Go (Cache Lookup Logic)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// Content-addressable cache lookup for build artifacts
func (c *RemoteCache) Lookup(ctx context.Context, action *BuildAction) (*CacheResult, error) {
    // Compute deterministic cache key from ALL inputs
    key := computeActionKey(action)
    // key = SHA256(source_hash + compiler_version + build_flags + platform)

    // Check local SSD cache first (sub-millisecond)
    if result, ok := c.localCache.Get(key); ok {
        metrics.CacheHit("local")
        return result, nil
    }

    // Check remote Redis index (1-2ms)
    artifactRef, err := c.redisClient.Get(ctx, "cache:"+key).Result()
    if err == nil {
        metrics.CacheHit("remote")
        // Download artifact from S3 to local workspace
        return c.downloadArtifact(ctx, artifactRef)
    }

    // Cache miss - must execute the build action
    metrics.CacheMiss()
    return nil, ErrCacheMiss
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Build Parallelism
                </h3>
                <p>
                  Large projects have internal dependency graphs. A Go monorepo with 200 packages does not need
                  to compile them sequentially. The build system constructs a package-level DAG and compiles
                  independent packages in parallel across multiple CPU cores and, for distributed builds, across
                  multiple machines.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Intra-build parallelism:</strong> Within a single build, compile independent packages
                    concurrently. A 16-core worker can compile 16 packages simultaneously, reducing a 200-package
                    build from 20 minutes (sequential) to 3 minutes.
                  </li>
                  <li>
                    <strong>Distributed builds:</strong> For very large builds (C++ monorepos), split compilation
                    across multiple worker nodes. Each node compiles a subset of targets and uploads results to
                    the shared cache. The final linking step combines all objects.
                  </li>
                  <li>
                    <strong>Incremental builds:</strong> When only 5 of 200 packages changed, rebuild only those
                    5 plus their transitive dependents. The build graph analysis determines the minimal rebuild set.
                    Combined with caching, this typically rebuilds less than 10% of the codebase.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Real-World Impact</strong>
                    Google's build system (Blaze/Bazel) achieves <strong>95%+ cache hit rates</strong> on incremental
                    builds. A full Android build that takes 45 minutes from scratch completes in under 2 minutes
                    with warm caches. This is not a minor optimization -- it is the difference between developers
                    waiting and developers shipping.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TEST INFRASTRUCTURE ============ */}
          <section id="test-infrastructure">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧪</span>
                  Test Infrastructure
                </h2>
                <p>
                  Test infrastructure is the most underestimated component of CI/CD at scale. Running 50,000 tests
                  quickly, reliably, and with meaningful results requires a purpose-built distributed system. Three
                  problems dominate: <strong>parallelism</strong>, <strong>flaky test detection</strong>, and{' '}
                  <strong>test selection</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Test Parallelism and Sharding
                </h3>
                <p>
                  To run 50,000 tests in 10 minutes, we shard the test suite across hundreds of parallel runners.
                  The sharding strategy must balance execution time across shards (no shard should take significantly
                  longer than others) while maintaining test isolation.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Test Type</th>
                        <th>Count</th>
                        <th>Avg Duration</th>
                        <th>Parallelism</th>
                        <th>Wall-Clock Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Unit Tests</td>
                        <td>40,000</td>
                        <td>50ms</td>
                        <td>20 shards</td>
                        <td>~100s (1.7 min)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Integration Tests</td>
                        <td>8,000</td>
                        <td>500ms</td>
                        <td>40 shards</td>
                        <td>~100s (1.7 min)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>E2E Tests</td>
                        <td>2,000</td>
                        <td>5s</td>
                        <td>100 shards</td>
                        <td>~100s (1.7 min)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Intelligent shard balancing:</strong> Naive round-robin sharding (test 1 goes to shard 1,
                  test 2 to shard 2...) results in uneven execution times because tests have wildly different durations.
                  Instead, we use historical timing data to pack tests into shards using a greedy bin-packing algorithm:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Shard Balancing)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`import heapq

def balance_shards(tests: list[Test], num_shards: int) -> list[list[Test]]:
    """
    Greedy bin-packing: assign each test to the shard with the
    least total estimated duration. Uses a min-heap for O(n log k).
    """
    # Initialize shards as (total_duration, shard_index, test_list)
    shards = [(0.0, i, []) for i in range(num_shards)]
    heapq.heapify(shards)

    # Sort tests by estimated duration descending (pack large items first)
    tests_sorted = sorted(tests, key=lambda t: t.estimated_duration, reverse=True)

    for test in tests_sorted:
        duration, idx, test_list = heapq.heappop(shards)
        test_list.append(test)
        heapq.heappush(shards, (duration + test.estimated_duration, idx, test_list))

    return [shard[2] for shard in sorted(shards, key=lambda s: s[1])]

# Result: all shards finish within 5% of each other's duration`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Flaky Test Detection and Quarantine
                </h3>
                <p>
                  Flaky tests -- tests that pass and fail non-deterministically -- are the #1 cause of developer
                  distrust in CI systems. At Google, studies found that approximately <strong>16% of tests exhibit
                  some flakiness</strong> over their lifetime. Without detection and mitigation, engineers start
                  ignoring test failures, which defeats the purpose of CI entirely.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Detection: Statistical Analysis',
                      desc: 'Track pass/fail history for every test across the last 100 runs. A test that fails more than 2% of the time on unchanged code is flagged as potentially flaky. The system re-runs suspected flaky failures 3 times. If it passes on any retry, it is confirmed flaky.',
                    },
                    {
                      title: 'Quarantine: Automatic Isolation',
                      desc: 'Confirmed flaky tests are moved to a "quarantine" pool. They still run, but their results do not block the pipeline. This prevents flaky tests from blocking all development while still collecting data for the owning team to fix them.',
                    },
                    {
                      title: 'Attribution: Owner Notification',
                      desc: 'The system uses git blame and CODEOWNERS to identify the team responsible for each flaky test. A weekly flakiness report is sent to team leads with the cost impact: "Test X has been flaky for 14 days, costing 230 developer-minutes in wasted CI time."',
                    },
                    {
                      title: 'Resolution: Auto-Healing',
                      desc: 'If a quarantined test passes consistently for 7 consecutive days (across 50+ runs), it is automatically promoted back to the critical path. If it remains flaky for 30 days with no fix, it is disabled with a warning to the owning team.',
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
                  Test Selection (Affected Tests Only)
                </h3>
                <p>
                  Running all 50,000 tests on every commit is wasteful when only 3 files changed. Test selection
                  analyzes the code change and determines which tests could possibly be affected:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Dependency graph analysis:</strong> Build a graph of source files to test files.
                    If <code>auth/login.go</code> changed, only tests that transitively depend on the auth
                    package need to run. This typically reduces the test set by 80-90%.
                  </li>
                  <li>
                    <strong>Code coverage mapping:</strong> Use previously collected coverage data to determine
                    which tests actually execute the changed lines. Even more precise than dependency analysis,
                    but requires up-to-date coverage data.
                  </li>
                  <li>
                    <strong>Safety net:</strong> On merge to main, always run the full test suite regardless
                    of selection. This catches any transitive dependencies that the analysis missed. Selection
                    is an optimization for PR builds, not a replacement for comprehensive testing.
                  </li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Test Infrastructure Anti-Patterns</strong>
                    <br />
                    <strong>Shared test databases:</strong> Tests that share a database instance create ordering
                    dependencies and flakiness. Every test shard gets its own ephemeral database (a fresh{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> container).
                    <br /><br />
                    <strong>Time-dependent tests:</strong> Tests that rely on <code>time.Now()</code> fail when
                    CI clocks drift or when daylight saving changes. Inject a clock interface and freeze time in tests.
                    <br /><br />
                    <strong>Order-dependent tests:</strong> If test B only passes after test A runs, both tests
                    are broken. Randomize test execution order within shards to detect these immediately.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ARTIFACT MANAGEMENT ============ */}
          <section id="artifact-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Artifact Management and Container Registry
                </h2>
                <p>
                  Artifacts are the output of the build system: compiled binaries, container images, configuration
                  bundles, and documentation. The artifact management system must store these immutably, deduplicate
                  efficiently, and serve them rapidly to deployment targets.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Artifact Storage Architecture
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Artifact Type</th>
                        <th>Avg Size</th>
                        <th>Daily Volume</th>
                        <th>Storage</th>
                        <th>Retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Container Images</td>
                        <td>500MB (compressed)</td>
                        <td>~5TB (10K builds)</td>
                        <td>Container Registry (backed by <TechTooltip techId="s3">S3</TechTooltip>)</td>
                        <td>90 days (untagged), forever (released)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build Binaries</td>
                        <td>50MB</td>
                        <td>~500GB</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>30 days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Test Reports</td>
                        <td>2MB</td>
                        <td>~20GB</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>90 days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build Logs</td>
                        <td>5MB per pipeline</td>
                        <td>~50GB</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> + <TechTooltip techId="s3">S3</TechTooltip></td>
                        <td>30 days (hot), 1 year (cold)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SBOM / Provenance</td>
                        <td>100KB</td>
                        <td>~1GB</td>
                        <td><TechTooltip techId="postgresql">PostgreSQL</TechTooltip></td>
                        <td>Forever (compliance)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Container Image Deduplication
                </h3>
                <p>
                  Container images use a layered architecture where each layer is content-addressed by its SHA256
                  digest. If 500 microservices share the same Go base image, that base layer is stored once and
                  referenced by all 500 images. In practice, <TechTooltip techId="docker">Docker</TechTooltip> layer
                  deduplication reduces storage by 60-80%.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Layer sharing:</strong> A typical 500MB image consists of a 400MB base layer (OS + runtime)
                    and a 100MB application layer. With 500 services sharing the same base, the base is stored once
                    (400MB) instead of 500 times (200GB). Effective storage: 50GB + 400MB instead of 250GB.
                  </li>
                  <li>
                    <strong>Garbage collection:</strong> A background process runs daily to identify and delete
                    untagged manifests older than the retention period. Uses a mark-and-sweep algorithm: mark all
                    layers referenced by tagged manifests, then sweep (delete) unreferenced layers.
                  </li>
                  <li>
                    <strong>Immutable tags:</strong> Once an image is tagged with a release version (e.g.,
                    <code>v2.3.1</code>), that tag is immutable -- it cannot be overwritten. This guarantees that
                    a deployment referencing <code>v2.3.1</code> always gets the exact same image, even months later.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Artifact Promotion Model
                </h3>
                <p>
                  Artifacts are never rebuilt for different environments. The same image that ran in staging is
                  promoted to production. This is a fundamental principle: <strong>build once, deploy everywhere</strong>.
                  Configuration differences between environments are injected via environment variables and config
                  maps, never baked into the artifact.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Promotion Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Build Output:  my-service@sha256:abc123
                    │
                    ▼
    ┌───────────────────────────────┐
    │  registry.internal/my-service │
    │  Tags:                        │
    │    :build-7842                │  ← Created by CI build
    │    :staging-2024-02-16        │  ← Promoted after tests pass
    │    :production-2024-02-16     │  ← Promoted after staging validation
    │    :v2.3.1                    │  ← Immutable release tag
    │                               │
    │  All tags point to same       │
    │  digest: sha256:abc123        │
    └───────────────────────────────┘

Promotion is a metadata operation (adding a tag), not a data copy.
The image bytes are stored exactly once in S3.`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Supply Chain Security</strong>
                    <br />
                    Every artifact is signed using Sigstore/cosign at build time. The deployment system verifies
                    signatures before allowing any image to run. This prevents supply chain attacks where a
                    malicious actor pushes a compromised image to the registry. Combined with SBOM (Software
                    Bill of Materials) generation, we can trace every binary back to its exact source commit
                    and dependency tree.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEPLOYMENT ORCHESTRATION ============ */}
          <section id="deployment-orchestration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🚀</span>
                  Deployment Orchestration
                </h2>
                <p>
                  Deployment orchestration is where CI (continuous integration) meets CD (continuous delivery).
                  The deployment system must balance two competing goals: <strong>velocity</strong> (ship fast)
                  and <strong>safety</strong> (do not break production). We achieve both through progressive
                  delivery with automated analysis at each stage.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Environment Topology
                </h3>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Environment</th>
                        <th>Purpose</th>
                        <th>Deploy Trigger</th>
                        <th>Traffic</th>
                        <th>Rollback Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dev</td>
                        <td>Developer testing, feature branches</td>
                        <td>Automatic on push</td>
                        <td>Synthetic only</td>
                        <td>Not applicable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Staging</td>
                        <td>Pre-production validation, integration testing</td>
                        <td>Automatic on merge to main</td>
                        <td>Internal dogfooding + synthetic</td>
                        <td>Less than 1 minute</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary</td>
                        <td>Production traffic with limited blast radius</td>
                        <td>Automatic after staging soak (1 hour)</td>
                        <td>5% of production traffic</td>
                        <td>Less than 30 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Production</td>
                        <td>Full production rollout</td>
                        <td>Automatic after canary analysis passes</td>
                        <td>100% of traffic</td>
                        <td>Less than 2 minutes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Canary Deployment Strategy
                </h3>
                <p>
                  Canary deployment routes a small percentage of production traffic to the new version while
                  monitoring key metrics. The <TechTooltip techId="argo-cd">Argo CD</TechTooltip> rollout
                  controller manages the progressive traffic shift:
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">YAML (Argo Rollout)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: my-service
spec:
  strategy:
    canary:
      steps:
        - setWeight: 5          # 5% traffic to canary
        - pause: { duration: 5m }
        - analysis:             # Automated canary analysis
            templates:
              - templateName: success-rate
              - templateName: latency-p99
              - templateName: error-rate
        - setWeight: 25         # Promote to 25% if analysis passes
        - pause: { duration: 10m }
        - analysis:
            templates:
              - templateName: success-rate
              - templateName: latency-p99
        - setWeight: 50
        - pause: { duration: 10m }
        - setWeight: 100        # Full rollout

      # Automatic rollback if ANY analysis fails
      rollbackWindow:
        revisions: 3

      analysis:
        successCondition: "result.successRate >= 99.9"
        failureCondition: "result.p99Latency > 500 || result.errorRate > 0.1"`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automated Canary Analysis
                </h3>
                <p>
                  The canary analysis system compares metrics between the canary (new version) and the baseline
                  (current production version) over the analysis window. It uses{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> as the metrics source and
                  performs statistical tests to determine if the canary is healthy:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Success rate comparison:</strong> Canary success rate must be within 0.1% of baseline.
                    A Mann-Whitney U test determines if the difference is statistically significant or just noise.
                  </li>
                  <li>
                    <strong>Latency comparison:</strong> P50, P90, and P99 latency must not regress by more than
                    10% compared to baseline. Latency is compared using the Kolmogorov-Smirnov test which
                    detects distribution shifts, not just mean changes.
                  </li>
                  <li>
                    <strong>Error rate:</strong> New error types (HTTP 5xx codes not seen in baseline) trigger
                    immediate rollback regardless of rate. Known error types must not increase beyond the baseline.
                  </li>
                  <li>
                    <strong>Custom business metrics:</strong> Teams can define custom metrics (e.g., "checkout
                    conversion rate" for the payments service). These are compared alongside infrastructure metrics.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Rollback Mechanisms
                </h3>
                <p>
                  Three rollback strategies, each for different failure scenarios:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>When Used</th>
                        <th>Mechanism</th>
                        <th>Time to Recover</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Canary Abort</td>
                        <td>Canary analysis fails during progressive rollout</td>
                        <td>Shift 100% traffic back to stable version. Canary pods terminated.</td>
                        <td>Less than 30 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Version Rollback</td>
                        <td>Issue detected after full rollout (within rollback window)</td>
                        <td>Redeploy previous known-good image version. No rebuild needed -- artifact already exists in registry.</td>
                        <td>Less than 2 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Flag Disable</td>
                        <td>Issue isolated to a specific feature, not the deployment</td>
                        <td>Toggle feature flag via <TechTooltip techId="consul">Consul</TechTooltip> KV store. No deployment needed. Takes effect in seconds.</td>
                        <td>Less than 10 seconds</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>DORA Metrics: Measuring What Matters</strong>
                    <br />
                    The deployment orchestration system tracks the four DORA metrics that correlate with
                    engineering team performance:
                    <br /><br />
                    <strong>1. Deployment Frequency:</strong> Target: multiple times per day per service.
                    Measured by counting production deployments per service per week.
                    <br />
                    <strong>2. Lead Time for Changes:</strong> Target: under 1 hour from commit to production.
                    Measured from merge timestamp to production deployment timestamp.
                    <br />
                    <strong>3. Change Failure Rate:</strong> Target: under 5%. Measured as the percentage
                    of deployments that trigger a rollback within 24 hours.
                    <br />
                    <strong>4. Mean Time to Recovery (MTTR):</strong> Target: under 10 minutes. Measured
                    from incident detection to rollback completion.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DEVELOPER EXPERIENCE ============ */}
          <section id="developer-experience">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👩‍💻</span>
                  Developer Experience and Feedback Loops
                </h2>
                <p>
                  The best CI/CD architecture is useless if developers do not trust it, cannot understand it,
                  or have to wait too long for feedback. Developer experience is not a nice-to-have -- it is a
                  first-class design constraint. Every minute a developer waits for CI is a minute of lost
                  productivity multiplied across 1,000 engineers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Real-Time Build Notifications
                </h3>
                <p>
                  Developers should never have to poll for build status. The notification service pushes updates
                  through multiple channels:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>GitHub/GitLab commit status:</strong> Every pipeline stage updates the commit status
                    in real time. Developers see green checkmarks or red X marks directly in the PR without
                    leaving their code review tool.
                  </li>
                  <li>
                    <strong>Slack/Teams integration:</strong> Build failures notify the PR author and reviewers
                    in the team channel. The notification includes the failing stage, a link to logs, and the
                    specific error message -- not just "build failed."
                  </li>
                  <li>
                    <strong>WebSocket live dashboard:</strong> A real-time dashboard shows active pipelines with
                    per-stage progress bars, streaming logs, and estimated time remaining. Uses WebSocket
                    connections backed by <TechTooltip techId="redis">Redis</TechTooltip> Pub/Sub for fan-out
                    to multiple dashboard instances.
                  </li>
                  <li>
                    <strong>IDE integration:</strong> Plugins for VS Code and JetBrains IDEs show CI status
                    in the editor gutter. A red squiggle appears on the line that caused a test failure, with
                    a one-click link to the full log output.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Build Insights Dashboard
                </h3>
                <p>
                  The insights dashboard provides engineering leadership with data-driven visibility into
                  CI/CD health. It is powered by <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards
                  querying <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics and{' '}
                  <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> logs:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Measures</th>
                        <th>Target</th>
                        <th>Alert Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P50 Build Time</td>
                        <td>Median time from trigger to completion</td>
                        <td>Under 5 minutes</td>
                        <td>Greater than 8 minutes for 1 hour</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>P95 Build Time</td>
                        <td>95th percentile build duration</td>
                        <td>Under 10 minutes</td>
                        <td>Greater than 15 minutes for 30 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Build Success Rate</td>
                        <td>Percentage of builds that pass (excluding infra failures)</td>
                        <td>Greater than 85%</td>
                        <td>Below 70% for 1 hour</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Hit Rate</td>
                        <td>Percentage of build actions served from cache</td>
                        <td>Greater than 85%</td>
                        <td>Below 70% (possible cache corruption)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flaky Test Rate</td>
                        <td>Percentage of test failures attributed to flakiness</td>
                        <td>Below 5%</td>
                        <td>Above 10% (systemic issue)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Queue Wait Time</td>
                        <td>Time a pipeline spends waiting for available workers</td>
                        <td>Under 30 seconds</td>
                        <td>Greater than 2 minutes (need more workers)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Infrastructure Failure Rate</td>
                        <td>Build failures caused by CI infra, not code</td>
                        <td>Below 1%</td>
                        <td>Above 3% (infra issue)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Self-Service Pipeline Configuration
                </h3>
                <p>
                  Developers should be able to onboard new services to CI/CD without filing tickets or waiting
                  for a platform team. The system provides:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Pipeline templates:</strong> Pre-built templates for common service types (Go
                    microservice, React frontend, Python ML pipeline). A new service is onboarded by adding
                    a single YAML file that references a template and overrides only what is different.
                  </li>
                  <li>
                    <strong>Pipeline-as-code validation:</strong> A CI linter runs on every change to pipeline
                    configuration files. It catches syntax errors, references to non-existent images, and
                    security policy violations before the pipeline ever runs.
                  </li>
                  <li>
                    <strong>Dry-run mode:</strong> Developers can run <code>cictl dry-run</code> locally to
                    see exactly what the pipeline would do without actually executing it. This includes DAG
                    visualization, estimated timing, and resource requirements.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The 10-Minute Rule</strong>
                    Research from Google and Microsoft shows that developer productivity drops sharply when
                    CI feedback takes longer than 10 minutes. Below 10 minutes, developers stay in flow and
                    wait for results. Above 10 minutes, they context-switch to other work, and the cost of
                    returning to the original task adds 15-20 minutes of cognitive overhead. The entire
                    build system design -- caching, parallelism, test selection -- exists to stay under this
                    10-minute threshold.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ARCHITECTURE DIAGRAM ============ */}
          <section id="architecture-diagram">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  High-Level Architecture Diagram
                </h2>
                <p>
                  The following diagram shows how all components connect. Data flows left-to-right from code push
                  to production deployment. The caching layer and notification service are cross-cutting concerns
                  that interact with multiple stages.
                </p>

                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1200 720" style={{ width: '100%', minWidth: 900, height: 'auto', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(56, 189, 248, 0.1)' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="cicd-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(56, 189, 248, 0.04)" strokeWidth="1" />
                      </pattern>
                      <marker id="cicd-arrow" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#38bdf8" />
                      </marker>
                      <linearGradient id="cicd-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="cicd-grad-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="cicd-grad-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="cicd-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#d97706" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="cicd-grad-rose" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#e11d48" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <rect width="1200" height="720" fill="url(#cicd-grid)" />

                    {/* Title */}
                    <text x="600" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="18" fontWeight="700" fontFamily="system-ui">CI/CD Pipeline Architecture at Scale</text>

                    {/* === Row 1: Code Push and Webhook === */}
                    {/* Code Push */}
                    <rect x="30" y="60" width="130" height="60" rx="10" fill="url(#cicd-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="95" y="85" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Code Push</text>
                    <text x="95" y="102" textAnchor="middle" fill="#64748b" fontSize="9">git push / PR</text>

                    {/* Arrow: Code Push -> Webhook */}
                    <line x1="160" y1="90" x2="200" y2="90" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Webhook Receiver */}
                    <rect x="205" y="60" width="130" height="60" rx="10" fill="url(#cicd-grad-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="270" y="85" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Webhook Receiver</text>
                    <text x="270" y="102" textAnchor="middle" fill="#64748b" fontSize="9">Validate + Dedup</text>

                    {/* Arrow: Webhook -> Queue */}
                    <line x1="335" y1="90" x2="375" y2="90" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Event Queue (Kafka) */}
                    <rect x="380" y="60" width="140" height="60" rx="10" fill="url(#cicd-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="450" y="82" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Event Queue</text>
                    <text x="450" y="98" textAnchor="middle" fill="#64748b" fontSize="9">Kafka - Ordered</text>
                    <text x="450" y="112" textAnchor="middle" fill="#64748b" fontSize="9">per pipeline</text>

                    {/* Arrow: Queue -> Pipeline Controller */}
                    <line x1="520" y1="90" x2="560" y2="90" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Pipeline Controller */}
                    <rect x="565" y="55" width="160" height="70" rx="10" fill="url(#cicd-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="645" y="78" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Pipeline Controller</text>
                    <text x="645" y="94" textAnchor="middle" fill="#64748b" fontSize="9">DAG Resolution</text>
                    <text x="645" y="108" textAnchor="middle" fill="#64748b" fontSize="9">State Machine</text>

                    {/* === Row 2: Build Workers and Test Runners === */}
                    {/* Arrow: Controller -> Build Workers */}
                    <line x1="645" y1="125" x2="645" y2="165" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Build Workers */}
                    <rect x="100" y="170" width="160" height="70" rx="10" fill="url(#cicd-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="180" y="193" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Build Workers</text>
                    <text x="180" y="209" textAnchor="middle" fill="#64748b" fontSize="9">Hermetic Containers</text>
                    <text x="180" y="223" textAnchor="middle" fill="#64748b" fontSize="9">K8s Pods (elastic)</text>

                    {/* Test Runners */}
                    <rect x="380" y="170" width="160" height="70" rx="10" fill="url(#cicd-grad-amber)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="460" y="193" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Test Runners</text>
                    <text x="460" y="209" textAnchor="middle" fill="#64748b" fontSize="9">Sharded Execution</text>
                    <text x="460" y="223" textAnchor="middle" fill="#64748b" fontSize="9">500+ parallel pods</text>

                    {/* Security Scanner */}
                    <rect x="570" y="170" width="150" height="70" rx="10" fill="url(#cicd-grad-rose)" stroke="#f43f5e" strokeWidth="1.5" />
                    <text x="645" y="193" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="600">Security Scanner</text>
                    <text x="645" y="209" textAnchor="middle" fill="#64748b" fontSize="9">SAST / DAST / SCA</text>
                    <text x="645" y="223" textAnchor="middle" fill="#64748b" fontSize="9">Vulnerability checks</text>

                    {/* Arrows from Controller to workers */}
                    <line x1="600" y1="125" x2="180" y2="170" stroke="#38bdf8" strokeWidth="1" strokeDasharray="5,3" opacity="0.6" />
                    <line x1="630" y1="125" x2="460" y2="170" stroke="#38bdf8" strokeWidth="1" strokeDasharray="5,3" opacity="0.6" />

                    {/* === Row 3: Artifact Store === */}
                    {/* Arrow: Build Workers -> Artifact Store */}
                    <line x1="180" y1="240" x2="180" y2="300" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />
                    <line x1="460" y1="240" x2="400" y2="300" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Artifact Store */}
                    <rect x="80" y="300" width="400" height="70" rx="10" fill="url(#cicd-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="280" y="325" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Artifact Store</text>
                    <text x="170" y="345" textAnchor="middle" fill="#64748b" fontSize="9">Container Registry</text>
                    <text x="290" y="345" textAnchor="middle" fill="#64748b" fontSize="9">Binary Store (S3)</text>
                    <text x="400" y="345" textAnchor="middle" fill="#64748b" fontSize="9">SBOM + Signatures</text>

                    {/* Arrow: Artifact Store -> Deploy Controller */}
                    <line x1="480" y1="335" x2="560" y2="335" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Deploy Controller */}
                    <rect x="565" y="300" width="170" height="70" rx="10" fill="url(#cicd-grad-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="650" y="325" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">Deploy Controller</text>
                    <text x="650" y="341" textAnchor="middle" fill="#64748b" fontSize="9">Argo CD + Rollouts</text>
                    <text x="650" y="355" textAnchor="middle" fill="#64748b" fontSize="9">Canary Analysis</text>

                    {/* === Row 4: Environments === */}
                    {/* Arrow: Deploy Controller -> Environments */}
                    <line x1="650" y1="370" x2="650" y2="410" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Dev Environment */}
                    <rect x="80" y="420" width="130" height="55" rx="8" fill="url(#cicd-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="145" y="443" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Dev</text>
                    <text x="145" y="460" textAnchor="middle" fill="#64748b" fontSize="9">Auto-deploy</text>

                    {/* Staging Environment */}
                    <rect x="240" y="420" width="130" height="55" rx="8" fill="url(#cicd-grad-amber)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="305" y="443" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Staging</text>
                    <text x="305" y="460" textAnchor="middle" fill="#64748b" fontSize="9">Integration tests</text>

                    {/* Canary Environment */}
                    <rect x="400" y="420" width="130" height="55" rx="8" fill="url(#cicd-grad-purple)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="465" y="443" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Canary (5%)</text>
                    <text x="465" y="460" textAnchor="middle" fill="#64748b" fontSize="9">Metric analysis</text>

                    {/* Production Environment */}
                    <rect x="560" y="420" width="150" height="55" rx="8" fill="url(#cicd-grad-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="635" y="443" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">Production</text>
                    <text x="635" y="460" textAnchor="middle" fill="#64748b" fontSize="9">100% traffic</text>

                    {/* Arrows between environments */}
                    <line x1="210" y1="447" x2="240" y2="447" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#cicd-arrow)" opacity="0.7" />
                    <line x1="370" y1="447" x2="400" y2="447" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#cicd-arrow)" opacity="0.7" />
                    <line x1="530" y1="447" x2="560" y2="447" stroke="#38bdf8" strokeWidth="1" markerEnd="url(#cicd-arrow)" opacity="0.7" />

                    {/* Deploy Controller arrows to envs */}
                    <line x1="600" y1="370" x2="145" y2="420" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,3" opacity="0.4" />
                    <line x1="620" y1="370" x2="305" y2="420" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,3" opacity="0.4" />
                    <line x1="640" y1="370" x2="465" y2="420" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,3" opacity="0.4" />
                    <line x1="660" y1="370" x2="635" y2="420" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4,3" opacity="0.4" />

                    {/* === Cross-cutting: Caching Layer === */}
                    <rect x="810" y="140" width="170" height="130" rx="12" fill="rgba(239, 68, 68, 0.05)" stroke="#ef4444" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="895" y="165" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">Caching Layer</text>
                    <text x="895" y="185" textAnchor="middle" fill="#64748b" fontSize="9">Redis (hot state)</text>
                    <text x="895" y="200" textAnchor="middle" fill="#64748b" fontSize="9">S3 (build cache)</text>
                    <text x="895" y="215" textAnchor="middle" fill="#64748b" fontSize="9">Docker layer cache</text>
                    <text x="895" y="230" textAnchor="middle" fill="#64748b" fontSize="9">Test result cache</text>
                    <text x="895" y="250" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="600">90%+ hit rate target</text>

                    {/* Arrows to caching layer */}
                    <line x1="260" y1="205" x2="810" y2="185" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                    <line x1="540" y1="205" x2="810" y2="200" stroke="#ef4444" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />

                    {/* === Cross-cutting: Notification Service === */}
                    <rect x="810" y="310" width="170" height="110" rx="12" fill="rgba(56, 189, 248, 0.05)" stroke="#38bdf8" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="895" y="335" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Notification Service</text>
                    <text x="895" y="355" textAnchor="middle" fill="#64748b" fontSize="9">GitHub Status API</text>
                    <text x="895" y="370" textAnchor="middle" fill="#64748b" fontSize="9">Slack / Teams</text>
                    <text x="895" y="385" textAnchor="middle" fill="#64748b" fontSize="9">WebSocket (dashboard)</text>
                    <text x="895" y="400" textAnchor="middle" fill="#64748b" fontSize="9">IDE plugins</text>

                    {/* Arrows to notification service */}
                    <line x1="725" y1="90" x2="810" y2="340" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />
                    <line x1="735" y1="335" x2="810" y2="350" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />

                    {/* === Cross-cutting: Observability === */}
                    <rect x="810" y="460" width="170" height="100" rx="12" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="895" y="485" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Observability</text>
                    <text x="895" y="505" textAnchor="middle" fill="#64748b" fontSize="9">Prometheus (metrics)</text>
                    <text x="895" y="520" textAnchor="middle" fill="#64748b" fontSize="9">Grafana (dashboards)</text>
                    <text x="895" y="535" textAnchor="middle" fill="#64748b" fontSize="9">Elasticsearch (logs)</text>
                    <text x="895" y="550" textAnchor="middle" fill="#64748b" fontSize="9">DORA metrics</text>

                    {/* Arrow from production to observability */}
                    <line x1="710" y1="460" x2="810" y2="490" stroke="#10b981" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />

                    {/* === State Store (PostgreSQL) === */}
                    <rect x="810" y="60" width="170" height="55" rx="10" fill="url(#cicd-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="895" y="82" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">State Store</text>
                    <text x="895" y="100" textAnchor="middle" fill="#64748b" fontSize="9">PostgreSQL (pipeline state)</text>

                    {/* Arrow: Controller -> State Store */}
                    <line x1="725" y1="80" x2="810" y2="85" stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />

                    {/* Legend */}
                    <rect x="30" y="520" width="730" height="90" rx="10" fill="rgba(15, 23, 42, 0.8)" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />
                    <text x="50" y="545" fill="#94a3b8" fontSize="11" fontWeight="600">LEGEND:</text>
                    <rect x="50" y="555" width="14" height="14" rx="3" fill="url(#cicd-grad-blue)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="70" y="566" fill="#94a3b8" fontSize="10">Ingestion / State</text>
                    <rect x="180" y="555" width="14" height="14" rx="3" fill="url(#cicd-grad-amber)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="200" y="566" fill="#94a3b8" fontSize="10">Execution Workers</text>
                    <rect x="330" y="555" width="14" height="14" rx="3" fill="url(#cicd-grad-green)" stroke="#10b981" strokeWidth="1" />
                    <text x="350" y="566" fill="#94a3b8" fontSize="10">Storage / Delivery</text>
                    <rect x="480" y="555" width="14" height="14" rx="3" fill="url(#cicd-grad-purple)" stroke="#8b5cf6" strokeWidth="1" />
                    <text x="500" y="566" fill="#94a3b8" fontSize="10">Orchestration</text>
                    <line x1="620" y1="562" x2="650" y2="562" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#cicd-arrow)" />
                    <text x="656" y="566" fill="#94a3b8" fontSize="10">Data flow</text>

                    <text x="50" y="595" fill="#64748b" fontSize="9">Flow: Code Push → Webhook → Kafka → Pipeline Controller → Build/Test Workers → Artifact Store → Deploy Controller → Environments</text>
                    <text x="50" y="605" fill="#64748b" fontSize="9">Cross-cutting: Caching (90%+ hit rate), Notifications (real-time), Observability (DORA metrics)</text>
                  </svg>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Control Plane vs. Data Plane</strong>
                    <br />
                    Notice the separation between the <strong>control plane</strong> (Pipeline Controller, Deploy
                    Controller, State Store) and the <strong>data plane</strong> (Build Workers, Test Runners,
                    Artifact Store). The control plane is small, stateful, and highly available. The data plane
                    is large, stateless, and elastically scalable. This separation means we can scale build capacity
                    from 100 to 3,500 workers without touching the control plane, and we can upgrade the controller
                    without disrupting running builds.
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
                  A senior engineer anticipates failure modes. Here are the most likely bottlenecks in a CI/CD
                  system at scale and the strategies to address each one. Interviewers will ask: "What breaks
                  first when 500 developers push code at 9 AM on Monday?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Worker Starvation at Peak</td>
                        <td>Monday 9 AM: 500 developers push code simultaneously. 35 pipelines x 100 tasks = 3,500 pod requests in 5 minutes.</td>
                        <td><TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster autoscaler with pre-provisioned node pool. Keep 20% buffer capacity warm. Use spot/preemptible instances for non-critical tasks with fallback to on-demand.</td>
                        <td>Builds queue for 10+ minutes. Developer feedback loop breaks. Engineers stop trusting CI and push directly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Stampede</td>
                        <td>A base library update invalidates cached builds for 200 dependent services. All 200 services rebuild simultaneously, each computing the same base artifact.</td>
                        <td>Cache warming: detect high-impact dependency changes and pre-build the shared cache entry before triggering dependent builds. Use a distributed lock to ensure only one worker computes a given cache key.</td>
                        <td>200 redundant builds of the same artifact. Build queue backs up. Compute costs spike 10x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Flaky Test Cascades</td>
                        <td>A flaky integration test starts failing 50% of the time. Half of all pipelines now fail, triggering retries and developer investigations.</td>
                        <td>Automatic flaky detection quarantines the test within 1 hour. Pipeline retries are limited to 2 per stage. Flaky test results are marked as non-blocking in the UI.</td>
                        <td>50% of pipelines show false failures. Developer trust in CI collapses. Teams disable tests to get builds passing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Artifact Registry Throughput</td>
                        <td>100 builds finishing simultaneously, each pushing a 500MB container image. Total: 50GB of concurrent uploads to the registry.</td>
                        <td>Docker layer deduplication (shared base layers uploaded once). Registry backed by <TechTooltip techId="s3">S3</TechTooltip> with multi-part upload. Rate limiting per pipeline to prevent noisy neighbors.</td>
                        <td>Registry timeouts cause build failures at the packaging stage. Successful builds are lost because artifacts could not be stored.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Pipeline Controller consumers cannot process events fast enough during traffic spikes. Event queue depth grows.</td>
                        <td>Auto-scale consumer instances based on lag metric. Partition <TechTooltip techId="kafka">Kafka</TechTooltip> topics by pipeline_id for parallelism. Use a priority queue for merge-to-main builds (higher priority than PR builds).</td>
                        <td>Pipeline start is delayed by minutes. Developers see their push acknowledged but no pipeline starts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Store Contention</td>
                        <td>3,500 concurrent tasks writing status updates to <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>. Connection pool exhaustion.</td>
                        <td>Batch status updates (aggregate 100ms of updates into one write). Use PgBouncer for connection pooling. Write to <TechTooltip techId="redis">Redis</TechTooltip> first (hot path), then async flush to PostgreSQL (durable path).</td>
                        <td>Dashboard shows stale state. Pipeline controller makes incorrect scheduling decisions based on outdated state.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the Monday-morning thundering herd problem demonstrates you have operated
                    CI/CD at scale. Say: "The biggest risk is Monday 9 AM when 500 engineers push simultaneously.
                    Here is how I handle the burst..." This immediately signals production experience.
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
                  Every architectural decision in CI/CD involves trade-offs. The mark of a senior engineer is
                  not making the "right" choice but being able to <strong>articulate what you are giving up and
                  why the trade-off is worth it</strong> given the specific constraints.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hermetic builds in containers</td>
                        <td>100% reproducibility. Same build on any machine, any time. Cache hits are always correct.</td>
                        <td>Build startup overhead (2-5s for container pull). Higher complexity. Cannot use host-level caching tricks.</td>
                        <td>Non-hermetic builds produce "works on my machine" failures. At 10K builds/day, even 0.1% non-reproducibility means 10 phantom failures daily, each costing 30+ minutes to debug.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Ephemeral workers (no persistent build servers)</td>
                        <td>Perfect isolation between builds. No state leaks. No "the build server has a weird configuration" issues.</td>
                        <td>Cold-start penalty for each build. No local filesystem cache across builds (must use remote cache).</td>
                        <td>Persistent build servers accumulate state (old temp files, corrupted caches, OS updates). Debugging why "build 7,842 failed on server-03 but passes on server-07" wastes more time than the cold-start penalty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Test selection (run affected tests only) for PRs</td>
                        <td>80-90% reduction in test execution per PR build. 10-minute feedback instead of 45 minutes.</td>
                        <td>Risk of missing failures from transitive dependencies not captured by the dependency graph.</td>
                        <td>Full test suite runs on merge to main as a safety net. The risk of missing a failure on a PR is low (graph analysis is highly accurate) and the cost is caught within hours, not days. The productivity gain of 80% fewer tests per PR far outweighs the rare miss.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka for event bus (not direct RPC)</td>
                        <td>Decoupled services. Durable event log. Replay capability. Built-in backpressure.</td>
                        <td>Added latency (5-50ms per hop). Operational complexity of managing Kafka. Eventual consistency between services.</td>
                        <td>If the notification service is down, direct RPC would lose notifications. With Kafka, events are retained for 7 days. When the service recovers, it processes all missed events. Durability is more important than 50ms latency for pipeline events.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Automated canary analysis (not manual approval for prod)</td>
                        <td>100 deploys/day without human bottleneck. Consistent analysis criteria. Faster MTTR through auto-rollback.</td>
                        <td>Risk of automated analysis missing subtle regressions (e.g., slow memory leak visible only after hours).</td>
                        <td>Manual approval of 100 deploys/day means one approver reviewing a deploy every 5 minutes during business hours. Quality degrades due to fatigue. Automated analysis is consistent, tireless, and can evaluate 50+ metrics simultaneously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GitOps with <TechTooltip techId="argo-cd">Argo CD</TechTooltip> (not imperative deploy scripts)</td>
                        <td>Git as single source of truth. Audit trail. Easy rollback (git revert). Drift detection.</td>
                        <td>All config must be in Git (no ad-hoc kubectl commands). Slower for emergency changes. Learning curve for teams used to imperative deployments.</td>
                        <td>Imperative deploy scripts have no audit trail. "Who deployed what when?" becomes unanswerable. With GitOps, every production state change is a git commit with author, timestamp, reviewer, and diff. Compliance teams require this at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot instances for build workers</td>
                        <td>60-80% cost savings on compute. At 3,500 concurrent tasks, this saves millions annually.</td>
                        <td>Spot instances can be preempted with 2-minute warning. Build must be preemption-tolerant.</td>
                        <td>With hermetic builds and remote caching, a preempted build simply restarts on another node and restores from cache. The 2-minute restart cost is far less than paying 3x for on-demand instances. Non-interruptible workloads (production deploys) use on-demand.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Speed vs. Safety Spectrum</strong>
                    <br />
                    CI/CD design exists on a spectrum between maximum speed (deploy on every commit with no checks)
                    and maximum safety (week-long release trains with manual QA). Neither extreme is correct.
                    Our design sits at the "safe velocity" point: every commit is a production candidate, but
                    it must pass automated tests, security scans, and canary analysis before reaching 100% of users.
                    <br /><br />
                    The key insight is that speed and safety are not always in tension. Automated testing is both
                    faster (no manual QA wait) and safer (consistent, no human oversight errors) than manual processes.
                    The initial investment in automation is high, but the marginal cost of each deployment approaches zero.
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
                  <li><span>1.</span>"Accelerate: The Science of Lean Software and DevOps" by Nicole Forsgren, Jez Humble, Gene Kim -- Definitive research on DORA metrics and engineering performance</li>
                  <li><span>2.</span>"Continuous Delivery" by Jez Humble and David Farley -- The foundational text on deployment pipelines</li>
                  <li><span>3.</span>"Build Systems at Google-Scale" (Bazel blog) -- How Google achieved hermetic, reproducible builds across billions of lines of code</li>
                  <li><span>4.</span>"Testing at Scale at Google" -- Chapter 11 of "Software Engineering at Google" on test infrastructure, flaky test management, and test selection</li>
                  <li><span>5.</span>"Full Velocity Development at Netflix" -- How Netflix deploys hundreds of times per day with confidence</li>
                  <li><span>6.</span>"GitHub Actions: Large-Scale CI/CD" -- Architecture of GitHub is CI/CD execution platform serving millions of workflows</li>
                  <li><span>7.</span>"Argo CD and GitOps" -- Progressive delivery and declarative deployment at scale</li>
                  <li><span>8.</span>"Designing Data-Intensive Applications" by Martin Kleppmann -- Chapters on distributed systems fundamentals applicable to CI/CD orchestration</li>
                  <li><span>9.</span>"The Phoenix Project" by Gene Kim -- Understanding DevOps culture and the flow of work through delivery pipelines</li>
                  <li><span>10.</span>"Site Reliability Engineering" by Google -- Chapters on release engineering, canary analysis, and safe deployments</li>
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
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'argo-cd', name: 'Argo CD', icon: '🔄' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'terraform', name: 'Terraform', icon: '🏗️' },
                    { id: 'consul', name: 'Consul', icon: '🔧' },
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

export default CICDPipeline;
