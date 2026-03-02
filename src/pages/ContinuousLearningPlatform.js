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
  { id: 'concept-drift', label: 'Concept Drift Detection' },
  { id: 'incremental-learning', label: 'Incremental / Online Learning' },
  { id: 'retraining-pipeline', label: 'Automated Retraining Pipeline' },
  { id: 'champion-challenger', label: 'Champion-Challenger' },
  { id: 'data-flywheel', label: 'Data Flywheel & Feedback Loops' },
  { id: 'rollback-safety', label: 'Rollback & Safety Mechanisms' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ContinuousLearningPlatform() {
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
            <h1 className="problem-detail__title">Design a Continuous Learning Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Netflix, Uber, Google, Amazon, Spotify</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">ML Engineering</span>
              <span className="tag tag--cloud">AI Architecture</span>
              <span className="tag tag--database">Data Engineering</span>
              <span className="tag tag--caching">Monitoring</span>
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
                    <span className="summary-box__item-value">Design a platform that continuously learns from production data, detects concept drift, and automatically retrains and deploys ML models</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">100M+ predictions/day, 10TB+ daily feature data, 50+ models in production</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Concept drift detection, automated retraining, champion-challenger evaluation, safe rollback</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Kafka, Flink, Spark, MLflow, Kubernetes, Prometheus, Redis, PostgreSQL, S3</span>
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
                  A Continuous Learning Platform is a system that keeps ML models accurate over time by
                  automatically detecting when the real-world data distribution shifts (concept drift),
                  triggering retraining pipelines, validating new model versions, and safely deploying them
                  to production. Unlike traditional ML systems where models are trained once and deployed
                  statically, a continuous learning platform treats model freshness as a first-class concern.
                </p>
                <p>
                  Companies like Netflix, Uber, Google, Amazon, and Spotify operate in domains where user
                  behavior, content catalogs, and market conditions change daily. A recommendation model
                  trained last month on Netflix has already missed thousands of new titles and shifting viewer
                  preferences. Uber{"'"}s demand forecasting model must adapt to new neighborhoods, events, and
                  seasonal patterns. A static model degrades silently — it still returns predictions, but
                  those predictions become increasingly wrong.
                </p>
                <p>
                  This system design problem tests your ability to architect an end-to-end ML platform that
                  closes the feedback loop: <strong>production data feeds back into training, training produces
                  better models, better models improve production predictions</strong>. This is the data flywheel
                  that separates world-class ML organizations from teams that deploy models and hope for the best.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is increasingly popular at ML-heavy companies. The interviewer wants to see
                    that you understand the full lifecycle of an ML model in production — not just training,
                    but monitoring, drift detection, retraining triggers, validation gates, and safe deployment.
                    Start with the problem (why do models degrade?) before jumping to solutions.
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
                  mental model a senior ML engineer or interviewer expects you to follow, step by step.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand Why Models Degrade
                </h3>
                <p>
                  Before designing any system, we must understand the fundamental problem. ML models degrade
                  in production for three reasons:
                </p>
                <ul className="inline-list">
                  <li><strong>Concept drift:</strong> The relationship between features and target changes. Example: during COVID, Uber{"'"}s demand patterns fundamentally shifted — a model trained on 2019 data became useless overnight.</li>
                  <li><strong>Data drift:</strong> The input feature distribution changes even if the underlying relationship stays the same. Example: a new Spotify market launches in a country with completely different music preferences.</li>
                  <li><strong>Label drift:</strong> The target variable distribution changes. Example: a fraud detection model trained when 0.1% of transactions were fraudulent now sees 0.5% due to a new attack vector.</li>
                </ul>
                <p>
                  This decomposition is critical because it reveals that <strong>monitoring prediction accuracy
                  alone is insufficient</strong>. By the time accuracy drops noticeably, the model has been
                  making bad predictions for days or weeks. We need to detect drift proactively, at the
                  input/feature level, before it manifests as degraded business metrics.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer{"'"}s Perspective</strong>
                    When an interviewer hears you distinguish between concept drift, data drift, and label
                    drift, they immediately know you have real-world ML production experience. Most candidates
                    only mention "the model gets worse over time" without understanding the mechanisms.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity to know
                  where to spend our design time:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Sub-Problem</th>
                        <th>Difficulty</th>
                        <th>Why It{"'"}s Hard</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concept Drift Detection</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must detect subtle distribution shifts in high-dimensional feature spaces in near-real-time. False positives trigger unnecessary retraining (wasted compute). False negatives let bad models serve traffic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Automated Retraining Pipeline</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must orchestrate data ingestion, feature engineering, training, hyperparameter tuning, validation, and deployment — all without human intervention. Any step can fail, and failures must be handled gracefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Champion-Challenger Evaluation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Comparing two models in production requires careful traffic splitting, statistical significance testing, and guardrail metric monitoring. Premature promotion of a worse model can cost millions in revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safe Rollback</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Must roll back to previous model version within seconds if new model shows degradation. Requires model versioning, traffic routing, and automated performance gates.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Flywheel</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Closing the prediction-to-label feedback loop. Labels may arrive hours, days, or weeks after prediction. Must match predictions with eventual ground truth reliably.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Concept drift detection is the hardest problem. If you cannot
                  detect when a model is degrading, every other component (retraining, validation, rollback)
                  either fires too often or not often enough. This is where 40% of our design effort should go.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don{"'"}t pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>100M+ predictions/day (~1,160 QPS)</strong> — Each prediction must be logged with
                    features, model version, and timestamp for later drift analysis. At 1KB per log entry,
                    that is 100GB/day of prediction logs alone.
                  </li>
                  <li>
                    <strong>10TB+ daily feature data</strong> — Feature pipelines ingest raw events, compute
                    features, and store them for both serving (low latency) and training (batch). This dual
                    access pattern requires separate storage layers.
                  </li>
                  <li>
                    <strong>50+ models in production</strong> — Each model has its own drift detector,
                    retraining schedule, and validation criteria. The platform must be model-agnostic and
                    support diverse model types (gradient boosting, deep learning, time series).
                  </li>
                  <li>
                    <strong>Sub-5-minute drift detection latency</strong> — A sudden distribution shift (e.g.,
                    a bot attack) must be detected within minutes, not hours. This rules out daily batch
                    analysis and requires streaming drift computation.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    Apache <TechTooltip techId="flink">Flink</TechTooltip> for drift detection not because it is
                    trendy, but because drift detection requires windowed aggregations over unbounded streams
                    with exactly-once semantics. A cron job running every hour cannot catch a sudden distribution
                    shift at 2:37 PM. The constraint forced the choice.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolithic ML Pipeline</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>A single pipeline that handles everything from data ingestion to deployment cannot scale. Drift detection needs real-time streaming; training needs batch GPU compute; serving needs low-latency inference. Coupling them means one slow training job blocks drift detection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Microservices</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each concern (drift detection, retraining, validation, serving) is an independent service communicating via events. Drift Detector publishes a "drift detected" event; Retraining Service consumes it and triggers training. Services scale independently.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fully Serverless</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Works for event triggers and lightweight orchestration but fails for GPU-intensive training jobs (cold starts, memory limits) and stateful stream processing (drift detection requires sliding windows). Hybrid approach: serverless for orchestration, dedicated compute for training and streaming.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The event-driven microservices architecture is chosen because the
                  continuous learning lifecycle is inherently event-driven: a drift event triggers retraining,
                  a training completion event triggers validation, a validation pass event triggers deployment.
                  Each stage has fundamentally different compute requirements (streaming, batch GPU, low-latency
                  serving), making independent scaling essential.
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
                      desc: 'Draw the continuous learning loop: Production Data → Drift Detection → Retrain Trigger → Training Pipeline → Validation → Champion-Challenger → Deployment. This closed loop is the defining characteristic of the system.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into drift detection. Design the statistical tests, windowed comparisons, and sensitivity thresholds. This is where you prove depth in ML systems engineering.',
                    },
                    {
                      title: 'Retraining Pipeline Orchestration',
                      desc: 'Design the DAG-based pipeline that handles data selection, feature computation, model training, hyperparameter tuning, and artifact storage. Define trigger conditions and scheduling.',
                    },
                    {
                      title: 'Validation and Champion-Challenger',
                      desc: 'Define the multi-stage validation gate: offline metrics, shadow scoring, canary deployment, and A/B testing. Each stage filters out progressively more subtle failures.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can Flink process 1,160 predictions/second for drift statistics? Does the retraining pipeline complete within the SLA? Do we have enough GPU capacity for 50 concurrent model trainings?',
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
                    Many candidates jump straight to "we retrain the model every day." This is the naive
                    approach. Daily retraining wastes compute when data is stable and reacts too slowly when
                    data shifts suddenly. The correct approach is <strong>event-driven retraining</strong>:
                    retrain when drift is detected, not on a fixed schedule.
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 20, marginBottom: 16 }}>
                  Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li><strong>Drift Detection:</strong> Continuously monitor feature distributions and model performance metrics. Detect concept drift, data drift, and label drift within 5 minutes of onset.</li>
                  <li><strong>Automated Retraining:</strong> Trigger model retraining based on drift signals, scheduled intervals, or manual requests. Support incremental (online) and full (batch) retraining modes.</li>
                  <li><strong>Model Validation:</strong> Validate new model versions against offline metrics, shadow scoring, and production A/B tests before promotion.</li>
                  <li><strong>Champion-Challenger:</strong> Run new model versions alongside the production champion. Compare performance using statistically rigorous methods.</li>
                  <li><strong>Data Flywheel:</strong> Automatically collect prediction-label pairs, match them across time, and feed them back into the training dataset.</li>
                  <li><strong>Rollback:</strong> Instantly roll back to any previous model version if the new version degrades. Automated performance gates trigger rollback without human intervention.</li>
                  <li><strong>Model Registry:</strong> Version all models, training data snapshots, hyperparameters, and evaluation metrics. Full lineage from data to deployed model.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Non-Functional Requirements
                </h3>
                <ul className="inline-list">
                  <li><strong>Latency:</strong> Drift detection within 5 minutes. Retraining completion within 2 hours. Rollback within 30 seconds.</li>
                  <li><strong>Throughput:</strong> Handle 100M+ predictions/day for drift monitoring. Process 10TB+ daily feature data for retraining.</li>
                  <li><strong>Availability:</strong> 99.9% uptime for the inference serving layer. Retraining pipeline failures must not affect production serving.</li>
                  <li><strong>Scalability:</strong> Support 50+ models with independent lifecycles. Scale training compute elastically based on demand.</li>
                  <li><strong>Observability:</strong> Full audit trail of every model version, drift event, retraining run, and deployment decision.</li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scoping for the Interview</strong>
                    In a 50-minute interview, focus on three areas: (1) drift detection mechanisms and
                    sensitivity tuning, (2) the retraining-validation-deployment pipeline, and (3) the
                    champion-challenger evaluation strategy. The interviewer expects depth on the ML-specific
                    challenges, not generic infrastructure design.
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
                  <span className="content-section__title-icon">📊</span>
                  Capacity Estimation
                </h2>
                <p>
                  Let us derive the infrastructure requirements from the numbers. These calculations
                  determine our technology choices.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction Volume</td>
                        <td>100M/day</td>
                        <td>50 models x 2M predictions/model/day average</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction QPS</td>
                        <td>~1,160 QPS</td>
                        <td>100M / 86,400 seconds. Peak: ~3,500 QPS (3x average)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction Log Storage</td>
                        <td>~100 GB/day</td>
                        <td>100M predictions x 1KB per log entry (features + prediction + metadata)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Data Ingestion</td>
                        <td>~10 TB/day</td>
                        <td>Raw events from application services, aggregated into training features</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Detection Throughput</td>
                        <td>~1,160 events/sec</td>
                        <td>Every prediction must be analyzed for drift. Windowed aggregation over 5-minute windows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Retraining Frequency</td>
                        <td>~5-15 models/day</td>
                        <td>10-30% of models drift-triggered per day + scheduled retrains for remaining</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Compute for Training</td>
                        <td>~50 GPU-hours/day</td>
                        <td>15 retrains x ~3 GPU-hours average per training job (varies by model complexity)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Artifact Storage</td>
                        <td>~50 GB/day</td>
                        <td>15 new model versions x ~3GB average artifact size (model + metadata)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Feedback Latency</td>
                        <td>Minutes to weeks</td>
                        <td>Click-through labels arrive in seconds; purchase conversion in days; churn labels in weeks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why These Numbers Matter</strong>
                    <br />
                    The 100GB/day of prediction logs is the fuel for drift detection. Without logging every
                    prediction with its feature vector, we cannot compare current distributions to training
                    distributions. The 10TB/day of feature data determines our storage tier strategy:
                    hot data in <TechTooltip techId="redis">Redis</TechTooltip> for serving, warm data in{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> for recent training, cold
                    data in <TechTooltip techId="s3">S3</TechTooltip> for full retraining.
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
                      title: 'Why Kafka for Event Backbone?',
                      desc: 'Constraint: Every prediction must be logged for drift analysis, training must be triggered by events, and multiple consumers (drift detector, label matcher, audit logger) need the same data independently. Kafka provides durable, ordered, replayable event streams with exactly-once delivery. If the drift detector crashes, it replays from its last offset — no data loss. A simple message queue (RabbitMQ) would require copying messages to each consumer. Kafka\'s consumer group model handles this natively.',
                    },
                    {
                      title: 'Why Flink for Drift Detection (not Spark Streaming)?',
                      desc: 'Constraint: Sub-5-minute drift detection requires true streaming — processing each event as it arrives, maintaining sliding windows of feature statistics. Spark Structured Streaming uses micro-batches (minimum ~100ms latency per batch), which works but adds complexity for windowed statistical tests. Flink processes events one at a time with native support for event-time windows, watermarks, and stateful computations. For computing running KL-divergence over a sliding window, Flink\'s state management is purpose-built.',
                    },
                    {
                      title: 'Why Airflow for Retraining Orchestration?',
                      desc: 'Constraint: A retraining pipeline is a DAG of dependent tasks: data extraction → feature engineering → training → evaluation → registration → deployment. Each step can fail independently, and we need retry logic, alerting, and dependency management. Airflow models this naturally as a DAG with task-level retries, SLA monitoring, and built-in integration with Spark, Kubernetes, and cloud services. It also provides a UI for operators to inspect failed runs — critical for debugging production ML pipelines.',
                    },
                    {
                      title: 'Why MLflow for Model Registry?',
                      desc: 'Constraint: Every model version must be reproducible. Given a deployed model, we must be able to trace back to the exact training data, hyperparameters, code version, and evaluation metrics. MLflow provides model versioning, artifact storage, experiment tracking, and a model registry with stage transitions (Staging → Production → Archived). The registry is the single source of truth for "which model version is currently serving in production."',
                    },
                    {
                      title: 'Why Kubernetes for Training and Serving?',
                      desc: 'Constraint: Training jobs need GPUs on demand (bursty workload), serving needs CPU/GPU with auto-scaling (steady with peaks), and both need isolation from each other. Kubernetes provides resource scheduling, GPU allocation, horizontal pod autoscaling, and namespace isolation. A failed training job cannot consume resources needed for serving. Kubernetes also enables canary deployments natively — route 5% of traffic to the challenger model while 95% goes to the champion.',
                    },
                    {
                      title: 'Why Redis for Feature Store Serving Layer?',
                      desc: 'Constraint: Online inference requires feature lookups in <5ms. The feature store must serve pre-computed features (user historical aggregates, item embeddings) at prediction time. Redis stores the latest feature vectors in memory with sub-millisecond read latency. The alternative — querying PostgreSQL or S3 at inference time — would add 10-50ms per lookup, unacceptable for real-time recommendation models.',
                    },
                    {
                      title: 'Why Prometheus + Grafana for Monitoring?',
                      desc: 'Constraint: We need real-time visibility into model performance (accuracy, latency, throughput), drift metrics (KL-divergence, PSI scores), and system health (GPU utilization, queue lag). Prometheus scrapes time-series metrics with flexible PromQL queries. Grafana provides dashboards and alerting. Together, they enable automated performance gates: "if accuracy drops below threshold X for Y minutes, trigger rollback." Custom Prometheus metrics let us export ML-specific signals alongside system metrics.',
                    },
                    {
                      title: 'Why S3 for Training Data and Model Artifacts?',
                      desc: 'Constraint: Training datasets can be terabytes. Model artifacts include model weights, preprocessing pipelines, and validation reports — often several GB per version. We need versioned, durable, cost-effective storage. S3 provides unlimited capacity, 11 nines durability, versioning, and lifecycle policies to tier old artifacts to cheaper storage classes. Spark and PyTorch can read directly from S3, avoiding data copying to local storage.',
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
                    Notice that we did not start with "let{"'"}s use Kafka" or "let{"'"}s use Flink." We started
                    with constraints (latency, throughput, exactly-once processing) and derived the technology
                    choices. This is the difference between a junior engineer who lists technologies and a
                    senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  follows an <strong>event-driven continuous learning loop</strong> where production data
                  flows through drift detection, triggers retraining, passes validation gates, and deploys
                  back to production — forming a self-improving cycle.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.15)' }}>
                    {/* Definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowhead-green" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                      <marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                      </marker>
                      <marker id="arrowhead-yellow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                      <linearGradient id="box-gradient-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(59,130,246,0.2)" />
                        <stop offset="100%" stopColor="rgba(59,130,246,0.05)" />
                      </linearGradient>
                      <linearGradient id="box-gradient-green" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(16,185,129,0.2)" />
                        <stop offset="100%" stopColor="rgba(16,185,129,0.05)" />
                      </linearGradient>
                      <linearGradient id="box-gradient-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(139,92,246,0.2)" />
                        <stop offset="100%" stopColor="rgba(139,92,246,0.05)" />
                      </linearGradient>
                      <linearGradient id="box-gradient-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(245,158,11,0.2)" />
                        <stop offset="100%" stopColor="rgba(245,158,11,0.05)" />
                      </linearGradient>
                      <linearGradient id="box-gradient-red" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(239,68,68,0.2)" />
                        <stop offset="100%" stopColor="rgba(239,68,68,0.05)" />
                      </linearGradient>
                    </defs>

                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#f1f5f9" fontSize="16" fontWeight="700">Continuous Learning Platform - Architecture Overview</text>

                    {/* 1. Production Data Source */}
                    <rect x="30" y="60" width="180" height="60" rx="10" fill="url(#box-gradient-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="120" y="85" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Production Data</text>
                    <text x="120" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9">Predictions + Features</text>

                    {/* 2. Kafka Event Bus */}
                    <rect x="280" y="60" width="180" height="60" rx="10" fill="url(#box-gradient-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="370" y="85" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Kafka Event Bus</text>
                    <text x="370" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9">prediction-logs topic</text>

                    {/* 3. Drift Detector */}
                    <rect x="530" y="60" width="180" height="60" rx="10" fill="url(#box-gradient-orange)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="620" y="85" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Drift Detector (Flink)</text>
                    <text x="620" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9">KL-div, PSI, DDM</text>

                    {/* 4. Retrain Trigger */}
                    <rect x="780" y="60" width="180" height="60" rx="10" fill="url(#box-gradient-red)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="870" y="85" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Retrain Trigger</text>
                    <text x="870" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9">Event / Schedule / Manual</text>

                    {/* Arrow: Production → Kafka */}
                    <line x1="210" y1="90" x2="278" y2="90" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Kafka → Drift Detector */}
                    <line x1="460" y1="90" x2="528" y2="90" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Drift Detector → Retrain Trigger */}
                    <line x1="710" y1="90" x2="778" y2="90" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowhead-yellow)" />

                    {/* 5. Training Pipeline (Airflow + Spark) */}
                    <rect x="620" y="180" width="220" height="70" rx="10" fill="url(#box-gradient-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="730" y="205" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Training Pipeline</text>
                    <text x="730" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9">Airflow + Spark + PyTorch</text>
                    <text x="730" y="237" textAnchor="middle" fill="#94a3b8" fontSize="9">Data Prep → Train → Evaluate</text>

                    {/* Arrow: Retrain Trigger → Training Pipeline */}
                    <line x1="870" y1="120" x2="870" y2="155" stroke="#ef4444" strokeWidth="2" />
                    <line x1="870" y1="155" x2="842" y2="178" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead-red)" />

                    {/* 6. Model Registry (MLflow) */}
                    <rect x="620" y="300" width="220" height="60" rx="10" fill="url(#box-gradient-purple)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="730" y="325" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">Model Registry (MLflow)</text>
                    <text x="730" y="342" textAnchor="middle" fill="#94a3b8" fontSize="9">Versioning + Lineage + Artifacts</text>

                    {/* Arrow: Training → Model Registry */}
                    <line x1="730" y1="250" x2="730" y2="298" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* 7. Validation Gate */}
                    <rect x="620" y="410" width="220" height="60" rx="10" fill="url(#box-gradient-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="730" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Validation Gate</text>
                    <text x="730" y="452" textAnchor="middle" fill="#94a3b8" fontSize="9">Offline Metrics + Shadow Scoring</text>

                    {/* Arrow: Model Registry → Validation */}
                    <line x1="730" y1="360" x2="730" y2="408" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* 8. Champion-Challenger */}
                    <rect x="620" y="520" width="220" height="60" rx="10" fill="url(#box-gradient-orange)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="730" y="545" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Champion-Challenger</text>
                    <text x="730" y="562" textAnchor="middle" fill="#94a3b8" fontSize="9">Canary Deploy + A/B Test</text>

                    {/* Arrow: Validation → Champion-Challenger */}
                    <line x1="730" y1="470" x2="730" y2="518" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* 9. Deployment (K8s) */}
                    <rect x="620" y="630" width="220" height="60" rx="10" fill="url(#box-gradient-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="730" y="655" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Production Deployment</text>
                    <text x="730" y="672" textAnchor="middle" fill="#94a3b8" fontSize="9">Kubernetes + Traffic Routing</text>

                    {/* Arrow: Champion-Challenger → Deployment */}
                    <line x1="730" y1="580" x2="730" y2="628" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* Data Flywheel Loop - Left Side */}
                    <text x="100" y="400" textAnchor="middle" fill="#a78bfa" fontSize="12" fontWeight="700">DATA FLYWHEEL</text>

                    {/* Flywheel: Deployment → back to Production Data */}
                    <path d="M 620 660 L 120 660 L 120 125" stroke="#a78bfa" strokeWidth="2" strokeDasharray="8,4" fill="none" markerEnd="url(#arrowhead)" />
                    <text x="300" y="680" textAnchor="middle" fill="#a78bfa" fontSize="9">Predictions feed back as training data</text>

                    {/* Feedback Labels */}
                    <rect x="30" y="180" width="180" height="60" rx="10" fill="url(#box-gradient-green)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="120" y="205" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Label Collection</text>
                    <text x="120" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9">Ground Truth Feedback</text>

                    {/* Arrow: Production → Labels */}
                    <line x1="120" y1="120" x2="120" y2="178" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead-green)" />

                    {/* Feature Store */}
                    <rect x="30" y="300" width="180" height="60" rx="10" fill="url(#box-gradient-blue)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="120" y="325" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Feature Store</text>
                    <text x="120" y="342" textAnchor="middle" fill="#94a3b8" fontSize="9">Redis (online) + S3 (offline)</text>

                    {/* Arrow: Labels → Feature Store */}
                    <line x1="120" y1="240" x2="120" y2="298" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrow: Feature Store → Training Pipeline */}
                    <line x1="210" y1="330" x2="560" y2="215" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowhead)" />
                    <text x="360" y="260" textAnchor="middle" fill="#94a3b8" fontSize="9">Training data</text>

                    {/* Monitoring (Prometheus + Grafana) */}
                    <rect x="280" y="420" width="200" height="60" rx="10" fill="url(#box-gradient-orange)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="380" y="445" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="380" y="462" textAnchor="middle" fill="#94a3b8" fontSize="9">Prometheus + Grafana</text>

                    {/* Arrow: Monitoring ← Deployment */}
                    <line x1="620" y1="650" x2="480" y2="460" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowhead-yellow)" />

                    {/* Rollback Mechanism */}
                    <rect x="280" y="550" width="200" height="60" rx="10" fill="url(#box-gradient-red)" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="380" y="575" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Rollback Controller</text>
                    <text x="380" y="592" textAnchor="middle" fill="#94a3b8" fontSize="9">Performance Gates + Auto-Revert</text>

                    {/* Arrow: Monitoring → Rollback */}
                    <line x1="380" y1="480" x2="380" y2="548" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead-red)" />

                    {/* Arrow: Rollback → Deployment */}
                    <line x1="480" y1="580" x2="618" y2="650" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead-red)" />
                    <text x="530" y="600" textAnchor="middle" fill="#fca5a5" fontSize="9">Revert to champion</text>

                    {/* Pass/Fail Labels on Validation */}
                    <text x="855" y="445" textAnchor="start" fill="#10b981" fontSize="10" fontWeight="600">PASS</text>
                    <text x="855" y="460" textAnchor="start" fill="#ef4444" fontSize="10" fontWeight="600">FAIL → Reject</text>

                    {/* Legend */}
                    <rect x="30" y="500" width="180" height="120" rx="8" fill="rgba(15,23,42,0.8)" stroke="rgba(99,102,241,0.2)" strokeWidth="1" />
                    <text x="120" y="520" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="600">Legend</text>
                    <line x1="50" y1="535" x2="80" y2="535" stroke="#60a5fa" strokeWidth="2" />
                    <text x="90" y="539" fill="#94a3b8" fontSize="9">Data Flow</text>
                    <line x1="50" y1="555" x2="80" y2="555" stroke="#10b981" strokeWidth="2" />
                    <text x="90" y="559" fill="#94a3b8" fontSize="9">Validation Path</text>
                    <line x1="50" y1="575" x2="80" y2="575" stroke="#ef4444" strokeWidth="2" />
                    <text x="90" y="579" fill="#94a3b8" fontSize="9">Rollback Path</text>
                    <line x1="50" y1="595" x2="80" y2="595" stroke="#a78bfa" strokeWidth="2" strokeDasharray="6,3" />
                    <text x="90" y="599" fill="#94a3b8" fontSize="9">Flywheel Loop</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Data Ingestion Layer (Kafka + Feature Store)',
                      desc: 'Every prediction made in production is logged to Kafka with its full feature vector, model version, and timestamp. The Feature Store has two tiers: Redis for real-time feature serving at inference time (<1ms lookups), and S3/Parquet for batch training data. This dual-tier design lets us serve features with microsecond latency while training on terabytes of historical data. Kafka decouples data producers (application services) from consumers (drift detector, training pipeline, audit log).',
                    },
                    {
                      title: 'Drift Detection Layer (Flink)',
                      desc: 'Apache Flink consumes the prediction-log Kafka topic, computes rolling statistics (mean, variance, distribution histograms) over configurable windows (5-minute, 1-hour, 1-day), and compares them to reference distributions stored at training time. Multiple detection algorithms run in parallel: Population Stability Index (PSI) for feature drift, KL-divergence for prediction distribution shifts, and Drift Detection Method (DDM) for error-rate monitoring. Alerts are published back to Kafka as drift-event messages.',
                    },
                    {
                      title: 'Orchestration Layer (Airflow)',
                      desc: 'Airflow listens for drift events on Kafka and triggers retraining DAGs. Each model has its own DAG definition specifying: data window selection, feature engineering steps, training configuration, and validation criteria. Airflow manages task dependencies, retries failed steps, and sends alerts to ML engineers when pipelines fail. It also handles scheduled retraining for models that benefit from periodic updates regardless of detected drift.',
                    },
                    {
                      title: 'Training Layer (Spark + PyTorch/TensorFlow + K8s)',
                      desc: 'Training jobs run on Kubernetes with GPU node pools. Spark handles distributed feature engineering and data preparation. PyTorch or TensorFlow runs the actual model training. Training output includes the model artifact, evaluation metrics on holdout data, and training metadata — all logged to MLflow. Kubernetes provides resource isolation: a large training job cannot starve the serving layer of resources.',
                    },
                    {
                      title: 'Validation & Deployment Layer (MLflow + K8s)',
                      desc: 'New model versions pass through a multi-stage validation gate: (1) Offline metric thresholds on holdout data, (2) Shadow scoring against live traffic to compare with the champion, (3) Canary deployment with 5% traffic, (4) Full rollout. Each stage has automated pass/fail criteria. MLflow tracks the model\'s lifecycle stage (Staging → Canary → Production → Archived). Kubernetes handles traffic splitting for canary and A/B testing via Istio service mesh.',
                    },
                    {
                      title: 'Monitoring & Rollback Layer (Prometheus + Grafana)',
                      desc: 'Prometheus scrapes model serving metrics (latency p50/p99, prediction distributions, error rates) and custom drift metrics exported by Flink. Grafana dashboards provide real-time visibility. Automated alerting rules define performance gates: if the canary model\'s error rate exceeds the champion\'s by more than 2% for 10 minutes, an automatic rollback is triggered. The rollback controller reverts Kubernetes traffic routing to the previous model version within 30 seconds.',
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

          {/* ============ CONCEPT DRIFT DETECTION ============ */}
          <section id="concept-drift">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📉</span>
                  Deep Dive: Concept Drift Detection
                </h2>
                <p>
                  Drift detection is the nervous system of the continuous learning platform. Without
                  reliable drift detection, the platform either retrains too often (wasting compute) or
                  too rarely (serving degraded models). Here we design a multi-layered detection system
                  that balances sensitivity with false-positive rate.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Statistical Tests for Drift Detection
                </h3>
                <p>
                  The drift detector in <TechTooltip techId="flink">Flink</TechTooltip> runs three
                  complementary statistical tests in parallel. Each catches a different type of drift:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Test</th>
                        <th>What It Detects</th>
                        <th>How It Works</th>
                        <th>Sensitivity</th>
                        <th>Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Population Stability Index (PSI)</td>
                        <td>Feature distribution shift</td>
                        <td>Compares binned feature distributions between training reference and current production window. PSI = SUM((actual% - expected%) x ln(actual%/expected%))</td>
                        <td>PSI &lt; 0.1: stable. 0.1-0.25: moderate drift. &gt;0.25: significant drift</td>
                        <td>5-minute windows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KL-Divergence</td>
                        <td>Prediction distribution shift</td>
                        <td>Measures information-theoretic distance between the distribution of model outputs at training time vs. current production. Asymmetric: KL(P||Q) where P=reference, Q=current</td>
                        <td>Threshold varies per model. Typically 0.05-0.2 depending on output space dimensionality</td>
                        <td>5-minute windows</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift Detection Method (DDM)</td>
                        <td>Error rate increase</td>
                        <td>Monitors the model{"'"}s error rate (when ground truth labels are available). Maintains running mean and standard deviation. Warning level: error_rate &gt; mean + 2*std. Drift level: error_rate &gt; mean + 3*std</td>
                        <td>Configurable warning (2-sigma) and drift (3-sigma) thresholds</td>
                        <td>Depends on label arrival speed (minutes to days)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kolmogorov-Smirnov Test</td>
                        <td>General distribution change</td>
                        <td>Non-parametric test comparing CDFs of reference and current distributions. Detects any distributional change without assuming normality</td>
                        <td>p-value &lt; 0.01 after Bonferroni correction for multiple features</td>
                        <td>1-hour windows (needs larger samples)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Page-Hinkley Test</td>
                        <td>Abrupt change point</td>
                        <td>Sequential analysis test that detects a change in the mean of a Gaussian signal. Accumulates deviations from running mean and triggers when cumulative sum exceeds threshold</td>
                        <td>Threshold (delta) controls sensitivity vs. false alarm rate trade-off</td>
                        <td>Near real-time (event-by-event)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Windowed Comparison Architecture
                </h3>
                <p>
                  The drift detector maintains three time windows, each serving a different purpose:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Reference Window (Baseline)',
                      desc: 'Feature distributions computed during training. Stored as histograms (10-100 bins per feature) in Redis for fast access. Updated only when a new champion model is deployed. This is the "healthy" distribution against which all comparisons are made.',
                    },
                    {
                      title: 'Short Window (5 minutes)',
                      desc: 'Captures sudden, abrupt drift. Flink maintains a sliding 5-minute window of feature statistics. Compared against the reference window using PSI and KL-divergence. If drift exceeds threshold, a "drift-warning" event is published immediately. Sensitivity: high (catches bot attacks, sudden market shifts). Risk: higher false-positive rate due to small sample size.',
                    },
                    {
                      title: 'Medium Window (1 hour)',
                      desc: 'Confirms drift detected by the short window and catches gradual drift too subtle for 5-minute windows. If drift persists across 12 consecutive 5-minute windows, a "drift-confirmed" event is published. This two-stage approach reduces false positives by 10x compared to short-window-only detection.',
                    },
                    {
                      title: 'Long Window (24 hours)',
                      desc: 'Captures slow, seasonal drift. Compared against the reference window using KS-test with larger sample sizes. Triggers scheduled retraining even when short/medium windows show no acute drift. Ensures models stay fresh even under gradual distribution evolution.',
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
                  Drift Detection Sensitivity Tuning
                </h3>
                <p>
                  The sensitivity of drift detection is the most important operational parameter in the
                  entire system. Too sensitive, and you retrain constantly, wasting GPU hours and introducing
                  instability. Too insensitive, and degraded models serve bad predictions for days.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Conservative</th>
                        <th>Balanced</th>
                        <th>Aggressive</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PSI Threshold</td>
                        <td>0.25</td>
                        <td>0.15</td>
                        <td>0.10</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KL-Divergence Threshold</td>
                        <td>0.20</td>
                        <td>0.10</td>
                        <td>0.05</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DDM Sigma Multiplier</td>
                        <td>3.5 sigma</td>
                        <td>3.0 sigma</td>
                        <td>2.5 sigma</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Confirmation Windows</td>
                        <td>24 of 24 (1hr)</td>
                        <td>12 of 12 (1hr)</td>
                        <td>6 of 12 (30min)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Expected Retrains/Day</td>
                        <td>0-1</td>
                        <td>1-3</td>
                        <td>3-10</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>False Positive Rate</td>
                        <td>~1%</td>
                        <td>~5%</td>
                        <td>~15%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Detection Latency</td>
                        <td>1-6 hours</td>
                        <td>5-60 minutes</td>
                        <td>5-15 minutes</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Stable domains (search ranking)</td>
                        <td>Most use cases</td>
                        <td>Volatile domains (fraud, pricing)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    If an interviewer asks "How do you tune the drift detection thresholds?", the answer is:
                    start conservative, measure the false-positive rate over 2 weeks, and tighten thresholds
                    until you reach a target retrain frequency (e.g., 1-3 times/day per model). The optimal
                    threshold is domain-specific and model-specific — there is no universal magic number.
                    This shows you understand the operational reality of ML systems.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ INCREMENTAL / ONLINE LEARNING ============ */}
          <section id="incremental-learning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Deep Dive: Incremental / Online Learning
                </h2>
                <p>
                  Not every model retraining requires starting from scratch. Incremental learning updates
                  existing model weights using new data, dramatically reducing training time and compute
                  cost. The choice between full retraining and incremental update depends on the nature
                  of the drift and the model architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Full Retraining vs. Incremental Update
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Full Retraining</th>
                        <th>Incremental Update</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Data</td>
                        <td>Entire historical dataset (months/years)</td>
                        <td>Recent data window only (hours/days)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Training Time</td>
                        <td>Hours (depends on data size and model complexity)</td>
                        <td>Minutes (small data, warm-started weights)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cost</td>
                        <td>High (full training run)</td>
                        <td>Low (few epochs on new data)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Risk of Catastrophic Forgetting</td>
                        <td>None (model sees all data)</td>
                        <td>High (model may forget old patterns)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Best For</td>
                        <td>Major drift, new features, architecture changes</td>
                        <td>Gradual drift, daily updates, real-time adaptation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>When to Use</td>
                        <td>PSI &gt; 0.25 or weekly scheduled refresh</td>
                        <td>PSI 0.10-0.25 or high-frequency updates needed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Mini-Batch Update Strategy
                </h3>
                <p>
                  For models that support gradient-based updates (neural networks, linear models), we use
                  mini-batch incremental learning. The process works as follows:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Load Champion Model Weights (Warm Starting)',
                      desc: 'Instead of random initialization, load the current production model\'s weights as the starting point. This preserves everything the model has already learned. In PyTorch: model.load_state_dict(champion_state_dict). This single step saves 80-90% of training time compared to training from scratch.',
                    },
                    {
                      title: 'Select Recent Training Data Window',
                      desc: 'Pull the most recent N hours/days of labeled data from the Feature Store. The window size is critical: too small (1 hour) and the update is noisy; too large (7 days) and it is no different from full retraining. Typical window: 24-72 hours of data, with sampling to ensure class balance matches the production distribution.',
                    },
                    {
                      title: 'Fine-Tune with Reduced Learning Rate',
                      desc: 'Train for 1-5 epochs with a learning rate 10x lower than the original training run. The reduced learning rate prevents the model from overwriting important learned features with noise from the small update batch. This is identical to transfer learning but applied to the model\'s own future self.',
                    },
                    {
                      title: 'Apply Regularization to Prevent Catastrophic Forgetting',
                      desc: 'Use Elastic Weight Consolidation (EWC) or simple L2 regularization toward the champion weights. This penalizes large deviations from the original model, ensuring the update is a refinement, not a replacement. The regularization strength (lambda) controls the trade-off between plasticity (adapting to new data) and stability (retaining old knowledge).',
                    },
                    {
                      title: 'Validate Against Champion',
                      desc: 'Run the updated model through the same validation gate as a fully retrained model. If it fails, discard it and fall back to scheduled full retraining. Incremental updates are low-cost, so failed attempts are cheap — the system can try again with the next data window.',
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
                  Online Learning for Gradient-Boosted Trees
                </h3>
                <p>
                  Tree-based models (XGBoost, LightGBM) do not support weight updates the same way neural
                  networks do. Instead, we use two incremental strategies:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Add new trees:</strong> Keep the existing ensemble and add N new trees trained
                    on recent data. The new trees correct errors the old ensemble makes on the new distribution.
                    In XGBoost: <code>xgb.train(params, new_data, xgb_model=existing_model)</code>. This grows
                    the ensemble size, so periodically prune old trees to keep inference latency bounded.
                  </li>
                  <li>
                    <strong>Sliding window retraining:</strong> Retrain the full ensemble but only on a rolling
                    window of recent data (e.g., last 30 days). This is not true incremental learning but
                    approximates it by limiting the training data scope. Faster than full historical retraining
                    and naturally adapts to recent patterns.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Choosing the Right Strategy</strong>
                    <br />
                    Use incremental updates for minor drift (PSI 0.10-0.25) — it is 10x cheaper and 5x faster.
                    Use full retraining for major drift (PSI &gt; 0.25), new feature additions, or model
                    architecture changes. The platform supports both modes per model, configured in the model{"'"}s
                    retraining policy. Netflix uses incremental updates for their recommendation models (updated
                    hourly) and full retraining for their content valuation models (updated weekly).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ AUTOMATED RETRAINING PIPELINE ============ */}
          <section id="retraining-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Deep Dive: Automated Retraining Pipeline
                </h2>
                <p>
                  The retraining pipeline is orchestrated by <TechTooltip techId="airflow">Apache Airflow</TechTooltip>{' '}
                  and executes on <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>. Each model has
                  a parameterized DAG that can be triggered by three mechanisms: drift events, scheduled
                  intervals, or manual requests.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Trigger Types and Their Use Cases
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Trigger Type</th>
                        <th>When It Fires</th>
                        <th>Retraining Mode</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Drift-Triggered</td>
                        <td>Drift Detector publishes drift-confirmed event to Kafka</td>
                        <td>Incremental (minor drift) or Full (major drift)</td>
                        <td>Uber{"'"}s demand model detects a new event venue opening, shifting local demand patterns</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scheduled</td>
                        <td>Cron-based schedule (e.g., daily at 3 AM UTC)</td>
                        <td>Full retraining with latest data window</td>
                        <td>Netflix retrains recommendation models daily regardless of drift, capturing new content additions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven</td>
                        <td>External business event (new product launch, catalog update)</td>
                        <td>Full retraining with new catalog data</td>
                        <td>Spotify adds 100K new tracks — the recommendation model must incorporate them</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Manual</td>
                        <td>ML engineer triggers via API or UI</td>
                        <td>Configurable (any mode)</td>
                        <td>Engineer fixes a data quality issue and wants to retrain immediately</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Retraining DAG: Step-by-Step Pipeline
                </h3>
                <p>
                  Each step in the pipeline is an <TechTooltip techId="airflow">Airflow</TechTooltip> task
                  running in an isolated <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> pod.
                  Task isolation ensures that a memory-hungry feature engineering step does not interfere
                  with the subsequent training step.
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Data Selection & Extraction',
                      desc: 'Query the Feature Store (S3/Parquet) for the appropriate training window. For full retraining: last 90 days. For incremental: last 24-72 hours. Apply data quality checks: null rate < 1%, feature value ranges within expected bounds, label distribution check. If data quality fails, abort the pipeline and alert the data engineering team. Runs on Spark cluster for parallel data loading.',
                    },
                    {
                      title: 'Feature Engineering',
                      desc: 'Compute derived features using the same transformation pipeline as online serving (ensuring train-serve consistency). This is critical: if the training pipeline computes features differently than the serving pipeline, the model trains on a different data distribution than it will encounter in production. We use a shared feature transformation library deployed both in Spark (training) and Redis/online (serving).',
                    },
                    {
                      title: 'Data Splitting & Validation',
                      desc: 'Split into train (70%), validation (15%), and holdout test (15%). Use temporal splitting, not random: the test set contains the most recent data to simulate production conditions. Validate that the split distributions match the overall distribution — a split where all fraud labels end up in the test set is useless.',
                    },
                    {
                      title: 'Model Training',
                      desc: 'Execute training using PyTorch or TensorFlow on GPU nodes. For incremental updates: load champion weights, fine-tune for 1-5 epochs with reduced learning rate. For full retraining: train from scratch with hyperparameter configuration from the model registry. Training metrics (loss curves, learning rate schedule) are logged to MLflow in real-time for monitoring.',
                    },
                    {
                      title: 'Hyperparameter Tuning (Optional)',
                      desc: 'For full retraining, optionally run a hyperparameter search using Bayesian optimization (Optuna). Searches over learning rate, regularization strength, architecture variants. Runs in parallel on multiple Kubernetes pods. Time-boxed to 2 hours maximum. For incremental updates, hyperparameters are inherited from the champion model — tuning would negate the speed advantage.',
                    },
                    {
                      title: 'Model Evaluation & Registration',
                      desc: 'Evaluate on the holdout test set. Compute all relevant metrics: AUC, precision, recall, F1, calibration, and business-specific metrics (e.g., revenue per prediction for pricing models). Compare against the champion model\'s metrics on the same test set. Register the model artifact, metrics, and training metadata in MLflow. Transition model stage to "Staging."',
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
                  Retraining Frequency Analysis
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Type</th>
                        <th>Typical Frequency</th>
                        <th>Trigger</th>
                        <th>Why This Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendations</td>
                        <td>Hourly (incremental) + Daily (full)</td>
                        <td>Scheduled + Drift</td>
                        <td>User preferences and content catalog change rapidly. Netflix retrains hourly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Detection</td>
                        <td>Every 4-6 hours</td>
                        <td>Drift-triggered</td>
                        <td>Fraud patterns evolve as attackers adapt. Fast retraining catches new attack vectors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demand Forecasting</td>
                        <td>Daily</td>
                        <td>Scheduled + Event</td>
                        <td>Demand patterns shift with day-of-week, weather, and events. Daily captures these cycles.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Ranking</td>
                        <td>Weekly</td>
                        <td>Scheduled</td>
                        <td>Query patterns are relatively stable. Weekly retraining captures gradual vocabulary evolution.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Moderation</td>
                        <td>On-demand + Weekly</td>
                        <td>Event (new policy) + Scheduled</td>
                        <td>Policy changes require immediate retraining. Otherwise, moderation categories evolve slowly.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Pipeline Failure Handling</strong>
                    <br />
                    The retraining pipeline will fail. Data sources go down, GPU nodes run out of memory,
                    training diverges. The critical design principle: <strong>a failed retraining pipeline must
                    never affect the production model</strong>. The champion continues serving. Airflow retries
                    failed tasks 3 times with exponential backoff. If all retries fail, an alert is sent to the
                    ML engineering on-call. The system is designed so that the worst case of a failed retrain
                    is a slightly stale model, not an outage.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CHAMPION-CHALLENGER ============ */}
          <section id="champion-challenger">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🏆</span>
                  Deep Dive: Model Validation and Champion-Challenger
                </h2>
                <p>
                  The validation gate is the safety net that prevents bad models from reaching production.
                  It implements a multi-stage funnel: each stage is progressively more expensive but also
                  more realistic. Most bad models are caught early (cheap), while subtle regressions are
                  caught by live traffic testing (expensive but definitive).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Four-Stage Validation Funnel
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage 1: Offline Metric Thresholds',
                      desc: 'Compare the challenger model\'s metrics on the holdout test set against absolute thresholds. Example: AUC must be > 0.85, calibration error < 0.02, latency p99 < 50ms. This catches obvious failures: training divergence, data bugs, feature mismatches. Cost: zero (uses saved test data). Time: seconds. Failure rate: ~20% of candidates fail here.',
                    },
                    {
                      title: 'Stage 2: Relative Improvement Gate',
                      desc: 'Compare the challenger against the champion on the SAME holdout set. The challenger must match or exceed the champion on primary metrics (AUC, revenue) and not regress more than 1% on secondary metrics (latency, calibration). This catches models that meet absolute thresholds but are actually worse than the current champion. Cost: one additional inference pass. Time: minutes.',
                    },
                    {
                      title: 'Stage 3: Shadow Scoring (Dark Launch)',
                      desc: 'Deploy the challenger alongside the champion in production. Both models receive every request, but only the champion\'s predictions are served to users. The challenger\'s predictions are logged and compared. Run for 1-4 hours. This catches issues invisible in offline testing: feature pipeline mismatches, data freshness issues, edge cases in production traffic. Cost: 2x inference compute during shadow period.',
                    },
                    {
                      title: 'Stage 4: Canary Deployment & A/B Test',
                      desc: 'Route 5% of production traffic to the challenger. Monitor business metrics (click-through rate, conversion, revenue) and operational metrics (latency, error rate) in real-time. Use sequential hypothesis testing (not fixed-horizon) to determine statistical significance as data accumulates. Run for 2-24 hours depending on traffic volume. If the challenger wins, gradually increase traffic: 5% → 25% → 50% → 100%.',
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
                  Champion-Challenger Comparison Methods
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Method</th>
                        <th>How It Works</th>
                        <th>Statistical Rigor</th>
                        <th>Time to Decision</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Interleaving</td>
                        <td>Blend champion and challenger recommendations in a single list. Track which model{"'"}s items get engaged with more.</td>
                        <td>High (controls for position bias)</td>
                        <td>Hours (very sample efficient)</td>
                        <td>Recommendation and ranking models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>A/B Test (Fixed Horizon)</td>
                        <td>Split traffic 50/50 (or 95/5 for canary). Compare metrics after a fixed time period.</td>
                        <td>High (if sample size is pre-computed)</td>
                        <td>Days (needs sufficient sample size)</td>
                        <td>Any model with clear success metrics</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sequential Testing</td>
                        <td>Continuously evaluate as data arrives using spending functions (alpha-spending). Stop early if the result is conclusive.</td>
                        <td>High (controls type-I error across peeks)</td>
                        <td>Hours to days (data-dependent)</td>
                        <td>High-frequency decisions with cost per sample</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Armed Bandit</td>
                        <td>Dynamically allocate more traffic to the better-performing model using Thompson Sampling or UCB.</td>
                        <td>Medium (minimizes regret, not p-values)</td>
                        <td>Continuous (converges over time)</td>
                        <td>Revenue-sensitive applications where regret minimization matters more than statistical certainty</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shadow Scoring</td>
                        <td>Both models score every request. Only champion serves. Compare prediction distributions and accuracy when labels arrive.</td>
                        <td>Medium (no user impact, but may miss interaction effects)</td>
                        <td>Hours</td>
                        <td>Risk-averse deployments (fraud, safety)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Validation Metrics by Model Type
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Type</th>
                        <th>Primary Metric</th>
                        <th>Guardrail Metrics</th>
                        <th>Business Metric</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendation</td>
                        <td>NDCG@10, MAP</td>
                        <td>Latency p99 &lt; 100ms, diversity score</td>
                        <td>Click-through rate, engagement time</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Detection</td>
                        <td>Precision@95%-recall</td>
                        <td>False positive rate &lt; 0.1%, latency &lt; 20ms</td>
                        <td>Dollar amount of fraud prevented</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demand Forecasting</td>
                        <td>MAPE, RMSE</td>
                        <td>Forecast bias &lt; 2%, coverage probability</td>
                        <td>Revenue from dynamic pricing accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Search Ranking</td>
                        <td>NDCG@5, MRR</td>
                        <td>Query latency &lt; 200ms, zero-result rate</td>
                        <td>Search success rate, conversion from search</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just Use Offline Metrics?</strong>
                    <br />
                    Offline metrics on holdout data can be misleading. A model might have higher AUC on the
                    test set but lower click-through rate in production because: (1) the holdout set does not
                    capture real-time feature freshness, (2) user behavior changes in response to different
                    recommendations (feedback loops), or (3) latency increases reduce user engagement. Shadow
                    scoring and A/B testing are the only ways to measure true production impact.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DATA FLYWHEEL ============ */}
          <section id="data-flywheel">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔁</span>
                  Deep Dive: Data Flywheel and Feedback Loops
                </h2>
                <p>
                  The data flywheel is what transforms a static ML system into a self-improving one.
                  The core loop is: <strong>model makes predictions → predictions generate user interactions
                  → interactions become labels → labels improve the next model version</strong>. The faster
                  this loop spins, the faster the model improves.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  The Prediction-to-Label Pipeline
                </h3>
                <p>
                  The hardest part of the flywheel is matching predictions with their eventual ground truth
                  labels. Labels arrive at different speeds depending on the domain:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Domain</th>
                        <th>Prediction</th>
                        <th>Label Source</th>
                        <th>Label Delay</th>
                        <th>Matching Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recommendations</td>
                        <td>"User will click this item"</td>
                        <td>Click/no-click event</td>
                        <td>Seconds</td>
                        <td>Join on (user_id, item_id, session_id) within 30-minute window</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Fraud Detection</td>
                        <td>"Transaction is fraudulent"</td>
                        <td>Chargeback or investigation</td>
                        <td>Days to weeks</td>
                        <td>Async join on transaction_id. Labels trickle in over 30 days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Demand Forecasting</td>
                        <td>"Demand for area X at time T"</td>
                        <td>Actual demand observed</td>
                        <td>Hours</td>
                        <td>Join on (area_id, time_bucket). Available after the predicted time window passes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Churn Prediction</td>
                        <td>"User will churn in 30 days"</td>
                        <td>User cancellation event</td>
                        <td>30+ days</td>
                        <td>Join on user_id with 30-day observation window. Most expensive label to collect.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Moderation</td>
                        <td>"Content violates policy"</td>
                        <td>Human reviewer decision</td>
                        <td>Hours to days</td>
                        <td>Join on content_id. Human review queue prioritized by model uncertainty.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Feedback Loop Architecture
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Prediction Logging',
                      desc: 'Every prediction is logged to Kafka with: prediction_id (UUID), model_version, timestamp, feature_vector, prediction_output, confidence_score. The prediction_id is the join key for later label matching. Features are logged at prediction time (not re-computed later) to avoid train-serve skew in the feedback data.',
                    },
                    {
                      title: 'Label Collection',
                      desc: 'Ground truth labels arrive asynchronously from multiple sources: user interaction events (clicks, purchases), delayed outcomes (chargebacks, cancellations), human annotations (content review). Each label event includes the prediction_id it corresponds to, enabling reliable matching. For some domains (churn), we infer negative labels from the absence of an event within a time window.',
                    },
                    {
                      title: 'Prediction-Label Joining',
                      desc: 'A Flink streaming job performs temporal joins between prediction logs and label events. For fast labels (clicks): windowed join within 30 minutes. For slow labels (chargebacks): the join runs as a daily Spark batch job that matches labels arrived in the last 24 hours against their corresponding predictions. Unmatched predictions are either: labeled as negative (implicit feedback) or excluded (censored data).',
                    },
                    {
                      title: 'Training Dataset Construction',
                      desc: 'Matched prediction-label pairs are written to the training data lake (S3/Parquet). Each record contains: features (from prediction time), label (from label collection), model_version (which model made the prediction), timestamp. The Feature Store indexes this data for efficient time-range queries by model_id and date range.',
                    },
                    {
                      title: 'Flywheel Acceleration',
                      desc: 'Active learning strategies accelerate the flywheel. The model identifies predictions where it is least confident (highest uncertainty) and routes those examples to human reviewers for labeling. This produces the most informative training examples per label dollar spent. For content moderation at Google, active learning reduced the number of human labels needed by 60% while maintaining the same model quality.',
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
                    <strong>Feedback Loop Pitfall: Self-Reinforcing Bias</strong>
                    <br />
                    A dangerous failure mode: the model recommends item A → users click A (because it was
                    shown, not because it was best) → "click" label reinforces A → model recommends A even
                    more. This creates a filter bubble where the model only learns about items it already
                    recommends. Mitigation: inject exploration traffic (5-10% random/diverse recommendations)
                    to collect unbiased labels. Amazon uses Thompson Sampling to balance exploitation
                    (recommending what the model thinks is best) with exploration (collecting data on
                    uncertain items).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ ROLLBACK & SAFETY ============ */}
          <section id="rollback-safety">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Deep Dive: Rollback and Safety Mechanisms
                </h2>
                <p>
                  The rollback system is the last line of defense. Even with multi-stage validation, bad
                  models can reach production: a subtle interaction between the new model and a concurrent
                  feature pipeline change, or a data quality issue that manifests only under peak load.
                  The rollback mechanism must be automatic, fast, and reliable.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Performance Gates: Automated Rollback Triggers
                </h3>
                <p>
                  Performance gates are real-time rules monitored by <TechTooltip techId="prometheus">Prometheus</TechTooltip>{' '}
                  and enforced by the rollback controller. Each gate defines a condition that, if violated,
                  triggers an automatic rollback to the previous champion model.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Gate</th>
                        <th>Condition</th>
                        <th>Evaluation Window</th>
                        <th>Rollback Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Rate Gate</td>
                        <td>Prediction error rate &gt; champion + 2% for 10 minutes</td>
                        <td>Rolling 10-minute window</td>
                        <td>&lt; 30 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Gate</td>
                        <td>p99 latency &gt; 2x champion p99 for 5 minutes</td>
                        <td>Rolling 5-minute window</td>
                        <td>&lt; 30 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prediction Distribution Gate</td>
                        <td>KL-divergence of outputs vs. champion &gt; 0.5</td>
                        <td>Rolling 15-minute window</td>
                        <td>&lt; 60 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Business Metric Gate</td>
                        <td>Revenue/CTR/conversion drops &gt; 5% vs. champion</td>
                        <td>Rolling 1-hour window</td>
                        <td>&lt; 60 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Crash Gate</td>
                        <td>Model serving pod crash rate &gt; 1% or OOM kills detected</td>
                        <td>Any occurrence</td>
                        <td>&lt; 15 seconds</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Null Prediction Gate</td>
                        <td>Null/empty prediction rate &gt; 0.1%</td>
                        <td>Rolling 5-minute window</td>
                        <td>&lt; 30 seconds</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Canary Deployment Strategy
                </h3>
                <p>
                  Canary deployment limits the blast radius of a bad model. Instead of deploying to 100%
                  of traffic immediately, we gradually increase exposure:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Shadow (0% live traffic)',
                      desc: 'Challenger receives all requests but responses are discarded. Only champion serves users. Duration: 1-2 hours. Purpose: validate that the model loads correctly, handles all input shapes, and does not crash under production load. Catches: serialization errors, missing feature handling, memory leaks.',
                    },
                    {
                      title: 'Phase 2: Canary (5% live traffic)',
                      desc: 'Route 5% of traffic to the challenger via Kubernetes Istio traffic splitting. Monitor all performance gates in real-time. Duration: 2-4 hours. If any gate triggers, automatic rollback to 0% and champion serves all traffic. This limits exposure: if the challenger is catastrophically bad, only 5% of users are affected for a few minutes before rollback.',
                    },
                    {
                      title: 'Phase 3: Ramp (5% → 25% → 50%)',
                      desc: 'If performance gates pass at 5%, increase to 25%. Wait 1-2 hours. If gates still pass, increase to 50%. At each stage, re-evaluate statistical significance of the A/B comparison. The ramp can be paused or reversed at any point. Each step doubles the confidence in the challenger.',
                    },
                    {
                      title: 'Phase 4: Full Promotion (100%)',
                      desc: 'Once the challenger has served 50% of traffic for 2+ hours with passing gates and statistically significant improvement, promote to 100%. The old champion is archived in MLflow (not deleted — it remains available for instant rollback for 30 days). The challenger becomes the new champion. Update the reference distributions for drift detection.',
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
                  Rollback Implementation
                </h3>
                <p>
                  The rollback mechanism operates at the <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  traffic routing layer, not the model deployment layer. This distinction is critical for
                  achieving sub-30-second rollback times:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Traffic routing rollback (fast, &lt;30s):</strong> The previous champion model{"'"}s
                    pods are still running during the canary phase. Rollback simply changes the Istio
                    VirtualService weight from 95/5 to 100/0. No model loading, no container startup. This
                    is a configuration change, not a deployment. Kubernetes applies it in seconds.
                  </li>
                  <li>
                    <strong>Model deployment rollback (slower, ~5 min):</strong> If the champion pods were
                    already scaled down, we must redeploy from the model artifact stored in{' '}
                    <TechTooltip techId="s3">S3</TechTooltip> via <TechTooltip techId="mlflow">MLflow</TechTooltip>.
                    Kubernetes pulls the container image, loads the model weights into memory, and starts
                    serving. This takes 2-5 minutes depending on model size.
                  </li>
                  <li>
                    <strong>Hot standby:</strong> To guarantee sub-30-second rollback even after full
                    promotion, we keep the previous champion{"'"}s pods running at minimum scale (1 replica)
                    for 24 hours after promotion. This "warm spare" can absorb traffic instantly while
                    additional replicas scale up.
                  </li>
                </ul>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Golden Rule of ML Deployment</strong>
                    <br />
                    The rollback mechanism must be tested as rigorously as the deployment mechanism. Run
                    regular "rollback drills" — intentionally deploy a known-bad model version to a test
                    environment and verify that automated rollback fires correctly within the SLA. Netflix
                    runs these drills weekly. A rollback mechanism that has never been tested is a rollback
                    mechanism that does not work.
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
                  Every distributed system has bottlenecks. Identifying them proactively and designing
                  mitigations demonstrates senior engineering maturity.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>Failure Mode if Unmitigated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Drift detector cannot keep up with prediction log volume during traffic spikes</td>
                        <td>Auto-scale Flink consumer parallelism based on Kafka lag metric. Partition prediction-logs topic by model_id so each model{"'"}s drift detection scales independently.</td>
                        <td>Drift detection latency increases from 5 minutes to hours. Degraded models serve longer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Contention</td>
                        <td>Multiple models trigger retraining simultaneously after a platform-wide data shift</td>
                        <td>Priority queue for training jobs. Critical models (revenue-generating) get priority. Less critical models queue. Use spot/preemptible GPU instances for low-priority training with checkpointing for preemption recovery.</td>
                        <td>Training jobs queue for hours. Some models serve stale predictions until GPU becomes available.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Hot Keys</td>
                        <td>Popular items (trending content, viral products) cause Redis hot-key bottleneck during feature serving</td>
                        <td>Read replicas for hot keys. Client-side caching with 60-second TTL. Shard popular entities across multiple Redis nodes using key-suffix hashing.</td>
                        <td>Feature serving latency spikes for popular items, causing prediction timeout errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Label Delay Feedback Gap</td>
                        <td>Fraud labels take 30+ days. The model retrains on stale labels from last month.</td>
                        <td>Use proxy labels (e.g., "transaction flagged by rules engine" as a fast proxy for "chargeback filed") for early retraining. Supplement with full labels when they arrive for periodic full retrain.</td>
                        <td>Model always trains on month-old data. New fraud patterns go undetected for 30+ days.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascade Retraining Storm</td>
                        <td>A data pipeline bug causes drift across all 50 models simultaneously. All trigger retraining at once.</td>
                        <td>Global rate limiter on retraining triggers. If &gt;30% of models report drift within 5 minutes, flag as potential data quality issue and alert the data engineering team before triggering retraining. Prevent retraining on bad data.</td>
                        <td>50 models retrain on corrupted data simultaneously, producing 50 bad models that all pass validation (because they are consistently wrong in the same way).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Registry Consistency</td>
                        <td>Two concurrent retraining pipelines for the same model both try to promote their version as champion</td>
                        <td>Optimistic locking in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>-backed MLflow registry. Compare-and-swap on model stage transitions. Only one version can transition from Staging to Production at a time.</td>
                        <td>Race condition: both models promote, one overwrites the other silently. Model lineage becomes unreliable.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the cascade retraining storm scenario demonstrates you{"'"}ve operated
                    ML systems at scale. Say: "The biggest risk in this design is a data quality issue
                    triggering a retraining storm. Here{"'"}s how I{"'"}d mitigate it..." This instantly signals
                    senior-level thinking and real-world experience.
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
                        <th>Why It{"'"}s Worth It</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-driven retraining over scheduled</td>
                        <td>Faster response to drift (minutes vs. hours), lower compute cost (retrain only when needed)</td>
                        <td>Implementation complexity, need reliable drift detection, risk of false-positive triggered retrains</td>
                        <td>At 50 models, daily scheduled retraining costs 50 GPU-hours/day even when models are fine. Event-driven cuts this by 60-80% while actually improving freshness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming drift detection over batch</td>
                        <td>Sub-5-minute drift detection, catches sudden shifts immediately</td>
                        <td>Higher infrastructure cost (Flink cluster), operational complexity of stateful streaming</td>
                        <td>For fraud detection and pricing models, a 6-hour batch detection delay means 6 hours of serving bad predictions. At Uber{"'"}s scale, this translates to millions in lost revenue.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-stage validation over single gate</td>
                        <td>Catches diverse failure modes (offline bugs, data skew, latency regression, business metric impact)</td>
                        <td>Slower promotion (hours to days), higher compute cost during shadow/canary phases</td>
                        <td>Deploying a bad model to 100% of traffic at Netflix affects 200M+ users. The cost of a few hours of shadow scoring is negligible compared to the blast radius of an unvalidated deployment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Incremental learning over always-full retraining</td>
                        <td>10x faster retraining, 80% less GPU cost, models stay fresher</td>
                        <td>Risk of catastrophic forgetting, model may drift from optimal solution over many incremental updates</td>
                        <td>Periodic full retrains (weekly) reset the baseline. Between full retrains, incremental updates keep the model fresh. This hybrid approach gets 90% of the freshness benefit at 20% of the cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot standby for rollback over cold restart</td>
                        <td>Sub-30-second rollback, guaranteed recovery from bad deployments</td>
                        <td>Cost of running idle champion pods for 24 hours after each promotion (2x serving cost briefly)</td>
                        <td>A 5-minute cold-start rollback for a revenue-critical model means 5 minutes of degraded predictions. At Amazon{"'"}s scale, this can cost millions. The extra pod cost is a rounding error.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exploration traffic for unbiased labels</td>
                        <td>Unbiased training data, prevents filter bubbles, discovers new high-quality items</td>
                        <td>5-10% of traffic serves suboptimal recommendations, reducing short-term engagement</td>
                        <td>Without exploration, the model converges to a local optimum. Spotify found that 5% exploration traffic improved long-term user retention by 3% even though it slightly reduced short-term click rates.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Freshness-Stability Trade-off</strong>
                    <br />
                    This is the fundamental tension in continuous learning: <strong>fresher models are more
                    accurate on recent data but less stable</strong>. A model retrained every hour perfectly
                    tracks the latest trends but may overfit to transient noise (a 2-hour traffic spike
                    that is not representative of long-term behavior). A model retrained weekly is stable
                    and well-regularized but misses recent shifts.
                    <br /><br />
                    The solution is not a single frequency but a <strong>multi-timescale approach</strong>:
                    incremental updates every few hours for fast adaptation, full retraining weekly for
                    stability, and drift-triggered emergency retrains for sudden shifts. Each timescale
                    captures a different type of pattern in the data.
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
                  <li><span>1.</span>"Continuous Delivery for Machine Learning" by Danilo Sato, Arif Wider, Christoph Windheuser (martinfowler.com) — The foundational article on CD4ML practices</li>
                  <li><span>2.</span>"Machine Learning Design Patterns" by Valliappa Lakshmanan, Sara Robinson, Michael Munn (O{"'"}Reilly) — Chapters on Continuous Evaluation and Retraining patterns</li>
                  <li><span>3.</span>"Designing Machine Learning Systems" by Chip Huyen (O{"'"}Reilly) — Chapters 8-9 on Data Distribution Shifts and Continual Learning</li>
                  <li><span>4.</span>"Meet Michelangelo: Uber{"'"}s Machine Learning Platform" — Uber Engineering Blog, covering end-to-end ML platform design</li>
                  <li><span>5.</span>"Scaling Machine Learning at Uber with Michelangelo" — Uber Engineering, drift detection and automated retraining at scale</li>
                  <li><span>6.</span>"How Netflix Uses Machine Learning" — Netflix Technology Blog, covering recommendation model lifecycle</li>
                  <li><span>7.</span>"Applied Machine Learning at Facebook: A Datacenter Infrastructure Perspective" — ACM HPCA 2018, production ML platform design</li>
                  <li><span>8.</span>"Monitoring Machine Learning Models in Production" by Christopher Samiullah — Best practices for model observability</li>
                  <li><span>9.</span>"Failing Loudly: An Empirical Study of Methods for Detecting Dataset Shift" by Rabanser et al. — Statistical drift detection methods comparison</li>
                  <li><span>10.</span>"Hidden Technical Debt in Machine Learning Systems" by Sculley et al. (Google) — NIPS 2015, the seminal paper on ML system technical debt</li>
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
                    { id: 'flink', name: 'Apache Flink', icon: '⚡' },
                    { id: 'spark', name: 'Apache Spark', icon: '🔥' },
                    { id: 'airflow', name: 'Apache Airflow', icon: '🌬️' },
                    { id: 'mlflow', name: 'MLflow', icon: '📊' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'redis', name: 'Redis', icon: '🔴' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📈' },
                    { id: 'grafana', name: 'Grafana', icon: '📉' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔦' },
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

export default ContinuousLearningPlatform;
