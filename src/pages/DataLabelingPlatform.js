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
  { id: 'annotation-interface', label: 'Annotation Interface Design' },
  { id: 'task-workflow', label: 'Task Assignment & Workflow' },
  { id: 'quality-assurance', label: 'Quality Assurance' },
  { id: 'active-learning', label: 'Active Learning Integration' },
  { id: 'workforce', label: 'Workforce Management' },
  { id: 'data-pipeline', label: 'Data Pipeline & Export' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function DataLabelingPlatform() {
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
            <h1 className="problem-detail__title">Design a Data Labeling Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Scale AI, Labelbox, Amazon, Google, Appen</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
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
                    <span className="summary-box__item-value">Design a scalable platform for labeling training data across images, text, video, and audio</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ annotations/day, 50K+ concurrent annotators, petabytes of raw data</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Quality assurance, active learning loops, workforce routing, multi-modal annotation</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Microservices, PostgreSQL, Kafka, Redis, S3, PyTorch, Kubernetes</span>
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
                  A data labeling platform is the backbone of modern machine learning. Every supervised learning
                  model — from self-driving cars to medical image analysis to large language models — requires
                  massive amounts of accurately labeled training data. Companies like Scale AI, Labelbox, and
                  Amazon SageMaker Ground Truth have built platforms that coordinate tens of thousands of human
                  annotators to produce millions of labels daily.
                </p>
                <p>
                  The global data labeling market was valued at <strong>$2.2 billion in 2023</strong> and is
                  projected to reach <strong>$17.1 billion by 2030</strong>. This growth is driven by the
                  explosive demand for labeled data across autonomous vehicles, healthcare AI, natural language
                  processing, and computer vision. Scale AI alone processes over{' '}
                  <strong>1 billion annotations per year</strong> across image bounding boxes, text classification,
                  semantic segmentation, and more.
                </p>
                <p>
                  Designing a data labeling platform tests your ability to combine system design with ML
                  engineering: you must handle massive data pipelines, coordinate human workforce at scale,
                  maintain quality through statistical methods, and integrate active learning loops that make
                  the labeling process increasingly efficient over time.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Data labeling platform design is increasingly popular at ML-focused companies. Unlike
                    traditional system design, this problem requires you to reason about human-in-the-loop
                    systems, quality metrics like inter-annotator agreement, and the feedback loop between
                    ML models and human labelers. Clarify early whether the interviewer wants depth on the
                    annotation tooling, the quality pipeline, or the active learning integration.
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
                  system actually do?</strong> A data labeling platform, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Raw data (images, text, video, audio) enters the platform and gets organized into projects with labeling schemas.</li>
                  <li><strong>Annotation path:</strong> Human annotators receive tasks, apply labels (bounding boxes, classifications, segmentation masks, text spans) through a specialized UI, and submit results.</li>
                  <li><strong>Quality path:</strong> Multiple annotators label the same data, their agreement is measured, disagreements are resolved through review, and golden sets catch low-quality work.</li>
                  <li><strong>Export path:</strong> Validated labels are versioned, converted to ML framework formats, and fed into training pipelines with an active learning feedback loop.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>human-computer asymmetry</strong>. Computers can
                  ingest and process data at millions of items per second, but human annotation throughput
                  is fundamentally bounded — a skilled annotator produces 50-200 labels per hour depending
                  on task complexity. This constraint drives the entire architecture toward maximizing
                  human efficiency and automating everything around the human bottleneck.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When an interviewer hears you identify the human bottleneck as the central constraint,
                    they immediately know you understand what makes this problem unique. Unlike most system
                    design problems where the challenge is scaling compute, here the challenge is scaling
                    human productivity while maintaining quality.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Assurance at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must detect low-quality annotators across millions of labels using statistical methods (Cohen kappa, Krippendorff alpha) while maintaining throughput. False positives waste re-work; false negatives corrupt training data.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active Learning Integration</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Real-time model-in-the-loop that selects the most informative samples for labeling. Requires inference at ingestion time, uncertainty quantification, and dynamic task prioritization — all without slowing the annotation pipeline.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Modal Annotation Interface</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must support pixel-perfect bounding boxes, polygon segmentation, named entity recognition spans, and classification — each with distinct UI/UX requirements, undo/redo, and real-time rendering for large images and video.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Routing and Workforce Management</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Matching annotators to tasks based on skill level, language, domain expertise, and availability. Must balance quality, throughput, and cost — similar to a real-time scheduling problem.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Pipeline and Export</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Converting annotations across formats (COCO, Pascal VOC, YOLO, spaCy) with version control. Must handle schema migrations when labeling ontologies change mid-project.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Ingestion</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Bulk upload and ETL from cloud storage. Well-understood problem with standard tools.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Quality assurance and active learning are the hardest problems.
                  This is where 60% of our design effort should go. An interviewer at Scale AI or Labelbox
                  will spend most of the time probing your quality pipeline and how ML models improve labeling efficiency.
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
                    <strong>10M+ annotations per day</strong> — Each annotation includes metadata, coordinates,
                    classifications, and audit trails. At ~2KB per annotation, that is 20GB of structured data
                    daily. A single PostgreSQL instance handles this comfortably, but we need sharding for
                    multi-tenant isolation and query performance.
                  </li>
                  <li>
                    <strong>50K concurrent annotators</strong> — Each annotator loads images/text, submits
                    annotations, and receives new tasks every 30-120 seconds. This generates ~1,500 task
                    requests per second and ~500 annotation writes per second during peak hours.
                  </li>
                  <li>
                    <strong>Petabytes of raw data</strong> — Images (1-10MB), video frames (5-50MB per second),
                    audio files, and text corpora. Must be stored durably and served with low latency to
                    annotation interfaces worldwide.
                  </li>
                  <li>
                    <strong>Active learning inference</strong> — Model must score uncertainty for incoming
                    data items. At 100K new items per hour, inference must complete within seconds per item.
                    Requires GPU infrastructure separate from the annotation serving path.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Human Bottleneck Principle</strong>
                    Unlike most system design problems, the bottleneck here is not compute or storage — it is
                    human throughput. A single annotator labels 50-200 items per hour. The entire system
                    architecture should be optimized to maximize the value of each human annotation: pre-label
                    with ML models, route tasks to the best-matched annotator, detect quality issues early,
                    and use active learning to ensure every label maximally improves model performance.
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
                        <td>The annotation interface, quality pipeline, active learning inference, and workforce management have completely different scaling profiles. The annotation UI serves real-time requests; the quality pipeline runs batch statistics; the ML inference needs GPUs. Coupling them would waste resources and create deployment bottlenecks.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SOA (Service-Oriented)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Better separation of concerns, but shared databases would create contention between the high-throughput annotation writes and complex quality analysis queries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices + Event-Driven</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Independent services for annotation, quality, ML inference, workforce, and export. Event-driven communication via Kafka enables the active learning feedback loop without coupling services. Each team owns their service end-to-end with independent data stores.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The event-driven microservices architecture is chosen because
                  the system has a natural event flow: data ingested triggers task creation, annotation
                  submission triggers quality checks, quality approval triggers export, and export results
                  trigger active learning re-scoring. Each event kicks off independent processing that
                  should not block the annotator. Kafka provides the durable, ordered event backbone.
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
                      desc: 'Draw the boxes and arrows. Identify services, data stores, and the event-driven communication patterns. This gives the interviewer (and you) a mental map of the entire platform.',
                    },
                    {
                      title: 'Deep-Dive the Annotation Interface',
                      desc: 'Zoom into multi-modal labeling: bounding boxes, segmentation, NER, classification. Design the real-time rendering, undo/redo, and pre-labeling assistance. This is where annotator productivity lives.',
                    },
                    {
                      title: 'Deep-Dive Quality Assurance',
                      desc: 'Design the consensus pipeline, golden set injection, inter-annotator agreement scoring (Cohen kappa), and automated audit triggers. This is the hardest analytical component.',
                    },
                    {
                      title: 'Deep-Dive Active Learning',
                      desc: 'Design the model-in-the-loop: uncertainty sampling, query strategies, and the feedback loop that makes labeling progressively more efficient.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Does the task queue handle 50K concurrent annotators? Does the quality pipeline process 10M annotations per day? Numbers catch wishful thinking.',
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
                    Many candidates treat data labeling as a simple CRUD application with a fancy UI.
                    The real complexity lies in the quality feedback loops, the statistical methods for
                    detecting unreliable annotators, and the ML integration that turns a linear labeling
                    process into an exponentially improving system. If your design does not include
                    inter-annotator agreement, golden sets, and active learning, you have missed the point.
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
                      <li>Support multi-modal annotation: bounding boxes, polygons, segmentation masks, text spans (NER), and classification</li>
                      <li>Project management with configurable labeling ontologies and schemas</li>
                      <li>Task assignment and routing based on annotator skills and availability</li>
                      <li>Multi-stage review workflows: annotate, review, adjudicate</li>
                      <li>Quality assurance with inter-annotator agreement and golden set validation</li>
                      <li>Active learning integration for intelligent sample selection</li>
                      <li>Pre-labeling with ML model predictions to accelerate annotation</li>
                      <li>Export labeled data in standard ML formats (COCO, Pascal VOC, YOLO, spaCy)</li>
                      <li>Version control for labels and labeling ontologies</li>
                      <li>Real-time annotation interface with undo/redo and keyboard shortcuts</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.9% uptime SLA)</li>
                      <li>Annotation interface latency under 100ms for drawing operations</li>
                      <li>Task assignment latency under 2 seconds</li>
                      <li>Support 50K+ concurrent annotators globally</li>
                      <li>Handle petabytes of raw data (images, video, audio, text)</li>
                      <li>Quality metrics computed within 5 minutes of annotation submission</li>
                      <li>Active learning model refresh within 1 hour of new label batches</li>
                      <li>Data security and access control for sensitive datasets (medical, PII)</li>
                      <li>Horizontal scalability for annotation throughput</li>
                      <li>Audit trail for every annotation action (compliance)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Quality metrics within 5 minutes\""}</strong> — This constraint means we cannot
                    run quality analysis as a nightly batch job. We need near-real-time stream processing
                    via <TechTooltip techId="kafka">Kafka</TechTooltip> consumers that compute agreement
                    scores incrementally as annotations arrive. This drives the choice of event-driven
                    architecture over request-response for the quality pipeline.
                    <br /><br />
                    <strong>{"\"Active learning refresh within 1 hour\""}</strong> — The ML model that scores
                    data uncertainty must retrain or fine-tune frequently. This requires a separate GPU
                    cluster managed by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> that can
                    spin up training jobs on-demand without affecting the annotation serving path.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core labeling pipeline: annotation interface, task
                    workflow, quality assurance, active learning, workforce management, and data export.
                    We will not cover the project billing system, annotator payment processing, or the
                    customer-facing dashboard in depth, but will note where they integrate.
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
                    <div className="estimation-card__label">Annotations / Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">50K</div>
                    <div className="estimation-card__label">Concurrent Annotators</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">5PB</div>
                    <div className="estimation-card__label">Raw Data Stored</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~120</div>
                    <div className="estimation-card__label">Annotation Write QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annotation Write QPS</td>
                        <td>10M / 86,400s</td>
                        <td><code>~116</code></td>
                        <td>Moderate write throughput. PostgreSQL handles this, but we need sharding for multi-tenant isolation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Write QPS</td>
                        <td>116 x 5 (peak factor)</td>
                        <td><code>~580</code></td>
                        <td>Peak during business hours across global workforce. Buffering via Kafka smooths spikes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Assignment QPS</td>
                        <td>50K annotators / 60s avg task</td>
                        <td><code>~833</code></td>
                        <td>Must be low-latency. Pre-computed task queues in Redis avoid database queries on the hot path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Annotation Storage</td>
                        <td>10M x 2KB avg per annotation</td>
                        <td><code>~20 GB/day</code></td>
                        <td>Structured data is modest. PostgreSQL with partitioning handles this. The raw data (images, video) is the real storage challenge.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Raw Data Ingestion</td>
                        <td>500K items x 5MB avg</td>
                        <td><code>~2.5 TB/day</code></td>
                        <td>Object storage (S3) is mandatory. Pre-signed URLs avoid proxying through app servers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Media Egress (annotation UI)</td>
                        <td>50K annotators x 60 items/hr x 3MB</td>
                        <td><code>~9 TB/day</code></td>
                        <td>CDN caching critical — popular datasets are labeled by many annotators, yielding high cache hit rates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Pipeline Throughput</td>
                        <td>10M annotations, 3x overlap</td>
                        <td><code>~3.3M quality checks/day</code></td>
                        <td>Stream processing via Kafka consumers. Batch aggregation every 5 minutes for agreement scores.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Human-Bounded System</strong>
                    Unlike Instagram (58K read QPS) or Twitter (300K tweet reads/sec), our write throughput
                    is modest (~120 QPS) because humans produce labels slowly. The real challenge is not
                    raw throughput — it is <strong>maximizing the information value of each annotation</strong> through
                    active learning and quality assurance. Every annotation that is wasted on an easy example
                    or rejected for low quality is money and time lost.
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
                      title: 'Why a Task Queue (Redis)?',
                      desc: 'Constraint: 50K annotators each need a new task within 2 seconds of completing the previous one. If we queried the database for the next available task on every request, we would hit 833 QPS of complex queries (filter by skill, priority, project, and availability). Redis sorted sets provide O(log N) task retrieval, pre-scored by priority. The Workflow Engine pre-populates Redis queues based on project configuration, so task assignment is a simple ZPOPMIN — under 1ms.',
                    },
                    {
                      title: 'Why Kafka (Event Backbone)?',
                      desc: 'Constraint: When an annotator submits a label, 6+ downstream actions must happen: update quality scores, check golden set match, update annotator performance metrics, trigger review if needed, update active learning model, log for audit trail. Synchronous calls would add 500ms+ to the annotation submission. Kafka decouples: the Annotation Service publishes one AnnotationSubmitted event, and each downstream service consumes it independently. If the quality service is slow, annotators are unaffected.',
                    },
                    {
                      title: 'Why PostgreSQL for Annotations (not MongoDB)?',
                      desc: 'Constraint: Quality analysis requires complex aggregation queries — computing inter-annotator agreement across overlapping annotations, joining annotations with annotator skill levels, and filtering by project/task type. These are inherently relational operations. MongoDB would require application-side joins. PostgreSQL with JSONB columns gives us the best of both worlds: relational queries for aggregation, plus flexible JSON for annotation payloads that vary by task type (bounding boxes vs. NER spans vs. classifications).',
                    },
                    {
                      title: 'Why S3 for Raw Data?',
                      desc: 'Constraint: Petabytes of images, video, and audio. Must be durable (11 nines) and accessible globally. No filesystem scales to this. S3 with CloudFront CDN reduces latency for annotators worldwide. Pre-signed URLs let annotators load data directly without proxying through application servers. Lifecycle policies move completed project data to Glacier after 90 days, reducing storage costs by 80%.',
                    },
                    {
                      title: 'Why a Separate ML Inference Service?',
                      desc: 'Constraint: Active learning requires running model inference on every new data item to score uncertainty. This needs GPU instances — fundamentally different hardware from the CPU-bound annotation serving path. Kubernetes allows us to auto-scale GPU pods independently. If we embedded inference in the annotation service, a model that takes 200ms per item would block task assignment for all annotators.',
                    },
                    {
                      title: 'Why Kubernetes (not bare EC2/VMs)?',
                      desc: 'Constraint: The platform has 8+ microservices with wildly different scaling profiles. The annotation UI service needs 50+ replicas during business hours but 5 at night. The ML inference service needs GPU nodes that are expensive — must scale to zero when idle. The quality pipeline needs burst capacity during end-of-shift quality audits. Kubernetes with HPA (Horizontal Pod Autoscaler) manages all of this declaratively.',
                    },
                    {
                      title: 'Why Redis for Caching (not just CDN)?',
                      desc: 'Constraint: Annotation interfaces need sub-100ms response for data loading, task metadata, and labeling schema. CDN caches raw media files, but task metadata (which annotators are assigned, current progress, labeling ontology) changes frequently and cannot be cached at the CDN. Redis caches hot project configurations, annotator profiles, and task metadata with TTLs matched to update frequency.',
                    },
                    {
                      title: 'Why Elasticsearch for Search?',
                      desc: 'Constraint: Project managers need to search across millions of labeled items by label content, annotator, quality score, and metadata. Full-text search on annotation text (NER entities, classifications) combined with numeric filters (quality score > 0.8) is a perfect fit for Elasticsearch. PostgreSQL full-text search works for simple cases but struggles with faceted search across millions of documents.',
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
                    Notice that we did not start with {"\"let's use Kafka\""} or {"\"let's use Kubernetes.\""}
                    We started with constraints (latency, throughput, hardware heterogeneity) and derived
                    the technology choices. This is the difference between a junior engineer who lists
                    technologies and a senior engineer who justifies them. In an interview, the justification
                    IS the answer.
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
                  follows an event-driven <TechTooltip techId="kubernetes">microservices architecture</TechTooltip>{' '}
                  organized around the annotation lifecycle. Data flows from ingestion through annotation,
                  quality review, and export, with an active learning loop feeding back into task prioritization.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(148, 163, 184, 0.1)' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', height: 'auto' }}>
                    {/* Background grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.05)" strokeWidth="0.5" />
                      </pattern>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-amber" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="boxGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(59,130,246,0.15)" />
                        <stop offset="100%" stopColor="rgba(59,130,246,0.05)" />
                      </linearGradient>
                      <linearGradient id="boxGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(16,185,129,0.15)" />
                        <stop offset="100%" stopColor="rgba(16,185,129,0.05)" />
                      </linearGradient>
                      <linearGradient id="boxGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(245,158,11,0.15)" />
                        <stop offset="100%" stopColor="rgba(245,158,11,0.05)" />
                      </linearGradient>
                      <linearGradient id="boxGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(168,85,247,0.15)" />
                        <stop offset="100%" stopColor="rgba(168,85,247,0.05)" />
                      </linearGradient>
                    </defs>
                    <rect width="1100" height="720" fill="url(#grid)" />

                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Data Labeling Platform - High-Level Architecture</text>

                    {/* Row 1: Raw Data + Ingestion */}
                    <rect x="30" y="55" width="150" height="50" rx="8" fill="url(#boxGrad1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="105" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Raw Data</text>
                    <text x="105" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">Images, Video, Text</text>

                    <line x1="180" y1="80" x2="230" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    <rect x="235" y="55" width="160" height="50" rx="8" fill="url(#boxGrad1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="315" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Ingestion Service</text>
                    <text x="315" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">ETL, Validation, S3 Upload</text>

                    <line x1="395" y1="80" x2="445" y2="80" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    <rect x="450" y="55" width="160" height="50" rx="8" fill="url(#boxGrad3)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="530" y="75" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Task Queue</text>
                    <text x="530" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis Sorted Sets</text>

                    <line x1="610" y1="80" x2="660" y2="80" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />

                    {/* Row 1: Annotation Interface */}
                    <rect x="665" y="55" width="180" height="50" rx="8" fill="url(#boxGrad2)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="755" y="75" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Annotation Interface</text>
                    <text x="755" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">BBox, Segmentation, NER</text>

                    {/* Workforce Manager - top right */}
                    <rect x="900" y="55" width="170" height="50" rx="8" fill="url(#boxGrad4)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="985" y="75" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Workforce Manager</text>
                    <text x="985" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">Skills, Routing, Comp</text>

                    {/* Arrow from Workforce to Task Queue */}
                    <path d="M 900 80 L 870 80 L 870 45 L 530 45 L 530 55" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead)" />

                    {/* Row 2: Event Bus (Kafka) */}
                    <rect x="100" y="145" width="900" height="40" rx="8" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="550" y="170" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">Kafka Event Bus — AnnotationSubmitted | QualityScored | ReviewCompleted | ModelUpdated</text>

                    {/* Arrow from Annotation to Kafka */}
                    <line x1="755" y1="105" x2="755" y2="145" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Row 3: Processing Services */}
                    {/* Review Pipeline */}
                    <rect x="30" y="225" width="180" height="65" rx="8" fill="url(#boxGrad1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="120" y="248" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Review Pipeline</text>
                    <text x="120" y="263" textAnchor="middle" fill="#94a3b8" fontSize="9">Multi-stage: Annotate →</text>
                    <text x="120" y="276" textAnchor="middle" fill="#94a3b8" fontSize="9">Review → Adjudicate</text>

                    <line x1="120" y1="185" x2="120" y2="225" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Quality Check */}
                    <rect x="240" y="225" width="180" height="65" rx="8" fill="url(#boxGrad2)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="330" y="248" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Quality Check</text>
                    <text x="330" y="263" textAnchor="middle" fill="#94a3b8" fontSize="9">Inter-annotator Agreement</text>
                    <text x="330" y="276" textAnchor="middle" fill="#94a3b8" fontSize="9">Golden Sets, Audit</text>

                    <line x1="330" y1="185" x2="330" y2="225" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Active Learning */}
                    <rect x="450" y="225" width="180" height="65" rx="8" fill="url(#boxGrad4)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="540" y="248" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Active Learning</text>
                    <text x="540" y="263" textAnchor="middle" fill="#94a3b8" fontSize="9">Uncertainty Sampling</text>
                    <text x="540" y="276" textAnchor="middle" fill="#94a3b8" fontSize="9">Model-in-the-Loop</text>

                    <line x1="540" y1="185" x2="540" y2="225" stroke="#a855f7" strokeWidth="1" markerEnd="url(#arrowhead)" />

                    {/* Annotator Performance */}
                    <rect x="660" y="225" width="180" height="65" rx="8" fill="url(#boxGrad3)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="750" y="248" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Performance Tracker</text>
                    <text x="750" y="263" textAnchor="middle" fill="#94a3b8" fontSize="9">Speed, Accuracy, Skill</text>
                    <text x="750" y="276" textAnchor="middle" fill="#94a3b8" fontSize="9">Level Updates</text>

                    <line x1="750" y1="185" x2="750" y2="225" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead-amber)" />

                    {/* Audit Logger */}
                    <rect x="870" y="225" width="160" height="65" rx="8" fill="url(#boxGrad1)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="950" y="248" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Audit Logger</text>
                    <text x="950" y="263" textAnchor="middle" fill="#94a3b8" fontSize="9">Compliance Trail</text>
                    <text x="950" y="276" textAnchor="middle" fill="#94a3b8" fontSize="9">Action History</text>

                    <line x1="950" y1="185" x2="950" y2="225" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 4: Labeled Dataset */}
                    <rect x="180" y="335" width="240" height="55" rx="8" fill="url(#boxGrad2)" stroke="#10b981" strokeWidth="2" />
                    <text x="300" y="358" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Labeled Dataset</text>
                    <text x="300" y="375" textAnchor="middle" fill="#94a3b8" fontSize="9">Versioned, Quality-Assured Annotations</text>

                    {/* Arrows from Review + Quality to Labeled Dataset */}
                    <line x1="120" y1="290" x2="120" y2="320" stroke="#60a5fa" strokeWidth="1" />
                    <line x1="120" y1="320" x2="220" y2="355" stroke="#60a5fa" strokeWidth="1" markerEnd="url(#arrowhead)" />
                    <line x1="330" y1="290" x2="300" y2="335" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead-green)" />

                    {/* Row 4: ML Pipeline Export */}
                    <rect x="520" y="335" width="240" height="55" rx="8" fill="url(#boxGrad1)" stroke="#3b82f6" strokeWidth="2" />
                    <text x="640" y="358" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">ML Pipeline Export</text>
                    <text x="640" y="375" textAnchor="middle" fill="#94a3b8" fontSize="9">COCO, Pascal VOC, YOLO, spaCy</text>

                    <line x1="420" y1="362" x2="520" y2="362" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Active Learning Loop - curved arrow back up */}
                    <path d="M 540 290 L 540 310 L 50 310 L 50 140 L 100 145" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowhead)" />
                    <text x="60" y="305" fill="#c4b5fd" fontSize="9" fontWeight="600">Active Learning Feedback Loop</text>

                    {/* Project Dashboard */}
                    <rect x="830" y="335" width="200" height="55" rx="8" fill="url(#boxGrad3)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="930" y="358" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Project Dashboard</text>
                    <text x="930" y="375" textAnchor="middle" fill="#94a3b8" fontSize="9">Progress, Metrics, Cost</text>

                    {/* Connect Performance to Dashboard */}
                    <line x1="750" y1="290" x2="750" y2="320" stroke="#f59e0b" strokeWidth="1" />
                    <line x1="750" y1="320" x2="860" y2="355" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrowhead-amber)" />

                    {/* Row 5: Data Stores */}
                    <text x="550" y="430" textAnchor="middle" fill="#f1f5f9" fontSize="14" fontWeight="700">Data Stores</text>

                    <rect x="30" y="450" width="160" height="55" rx="8" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" strokeWidth="1" />
                    <text x="110" y="472" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="110" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">Annotations, Projects, Users</text>

                    <rect x="220" y="450" width="160" height="55" rx="8" fill="rgba(239,68,68,0.08)" stroke="#ef4444" strokeWidth="1" />
                    <text x="300" y="472" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Redis</text>
                    <text x="300" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">Task Queues, Cache, Sessions</text>

                    <rect x="410" y="450" width="160" height="55" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" />
                    <text x="490" y="472" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">S3</text>
                    <text x="490" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">Raw Data, Media, Exports</text>

                    <rect x="600" y="450" width="160" height="55" rx="8" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="680" y="472" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="680" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">Search, Analytics</text>

                    <rect x="790" y="450" width="160" height="55" rx="8" fill="rgba(168,85,247,0.08)" stroke="#a855f7" strokeWidth="1" />
                    <text x="870" y="472" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">MongoDB</text>
                    <text x="870" y="490" textAnchor="middle" fill="#94a3b8" fontSize="9">Audit Logs, Events</text>

                    {/* Row 6: Infrastructure */}
                    <text x="550" y="545" textAnchor="middle" fill="#f1f5f9" fontSize="14" fontWeight="700">Infrastructure</text>

                    <rect x="100" y="565" width="200" height="50" rx="8" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="200" y="585" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Kubernetes Cluster</text>
                    <text x="200" y="600" textAnchor="middle" fill="#94a3b8" fontSize="9">Auto-scaling, Service Mesh</text>

                    <rect x="340" y="565" width="200" height="50" rx="8" fill="rgba(16,185,129,0.06)" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="440" y="585" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">GPU Cluster</text>
                    <text x="440" y="600" textAnchor="middle" fill="#94a3b8" fontSize="9">ML Inference + Training</text>

                    <rect x="580" y="565" width="200" height="50" rx="8" fill="rgba(245,158,11,0.06)" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="680" y="585" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Prometheus + Grafana</text>
                    <text x="680" y="600" textAnchor="middle" fill="#94a3b8" fontSize="9">Monitoring, Alerting</text>

                    <rect x="820" y="565" width="180" height="50" rx="8" fill="rgba(168,85,247,0.06)" stroke="#a855f7" strokeWidth="1" strokeDasharray="4,3" />
                    <text x="910" y="585" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">CDN</text>
                    <text x="910" y="600" textAnchor="middle" fill="#94a3b8" fontSize="9">Media Delivery</text>

                    {/* Legend */}
                    <rect x="30" y="650" width="1040" height="55" rx="8" fill="rgba(15,23,42,0.4)" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
                    <text x="55" y="672" fill="#94a3b8" fontSize="10" fontWeight="600">Legend:</text>
                    <line x1="110" y1="669" x2="145" y2="669" stroke="#60a5fa" strokeWidth="2" />
                    <text x="150" y="673" fill="#94a3b8" fontSize="9">Data Flow</text>
                    <line x1="220" y1="669" x2="255" y2="669" stroke="#10b981" strokeWidth="2" />
                    <text x="260" y="673" fill="#94a3b8" fontSize="9">Quality Flow</text>
                    <line x1="340" y1="669" x2="375" y2="669" stroke="#a855f7" strokeWidth="2" strokeDasharray="6,3" />
                    <text x="380" y="673" fill="#94a3b8" fontSize="9">Active Learning Loop</text>
                    <line x1="510" y1="669" x2="545" y2="669" stroke="#f59e0b" strokeWidth="2" />
                    <text x="550" y="673" fill="#94a3b8" fontSize="9">Workforce/Routing</text>

                    <text x="55" y="695" fill="#94a3b8" fontSize="9">Flow: Raw Data → Ingestion → Task Queue → Annotation Interface → Review Pipeline → Quality Check → Labeled Dataset → ML Pipeline Export</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Ingestion Layer',
                      desc: 'Handles bulk data upload from customer cloud storage (S3, GCS, Azure Blob). Validates file formats, generates thumbnails for preview, runs initial content checks, and publishes DataIngested events to Kafka. Why a separate ingestion service? Because data upload is bursty (customers dump 1M images at once) while annotation is steady-state. Decoupling lets us buffer ingestion without affecting annotators.',
                    },
                    {
                      title: 'Task Queue and Workflow Engine',
                      desc: 'Converts ingested data items into annotation tasks based on project configuration. Tasks are scored by priority (active learning uncertainty, deadline proximity, cost) and placed into Redis sorted sets. The Workflow Engine manages multi-stage flows: initial annotation, peer review, expert adjudication. Why Redis sorted sets? Because ZPOPMIN gives us the highest-priority task in O(log N), and we need this operation 833 times per second.',
                    },
                    {
                      title: 'Annotation Interface (Frontend + BFF)',
                      desc: 'The web-based annotation tool supports bounding boxes, polygon segmentation, semantic segmentation, named entity recognition, and multi-class classification. A Backend-for-Frontend (BFF) service pre-loads data items and pre-labeling predictions. Why a BFF? Because the annotation UI needs data from 4+ services (task metadata, raw data URL, pre-labels, labeling schema). The BFF aggregates these into a single optimized payload, reducing client-side round trips.',
                    },
                    {
                      title: 'Quality and Review Pipeline',
                      desc: 'Consumes AnnotationSubmitted events and runs quality checks: golden set validation (did the annotator match the known answer?), inter-annotator agreement (do overlapping annotations agree?), and statistical outlier detection. Results are published as QualityScored events. Why event-driven? Because quality checks must not block annotation submission. An annotator submits and immediately gets the next task; quality scoring happens asynchronously.',
                    },
                    {
                      title: 'Active Learning Service',
                      desc: 'Maintains an ML model (PyTorch) that scores unlabeled data by prediction uncertainty. High-uncertainty items are prioritized in the task queue. Periodically retrains on newly labeled data. Runs on a dedicated GPU cluster. Why separate from the quality pipeline? Because it has fundamentally different resource requirements (GPU vs CPU) and different update cadence (hourly retraining vs real-time quality checks).',
                    },
                    {
                      title: 'Data Stores',
                      desc: 'Polyglot persistence: PostgreSQL for structured annotation data (ACID for quality queries), Redis for task queues and caching, S3 for raw data and exports, Elasticsearch for search and analytics, MongoDB for high-volume audit logs. Each store is chosen for its specific access pattern — there is no universal database that excels at all of these.',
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

          {/* ============ ANNOTATION INTERFACE DESIGN ============ */}
          <section id="annotation-interface">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎨</span>
                  Annotation Interface Design
                </h2>
                <p>
                  The annotation interface is where human annotators spend 100% of their time. Every
                  millisecond of latency, every extra click, and every confusing UI element directly
                  reduces throughput and increases cost. This is the most product-critical component
                  of the entire platform.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Annotation Types and Their Technical Requirements
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Annotation Type</th>
                        <th>Data Format</th>
                        <th>UI Challenge</th>
                        <th>Technical Approach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Bounding Boxes</td>
                        <td><code>{"[x, y, width, height, class]"}</code></td>
                        <td>Pixel-perfect drawing, real-time resize handles, zoom/pan on large images</td>
                        <td>HTML5 Canvas with WebGL acceleration for images over 4K. Snapping grid optional. Keyboard shortcuts (1-9) for class selection. Auto-save every 5 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Polygon Segmentation</td>
                        <td><code>{"[[x1,y1], [x2,y2], ...]"}</code></td>
                        <td>Free-form polygon with vertex editing, complex shapes with holes</td>
                        <td>Canvas path rendering with hit-testing for vertex selection. Undo/redo stack per polygon. Superpixel-assisted mode: pre-segment with SLIC algorithm on the server, annotator clicks to select regions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Segmentation</td>
                        <td><code>Pixel mask (PNG)</code></td>
                        <td>Painting individual pixels across megapixel images is extremely tedious without assistance</td>
                        <td>Brush tool with SAM (Segment Anything Model) integration: annotator clicks a point, SAM generates the mask. Annotator refines edges. Reduces per-image time from 30 minutes to 2 minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Named Entity Recognition</td>
                        <td><code>{"[start, end, entity_type]"}</code></td>
                        <td>Selecting text spans, handling overlapping entities, long documents</td>
                        <td>Custom text renderer with character-level offset tracking. Highlighting via CSS pseudo-elements for zero-copy rendering. Nested entities supported via layered highlights. Virtual scrolling for documents over 10K words.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Classification</td>
                        <td><code>{"{ class: string, confidence?: number }"}</code></td>
                        <td>Speed is everything — annotators must classify 200+ items per hour</td>
                        <td>Keyboard-only interface: number keys map to classes. Auto-advance to next item on selection. Pre-labeling shows ML prediction; annotator confirms or corrects. Reduces per-item time from 10s to 2s.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Pre-Labeling: ML-Assisted Annotation
                </h3>
                <p>
                  Pre-labeling is the single most impactful feature for reducing annotation cost. An ML
                  model generates initial labels that annotators review and correct rather than creating
                  from scratch. At Scale AI, pre-labeling reduces annotation time by <strong>40-70%</strong> depending
                  on task type and model quality.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Model Inference at Ingestion',
                      desc: 'When raw data is ingested, the Active Learning Service runs inference using the current best model (stored in the model registry). For image tasks, this might be a YOLO model generating bounding box predictions. For text, a fine-tuned BERT generating NER spans. Results are stored alongside the raw data in S3.',
                    },
                    {
                      title: 'Pre-Label Delivery to Annotator',
                      desc: 'When the annotation interface loads a task, it fetches both the raw data and the pre-labels. Pre-labels are rendered as editable annotations with a distinct visual style (dashed borders, lower opacity) to distinguish them from human annotations.',
                    },
                    {
                      title: 'Human Review and Correction',
                      desc: 'The annotator reviews each pre-label: accept (one click), modify (drag/resize), or reject (delete). This shifts the task from creation to verification — cognitively easier and 3-5x faster. The system tracks the accept/modify/reject ratio per model to measure pre-labeling quality.',
                    },
                    {
                      title: 'Feedback Loop',
                      desc: 'Corrections are fed back to the Active Learning Service. Items where the model was wrong are weighted higher in the next training round. Over time, the model improves, pre-labels become more accurate, and annotation speed increases — a virtuous cycle.',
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
                    <strong>Cost Impact of Pre-Labeling</strong>
                    <br />
                    Without pre-labeling: 100 annotations/hour x $0.05/annotation = $5.00/hour per annotator.
                    With pre-labeling: 300 annotations/hour x $0.05/annotation = $15.00/hour per annotator.
                    For a project with 1M annotations, pre-labeling saves <strong>6,667 annotator-hours</strong> (approximately $333K at $50/hour fully-loaded cost).
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Annotation API Design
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
                        <td><code>/api/v1/tasks/next</code></td>
                        <td>Get next task for annotator</td>
                        <td>ZPOPMIN from Redis sorted set. Includes raw data pre-signed URL, pre-labels, and labeling schema. Response under 200ms.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/annotations</code></td>
                        <td>Submit annotation</td>
                        <td>Validates against labeling schema. Writes to PostgreSQL. Publishes AnnotationSubmitted to Kafka. Returns immediately — quality checks are async.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#f59e0b' }}>PATCH</code></td>
                        <td><code>/api/v1/annotations/:id</code></td>
                        <td>Update annotation (review)</td>
                        <td>Used by reviewers. Creates a new version (immutable history). Original annotation preserved for audit.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/tasks/:id/prelabels</code></td>
                        <td>Get ML pre-labels for a task</td>
                        <td>Returns cached pre-labels from S3. Includes model confidence score per label. Client renders differently based on confidence.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/annotations/:id/autosave</code></td>
                        <td>Auto-save partial work</td>
                        <td>Called every 5 seconds during annotation. Prevents data loss on browser crash. Uses Redis for fast writes, persisted to PostgreSQL in background.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Annotation Submission Response
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "annotation_id": "ann_7f3a2b1c",
  "task_id": "task_9e4d5f6a",
  "project_id": "proj_abc123",
  "annotator_id": "user_xyz789",
  "annotation_type": "bounding_box",
  "labels": [
    {
      "label_id": "lbl_001",
      "class": "vehicle",
      "subclass": "sedan",
      "geometry": {
        "type": "bbox",
        "x": 120, "y": 85, "width": 340, "height": 210
      },
      "attributes": {
        "occluded": false,
        "truncated": false,
        "color": "red"
      },
      "confidence": null,
      "source": "human"
    }
  ],
  "time_spent_ms": 23400,
  "pre_label_actions": {
    "accepted": 3,
    "modified": 1,
    "rejected": 0
  },
  "created_at": "2026-02-16T14:30:00Z",
  "version": 1
}`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TASK ASSIGNMENT & WORKFLOW ============ */}
          <section id="task-workflow">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Task Assignment and Workflow Engine
                </h2>
                <p>
                  The Task Assignment and Workflow Engine is the orchestrator of the entire labeling process.
                  It decides which data item goes to which annotator, in what order, and through how many
                  stages of review. A poorly designed workflow engine either wastes annotator time on
                  low-value tasks or lets bad labels through — both are expensive mistakes.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Task Routing Algorithm
                </h3>
                <p>
                  Task routing is a multi-dimensional matching problem. Each task has requirements
                  (skill level, language, domain expertise) and each annotator has capabilities and
                  current availability. The goal is to maximize labeling quality per dollar spent.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def compute_task_priority(task, annotator):
    """Score a task for a specific annotator.
    Higher score = task should be served sooner."""

    # Base priority from active learning uncertainty
    score = task.uncertainty_score * UNCERTAINTY_WEIGHT  # 0.4

    # Deadline urgency (exponential as deadline approaches)
    hours_remaining = (task.deadline - now()).total_hours()
    urgency = 1.0 / max(hours_remaining, 1.0)
    score += urgency * DEADLINE_WEIGHT  # 0.25

    # Skill match (annotator expertise vs task difficulty)
    skill_match = annotator.skill_scores[task.domain]
    score += skill_match * SKILL_WEIGHT  # 0.2

    # Cost efficiency (cheaper annotator for easier tasks)
    if task.difficulty == 'easy' and annotator.tier == 'expert':
        score *= 0.5  # Penalize: don't waste experts on easy tasks

    # Consensus need (tasks needing more annotations get priority)
    remaining_annotations = task.target_overlap - task.current_count
    score += remaining_annotations * CONSENSUS_WEIGHT  # 0.15

    return score`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Stage Workflow
                </h3>
                <p>
                  Every annotation passes through a configurable pipeline of stages. The default
                  three-stage workflow balances quality with throughput:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage 1: Initial Annotation (3x Overlap)',
                      desc: 'Three independent annotators label the same item without seeing each other\'s work. Why three? Statistical reliability: with 2 annotators, a disagreement is a 50/50 toss-up. With 3, we can take majority vote (2-of-3 agreement). Cohen\'s kappa requires at least 2 raters; Fleiss\' kappa generalizes to 3+. The overlap count is configurable per project (1-5x).',
                    },
                    {
                      title: 'Stage 2: Peer Review',
                      desc: 'If all three annotators agree (consensus), the annotation is auto-approved — no human review needed. If there is disagreement, the annotation is routed to a senior reviewer who sees all three annotations side-by-side and selects or merges the best one. Why not always review? Because 70-80% of items reach consensus, and reviewing them would waste expert time.',
                    },
                    {
                      title: 'Stage 3: Expert Adjudication',
                      desc: 'Items that fail peer review (complex disagreements, edge cases) are escalated to domain experts. Expert annotations are also added to the golden set for future quality calibration. This stage handles only 5-10% of items but produces the highest-quality labels and the training data for quality models.',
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
                  Workflow State Machine
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Transition Trigger</th>
                        <th>Next State</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>QUEUED</td>
                        <td>Annotator requests task</td>
                        <td>IN_PROGRESS</td>
                        <td>Lock task, start timer, load data + pre-labels</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IN_PROGRESS</td>
                        <td>Annotation submitted</td>
                        <td>PENDING_CONSENSUS</td>
                        <td>Store annotation, check if overlap target met</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PENDING_CONSENSUS</td>
                        <td>All overlapping annotations received</td>
                        <td>CONSENSUS_MET or NEEDS_REVIEW</td>
                        <td>Compute inter-annotator agreement score</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CONSENSUS_MET</td>
                        <td>Agreement above threshold</td>
                        <td>APPROVED</td>
                        <td>Auto-approve, merge annotations, update quality metrics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NEEDS_REVIEW</td>
                        <td>Reviewer assigned</td>
                        <td>IN_REVIEW</td>
                        <td>Route to senior reviewer with all annotations</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IN_REVIEW</td>
                        <td>Reviewer decision</td>
                        <td>APPROVED or NEEDS_ADJUDICATION</td>
                        <td>Accept best annotation or escalate to expert</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>APPROVED</td>
                        <td>Quality check passed</td>
                        <td>COMPLETED</td>
                        <td>Add to labeled dataset, trigger export pipeline</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Task Locking and Timeout</strong>
                    <br />
                    When an annotator receives a task, it is locked for a configurable timeout (default: 30
                    minutes). If the annotator does not submit within the timeout, the task is automatically
                    released back to the queue. This prevents tasks from being permanently stuck when annotators
                    abandon their session. The lock is implemented as a Redis key with TTL — no distributed
                    lock coordination needed.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUALITY ASSURANCE ============ */}
          <section id="quality-assurance">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">✅</span>
                  Quality Assurance
                </h2>
                <p>
                  Quality assurance is the most critical and technically challenging component of a data
                  labeling platform. Bad labels are worse than no labels — they actively corrupt ML model
                  training, and the damage is often invisible until the model fails in production.
                  The quality pipeline must catch errors with high recall while minimizing false positives
                  that waste reviewer time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Inter-Annotator Agreement (IAA)
                </h3>
                <p>
                  IAA measures how consistently multiple annotators label the same data. It is the
                  primary signal for label quality. If annotators disagree, either the task is ambiguous
                  (ontology problem) or one or more annotators are unreliable (quality problem).
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Formula</th>
                        <th>When to Use</th>
                        <th>Interpretation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{"Cohen's Kappa"}</td>
                        <td><code>{"K = (Po - Pe) / (1 - Pe)"}</code></td>
                        <td>2 annotators, classification tasks</td>
                        <td>{"K > 0.8: excellent. K 0.6-0.8: good. K < 0.4: poor. Accounts for chance agreement — raw accuracy does not."}</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{"Fleiss' Kappa"}</td>
                        <td><code>{"Generalized Cohen's for n > 2 raters"}</code></td>
                        <td>3+ annotators, classification tasks</td>
                        <td>Same scale as Cohen. Used for our default 3x overlap. Computed incrementally as each annotation arrives.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IoU (Intersection over Union)</td>
                        <td><code>{"IoU = Area(A ∩ B) / Area(A ∪ B)"}</code></td>
                        <td>Bounding boxes, segmentation masks</td>
                        <td>{"IoU > 0.7: good agreement. IoU 0.5-0.7: acceptable. IoU < 0.5: significant disagreement. Industry standard for spatial annotations."}</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token-Level F1</td>
                        <td><code>{"F1 = 2 * (P * R) / (P + R)"}</code></td>
                        <td>Named entity recognition (NER)</td>
                        <td>Compares entity spans token by token. Handles partial overlaps better than exact match. Used by spaCy and Hugging Face evaluation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>{"Krippendorff's Alpha"}</td>
                        <td><code>{"Alpha = 1 - Do/De"}</code></td>
                        <td>Mixed data types, missing annotations</td>
                        <td>Most general metric — handles ordinal, interval, and ratio scales. Used when annotation types are complex or annotators label different subsets.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Golden Set Validation
                </h3>
                <p>
                  Golden sets are pre-labeled data items with known ground-truth answers, injected
                  randomly into the annotation queue (typically 5-10% of tasks). Annotators do not
                  know which items are golden. This is the most reliable method for detecting
                  individual annotator quality in real-time.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Golden Set Creation',
                      desc: 'Domain experts label a representative sample of data items. These become the ground truth. The sample must cover all classes, edge cases, and difficulty levels. Typically 500-2000 golden items per project. Stored separately in PostgreSQL with is_golden=true flag.',
                    },
                    {
                      title: 'Random Injection',
                      desc: 'The Task Queue intermixes golden items with regular tasks. The injection rate is configurable (default 7%). The annotator sees no visual difference. The Workflow Engine tracks which items are golden via a hash lookup in Redis — the golden flag is never exposed to the annotation interface.',
                    },
                    {
                      title: 'Real-Time Scoring',
                      desc: 'When an annotator submits a golden item, the Quality Service immediately compares the annotation to ground truth. For classification: exact match. For bounding boxes: IoU threshold. For NER: token-level F1. Results update the annotator\'s rolling accuracy score.',
                    },
                    {
                      title: 'Automated Actions',
                      desc: 'If an annotator\'s golden set accuracy drops below threshold (default: 80%), the system triggers actions: warning notification at 75%, task queue suspension at 70%, mandatory re-training at 65%. All actions are logged for compliance. The annotator\'s recent non-golden annotations are flagged for re-review.',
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
                  Quality Metrics Dashboard
                </h3>

                <div className="estimation-grid" style={{ marginTop: 16 }}>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">0.85</div>
                    <div className="estimation-card__label">{"Target Cohen's Kappa"}</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">92%</div>
                    <div className="estimation-card__label">Golden Set Accuracy</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">0.73</div>
                    <div className="estimation-card__label">Avg IoU (Bbox Tasks)</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">$0.04</div>
                    <div className="estimation-card__label">Cost per Annotation</div>
                  </motion.div>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Quality-Throughput Trade-off</strong>
                    <br />
                    Increasing overlap from 3x to 5x improves quality (higher agreement confidence) but
                    increases cost by 67%. Decreasing overlap to 1x eliminates quality measurement entirely.
                    The optimal overlap depends on task difficulty and downstream model sensitivity. For
                    safety-critical applications (autonomous driving), use 5x overlap with expert adjudication.
                    For bulk classification (sentiment analysis), 3x with majority vote suffices.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ACTIVE LEARNING ============ */}
          <section id="active-learning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🤖</span>
                  Active Learning Integration
                </h2>
                <p>
                  Active learning is the mechanism that transforms data labeling from a linear process
                  into an exponentially improving system. Instead of labeling data randomly, an ML model
                  identifies which unlabeled examples would be most informative if labeled, and those
                  are prioritized. Research shows active learning can achieve the same model accuracy
                  with <strong>30-70% fewer labels</strong> compared to random sampling.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Query Strategies: Which Examples to Label
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Mechanism</th>
                        <th>Best For</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Uncertainty Sampling</td>
                        <td>Select items where model prediction confidence is lowest (entropy maximization)</td>
                        <td>Classification tasks, binary/multi-class</td>
                        <td>Simple and effective but can get stuck on noisy outliers. Combine with diversity sampling to avoid this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Margin Sampling</td>
                        <td>Select items where the gap between top-2 predicted classes is smallest</td>
                        <td>Multi-class classification with many similar classes</td>
                        <td>More focused than entropy — targets the decision boundary between confusing classes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Query-by-Committee</td>
                        <td>Train N models, select items where they disagree most</td>
                        <td>When you can train multiple cheap models (ensemble)</td>
                        <td>Computationally expensive (N models) but captures model uncertainty better than single-model entropy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Core-Set Selection</td>
                        <td>Select items that maximize geometric coverage of the feature space</td>
                        <td>Object detection, image tasks with diverse scenes</td>
                        <td>Ensures diversity. Prevents the system from repeatedly selecting similar hard examples from the same distribution region.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BADGE (Hybrid)</td>
                        <td>Combines uncertainty (gradient magnitude) with diversity (k-means++ in gradient space)</td>
                        <td>General purpose, state-of-the-art</td>
                        <td>More complex to implement. Requires gradient access to model. Best overall performance in benchmarks.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model-in-the-Loop Architecture
                </h3>
                <p>
                  The active learning loop runs continuously, separate from the annotation serving path.
                  It is implemented as a <TechTooltip techId="pytorch">PyTorch</TechTooltip>-based service
                  on a dedicated GPU cluster managed by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Initial Model Bootstrap',
                      desc: 'Start with a pre-trained model (e.g., ResNet-50 for images, BERT for text) or a customer-provided model. Run inference on the entire unlabeled pool to generate initial uncertainty scores. Store scores in PostgreSQL indexed by data_item_id. Time: 1-4 hours for 1M items on 4 GPUs.',
                    },
                    {
                      title: 'Score-Based Task Prioritization',
                      desc: 'The Task Queue Service reads uncertainty scores and uses them as the primary factor in task priority computation. Items with highest uncertainty are served first to annotators. This ensures human time is spent on the examples that will teach the model the most.',
                    },
                    {
                      title: 'Incremental Model Retraining',
                      desc: 'Every hour (configurable), a Kafka consumer triggers a retraining job. The model fine-tunes on newly labeled data (last hour\'s annotations). Uses PyTorch Lightning for distributed training on the GPU cluster. Training takes 15-45 minutes depending on dataset size.',
                    },
                    {
                      title: 'Re-Scoring Unlabeled Pool',
                      desc: 'After retraining, the model re-scores all remaining unlabeled items. Items that were previously high-confidence but are now uncertain (model changed its mind) get prioritized. Items that became high-confidence are de-prioritized. The Task Queue is updated atomically.',
                    },
                    {
                      title: 'Convergence Monitoring',
                      desc: 'Track model accuracy on a held-out validation set after each retraining cycle. When accuracy improvement plateaus (less than 0.1% gain per cycle), the active learning loop has converged — further labeling yields diminishing returns. Alert the project manager to either stop labeling or adjust the ontology.',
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
                  Active Learning Gains: Empirical Results
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Task Type</th>
                        <th>Random Sampling Labels Needed</th>
                        <th>Active Learning Labels Needed</th>
                        <th>Label Reduction</th>
                        <th>Cost Savings (at $0.04/label)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Image Classification</td>
                        <td>100,000</td>
                        <td>35,000</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>65%</td>
                        <td>$2,600</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Object Detection</td>
                        <td>50,000</td>
                        <td>22,000</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>56%</td>
                        <td>$1,120</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NER</td>
                        <td>200,000</td>
                        <td>80,000</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>60%</td>
                        <td>$4,800</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Segmentation</td>
                        <td>20,000</td>
                        <td>12,000</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>40%</td>
                        <td>$320</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Compound Effect</strong>
                    <br />
                    Active learning and pre-labeling multiply each other. Active learning selects the most
                    informative examples (fewer labels needed). Pre-labeling makes each annotation faster
                    (less time per label). Combined, they can reduce total labeling cost by 70-85% compared
                    to naive random-sample-and-label-from-scratch approaches. This is why companies like
                    Scale AI can offer competitive pricing while maintaining quality.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ WORKFORCE MANAGEMENT ============ */}
          <section id="workforce">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Workforce Management
                </h2>
                <p>
                  A data labeling platform is fundamentally a marketplace that matches human labor
                  supply (annotators) with demand (labeling projects). Workforce management handles
                  annotator onboarding, skill assessment, dynamic routing, compensation, and
                  performance tracking. It is the human equivalent of Kubernetes — scheduling
                  the right worker to the right task at the right time.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Annotator Skill Model
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Skill Dimension</th>
                        <th>How Measured</th>
                        <th>Impact on Routing</th>
                        <th>Update Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domain Expertise</td>
                        <td>Golden set accuracy per domain (medical, automotive, retail)</td>
                        <td>Only route domain-specific tasks to qualified annotators</td>
                        <td>Updated per golden set evaluation (every ~15 tasks)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Annotation Speed</td>
                        <td>Rolling average time per annotation type (bbox, NER, classification)</td>
                        <td>Fast annotators handle high-volume projects; slower annotators handle complex ones</td>
                        <td>Updated per annotation submission</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Accuracy Score</td>
                        <td>Composite of golden set accuracy + IAA agreement rate</td>
                        <td>High-accuracy annotators handle safety-critical projects (autonomous driving, medical)</td>
                        <td>Exponential moving average, updated hourly</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Language Proficiency</td>
                        <td>Language test during onboarding + NER golden set per language</td>
                        <td>Route text annotation tasks to native speakers</td>
                        <td>Updated during periodic re-certification</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reliability</td>
                        <td>Task completion rate, no-show rate, session consistency</td>
                        <td>Reliable annotators get priority for deadline-sensitive projects</td>
                        <td>Updated daily based on session metrics</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tiered Workforce Structure
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🌱',
                      title: 'Tier 1: New Annotators',
                      desc: 'Just completed onboarding qualification test. Assigned to easy tasks with high golden set injection rate (15%). Performance is closely monitored for the first 500 annotations. Compensation: base rate. Promotion to Tier 2 at 85% golden accuracy after 500 tasks.',
                    },
                    {
                      icon: '⭐',
                      title: 'Tier 2: Experienced Annotators',
                      desc: 'Demonstrated consistent quality across 500+ tasks. Eligible for medium-difficulty projects. Golden set rate reduced to 7%. Compensation: base + 15% quality bonus. Can specialize in specific domains.',
                    },
                    {
                      icon: '🏆',
                      title: 'Tier 3: Senior Annotators',
                      desc: 'Top 10% accuracy, 2000+ tasks completed. Handle complex tasks, serve as peer reviewers. Golden set rate: 5%. Compensation: base + 30% quality bonus + review bonus. Can train Tier 1 annotators.',
                    },
                    {
                      icon: '🎓',
                      title: 'Tier 4: Domain Experts',
                      desc: 'Subject matter experts (radiologists for medical imaging, linguists for NER). Handle expert adjudication, create golden sets, define labeling guidelines. Compensation: specialist rate (3-5x base). Typically 2-5% of workforce.',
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
                  Compensation Model
                </h3>
                <p>
                  Compensation directly affects annotator quality and retention. A well-designed compensation
                  model aligns annotator incentives with platform goals: high quality and consistent throughput.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def compute_annotator_payout(annotator, period):
    """Compute payment for an annotator over a billing period."""

    base_pay = annotator.annotations_completed * annotator.per_task_rate

    # Quality bonus: reward high golden-set accuracy
    if annotator.golden_accuracy >= 0.90:
        quality_multiplier = 1.30  # 30% bonus
    elif annotator.golden_accuracy >= 0.85:
        quality_multiplier = 1.15  # 15% bonus
    else:
        quality_multiplier = 1.00  # No bonus

    # Speed bonus: reward consistent high throughput
    if annotator.throughput_percentile >= 90:
        speed_bonus = base_pay * 0.10  # 10% speed bonus
    else:
        speed_bonus = 0

    # Review bonus: paid for peer review work
    review_pay = annotator.reviews_completed * annotator.per_review_rate

    total = (base_pay * quality_multiplier) + speed_bonus + review_pay
    return total`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not Pay Per Annotation Only?</strong>
                    <br />
                    Pure per-annotation payment incentivizes speed over quality — annotators rush through
                    tasks, accuracy drops, and the cost of re-work exceeds the savings. The quality multiplier
                    makes it financially optimal for annotators to maintain high accuracy. Scale AI reported
                    that introducing quality bonuses improved golden set accuracy by 12% while reducing
                    annotation re-work by 35%.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA PIPELINE & EXPORT ============ */}
          <section id="data-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Data Pipeline and Export
                </h2>
                <p>
                  The export pipeline is the final step in the labeling lifecycle. It converts
                  quality-assured annotations into formats that ML training pipelines consume.
                  This is deceptively complex: format conversion, version control, incremental
                  exports, and integration with ML frameworks all require careful design.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Export Formats
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Format</th>
                        <th>Used By</th>
                        <th>Structure</th>
                        <th>Supported Annotation Types</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>COCO JSON</td>
                        <td><TechTooltip techId="pytorch">PyTorch</TechTooltip> Detectron2, mmdetection</td>
                        <td>Single JSON with images, annotations, categories arrays</td>
                        <td>Bounding boxes, segmentation (polygon + RLE), keypoints</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pascal VOC XML</td>
                        <td>Legacy detection frameworks, TF Object Detection API</td>
                        <td>One XML file per image with bndbox elements</td>
                        <td>Bounding boxes, segmentation masks (as PNG)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLO TXT</td>
                        <td>Ultralytics YOLO, Darknet</td>
                        <td>One TXT file per image: class x_center y_center width height (normalized)</td>
                        <td>Bounding boxes, oriented boxes, segmentation polygons</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>spaCy JSONL</td>
                        <td>spaCy, Hugging Face Transformers</td>
                        <td>One JSON line per document with entities array</td>
                        <td>Named entity recognition, text classification, relation extraction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>TFRecord</td>
                        <td><TechTooltip techId="tensorflow">TensorFlow</TechTooltip> training pipelines</td>
                        <td>Binary protobuf with serialized examples</td>
                        <td>All types — universal format for TF ecosystem</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Label Version Control
                </h3>
                <p>
                  Labels evolve. Labeling ontologies change mid-project (new class added, class
                  renamed, class merged). Annotators correct mistakes. Reviewers override decisions.
                  Without version control, it is impossible to reproduce a training run or understand
                  why a model behaves differently after re-training.
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Immutable Annotation History',
                      desc: 'Every annotation is stored as an immutable record with a version number. Updates create new versions, never modify existing ones. The current state is always the latest version. This is inspired by Git — the full history is preserved. Implemented using PostgreSQL with a version column and a unique index on (annotation_id, version).',
                    },
                    {
                      title: 'Dataset Snapshots',
                      desc: 'A snapshot captures the state of all annotations in a project at a point in time. Snapshots are cheap — they store a mapping of (data_item_id -> annotation_version) rather than duplicating annotation data. When exporting, you specify a snapshot ID to get a consistent, reproducible dataset.',
                    },
                    {
                      title: 'Ontology Migration',
                      desc: 'When the labeling ontology changes (e.g., "car" split into "sedan" and "SUV"), a migration script updates all existing annotations. The migration creates a new snapshot. Old snapshots still reference the old ontology. This allows training pipelines to compare model performance before and after ontology changes.',
                    },
                    {
                      title: 'Export with Provenance',
                      desc: 'Every exported dataset includes metadata: snapshot ID, annotator IDs, quality scores per annotation, active learning iteration number, and ontology version. This provenance chain enables full reproducibility — given an exported dataset, you can trace every label back to the annotator who created it and the review chain that approved it.',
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
                  Export Pipeline Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class ExportPipeline:
    def export(self, project_id, snapshot_id, format, filters=None):
        """Generate an export in the specified format."""

        # 1. Load snapshot (annotation version mapping)
        snapshot = self.db.get_snapshot(snapshot_id)

        # 2. Query annotations with quality filters
        annotations = self.db.get_annotations(
            project_id=project_id,
            version_map=snapshot.version_map,
            min_quality_score=filters.get('min_quality', 0.0),
            min_agreement=filters.get('min_agreement', 0.0),
        )

        # 3. Convert to target format
        converter = FORMAT_CONVERTERS[format]  # COCO, VOC, YOLO, etc.
        output = converter.convert(annotations, snapshot.ontology)

        # 4. Upload to S3 with versioned key
        s3_key = f"exports/{project_id}/{snapshot_id}/{format}/"
        self.s3.upload(output, s3_key)

        # 5. Generate pre-signed download URL (valid 24h)
        download_url = self.s3.generate_presigned_url(s3_key)

        # 6. Publish ExportCompleted event
        self.kafka.publish('export.completed', {
            'project_id': project_id,
            'snapshot_id': snapshot_id,
            'format': format,
            'item_count': len(annotations),
            'download_url': download_url,
        })

        return download_url`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Integration with ML Training Pipelines
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'Webhook Notifications',
                      desc: 'When an export completes or a quality threshold is met, the platform fires webhooks to customer ML pipelines. This enables automated training: new labels are exported, webhook triggers a SageMaker/Vertex AI training job, model metrics are compared, and the cycle continues.',
                    },
                    {
                      icon: '📡',
                      title: 'Streaming Export via Kafka',
                      desc: 'For customers with real-time training pipelines, annotations can be streamed via a dedicated Kafka topic. Each approved annotation is published as an event, consumed by the customer training infrastructure. Enables continuous training without batch export delays.',
                    },
                    {
                      icon: '🗄️',
                      title: 'Direct S3 Sync',
                      desc: 'Labeled data is written to a customer-owned S3 bucket in the agreed format. Cross-account IAM roles enable secure access without credential sharing. S3 event notifications trigger downstream processing. Most common integration pattern for enterprise customers.',
                    },
                    {
                      icon: '📊',
                      title: 'Dataset Registry Integration',
                      desc: 'Exports include metadata compatible with dataset registries (DVC, Weights & Biases, MLflow). Each export is a versioned dataset that can be tracked across experiments. Enables provenance from labeled data to model version to production deployment.',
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
                    <strong>Export Performance</strong>
                    <br />
                    Exporting 1M annotations in COCO format takes approximately 5 minutes. The bottleneck
                    is <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> query time for fetching
                    annotations (2 min) and JSON serialization (3 min). For larger exports, we use parallel
                    workers that each process a partition of the data and merge results. The export is
                    uploaded to <TechTooltip techId="s3">S3</TechTooltip> as a multipart upload for
                    reliability.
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
                  ask: {"\"What would fail first if traffic doubled?\""}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Task Queue Starvation</td>
                        <td>Active learning model retraining temporarily empties high-priority tasks while re-scoring</td>
                        <td>Double-buffered queues: maintain a fallback queue scored by the previous model while the new model re-scores. Atomic swap when re-scoring completes.</td>
                        <td>Annotators idle for 15-45 minutes during re-scoring. At 50K annotators x $15/hr, that is $12,500/hour of lost productivity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference Bottleneck</td>
                        <td>Large batch ingestion (1M images) overwhelms the active learning inference service</td>
                        <td>Autoscaling GPU pods on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with queue-depth-based HPA. Batch inference with dynamic batching (group items into GPU-optimal batch sizes).</td>
                        <td>New data items sit in queue without uncertainty scores. They get default priority instead of active learning priority — labeling efficiency drops by 40-60%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Pipeline Lag</td>
                        <td>Agreement computation requires all overlapping annotations. If one annotator is slow, the quality check waits.</td>
                        <td>Timeout-based progression: if 2-of-3 annotations are received within 30 minutes, compute partial agreement. Route to review if inconclusive. Never block the pipeline on a single annotator.</td>
                        <td>Annotations pile up in PENDING_CONSENSUS state. Export pipeline has no approved labels. Customer project stalls.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot Partition in PostgreSQL</td>
                        <td>Large projects (10M+ annotations) concentrate writes on a single tenant partition</td>
                        <td>Shard by (project_id, task_id_range). Within-project sharding distributes load across nodes. <TechTooltip techId="redis">Redis</TechTooltip> write-behind cache absorbs burst writes.</td>
                        <td>Write latency exceeds 200ms. Auto-save starts failing. Annotators lose work on browser crashes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CDN Cache Miss Storm</td>
                        <td>New project ingests 1M images. All annotators start simultaneously. Zero cache hits on CDN.</td>
                        <td>Pre-warm CDN by crawling image URLs ahead of project start. Request coalescing at CDN edge for same-URL concurrent requests. Progressive rollout: start with 100 annotators, scale up over 1 hour.</td>
                        <td><TechTooltip techId="s3">S3</TechTooltip> origin overwhelmed. Image loading takes 5-10 seconds instead of 200ms. Annotator productivity drops 50%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Burst of annotation submissions (end of shift) overwhelms quality check consumers</td>
                        <td>Auto-scale consumer pods based on consumer lag metric (exposed via <TechTooltip techId="prometheus">Prometheus</TechTooltip>). Kafka retains messages for 7 days — no data loss during lag.</td>
                        <td>Quality scores are delayed by hours instead of minutes. Project managers see stale quality dashboards. Cannot make timely workforce adjustments.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates you have built real systems. Say: {"\"The biggest risk in this design is task queue starvation during active learning re-scoring. Here is how I would mitigate it with double-buffered queues...\""}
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
                  making the {"\"right\""} choice — it is being able to <strong>articulate what you are giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3x annotation overlap</td>
                        <td>Statistical quality measurement via IAA, majority vote consensus</td>
                        <td>3x annotation cost, 3x annotator time per item</td>
                        <td>Without overlap, there is zero signal for quality. Bad labels silently corrupt training data. The 3x cost is insurance against model failure in production — which costs orders of magnitude more.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-driven quality pipeline</td>
                        <td>Annotation submission is fast (under 100ms). Quality checks do not block annotators.</td>
                        <td>Quality scores are eventually consistent (5-minute delay). Cannot reject annotations synchronously.</td>
                        <td>Annotators produce 200+ annotations per hour. Adding 500ms of synchronous quality checking per annotation would reduce throughput by 25%. Async quality with delayed feedback is far more cost-effective.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Active learning with hourly retraining</td>
                        <td>Model uncertainty scores are fresh. Task prioritization adapts to newly labeled data within 1 hour.</td>
                        <td>GPU cost for hourly training jobs. 15-45 minute window where scores are stale during retraining.</td>
                        <td>Hourly is the sweet spot. Real-time retraining (per annotation) would require always-on GPUs at 10x cost. Daily retraining would leave 8 hours of annotations un-leveraged. The double-buffered queue mitigates the staleness window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PostgreSQL over MongoDB for annotations</td>
                        <td>ACID transactions, complex aggregation queries for quality analysis, JOIN support</td>
                        <td>Less flexible schema evolution, requires JSONB for annotation-type-specific payloads</td>
                        <td>Quality analysis is inherently relational: JOIN annotations with annotators, GROUP BY project, compute statistical aggregates. MongoDB would require application-side joins — slower and harder to maintain. JSONB provides the schema flexibility we need for varying annotation types.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-labeling with ML models</td>
                        <td>40-70% reduction in annotation time. Annotators verify rather than create.</td>
                        <td>Risk of anchoring bias: annotators may accept incorrect pre-labels without careful review</td>
                        <td>Golden sets detect anchoring bias — if annotator accuracy on golden items without pre-labels differs from items with pre-labels, the annotator is over-relying on the model. Mitigation: randomly withhold pre-labels on 10% of items as a control group.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices over monolith</td>
                        <td>Independent scaling of annotation UI, quality pipeline, ML inference, and export</td>
                        <td>Network latency between services, distributed tracing complexity, operational overhead</td>
                        <td>The annotation UI needs 50 CPU pods during business hours. The ML inference service needs 8 GPU pods. The quality pipeline needs burst capacity. Coupling them into one deployment would waste expensive GPU resources on annotation serving, which needs zero GPUs.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Biggest Risk: Garbage In, Garbage Out</strong>
                    <br />
                    The most dangerous failure mode of a data labeling platform is not downtime or slow
                    performance — it is <strong>silently producing bad labels</strong>. If the quality pipeline
                    has a bug or the golden sets are poorly constructed, the platform may report 95% accuracy
                    while the actual label quality is 70%. The downstream ML model trains on corrupted data,
                    fails in production, and the root cause is traced back to the labeling pipeline months later.
                    <br /><br />
                    This is why defense-in-depth quality matters: golden sets + IAA + review stages + active
                    monitoring via <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards. No single
                    quality mechanism is sufficient. They must reinforce each other.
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
                  <li><span>1.</span>{"\"Active Learning Literature Survey\" by Burr Settles (University of Wisconsin-Madison) — The definitive survey on active learning strategies"}</li>
                  <li><span>2.</span>{"\"Data Quality for Machine Learning Tasks\" by Gupta et al. (2021) — Systematic study of label quality impact on model performance"}</li>
                  <li><span>3.</span>{"\"Scale AI Engineering Blog: Building a Data Engine\" — Architecture insights from the largest data labeling platform"}</li>
                  <li><span>4.</span>{"\"Labelbox Architecture: Scaling Human-in-the-Loop ML\" — Technical blog on annotation platform infrastructure"}</li>
                  <li><span>5.</span>{"\"Amazon SageMaker Ground Truth: Building a Data Labeling Service\" (AWS re:Invent) — Design decisions for enterprise-grade labeling"}</li>
                  <li><span>6.</span>{"\"Inter-Annotator Agreement: An Overview\" by Artstein & Poesio (2008) — Comprehensive guide to agreement metrics (Cohen's kappa, Krippendorff's alpha)"}</li>
                  <li><span>7.</span>{"\"Designing Data-Intensive Applications\" by Martin Kleppmann (O'Reilly) — Chapters on event-driven architecture and stream processing"}</li>
                  <li><span>8.</span>{"\"BADGE: Batch Active Learning by Diverse Gradient Embeddings\" (ICLR 2020) — State-of-the-art active learning query strategy"}</li>
                  <li><span>9.</span>{"\"Segment Anything\" by Kirillov et al. (Meta AI, 2023) — Foundation model for interactive segmentation annotation"}</li>
                  <li><span>10.</span>{"\"Prodigy: A Modern Annotation Tool\" by Explosion AI — Design principles for high-throughput annotation interfaces"}</li>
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
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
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

export default DataLabelingPlatform;
