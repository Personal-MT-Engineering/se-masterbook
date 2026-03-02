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
  { id: 'text-moderation', label: 'Text Moderation' },
  { id: 'image-video-moderation', label: 'Image & Video Moderation' },
  { id: 'multi-modal', label: 'Multi-Modal Analysis' },
  { id: 'decision-engine', label: 'Decision Engine' },
  { id: 'human-review', label: 'Human Review System' },
  { id: 'appeal-transparency', label: 'Appeal & Transparency' },
  { id: 'training-pipeline', label: 'Training Pipeline' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ContentModerationSystem() {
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
            <h1 className="problem-detail__title">Design a Content Moderation System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 65 min read</span>
              <span className="problem-detail__meta-item">🏢 Meta, TikTok, Google, ByteDance</span>
              <span className="problem-detail__meta-item">🏗️ System Design + ML</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">ML Infrastructure</span>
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
                    <span className="summary-box__item-value">Design a scalable content moderation pipeline for text, images, and video</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">4B+ content items/day, 500K model predictions/sec, 10M+ human reviews/day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Multi-modal ML pipeline, human-in-the-loop, low-latency pre-publish screening, adversarial content</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Transformers, GPU Clusters, Kafka, Redis, Model Serving, Microservices</span>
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
                  Content moderation is the process of screening user-generated content — text, images, video,
                  and audio — to enforce platform policies and legal requirements. At companies like Meta, TikTok,
                  and YouTube, moderation systems process <strong>billions of content items daily</strong>, making
                  split-second decisions that balance user safety against free expression.
                </p>
                <p>
                  Meta's transparency report reveals that in Q4 2023, they took action on <strong>34.3 million
                  pieces of hate speech content</strong>, with 95.8% detected proactively by automated systems
                  before any user reported it. YouTube removes approximately <strong>9 million videos per quarter</strong>.
                  TikTok removed over <strong>113 million videos</strong> in a single quarter for policy violations.
                  These numbers underscore both the scale and the criticality of the problem.
                </p>
                <p>
                  Designing a content moderation system is an increasingly common system design interview question
                  at top tech companies. It tests your ability to integrate ML pipelines with real-time systems,
                  reason about precision-recall trade-offs in a domain where mistakes have real-world consequences,
                  and design human-in-the-loop workflows at massive scale.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Content moderation sits at the intersection of system design and ML system design. Clarify
                    with your interviewer whether they want emphasis on the infrastructure pipeline, the ML models,
                    or the human review workflow. All three are deep enough for a full 45-minute discussion.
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
                  Before thinking about servers, models, or any technology, ask: <strong>what does the
                  system actually do?</strong> Content moderation, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest:</strong> Receive content (text, image, video, audio) at the moment of creation or upload.</li>
                  <li><strong>Classify:</strong> Run the content through ML models to predict policy violation probabilities across multiple categories (hate speech, violence, nudity, spam, misinformation).</li>
                  <li><strong>Decide:</strong> Based on model confidence and policy rules, take an action: allow, flag for human review, or remove immediately.</li>
                  <li><strong>Learn:</strong> Feed human review decisions back into model training to continuously improve accuracy.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>latency asymmetry</strong>. Pre-publish moderation
                  (before the content goes live) must complete in under 500ms. Post-publish moderation (batch
                  scanning of already-live content) can take minutes. This single observation splits the
                  architecture into two distinct pipelines with very different constraints.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you say "there are two fundamentally different latency
                    regimes — pre-publish and post-publish — and they require different architectural
                    patterns," they know you are thinking about the problem structurally, not just
                    listing components.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all aspects of moderation are equally difficult. We rank sub-problems by complexity
                  to know where to spend our design time:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Modal Understanding</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A meme with innocent text overlaid on a violent image requires understanding BOTH modalities together. Individual text or image classifiers miss the combined meaning entirely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Moderation at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A 60-second video at 30fps has 1,800 frames. Violations may appear in a single 2-second segment. Full-frame analysis at 4B videos/day is computationally infeasible.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adversarial Evasion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Bad actors actively try to evade detection — leetspeak ("h4t3"), Unicode substitution, steganography in images, audio-only violations in video. The distribution shifts constantly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Contextual Understanding</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Hard</td>
                        <td>"I'm going to kill it on stage tonight" is not a threat. "I'm going to kill you" might be a joke between friends or a genuine threat. Context determines the label.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Review Queue</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Routing the right content to the right reviewer (language, expertise, mental health limits) while maintaining SLA turnaround times. Workforce management at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Appeal Processing</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Medium</td>
                        <td>Must re-review with fresh eyes (different reviewer), provide explanations, and track policy changes that may retroactively affect decisions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Multi-modal understanding and adversarial evasion are the hardest
                  problems. This is where 60% of our design effort should focus. An interviewer will probe your
                  approach to handling content that evades simple classifiers.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We don't pick technologies first and hope they fit;
                  we calculate the requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~46K content items/sec to classify</strong> — A single GPU can run a transformer
                    model at ~200 inferences/sec. We need at least 230 GPUs just for the primary classifier,
                    before factoring in redundancy and multiple model types.
                  </li>
                  <li>
                    <strong>~500K model predictions/sec across all classifiers</strong> — Each content item
                    may pass through 3-5 cascading classifiers (text, image, video, cross-modal, severity).
                    This multiplies the raw item throughput by the cascade depth.
                  </li>
                  <li>
                    <strong>Sub-500ms latency for pre-publish</strong> — The user is waiting. This rules out
                    complex ensemble models that take 2+ seconds. We need lightweight first-pass models with
                    heavier models running asynchronously post-publish.
                  </li>
                  <li>
                    <strong>10M+ items need human review daily</strong> — At 5 minutes per review, that is
                    833K reviewer-hours per day, or roughly 100K full-time reviewers working 8-hour shifts.
                    Reducing the human review volume by even 10% through better automation saves billions.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    GPU clusters instead of CPU inference not because GPUs are "better," but because a
                    transformer model on CPU takes 200ms per inference versus 5ms on GPU. At 46K items/sec,
                    CPU inference would require 9,200 CPU instances versus 230 GPUs. The cost constraint
                    forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we can reason about architecture. The moderation system needs:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture Pattern</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Monolithic Model</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>One model cannot handle text, image, video, and audio with equal quality. Each modality requires specialized architectures (transformers for text, CNNs/ViT for images, temporal models for video). A monolithic model would be enormous and impossible to update incrementally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Parallel Independent Classifiers</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Running text, image, and video classifiers in parallel is fast but misses cross-modal context. A meme's meaning comes from text + image together. We need parallel modality-specific classifiers AND a cross-modal fusion stage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading Pipeline with Fusion</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Lightweight models screen first (fast, cheap). Borderline cases escalate to heavier models. Cross-modal fusion combines signals. The cascade lets us spend expensive GPU time only on ambiguous content — 80% of content is obviously safe and exits early.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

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
                      desc: 'Draw the full pipeline from content ingestion through classification, decision, action, and feedback. Identify the pre-publish and post-publish paths.',
                    },
                    {
                      title: 'Deep-Dive Each Modality',
                      desc: 'Design the text, image, and video classifiers individually. Explain model choices, inference optimization, and how each modality has unique challenges.',
                    },
                    {
                      title: 'Decision Engine & Policy Layer',
                      desc: 'Define how model outputs combine into actions. This is where business logic meets ML — confidence thresholds, severity levels, and regional policy variations.',
                    },
                    {
                      title: 'Human Review & Appeal System',
                      desc: 'Design the queue management, reviewer routing, quality assurance, and appeal workflow. This is the human-in-the-loop that keeps the system honest.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your GPU cluster handle 500K predictions/sec? Does your Kafka cluster handle the event throughput? Do your human reviewers have enough capacity? Numbers catch wishful thinking.',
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
                    Many candidates focus only on the ML models and forget the infrastructure. In an interview,
                    you must show that you understand the full pipeline: how content gets to the model, how
                    decisions are enforced, how humans review edge cases, and how the system improves over time.
                    The model is 30% of the system — the other 70% is infrastructure.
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
                  Before diving into the design, let's define the functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Moderate text content (posts, comments, messages) for hate speech, threats, spam, and misinformation</li>
                      <li>Moderate images for NSFW content, violence, graphic content, and policy violations</li>
                      <li>Moderate video content with frame-level and audio-track analysis</li>
                      <li>Support multi-language moderation (100+ languages)</li>
                      <li>Provide a human review queue for borderline cases</li>
                      <li>Support an appeal process for users whose content is removed</li>
                      <li>Maintain audit trails for all moderation decisions</li>
                      <li>Support both pre-publish (inline) and post-publish (batch) moderation</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Pre-publish latency &lt;500ms (user is waiting)</li>
                      <li>99.9% recall for severe violations (child safety, terrorism)</li>
                      <li>&gt;95% precision to minimize false positives (over-moderation)</li>
                      <li>Process 4B+ content items per day</li>
                      <li>Human review SLA: 24h for standard, 1h for urgent</li>
                      <li>System availability 99.99% (moderation cannot go down)</li>
                      <li>Model updates deployed without downtime</li>
                      <li>Compliance with regional regulations (EU DSA, US Section 230)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"99.9% recall for severe violations"</strong> — This single requirement means we
                    CANNOT rely solely on automated systems. Even a model with 99.5% recall misses 0.5% of
                    severe content. At 100K severe violations per day, that is 500 missed items — each one
                    potentially a child safety issue. This is why human review exists as a safety net, and
                    why the system is designed to err on the side of flagging (higher recall) rather than
                    precision for the most severe categories.
                    <br /><br />
                    <strong>"Pre-publish latency &lt;500ms"</strong> — This means the user's post/comment
                    creation must not feel slow. It rules out running all classifiers sequentially. We must
                    either run lightweight models inline and heavy models post-publish, or run models in
                    parallel. This constraint directly shapes the cascading pipeline architecture.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core moderation pipeline: text, image, and video
                    classification, the decision engine, human review, and appeals. We will not cover
                    live-streaming moderation or real-time audio moderation in detail, but will note how
                    they fit into the architecture.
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
                    <div className="estimation-card__value">4B+</div>
                    <div className="estimation-card__label">Content Items/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~46K</div>
                    <div className="estimation-card__label">Items/Second</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Model Predictions/Sec</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M+</div>
                    <div className="estimation-card__label">Human Reviews/Day</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Content Ingestion QPS</td>
                        <td>4B / 86,400s</td>
                        <td><code>~46,000</code></td>
                        <td>Each item triggers 3-5 model inferences. The ML pipeline must handle 150K-230K inferences/sec sustained.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Ingestion QPS</td>
                        <td>46K x 3 (peak factor)</td>
                        <td><code>~138,000</code></td>
                        <td>During global events (elections, natural disasters), content volume spikes 3x. GPU auto-scaling is mandatory.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference Throughput</td>
                        <td>~200 inferences/sec/GPU (transformer)</td>
                        <td><code>~230 GPUs minimum</code></td>
                        <td>With 3x peak factor and redundancy, we need ~800-1000 GPUs. This is a significant infrastructure investment.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Review Volume</td>
                        <td>4B x 0.25% flagged</td>
                        <td><code>~10M items/day</code></td>
                        <td>At 5 min/review: 833K reviewer-hours/day. Need ~100K reviewers globally across shifts. Automation must reduce this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Frame Analysis</td>
                        <td>500M videos x 30 sampled frames</td>
                        <td><code>15B frames/day</code></td>
                        <td>Cannot analyze every frame. Keyframe sampling (1-2 fps) reduces compute by 15-30x while catching 95%+ of violations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage</td>
                        <td>~50 models x 2-10GB each</td>
                        <td><code>~200-500 GB</code></td>
                        <td>Models must be loaded into GPU memory. Large models require model parallelism across multiple GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Decision Audit Storage</td>
                        <td>4B items x 1KB audit record</td>
                        <td><code>~4 TB/day</code></td>
                        <td>Legal compliance requires storing all moderation decisions for 2-7 years. Need tiered storage with archival.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: The 80/20 Rule of Content Moderation</strong>
                    Approximately <strong>80% of content is obviously safe</strong> and can be classified
                    by lightweight models in under 50ms. 15% is obviously violating and can be auto-removed.
                    Only <strong>5% is borderline</strong> and requires expensive heavy models or human review.
                    The entire architecture is optimized around this distribution — cheap fast models handle the
                    easy 95%, and expensive resources focus on the hard 5%.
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
                      title: 'Why a Multi-Modal Pipeline (Not a Single Model)?',
                      desc: 'Constraint: Text, images, and video have fundamentally different data representations. A transformer that excels at text classification cannot process pixel data. A CNN that excels at image classification cannot parse sentences. Each modality requires a specialized architecture. Even multi-modal models like CLIP still use separate encoders per modality. The pipeline runs modality-specific classifiers in parallel, then fuses their outputs. This also enables independent model updates — improving the text classifier does not require retraining the image classifier.',
                    },
                    {
                      title: 'Why Cascading Classifiers (Not One Big Model)?',
                      desc: 'Constraint: 46K items/sec, sub-500ms latency, GPU costs. A single large model (e.g., a 70B parameter LLM) takes ~500ms per inference on an H100 GPU. That means one GPU handles ~2 items/sec. At 46K items/sec, we would need 23,000 H100 GPUs ($2.3M/hour). Instead, a lightweight model (distilled BERT, 67M params) handles 200 items/sec/GPU and classifies 95% of content correctly. Only the 5% borderline cases escalate to the expensive model. This reduces GPU requirements by 20x.',
                    },
                    {
                      title: 'Why Human-in-the-Loop (Not Full Automation)?',
                      desc: 'Constraint: 99.9% recall requirement for severe violations, cultural context, evolving policies. No ML model achieves 99.9% recall across all categories and all cultures simultaneously. Sarcasm, cultural references, emerging slang, and adversarial content constantly shift the distribution. Humans provide the safety net for cases where models are uncertain, and they generate labeled data that improves the models over time. Removing humans would drop recall to ~95% — missing 5% of severe violations means 5,000 missed child safety cases per day. Unacceptable.',
                    },
                    {
                      title: 'Why Pre-Publish AND Post-Publish (Not Just One)?',
                      desc: 'Constraint: Sub-500ms latency for user experience, but also need thorough analysis. Pre-publish screening runs lightweight models to catch obvious violations before content goes live (the user does not see their post appear then disappear). Post-publish scanning runs heavier models, cross-references with known violation databases, and applies newly updated models to recently published content. This dual approach gives us both speed (lightweight pre-publish) and thoroughness (heavy post-publish).',
                    },
                    {
                      title: 'Why Kafka for Event Streaming?',
                      desc: 'Constraint: 46K items/sec ingestion, multiple downstream consumers (text classifier, image classifier, video classifier, audit logger, analytics), and no data loss. If the image classifier goes down for maintenance, text classification must continue unaffected. Kafka decouples producers (content upload services) from consumers (classifiers). Each consumer group processes events independently. Kafka retains events for days, so a consumer that falls behind can catch up without data loss. At 46K events/sec, Kafka handles this comfortably — it is designed for millions of events/sec.',
                    },
                    {
                      title: 'Why GPU Clusters (Not CPU Inference)?',
                      desc: 'Constraint: 500K predictions/sec with transformer-based models. A transformer text classifier on CPU: ~20ms latency, ~50 items/sec per core. On GPU (A100): ~5ms latency, ~200 items/sec per GPU. For 500K items/sec: CPU requires 10,000 CPU cores. GPU requires 2,500 GPUs. But GPUs support dynamic batching — batching 32 requests together increases throughput to ~2,000 items/sec/GPU, reducing the requirement to ~250 GPUs. The cost per inference on GPU with batching is 10x lower than CPU. Physics (parallel SIMD operations) forces this choice.',
                    },
                    {
                      title: 'Why Redis for Decision Caching?',
                      desc: 'Constraint: The same content (e.g., a viral meme image) may be uploaded by millions of users. Re-running the full ML pipeline for an identical image wastes GPU resources. Redis stores content hashes mapped to previous classification decisions. When a known-violating image is re-uploaded, the hash matches in <1ms, and we skip the entire ML pipeline. At Meta scale, hash-based deduplication eliminates 30-40% of redundant classifications, saving millions in GPU costs annually.',
                    },
                    {
                      title: 'Why Model Serving Infrastructure (Not Direct Model Loading)?',
                      desc: 'Constraint: 50+ models, zero-downtime updates, A/B testing of model versions, GPU memory management. Loading models directly in application code means every model update requires redeploying the application. Model serving infrastructure (Triton, TorchServe) handles model versioning, canary deployments (route 5% of traffic to new model version), dynamic batching, and GPU memory allocation. It separates the ML lifecycle from the application lifecycle — data scientists deploy models independently of software engineers.',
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
                    Notice that we did not start with "let's use Kafka" or "let's use GPU clusters." We started
                    with constraints (latency, throughput, recall requirements) and derived the technology choices.
                    This is the difference between a junior engineer who lists technologies and a senior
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
                  Now that we have justified every component, let's see how they connect. The system follows a{' '}
                  <TechTooltip techId="microservices">microservices architecture</TechTooltip> organized as a
                  cascading classification pipeline with human-in-the-loop feedback.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1000 720" style={{ width: '100%', maxWidth: 1000, display: 'block', margin: '0 auto' }}>
                    {/* Background */}
                    <rect width="1000" height="720" fill="#0f172a" rx="12" />

                    {/* Title */}
                    <text x="500" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Content Moderation System — High-Level Architecture</text>

                    {/* Content Upload */}
                    <rect x="380" y="55" width="240" height="44" rx="8" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="500" y="82" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="600">Content Upload (Text/Image/Video)</text>

                    {/* Arrow down */}
                    <line x1="500" y1="99" x2="500" y2="125" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* API Gateway */}
                    <rect x="400" y="125" width="200" height="38" rx="8" fill="#1e3a5f" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="500" y="149" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">API Gateway + Rate Limiter</text>

                    {/* Arrow down */}
                    <line x1="500" y1="163" x2="500" y2="188" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* Pre-screening */}
                    <rect x="370" y="188" width="260" height="42" rx="8" fill="#1a332e" stroke="#10b981" strokeWidth="1.5" />
                    <text x="500" y="205" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Pre-Screening (Hash Check + Blocklist)</text>
                    <text x="500" y="222" textAnchor="middle" fill="#6ee7b7" fontSize="10">&lt;10ms — catches known violations instantly</text>

                    {/* Arrow down */}
                    <line x1="500" y1="230" x2="500" y2="255" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* Kafka Event Bus */}
                    <rect x="360" y="255" width="280" height="34" rx="6" fill="#2d1f3d" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="500" y="277" textAnchor="middle" fill="#d8b4fe" fontSize="12" fontWeight="600">Kafka Event Bus (Content Events)</text>

                    {/* Three arrows down to classifiers */}
                    <line x1="420" y1="289" x2="200" y2="325" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />
                    <line x1="500" y1="289" x2="500" y2="325" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />
                    <line x1="580" y1="289" x2="800" y2="325" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />

                    {/* ML Pipeline - Three classifiers */}
                    {/* Text Classifier */}
                    <rect x="100" y="325" width="200" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="200" y="349" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Text Classifier</text>
                    <text x="200" y="368" textAnchor="middle" fill="#94a3b8" fontSize="10">Transformer (BERT/RoBERTa)</text>
                    <text x="200" y="381" textAnchor="middle" fill="#94a3b8" fontSize="9">Hate speech, threats, spam</text>

                    {/* Image Classifier */}
                    <rect x="400" y="325" width="200" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="500" y="349" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Image Classifier</text>
                    <text x="500" y="368" textAnchor="middle" fill="#94a3b8" fontSize="10">CNN / Vision Transformer</text>
                    <text x="500" y="381" textAnchor="middle" fill="#94a3b8" fontSize="9">NSFW, violence, objects</text>

                    {/* Video Classifier */}
                    <rect x="700" y="325" width="200" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="800" y="349" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">Video Classifier</text>
                    <text x="800" y="368" textAnchor="middle" fill="#94a3b8" fontSize="10">Keyframe + Temporal Model</text>
                    <text x="800" y="381" textAnchor="middle" fill="#94a3b8" fontSize="9">Frame sampling + audio</text>

                    {/* Arrows down from classifiers to fusion */}
                    <line x1="200" y1="385" x2="430" y2="418" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />
                    <line x1="500" y1="385" x2="500" y2="418" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />
                    <line x1="800" y1="385" x2="570" y2="418" stroke="#475569" strokeWidth="1.2" markerEnd="url(#arrowMod)" />

                    {/* Multi-Modal Fusion */}
                    <rect x="380" y="418" width="240" height="42" rx="8" fill="#1e293b" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="500" y="436" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="600">Multi-Modal Fusion Layer</text>
                    <text x="500" y="452" textAnchor="middle" fill="#94a3b8" fontSize="10">Cross-modal reasoning (memes, context)</text>

                    {/* Arrow down to decision engine */}
                    <line x1="500" y1="460" x2="500" y2="490" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* Decision Engine */}
                    <rect x="360" y="490" width="280" height="48" rx="8" fill="#1a1a2e" stroke="#ef4444" strokeWidth="2" />
                    <text x="500" y="510" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="700">Decision Engine</text>
                    <text x="500" y="528" textAnchor="middle" fill="#94a3b8" fontSize="10">Thresholds + Policy Rules + Severity</text>

                    {/* Three arrows from decision engine */}
                    <line x1="400" y1="538" x2="180" y2="575" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowMod)" />
                    <line x1="500" y1="538" x2="500" y2="575" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowMod)" />
                    <line x1="600" y1="538" x2="820" y2="575" stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* Allow */}
                    <rect x="100" y="575" width="160" height="40" rx="8" fill="#052e16" stroke="#10b981" strokeWidth="1.5" />
                    <text x="180" y="600" textAnchor="middle" fill="#4ade80" fontSize="12" fontWeight="600">ALLOW (Publish)</text>

                    {/* Flag for Review */}
                    <rect x="420" y="575" width="160" height="40" rx="8" fill="#422006" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="500" y="600" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="600">FLAG (Human Review)</text>

                    {/* Remove */}
                    <rect x="740" y="575" width="160" height="40" rx="8" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="820" y="600" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="600">REMOVE (Auto-Delete)</text>

                    {/* Arrow from Flag to Human Review */}
                    <line x1="500" y1="615" x2="500" y2="648" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowMod)" />

                    {/* Human Review Queue */}
                    <rect x="380" y="648" width="240" height="38" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="500" y="672" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="600">Human Review Queue + Appeal System</text>

                    {/* Side panels */}
                    {/* Model Training Pipeline - Left */}
                    <rect x="20" y="430" width="140" height="100" rx="8" fill="#1e293b" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" />
                    <text x="90" y="455" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="600">Training Pipeline</text>
                    <text x="90" y="472" textAnchor="middle" fill="#94a3b8" fontSize="9">Active Learning</text>
                    <text x="90" y="487" textAnchor="middle" fill="#94a3b8" fontSize="9">Data Labeling</text>
                    <text x="90" y="502" textAnchor="middle" fill="#94a3b8" fontSize="9">Model Retraining</text>
                    <text x="90" y="517" textAnchor="middle" fill="#94a3b8" fontSize="9">A/B Testing</text>

                    {/* Feedback arrow from human review to training */}
                    <path d="M 380 670 Q 250 670 160 600 Q 70 530 90 530" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrowMod)" />
                    <text x="210" y="658" fill="#a5b4fc" fontSize="9">Feedback Loop</text>

                    {/* Redis Cache - Right */}
                    <rect x="840" y="180" width="140" height="75" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1" strokeDasharray="4" />
                    <text x="910" y="205" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="600">Redis Cache</text>
                    <text x="910" y="222" textAnchor="middle" fill="#94a3b8" fontSize="9">Content Hash Cache</text>
                    <text x="910" y="237" textAnchor="middle" fill="#94a3b8" fontSize="9">Decision Cache</text>
                    <text x="910" y="252" textAnchor="middle" fill="#94a3b8" fontSize="9">Blocklist Lookup</text>

                    {/* Arrow from pre-screening to Redis */}
                    <line x1="630" y1="209" x2="840" y2="209" stroke="#475569" strokeWidth="1" strokeDasharray="3" />

                    {/* Arrow marker definition */}
                    <defs>
                      <marker id="arrowMod" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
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
                      title: 'Ingestion Layer (API Gateway + Pre-Screening)',
                      desc: <>The <TechTooltip techId="api-gateway">API Gateway</TechTooltip> receives content creation requests, authenticates the user, and applies rate limiting. Pre-screening performs O(1) hash lookups against known-violation databases (like PhotoDNA for CSAM, or perceptual hashes of previously removed content). This catches 10-15% of violations in under 10ms, before any ML model runs. Why pre-screen? Because re-uploading known violating content is the most common attack vector. A hash lookup is infinitely cheaper than a GPU inference.</>,
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: <>Content that passes pre-screening is published to <TechTooltip techId="kafka">Kafka</TechTooltip> topics partitioned by content type (text, image, video). Each classifier consumer group processes its relevant content type independently. Kafka provides the critical decoupling: if the video classifier is slow (video is 10x harder than text), text classification proceeds unaffected. Kafka also provides backpressure — if classifiers fall behind, events queue up rather than being dropped.</>,
                    },
                    {
                      title: 'ML Classification Layer (Parallel Classifiers)',
                      desc: <>Three classifier services run in parallel on <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip>, each powered by <TechTooltip techId="model-serving">model serving infrastructure</TechTooltip>. Text classifiers use <TechTooltip techId="transformer">transformer models</TechTooltip>. Image classifiers use Vision Transformers or CNNs. Video classifiers sample keyframes and run temporal models. Parallel execution is critical: running sequentially would take 3x longer, violating the 500ms SLA.</>,
                    },
                    {
                      title: 'Multi-Modal Fusion',
                      desc: 'When content has multiple modalities (e.g., a post with text + image), the fusion layer combines classifier outputs using a learned model. This layer catches violations that individual classifiers miss — a meme with benign text overlaid on a violent image, or a "satirical" caption that makes an otherwise innocent image hateful. The fusion model takes embedding vectors from each modality classifier and produces a unified violation probability.',
                    },
                    {
                      title: 'Decision Engine',
                      desc: 'The decision engine applies policy rules to classification scores. It is NOT a model — it is a rule engine with configurable thresholds per category, per severity, per region. Example: hate speech confidence > 0.95 in EU → auto-remove (EU DSA compliance). Hate speech confidence 0.6-0.95 → flag for human review. This separation of ML (prediction) from policy (action) is critical — policy changes can be deployed instantly without retraining models.',
                    },
                    {
                      title: 'Action Layer (Allow / Flag / Remove)',
                      desc: 'Three outcomes. ALLOW: content goes live immediately. FLAG: content may go live (post-publish review) or be held (pre-publish review), depending on severity. REMOVE: content is deleted and the user is notified with the violation reason. Each action is logged to an immutable audit trail for compliance and appeal processing.',
                    },
                    {
                      title: 'Human Review + Training Feedback',
                      desc: 'Flagged content enters the human review queue, prioritized by severity and virality. Human decisions feed back into the training pipeline — each reviewed item becomes a labeled data point. This closed-loop system means the models continuously improve from human expertise. Active learning selects the most informative borderline cases for review, maximizing the value of each human review.',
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

          {/* ============ TEXT MODERATION ============ */}
          <section id="text-moderation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Text Moderation
                </h2>
                <p>
                  Text moderation seems simple — match against a list of bad words. In reality, it is one of
                  the hardest NLP problems because <strong>language is inherently ambiguous, context-dependent,
                  and adversarial</strong>. Here's why and how we address it.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Text Moderation Is Harder Than It Seems
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Challenge</th>
                        <th>Example</th>
                        <th>Why Simple Methods Fail</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Dependence</td>
                        <td>"I'm going to kill it on stage" vs "I'm going to kill you"</td>
                        <td>Keyword matching flags both. Only a model that understands sentence-level semantics can distinguish them.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adversarial Evasion</td>
                        <td>"h4t3", "ha.te", "hate" in Cyrillic characters</td>
                        <td>Users deliberately obfuscate text. Regex patterns cannot keep up with infinite creative variations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-Language</td>
                        <td>Hate speech in Burmese, Hindi, Arabic</td>
                        <td>Models trained primarily on English miss violations in low-resource languages. Meta reported this contributed to real-world harm in Myanmar.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Implicit Hate</td>
                        <td>"Those people should go back where they came from"</td>
                        <td>No slurs or explicit hate words. The hatred is implicit in the semantics. Keyword matching sees nothing wrong.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reclaimed Language</td>
                        <td>Slurs used within in-group communities as terms of empowerment</td>
                        <td>The same word is hateful in one context and empowering in another. The model must understand speaker identity and context.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Text Classification Pipeline
                </h3>
                <p>
                  The text moderation pipeline uses a cascading approach with three stages:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TextModerationPipeline:
    def classify(self, text: str, context: ContentContext) -> ModerationResult:
        # Stage 1: Fast regex + blocklist check (<1ms)
        blocklist_result = self.blocklist_checker.check(text)
        if blocklist_result.is_severe_violation:
            return ModerationResult(action=REMOVE, confidence=1.0)

        # Stage 2: Lightweight classifier (distilled BERT, ~5ms on GPU)
        text_normalized = self.normalizer.normalize(text)  # Handle leetspeak, unicode
        fast_scores = self.fast_classifier.predict(text_normalized)

        if fast_scores.max_violation > 0.95:  # High confidence violation
            return ModerationResult(action=REMOVE, confidence=fast_scores.max_violation)
        if fast_scores.max_violation < 0.1:   # High confidence safe
            return ModerationResult(action=ALLOW, confidence=1.0 - fast_scores.max_violation)

        # Stage 3: Heavy classifier for borderline cases (~50ms on GPU)
        # Uses full context: user history, conversation thread, language
        heavy_scores = self.heavy_classifier.predict(
            text=text_normalized,
            user_history=context.user_violation_history,
            thread_context=context.conversation_thread,
            language=context.detected_language
        )

        return ModerationResult(
            action=self.decision_engine.decide(heavy_scores),
            confidence=heavy_scores.max_violation,
            category=heavy_scores.top_category
        )`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Three Stages?</strong>
                    <br />
                    Stage 1 (blocklist) catches 10% of violations in &lt;1ms at zero GPU cost. Stage 2
                    (lightweight model) classifies 85% of remaining content correctly in ~5ms. Only 5% of
                    content reaches Stage 3 (heavy model) at ~50ms. The average latency is: 0.1 x 1ms +
                    0.85 x 5ms + 0.05 x 50ms = <strong>6.85ms average</strong>. Without cascading, running
                    the heavy model on everything would cost 50ms x 46K QPS = 2,300 GPU-seconds per second.
                    With cascading, it costs ~320 GPU-seconds per second — a <strong>7x cost reduction</strong>.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Text Normalization: Defeating Adversarial Evasion
                </h3>
                <p>
                  Before any ML model runs, text passes through a normalization pipeline that strips
                  adversarial obfuscation:
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TextNormalizer:
    def normalize(self, text: str) -> str:
        text = self.unicode_normalize(text)        # Cyrillic 'a' -> Latin 'a'
        text = self.leetspeak_decode(text)          # 'h4t3' -> 'hate'
        text = self.remove_zero_width_chars(text)   # Remove invisible Unicode chars
        text = self.collapse_repetitions(text)      # 'haaaaaate' -> 'hate'
        text = self.remove_homoglyphs(text)         # Greek 'o' -> Latin 'o'
        text = self.expand_contractions(text)       # Slang/shorthand expansion
        return text`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Multi-Language Support: The WHY</strong>
                    <br />
                    Meta supports 100+ languages. Training a separate model per language is infeasible (100 models
                    to maintain). Instead, we use multilingual <TechTooltip techId="transformer">transformer</TechTooltip>{' '}
                    models like XLM-RoBERTa, pre-trained on 100 languages simultaneously. The model learns cross-lingual
                    representations — hate speech patterns in English transfer to similar patterns in Spanish, French,
                    and German because the underlying semantics are shared. For low-resource languages (Burmese,
                    Amharic), we augment with language-specific fine-tuning data collected from native-speaker reviewers.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ IMAGE & VIDEO MODERATION ============ */}
          <section id="image-video-moderation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖼️</span>
                  Image & Video Moderation
                </h2>
                <p>
                  Visual content moderation is computationally expensive and requires fundamentally
                  different models than text. Here we explain why video is orders of magnitude harder
                  than images and how the architecture handles both.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Image Classification Pipeline
                </h3>
                <p>
                  Image moderation runs multiple specialized classifiers in parallel on{' '}
                  <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip>:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Classifier</th>
                        <th>Model Architecture</th>
                        <th>What It Detects</th>
                        <th>Latency (GPU)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NSFW Detector</td>
                        <td>EfficientNet-B3 (fine-tuned)</td>
                        <td>Nudity, sexual content, graphic content</td>
                        <td>~8ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Violence Detector</td>
                        <td>ResNet-50 + attention</td>
                        <td>Weapons, blood, fights, graphic violence</td>
                        <td>~10ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Object Detector</td>
                        <td>YOLOv8</td>
                        <td>Weapons, drugs, hate symbols, logos</td>
                        <td>~12ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>OCR + Text Extractor</td>
                        <td>PaddleOCR + text classifier</td>
                        <td>Text overlaid on images (memes, screenshots)</td>
                        <td>~15ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Perceptual Hash</td>
                        <td>pHash / Microsoft PhotoDNA</td>
                        <td>Known CSAM, previously removed content</td>
                        <td>&lt;1ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  All image classifiers run in parallel. The total wall-clock latency is the maximum of any
                  single classifier (~15ms), not the sum. This parallel execution is why we use{' '}
                  <TechTooltip techId="model-serving">model serving infrastructure</TechTooltip> with
                  ensemble pipelines rather than sequential model calls.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Why Video Is Orders of Magnitude Harder Than Images
                </h3>
                <p>
                  A single image is one frame. A 60-second video at 30fps is <strong>1,800 frames</strong>.
                  Analyzing every frame at the same quality as image moderation would require 1,800x the compute.
                  At 500M video uploads per day, full-frame analysis would require 900 billion frame-level
                  inferences per day — physically impossible even with thousands of GPUs.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Video Challenge</th>
                        <th>Why It's Harder Than Images</th>
                        <th>Our Approach</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Temporal Context</td>
                        <td>A frame showing a knife is benign in a cooking video, dangerous in a threat video. The meaning depends on surrounding frames.</td>
                        <td>Temporal models (3D CNN, Video Transformer) process sequences of frames, not individual frames. They learn action-level patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio Track</td>
                        <td>Video may have compliant visuals but violating audio (hate speech, threats). Image classifiers cannot detect audio-only violations.</td>
                        <td>Separate audio extraction pipeline: speech-to-text (Whisper) followed by text moderation. Audio and visual tracks analyzed independently then fused.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Compute Cost</td>
                        <td>1,800 frames vs 1 frame = 1,800x more pixels to process. GPU memory cannot hold a full video.</td>
                        <td>Keyframe sampling: extract 1-2 frames/sec (not 30). Scene change detection focuses analysis on transitions where violations are more likely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Splice Attacks</td>
                        <td>Inserting 1 second of violating content into 59 seconds of benign content. Random sampling might miss it.</td>
                        <td>Adaptive sampling: increase sample rate in segments with rapid scene changes. Also use audio analysis as a parallel signal.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Video Moderation Architecture
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class VideoModerationPipeline:
    def classify(self, video_url: str) -> ModerationResult:
        # Step 1: Extract keyframes (1-2 fps) + audio track
        keyframes = self.keyframe_extractor.extract(video_url, fps=2)
        audio = self.audio_extractor.extract(video_url)

        # Step 2: Run image classifier on each keyframe (batched on GPU)
        frame_scores = self.image_classifier.batch_predict(keyframes)

        # Step 3: Run temporal model on keyframe sequence
        temporal_scores = self.temporal_model.predict(keyframes)

        # Step 4: Run audio pipeline (speech-to-text + text classifier)
        transcript = self.speech_to_text.transcribe(audio)
        audio_scores = self.text_classifier.predict(transcript)

        # Step 5: Fuse all signals
        fused_score = self.fusion_model.predict(
            frame_scores=frame_scores,
            temporal_scores=temporal_scores,
            audio_scores=audio_scores
        )

        # Step 6: If any single frame is high-confidence violation,
        # escalate regardless of aggregate score
        max_frame_score = max(frame_scores, key=lambda s: s.violation_prob)
        if max_frame_score.violation_prob > 0.98:
            return ModerationResult(
                action=REMOVE,
                timestamp=max_frame_score.timestamp,
                reason="High-confidence frame-level violation"
            )

        return ModerationResult(
            action=self.decision_engine.decide(fused_score),
            confidence=fused_score.overall_violation_prob
        )`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Pre-publish vs Post-publish for Video</strong>
                    <br />
                    Video is too expensive for full pre-publish analysis within 500ms. Instead, pre-publish
                    runs only the perceptual hash check (known violations) and a lightweight thumbnail classifier.
                    Full video analysis (keyframe sampling, temporal model, audio transcription) happens
                    post-publish within minutes. If a violation is found post-publish, the video is removed
                    and the uploader is notified. This is why TikTok and YouTube videos sometimes appear
                    briefly before being removed — the heavy classifiers run after initial publication.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-MODAL ANALYSIS ============ */}
          <section id="multi-modal">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔗</span>
                  Multi-Modal Analysis
                </h2>
                <p>
                  Individual modality classifiers miss a critical class of violations: those where the
                  violation emerges from the <strong>combination</strong> of modalities. Multi-modal analysis
                  is where content moderation meets its hardest technical challenge.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Context Across Modalities Matters
                </h3>
                <p>
                  Consider a meme: an image of a person eating soup with the text "When you see your ex's
                  new relationship." Both the image and text are individually harmless. Now consider the same
                  image with the text "This is what they deserve" — still ambiguous. Now add that the image
                  actually shows a historical atrocity, not a person eating soup. The meaning is entirely
                  in the combination. An image classifier sees "person eating"; a text classifier sees
                  vague commentary. Only cross-modal reasoning catches the violation.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Multi-Modal Pattern</th>
                        <th>Text Alone</th>
                        <th>Image Alone</th>
                        <th>Combined Meaning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hateful Meme</td>
                        <td>Neutral text overlay</td>
                        <td>Photo of a person/group</td>
                        <td>Text + image together dehumanizes the group. Neither modality alone is violating.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Misinformation</td>
                        <td>"Breaking news: disaster strikes"</td>
                        <td>Image from a different event/time</td>
                        <td>Real text + unrelated image creates false narrative. Both are individually "true" content.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dog Whistles</td>
                        <td>Coded language ("13/50", "triple parentheses")</td>
                        <td>Innocent image</td>
                        <td>Text contains signals meaningful only to specific communities. Context + community norms determine meaning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sarcastic Violence</td>
                        <td>"This is fine"</td>
                        <td>Image of actual emergency</td>
                        <td>May be dark humor or may be promoting violence. Requires understanding cultural meme context.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cross-Modal Fusion Architecture
                </h3>
                <p>
                  The fusion model uses <TechTooltip techId="embedding-model">embedding models</TechTooltip> to
                  project both text and image into a shared vector space, then reasons over the combined
                  representation:
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class MultiModalFusion:
    def __init__(self):
        # CLIP-like model projects text and image to same vector space
        self.text_encoder = CLIPTextEncoder()    # 512-dim embedding
        self.image_encoder = CLIPImageEncoder()  # 512-dim embedding
        self.fusion_head = CrossAttentionClassifier()

    def predict(self, text: str, image: Image,
                text_scores: dict, image_scores: dict) -> FusionResult:
        # Get embeddings in shared space
        text_emb = self.text_encoder.encode(text)      # [512]
        image_emb = self.image_encoder.encode(image)    # [512]

        # Cross-attention: let text attend to image regions
        # and image regions attend to text tokens
        fused_repr = self.fusion_head.cross_attend(
            text_embedding=text_emb,
            image_embedding=image_emb,
            text_classifier_scores=text_scores,
            image_classifier_scores=image_scores
        )

        # Classify the fused representation
        return self.fusion_head.classify(fused_repr)
        # Returns: {hateful_meme: 0.87, misinfo: 0.12, safe: 0.01}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why CLIP-Based Fusion?</strong>
                    <br />
                    CLIP (Contrastive Language-Image Pre-training) learns a shared embedding space where
                    semantically similar text and images are close together. This pre-training on 400M
                    image-text pairs gives the model strong cross-modal understanding out of the box. We
                    fine-tune CLIP's encoder on our labeled moderation data — hateful memes, misinformation
                    examples, etc. The key advantage: the model understands that "a photo of a person eating
                    soup" is far from "a photo of a historical atrocity" in the embedding space, even though
                    both might have similar pixel-level features. Meta's Hateful Memes Challenge demonstrated
                    that multi-modal models outperform unimodal approaches by 10-15% accuracy on this task.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DECISION ENGINE ============ */}
          <section id="decision-engine">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Decision Engine
                </h2>
                <p>
                  The decision engine is the bridge between ML predictions and real-world actions. It converts
                  probability scores into Allow/Flag/Remove decisions using configurable policy rules. This
                  separation is critical — <strong>ML models predict, the decision engine acts</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Threshold Tuning Is Critical
                </h3>
                <p>
                  The decision engine's thresholds directly determine the user experience. Set the threshold
                  too low (aggressive) and you over-moderate — legitimate content is removed, users leave the
                  platform. Set it too high (lenient) and you under-moderate — harmful content stays up,
                  advertisers pull out, regulators fine you.
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Severity</th>
                        <th>Auto-Remove Threshold</th>
                        <th>Flag for Review Threshold</th>
                        <th>Why This Threshold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CSAM (Child Safety)</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                        <td><code>0.70</code></td>
                        <td><code>0.30</code></td>
                        <td>Zero tolerance. Low threshold means high recall — we would rather flag 1000 false positives than miss 1 real case. Legal mandate (NCMEC reporting).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Terrorism/Extremism</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Critical</td>
                        <td><code>0.85</code></td>
                        <td><code>0.40</code></td>
                        <td>High recall needed, but slightly higher auto-remove threshold than CSAM because the domain is more ambiguous (news reporting vs propaganda).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hate Speech</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>High</td>
                        <td><code>0.92</code></td>
                        <td><code>0.55</code></td>
                        <td>Higher auto-remove threshold because hate speech is highly context-dependent. Over-moderation here disproportionately affects minority communities who discuss hate they experience.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>NSFW/Nudity</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>High</td>
                        <td><code>0.90</code></td>
                        <td><code>0.60</code></td>
                        <td>Well-defined visual patterns, models are accurate. But art, breastfeeding, and medical content create false positives — review threshold catches these.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Spam</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td><code>0.95</code></td>
                        <td><code>0.70</code></td>
                        <td>High precision preferred — removing a legitimate post as "spam" is very frustrating for users. Spam also does less harm than staying up briefly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Misinformation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Variable</td>
                        <td><code>N/A (no auto-remove)</code></td>
                        <td><code>0.50</code></td>
                        <td>Misinformation is almost never auto-removed — the line between "wrong" and "different opinion" is too blurry for automation. All flagged items go to human fact-checkers.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Policy Rules Engine
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class DecisionEngine:
    def decide(self, scores: ClassificationScores,
               context: ContentContext) -> Action:
        # 1. Check critical categories first (CSAM, terrorism)
        for category in CRITICAL_CATEGORIES:
            if scores[category] > self.thresholds[category].auto_remove:
                return Action.REMOVE_IMMEDIATELY
            if scores[category] > self.thresholds[category].flag_review:
                return Action.FLAG_URGENT  # 1-hour SLA review

        # 2. Apply regional policy overrides
        regional_thresholds = self.get_regional_thresholds(context.region)
        # EU DSA requires faster action -> lower thresholds
        # Different countries have different hate speech definitions

        # 3. Check user's violation history (repeat offenders)
        if context.user_strike_count >= 2:
            # Lower thresholds by 10% for repeat offenders
            adjusted = self.adjust_for_history(regional_thresholds, context)
        else:
            adjusted = regional_thresholds

        # 4. Evaluate all categories
        for category in ALL_CATEGORIES:
            if scores[category] > adjusted[category].auto_remove:
                return Action.REMOVE
            if scores[category] > adjusted[category].flag_review:
                return Action.FLAG_STANDARD  # 24-hour SLA review

        # 5. Check virality -- viral content gets extra scrutiny
        if context.predicted_virality > 0.8:
            if any(scores[cat] > 0.3 for cat in HIGH_HARM_CATEGORIES):
                return Action.FLAG_PRIORITY  # Fast-track review

        return Action.ALLOW`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Separate ML from Policy?</strong>
                    <br />
                    The ML model outputs a probability: "This text is 87% likely to be hate speech." The
                    decision engine determines what to DO about that probability. This separation is essential
                    because: (1) Policy changes frequently — the EU DSA may require new thresholds, which can
                    be deployed as a config change, not a model retrain. (2) Different regions have different
                    laws — Germany's NetzDG has stricter hate speech requirements than US law. (3) Thresholds
                    can be tuned based on real-time precision/recall metrics without touching the model.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ HUMAN REVIEW SYSTEM ============ */}
          <section id="human-review">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">👥</span>
                  Human Review System
                </h2>
                <p>
                  Automated systems handle 95%+ of moderation decisions. The remaining 5% — the borderline
                  cases, the contextually ambiguous content, the adversarial evasion attempts — require human
                  judgment. The human review system is not a fallback; it is a <strong>core component</strong>{' '}
                  of the moderation pipeline.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Humans Remain Essential
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong>Cultural context:</strong> "Banter" between friends in one culture is harassment
                    in another. No ML model captures the full spectrum of cultural norms across 200+ countries.
                  </li>
                  <li>
                    <strong>Novel violations:</strong> When a new meme format emerges, there is no training data.
                    Humans identify the pattern first; models learn from their labels later.
                  </li>
                  <li>
                    <strong>Legal defensibility:</strong> Regulators (EU DSA, UK Online Safety Act) require
                    human review for content removal decisions that affect freedom of expression. Full automation
                    is legally insufficient in many jurisdictions.
                  </li>
                  <li>
                    <strong>Model calibration:</strong> Human decisions are the ground truth that calibrates
                    model thresholds. Without ongoing human review, model performance degrades as content
                    distribution shifts.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Queue Management Architecture
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Queue</th>
                        <th>SLA</th>
                        <th>Priority Signal</th>
                        <th>Routing Logic</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Critical (CSAM, Terrorism)</td>
                        <td style={{ color: '#ef4444' }}>1 hour</td>
                        <td>Model confidence 0.30-0.70 for critical categories</td>
                        <td>Routed to specially trained reviewers with law enforcement liaison access. Mandatory NCMEC reporting if confirmed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Urgent (Violence, Self-Harm)</td>
                        <td style={{ color: '#f59e0b' }}>4 hours</td>
                        <td>High severity + high predicted virality</td>
                        <td>Routed to reviewers with crisis training. Content involving self-harm triggers additional user safety outreach.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Standard (Hate Speech, Harassment)</td>
                        <td>24 hours</td>
                        <td>Model confidence in borderline range (0.55-0.92)</td>
                        <td>Routed by language and cultural expertise. A Hindi hate speech case goes to a Hindi-speaking reviewer familiar with regional context.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Appeals</td>
                        <td>48 hours</td>
                        <td>User-initiated appeal of a removal decision</td>
                        <td>Routed to a DIFFERENT reviewer than the original decision maker. Fresh eyes requirement ensures fairness.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Reviewer Tooling & Quality Assurance
                </h3>
                <p>
                  Reviewer tools are a product in themselves. The goal: minimize time-to-decision while
                  maximizing decision quality.
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔍',
                      title: 'Context Panel',
                      desc: 'Shows the content alongside user history, conversation thread, account age, prior violations, and the ML model\'s confidence scores. Reviewers see WHY the model flagged it, not just the content itself. This reduces review time from 5 minutes to 2-3 minutes.',
                    },
                    {
                      icon: '📊',
                      title: 'Decision Templates',
                      desc: 'Pre-built decision options with policy citations. Instead of free-text explanations, reviewers select from structured options like "Hate speech - attacks based on race (Community Standard 12.1)." This ensures consistency across 100K+ reviewers.',
                    },
                    {
                      icon: '🔀',
                      title: 'Blind Review Calibration',
                      desc: '5% of items are randomly assigned to two reviewers independently. Agreement rates are tracked per reviewer and per category. Reviewers with low agreement rates receive additional training. Categories with low agreement indicate unclear policies needing revision.',
                    },
                    {
                      icon: '🛡️',
                      title: 'Reviewer Wellness',
                      desc: 'Exposure limits: reviewers cannot review CSAM or extreme violence for more than 4 hours per shift. Content is blurred by default with explicit opt-in to view. Mandatory mental health support and regular breaks. This is both ethical and practical — burned-out reviewers make worse decisions.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Hidden Scale Challenge</strong>
                    <br />
                    10M reviews/day at 5 minutes each = 833K reviewer-hours/day. That is roughly 100K
                    full-time reviewers across three shifts, spanning every language and time zone. Meta
                    employs approximately 40K content moderators (a mix of employees and contractors).
                    The #1 way to reduce this cost is to improve model precision — every 1% reduction
                    in the flag rate eliminates 40M unnecessary reviews per year (4B items/day x 1%
                    x 365 days). This is why the training pipeline is a first-class component, not an
                    afterthought.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ APPEAL & TRANSPARENCY ============ */}
          <section id="appeal-transparency">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚖️</span>
                  Appeal & Transparency
                </h2>
                <p>
                  An appeal system is not a nice-to-have — it is a <strong>legal requirement</strong> under
                  EU Digital Services Act (DSA), UK Online Safety Act, and similar regulations. More importantly,
                  it is how the system corrects its own mistakes and builds user trust.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Appeal Systems Build Trust
                </h3>
                <p>
                  Research shows that users who have a negative moderation experience but receive a fair appeal
                  process are <strong>more loyal</strong> than users who never had a moderation encounter. The
                  appeal process demonstrates that the platform takes fairness seriously. Conversely, users who
                  feel wrongly silenced with no recourse leave the platform and create negative publicity.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Appeal Workflow
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'User Submits Appeal',
                      desc: 'User receives a notification explaining what was removed and which policy was violated. They can submit an appeal with additional context ("This was satire," "This is news reporting," "This was reclaimed language within my community"). The appeal form is structured to collect relevant context efficiently.',
                    },
                    {
                      title: 'Fresh Eyes Review',
                      desc: 'The appeal is routed to a DIFFERENT reviewer than the one who made the original decision. This is critical — the same reviewer would likely make the same decision again (confirmation bias). The new reviewer sees the content, the original decision reason, and the user\'s appeal context.',
                    },
                    {
                      title: 'Decision + Explanation',
                      desc: 'The reviewer either upholds the removal (with explanation) or reverses it (content is restored). Either way, the user receives a human-readable explanation citing the specific policy. Machine-generated explanations are supplemented with human context. "Your post was removed for violating our hate speech policy (Section 12.1) because it contained language that attacks people based on ethnicity."',
                    },
                    {
                      title: 'Escalation to Oversight Board',
                      desc: 'For contentious cases (satire, political speech, public interest), users can escalate to an independent oversight board. Meta\'s Oversight Board reviews ~100 cases per year and sets policy precedents. These decisions are binding on the platform and update future policy guidelines.',
                    },
                    {
                      title: 'Model Feedback',
                      desc: 'Every appeal decision — whether upheld or reversed — becomes a labeled training example. Reversed decisions are especially valuable: they represent cases where the model was wrong, exactly the distribution the model needs to learn. Active learning prioritizes these reversed-appeal examples in the next training batch.',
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
                  Transparency Reporting
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Measures</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Proactive Detection Rate</td>
                        <td>% of violations caught by automation before user reports</td>
                        <td>Meta reports 95%+ for most categories. Shows the system is working proactively, not reactively.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Appeal Overturn Rate</td>
                        <td>% of appeals where the original decision was reversed</td>
                        <td>If overturn rate is too high (&gt;20%), the automation is making too many mistakes. If too low (&lt;1%), the appeal process may not be meaningful.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prevalence</td>
                        <td>Estimated % of content views that are violating</td>
                        <td>The ultimate metric. Even if you remove 99% of violations, the remaining 1% might get 90% of views (viral content). Prevalence measures actual harm exposure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time to Action</td>
                        <td>Median time from content creation to removal</td>
                        <td>A violent video viewed 1M times in 30 minutes then removed has already caused harm. Speed of action is as important as accuracy.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>EU DSA Compliance</strong>
                    <br />
                    The EU Digital Services Act (effective Feb 2024) requires: (1) Clear explanation of why
                    content was removed, citing the specific rule. (2) An appeal mechanism with human review.
                    (3) Transparency reports published every 6 months with action counts per category. (4)
                    Annual independent audits of moderation systems. The architecture must support all of these
                    as first-class features, not bolted-on afterthoughts. The audit trail stored in{' '}
                    <TechTooltip techId="cassandra">Cassandra</TechTooltip> (immutable, time-series) provides
                    the data backbone for compliance reporting.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING PIPELINE ============ */}
          <section id="training-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔄</span>
                  Training Pipeline
                </h2>
                <p>
                  A content moderation system that does not continuously learn is a content moderation system
                  that continuously degrades. Adversarial actors evolve their tactics weekly. New slang, new
                  meme formats, new evasion techniques emerge constantly. The training pipeline is what keeps
                  the system ahead of the adversaries.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Continuous Learning Is Necessary
                </h3>
                <ul className="inline-list">
                  <li>
                    <strong>Distribution shift:</strong> The content distribution changes daily. During elections,
                    political misinformation spikes. During conflicts, graphic violence and hate speech surge.
                    A model trained on last quarter's data is already stale.
                  </li>
                  <li>
                    <strong>Adversarial adaptation:</strong> When the model learns to detect "h4t3," users switch
                    to "h-a-t-e" with invisible Unicode characters. It is an arms race where the model must
                    re-learn continuously.
                  </li>
                  <li>
                    <strong>Policy evolution:</strong> Platform policies change. What was "borderline" yesterday
                    may be clearly violating today (e.g., COVID misinformation policies evolved rapidly in 2020-2021).
                    Models must be retrained to reflect updated policy definitions.
                  </li>
                  <li>
                    <strong>New content formats:</strong> When TikTok popularized short-form video, existing
                    moderation models trained on long-form YouTube content performed poorly on the new format.
                    The training pipeline must adapt to new formats within weeks, not months.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Training Pipeline Architecture
                </h3>

                {/* Inline SVG - Training Pipeline */}
                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 280" style={{ width: '100%', maxWidth: 900, display: 'block', margin: '0 auto' }}>
                    <rect width="900" height="280" fill="#0f172a" rx="12" />
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">Continuous Training Pipeline</text>

                    {/* Data Sources */}
                    <rect x="20" y="55" width="150" height="55" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="95" y="78" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Data Sources</text>
                    <text x="95" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">Human Reviews + Appeals</text>
                    <text x="95" y="106" textAnchor="middle" fill="#94a3b8" fontSize="9">User Reports + Labels</text>

                    <line x1="170" y1="82" x2="210" y2="82" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowTrain)" />

                    {/* Active Learning */}
                    <rect x="210" y="55" width="140" height="55" rx="8" fill="#1e293b" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="280" y="78" textAnchor="middle" fill="#d8b4fe" fontSize="11" fontWeight="600">Active Learning</text>
                    <text x="280" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">Select most informative</text>
                    <text x="280" y="106" textAnchor="middle" fill="#94a3b8" fontSize="9">samples for labeling</text>

                    <line x1="350" y1="82" x2="390" y2="82" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowTrain)" />

                    {/* Data Labeling */}
                    <rect x="390" y="55" width="140" height="55" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="460" y="78" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">Data Labeling</text>
                    <text x="460" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">Quality-checked labels</text>
                    <text x="460" y="106" textAnchor="middle" fill="#94a3b8" fontSize="9">Multi-annotator consensus</text>

                    <line x1="530" y1="82" x2="570" y2="82" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowTrain)" />

                    {/* Model Training */}
                    <rect x="570" y="55" width="140" height="55" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                    <text x="640" y="78" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Model Training</text>
                    <text x="640" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">Fine-tune on new data</text>
                    <text x="640" y="106" textAnchor="middle" fill="#94a3b8" fontSize="9">GPU cluster training</text>

                    <line x1="710" y1="82" x2="740" y2="82" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowTrain)" />

                    {/* Evaluation */}
                    <rect x="740" y="55" width="140" height="55" rx="8" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
                    <text x="810" y="78" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Evaluation</text>
                    <text x="810" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">A/B test vs current model</text>
                    <text x="810" y="106" textAnchor="middle" fill="#94a3b8" fontSize="9">Safety validation suite</text>

                    {/* Second row: Deployment */}
                    <line x1="810" y1="110" x2="810" y2="150" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowTrain)" />

                    <rect x="570" y="150" width="310" height="50" rx="8" fill="#1a332e" stroke="#10b981" strokeWidth="2" />
                    <text x="725" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Canary Deployment (5% traffic)</text>
                    <text x="725" y="190" textAnchor="middle" fill="#94a3b8" fontSize="10">Monitor precision/recall for 24h then full rollout</text>

                    {/* Feedback arrow back */}
                    <path d="M 570 175 L 95 175 L 95 110" fill="none" stroke="#6366f1" strokeWidth="1" strokeDasharray="4" markerEnd="url(#arrowTrain)" />
                    <text x="330" y="168" fill="#a5b4fc" fontSize="9">Production decisions feed back as training data</text>

                    {/* Feature Store */}
                    <rect x="20" y="210" width="200" height="45" rx="8" fill="#1e293b" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4" />
                    <text x="120" y="231" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">Feature Store</text>
                    <text x="120" y="247" textAnchor="middle" fill="#94a3b8" fontSize="9">User history, content embeddings, context features</text>

                    <defs>
                      <marker id="arrowTrain" viewBox="0 0 10 7" refX="9" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Active Learning: Maximizing Label Value
                </h3>
                <p>
                  Not all training examples are equally valuable. Active learning selects the most informative
                  examples — typically borderline cases where the model is most uncertain (confidence between
                  0.4 and 0.6). Labeling a case the model is 99% confident about teaches it nothing new.
                  Labeling a case it is 50% uncertain about teaches it the most.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Pseudocode)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class ActiveLearningSelector:
    def select_for_labeling(self, unlabeled_pool: list,
                            budget: int = 10000) -> list:
        """Select the most informative samples for human labeling."""

        scored = []
        for content in unlabeled_pool:
            prediction = self.model.predict(content)

            # Uncertainty sampling: most uncertain = most informative
            uncertainty = 1.0 - abs(prediction.confidence - 0.5) * 2

            # Diversity: penalize samples too similar to already selected
            diversity = self.compute_diversity(content, scored)

            # Representativeness: prefer samples from underrepresented regions
            representativeness = self.compute_representativeness(content)

            score = (0.5 * uncertainty +
                     0.3 * diversity +
                     0.2 * representativeness)
            scored.append((content, score))

        # Return top-k by combined score
        scored.sort(key=lambda x: x[1], reverse=True)
        return [content for content, _ in scored[:budget]]`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Retraining Cadence</strong>
                    <br />
                    Models are retrained on a weekly cadence for most categories, and daily for rapidly
                    evolving threats (e.g., during a crisis or election). Each retrain uses the last 6 months
                    of labeled data, with recent data weighted 3x more than older data. Before deployment,
                    every new model must pass a safety validation suite — a fixed test set of 10K+ known
                    edge cases. If the new model regresses on any critical category (CSAM, terrorism) by
                    even 0.1%, deployment is blocked automatically. This is the model equivalent of a unit
                    test suite.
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
                  Scaling Strategies
                </h2>
                <p>
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. We don't apply scaling techniques randomly — each one is a targeted
                  response to a measured constraint.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🎮',
                      title: 'GPU Auto-Scaling',
                      desc: <>The <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> auto-scales based on Kafka consumer lag. When the queue grows beyond 30 seconds of pending items, new GPU instances spin up. This handles the 3x traffic spikes during global events. Why Kafka lag as the signal? Because it directly measures "how behind is the moderation pipeline" — a more meaningful metric than CPU utilization.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Model Parallelism & Batching',
                      desc: <>Dynamic batching on <TechTooltip techId="model-serving">model serving infrastructure</TechTooltip> groups 32-64 inference requests into a single GPU forward pass. This increases throughput from ~200 items/sec/GPU to ~2,000 items/sec/GPU. For very large models, model parallelism splits the model across 2-4 GPUs. This is how a 10B-parameter model fits in GPU memory.</>,
                    },
                    {
                      icon: '📨',
                      title: 'Priority Queues',
                      desc: <><TechTooltip techId="kafka">Kafka</TechTooltip> topics are prioritized: pre-publish content (user waiting) has higher priority than post-publish batch scanning. Within pre-publish, content from high-engagement accounts (influencers, news orgs) is prioritized because their content reaches more people faster. Kafka consumer groups read from priority topics first.</>,
                    },
                    {
                      icon: '🌐',
                      title: 'Geographic Distribution',
                      desc: <>ML inference runs in 3 regions: US-East, EU-West, Asia-Pacific. Content is routed to the nearest region. This reduces latency (cross-continent round trips add 100-200ms) and provides fault tolerance. If the US cluster goes down, EU handles overflow. Each region maintains a full copy of all models via <TechTooltip techId="aws-s3">S3</TechTooltip> cross-region replication.</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Hash-Based Deduplication',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip> stores perceptual hashes of recently classified content. When the same meme image is uploaded by 10,000 users, only the first instance runs through the full ML pipeline. The remaining 9,999 copies receive the cached classification result in &lt;1ms. At Meta scale, this eliminates 30-40% of GPU inference, saving millions in compute costs.</>,
                    },
                    {
                      icon: '📊',
                      title: 'Cascading Cost Optimization',
                      desc: 'The cascade design (lightweight to medium to heavy model) means 80% of content only touches the cheapest model. The expensive heavy model processes only 5% of items. If we processed everything with the heavy model, GPU costs would be 20x higher. The cascade is not just an architecture pattern — it is the cost optimization strategy.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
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
                  A senior engineer doesn't just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks and how we address each one. Interviewers often
                  ask: "What would fail first if traffic doubled?"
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Adversarial Content Evolution</td>
                        <td>Bad actors constantly invent new evasion techniques faster than weekly retraining can keep up</td>
                        <td>Real-time blocklist updates, text normalization pipeline that handles novel obfuscation, rapid model patching for emergent threats (hotfix retraining within hours)</td>
                        <td>Waves of violating content bypass automated detection for days until the next retrain cycle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cultural Context Blindness</td>
                        <td>Models trained primarily on English/Western content fail in other cultural contexts. What is offensive varies by region.</td>
                        <td>Region-specific fine-tuned models, diverse reviewer workforce, regional policy teams. Language-specific test suites that catch regressions in low-resource languages.</td>
                        <td>Systematic under-moderation in Global South languages (as happened with Meta in Myanmar), over-moderation of minority communities in Western contexts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency for Viral Content</td>
                        <td>A violating video goes viral in 5 minutes but heavy video analysis takes 10 minutes. Millions of views before removal.</td>
                        <td>Virality predictor runs in parallel — content predicted to go viral is fast-tracked for heavy analysis. Pre-publish holds suspected violating content from high-engagement accounts.</td>
                        <td>The Christchurch shooting video: 1.5M copies removed in 24 hours, but millions of views happened in the first hour.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion</td>
                        <td>50+ models loaded simultaneously on GPU cluster. Large models (10B+ params) require 20-40GB of GPU memory each.</td>
                        <td>Model multiplexing: load popular models permanently, swap less-used models on demand. Model quantization (INT8 reduces memory by 50%). Dedicated GPU pools per model tier.</td>
                        <td>Inference requests timeout because no GPU has the required model loaded. Queue depth grows indefinitely.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Human Review Backlog</td>
                        <td>Traffic spike generates 2x the normal flag volume. Reviewers cannot scale instantly (hiring takes months).</td>
                        <td>Dynamic threshold adjustment: during spikes, raise the flag threshold slightly (e.g., from 0.55 to 0.65) to reduce volume. Accepted trade-off: lower recall temporarily to prevent catastrophic backlog.</td>
                        <td>Review SLA breaches. Content that should be removed stays up for days instead of hours.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>Classifier consumers cannot keep up during traffic spikes, causing moderation delay</td>
                        <td>Auto-scale GPU consumers based on lag metric. Kafka retains messages for 72 hours — no data loss. Priority queues ensure pre-publish items are processed first.</td>
                        <td>Post-publish moderation delayed by hours. Violating content stays up longer than SLA allows.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing the adversarial evasion bottleneck demonstrates real-world awareness.
                    Say: "The most dangerous bottleneck isn't technical — it's adversarial. Bad actors are actively
                    trying to evade detection, and the model is always one step behind the latest technique. Here's
                    how the continuous training pipeline and text normalization address this..." This signals you
                    understand content moderation as an ongoing arms race, not a one-time system deployment.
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
                  making the "right" choice — it's being able to <strong>articulate what you're giving up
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Precision vs Recall (per category)</td>
                        <td>High recall (99.9%) for critical categories catches nearly all severe violations</td>
                        <td>Lower precision = more false positives = legitimate content wrongly removed</td>
                        <td>For CSAM/terrorism, missing one real case has catastrophic consequences. A wrongly removed post can be restored via appeal in 48h. The asymmetry of harm justifies the bias toward recall.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Speed vs Accuracy (pre-publish)</td>
                        <td>Sub-500ms latency keeps the user experience fast</td>
                        <td>Lightweight models used pre-publish are less accurate than heavy models</td>
                        <td>Users would leave a platform where posting takes 5 seconds. The post-publish heavy analysis catches what pre-publish missed. The 2-pipeline design (fast + thorough) gives us both.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Automation vs Human Judgment</td>
                        <td>95% of content moderated automatically, fast and cheap</td>
                        <td>5% of cases still need expensive human review. Automation makes systematic errors.</td>
                        <td>Full automation drops recall below acceptable levels for nuanced cases. Full human review is impossible at 4B items/day. The hybrid lets automation handle the easy 95% and humans handle the hard 5%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascading models vs Single heavy model</td>
                        <td>20x lower GPU cost. 80% of content exits at the cheapest stage.</td>
                        <td>Implementation complexity. Three model versions to maintain. Cascade handoff points add latency.</td>
                        <td>At 4B items/day, the GPU cost savings of cascading vs single-model is ~$10M/year. The engineering complexity pays for itself many times over.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Over-moderation vs Under-moderation</td>
                        <td>Erring toward removal keeps the platform "safe" for advertisers and regulators</td>
                        <td>Legitimate speech is silenced. Minority communities disproportionately affected.</td>
                        <td>This is THE hardest trade-off. The answer varies by category. For CSAM: over-moderate aggressively. For political speech: under-moderate and let humans decide. There is no universal correct answer — the decision engine encodes these per-category trade-offs explicitly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Regional policies vs Global consistency</td>
                        <td>Comply with local laws (EU DSA, German NetzDG)</td>
                        <td>A post may be visible in the US but removed in Germany. Inconsistency confuses users.</td>
                        <td>Legal compliance is non-negotiable — fines for DSA violations are up to 6% of global revenue. Regional policy overrides in the decision engine handle this without changing the ML models. The models predict; the policy layer decides per-region.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fundamental Tension</strong>
                    <br />
                    Content moderation exists in a permanent tension between two principles: (1) <strong>Free
                    expression</strong> — users should be able to share ideas freely, and moderation systems
                    should not become censorship tools. (2) <strong>User safety</strong> — users should be
                    protected from harmful content, and platforms have a duty of care.
                    <br /><br />
                    No technical architecture resolves this tension. What the architecture CAN do is make the
                    trade-offs <strong>explicit, configurable, auditable, and appealable</strong>. The decision
                    engine makes thresholds visible. The audit trail makes decisions traceable. The appeal
                    system makes mistakes correctable. The transparency reports make outcomes measurable.
                    The technology does not solve the ethical problem — it provides the infrastructure for
                    humans to navigate it responsibly.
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
                  <li><span>1.</span>"Community Standards Enforcement Report" - Meta Transparency Center (quarterly reports on moderation actions across all categories)</li>
                  <li><span>2.</span>"The Hateful Memes Challenge" - Meta AI Research (benchmark for multi-modal hate speech detection)</li>
                  <li><span>3.</span>"Jigsaw: Perspective API" - Google Jigsaw (toxicity scoring for text, used by publications worldwide)</li>
                  <li><span>4.</span>"Content Moderation at Scale" by Maarten Sap et al. — Survey of NLP approaches to hate speech detection</li>
                  <li><span>5.</span>"Scaling Content Moderation" - YouTube Official Blog (how YouTube handles 500+ hours of video uploaded per minute)</li>
                  <li><span>6.</span>"The Digital Services Act" - European Commission (regulatory framework shaping moderation system requirements)</li>
                  <li><span>7.</span>"PhotoDNA" - Microsoft (perceptual hashing technology for CSAM detection, used by all major platforms)</li>
                  <li><span>8.</span>"Learning with Limited Labels" by Settles (Active learning techniques for efficient model training)</li>
                  <li><span>9.</span>"Designing Machine Learning Systems" by Chip Huyen (O'Reilly) — Chapters on ML pipelines, model serving, and continuous learning</li>
                  <li><span>10.</span>"Oversight Board Annual Report" - Meta Oversight Board (case studies on content moderation appeal decisions)</li>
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
                    { id: 'gpu-cluster', name: 'GPU Cluster', icon: '🎮' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'transformer', name: 'Transformer', icon: '🤖' },
                    { id: 'embedding-model', name: 'Embedding Models', icon: '🧬' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'aws-s3', name: 'AWS S3', icon: '🪣' },
                    { id: 'cdn', name: 'CDN', icon: '🌐' },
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

export default ContentModerationSystem;
