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
  { id: 'dag-definition', label: 'DAG Definition & Configuration' },
  { id: 'scheduling-engine', label: 'Task Scheduling & Execution' },
  { id: 'resource-management', label: 'Resource Management & Autoscaling' },
  { id: 'retry-failure', label: 'Retry, Failure & Idempotency' },
  { id: 'data-lineage', label: 'Data Lineage & Provenance' },
  { id: 'monitoring-sla', label: 'Monitoring, Alerting & SLAs' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AIWorkflowOrchestrator() {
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
            <h1 className="problem-detail__title">Design an AI Workflow Orchestrator</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">Problem #77</span>
              <span className="problem-detail__meta-item">50 min read</span>
              <span className="problem-detail__meta-item">Airbnb, Netflix, Spotify, Google, Prefect</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Distributed Systems</span>
              <span className="tag tag--scalability">Architecture</span>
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
                    <span className="summary-box__item-value">Design a scalable workflow orchestrator for AI/ML pipelines with DAG-based task execution</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10K+ concurrent DAGs, 100s of tasks per DAG, sub-second scheduling latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">DAG scheduling, GPU/CPU resource allocation, failure recovery, data lineage tracking</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kubernetes, Kafka, PostgreSQL, Redis, S3, gRPC, Prometheus</span>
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
                  An AI Workflow Orchestrator is the backbone of any production ML platform. It manages the
                  end-to-end lifecycle of machine learning pipelines: from data ingestion and feature engineering,
                  through model training and evaluation, to deployment and monitoring. Companies like Airbnb,
                  Netflix, Spotify, and Google each run tens of thousands of these workflows daily.
                </p>
                <p>
                  At its core, the orchestrator models workflows as <strong>Directed Acyclic Graphs (DAGs)</strong>,
                  where each node represents a task (e.g., data extraction, model training, evaluation) and
                  edges represent dependencies between tasks. The system must schedule tasks respecting these
                  dependencies, allocate heterogeneous compute resources (CPUs for ETL, GPUs for training),
                  handle failures gracefully, and provide full observability into pipeline execution.
                </p>
                <p>
                  Unlike simple job schedulers (cron), an AI workflow orchestrator must handle <strong>dynamic
                  DAGs</strong> (where the graph structure is determined at runtime), <strong>heterogeneous
                  resources</strong> (GPU vs CPU, spot vs on-demand), <strong>data lineage</strong> (tracking
                  which data produced which model), and <strong>SLA management</strong> (ensuring critical
                  pipelines complete on time). This makes it one of the most architecturally demanding systems
                  in the ML engineering domain.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests your ability to design for complex dependency management, heterogeneous
                    resource scheduling, and fault tolerance. Start by clarifying whether the interviewer wants
                    a general-purpose orchestrator (like Airflow or Prefect) or one specialized for ML (like
                    Kubeflow Pipelines or Metaflow). The scope determines whether you emphasize DAG flexibility
                    or ML-specific features like experiment tracking.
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
                  system actually do?</strong> Strip away the product name and reduce it to fundamental
                  operations. An AI workflow orchestrator, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Define:</strong> Users author workflow DAGs as code or configuration, declaring tasks and their dependencies.</li>
                  <li><strong>Schedule:</strong> The system determines when and in what order tasks should execute, respecting dependency constraints and resource availability.</li>
                  <li><strong>Execute:</strong> Tasks run on distributed compute infrastructure with appropriate resources (CPU, GPU, memory).</li>
                  <li><strong>Observe:</strong> The system tracks execution state, data lineage, metrics, and enforces SLAs across all running workflows.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>scheduling-execution asymmetry</strong>. Scheduling
                  is a lightweight, coordination-heavy operation (microseconds per decision). Execution is a
                  heavyweight, resource-intensive operation (minutes to hours per task). This single observation
                  drives the architecture toward separating the scheduler from the execution engine.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When an interviewer hears you start with "Let me first decompose the core behaviors and
                    understand the scheduling vs execution asymmetry," they immediately know you are thinking
                    like a systems engineer, not just reciting Airflow documentation.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Scheduling with Dependencies</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must perform topological sort on dynamic DAGs, handle parallelism, respect resource constraints, and minimize scheduling latency across 10K+ concurrent DAGs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resource Management (GPU/CPU)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Heterogeneous resources with different cost profiles. Must bin-pack tasks onto nodes, handle spot instance preemption, and avoid resource fragmentation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Failure Recovery and Idempotency</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Tasks can fail mid-execution. Must support retries without duplicate side effects. Partial DAG re-execution without re-running completed tasks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Lineage Tracking</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Track which input data produced which output artifacts across thousands of DAG runs. Required for ML reproducibility and compliance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DAG Definition and Parsing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-understood problem. Parse Python/YAML definitions, validate for cycles, store in a registry. Not the core architectural challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Scheduling with dependency resolution is the hardest problem.
                  This is where 50% of our design effort should go. An interviewer will probe your scheduler
                  design, asking about parallelism, priority queues, and how you handle DAGs with hundreds of tasks.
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
                    <strong>10K+ concurrent DAGs, 100+ tasks each</strong> — The scheduler must evaluate
                    1M+ task states per minute. A single-threaded scheduler cannot keep up. This forces a
                    distributed scheduling architecture with partitioned state.
                  </li>
                  <li>
                    <strong>Sub-second scheduling latency</strong> — When a task completes and its downstream
                    dependencies become ready, the scheduler must dispatch them within milliseconds. This rules
                    out polling-based architectures and demands event-driven scheduling.
                  </li>
                  <li>
                    <strong>Heterogeneous GPU/CPU fleet</strong> — Tasks require different resource profiles.
                    A training task needs 8 GPUs and 256GB RAM. An ETL task needs 4 CPUs and 16GB RAM. Static
                    resource allocation wastes 60%+ of compute. This forces dynamic bin-packing and autoscaling.
                  </li>
                  <li>
                    <strong>99.9% SLA compliance</strong> — Critical production pipelines (e.g., daily
                    recommendation model refresh) must complete on time. The system must detect SLA risk early
                    and take corrective action (priority boosting, resource reallocation).
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use{' '}
                    <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> for task execution not because
                    it is trendy, but because no other system provides dynamic resource scheduling across
                    heterogeneous compute (CPU/GPU) with built-in health checking, restart policies, and
                    resource quotas. The constraint forced the choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic Scheduler (Airflow v1)</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Single scheduler process becomes a bottleneck at 10K+ DAGs. Scheduler, web server, and workers share a single codebase. Scaling the scheduler means scaling everything. Airflow v1 is notorious for this limitation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Centralized Scheduler + Distributed Workers</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation. The scheduler is a single highly available process; workers are distributed. Works up to ~5K DAGs. Beyond that, the single scheduler becomes the bottleneck for dependency resolution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Scheduler + Distributed Workers</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>DAGs are partitioned across multiple scheduler instances. Each scheduler manages a subset of DAGs independently. Workers are scheduled via Kubernetes. Scales linearly with scheduler instances.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The distributed scheduler architecture is chosen because the
                  scheduling workload is inherently partitionable. DAGs are independent units — DAG A does not
                  depend on DAG B. This means we can partition DAGs across scheduler instances without cross-partition
                  coordination. Each scheduler instance maintains its own scheduling loop, evaluating dependencies
                  and dispatching tasks for its assigned DAGs. This is the architecture used by Airflow 2.x,
                  Prefect 2.x, and Netflix Maestro.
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
                      desc: 'Draw the boxes and arrows. Identify the scheduler, task queue, worker pool, metadata store, and artifact store. This gives the interviewer (and you) a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the scheduling engine. Design the topological sort, priority system, and resource-aware dispatching. This is where you prove depth.',
                    },
                    {
                      title: 'Resource Management',
                      desc: 'Design the GPU/CPU allocation strategy, spot instance handling, and autoscaling policies. This is what distinguishes an ML orchestrator from a generic job scheduler.',
                    },
                    {
                      title: 'Failure Handling and Idempotency',
                      desc: 'Define retry policies, checkpointing, and partial DAG re-execution. In ML pipelines, a training task may run for 6 hours — losing progress on failure is catastrophic.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your scheduler process 1M+ task state transitions per minute? Does your metadata store handle the query load? Numbers catch wishful thinking.',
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
                    Many candidates start by describing Airflow features. An interviewer does not want you to
                    recite documentation. They want to see you derive the architecture from requirements. Why
                    do we need a DAG? Because tasks have dependencies. Why distribute the scheduler? Because
                    10K DAGs exceeds a single process. Every component must be justified.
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
                      <li>Define workflows as DAGs using code (Python SDK) or declarative config (YAML)</li>
                      <li>Schedule DAGs on cron triggers, event triggers, or manual invocation</li>
                      <li>Execute tasks with configurable resource requirements (CPU, GPU, memory)</li>
                      <li>Support dynamic DAGs where graph structure is determined at runtime</li>
                      <li>Provide retry policies with configurable backoff and maximum attempts</li>
                      <li>Track data lineage across all task inputs and outputs</li>
                      <li>Support backfill: re-run historical date ranges for a DAG</li>
                      <li>Provide a web UI for DAG visualization, logs, and execution history</li>
                      <li>Enable parameterized DAG runs with runtime configuration overrides</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Support 10K+ concurrent DAG runs with 100+ tasks each</li>
                      <li>Sub-second scheduling latency (time from task ready to dispatched)</li>
                      <li>Task throughput of 50K+ tasks dispatched per minute</li>
                      <li>99.9% SLA compliance for critical production pipelines</li>
                      <li>Exactly-once task execution semantics (idempotent retries)</li>
                      <li>Horizontal scalability for both scheduler and worker components</li>
                      <li>Full audit trail and reproducibility for compliance</li>
                      <li>Graceful degradation under resource contention</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-second scheduling latency"</strong> — This eliminates polling-based schedulers
                    that check task states every 5-30 seconds (Airflow v1 default). We must use event-driven
                    scheduling where task completion immediately triggers dependency evaluation and dispatching
                    of downstream tasks.
                    <br /><br />
                    <strong>"Exactly-once execution semantics"</strong> — This drives the entire retry and
                    idempotency design. If a worker crashes mid-task, we cannot simply re-run it unless the
                    task itself is idempotent. The orchestrator must provide checkpointing and deduplication
                    mechanisms to guarantee no duplicate side effects.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the orchestration layer: DAG management, scheduling, execution,
                    resource management, and observability. We will not design the ML-specific components (feature
                    stores, model registries, experiment trackers) in depth, but will note how they integrate.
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
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">Concurrent DAGs</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100+</div>
                    <div className="estimation-card__label">Tasks per DAG</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K/min</div>
                    <div className="estimation-card__label">Task Throughput</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">99.9%</div>
                    <div className="estimation-card__label">SLA Compliance</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Active Tasks</td>
                        <td>10K DAGs x 100 tasks avg</td>
                        <td><code>~1M tasks</code></td>
                        <td>Cannot store all task state in a single scheduler process memory. Must use distributed state store.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduling Decisions/sec</td>
                        <td>50K tasks/min / 60</td>
                        <td><code>~833/sec</code></td>
                        <td>Each decision requires dependency check + resource availability check. Redis-backed state enables sub-ms lookups.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State Transitions/min</td>
                        <td>50K tasks x 4 states avg</td>
                        <td><code>~200K/min</code></td>
                        <td>PostgreSQL handles this. At peak (backfill bursts), may reach 500K/min — still within PG capacity with connection pooling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Log Volume</td>
                        <td>50K tasks/min x 50 log lines x 200B</td>
                        <td><code>~500 MB/min</code></td>
                        <td>30 GB/hour of logs. Requires streaming log aggregation. Cannot store in primary database.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Artifact Storage</td>
                        <td>10K DAGs/day x 5 artifacts x 100MB avg</td>
                        <td><code>~5 TB/day</code></td>
                        <td>Object storage (S3) mandatory. Models, datasets, and intermediate results cannot fit in block storage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Hours/day</td>
                        <td>2K training tasks x 2hr avg</td>
                        <td><code>~4K GPU-hrs</code></td>
                        <td>At $3/hr per GPU, that is $12K/day. Spot instances (70% savings) are mandatory for cost control.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Metadata DB Size</td>
                        <td>1M task runs/day x 2KB metadata x 365</td>
                        <td><code>~730 GB/year</code></td>
                        <td>Fits in PostgreSQL with proper partitioning. Time-based partition pruning keeps queries fast.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Scheduling is the Bottleneck, Not Execution</strong>
                    The execution layer (running tasks) can scale horizontally by adding more workers. The
                    scheduling layer (deciding what to run when) is the coordination bottleneck. A single
                    scheduler evaluating 1M task dependencies is the equivalent of the "feed generation"
                    problem in social networks — the fan-out of dependency resolution is the hard part.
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
                      title: 'Why a DAG Registry?',
                      desc: 'Constraint: Users define thousands of DAGs as Python code or YAML. These definitions must be version-controlled, validated (no cycles), and accessible to all scheduler instances. A DAG Registry (backed by PostgreSQL + S3) stores validated DAG definitions with full version history. Without it, each scheduler would need to parse DAG files from disk on every scheduling loop — slow and inconsistent across instances.',
                    },
                    {
                      title: 'Why a Distributed Scheduler (not a Single Scheduler)?',
                      desc: 'Constraint: 10K+ concurrent DAGs, each with 100+ tasks. A single scheduler process performing topological sort and dependency resolution on 1M tasks becomes a bottleneck at ~5K DAGs. Distributing DAGs across scheduler instances (using consistent hashing on DAG ID) gives linear scalability. If we need to handle 20K DAGs, we double the scheduler instances. Each instance independently evaluates its assigned DAGs.',
                    },
                    {
                      title: 'Why Kafka for the Task Queue?',
                      desc: 'Constraint: 50K+ task dispatches per minute with guaranteed delivery. If the scheduler dispatches a task and the worker crashes before acknowledging, the task must not be lost. Kafka provides durable, ordered, partitioned message delivery with consumer group semantics. Each resource type (CPU, GPU) maps to a Kafka topic partition, enabling parallel consumption. Redis Streams could work but lack Kafka\'s multi-consumer-group support needed for lineage tracking.',
                    },
                    {
                      title: 'Why Kubernetes for Task Execution?',
                      desc: 'Constraint: Tasks require heterogeneous resources — some need 8 GPUs, others need 4 CPUs. Tasks must be isolated (one task cannot consume another\'s resources). Kubernetes provides resource requests/limits, node affinity (schedule GPU tasks on GPU nodes), pod-level isolation, and built-in health checking. The alternative — managing bare EC2 instances — would require building all of this from scratch.',
                    },
                    {
                      title: 'Why Redis for Scheduler State?',
                      desc: 'Constraint: Sub-second scheduling latency. The scheduler must check "are all upstream dependencies of task X complete?" in microseconds. PostgreSQL adds 1-5ms per query. With 833 scheduling decisions per second, each requiring 5-10 dependency checks, that is 4K-8K DB queries per second per scheduler. Redis stores task states in memory with sub-millisecond reads. PostgreSQL serves as the durable backing store, updated asynchronously.',
                    },
                    {
                      title: 'Why S3 for Artifacts?',
                      desc: 'Constraint: 5TB/day of artifacts (datasets, model checkpoints, intermediate results). Artifacts are write-once, read-many — a task writes its output, downstream tasks read it. S3 provides unlimited capacity, content-addressed storage (for deduplication), and lifecycle policies to archive old artifacts. Block storage (EBS) would require pre-provisioning capacity and lacks the object-level versioning needed for lineage.',
                    },
                    {
                      title: 'Why PostgreSQL for Metadata?',
                      desc: 'Constraint: Complex queries over DAG run history — "show all failed runs of DAG X in the last 7 days, grouped by failure reason." Lineage queries like "which model was produced by which dataset version?" require JOIN operations across multiple tables. PostgreSQL provides ACID transactions (critical for state machine transitions), rich query capabilities, and time-based partitioning for historical data.',
                    },
                    {
                      title: 'Why gRPC Between Scheduler and Workers?',
                      desc: 'Constraint: 50K+ task dispatches per minute between scheduler and workers. Each dispatch includes task definition, resource requirements, and environment configuration (~5-10KB per message). gRPC provides binary serialization (3-5x more compact than JSON), bidirectional streaming (workers stream logs back to scheduler), and strong typing (Protocol Buffers catch contract violations at compile time). REST would add unnecessary serialization overhead and lacks streaming.',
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
                    Notice that we did not start with "let us use Kubernetes" or "let us use Kafka." We started
                    with constraints (latency, throughput, resource heterogeneity) and derived the technology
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
                  Now that we have justified every component, let us see how they connect. The system
                  follows a layered architecture with clear separation between scheduling, execution,
                  and observability planes.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    <defs>
                      <linearGradient id="dagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#8b5cf6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#6d28d9', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="schedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#1d4ed8', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="queueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#f59e0b', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#d97706', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="workerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#059669', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="storeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#be185d', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="lineageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#14b8a6', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#0d9488', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="retryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#ef4444', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#dc2626', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="resourceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#06b6d4', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#0891b2', stopOpacity: 1 }} />
                      </linearGradient>
                      <linearGradient id="monitorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#7c3aed', stopOpacity: 1 }} />
                      </linearGradient>
                      <filter id="shadow">
                        <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3" />
                      </filter>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                      </marker>
                    </defs>

                    {/* Background */}
                    <rect width="900" height="620" rx="12" fill="#0f172a" />

                    {/* Title */}
                    <text x="450" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">AI Workflow Orchestrator - System Architecture</text>

                    {/* Row 1: DAG Definition */}
                    <rect x="340" y="55" width="220" height="52" rx="8" fill="url(#dagGrad)" filter="url(#shadow)" />
                    <text x="450" y="77" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">DAG Definition</text>
                    <text x="450" y="95" textAnchor="middle" fill="#e0d4ff" fontSize="10">Python SDK / YAML Config</text>

                    {/* Arrow: DAG -> Scheduler */}
                    <line x1="450" y1="107" x2="450" y2="140" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Row 2: Scheduler */}
                    <rect x="310" y="140" width="280" height="52" rx="8" fill="url(#schedGrad)" filter="url(#shadow)" />
                    <text x="450" y="162" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Distributed Scheduler</text>
                    <text x="450" y="180" textAnchor="middle" fill="#bfdbfe" fontSize="10">Topological Sort / Priority Queue / Dependency Resolution</text>

                    {/* Arrow: Scheduler -> Task Queue */}
                    <line x1="450" y1="192" x2="450" y2="225" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Row 3: Task Queue */}
                    <rect x="330" y="225" width="240" height="52" rx="8" fill="url(#queueGrad)" filter="url(#shadow)" />
                    <text x="450" y="247" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Task Queue (Kafka)</text>
                    <text x="450" y="265" textAnchor="middle" fill="#fef3c7" fontSize="10">Partitioned by Resource Type (CPU / GPU)</text>

                    {/* Arrows: Task Queue -> Workers */}
                    <line x1="390" y1="277" x2="240" y2="320" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <line x1="510" y1="277" x2="660" y2="320" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Row 4: Workers */}
                    <rect x="120" y="320" width="240" height="52" rx="8" fill="url(#workerGrad)" filter="url(#shadow)" />
                    <text x="240" y="342" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">CPU Workers (K8s Pods)</text>
                    <text x="240" y="360" textAnchor="middle" fill="#d1fae5" fontSize="10">ETL / Feature Engineering / Evaluation</text>

                    <rect x="540" y="320" width="240" height="52" rx="8" fill="url(#workerGrad)" filter="url(#shadow)" />
                    <text x="660" y="342" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">GPU Workers (K8s Pods)</text>
                    <text x="660" y="360" textAnchor="middle" fill="#d1fae5" fontSize="10">Model Training / Inference / Fine-tuning</text>

                    {/* Arrows: Workers -> Output Store */}
                    <line x1="240" y1="372" x2="370" y2="415" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    <line x1="660" y1="372" x2="530" y2="415" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Row 5: Output Store */}
                    <rect x="330" y="415" width="240" height="52" rx="8" fill="url(#storeGrad)" filter="url(#shadow)" />
                    <text x="450" y="437" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Output Store (S3)</text>
                    <text x="450" y="455" textAnchor="middle" fill="#fce7f3" fontSize="10">Artifacts / Models / Checkpoints / Datasets</text>

                    {/* Arrow: Output Store -> Lineage Tracker */}
                    <line x1="450" y1="467" x2="450" y2="500" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Row 6: Lineage Tracker */}
                    <rect x="310" y="500" width="280" height="52" rx="8" fill="url(#lineageGrad)" filter="url(#shadow)" />
                    <text x="450" y="522" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Lineage Tracker</text>
                    <text x="450" y="540" textAnchor="middle" fill="#ccfbf1" fontSize="10">Data Provenance / Artifact Versioning / Dependency Graph</text>

                    {/* Side Components: Retry Handler */}
                    <rect x="20" y="195" width="180" height="48" rx="8" fill="url(#retryGrad)" filter="url(#shadow)" />
                    <text x="110" y="216" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Retry Handler</text>
                    <text x="110" y="233" textAnchor="middle" fill="#fecaca" fontSize="9">Backoff / Dead Letter / Checkpoints</text>

                    {/* Arrow: Retry -> Scheduler */}
                    <line x1="200" y1="219" x2="310" y2="166" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Workers -> Retry */}
                    <line x1="145" y1="320" x2="120" y2="243" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Side Components: Resource Manager */}
                    <rect x="700" y="195" width="180" height="48" rx="8" fill="url(#resourceGrad)" filter="url(#shadow)" />
                    <text x="790" y="216" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Resource Manager</text>
                    <text x="790" y="233" textAnchor="middle" fill="#cffafe" fontSize="9">GPU/CPU Alloc / Spot / Autoscale</text>

                    {/* Arrow: Resource Manager -> Scheduler */}
                    <line x1="700" y1="219" x2="590" y2="166" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Resource Manager -> Workers */}
                    <line x1="790" y1="243" x2="740" y2="320" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="5,3" markerEnd="url(#arrowhead)" />

                    {/* Bottom: Monitoring */}
                    <rect x="20" y="560" width="860" height="48" rx="8" fill="url(#monitorGrad)" filter="url(#shadow)" />
                    <text x="450" y="581" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Monitoring, Alerting & SLA Management</text>
                    <text x="450" y="598" textAnchor="middle" fill="#e9d5ff" fontSize="10">Prometheus + Grafana | Task Metrics | SLA Tracking | Anomaly Detection | Alerting</text>

                    {/* Dashed lines from all components to monitoring */}
                    <line x1="450" y1="552" x2="450" y2="560" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="110" y1="243" x2="110" y2="560" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="790" y1="243" x2="790" y2="560" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="240" y1="372" x2="240" y2="560" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="660" y1="372" x2="660" y2="560" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'DAG Definition Layer',
                      desc: 'Users author workflows using a Python SDK (code-as-DAG) or YAML configuration (declarative). The SDK provides decorators (@task, @dag) that are parsed into a DAG representation at import time. YAML definitions are validated against a JSON Schema. Both are stored in the DAG Registry (PostgreSQL + S3). Why support both? Code-as-DAG enables dynamic workflows (graph structure determined by runtime data). YAML enables non-engineers to define simple ETL pipelines without writing Python.',
                    },
                    {
                      title: 'Scheduling Layer',
                      desc: 'Multiple scheduler instances, each assigned a partition of DAGs via consistent hashing. Each scheduler runs an event-driven loop: when a task completes (event from Kafka), it evaluates all downstream dependencies. If all upstream tasks are complete, the downstream task is dispatched to the task queue. Schedulers use Redis for sub-millisecond task state lookups and PostgreSQL as the durable backing store. Why event-driven? Polling every N seconds adds N/2 seconds of average latency. Events give near-zero scheduling latency.',
                    },
                    {
                      title: 'Task Queue Layer (Kafka)',
                      desc: 'Kafka topics are partitioned by resource type: cpu-tasks, gpu-tasks, high-priority-tasks. Each partition is consumed by the appropriate worker pool. Kafka guarantees at-least-once delivery — if a worker crashes, the task is re-delivered to another worker. Why Kafka over Redis Streams or RabbitMQ? Kafka provides durable, ordered delivery with consumer groups AND the ability for the lineage tracker to independently consume the same events. Multi-consumer support is critical for decoupling.',
                    },
                    {
                      title: 'Execution Layer (Kubernetes)',
                      desc: 'Each task is executed as a Kubernetes pod with specified resource requests and limits. CPU tasks run on CPU node pools. GPU tasks run on GPU node pools with NVIDIA device plugin. Pod specs include environment variables, secrets, volume mounts (for accessing S3 artifacts), and sidecar containers (for log streaming). Why Kubernetes pods instead of long-running workers? Pod-per-task provides complete isolation, prevents resource leaks, and enables per-task resource configuration. Long-running workers would require complex resource multiplexing.',
                    },
                    {
                      title: 'Storage Layer (S3 + PostgreSQL)',
                      desc: 'S3 stores artifacts (models, datasets, checkpoints). PostgreSQL stores metadata (DAG definitions, run history, task states, lineage records). Redis caches hot metadata (current task states, active DAG runs). Why polyglot storage? Artifacts are large blobs (models can be GBs) — only object storage handles this. Metadata requires SQL queries with JOINs — only a relational database supports this. Task state needs sub-ms reads — only in-memory cache achieves this.',
                    },
                    {
                      title: 'Observability Layer',
                      desc: 'Prometheus collects metrics from all components (scheduler throughput, task latency, queue depth, GPU utilization). Grafana provides dashboards. Custom alerting monitors SLA compliance — if a DAG run is predicted to miss its SLA (based on historical execution time and current progress), the system alerts operators and optionally boosts priority. Why a dedicated layer? Observability is cross-cutting. Embedding it in each component creates inconsistency. A unified layer ensures all metrics use the same collection, storage, and alerting infrastructure.',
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

          {/* ============ DAG DEFINITION & CONFIGURATION ============ */}
          <section id="dag-definition">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  DAG Definition & Configuration
                </h2>
                <p>
                  The DAG definition layer is the user-facing contract of the orchestrator. It determines
                  how engineers express workflows and directly impacts adoption, debuggability, and
                  the system's flexibility. We support three paradigms: code-as-DAG, declarative YAML,
                  and dynamic DAGs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Code-as-DAG (Python SDK)
                </h3>
                <p>
                  The primary interface. Engineers define DAGs using Python decorators that are parsed
                  into a graph representation at import time. This approach was pioneered by Prefect and
                  Dagster and offers maximum flexibility.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`from orchestrator import dag, task, Resource

@task(
    retries=3,
    retry_delay_seconds=60,
    resources=Resource(cpu=4, memory="16Gi"),
    tags=["etl", "daily"]
)
def extract_data(date: str, source: str):
    """Extract raw data from source system."""
    df = read_from_source(source, date)
    return df.save_to_artifact("raw_data")

@task(
    resources=Resource(cpu=8, memory="32Gi"),
    timeout_seconds=3600
)
def transform_features(raw_data_ref: str):
    """Compute ML features from raw data."""
    df = load_artifact(raw_data_ref)
    features = compute_features(df)
    return features.save_to_artifact("features")

@task(
    resources=Resource(gpu=4, memory="64Gi"),
    timeout_seconds=14400,  # 4 hours
    sla_minutes=240
)
def train_model(features_ref: str, hyperparams: dict):
    """Train ML model with checkpointing."""
    features = load_artifact(features_ref)
    model = train_with_checkpoints(features, hyperparams)
    return model.save_to_artifact("model")

@task(resources=Resource(cpu=2, memory="8Gi"))
def evaluate_model(model_ref: str, features_ref: str):
    """Evaluate model and decide promotion."""
    metrics = run_evaluation(model_ref, features_ref)
    if metrics["auc"] > 0.85:
        promote_to_production(model_ref)
    return metrics

@dag(
    schedule="0 6 * * *",  # Daily at 6 AM UTC
    tags=["ml-pipeline", "recommendation"],
    sla_minutes=360,
    on_failure=alert_oncall
)
def recommendation_pipeline(date: str = "{{ ds }}"):
    raw = extract_data(date, source="clickstream")
    features = transform_features(raw)
    model = train_model(features, hyperparams={"lr": 0.001})
    evaluate_model(model, features)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Declarative YAML Configuration
                </h3>
                <p>
                  For simpler ETL workflows where non-engineers need to define pipelines. YAML definitions
                  are validated against a JSON Schema and compiled into the same internal DAG representation.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">YAML</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`dag:
  name: daily_feature_refresh
  schedule: "0 4 * * *"
  sla_minutes: 120
  tags: [etl, features]

tasks:
  - id: extract
    operator: sql_extract
    params:
      query: "SELECT * FROM events WHERE date = '{{ ds }}'"
      connection: warehouse_prod
    resources: { cpu: 4, memory: "16Gi" }
    retries: 3

  - id: transform
    operator: spark_submit
    params:
      app: s3://pipelines/feature_transform.py
      args: ["--date", "{{ ds }}"]
    resources: { cpu: 16, memory: "64Gi" }
    depends_on: [extract]

  - id: validate
    operator: data_quality
    params:
      checks: [row_count > 1000, null_rate < 0.01]
    depends_on: [transform]`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic DAGs
                </h3>
                <p>
                  The most powerful and complex feature. Dynamic DAGs determine their graph structure at
                  runtime based on data or external conditions. For example, a pipeline that trains one model
                  per region — the number of regions is unknown until the extraction step completes.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`@dag(schedule="0 8 * * 1")  # Weekly on Monday
def regional_model_pipeline():
    regions = discover_active_regions()  # Returns ["US", "EU", "APAC", ...]

    # Dynamic fan-out: one training task per region
    models = []
    for region in regions:
        data = extract_regional_data(region)
        features = compute_features(data)
        model = train_model(features, region=region)
        models.append(model)

    # Dynamic fan-in: aggregate all regional models
    ensemble = build_ensemble(models)
    deploy_model(ensemble)`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Dynamic DAGs Are Hard</strong>
                    <br />
                    Static DAGs can be fully analyzed before execution — the scheduler knows the entire graph
                    upfront. Dynamic DAGs are partially unknown until runtime. The scheduler must handle "task X
                    produces N downstream tasks, where N is determined by X's output." This requires a two-phase
                    scheduling model: (1) execute the parent task, (2) expand the DAG with the dynamically
                    generated tasks, (3) schedule the new tasks. The DAG representation in{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> must support incremental graph
                    expansion without invalidating already-running tasks.
                  </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>DAG Type</th>
                        <th>Use Case</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code-as-DAG</td>
                        <td>Complex ML pipelines with conditional logic</td>
                        <td>Full Python expressiveness, IDE support, testable</td>
                        <td>Requires Python knowledge, harder to parse statically</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Declarative YAML</td>
                        <td>Simple ETL, data engineering pipelines</td>
                        <td>Language-agnostic, easy to generate, human-readable</td>
                        <td>No conditional logic, no loops, limited expressiveness</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dynamic DAG</td>
                        <td>Fan-out/fan-in patterns, parameterized training</td>
                        <td>Maximum flexibility, adapts to data at runtime</td>
                        <td>Cannot predict resource needs upfront, harder to debug</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TASK SCHEDULING & EXECUTION ENGINE ============ */}
          <section id="scheduling-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Task Scheduling & Execution Engine
                </h2>
                <p>
                  The scheduler is the brain of the orchestrator. It must efficiently resolve dependencies
                  across thousands of concurrent DAGs, respect resource constraints, and dispatch tasks
                  with minimal latency. This is the hardest component in the system.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Topological Sort and Dependency Resolution
                </h3>
                <p>
                  Each DAG is processed using Kahn's algorithm for topological sorting. Tasks with zero
                  in-degree (no unmet dependencies) are immediately eligible for scheduling. When a task
                  completes, we decrement the in-degree of all its downstream tasks. Any task that reaches
                  zero in-degree is added to the ready queue.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Scheduler Core)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class SchedulerLoop:
    """Event-driven scheduling loop for a partition of DAGs."""

    def __init__(self, partition_id: int, redis: Redis, kafka: KafkaProducer):
        self.partition_id = partition_id
        self.redis = redis
        self.kafka = kafka
        self.priority_queue = PriorityQueue()  # (priority, task_id)

    async def on_task_completed(self, event: TaskCompletedEvent):
        """Called when a task finishes. Evaluates downstream dependencies."""
        task = event.task
        dag_run = self.redis.get_dag_run(task.dag_run_id)

        # Get all downstream tasks
        for downstream_id in dag_run.get_downstream(task.task_id):
            # Decrement in-degree atomically in Redis
            remaining = self.redis.decr(f"indegree:{dag_run.id}:{downstream_id}")

            if remaining == 0:
                # All upstream dependencies met - task is ready
                downstream_task = dag_run.get_task(downstream_id)
                priority = self._compute_priority(downstream_task, dag_run)
                self.priority_queue.put((priority, downstream_task))

        # Update DAG run progress
        self._update_dag_progress(dag_run)

    async def dispatch_loop(self):
        """Continuously dispatch ready tasks to the appropriate queue."""
        while True:
            priority, task = await self.priority_queue.get()

            # Check resource availability before dispatching
            if self._resources_available(task.resources):
                topic = self._select_topic(task.resources)
                await self.kafka.send(topic, task.serialize())
                self.redis.set_task_state(task.id, "DISPATCHED")
            else:
                # Re-queue with backoff - resources not available yet
                await asyncio.sleep(0.1)
                self.priority_queue.put((priority, task))

    def _compute_priority(self, task, dag_run) -> int:
        """Higher priority = lower number. SLA-critical tasks get boosted."""
        base = dag_run.priority  # User-defined DAG priority
        sla_boost = 0
        if dag_run.sla_deadline:
            time_remaining = dag_run.sla_deadline - now()
            estimated_remaining = self._estimate_remaining_time(dag_run)
            if estimated_remaining > time_remaining * 0.8:
                sla_boost = -100  # Boost priority when SLA at risk
        return base + sla_boost`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Parallelism and Concurrency Control
                </h3>
                <p>
                  DAGs with hundreds of tasks often have significant parallelism opportunities. Consider a
                  feature engineering pipeline with 50 independent feature computation tasks that all depend
                  on a single data extraction task. Once extraction completes, all 50 tasks become ready
                  simultaneously. The scheduler must handle this fan-out efficiently.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Concurrency Control</th>
                        <th>Purpose</th>
                        <th>Configuration</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DAG-level max_active_tasks</td>
                        <td>Limit total concurrent tasks per DAG run to prevent resource starvation</td>
                        <td><code>max_active_tasks=16</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Global concurrency pools</td>
                        <td>Shared resource pools (e.g., max 10 concurrent DB connections across all DAGs)</td>
                        <td><code>pool="database_connections", slots=10</code></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority weights</td>
                        <td>When resources are scarce, higher-priority DAGs get dispatched first</td>
                        <td><code>priority_weight=10</code> (default: 1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max active DAG runs</td>
                        <td>Prevent backfill from consuming all resources (limit concurrent runs of the same DAG)</td>
                        <td><code>max_active_runs=3</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Backfill Strategy
                </h3>
                <p>
                  Backfill is one of the most operationally important features. When a pipeline logic changes
                  or an upstream data source is corrected, teams need to re-run the pipeline for historical
                  date ranges. A backfill of 90 days on a DAG with 50 tasks creates 4,500 task instances.
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '📅',
                      title: 'Sequential Backfill',
                      desc: 'Process dates one at a time, oldest first. Low resource usage but slow. Use when downstream consumers expect chronological order.',
                    },
                    {
                      icon: '⚡',
                      title: 'Parallel Backfill',
                      desc: 'Process multiple dates concurrently (configurable parallelism). Fast but resource-intensive. Use when date partitions are independent.',
                    },
                    {
                      icon: '🎯',
                      title: 'Priority-Based Backfill',
                      desc: 'Recent dates get higher priority than older dates. Ensures the most relevant data is available first while older dates fill in.',
                    },
                    {
                      icon: '🔄',
                      title: 'Incremental Backfill',
                      desc: 'Only re-run tasks whose logic changed. Uses content hashing of task code to detect which tasks need re-execution.',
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
                    <strong>Interview Depth: Scheduling Latency Breakdown</strong>
                    <br />
                    End-to-end scheduling latency = task completion event propagation (Kafka consumer lag:
                    ~10ms) + dependency resolution (Redis in-degree check: ~0.1ms) + priority queue insertion
                    (~0.01ms) + dispatch to Kafka (~5ms) + worker pod startup (Kubernetes: 2-10s for cold
                    start, ~100ms for warm pool). Total: ~2-10 seconds dominated by pod startup. This is why
                    we maintain a warm pool of pre-started worker pods for latency-critical pipelines.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RESOURCE MANAGEMENT & AUTOSCALING ============ */}
          <section id="resource-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖥️</span>
                  Resource Management & Autoscaling
                </h2>
                <p>
                  Resource management is what distinguishes an AI workflow orchestrator from a generic task
                  scheduler. ML workloads have unique resource profiles: training tasks need multiple GPUs
                  for hours, ETL tasks need high memory for minutes, and evaluation tasks need CPU with
                  low memory. Efficient allocation directly impacts cost and throughput.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  GPU/CPU Allocation Strategy
                </h3>
                <p>
                  The resource manager maintains a real-time inventory of available compute resources
                  across the <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> cluster. When
                  the scheduler dispatches a task, the resource manager selects the optimal node using a
                  bin-packing algorithm that minimizes resource fragmentation.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Resource Tier</th>
                        <th>Node Type</th>
                        <th>Use Case</th>
                        <th>Cost Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU High-Performance</td>
                        <td>A100 80GB (8 GPUs per node)</td>
                        <td>Large model training, distributed training</td>
                        <td>On-demand for SLA-critical; spot for experimental</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Standard</td>
                        <td>V100 32GB (4 GPUs per node)</td>
                        <td>Standard training, fine-tuning, inference</td>
                        <td>Mix of on-demand (30%) and spot (70%)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU High-Memory</td>
                        <td>r6i.8xlarge (32 vCPU, 256GB RAM)</td>
                        <td>Feature engineering, large dataset processing</td>
                        <td>Spot instances with on-demand fallback</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CPU General</td>
                        <td>m6i.4xlarge (16 vCPU, 64GB RAM)</td>
                        <td>ETL, data validation, lightweight processing</td>
                        <td>100% spot (easily retried)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Spot Instance Handling
                </h3>
                <p>
                  Spot instances provide 60-90% cost savings but can be reclaimed with 2-minute warning.
                  The resource manager handles this with a multi-layered strategy:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Spot-Friendly Task Classification',
                      desc: 'Tasks are classified as spot-eligible or spot-ineligible based on their retry cost. ETL tasks (minutes, idempotent) are spot-eligible. Training tasks mid-checkpoint are spot-ineligible. The classifier considers task duration, checkpoint frequency, and retry cost.',
                    },
                    {
                      title: 'Preemption Handler',
                      desc: 'When AWS sends a 2-minute spot termination notice, the handler: (1) triggers a checkpoint save for running tasks, (2) marks the task as "preempted" (not "failed"), (3) re-queues the task with a preference for on-demand instances. Preempted tasks resume from the last checkpoint, not from scratch.',
                    },
                    {
                      title: 'Diversified Spot Fleet',
                      desc: 'Instead of requesting a single instance type, we bid on multiple instance types across multiple availability zones. If p3.8xlarge spot is unavailable in us-east-1a, the system automatically falls back to p3.8xlarge in us-east-1b or g5.8xlarge in us-east-1a. This reduces preemption probability by 80%+.',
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
                  Autoscaling Policies
                </h3>
                <p>
                  The autoscaler operates at two levels: the <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  Cluster Autoscaler manages the underlying node pool, and a custom Queue-Based Autoscaler
                  adjusts capacity based on task queue depth and SLA urgency.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Autoscaler Logic)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class QueueBasedAutoscaler:
    """Scales worker pools based on task queue depth and SLA pressure."""

    def evaluate(self, metrics: ClusterMetrics) -> ScalingDecision:
        decisions = []

        for resource_type in ["cpu", "gpu"]:
            queue_depth = metrics.queue_depth[resource_type]
            current_workers = metrics.active_workers[resource_type]
            avg_task_duration = metrics.avg_task_duration[resource_type]
            sla_pressure = metrics.sla_at_risk_count[resource_type]

            # Target: drain queue within 5 minutes
            target_throughput = queue_depth / 300  # tasks/sec
            current_throughput = current_workers / avg_task_duration

            if target_throughput > current_throughput * 1.2:
                # Scale up: need 20%+ more throughput
                scale_factor = target_throughput / current_throughput
                new_workers = int(current_workers * scale_factor)

                # SLA pressure boost: add extra capacity
                new_workers += sla_pressure * 2

                decisions.append(ScaleUp(resource_type, new_workers))

            elif current_throughput > target_throughput * 2.0 and queue_depth < 10:
                # Scale down: over-provisioned by 2x with nearly empty queue
                new_workers = max(
                    int(current_workers * 0.5),
                    MIN_WORKERS[resource_type]
                )
                decisions.append(ScaleDown(resource_type, new_workers))

        return decisions`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Cost Impact of Resource Management</strong>
                    <br />
                    Without optimization, 4K GPU-hours/day at $3/hr = $12K/day ($4.4M/year). With spot
                    instances (70% savings on 70% of workload) + right-sizing (eliminating 30% waste from
                    over-provisioning) + autoscaling (eliminating 40% idle time), effective cost drops to
                    ~$3.5K/day ($1.3M/year). A well-designed resource manager saves $3M+ annually.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RETRY, FAILURE HANDLING & IDEMPOTENCY ============ */}
          <section id="retry-failure">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔁</span>
                  Retry, Failure Handling & Idempotency
                </h2>
                <p>
                  In a system executing 50K+ tasks per minute, failures are not exceptional — they are
                  routine. Network timeouts, OOM kills, spot instance preemptions, and transient API errors
                  occur constantly. The failure handling system must be robust enough to handle all of these
                  while ensuring that retries do not produce duplicate side effects.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Retry Policies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Retry Strategy</th>
                        <th>Backoff Pattern</th>
                        <th>When to Use</th>
                        <th>Max Attempts</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exponential Backoff</td>
                        <td><code>delay * 2^attempt</code> (e.g., 1m, 2m, 4m, 8m)</td>
                        <td>Transient failures (API rate limits, network timeouts)</td>
                        <td>5</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fixed Interval</td>
                        <td><code>constant delay</code> (e.g., 5m between retries)</td>
                        <td>Known recovery time (e.g., waiting for upstream data refresh)</td>
                        <td>3</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exponential with Jitter</td>
                        <td><code>delay * 2^attempt + random(0, delay)</code></td>
                        <td>When multiple tasks hit the same external service (avoid thundering herd)</td>
                        <td>5</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>No Retry (fail fast)</td>
                        <td>N/A</td>
                        <td>Non-recoverable errors (schema mismatch, invalid configuration)</td>
                        <td>1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Idempotency Mechanisms
                </h3>
                <p>
                  Retries are only safe if tasks are idempotent. The orchestrator provides three mechanisms
                  to ensure idempotency:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Idempotency Keys',
                      desc: 'Each task instance receives a unique idempotency key: hash(dag_id + run_id + task_id + attempt_number). External API calls include this key. If the task is retried, downstream services recognize the duplicate key and return the cached result instead of re-executing. This pattern is used extensively in payment systems and works equally well for ML pipeline side effects (model registration, metric publishing).',
                    },
                    {
                      title: 'Output Deduplication',
                      desc: 'Task outputs are stored in S3 with content-addressed keys: s3://artifacts/{dag_run_id}/{task_id}/output. If a retry produces the same output, it overwrites the existing file (S3 PUT is atomic). If the task was partially complete and produced partial output, the retry starts fresh and the complete output replaces the partial one. Downstream tasks always read the final version.',
                    },
                    {
                      title: 'Checkpointing for Long Tasks',
                      desc: 'Training tasks that run for hours use periodic checkpointing. Every N minutes, the task saves its state (model weights, optimizer state, epoch number) to S3. On retry, the task resumes from the last checkpoint instead of starting from scratch. The checkpoint includes a monotonic sequence number to prevent stale checkpoint restoration.',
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
                  Failure Modes and Handling
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Failure Mode</th>
                        <th>Detection</th>
                        <th>Response</th>
                        <th>Impact on DAG</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task OOM Kill</td>
                        <td>K8s pod termination with exit code 137</td>
                        <td>Retry with 2x memory request. If fails again, mark as failed with "insufficient_memory"</td>
                        <td>Downstream tasks blocked until retry succeeds or DAG marked failed</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot Preemption</td>
                        <td>AWS termination notice (2-min warning)</td>
                        <td>Save checkpoint, re-queue task preferring on-demand instances</td>
                        <td>Transparent to DAG. Task resumes from checkpoint. No downstream impact.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Timeout</td>
                        <td>Exceeds configured timeout_seconds</td>
                        <td>SIGTERM to pod. If not terminated in 30s, SIGKILL. Log last 100 lines for debugging.</td>
                        <td>Retry if retries remaining. Otherwise, DAG fails at this task.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Upstream Dependency Failure</td>
                        <td>Parent task state transitions to FAILED</td>
                        <td>Mark all downstream tasks as UPSTREAM_FAILED (skip execution)</td>
                        <td>DAG run marked as partially failed. Only failed branch is affected.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler Crash</td>
                        <td>Heartbeat timeout (no heartbeat for 30s)</td>
                        <td>Standby scheduler takes over the failed instance's DAG partition via leader election</td>
                        <td>In-flight tasks continue. Only scheduling decisions are delayed by ~30s during failover.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Dead Letter Queue for Poison Tasks</strong>
                    <br />
                    If a task fails all retry attempts, it is moved to a dead letter queue (DLQ) in{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip>. The DLQ serves two purposes: (1)
                    prevents the failed task from blocking the main queue, and (2) provides a debugging
                    mechanism — operators can inspect failed tasks, fix the issue, and replay them from the
                    DLQ. Without a DLQ, a consistently failing task would consume retry slots indefinitely.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA LINEAGE & PROVENANCE TRACKING ============ */}
          <section id="data-lineage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Data Lineage & Provenance Tracking
                </h2>
                <p>
                  Data lineage answers the fundamental question: <strong>"Which data and code produced
                  this model?"</strong> In regulated industries (finance, healthcare), this is a compliance
                  requirement. In all ML teams, it is essential for debugging ("why did the model degrade?")
                  and reproducibility ("can we retrain this exact model?").
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Lineage Data Model
                </h3>
                <p>
                  The lineage system tracks four entity types and their relationships. All lineage data
                  is stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> with a graph-like
                  schema optimized for traversal queries.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">SQL</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Core lineage tables
CREATE TABLE artifacts (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(255) NOT NULL,
    version         INTEGER NOT NULL,
    artifact_type   VARCHAR(50) NOT NULL,  -- 'dataset', 'model', 'feature_set', 'metric'
    storage_uri     TEXT NOT NULL,          -- s3://artifacts/...
    content_hash    VARCHAR(64) NOT NULL,   -- SHA-256 of content
    size_bytes      BIGINT,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    created_by_task UUID REFERENCES task_runs(id),
    metadata        JSONB                   -- arbitrary key-value metadata
);

CREATE TABLE lineage_edges (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    upstream_id     UUID REFERENCES artifacts(id),
    downstream_id   UUID REFERENCES artifacts(id),
    task_run_id     UUID REFERENCES task_runs(id),
    edge_type       VARCHAR(50) NOT NULL,  -- 'produced_by', 'consumed_by', 'derived_from'
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE task_runs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dag_run_id      UUID NOT NULL,
    task_id         VARCHAR(255) NOT NULL,
    status          VARCHAR(20) NOT NULL,
    started_at      TIMESTAMPTZ,
    completed_at    TIMESTAMPTZ,
    code_version    VARCHAR(40),           -- git SHA
    config_hash     VARCHAR(64),           -- hash of task configuration
    resource_usage  JSONB                  -- actual CPU/GPU/memory consumed
);

-- Example lineage query: "What data produced model v42?"
WITH RECURSIVE lineage AS (
    SELECT upstream_id, downstream_id, edge_type, 1 as depth
    FROM lineage_edges
    WHERE downstream_id = :model_artifact_id

    UNION ALL

    SELECT e.upstream_id, e.downstream_id, e.edge_type, l.depth + 1
    FROM lineage_edges e
    JOIN lineage l ON e.downstream_id = l.upstream_id
    WHERE l.depth < 10  -- max traversal depth
)
SELECT a.*, l.depth, l.edge_type
FROM lineage l
JOIN artifacts a ON a.id = l.upstream_id
ORDER BY l.depth;`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Automatic vs Explicit Lineage Capture
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🤖',
                      title: 'Automatic Capture',
                      desc: 'The orchestrator automatically records: which task produced each artifact, which artifacts each task consumed (via function parameter tracking), the git SHA of the code, and the exact configuration used. No user action required.',
                    },
                    {
                      icon: '✍️',
                      title: 'Explicit Annotation',
                      desc: 'Users can add custom metadata: model evaluation metrics, data quality scores, business context tags. This enriches the lineage graph with domain-specific information that the orchestrator cannot infer automatically.',
                    },
                    {
                      icon: '🔍',
                      title: 'Impact Analysis (Forward)',
                      desc: 'Given a dataset, trace forward to find all models trained on it. Critical for answering: "If this dataset is corrupted, which production models are affected?" Enables targeted model retraining instead of blanket retraining.',
                    },
                    {
                      icon: '🔙',
                      title: 'Root Cause Analysis (Backward)',
                      desc: 'Given a degraded model, trace backward to find the exact training data, feature computations, and hyperparameters. Enables rapid debugging: "Model v42 degraded because the feature computation changed in commit abc123."',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Content-Addressed Storage for Deduplication</strong>
                    <br />
                    Artifacts are stored with content-addressed keys: <code>s3://artifacts/sha256-abcdef123/data.parquet</code>.
                    If two different DAG runs produce identical output (same content hash), they reference
                    the same S3 object. This saves storage and enables instant equality checks. The lineage
                    system uses content hashes to detect when a reprocessed dataset is identical to a previous
                    version — avoiding unnecessary downstream recomputation. This pattern is borrowed from
                    Git's object storage model and <TechTooltip techId="docker">Docker</TechTooltip> image layers.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MONITORING, ALERTING & SLA MANAGEMENT ============ */}
          <section id="monitoring-sla">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Monitoring, Alerting & SLA Management
                </h2>
                <p>
                  An orchestrator without observability is a black box. At the scale of 10K+ concurrent
                  DAGs and 50K tasks per minute, operators need real-time visibility into system health,
                  pipeline performance, and SLA compliance. The monitoring stack uses{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metrics collection and{' '}
                  <TechTooltip techId="grafana">Grafana</TechTooltip> for visualization.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Key Metrics
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Type</th>
                        <th>Alert Threshold</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>scheduling_latency_p99</td>
                        <td>Histogram</td>
                        <td style={{ color: '#ef4444' }}>&gt; 1 second</td>
                        <td>Measures time from task becoming ready to being dispatched. High latency means the scheduler is overloaded.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>task_throughput_per_min</td>
                        <td>Counter</td>
                        <td style={{ color: '#ef4444' }}>&lt; 30K (60% of capacity)</td>
                        <td>Total tasks dispatched per minute across all schedulers. Dropping throughput indicates a bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>task_queue_depth</td>
                        <td>Gauge</td>
                        <td style={{ color: '#f59e0b' }}>&gt; 5K tasks</td>
                        <td>Number of tasks waiting for resources. Growing queue means workers cannot keep up — trigger autoscaling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>sla_compliance_rate</td>
                        <td>Gauge</td>
                        <td style={{ color: '#ef4444' }}>&lt; 99.9%</td>
                        <td>Percentage of DAG runs completing within their SLA. The primary business metric.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>task_failure_rate</td>
                        <td>Counter</td>
                        <td style={{ color: '#f59e0b' }}>&gt; 5%</td>
                        <td>Percentage of tasks that fail after all retries. Spikes indicate systemic issues (infra failure, bad deploy).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>gpu_utilization_avg</td>
                        <td>Gauge</td>
                        <td style={{ color: '#f59e0b' }}>&lt; 50%</td>
                        <td>Average GPU utilization across the cluster. Low utilization means wasted spend — right-size or consolidate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>dag_run_duration_p95</td>
                        <td>Histogram</td>
                        <td style={{ color: '#f59e0b' }}>&gt; 2x historical avg</td>
                        <td>End-to-end DAG run duration. Regression detection — catches slow tasks before they breach SLA.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  SLA Management System
                </h3>
                <p>
                  The SLA system proactively manages pipeline completion times. Rather than alerting after
                  an SLA is missed (reactive), it predicts SLA breaches and takes corrective action (proactive).
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'SLA Definition',
                      desc: 'Each DAG run has an optional SLA deadline: "complete within 6 hours of trigger time." SLAs are stored in the DAG metadata and inherited by each run. Critical production pipelines (e.g., daily recommendation refresh that must complete by 12:00 UTC) have strict SLAs; experimental pipelines have relaxed or no SLAs.',
                    },
                    {
                      title: 'Predictive SLA Monitoring',
                      desc: 'Every 60 seconds, the SLA monitor evaluates each active DAG run. It calculates: (time_elapsed / estimated_total_time) vs (time_elapsed / sla_deadline). If the run is behind schedule (progress ratio < time ratio), it enters "at-risk" state. Estimated total time uses exponential moving average of the last 10 runs of the same DAG.',
                    },
                    {
                      title: 'Automatic Corrective Action',
                      desc: 'When a DAG run enters "at-risk" state, the system takes graduated action: (1) Priority boost — remaining tasks in the DAG are promoted to the front of the scheduling queue. (2) Resource boost — if tasks are waiting for resources, the autoscaler provisions additional capacity. (3) Alert — the DAG owner receives a notification with the estimated completion time and the bottleneck task.',
                    },
                    {
                      title: 'SLA Breach Handling',
                      desc: 'If a DAG run misses its SLA despite corrective action, the system records the breach with full context: which task was the bottleneck, what resources were consumed, whether there were failures. This data feeds into capacity planning: "We need 20% more GPU capacity on Mondays because the weekly retrain consistently runs long."',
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

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold: Proactive vs Reactive SLA Management</strong>
                    <br />
                    Most candidates describe reactive SLA monitoring: "Alert when the deadline is missed."
                    Describing a proactive system that predicts breaches and takes corrective action demonstrates
                    production ML engineering experience. Say: "We use historical execution data to predict
                    completion time. If a run is tracking behind schedule, we boost its priority and scale up
                    resources before the SLA is missed. The system is self-correcting." This signals senior-level thinking.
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
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if the number of DAGs doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduler CPU Saturation</td>
                        <td>Dependency resolution for 10K+ DAGs requires continuous graph traversal and state evaluation</td>
                        <td>Partition DAGs across scheduler instances using consistent hashing. Each instance handles ~2K DAGs independently.</td>
                        <td>Scheduling latency increases from milliseconds to seconds. Tasks sit idle waiting to be dispatched.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis Memory Pressure</td>
                        <td>1M+ active task states stored in Redis for sub-ms access. Backfill bursts can 3x the working set.</td>
                        <td>Tiered state storage: only active DAG runs in <TechTooltip techId="redis">Redis</TechTooltip>. Completed runs evicted to PostgreSQL after 1 hour. LRU eviction with PG fallback.</td>
                        <td>Redis OOM. Scheduler falls back to PostgreSQL for state lookups, increasing scheduling latency by 10-50x.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Task completion events produced faster than the scheduler can consume during burst periods (large fan-outs)</td>
                        <td>Auto-scale consumer instances. Increase <TechTooltip techId="kafka">Kafka</TechTooltip> partition count. Priority-based consumption: process SLA-critical events first.</td>
                        <td>Downstream tasks delayed. Cascade effect: entire DAGs slow down as dependency resolution lags behind execution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Fragmentation</td>
                        <td>A task needs 4 GPUs but only 2 are available on each of 3 nodes. Total free GPUs = 6, but no single node can satisfy the request.</td>
                        <td>Gang scheduling: reserve GPUs on a single node atomically. Defragmentation: periodically migrate small tasks to consolidate free GPUs.</td>
                        <td>Tasks wait for hours despite aggregate cluster having sufficient GPUs. SLA breaches for GPU-intensive training pipelines.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL Write Contention</td>
                        <td>200K+ state transitions per minute, all writing to the task_runs table</td>
                        <td>Batch writes: buffer state transitions in memory and flush every 100ms. Time-based table partitioning: monthly partitions with automatic pruning.</td>
                        <td>Database connection pool exhausted. State transitions delayed. Scheduler cannot persist progress.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Backfill Resource Starvation</td>
                        <td>A 90-day backfill creates 4,500 tasks that compete with production pipelines for resources</td>
                        <td>Separate resource pools for production vs backfill. Backfill tasks use lower-priority queues and only consume spare capacity. Rate-limit backfill concurrency.</td>
                        <td>Production pipelines miss SLAs because backfill consumed all available GPUs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: "The
                    biggest risk in this design is GPU fragmentation during peak hours. Here is how I would
                    mitigate it with gang scheduling and periodic defragmentation..." This instantly signals
                    production engineering experience.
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
                        <th>Why It Is Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-driven scheduling (vs polling)</td>
                        <td>Sub-second scheduling latency, immediate dependency resolution on task completion</td>
                        <td>Implementation complexity, requires Kafka infrastructure, harder to debug event chains</td>
                        <td>Polling at 5-second intervals adds 2.5 seconds average latency to every task transition. Over a 100-task DAG, that compounds to 250 seconds of pure scheduling overhead. Events eliminate this entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pod-per-task (vs long-running workers)</td>
                        <td>Complete resource isolation, per-task resource configuration, no resource leaks between tasks</td>
                        <td>2-10 second pod startup overhead, higher K8s API server load, more complex networking</td>
                        <td>Long-running workers accumulate state (memory leaks, stale connections). A training task that leaks 1GB of memory per run would crash the worker after 64 runs. Pod-per-task provides a clean environment every time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Redis + PostgreSQL (vs PostgreSQL only)</td>
                        <td>Sub-millisecond state lookups for the scheduler hot path</td>
                        <td>Dual-write consistency complexity, Redis operational overhead, cost of in-memory storage</td>
                        <td>At 833 scheduling decisions per second, each requiring 5-10 state lookups, PostgreSQL adds 5-50ms per query. Redis serves the same in 0.1ms. The 50-500x speedup is non-negotiable for meeting scheduling latency requirements.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed scheduler (vs single scheduler)</td>
                        <td>Linear scalability, no single point of failure for scheduling</td>
                        <td>Partition management complexity, need for consistent hashing and rebalancing, harder to reason about global state</td>
                        <td>A single scheduler tops out at ~5K concurrent DAGs (CPU-bound on dependency resolution). Distributed schedulers handle 10K+ by partitioning DAGs. Since DAGs are independent, partitioning introduces no cross-partition coordination.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spot instances for training (vs all on-demand)</td>
                        <td>60-90% cost reduction on GPU workloads ($3M+ annual savings)</td>
                        <td>Preemption risk requires checkpointing, diversified fleet management, and fallback logic</td>
                        <td>With proper checkpointing (save state every 15 minutes), a spot preemption costs 15 minutes of re-computation. The cost savings of $3M/year far exceed the engineering cost of building preemption handling.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content-addressed artifact storage</td>
                        <td>Automatic deduplication, instant equality checks, immutable artifacts for reproducibility</td>
                        <td>Cannot update an artifact in place (must create new version), more complex garbage collection</td>
                        <td>ML reproducibility requires immutable artifacts. If a model checkpoint could be overwritten, we lose the ability to trace exactly which weights produced a specific prediction. Immutability is a feature, not a limitation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Consistency Model</strong>
                    <br />
                    The orchestrator uses <strong>eventual consistency</strong> for task state visibility
                    (a task may show as "running" in the UI for 1-2 seconds after it completes) but{' '}
                    <strong>strong consistency</strong> for scheduling decisions (the scheduler reads from
                    Redis, which is updated synchronously on task completion). This hybrid approach is
                    critical: eventual consistency in the UI is acceptable (humans cannot perceive 1-second
                    delays), but eventual consistency in the scheduler would cause duplicate task dispatches
                    (two schedulers both thinking a task is still running and dispatching its downstream).
                    <br /><br />
                    The <TechTooltip techId="redis">Redis</TechTooltip> state store is the linearization
                    point — all scheduling decisions use Redis as the source of truth for current task states.{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> is the durable backing store
                    for audit trail and historical analysis. This mirrors the pattern used by Netflix Maestro
                    and Uber Cadence.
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
                  <li><span>1.</span>"Maestro: Netflix's Workflow Orchestrator" - Netflix Tech Blog (2024)</li>
                  <li><span>2.</span>"Apache Airflow Architecture" - Apache Software Foundation Documentation</li>
                  <li><span>3.</span>"Prefect 2.0: Modern Workflow Orchestration" - Prefect Engineering Blog</li>
                  <li><span>4.</span>"Kubeflow Pipelines: ML Workflow Orchestration on Kubernetes" - Google Cloud Documentation</li>
                  <li><span>5.</span>"Metaflow: A Human-Centric Framework for Data Science" - Netflix (2019)</li>
                  <li><span>6.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 10-11 on batch and stream processing</li>
                  <li><span>7.</span>"Cadence: Uber's Workflow Orchestration Engine" - Uber Engineering Blog</li>
                  <li><span>8.</span>"Flyte: Production-Grade ML Orchestration" - Union.ai Documentation</li>
                  <li><span>9.</span>"Argo Workflows: Kubernetes-Native Workflow Engine" - Argoproj Documentation</li>
                  <li><span>10.</span>"Dagster: Cloud-Native Data Pipeline Orchestration" - Dagster Labs Engineering Blog</li>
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
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'grpc', name: 'gRPC', icon: '🔌' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌪️' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'mlflow', name: 'MLflow', icon: '🔬' },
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

export default AIWorkflowOrchestrator;
