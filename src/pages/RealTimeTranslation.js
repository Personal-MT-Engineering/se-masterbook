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
  { id: 'nmt-architecture', label: 'NMT Architecture' },
  { id: 'language-detection', label: 'Language Detection' },
  { id: 'streaming-translation', label: 'Streaming Translation' },
  { id: 'domain-adaptation', label: 'Domain Adaptation' },
  { id: 'quality-estimation', label: 'Quality Estimation' },
  { id: 'model-serving', label: 'Model Serving at Scale' },
  { id: 'architecture', label: 'High-Level Architecture' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function RealTimeTranslation() {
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
            <h1 className="problem-detail__title">Design a Real-Time Translation System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 Google, Meta, Microsoft, DeepL, Apple</span>
              <span className="problem-detail__meta-item">🏗️ System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API Design</span>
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
                    <span className="summary-box__item-value">Design a scalable real-time translation system supporting 100+ languages for text and speech</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">1B+ daily requests, 10K+ language pairs, sub-200ms text latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Neural model serving, streaming speech translation, quality at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Transformer models, GPU clusters, gRPC, Redis, Kafka, Kubernetes</span>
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
                  A real-time translation system converts text or speech from one language to another with
                  minimal latency. Services like Google Translate, DeepL, and Apple Translate process
                  billions of requests daily, supporting over 100 languages across text, speech, image,
                  and document modalities.
                </p>
                <p>
                  As of today, Google Translate alone handles over <strong>1 billion daily translations</strong> across
                  more than <strong>133 languages</strong>. DeepL, while supporting fewer languages, consistently
                  outperforms competitors in translation quality for European languages, achieving
                  BLEU scores 5-10 points higher than alternatives. The market for machine translation
                  is projected to exceed $30 billion by 2028.
                </p>
                <p>
                  Designing a real-time translation system is a demanding system design interview question
                  because it sits at the intersection of <strong>machine learning infrastructure</strong>,
                  {' '}<strong>low-latency serving</strong>, and <strong>distributed systems</strong>. You must
                  reason about GPU resource management, model optimization, streaming protocols, and
                  multilingual data pipelines — problems that distinguish ML systems engineers from
                  general backend engineers.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    Start by clarifying the scope: text-only or text + speech? How many languages?
                    What latency targets? A text-only system with 10 languages is fundamentally different
                    from a speech-to-speech system with 100+ languages. Scope determines whether you
                    need GPU clusters or can get away with CPU inference.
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
                  Before thinking about GPUs, models, or any technology, ask: <strong>what does the
                  system actually do?</strong> A translation system, at its core, performs four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Detect:</strong> Identify the source language of the input (text or speech).</li>
                  <li><strong>Encode:</strong> Transform the source input into a language-agnostic representation.</li>
                  <li><strong>Decode:</strong> Generate the target language output from the representation.</li>
                  <li><strong>Serve:</strong> Deliver the result under strict latency constraints.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>compute-bound nature</strong> of the problem.
                  Unlike Instagram (I/O-bound, read-heavy), translation is CPU/GPU-bound. Each request
                  requires a neural network forward pass that costs 10-100ms of GPU time. This single
                  observation drives the entire architecture toward GPU optimization, batching, and
                  model compression.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you say "translation is fundamentally compute-bound,
                    not I/O-bound, which means our bottleneck is GPU throughput rather than database
                    queries," they immediately know you understand the problem at a deep level.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Serving at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each translation requires a GPU forward pass. Serving 1B requests/day on GPUs is extremely expensive. Must batch, quantize, and route efficiently to meet latency targets.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Speech Translation</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Speech arrives as a continuous audio stream. Must detect sentence boundaries, transcribe, translate, and synthesize speech in real time with under 500ms end-to-end latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality Across 100+ Languages</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Low-resource languages (Yoruba, Khmer) have limited training data. A single multilingual model cannot match per-pair quality. Need adaptive strategies per language pair.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Domain Adaptation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Medical, legal, and technical texts have specialized vocabulary. A general model translates "court" differently in sports vs. law. Requires domain-specific terminology management.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Language Detection</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Well-solved problem with fastText or CLD3. 99%+ accuracy for most languages with just a few words of input. Not the core challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> Model serving at scale is the hardest problem. This is where 50%
                  of our design effort should go. An interviewer will probe how you handle GPU utilization,
                  batching strategies, and latency-throughput trade-offs.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our
                  architectural decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~12K translation QPS</strong> — Each translation requires 30-100ms of GPU time.
                    A single A100 GPU handles roughly 50-200 translations/second depending on sequence length.
                    We need 60-240 GPUs just for the inference hot path.
                  </li>
                  <li>
                    <strong>100+ languages = 10,000+ potential language pairs</strong> — We cannot train a
                    separate model for each pair. A multilingual model or pivot-through-English approach is
                    mandatory.
                  </li>
                  <li>
                    <strong>Sub-200ms latency for text</strong> — Network round trip is 20-50ms. That leaves
                    150ms for the actual translation. Autoregressive decoding (token-by-token generation) for
                    a 30-token output at 5ms/token is exactly 150ms. No room for inefficiency.
                  </li>
                  <li>
                    <strong>Sub-500ms for speech</strong> — Must include ASR (speech-to-text), translation,
                    and TTS (text-to-speech). Each stage gets roughly 150ms. Pipelining and streaming are
                    not optional.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    GPU inference servers not because they are impressive, but because a Transformer model
                    with 600M parameters physically cannot run fast enough on CPUs to meet 200ms latency.
                    A CPU takes 2-5 seconds for the same forward pass. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Model Strategy - One Model or Many?
                </h3>
                <p>
                  This is the most consequential decision in the entire system. We have three options:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Pair Models</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>100 languages = 9,900 directed pairs. Even with 100MB per model, that is 990GB of models to load. GPU memory cannot hold this. Deployment complexity is a nightmare.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Multilingual Model</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>One model handles all pairs. Simple to deploy. But quality suffers for low-resource pairs (the "curse of multilinguality" — adding more languages degrades each). BLEU drops 3-8 points vs. dedicated models.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiered Hybrid</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Tier 1: Dedicated high-quality models for top 20 language pairs (EN-ES, EN-ZH, EN-FR, etc. covering 80% of traffic). Tier 2: Regional multilingual models for medium pairs. Tier 3: A single massively multilingual model as fallback for rare pairs. Best quality where it matters most.</td>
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
                      desc: 'Draw the pipeline from input to output. Identify the translation engine, model registry, caching layer, and streaming infrastructure. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the NMT Engine',
                      desc: 'Zoom into the Transformer encoder-decoder. Design the tokenization strategy, attention mechanism, and decoding pipeline. This is where you prove ML systems depth.',
                    },
                    {
                      title: 'Model Serving Infrastructure',
                      desc: 'Define how models are loaded, batched, and served on GPU clusters. Include quantization, dynamic batching, and auto-scaling strategies.',
                    },
                    {
                      title: 'API and Streaming Design',
                      desc: 'Design the REST API for text and the WebSocket/gRPC streaming API for speech. Include language detection, quality scores, and alternative translations.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does your GPU cluster handle the throughput? Does your cache reduce enough load? Does the latency budget add up? Numbers catch wishful thinking.',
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
                    Many candidates treat translation as a simple API wrapper around a model. The real
                    challenge is not the model itself — it is serving the model at scale with consistent
                    latency, handling 100+ languages efficiently, and managing the lifecycle of dozens of
                    model versions simultaneously. The infrastructure IS the design problem.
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
                      <li>Translate text between 100+ languages in real time</li>
                      <li>Auto-detect source language from input text or speech</li>
                      <li>Stream speech-to-speech translation with low latency</li>
                      <li>Support domain-specific terminology (medical, legal, technical)</li>
                      <li>Provide translation quality confidence scores</li>
                      <li>Offer alternative translations for ambiguous inputs</li>
                      <li>Translate documents while preserving formatting</li>
                      <li>Support glossary overrides for enterprise customers</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Text translation latency under 200ms p99</li>
                      <li>Speech translation latency under 500ms p99</li>
                      <li>High availability (99.95% uptime SLA)</li>
                      <li>Support 1B+ daily translation requests</li>
                      <li>BLEU score above 35 for high-resource pairs, above 20 for low-resource</li>
                      <li>Horizontally scalable GPU inference</li>
                      <li>Graceful degradation under load (quality tiers)</li>
                      <li>Data privacy compliance (GDPR — no storing user translations without consent)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Sub-200ms text latency"</strong> — This constraint eliminates any architecture
                    where translation requires multiple sequential model calls. A Transformer with 600M
                    parameters takes approximately 50-80ms for a single forward pass on an A100. With
                    autoregressive decoding generating 30 tokens, that is 30 x 5ms = 150ms for decoding
                    alone. Adding network overhead leaves almost no margin. This forces us to use speculative
                    decoding, KV-cache optimization, and aggressive batching.
                    <br /><br />
                    <strong>"100+ languages"</strong> — This rules out per-pair models (9,900+ pairs). It forces
                    a multilingual approach with pivot languages, which directly impacts model architecture
                    and serving topology.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core translation pipeline: text translation, speech
                    streaming, model serving infrastructure, and quality management. We will not cover
                    OCR-based image translation or offline translation packs in detail, but will note
                    how they integrate into the architecture.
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
                  <strong> the mechanism by which we size our GPU cluster and eliminate infeasible approaches</strong>.
                  Each number below directly dictates infrastructure sizing.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B</div>
                    <div className="estimation-card__label">Daily Requests</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~12K</div>
                    <div className="estimation-card__label">Peak QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100+</div>
                    <div className="estimation-card__label">Languages</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;200ms</div>
                    <div className="estimation-card__label">Text Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average QPS</td>
                        <td>1B / 86,400s</td>
                        <td><code>~11,600</code></td>
                        <td>With GPU throughput of ~150 req/s per A100, need minimum 77 GPUs just for average load.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>11,600 x 3 (peak factor)</td>
                        <td><code>~35,000</code></td>
                        <td>Need 230+ GPUs at peak. Auto-scaling GPU instances is slow (2-5 min cold start) — must over-provision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Hours/Day</td>
                        <td>1B x 60ms avg inference / 3600s</td>
                        <td><code>~16,700 GPU-hrs</code></td>
                        <td>At $2/GPU-hr (A100 on-demand), that is $33K/day or $12M/year. Cost optimization is critical.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Hit Rate Target</td>
                        <td>Repeated phrases = ~30% of traffic</td>
                        <td><code>30% savings</code></td>
                        <td>Caching reduces GPU load by 30%. That is 70 fewer GPUs needed — $3.6M/year savings.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Storage</td>
                        <td>20 dedicated + 5 multilingual models x 2.5GB avg</td>
                        <td><code>~62.5 GB</code></td>
                        <td>Fits in a single GPU node memory. Model loading is not the bottleneck — inference compute is.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Speech Bandwidth</td>
                        <td>50M speech requests x 30s avg x 16kbps</td>
                        <td><code>~3 TB/day</code></td>
                        <td>Audio streaming bandwidth is manageable. The bottleneck is ASR + TTS compute, not I/O.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Translation Cache</td>
                        <td>100M unique phrases x 512B avg entry</td>
                        <td><code>~50 GB</code></td>
                        <td>Easily fits in a Redis cluster. 5 nodes with 16GB each provides headroom.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound System</strong>
                    Unlike most system design problems (database-bound or network-bound), translation
                    is <strong>GPU compute-bound</strong>. The single most important optimization is not
                    caching or sharding — it is <strong>maximizing GPU utilization</strong> through dynamic
                    batching, model quantization, and intelligent routing. A 2x improvement in GPU
                    throughput saves $6M/year in infrastructure costs.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ NMT ARCHITECTURE ============ */}
          <section id="nmt-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔬</span>
                  Neural Machine Translation Architecture
                </h2>
                <p>
                  The heart of the translation system is the <strong>Transformer encoder-decoder model</strong>.
                  Understanding its architecture is essential because every serving optimization
                  (batching, quantization, KV-caching) operates on specific components of this architecture.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Transformer Encoder-Decoder Pipeline
                </h3>

                {/* SVG Architecture Diagram */}
                <div style={{ width: '100%', overflowX: 'auto', margin: '24px 0' }}>
                  <svg viewBox="0 0 1000 520" style={{ width: '100%', maxWidth: 1000, height: 'auto', display: 'block', margin: '0 auto' }}>
                    <defs>
                      <marker id="arrowhead-rt" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <linearGradient id="grad-input-rt" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="grad-process-rt" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="grad-output-rt" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                      </linearGradient>
                      <linearGradient id="grad-side-rt" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
                      </linearGradient>
                    </defs>

                    {/* Background */}
                    <rect width="1000" height="520" fill="transparent" />

                    {/* Input Text/Speech */}
                    <rect x="20" y="200" width="110" height="60" rx="8" fill="url(#grad-input-rt)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="75" y="225" fill="#93c5fd" fontSize="11" textAnchor="middle" fontWeight="600">Input Text</text>
                    <text x="75" y="242" fill="#93c5fd" fontSize="10" textAnchor="middle">/ Speech</text>

                    {/* Arrow: Input -> Language Detection */}
                    <line x1="130" y1="230" x2="155" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Language Detection */}
                    <rect x="165" y="200" width="110" height="60" rx="8" fill="url(#grad-process-rt)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="220" y="225" fill="#c4b5fd" fontSize="11" textAnchor="middle" fontWeight="600">Language</text>
                    <text x="220" y="242" fill="#c4b5fd" fontSize="10" textAnchor="middle">Detection</text>

                    {/* Arrow: Lang Detection -> Tokenizer */}
                    <line x1="275" y1="230" x2="300" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Tokenizer */}
                    <rect x="310" y="200" width="100" height="60" rx="8" fill="url(#grad-process-rt)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="360" y="225" fill="#c4b5fd" fontSize="11" textAnchor="middle" fontWeight="600">Tokenizer</text>
                    <text x="360" y="242" fill="#c4b5fd" fontSize="10" textAnchor="middle">(SentencePiece)</text>

                    {/* Arrow: Tokenizer -> Encoder */}
                    <line x1="410" y1="230" x2="435" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Encoder */}
                    <rect x="445" y="185" width="110" height="90" rx="8" fill="url(#grad-process-rt)" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="500" y="215" fill="#c4b5fd" fontSize="12" textAnchor="middle" fontWeight="700">Encoder</text>
                    <text x="500" y="233" fill="#a78bfa" fontSize="9" textAnchor="middle">6 Transformer Layers</text>
                    <text x="500" y="248" fill="#a78bfa" fontSize="9" textAnchor="middle">Self-Attention</text>
                    <text x="500" y="263" fill="#a78bfa" fontSize="9" textAnchor="middle">Feed-Forward</text>

                    {/* Arrow: Encoder -> Decoder */}
                    <line x1="555" y1="230" x2="590" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Decoder */}
                    <rect x="600" y="185" width="110" height="90" rx="8" fill="url(#grad-process-rt)" stroke="#8b5cf6" strokeWidth="2" />
                    <text x="655" y="215" fill="#c4b5fd" fontSize="12" textAnchor="middle" fontWeight="700">Decoder</text>
                    <text x="655" y="233" fill="#a78bfa" fontSize="9" textAnchor="middle">6 Transformer Layers</text>
                    <text x="655" y="248" fill="#a78bfa" fontSize="9" textAnchor="middle">Cross-Attention</text>
                    <text x="655" y="263" fill="#a78bfa" fontSize="9" textAnchor="middle">Autoregressive</text>

                    {/* Arrow: Decoder -> Detokenizer */}
                    <line x1="710" y1="230" x2="735" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Detokenizer */}
                    <rect x="745" y="200" width="100" height="60" rx="8" fill="url(#grad-process-rt)" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="795" y="225" fill="#c4b5fd" fontSize="11" textAnchor="middle" fontWeight="600">Detokenizer</text>
                    <text x="795" y="242" fill="#c4b5fd" fontSize="10" textAnchor="middle">(Decode BPE)</text>

                    {/* Arrow: Detokenizer -> Output */}
                    <line x1="845" y1="230" x2="870" y2="230" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead-rt)" />

                    {/* Output */}
                    <rect x="880" y="200" width="100" height="60" rx="8" fill="url(#grad-output-rt)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="930" y="225" fill="#6ee7b7" fontSize="11" textAnchor="middle" fontWeight="600">Translated</text>
                    <text x="930" y="242" fill="#6ee7b7" fontSize="10" textAnchor="middle">Output</text>

                    {/* Model Registry (below) */}
                    <rect x="310" y="380" width="140" height="60" rx="8" fill="url(#grad-side-rt)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="380" y="405" fill="#fcd34d" fontSize="11" textAnchor="middle" fontWeight="600">Model Registry</text>
                    <text x="380" y="422" fill="#fbbf24" fontSize="9" textAnchor="middle">Version Control + A/B</text>

                    {/* Arrow: Model Registry -> Encoder */}
                    <line x1="420" y1="380" x2="480" y2="275" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead-rt)" />

                    {/* Arrow: Model Registry -> Decoder */}
                    <line x1="430" y1="380" x2="640" y2="275" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead-rt)" />

                    {/* Terminology DB (below center) */}
                    <rect x="530" y="380" width="140" height="60" rx="8" fill="url(#grad-side-rt)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="600" y="405" fill="#fcd34d" fontSize="11" textAnchor="middle" fontWeight="600">Terminology DB</text>
                    <text x="600" y="422" fill="#fbbf24" fontSize="9" textAnchor="middle">Domain Glossaries</text>

                    {/* Arrow: Terminology DB -> Decoder */}
                    <line x1="580" y1="380" x2="655" y2="275" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead-rt)" />

                    {/* Quality Scorer (below right) */}
                    <rect x="750" y="380" width="140" height="60" rx="8" fill="url(#grad-side-rt)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="820" y="405" fill="#fcd34d" fontSize="11" textAnchor="middle" fontWeight="600">Quality Scorer</text>
                    <text x="820" y="422" fill="#fbbf24" fontSize="9" textAnchor="middle">COMET / QE Model</text>

                    {/* Arrow: Output -> Quality Scorer */}
                    <line x1="930" y1="260" x2="860" y2="380" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3" markerEnd="url(#arrowhead-rt)" />

                    {/* Title */}
                    <text x="500" y="40" fill="#f1f5f9" fontSize="16" textAnchor="middle" fontWeight="700">
                      Real-Time Translation Pipeline
                    </text>

                    {/* Subtitle labels */}
                    <text x="75" y="170" fill="#64748b" fontSize="10" textAnchor="middle">INPUT</text>
                    <text x="500" y="170" fill="#64748b" fontSize="10" textAnchor="middle">TRANSFORMER ENGINE</text>
                    <text x="930" y="170" fill="#64748b" fontSize="10" textAnchor="middle">OUTPUT</text>
                    <text x="600" y="360" fill="#64748b" fontSize="10" textAnchor="middle">SUPPORTING SERVICES</text>

                    {/* Encoder-Decoder bracket */}
                    <rect x="435" y="175" width="285" height="110" rx="12" fill="none" stroke="#8b5cf640" strokeWidth="1" strokeDasharray="6,4" />

                    {/* Cache hit shortcut arrow */}
                    <path d="M 220 200 Q 220 100 795 100 Q 930 100 930 200" fill="none" stroke="#10b98180" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowhead-rt)" />
                    <text x="550" y="85" fill="#10b981" fontSize="10" textAnchor="middle" fontStyle="italic">Cache Hit (skip inference)</text>

                    {/* KV Cache annotation */}
                    <rect x="620" y="70" width="90" height="35" rx="6" fill="url(#grad-input-rt)" stroke="#3b82f680" strokeWidth="1" />
                    <text x="665" y="85" fill="#93c5fd" fontSize="9" textAnchor="middle" fontWeight="600">KV Cache</text>
                    <text x="665" y="97" fill="#93c5fd" fontSize="8" textAnchor="middle">(Decoder Speedup)</text>
                    <line x1="665" y1="105" x2="655" y2="185" stroke="#3b82f640" strokeWidth="1" strokeDasharray="3,3" />
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Transformer Component Deep Dive
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Parameters</th>
                        <th>Function</th>
                        <th>Latency Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokenizer (SentencePiece)</td>
                        <td>32K-64K vocab</td>
                        <td>Splits input into subword tokens. Shared vocab across languages enables multilingual models. BPE handles morphologically rich languages (Turkish, Finnish).</td>
                        <td>&lt;1ms (CPU, negligible)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encoder (6 layers)</td>
                        <td>~300M params</td>
                        <td>Produces contextualized representations of source tokens. Self-attention captures long-range dependencies. Runs in parallel (not autoregressive) — all tokens processed simultaneously.</td>
                        <td>15-25ms on A100</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Decoder (6 layers)</td>
                        <td>~300M params</td>
                        <td>Generates target tokens one at a time (autoregressive). Cross-attention attends to encoder output. Each step requires full decoder forward pass.</td>
                        <td>3-5ms per token on A100</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV Cache</td>
                        <td>~50MB per request</td>
                        <td>Caches key-value pairs from previous decoder steps. Without it, decoding 30 tokens would require 30 full decoder passes. With it, each step only computes the new token.</td>
                        <td>2x speedup for decoding</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Beam Search (k=4)</td>
                        <td>4 hypotheses</td>
                        <td>Maintains 4 candidate translations and picks the best. Beam search with k=4 improves BLEU by 1-2 points over greedy decoding. k=8 adds latency without meaningful quality gain.</td>
                        <td>4x compute vs. greedy</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Model Size and Quality Breakdown
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Tier</th>
                        <th>Parameters</th>
                        <th>Size (FP16)</th>
                        <th>BLEU (EN-DE)</th>
                        <th>Latency (30 tokens)</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small</td>
                        <td>100M</td>
                        <td>200MB</td>
                        <td>28.5</td>
                        <td>40ms</td>
                        <td>On-device, edge translation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium</td>
                        <td>300M</td>
                        <td>600MB</td>
                        <td>33.2</td>
                        <td>80ms</td>
                        <td>Low-latency API, most traffic</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large</td>
                        <td>600M</td>
                        <td>1.2GB</td>
                        <td>36.8</td>
                        <td>150ms</td>
                        <td>High-quality, premium tier</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multilingual XL</td>
                        <td>1.2B</td>
                        <td>2.4GB</td>
                        <td>34.1</td>
                        <td>280ms</td>
                        <td>100+ languages, fallback</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why the XL Multilingual Model Has Lower BLEU Than Large?</strong>
                    <br />
                    This is the "curse of multilinguality." A model has finite capacity. When you train a
                    600M-parameter model on 2 languages, all parameters specialize for those languages.
                    When you train 1.2B parameters on 100 languages, each language gets roughly 12M
                    effective parameters. Even with 2x the total parameters, the per-language capacity is
                    much lower. This is why the tiered approach (dedicated models for top pairs, multilingual
                    fallback for rare pairs) is optimal.
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Transformer Forward Pass - Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`class TranslationModel:
    def translate(self, source_tokens, target_lang_id):
        # Encoder: process all source tokens in parallel
        # Time: O(n^2) where n = source length (self-attention)
        encoder_output = self.encoder(source_tokens)  # ~20ms

        # Decoder: generate tokens one at a time (autoregressive)
        output_tokens = [BOS_TOKEN, target_lang_id]
        kv_cache = {}

        for step in range(MAX_OUTPUT_LENGTH):
            # Cross-attention to encoder output + self-attention to previous tokens
            logits, kv_cache = self.decoder(
                output_tokens[-1],
                encoder_output,
                kv_cache  # Reuse computed KV pairs from previous steps
            )  # ~5ms per step

            # Beam search: maintain top-k hypotheses
            next_token = beam_search(logits, beam_width=4)
            output_tokens.append(next_token)

            if next_token == EOS_TOKEN:
                break

        return self.detokenize(output_tokens)
        # Total: 20ms (encoder) + 30 * 5ms (decoder) = ~170ms`}</pre>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LANGUAGE DETECTION ============ */}
          <section id="language-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌍</span>
                  Language Detection and Script Handling
                </h2>
                <p>
                  Language detection is the gateway to the translation pipeline. Getting it wrong means
                  the entire translation is wrong. While it seems simple, edge cases are numerous:
                  code-mixed text ("I need to go to the tienda"), short inputs ("OK"), and languages
                  sharing scripts (Serbian in both Cyrillic and Latin).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Detection Strategy
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Script Analysis (Sub-1ms)',
                      desc: 'First pass: identify the Unicode script block (Latin, Cyrillic, CJK, Arabic, Devanagari, etc.). This immediately narrows candidates. CJK script eliminates 80+ languages. Arabic script narrows to ~10 languages. Done via a simple lookup table — no ML needed.',
                    },
                    {
                      title: 'N-gram Classification (1-2ms)',
                      desc: 'Second pass: use a fastText-based classifier trained on character trigrams and word unigrams. The model is tiny (2MB) and runs on CPU in under 2ms. Accuracy: 99.5% for inputs over 20 characters, 92% for inputs under 10 characters. Returns top-3 candidates with confidence scores.',
                    },
                    {
                      title: 'Contextual Disambiguation (5ms, conditional)',
                      desc: 'If the top-2 candidates are within 10% confidence (e.g., Norwegian Bokmal vs. Danish — very similar), invoke a small Transformer classifier for disambiguation. This is expensive, so only triggered for ambiguous cases (~3% of requests).',
                    },
                    {
                      title: 'User Signal Override',
                      desc: 'If the user explicitly sets the source language, skip detection entirely. If the user has a language preference history (stored in their profile), use it as a Bayesian prior to boost the probability of their commonly-used languages.',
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
                  Script Handling Challenges
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Challenge</th>
                        <th>Example</th>
                        <th>Solution</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-script languages</td>
                        <td>Serbian (Cyrillic + Latin), Japanese (Kanji + Hiragana + Katakana)</td>
                        <td>Script normalization layer converts to canonical form before tokenization. Serbian Latin is transliterated to Cyrillic internally.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code-mixed text</td>
                        <td>"Main kal office ja raha hoon" (Hindi-English mix)</td>
                        <td>Detect dominant language + identify embedded foreign spans. Translate the dominant language, pass-through or separately translate embedded spans.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Right-to-left scripts</td>
                        <td>Arabic, Hebrew with embedded Latin text</td>
                        <td>Bidirectional text handling in tokenizer. Output preserves correct directionality markers (Unicode BiDi control characters).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Romanized input</td>
                        <td>"Nihon ni ikitai" (Japanese in Latin script)</td>
                        <td>Transliteration detector identifies romanized non-Latin languages. Converts to native script before translation for higher quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Very short input</td>
                        <td>"Merci" (French? or used in English context?)</td>
                        <td>Fall back to user preferences and request context (source page language, user locale). For ambiguous single words, return translations for top-2 detected languages.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Language Detection Accuracy by Input Length</strong>
                    <br />
                    1-5 characters: 75% accuracy (too little signal). 6-20 characters: 92% accuracy.
                    21-50 characters: 97% accuracy. 50+ characters: 99.5%+ accuracy. For inputs under
                    20 characters, we always return the top-3 candidates with confidence scores and let
                    the client present alternatives if the user disagrees with the detection.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STREAMING TRANSLATION ============ */}
          <section id="streaming-translation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎙️</span>
                  Streaming Translation for Speech
                </h2>
                <p>
                  Speech translation is the most latency-sensitive feature. A user speaking into their
                  phone expects to see (or hear) the translation within 500ms of finishing a sentence.
                  This requires a <strong>streaming pipeline</strong> where ASR, translation, and TTS
                  operate concurrently on overlapping segments.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Architecture: Cascaded vs. End-to-End
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pipeline</th>
                        <th>Latency</th>
                        <th>Quality</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascaded</td>
                        <td>ASR → MT → TTS (3 separate models)</td>
                        <td>Higher (serial)</td>
                        <td>Better (each model specialized)</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Production choice</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>End-to-End</td>
                        <td>Speech-to-Speech (1 model)</td>
                        <td>Lower (single pass)</td>
                        <td>Worse for most pairs (data scarcity)</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Research stage</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  We choose the <strong>cascaded approach with streaming overlap</strong>. The key insight
                  is that we do not wait for each stage to fully complete before starting the next.
                  The ASR streams partial transcripts to the MT module, which begins translating
                  as soon as a clause boundary is detected.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Streaming Speech Pipeline with Timing
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Audio Chunking (continuous)',
                      desc: 'Client streams audio via WebSocket or gRPC bidirectional streaming in 200ms chunks (3,200 samples at 16kHz). Each chunk is 6.4KB. The server buffers chunks and feeds them to the ASR model incrementally.',
                    },
                    {
                      title: 'Streaming ASR (T+0-200ms per chunk)',
                      desc: 'A streaming Conformer-based ASR model processes audio chunks as they arrive. It produces partial transcription hypotheses every 200ms. Voice Activity Detection (VAD) identifies sentence boundaries. When a sentence-end is detected, the ASR emits a "final" transcript for that segment.',
                    },
                    {
                      title: 'Sentence Boundary → MT (T+50ms overlap)',
                      desc: 'The MT module receives the finalized sentence transcript and begins translation immediately. While translation runs, the ASR continues processing the next sentence. This overlap hides 100-150ms of latency. Re-translation of partial sentences uses prefix-constrained decoding.',
                    },
                    {
                      title: 'Translation → TTS (T+50ms overlap)',
                      desc: 'The TTS module receives translated text and begins speech synthesis. Modern streaming TTS (like VITS) can begin emitting audio within 50ms of receiving the first word. Audio is streamed back to the client chunk-by-chunk, so the user hears the beginning of the translation while the rest is still being generated.',
                    },
                    {
                      title: 'End-to-End Latency Budget',
                      desc: 'Sentence detection: ~100ms, ASR finalization: ~50ms, MT: ~150ms, TTS first chunk: ~50ms, Network: ~50ms. Total: ~400ms from end of spoken sentence to start of translated audio. This meets our sub-500ms target.',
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

                <div className="code-block" style={{ marginTop: 20 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Protocol (gRPC Streaming Definition)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`service SpeechTranslation {
  // Bidirectional streaming: client sends audio, server sends translations
  rpc StreamTranslate(stream AudioChunk) returns (stream TranslationResult);
}

message AudioChunk {
  bytes audio_data = 1;        // 200ms of 16kHz PCM audio (6.4KB)
  string source_language = 2;  // Optional, auto-detect if empty
  string target_language = 3;
  bool is_final = 4;           // True when user stops speaking
}

message TranslationResult {
  string transcript = 1;           // ASR output (partial or final)
  string translation = 2;          // MT output
  bytes synthesized_audio = 3;     // TTS output chunk (optional)
  bool is_partial = 4;             // True if ASR is still refining
  float confidence = 5;            // Quality score 0.0-1.0
  int32 segment_id = 6;            // Links partial updates to segments
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why <TechTooltip techId="grpc">gRPC</TechTooltip> Over WebSocket for Speech?</strong>
                    <br />
                    gRPC provides bidirectional streaming with built-in protobuf serialization (3-10x smaller
                    than JSON), automatic flow control (backpressure when the client is slow), deadline
                    propagation (timeout cancellation across the pipeline), and native support in all
                    major ML serving frameworks (TensorFlow Serving, Triton). WebSocket requires building
                    all of this manually. For browser clients that cannot use gRPC, we provide a WebSocket
                    gateway that translates to gRPC internally.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Re-translation Problem</strong>
                    <br />
                    As ASR refines its hypothesis (e.g., "I want to" → "I want to go" → "I want to go to Paris"),
                    the MT module must re-translate the entire updated segment. This causes flickering in the UI
                    if handled naively. Solution: <strong>prefix-constrained decoding</strong> — the decoder is
                    forced to match the previous translation prefix as long as the source prefix is unchanged,
                    only regenerating tokens affected by the ASR update. This reduces flicker by 80%.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ DOMAIN ADAPTATION ============ */}
          <section id="domain-adaptation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📚</span>
                  Domain Adaptation and Terminology Management
                </h2>
                <p>
                  A general translation model fails in specialized contexts. "The patient presented with
                  acute MI" should translate "MI" as "myocardial infarction," not "Michigan" or the
                  pronoun "me" in Spanish. Domain adaptation ensures translations are contextually
                  accurate for medical, legal, technical, and enterprise use cases.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Three-Layer Adaptation Strategy
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🏗️',
                      title: 'Layer 1: Fine-Tuned Domain Models',
                      desc: 'Train specialized model variants on domain-specific parallel corpora: 2M sentence pairs for medical (PubMed, clinical trials), 1M for legal (EUR-Lex, court decisions), 500K for technical (software documentation). Fine-tuning adds 2-5 BLEU points over the general model for in-domain text. Models are stored in the model registry and routed to based on domain classification.',
                    },
                    {
                      icon: '📖',
                      title: 'Layer 2: Terminology Glossaries',
                      desc: 'Enterprise customers upload glossaries (e.g., "revenue" must always be "Umsatz" in German, never "Einnahmen"). At inference time, constrained decoding forces the model to use glossary terms. The glossary is stored in PostgreSQL and cached in Redis with per-customer namespacing. Supports 100K+ terms per customer.',
                    },
                    {
                      icon: '🔄',
                      title: 'Layer 3: Translation Memory (TM)',
                      desc: 'Previously approved translations are stored and reused via fuzzy matching. When a new sentence is 85%+ similar to a stored translation, the TM result is returned (with edits for the differing portion). This is critical for enterprise customers who need consistency across documents. Stored in Elasticsearch for efficient fuzzy search.',
                    },
                    {
                      icon: '🏷️',
                      title: 'Domain Classification',
                      desc: 'A lightweight text classifier (fastText, 1ms) categorizes incoming text into domains: general, medical, legal, technical, conversational. Accuracy: 94% on internal benchmarks. When confidence is below 70%, the general model is used as a safe fallback. Misclassification is preferable to wrong-domain translation.',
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
                  Constrained Decoding for Terminology
                </h3>
                <p>
                  When a glossary requires specific translations, we cannot simply post-process the output
                  (replacing words after translation often breaks grammar). Instead, we modify the decoder
                  beam search to enforce terminology constraints during generation.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Python (Constrained Beam Search - Simplified)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def constrained_beam_search(decoder, encoder_output, glossary_constraints):
    """
    glossary_constraints: list of (source_span, required_target_tokens)
    Example: [("revenue", ["Umsatz"]), ("Q3", ["Q3"])]
    """
    beams = [Beam(tokens=[BOS], score=0.0, constraints_met=set())]

    for step in range(MAX_LENGTH):
        new_beams = []
        for beam in beams:
            logits = decoder(beam.tokens, encoder_output)

            # Check if any constraint must be applied at this position
            active_constraint = find_active_constraint(
                beam, glossary_constraints
            )

            if active_constraint:
                # Force the required token — set all other logits to -inf
                forced_token = active_constraint.required_tokens[0]
                logits[:] = float('-inf')
                logits[forced_token] = 0.0

            # Standard beam expansion with constraint tracking
            top_k = logits.topk(beam_width)
            for token, score in top_k:
                new_beam = beam.extend(token, score)
                new_beams.append(new_beam)

        beams = prune_beams(new_beams, beam_width)

    return best_beam(beams).tokens`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Terminology DB Architecture</strong>
                    <br />
                    Glossaries are stored in <TechTooltip techId="postgresql">PostgreSQL</TechTooltip> (source
                    of truth) with a <TechTooltip techId="redis">Redis</TechTooltip> cache layer. Each API
                    request includes an optional glossary_id. The translation service loads the glossary from
                    Redis (sub-1ms) and injects constraints into the decoder. For enterprise customers with
                    100K+ terms, the glossary is pre-processed into a trie structure for O(n) source-text
                    scanning, where n is the input length.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ QUALITY ESTIMATION ============ */}
          <section id="quality-estimation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Quality Estimation and Post-Editing
                </h2>
                <p>
                  Translation quality is not binary — it exists on a spectrum. A quality estimation (QE)
                  system scores every translation without needing a human reference, enabling automated
                  routing decisions: high-quality translations are served directly, medium-quality
                  translations are flagged with a warning, and low-quality translations are routed
                  to human post-editors.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Quality Metrics and Targets
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>What It Measures</th>
                        <th>Target</th>
                        <th>How It Is Computed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>BLEU Score</td>
                        <td>N-gram overlap with reference translations</td>
                        <td>&gt;35 (high-resource), &gt;20 (low-resource)</td>
                        <td>Offline evaluation on test sets. Cannot be computed at inference time (no reference). Used for model selection and A/B testing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>COMET Score</td>
                        <td>Learned metric correlating with human judgment</td>
                        <td>&gt;0.85 (high quality)</td>
                        <td>Neural model trained on human quality annotations. Runs on the source + translation (no reference needed). 15ms per sentence on GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Confidence Score</td>
                        <td>Model uncertainty for the generated translation</td>
                        <td>&gt;0.7 for auto-publish</td>
                        <td>Average log-probability of generated tokens. Low confidence = model is uncertain = likely errors. Cheap to compute (no extra forward pass).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Error Span Detection</td>
                        <td>Which words in the translation are likely wrong</td>
                        <td>80%+ precision on error spans</td>
                        <td>Token-level QE model highlights uncertain tokens with red underlines. Helps human post-editors focus on problem areas.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Quality-Based Routing
                </h3>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Tier 1: High Confidence (score > 0.85) — Serve Directly',
                      desc: 'Translation is returned to the user immediately. No human review. This covers approximately 75% of requests. The quality score is included in the API response metadata.',
                    },
                    {
                      title: 'Tier 2: Medium Confidence (0.60-0.85) — Serve with Warning',
                      desc: 'Translation is returned with a quality warning flag. The API response includes "quality_warning": true and alternative translations where available. For enterprise customers, these can be automatically queued for human review.',
                    },
                    {
                      title: 'Tier 3: Low Confidence (score < 0.60) — Fallback Strategies',
                      desc: 'Try pivot translation (source → English → target) as an alternative. If the pivot translation scores higher, serve it instead. If both are low quality, flag the translation prominently. For enterprise, route to human translator queue. Covers approximately 5% of requests.',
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
                  BLEU Score Targets by Language Pair Category
                </h3>

                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Example Pairs</th>
                        <th>Training Data</th>
                        <th>BLEU Target</th>
                        <th>Model Strategy</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>High-Resource</td>
                        <td>EN-DE, EN-FR, EN-ES, EN-ZH</td>
                        <td>100M+ sentence pairs</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>35-45</td>
                        <td>Dedicated per-pair model (Tier 1)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium-Resource</td>
                        <td>EN-KO, EN-TR, EN-VI, DE-FR</td>
                        <td>10M-100M sentence pairs</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>25-35</td>
                        <td>Regional multilingual model (Tier 2)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Low-Resource</td>
                        <td>EN-YO, EN-KM, SW-AR</td>
                        <td>&lt;10M sentence pairs</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>15-25</td>
                        <td>Multilingual XL + pivot through English</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Zero-Shot</td>
                        <td>YO-KM, SW-TL (no direct data)</td>
                        <td>0 direct pairs</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>10-18</td>
                        <td>Pivot: Source → EN → Target (two hops)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 20 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>BLEU Is Not Enough</strong>
                    <br />
                    BLEU measures n-gram overlap and penalizes brevity, but it has known flaws: it cannot
                    distinguish between grammatically correct and incorrect translations if they share the
                    same n-grams, and it penalizes valid paraphrases. This is why we use COMET (a learned
                    metric that correlates with human judgment at r=0.95) as the primary quality signal in
                    production. BLEU is used for offline model comparison and A/B test analysis only.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL SERVING AT SCALE ============ */}
          <section id="model-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Model Serving at Scale
                </h2>
                <p>
                  Serving neural translation models at 1B requests/day is the core infrastructure challenge.
                  A naive deployment (one request = one GPU forward pass) wastes 80% of GPU compute due to
                  memory bandwidth bottlenecks and small batch sizes. The techniques below maximize
                  GPU utilization and minimize cost.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dynamic Batching
                </h3>
                <p>
                  GPUs achieve peak throughput when processing multiple inputs simultaneously. A single
                  translation uses roughly 5% of an A100's compute capacity. Dynamic batching
                  accumulates requests over a short window and processes them together.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Batch Size</th>
                        <th>Throughput (req/s)</th>
                        <th>Latency per Request</th>
                        <th>GPU Utilization</th>
                        <th>Trade-off</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1 (no batching)</td>
                        <td>15</td>
                        <td>65ms</td>
                        <td>5%</td>
                        <td>Lowest latency, worst efficiency</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>8</td>
                        <td>90</td>
                        <td>85ms</td>
                        <td>35%</td>
                        <td>Good balance for low-traffic models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>32</td>
                        <td>200</td>
                        <td>150ms</td>
                        <td>65%</td>
                        <td>Optimal for high-traffic models</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>64</td>
                        <td>280</td>
                        <td>220ms</td>
                        <td>80%</td>
                        <td>Exceeds latency budget — too large</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  The batching scheduler uses a <strong>deadline-aware algorithm</strong>: it accumulates
                  requests for up to 10ms or until the batch reaches 32 requests, whichever comes first.
                  If a request's deadline is approaching (its remaining latency budget is less than 50ms),
                  it is dispatched immediately in a smaller batch.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Quantization
                </h3>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Precision</th>
                        <th>Model Size</th>
                        <th>Speedup</th>
                        <th>BLEU Impact</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP32 (baseline)</td>
                        <td>2.4GB</td>
                        <td>1x</td>
                        <td>Baseline</td>
                        <td>Training only, never in production</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16</td>
                        <td>1.2GB</td>
                        <td>1.8x</td>
                        <td>-0.0 BLEU</td>
                        <td>Default production precision</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8</td>
                        <td>600MB</td>
                        <td>2.5x</td>
                        <td>-0.3 BLEU</td>
                        <td>High-traffic models where 0.3 BLEU loss is acceptable</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT4</td>
                        <td>300MB</td>
                        <td>3.5x</td>
                        <td>-1.2 BLEU</td>
                        <td>Edge/mobile deployment, low-resource pairs where baseline is already low</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  GPU Cluster Topology
                </h3>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🖥️',
                      title: 'Inference Nodes (GPU)',
                      desc: 'Each node: 8x A100 GPUs (80GB each), 640GB total GPU memory. Holds 8-12 model variants simultaneously. A pool of 30 nodes (240 GPUs) handles peak traffic. Managed by Kubernetes with custom GPU scheduling.',
                    },
                    {
                      icon: '🔀',
                      title: 'Model Router',
                      desc: 'Stateless routing service determines which GPU node handles each request based on: (1) language pair → model mapping, (2) current load per node, (3) model locality (prefer nodes that already have the model loaded). Routes via gRPC to minimize overhead.',
                    },
                    {
                      icon: '📦',
                      title: 'Model Registry',
                      desc: 'Stores all model artifacts in S3 with metadata in PostgreSQL. Supports versioning, A/B testing (serve v2 to 10% of traffic), canary deployments, and instant rollback. Models are pulled to GPU nodes on-demand and cached in local NVMe.',
                    },
                    {
                      icon: '📈',
                      title: 'Auto-Scaler',
                      desc: 'Custom Kubernetes HPA that scales on GPU utilization (not CPU). Target: 65% average GPU utilization. Below 50% → scale down (save cost). Above 80% → scale up (prevent latency degradation). Scale-up takes 2-5 minutes (GPU node startup), so we maintain 20% headroom.',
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
                  Throughput Calculation: Validating GPU Cluster Size
                </h3>

                <div className="code-block" style={{ marginTop: 12 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Back-of-Envelope Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Peak QPS:                      35,000 req/s
Cache hit rate:                30% → effective GPU QPS: 24,500 req/s
Average throughput per A100:   200 req/s (batch=32, INT8, avg 25 tokens)
GPUs needed for peak:          24,500 / 200 = 123 GPUs
With 20% headroom:             123 * 1.2 = 148 GPUs
Nodes needed (8 GPUs/node):    148 / 8 = 19 nodes

Model distribution:
  - Tier 1 (top 20 pairs):     80% of traffic → 118 GPUs (15 nodes)
  - Tier 2 (regional models):  15% of traffic → 22 GPUs (3 nodes)
  - Tier 3 (multilingual XL):  5% of traffic → 8 GPUs (1 node)

Cost estimate (on-demand A100):
  - 148 GPUs * $2/hr = $296/hr = $7,104/day = $2.59M/year
  - With reserved instances (3yr): ~$1.3M/year (50% savings)
  - With INT8 quantization vs FP16: saves ~40 GPUs = $580K/year`}</pre>
                  </div>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Key Optimization: Speculative Decoding</strong>
                    <br />
                    The latest optimization technique: use a small "draft" model (100M params, 3x faster) to
                    generate candidate tokens, then verify them in parallel with the large model. The large
                    model accepts 70-80% of draft tokens, reducing the effective number of large-model forward
                    passes by 2-3x. This delivers the quality of the large model at nearly the speed of the
                    small model. Google deployed this in production in 2024, achieving 2x throughput with
                    no quality loss.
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
                  Now that we have justified every component, let us see how they connect. The system follows
                  a layered architecture optimized for GPU-bound workloads, with aggressive caching and
                  intelligent request routing to maximize throughput while meeting latency targets.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer',
                      desc: 'Web apps, mobile apps, and API integrations. Text translation uses REST (simple request-response). Speech uses gRPC bidirectional streaming. SDKs provided for Python, JavaScript, Java, and Go. Why REST for text? Because text translations are stateless, cacheable, and fit naturally into HTTP semantics. Speech requires persistent connections for streaming, making gRPC the right choice.',
                    },
                    {
                      title: 'Edge Layer (Load Balancer + API Gateway)',
                      desc: 'NGINX load balancer distributes traffic across API Gateway instances. API Gateway handles authentication (API keys + JWT), rate limiting (per-customer quotas), and request validation (language pair support check). Translation cache lookup happens here — a Redis check before routing to GPU. Cache hit returns in under 5ms, saving GPU compute for 30% of requests.',
                    },
                    {
                      title: 'Translation Service Layer',
                      desc: 'Orchestrator service that coordinates the pipeline: language detection → model selection → tokenization → inference → detokenization → quality scoring. Stateless, horizontally scalable on CPU instances. The orchestrator does not run models — it routes requests to the GPU inference cluster via gRPC.',
                    },
                    {
                      title: 'GPU Inference Layer',
                      desc: 'The compute-heavy layer. Triton Inference Server or custom serving framework runs on GPU nodes. Each node loads multiple models. Dynamic batching accumulates requests. This is the most expensive layer ($2.6M/year) and the primary optimization target. Kubernetes with GPU node pools manages scaling.',
                    },
                    {
                      title: 'Data and Model Layer',
                      desc: 'Model artifacts in S3, model metadata and versions in PostgreSQL, translation cache in Redis, terminology glossaries in PostgreSQL + Redis, telemetry and logs in Kafka → Elasticsearch. Each store is chosen for its access pattern: S3 for large blobs, Redis for sub-millisecond lookups, PostgreSQL for ACID transactions on customer data.',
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
                    <strong>Why Separate CPU Orchestrator from GPU Inference?</strong>
                    <br />
                    GPU instances cost 10-20x more than CPU instances per hour. Running request parsing,
                    tokenization, language detection, and response formatting on GPUs wastes expensive
                    compute on tasks that CPUs handle just as fast. By separating the orchestrator (cheap
                    CPU instances) from inference (expensive GPU instances), we ensure GPUs spend 100% of
                    their time on the only task that requires them: neural network forward passes.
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
                  The API is the contract between clients and the translation system. We provide both
                  REST (text) and <TechTooltip techId="grpc">gRPC</TechTooltip> (speech streaming) endpoints,
                  with versioning for backward compatibility.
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
                        <td><code>/api/v1/translate</code></td>
                        <td>Translate text</td>
                        <td>POST not GET because input text can be large (5000+ chars). Supports batch translations (up to 100 segments per request) to amortize network overhead.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/detect</code></td>
                        <td>Detect language</td>
                        <td>Separate endpoint for apps that need detection without translation. Returns top-3 candidates with confidence scores. GET because input is in query params (short text).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/translate/document</code></td>
                        <td>Translate document</td>
                        <td>Accepts PDF, DOCX, HTML. Returns translated document preserving formatting. Async with polling — returns a job_id because documents take 5-60 seconds.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#8b5cf6' }}>STREAM</code></td>
                        <td><code>grpc SpeechTranslation</code></td>
                        <td>Stream speech translation</td>
                        <td>gRPC bidirectional streaming. Client sends audio chunks, server returns partial transcripts and translations in real time. Cannot be REST — requires persistent connection.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/languages</code></td>
                        <td>List supported languages</td>
                        <td>Returns all supported language pairs with quality tiers. Cacheable for 24 hours. Helps clients build language picker UIs dynamically.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/glossary</code></td>
                        <td>Create/update glossary</td>
                        <td>Enterprise feature. Upload term pairs that override default translations. Stored per-customer. Supports CSV and TBX formats.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Translation API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "translations": [
    {
      "detected_language": {
        "language": "en",
        "confidence": 0.98
      },
      "source_text": "The patient presented with acute myocardial infarction.",
      "translated_text": "Der Patient stellte sich mit akutem Myokardinfarkt vor.",
      "target_language": "de",
      "model": {
        "id": "en-de-medical-v3.2",
        "tier": "domain-specialized"
      },
      "quality": {
        "confidence_score": 0.92,
        "comet_score": 0.89,
        "quality_tier": "high"
      },
      "alternatives": [
        {
          "text": "Der Patient kam mit einem akuten Herzinfarkt.",
          "confidence_score": 0.84
        }
      ],
      "glossary_applied": true,
      "glossary_terms_used": [
        { "source": "myocardial infarction", "target": "Myokardinfarkt" }
      ]
    }
  ],
  "usage": {
    "characters_translated": 55,
    "tokens_used": 18,
    "model_inference_ms": 82
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Include Quality Scores in the API Response?</strong>
                    <br />
                    Transparency builds trust. When a developer integrates our API into a medical app,
                    they need to know when to show a "this translation may be inaccurate" warning.
                    The quality score enables client-side routing: high confidence = display directly,
                    low confidence = show with warning or request human review. Without this, developers
                    either trust all translations blindly (dangerous) or distrust all of them (useless).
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
                  Here are the most likely bottlenecks and how we address each one. Translation systems
                  have unique failure modes that differ from typical web applications.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion</td>
                        <td>KV cache grows with sequence length. Long documents with 500+ tokens can exhaust GPU memory, especially with large batch sizes.</td>
                        <td>Dynamic batch size adjustment based on sequence length. Long inputs get smaller batches. Segment documents into sentence-level chunks processed independently.</td>
                        <td>CUDA out-of-memory errors crash the inference server, dropping all in-flight requests on that GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Model Loading</td>
                        <td>Rare language pairs (e.g., Swahili-Korean) have models not loaded in GPU memory. Loading a 1.2GB model from S3 to GPU takes 15-30 seconds.</td>
                        <td>Predictive pre-loading based on traffic patterns. Keep a "warm pool" with top 30 models always loaded. For rare pairs, use the always-loaded multilingual model as instant fallback while the specialized model loads.</td>
                        <td>First request for a cold model times out (30s >> 200ms target). User sees an error.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Padding Waste</td>
                        <td>Batching inputs of different lengths requires padding shorter inputs to the longest input's length. A batch with one 200-token and seven 10-token inputs wastes 93% of compute.</td>
                        <td>Bucket requests by length (0-30, 30-60, 60-120, 120+ tokens) and batch within buckets. This reduces padding waste from 50% average to under 10%.</td>
                        <td>GPU utilization drops to 20-30%, requiring 3x more GPUs to serve the same traffic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Backpressure</td>
                        <td>Speech translation: if the TTS module is slower than the MT module, translated segments queue up faster than they can be synthesized.</td>
                        <td><TechTooltip techId="grpc">gRPC</TechTooltip> flow control with per-stream buffer limits. When TTS falls behind by more than 2 segments, signal the client to pause audio input. Resume when the buffer drains.</td>
                        <td>Unbounded memory growth on the server. Eventually OOM kills the process, dropping all active speech sessions.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cache Stampede</td>
                        <td>Popular phrase cache entry expires. 1000 concurrent requests for the same phrase all miss cache and hit GPU simultaneously.</td>
                        <td>Probabilistic early expiration (jittered TTL) + request coalescing. Only one request goes to GPU; all others wait for its result. Implemented via <TechTooltip techId="redis">Redis</TechTooltip> distributed locks.</td>
                        <td>GPU queue spikes, latency degrades for all users, not just those requesting the cached phrase.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Version Skew</td>
                        <td>During model updates, some GPU nodes serve v3.1 while others serve v3.2. Quality metrics become inconsistent, A/B test results are polluted.</td>
                        <td>Blue-green deployment at the model level. New version loads on separate GPU pool. Traffic shifts atomically via the model router. Old version stays loaded for 1 hour for rollback.</td>
                        <td>Inconsistent translation quality confuses users. A/B test conclusions are invalid due to mixed versions.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks (KV cache memory, batch padding waste,
                    cold model loading) demonstrates you have worked with ML inference systems. Say: "The
                    biggest operational risk is GPU memory exhaustion from KV cache growth on long inputs.
                    Here is how I would mitigate it..." This instantly signals ML infrastructure experience.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiered model strategy</td>
                        <td>Best quality for top 20 pairs (80% of traffic), broad coverage for 100+ languages</td>
                        <td>Operational complexity (25+ models to maintain), uneven quality across pairs</td>
                        <td>Users of EN-ES (500M translations/day) deserve 36+ BLEU, not the 34 from a multilingual model. The 2-point difference is perceptible to users. Rare pairs can tolerate lower quality.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>INT8 quantization for high-traffic models</td>
                        <td>2.5x throughput, 50% memory reduction, $580K/year savings</td>
                        <td>0.3 BLEU quality loss on affected models</td>
                        <td>0.3 BLEU is imperceptible to humans (studies show human evaluators cannot distinguish below 1.0 BLEU difference). The cost savings fund improvements elsewhere.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cascaded speech pipeline (ASR+MT+TTS)</td>
                        <td>Each component can be optimized independently, better quality with current data</td>
                        <td>Higher total latency (3 serial models), error propagation (ASR error corrupts MT)</td>
                        <td>End-to-end speech models require millions of hours of paired speech data that does not exist for most language pairs. Cascaded works with existing ASR and MT data. Quality gap will close in 3-5 years.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Translation caching</td>
                        <td>30% GPU load reduction, sub-5ms for cached results</td>
                        <td>Stale translations if model improves. Cache coherence complexity across regions.</td>
                        <td>Cache entries are keyed by (text, source_lang, target_lang, model_version). Model updates invalidate cache naturally. The 30% GPU savings ($780K/year) far outweigh cache infrastructure cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Beam search k=4 over greedy decoding</td>
                        <td>1-2 BLEU improvement, better fluency, fewer grammatical errors</td>
                        <td>4x compute per request, higher latency per token</td>
                        <td>At scale, the compute cost is absorbed by batching (4 beams per request = 4x compute per request, but with batch=32, it is batch=8 per beam — still efficient). The quality improvement is worth it for user-facing translations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pivot through English for rare pairs</td>
                        <td>Enables 10,000+ language pairs with only 200 models (each language to/from English)</td>
                        <td>Quality loss from double translation (errors compound). English-centric bias.</td>
                        <td>Without pivoting, supporting Yoruba-to-Korean requires a dedicated model trained on (non-existent) Yoruba-Korean parallel data. Pivoting through English produces usable translations where the alternative is no translation at all.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Latency-Quality Trade-off Spectrum</strong>
                    <br />
                    Every optimization exists on this spectrum. Quantization trades quality for speed.
                    Beam search trades speed for quality. Caching trades freshness for speed. Domain
                    adaptation trades generality for domain quality. There is no universally "right"
                    position — the correct trade-off depends on the use case. A medical translation
                    app should maximize quality (larger model, wider beam, no quantization). A chat
                    translation should minimize latency (smaller model, greedy decoding, aggressive
                    quantization). The API supports both via a "quality_mode" parameter (fast vs. quality).
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring and Observability</strong>
                    <br />
                    We instrument the entire pipeline with <TechTooltip techId="prometheus">Prometheus</TechTooltip> metrics
                    and <TechTooltip techId="grafana">Grafana</TechTooltip> dashboards. Key metrics: GPU utilization
                    per node, batch size distribution, p50/p95/p99 latency per language pair, cache hit
                    ratio, COMET score distribution, and QPS per model version. Alerts fire when latency
                    p99 exceeds 200ms for text or 500ms for speech, when GPU utilization exceeds 85%
                    (scale-up needed), or when COMET scores drop below baseline (model regression).
                    All translation requests are logged to <TechTooltip techId="kafka">Kafka</TechTooltip> for
                    offline analysis, with PII stripped before storage.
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
                  <li><span>1.</span>"Attention Is All You Need" by Vaswani et al. (2017) — The original Transformer paper that revolutionized NMT</li>
                  <li><span>2.</span>"Scaling Neural Machine Translation" by Ott et al. (Meta AI) — Techniques for training and serving NMT at scale</li>
                  <li><span>3.</span>"No Language Left Behind" (NLLB) by Meta AI — Multilingual translation for 200+ languages</li>
                  <li><span>4.</span>"Google's Multilingual Neural Machine Translation System" — Architecture of Google Translate</li>
                  <li><span>5.</span>"DeepL: Technical Approach to Translation Quality" — How DeepL achieves state-of-the-art quality</li>
                  <li><span>6.</span>"Efficient Transformers: A Survey" by Tay et al. — Optimization techniques for Transformer models</li>
                  <li><span>7.</span>"Fast Inference from Transformers via Speculative Decoding" by Leviathan et al. (Google) — 2-3x decoding speedup</li>
                  <li><span>8.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Distributed systems fundamentals</li>
                  <li><span>9.</span>"COMET: A Neural Framework for MT Evaluation" by Rei et al. — Learned quality estimation metrics</li>
                  <li><span>10.</span>"Streaming Simultaneous Speech Translation" by Ma et al. — Real-time speech-to-speech translation</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'nginx', name: 'NGINX', icon: '🌐' },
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

export default RealTimeTranslation;
