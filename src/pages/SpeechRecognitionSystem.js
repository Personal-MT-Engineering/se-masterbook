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
  { id: 'audio-preprocessing', label: 'Audio Preprocessing Pipeline' },
  { id: 'model-architecture', label: 'Model Architecture' },
  { id: 'language-model', label: 'Language Model Integration' },
  { id: 'streaming-vs-batch', label: 'Streaming vs Batch Inference' },
  { id: 'multilanguage', label: 'Multi-language & Accent Handling' },
  { id: 'training-pipeline', label: 'Training Pipeline & Data Augmentation' },
  { id: 'api', label: 'API Design' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function SpeechRecognitionSystem() {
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
            <h1 className="problem-detail__title">Design a Speech Recognition System (like Whisper)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">&#128214; 55 min read</span>
              <span className="problem-detail__meta-item">&#127970; OpenAI, Google, Amazon, Apple, Microsoft</span>
              <span className="problem-detail__meta-item">&#129302; AI System Design</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">Distributed Systems</span>
              <span className="tag tag--cloud">Cloud</span>
              <span className="tag tag--database">Database</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--api">API Design</span>
              <span className="tag tag--ml">Machine Learning</span>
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
                    <span className="summary-box__item-value">Design a scalable, multi-language automatic speech recognition (ASR) system</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10B+ API calls/month, 500K concurrent streams, 100+ languages</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Real-time streaming inference, GPU resource management, multi-language accuracy</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Transformer encoder-decoder, mel spectrograms, GPU inference cluster, Kafka, S3, Kubernetes</span>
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
                  <span className="content-section__title-icon">&#128204;</span>
                  Introduction
                </h2>
                <p>
                  Automatic Speech Recognition (ASR) is the technology that converts spoken language into written text.
                  It powers voice assistants (Siri, Alexa, Google Assistant), live captioning, meeting transcription,
                  and accessibility tools. OpenAI's Whisper, released in 2022, demonstrated that a single
                  encoder-decoder Transformer trained on 680,000 hours of multilingual audio could match or exceed
                  specialized commercial ASR systems across dozens of languages.
                </p>
                <p>
                  As of today, cloud ASR services process over <strong>10 billion API calls per month</strong> globally.
                  Google's Speech-to-Text API alone handles millions of hours of audio daily. Amazon Transcribe,
                  Apple's Siri backend, and Microsoft Azure Speech Services each operate at similar scales.
                  The Whisper large model has <strong>1.55 billion parameters</strong> and achieves a word error rate
                  (WER) below 5% on English — approaching human-level accuracy.
                </p>
                <p>
                  Designing a production ASR system is one of the most challenging AI system design problems. It
                  requires expertise in signal processing, deep learning model architecture, GPU cluster management,
                  streaming inference, and global-scale serving infrastructure. This problem tests your ability to
                  reason about both ML model internals and the distributed systems that serve them.
                </p>

                <div className="note note--info">
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    ASR system design sits at the intersection of ML engineering and distributed systems. Clarify
                    with your interviewer whether to emphasize the model architecture (encoder-decoder, attention
                    mechanisms) or the serving infrastructure (GPU clusters, streaming pipelines). A strong answer
                    covers both, but knowing where to go deep matters.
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
                  <span className="content-section__title-icon">&#129504;</span>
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
                  Before thinking about GPUs, models, or any technology, ask: <strong>what does the system
                  actually do?</strong> A speech recognition system, at its core, does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Accept raw audio input (microphone stream or file upload).</li>
                  <li><strong>Transform path:</strong> Convert raw audio waveform into acoustic features (mel spectrograms).</li>
                  <li><strong>Inference path:</strong> Run a neural network to decode acoustic features into token sequences.</li>
                  <li><strong>Output path:</strong> Convert tokens into human-readable text with punctuation, casing, and timestamps.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>compute-bound nature</strong> of the system. Unlike
                  Instagram (I/O-bound, read-heavy), ASR is GPU-bound. Every request requires a forward pass
                  through a billion-parameter model. This single observation drives the entire architecture
                  toward GPU optimization and batching.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you say "This is fundamentally a compute-bound system, so our
                    architecture must optimize GPU utilization above all else," they immediately know you
                    understand the core constraint. Most candidates waste time designing elaborate caching
                    layers that do not help because ASR responses are unique per audio input.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-time Streaming Inference</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must decode audio chunks as they arrive with &lt;300ms end-to-end latency. The model needs context from past chunks but cannot wait for the full utterance. Requires chunked attention and stateful decoding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Cluster Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>500K concurrent streams each requiring GPU compute. A single A100 GPU handles ~50 concurrent streams. Need 10,000+ GPUs with dynamic batching, load balancing, and fault tolerance.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-language Accuracy</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>100+ languages with vastly different phonetic systems. Low-resource languages (Yoruba, Kazakh) have 100x less training data than English. Code-switching (mixing languages mid-sentence) breaks most systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio Preprocessing</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Noise reduction, voice activity detection, sample rate normalization. Well-studied signal processing, but must run in real-time on CPU without adding latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>API and File Upload</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard web service patterns. REST for batch, WebSocket for streaming. Not where the design challenge lies.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU inference and streaming are the hardest problems. This is where
                  60% of our design effort should go. An interviewer will probe deeply into how you manage GPU
                  resources and handle real-time audio streams.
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
                    <strong>~3,800 inference QPS (batch)</strong> — 10B calls/month = ~3,858 requests/second average.
                    Each request involves a full model forward pass taking 0.5-2 seconds on a GPU. A single GPU
                    handles ~10 QPS for batch mode. We need 400+ GPUs just for average load.
                  </li>
                  <li>
                    <strong>500K concurrent WebSocket streams</strong> — Each stream holds state (decoder cache,
                    audio buffer). At ~10MB state per stream, that is 5TB of in-memory state across the cluster.
                    No single machine can hold this.
                  </li>
                  <li>
                    <strong>~2PB/month raw audio ingestion</strong> — At 16kHz, 16-bit audio, a 1-minute clip is ~1.9MB.
                    Billions of minutes per month. Must store for training data mining and audit compliance.
                  </li>
                  <li>
                    <strong>P99 latency &lt;300ms for streaming</strong> — From the moment a user finishes speaking
                    a word to seeing the transcript. Network round-trip alone is 20-50ms. Model inference must
                    complete in &lt;200ms. This rules out large batch sizes for streaming mode.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use a
                    GPU inference cluster not because GPUs are exciting, but because a 1.55B-parameter
                    Transformer requires ~3.1GB of memory and ~300 billion FLOPs per forward pass. A CPU
                    would take 30+ seconds per request. The physics of matrix multiplication forces our hand.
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
                        <td>Audio preprocessing (CPU-bound) and model inference (GPU-bound) have fundamentally different hardware requirements. Coupling them wastes expensive GPU time on FFT computations that run better on CPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices (CPU/GPU split)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Separate audio preprocessing (CPU fleet), model inference (GPU fleet), and language model post-processing (CPU fleet). Each scales independently. GPU nodes are 10x more expensive than CPU nodes — we minimize GPU idle time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless (Lambda-style)</td>
                        <td style={{ color: '#f59e0b' }}>Partially</td>
                        <td>Cold start latency (5-30s for GPU instances) makes serverless unsuitable for real-time streaming. However, serverless works for batch transcription jobs where latency is not critical.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The split between CPU-bound preprocessing and GPU-bound inference
                  is the fundamental architectural decision. GPUs cost $2-3/hour each. Running FFT transforms on
                  a GPU wastes 30% of its compute on work that a $0.10/hour CPU can do faster. The CPU/GPU split
                  saves millions in infrastructure costs annually.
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
                      desc: 'Draw the pipeline from audio input to text output. Identify the CPU tier, GPU tier, and data stores. This gives the interviewer (and you) a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Hardest Component',
                      desc: 'Zoom into the model inference service. Design the dynamic batching strategy, GPU memory management, and streaming decode loop. This is where you prove depth.',
                    },
                    {
                      title: 'Audio Preprocessing Pipeline',
                      desc: 'Define FFT parameters, mel filterbank configuration, and voice activity detection. These choices directly affect model accuracy and latency.',
                    },
                    {
                      title: 'API Design',
                      desc: 'Define REST endpoints for batch transcription and WebSocket protocol for streaming. Include audio format negotiation, language hints, and partial result delivery.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your GPU cluster handle 500K concurrent streams? Does the memory budget fit? Do the latency numbers add up? Numbers catch wishful thinking.',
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
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Common Mistake</strong>
                    Many candidates treat ASR design as a pure ML problem and draw a single box labeled "model."
                    In reality, the model is only 20% of the system. The other 80% is audio preprocessing,
                    streaming infrastructure, GPU orchestration, language model post-processing, and monitoring.
                    Production ASR is a systems problem with an ML component, not the other way around.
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
                  <span className="content-section__title-icon">&#128203;</span>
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
                      <span style={{ color: '#10b981' }}>&#10003;</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Transcribe audio files (batch mode) in 100+ languages</li>
                      <li>Transcribe real-time audio streams with &lt;300ms latency</li>
                      <li>Detect spoken language automatically when not specified</li>
                      <li>Return word-level timestamps for alignment</li>
                      <li>Handle multiple audio formats (WAV, MP3, FLAC, OGG, WebM)</li>
                      <li>Support punctuation restoration and proper casing</li>
                      <li>Provide confidence scores per word or segment</li>
                      <li>Support speaker diarization (who said what)</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>&#9889;</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>High availability (99.95% uptime SLA)</li>
                      <li>Streaming latency &lt;300ms P99 end-to-end</li>
                      <li>Batch throughput: process 1 hour of audio in &lt;60 seconds</li>
                      <li>Word Error Rate (WER) &lt;5% on English, &lt;15% on low-resource languages</li>
                      <li>Support 500K+ concurrent streaming connections</li>
                      <li>Handle audio up to 4 hours per file for batch mode</li>
                      <li>Graceful degradation under load (queue requests, do not drop)</li>
                      <li>Data privacy: audio data encrypted at rest and in transit</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Streaming latency &lt;300ms"</strong> — This single constraint eliminates many model
                    architectures. A standard seq2seq model waits for the entire utterance before decoding. For
                    streaming, we need either a CTC-based model (frame-independent decoding) or a chunked attention
                    mechanism that processes audio in 0.5-1 second windows. This fundamentally shapes the model design.
                    <br /><br />
                    <strong>"Process 1 hour in &lt;60 seconds"</strong> — This means at least 60x real-time processing
                    speed. The Whisper large model processes at ~5-8x real-time on an A100. To hit 60x, we must split
                    long audio into segments and process them in parallel across multiple GPUs. This forces a
                    segmentation-and-merge architecture.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core ASR pipeline: audio in, text out. We will cover
                    streaming and batch modes, multi-language support, and the training pipeline. We will not
                    cover downstream NLP tasks (summarization, sentiment analysis) or voice synthesis (TTS) in
                    detail, but will note how they integrate.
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
                  <span className="content-section__title-icon">&#129518;</span>
                  Capacity Estimation
                </h2>
                <p>
                  Back-of-the-envelope calculations are not just an interview ritual — they are
                  <strong> the mechanism by which we eliminate technology options</strong>. Each number below
                  directly disqualifies certain approaches and forces specific technology choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10B</div>
                    <div className="estimation-card__label">API Calls/Month</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500K</div>
                    <div className="estimation-card__label">Concurrent Streams</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1.55B</div>
                    <div className="estimation-card__label">Model Parameters</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~3,858</div>
                    <div className="estimation-card__label">Avg Inference QPS</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average Inference QPS</td>
                        <td>10B / (30 days x 86,400s)</td>
                        <td><code>~3,858</code></td>
                        <td>Each GPU handles ~10-50 QPS depending on model size and batch size. Minimum 80-400 GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Inference QPS</td>
                        <td>3,858 x 5 (peak factor)</td>
                        <td><code>~19,290</code></td>
                        <td>Must auto-scale GPU fleet. Pre-warmed instances needed — GPU cold start is 30-60s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per Model</td>
                        <td>1.55B params x 2 bytes (FP16)</td>
                        <td><code>~3.1 GB</code></td>
                        <td>Fits on a single A100 (80GB). Can co-host ~20 model replicas per GPU, but KV-cache limits this to ~50 concurrent streams per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPUs for Streaming</td>
                        <td>500K streams / 50 streams per GPU</td>
                        <td><code>~10,000 GPUs</code></td>
                        <td>Massive GPU fleet. Must use dynamic batching and model-level parallelism to maximize utilization.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Audio Ingestion</td>
                        <td>10B calls x avg 30s x 32KB/s</td>
                        <td><code>~2 PB/month</code></td>
                        <td>Object storage mandatory. Tiered storage: hot for 7 days, cold archive after. Training data mining from production audio.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming State Memory</td>
                        <td>500K streams x ~10MB state each</td>
                        <td><code>~5 TB</code></td>
                        <td>Distributed across GPU fleet. Session affinity (sticky routing) required — cannot migrate mid-stream.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Compute Cost</td>
                        <td>10K GPUs x $2.50/hr x 24hr</td>
                        <td><code>~$600K/day</code></td>
                        <td>GPU cost dominates everything. Even 5% utilization improvement saves $30K/day. Batching is not optional.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound System</strong>
                    Unlike most web services that are I/O-bound, ASR is <strong>GPU-compute-bound</strong>.
                    Caching does not help because every audio input is unique. The critical optimization
                    lever is <strong>GPU utilization</strong>: maximizing the percentage of time each GPU is
                    actively running inference rather than waiting for data. Dynamic batching (grouping
                    multiple requests into a single GPU kernel launch) is the single most impactful optimization.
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
                  <span className="content-section__title-icon">&#128300;</span>
                  Why This Architecture: Deriving Each Component
                </h2>
                <p>
                  Every box in the architecture diagram exists because a specific constraint demands it.
                  Here we trace the logical chain from problem to solution for each major component.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why Separate CPU and GPU Tiers?',
                      desc: 'Constraint: Audio preprocessing (FFT, resampling, VAD) is CPU-bound. Model inference is GPU-bound. An A100 GPU costs ~$2.50/hour. Running FFT on a GPU wastes 30% of its time on work that a $0.10/hour CPU core does faster. Separating tiers lets us scale CPU preprocessing independently (100 cheap nodes) and reserve GPUs exclusively for matrix multiplication (the only task that justifies their cost).',
                    },
                    {
                      title: 'Why Dynamic Batching?',
                      desc: 'Constraint: A single forward pass through the encoder takes ~50ms regardless of whether it processes 1 audio segment or 32 segments (GPU parallelism). Without batching, GPU utilization is ~5% — each request uses the GPU for 50ms then the GPU is idle for 200ms waiting for the next request. Dynamic batching collects requests for up to 10ms, batches them, and processes all at once. This raises utilization from 5% to 60-80%, effectively multiplying throughput by 12-16x for the same hardware cost.',
                    },
                    {
                      title: 'Why Kafka Between Preprocessing and Inference?',
                      desc: 'Constraint: Preprocessing runs at variable speed (some audio needs noise reduction, some does not). Inference runs at fixed speed (GPU kernel time). Without a buffer, fast preprocessing would overwhelm slow inference, or slow preprocessing would leave GPUs idle. Kafka acts as a shock absorber — it queues preprocessed audio features until a GPU is ready. It also provides durability: if a GPU node crashes mid-inference, the message is re-delivered to another node.',
                    },
                    {
                      title: 'Why a Model Registry?',
                      desc: 'Constraint: We serve 100+ languages. Some languages use specialized models. Model versions change weekly as retraining improves accuracy. A model registry (backed by S3 + metadata in PostgreSQL) tracks which model version serves which language, enables A/B testing of new models, and supports instant rollback if a new model degrades WER. Without it, model deployment is manual, error-prone, and unauditable.',
                    },
                    {
                      title: 'Why WebSocket for Streaming (Not HTTP/2 Server Push)?',
                      desc: 'Constraint: Streaming ASR requires bidirectional communication — the client sends audio chunks continuously while the server sends partial transcripts back. HTTP/2 server push is unidirectional (server to client). Server-Sent Events (SSE) are also unidirectional. Only WebSocket provides true bidirectional, full-duplex communication over a single TCP connection. gRPC bidirectional streaming is an alternative, but WebSocket has broader client support (every browser, every mobile SDK).',
                    },
                    {
                      title: 'Why S3 for Audio Storage?',
                      desc: 'Constraint: 2PB/month of audio data. Must retain for compliance (some industries require 7 years), training data mining, and debugging. No filesystem scales to exabytes. S3 provides unlimited capacity, lifecycle policies (move to Glacier after 30 days for 90% cost reduction), and native integration with the ML training pipeline (SageMaker, distributed training frameworks read directly from S3).',
                    },
                    {
                      title: 'Why Kubernetes for Orchestration?',
                      desc: 'Constraint: 10,000+ GPU nodes that must be dynamically allocated, health-checked, and auto-scaled. Manual orchestration is impossible. Kubernetes with the NVIDIA GPU operator provides GPU-aware scheduling (place inference pods on nodes with available GPU memory), auto-scaling based on queue depth, rolling updates for model deployments, and self-healing (restart crashed inference pods). No other orchestrator has equivalent GPU ecosystem support.',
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
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>The Derivation Principle</strong>
                    Notice that we did not start with "let's use Kubernetes" or "let's use Kafka." We started
                    with constraints (GPU cost, variable preprocessing speed, bidirectional streaming) and derived
                    the technology choices. This is the difference between a junior engineer who lists technologies
                    and a senior engineer who justifies them. In an interview, the justification IS the answer.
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
                  <span className="content-section__title-icon">&#127959;&#65039;</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have justified every component, let's see how they connect. The system
                  follows a <strong>pipeline architecture</strong> with separate CPU and GPU tiers,
                  orchestrated by <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> and connected
                  via <TechTooltip techId="kafka">Kafka</TechTooltip> message queues.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 16, border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                    {/* Title */}
                    <text x="550" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="700">Speech Recognition System Architecture</text>

                    {/* Client Layer */}
                    <rect x="30" y="55" width="1040" height="70" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="55" y="78" fill="#60a5fa" fontSize="11" fontWeight="600">CLIENT LAYER</text>
                    <rect x="60" y="88" width="140" height="28" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="130" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">Web / Mobile App</text>
                    <rect x="230" y="88" width="140" height="28" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="300" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">REST API Client</text>
                    <rect x="400" y="88" width="170" height="28" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="485" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">WebSocket Stream Client</text>
                    <rect x="600" y="88" width="140" height="28" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="670" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">gRPC Client</text>
                    <rect x="770" y="88" width="170" height="28" rx="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                    <text x="855" y="107" textAnchor="middle" fill="#93c5fd" fontSize="11">IoT / Edge Devices</text>

                    {/* Arrow down */}
                    <line x1="550" y1="125" x2="550" y2="145" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* API Gateway / Load Balancer */}
                    <rect x="300" y="145" width="500" height="40" rx="8" fill="rgba(139, 92, 246, 0.15)" stroke="rgba(139, 92, 246, 0.5)" strokeWidth="1.5" />
                    <text x="550" y="170" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="600">API Gateway + Load Balancer (NGINX / Envoy)</text>

                    {/* Arrow down */}
                    <line x1="550" y1="185" x2="550" y2="205" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* CPU Tier */}
                    <rect x="30" y="205" width="500" height="130" rx="10" fill="rgba(16, 185, 129, 0.06)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="55" y="228" fill="#34d399" fontSize="11" fontWeight="600">CPU TIER (Preprocessing)</text>
                    <rect x="55" y="240" width="130" height="38" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <text x="120" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="10">Audio Decoder</text>
                    <text x="120" y="269" textAnchor="middle" fill="#6ee7b7" fontSize="9">(FFmpeg)</text>
                    <rect x="210" y="240" width="130" height="38" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <text x="275" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="10">Resampler</text>
                    <text x="275" y="269" textAnchor="middle" fill="#6ee7b7" fontSize="9">(16kHz mono)</text>
                    <rect x="365" y="240" width="145" height="38" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <text x="437" y="255" textAnchor="middle" fill="#6ee7b7" fontSize="10">Feature Extraction</text>
                    <text x="437" y="269" textAnchor="middle" fill="#6ee7b7" fontSize="9">(80-bin Mel Spectrogram)</text>

                    {/* VAD box */}
                    <rect x="55" y="290" width="200" height="34" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <text x="155" y="312" textAnchor="middle" fill="#6ee7b7" fontSize="10">Voice Activity Detection (VAD)</text>
                    <rect x="280" y="290" width="230" height="34" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <text x="395" y="312" textAnchor="middle" fill="#6ee7b7" fontSize="10">Noise Reduction + Normalization</text>

                    {/* Kafka Queue */}
                    <rect x="570" y="225" width="200" height="45" rx="8" fill="rgba(249, 115, 22, 0.15)" stroke="rgba(249, 115, 22, 0.5)" strokeWidth="1.5" />
                    <text x="670" y="253" textAnchor="middle" fill="#fdba74" fontSize="12" fontWeight="600">Kafka Feature Queue</text>

                    {/* Streaming Router */}
                    <rect x="800" y="225" width="200" height="45" rx="8" fill="rgba(249, 115, 22, 0.15)" stroke="rgba(249, 115, 22, 0.5)" strokeWidth="1.5" />
                    <text x="900" y="248" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="600">Streaming Session</text>
                    <text x="900" y="263" textAnchor="middle" fill="#fdba74" fontSize="11" fontWeight="600">Manager</text>

                    {/* Arrow from CPU to Kafka */}
                    <line x1="530" y1="270" x2="570" y2="252" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Arrow from Kafka down */}
                    <line x1="670" y1="270" x2="670" y2="355" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* GPU Tier */}
                    <rect x="30" y="355" width="1040" height="145" rx="10" fill="rgba(239, 68, 68, 0.06)" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="55" y="378" fill="#f87171" fontSize="11" fontWeight="600">GPU TIER (Model Inference) - Kubernetes + NVIDIA GPU Operator</text>

                    <rect x="55" y="392" width="190" height="48" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
                    <text x="150" y="412" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Encoder</text>
                    <text x="150" y="428" textAnchor="middle" fill="#fca5a5" fontSize="9">(Transformer, 32 layers)</text>

                    <rect x="275" y="392" width="190" height="48" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
                    <text x="370" y="412" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Decoder</text>
                    <text x="370" y="428" textAnchor="middle" fill="#fca5a5" fontSize="9">(Autoregressive, 32 layers)</text>

                    <rect x="495" y="392" width="190" height="48" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
                    <text x="590" y="412" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Dynamic Batcher</text>
                    <text x="590" y="428" textAnchor="middle" fill="#fca5a5" fontSize="9">(Max 10ms wait, batch 1-32)</text>

                    <rect x="715" y="392" width="170" height="48" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
                    <text x="800" y="412" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">KV-Cache Manager</text>
                    <text x="800" y="428" textAnchor="middle" fill="#fca5a5" fontSize="9">(Per-stream state)</text>

                    <rect x="915" y="392" width="140" height="48" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" />
                    <text x="985" y="412" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="600">Beam Search</text>
                    <text x="985" y="428" textAnchor="middle" fill="#fca5a5" fontSize="9">(Width=5)</text>

                    {/* GPU fleet boxes */}
                    <rect x="55" y="452" width="120" height="36" rx="5" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
                    <text x="115" y="475" textAnchor="middle" fill="#fca5a5" fontSize="9">GPU Node 1 (A100)</text>
                    <rect x="185" y="452" width="120" height="36" rx="5" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
                    <text x="245" y="475" textAnchor="middle" fill="#fca5a5" fontSize="9">GPU Node 2 (A100)</text>
                    <rect x="315" y="452" width="120" height="36" rx="5" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
                    <text x="375" y="475" textAnchor="middle" fill="#fca5a5" fontSize="9">GPU Node 3 (A100)</text>
                    <text x="480" y="475" fill="#fca5a5" fontSize="12">...</text>
                    <rect x="510" y="452" width="155" height="36" rx="5" fill="rgba(239, 68, 68, 0.08)" stroke="rgba(239, 68, 68, 0.25)" strokeWidth="1" />
                    <text x="587" y="475" textAnchor="middle" fill="#fca5a5" fontSize="9">GPU Node 10,000 (A100)</text>

                    {/* Arrow down from GPU tier */}
                    <line x1="550" y1="500" x2="550" y2="525" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Post-Processing Layer */}
                    <rect x="30" y="525" width="700" height="70" rx="10" fill="rgba(99, 102, 241, 0.06)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="55" y="548" fill="#818cf8" fontSize="11" fontWeight="600">POST-PROCESSING (CPU)</text>
                    <rect x="55" y="558" width="150" height="28" rx="6" fill="rgba(99, 102, 241, 0.12)" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1" />
                    <text x="130" y="577" textAnchor="middle" fill="#a5b4fc" fontSize="10">Language Model Rescore</text>
                    <rect x="225" y="558" width="150" height="28" rx="6" fill="rgba(99, 102, 241, 0.12)" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1" />
                    <text x="300" y="577" textAnchor="middle" fill="#a5b4fc" fontSize="10">Punctuation + Casing</text>
                    <rect x="395" y="558" width="150" height="28" rx="6" fill="rgba(99, 102, 241, 0.12)" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1" />
                    <text x="470" y="577" textAnchor="middle" fill="#a5b4fc" fontSize="10">Timestamp Alignment</text>
                    <rect x="565" y="558" width="150" height="28" rx="6" fill="rgba(99, 102, 241, 0.12)" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1" />
                    <text x="640" y="577" textAnchor="middle" fill="#a5b4fc" fontSize="10">Speaker Diarization</text>

                    {/* Data Stores */}
                    <rect x="760" y="525" width="310" height="130" rx="10" fill="rgba(245, 158, 11, 0.06)" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="785" y="548" fill="#fbbf24" fontSize="11" fontWeight="600">DATA STORES</text>
                    <rect x="785" y="558" width="120" height="28" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <text x="845" y="577" textAnchor="middle" fill="#fcd34d" fontSize="10">S3 (Audio Files)</text>
                    <rect x="925" y="558" width="120" height="28" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <text x="985" y="577" textAnchor="middle" fill="#fcd34d" fontSize="10">PostgreSQL (Meta)</text>
                    <rect x="785" y="596" width="120" height="28" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <text x="845" y="615" textAnchor="middle" fill="#fcd34d" fontSize="10">Redis (Cache)</text>
                    <rect x="925" y="596" width="120" height="28" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <text x="985" y="615" textAnchor="middle" fill="#fcd34d" fontSize="10">Elasticsearch (Logs)</text>
                    <rect x="855" y="634" width="120" height="28" rx="6" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <text x="915" y="653" textAnchor="middle" fill="#fcd34d" fontSize="10">Model Registry (S3)</text>

                    {/* Monitoring */}
                    <rect x="30" y="620" width="700" height="50" rx="10" fill="rgba(168, 85, 247, 0.06)" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="1" strokeDasharray="6,3" />
                    <text x="55" y="643" fill="#c084fc" fontSize="11" fontWeight="600">MONITORING & OBSERVABILITY</text>
                    <rect x="260" y="632" width="120" height="28" rx="6" fill="rgba(168, 85, 247, 0.12)" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" />
                    <text x="320" y="651" textAnchor="middle" fill="#d8b4fe" fontSize="10">Prometheus</text>
                    <rect x="400" y="632" width="100" height="28" rx="6" fill="rgba(168, 85, 247, 0.12)" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" />
                    <text x="450" y="651" textAnchor="middle" fill="#d8b4fe" fontSize="10">Grafana</text>
                    <rect x="520" y="632" width="100" height="28" rx="6" fill="rgba(168, 85, 247, 0.12)" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" />
                    <text x="570" y="651" textAnchor="middle" fill="#d8b4fe" fontSize="10">WER Tracker</text>
                    <rect x="640" y="632" width="80" height="28" rx="6" fill="rgba(168, 85, 247, 0.12)" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" />
                    <text x="680" y="651" textAnchor="middle" fill="#d8b4fe" fontSize="10">Alerts</text>

                    {/* Output arrow */}
                    <rect x="200" y="685" width="700" height="28" rx="6" fill="rgba(16, 185, 129, 0.15)" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1.5" />
                    <text x="550" y="704" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="600">Output: Transcribed Text + Timestamps + Confidence Scores + Language ID</text>

                    {/* Arrowhead marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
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
                      title: 'Client Layer',
                      desc: 'Clients connect via REST (batch uploads), WebSocket (real-time streaming), or gRPC (high-performance server-to-server). IoT devices (smart speakers, cars) use lightweight WebSocket with opus-encoded audio to minimize bandwidth. Why multiple protocols? Because use cases differ: a mobile app doing live captioning needs WebSocket; a backend service batch-processing podcast archives needs REST with file upload.',
                    },
                    {
                      title: 'API Gateway + Load Balancer',
                      desc: 'NGINX or Envoy handles SSL termination, rate limiting (per API key), and protocol routing: REST requests go to the batch service, WebSocket upgrades go to the streaming session manager. Why Envoy over pure NGINX? Envoy has native gRPC support and circuit breaking, which are essential when downstream GPU services are slow or failing.',
                    },
                    {
                      title: 'CPU Tier (Preprocessing)',
                      desc: 'Stateless CPU workers handle audio decoding (FFmpeg for format conversion), resampling to 16kHz mono, 80-bin log-mel spectrogram extraction, voice activity detection, and noise reduction. These are computationally cheap but must run for every request. A single CPU core preprocesses ~100x real-time. 100 CPU nodes handle the full preprocessing load.',
                    },
                    {
                      title: 'Kafka Feature Queue',
                      desc: 'Preprocessed mel spectrogram features are published to Kafka, partitioned by session ID (ensures ordering). The GPU inference tier consumes from Kafka. This decouples preprocessing speed from inference speed and handles traffic bursts. Kafka retains features for 1 hour — enough to survive a GPU fleet restart.',
                    },
                    {
                      title: 'GPU Tier (Model Inference)',
                      desc: 'The heart of the system. 10,000 A100 GPUs running the encoder-decoder Transformer. Dynamic batching groups up to 32 requests into a single GPU kernel. KV-cache manager maintains per-stream decoder state in GPU memory. Beam search explores top-5 hypotheses per decode step. Managed by Kubernetes with the NVIDIA GPU operator for GPU-aware scheduling.',
                    },
                    {
                      title: 'Post-Processing (CPU)',
                      desc: 'Raw token output from the decoder is refined: language model rescoring corrects homophones ("their" vs "there"), punctuation and casing models add formatting, timestamp alignment maps tokens back to audio timestamps, and optional speaker diarization identifies who spoke when. All CPU-based — fast and cheap.',
                    },
                    {
                      title: 'Monitoring & Observability',
                      desc: 'Prometheus collects GPU utilization, inference latency, and queue depth. Grafana dashboards show real-time system health. A WER tracker continuously evaluates transcription accuracy on a hold-out test set after each model update. Alerts fire if WER regresses by more than 0.5% or if GPU utilization drops below 50% (indicating a batching problem).',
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

          {/* ============ AUDIO PREPROCESSING PIPELINE ============ */}
          <section id="audio-preprocessing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#127925;</span>
                  Audio Preprocessing Pipeline
                </h2>
                <p>
                  The preprocessing pipeline transforms raw audio bytes into the numerical features that the
                  neural network understands. Every design choice here directly impacts model accuracy and
                  inference latency. Getting these parameters wrong can degrade WER by 5-10% even with a
                  perfect model.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Pipeline Stages
                </h3>

                <div className="step-flow">
                  {[
                    {
                      title: 'Audio Decoding & Format Normalization',
                      desc: 'Input arrives in various formats: WAV, MP3, FLAC, OGG, WebM, AAC. FFmpeg decodes all formats to raw PCM (pulse-code modulation) — a sequence of amplitude samples. Output: 1D array of float32 values in [-1.0, 1.0]. Why FFmpeg? It supports 100+ codecs, is battle-tested over 20 years, and is the de facto standard. Alternatives like GStreamer add complexity without benefit for our use case.',
                    },
                    {
                      title: 'Resampling to 16kHz Mono',
                      desc: 'All audio is resampled to 16,000 samples per second, single channel (mono). Why 16kHz? The Nyquist theorem says we can represent frequencies up to sample_rate/2 = 8kHz. Human speech contains meaningful information up to ~4kHz (the fundamental frequency range). 16kHz captures all speech information while minimizing data size. Phone calls use 8kHz; we use 16kHz for better accuracy on consonants (which have energy up to 6-7kHz). Going to 44.1kHz (CD quality) wastes compute on frequencies that contain no speech information.',
                    },
                    {
                      title: 'Short-Time Fourier Transform (STFT)',
                      desc: 'The raw waveform is split into overlapping frames of 25ms (400 samples at 16kHz) with a 10ms hop (160 samples). Each frame is multiplied by a Hann window (to reduce spectral leakage) and then transformed via FFT into a frequency-domain representation. Output: a 2D matrix of shape (T, 201) where T = number of frames and 201 = N_FFT/2 + 1 frequency bins. Why 25ms frames? Speech is quasi-stationary over 20-30ms — short enough to capture transients (like stop consonants "t", "p") but long enough to resolve pitch.',
                    },
                    {
                      title: '80-bin Log-Mel Spectrogram',
                      desc: 'The STFT power spectrum is passed through an 80-channel mel filterbank. The mel scale maps linear frequencies to a perceptual scale that matches human hearing — more resolution at low frequencies (where vowels live) and less at high frequencies. Output: (T, 80) matrix. Then we take log10 to compress the dynamic range (humans perceive loudness logarithmically). Why 80 bins? Whisper uses 80. Google\'s models use 80-128. Fewer bins lose phonetic detail; more bins add noise and compute without improving WER. 80 is the empirical sweet spot validated across hundreds of experiments.',
                    },
                    {
                      title: 'Voice Activity Detection (VAD)',
                      desc: 'A lightweight model (Silero VAD, ~1MB) classifies each 30ms frame as speech or silence. Non-speech segments (background noise, music, silence) are marked but not discarded — they provide context for the acoustic model. VAD enables two critical optimizations: (1) Skip inference on pure silence segments (saves 15-30% of GPU compute); (2) Segment long audio at natural pause boundaries for parallel processing. Why not just energy-based VAD? Because music, air conditioning, and keyboard clicks have high energy but are not speech. Neural VAD achieves 95%+ accuracy vs 70% for energy thresholds.',
                    },
                    {
                      title: 'Global Mean-Variance Normalization',
                      desc: 'The log-mel features are normalized to zero mean and unit variance using statistics computed from the training set. This ensures the model sees features in the same numerical range regardless of recording volume or microphone characteristics. Formula: x_norm = (x - global_mean) / global_std. Per-utterance normalization is also possible but requires seeing the entire audio first (incompatible with streaming).',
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
                  Preprocessing Parameters Summary
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Value</th>
                        <th>Why This Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sample Rate</td>
                        <td><code>16,000 Hz</code></td>
                        <td>Captures all speech frequencies (up to 8kHz). Matches Whisper and most ASR systems.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frame Length</td>
                        <td><code>25ms (400 samples)</code></td>
                        <td>Quasi-stationarity window for speech. Standard across ASR literature since 1980s.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frame Hop</td>
                        <td><code>10ms (160 samples)</code></td>
                        <td>60% overlap between frames. Ensures smooth temporal resolution for transient sounds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FFT Size</td>
                        <td><code>400 (N_FFT)</code></td>
                        <td>Equal to frame length. Yields 201 frequency bins. Power-of-2 not required with modern FFT libraries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Mel Bins</td>
                        <td><code>80</code></td>
                        <td>Empirical sweet spot. Whisper, Conformer, and wav2vec2 all use 80 bins.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Window Function</td>
                        <td><code>Hann</code></td>
                        <td>Best spectral leakage suppression for speech. Hamming is an alternative but Hann has lower sidelobe levels.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max Segment Duration</td>
                        <td><code>30 seconds</code></td>
                        <td>Whisper's context window. 30s of audio = 3,000 frames = 3,000 x 80 = 240K input features. Longer segments cause memory issues.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Preprocessing Latency Budget</strong>
                    <br />
                    For streaming mode, the entire preprocessing pipeline must complete within <strong>20ms</strong>
                    per audio chunk (to stay within the 300ms end-to-end budget). FFT on 400 samples takes
                    ~0.01ms on a modern CPU. Mel filterbank multiplication takes ~0.05ms. VAD inference takes ~1ms.
                    Total: ~2ms. We have 18ms of headroom — comfortable. This validates that CPU preprocessing
                    does not need GPU acceleration.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MODEL ARCHITECTURE ============ */}
          <section id="model-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#129504;</span>
                  Model Architecture
                </h2>
                <p>
                  The neural network is the core of the ASR system. We follow the Whisper architecture: an
                  encoder-decoder Transformer trained with weak supervision on 680,000 hours of multilingual
                  audio. Understanding the architecture deeply is essential for making serving and scaling decisions.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Encoder-Decoder vs CTC: Why We Choose Encoder-Decoder
                </h3>
                <p>
                  There are two dominant paradigms in modern ASR. The choice between them has profound
                  implications for accuracy, latency, and system complexity:
                </p>

                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CTC (Connectionist Temporal Classification)</td>
                        <td>Encoder-only. Each audio frame independently predicts a character/token. Blank tokens handle alignment.</td>
                        <td>Streaming-friendly (no autoregressive decoding). Low latency. Simple architecture.</td>
                        <td>Conditional independence assumption: each frame's prediction ignores other predictions. Struggles with homophones, context-dependent words. WER is 15-30% worse than seq2seq.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encoder-Decoder (Seq2Seq with Attention)</td>
                        <td>Encoder maps audio to hidden states. Decoder autoregressively generates tokens, attending to encoder outputs.</td>
                        <td>Each token prediction sees all previous tokens (language model built-in). Handles punctuation, casing, and formatting natively. Lower WER.</td>
                        <td>Autoregressive decoding is sequential (cannot parallelize across time steps). Higher latency. Harder to stream.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid CTC + Attention</td>
                        <td>Joint training with CTC loss on encoder and cross-entropy loss on decoder. CTC provides alignment, attention provides accuracy.</td>
                        <td>Best of both: CTC guides attention (avoids alignment errors), decoder provides language modeling.</td>
                        <td>Most complex to implement and serve. Two loss functions to balance. Marginal gains over pure attention at scale.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our choice: Encoder-Decoder (Whisper-style).</strong> Reason: WER is the most critical metric
                  for a general-purpose ASR API. Encoder-decoder models achieve 3-8% lower WER than CTC models
                  across languages. The latency penalty is acceptable for batch mode (no constraint) and manageable
                  for streaming (with chunked attention). For applications that need the absolute lowest latency
                  (live captioning on embedded devices), we offer a CTC-based "lite" model as an alternative.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Specifications (Whisper Large v3)
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Specification</th>
                        <th>Design Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total Parameters</td>
                        <td><code>1.55 billion</code></td>
                        <td>3.1 GB in FP16. Fits on a single A100 (80GB) with room for 20+ concurrent KV-caches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encoder Layers</td>
                        <td><code>32 Transformer blocks</code></td>
                        <td>Encoder runs once per audio segment (non-autoregressive). Can be batched efficiently on GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Decoder Layers</td>
                        <td><code>32 Transformer blocks</code></td>
                        <td>Decoder runs autoregressively: one forward pass per output token. A 30-second segment produces ~100 tokens = 100 decoder passes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hidden Dimension</td>
                        <td><code>1,280</code></td>
                        <td>Determines embedding size, attention head dimension, and FFN width. Larger = more expressive but more compute.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Attention Heads</td>
                        <td><code>20</code></td>
                        <td>Multi-head attention with d_head = 64. Each head learns different attention patterns (local context, long-range dependencies).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vocabulary Size</td>
                        <td><code>51,865 tokens</code></td>
                        <td>Multilingual BPE tokenizer. Includes special tokens for language ID, timestamps, and task specification (transcribe vs translate).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max Audio Context</td>
                        <td><code>30 seconds (1,500 frames)</code></td>
                        <td>Audio longer than 30s must be segmented. Encoder processes 1,500 mel frames. Positional encoding is sinusoidal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Max Decoder Tokens</td>
                        <td><code>448 tokens</code></td>
                        <td>~112 words per 30s segment. Enough for even fast speech. Decoder stops at end-of-transcript token or max tokens.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Attention Mechanism Deep Dive
                </h3>
                <p>
                  The Transformer's attention mechanism is what makes modern ASR work. Three types of attention
                  operate within the model:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '&#128270;',
                      title: 'Encoder Self-Attention',
                      desc: 'Each audio frame attends to all other frames in the 30-second window. This lets the model understand context: the sound of "r" in "right" vs "r" in "write" is disambiguated by surrounding phonemes. Complexity: O(T^2 * d) where T=1,500 frames. This is the most compute-intensive operation — 1,500^2 = 2.25M attention scores per head per layer.',
                    },
                    {
                      icon: '&#128279;',
                      title: 'Cross-Attention (Decoder-to-Encoder)',
                      desc: 'Each decoder token attends to all encoder hidden states. This is how the decoder "reads" the audio: when generating the word "hello," the decoder attends strongly to the audio frames around 0.1-0.5 seconds where "hello" was spoken. Cross-attention provides the alignment between audio and text without requiring explicit alignment labels.',
                    },
                    {
                      icon: '&#128274;',
                      title: 'Decoder Causal Self-Attention',
                      desc: 'Each decoder token attends only to previous tokens (causal mask prevents attending to future tokens). This is the implicit language model: when the decoder has generated "the cat sat on the," it predicts "mat" because the causal self-attention has learned English syntax. This is why encoder-decoder models do not need an external language model for basic correction.',
                    },
                    {
                      icon: '&#9889;',
                      title: 'KV-Cache Optimization',
                      desc: 'During autoregressive decoding, key and value projections for all previous tokens are cached in GPU memory. Without KV-cache, decoding 100 tokens would recompute attention for all previous tokens at each step: 1+2+3+...+100 = 5,050 forward passes. With KV-cache, each step is a single new-token pass: 100 forward passes total. This is a 50x speedup that makes real-time decoding feasible.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Model Size Trade-offs</strong>
                    <br />
                    Whisper comes in 5 sizes: Tiny (39M), Base (74M), Small (244M), Medium (769M), Large (1.55B).
                    Each doubling of parameters reduces WER by ~1.5% but doubles inference cost. For a production
                    API, we serve the Large model by default (best accuracy) and offer the Small model for
                    latency-sensitive or cost-sensitive customers. The Small model achieves 8.5% WER on English
                    (vs 4.2% for Large) but runs 6x faster.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LANGUAGE MODEL INTEGRATION ============ */}
          <section id="language-model">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128218;</span>
                  Language Model Integration
                </h2>
                <p>
                  While the decoder has an implicit language model (via causal self-attention), integrating
                  an external language model (LM) further reduces WER by 5-15%, especially for domain-specific
                  vocabulary (medical, legal, technical jargon). This section covers how LM integration works
                  and the trade-offs involved.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Beam Search Decoding
                </h3>
                <p>
                  The decoder generates tokens one at a time. At each step, it produces a probability distribution
                  over the vocabulary (51,865 tokens). Greedy decoding picks the highest-probability token at
                  each step. This is fast but suboptimal — the locally best token is not always the globally
                  best sequence.
                </p>
                <p>
                  <strong>Beam search</strong> maintains the top-K (beam width) hypotheses at each step. With
                  beam width 5, we track 5 partial transcripts simultaneously, expanding each by one token and
                  keeping the 5 best. This explores a much larger search space than greedy decoding.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Decoding Strategy</th>
                        <th>Beam Width</th>
                        <th>Relative WER</th>
                        <th>Relative Latency</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Greedy</td>
                        <td>1</td>
                        <td>Baseline</td>
                        <td>1x</td>
                        <td>Ultra-low-latency streaming where speed matters more than accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Beam Search</td>
                        <td>5</td>
                        <td>-8% WER</td>
                        <td>3-5x</td>
                        <td>Default for batch transcription. Best accuracy-latency trade-off.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Beam + LM Fusion</td>
                        <td>5</td>
                        <td>-15% WER</td>
                        <td>5-8x</td>
                        <td>Domain-specific transcription (medical, legal) where a tuned LM exists.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Beam + LM + Rescore</td>
                        <td>10</td>
                        <td>-20% WER</td>
                        <td>10-15x</td>
                        <td>Offline batch processing where accuracy is paramount (legal depositions, medical records).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  LM Fusion Strategies
                </h3>
                <p>
                  There are two ways to incorporate an external language model into the decoding process:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shallow Fusion (Runtime Interpolation)',
                      desc: 'At each beam search step, the decoder score is interpolated with the LM score: combined_score = (1 - lambda) * decoder_log_prob + lambda * lm_log_prob. Lambda is typically 0.1-0.3. The LM runs in parallel with the decoder on CPU. Pros: No retraining needed — swap LMs at serving time for different domains. Cons: LM and decoder may disagree, causing search errors. The interpolation weight (lambda) must be tuned per domain.',
                    },
                    {
                      title: 'Deep Fusion (Joint Training)',
                      desc: 'The LM hidden states are concatenated with decoder hidden states and passed through a learned fusion layer. Requires fine-tuning the decoder with the LM attached. Pros: Better integration — the model learns how to weight acoustic vs linguistic evidence. 2-3% lower WER than shallow fusion. Cons: Each domain-specific LM requires retraining the fusion layer. Cannot swap LMs at serving time.',
                    },
                    {
                      title: 'N-best Rescoring (Post-hoc)',
                      desc: 'Beam search with beam width 10-50 produces N-best hypotheses. Each hypothesis is rescored by a large LM (e.g., GPT-2 or a domain-specific LM). The hypothesis with the best combined acoustic + LM score wins. Pros: Can use very large LMs (billions of parameters) since rescoring is not in the real-time loop. Cons: Only works for batch mode (latency of rescoring 50 hypotheses is ~500ms). Cannot correct errors that are not in the N-best list.',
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
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Production Choice</strong>
                    <br />
                    We use <strong>shallow fusion</strong> as the default (swappable LMs per customer domain) and
                    offer <strong>N-best rescoring</strong> as a premium option for batch transcription. Deep fusion
                    is used internally during model training to improve the base decoder's language modeling
                    capability. This gives customers flexibility without requiring per-customer model retraining.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Hot-word Boosting
                </h3>
                <p>
                  Customers often need specific terms recognized correctly: product names ("iPhone 15 Pro Max"),
                  medical terms ("methylprednisolone"), or person names ("Satya Nadella"). Hot-word boosting adds
                  a score bonus to specified terms during beam search. When the decoder is choosing between
                  "methyl prednisolone" and "methyl credits alone," the hot-word boost pushes the correct
                  medical term to the top. Implementation: a prefix trie of hot-words is matched against
                  partial beam hypotheses at each decode step. Matching prefixes receive a configurable boost
                  (typically +2.0 to +5.0 in log space).
                </p>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STREAMING VS BATCH ============ */}
          <section id="streaming-vs-batch">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#9889;</span>
                  Streaming vs Batch Inference
                </h2>
                <p>
                  The system supports two fundamentally different operating modes. Each has different latency
                  requirements, architecture implications, and GPU utilization characteristics. Understanding
                  the differences is critical for system design.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>Batch Mode</th>
                        <th>Streaming Mode</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Input</td>
                        <td>Complete audio file (up to 4 hours)</td>
                        <td>Continuous audio chunks (10ms - 1s each)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency Target</td>
                        <td>&lt;60 seconds for 1 hour of audio (60x real-time)</td>
                        <td>&lt;300ms end-to-end (from speech to text on screen)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Protocol</td>
                        <td>REST: POST file, poll or webhook for result</td>
                        <td>WebSocket: bidirectional continuous stream</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segmentation</td>
                        <td>VAD-based split into 30s segments, process all in parallel</td>
                        <td>Fixed-size chunks (0.5-1s), process sequentially with context carry-over</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Size</td>
                        <td>32 segments per GPU kernel launch</td>
                        <td>1-4 chunks per launch (latency-constrained)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Utilization</td>
                        <td>70-90% (large batches saturate GPU compute)</td>
                        <td>20-40% (small batches, high overhead per launch)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Decoding</td>
                        <td>Beam search (width=5) + LM rescoring</td>
                        <td>Greedy or beam search (width=2) for speed</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>State</td>
                        <td>Stateless: each segment is independent</td>
                        <td>Stateful: KV-cache and audio buffer persist across chunks</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Output</td>
                        <td>Complete transcript with timestamps</td>
                        <td>Partial (unstable) results + final (stable) results</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Batch Mode Architecture
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'File Upload & Segmentation',
                      desc: 'Client uploads audio file to S3 via pre-signed URL. A segmentation worker splits the audio at VAD-detected silence boundaries into 30-second chunks. A 1-hour file becomes ~120 segments. Segment metadata is written to a job queue.',
                    },
                    {
                      title: 'Parallel GPU Processing',
                      desc: 'GPU workers consume segments from the queue. With dynamic batching, 32 segments from different files are batched into a single GPU kernel. 120 segments from a 1-hour file are processed across ~4 GPU batches in ~4 seconds. Total: 60x real-time easily achieved.',
                    },
                    {
                      title: 'Transcript Assembly',
                      desc: 'Individual segment transcripts are merged in timestamp order. Overlap regions (2-3 seconds of audio overlap between consecutive segments) are deduplicated using string matching to handle word splits at segment boundaries. The assembled transcript is stored in PostgreSQL and the client is notified via webhook or polling.',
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
                  Streaming Mode Architecture
                </h3>
                <div className="step-flow">
                  {[
                    {
                      title: 'WebSocket Connection & Session Init',
                      desc: 'Client opens a WebSocket connection with configuration (language, model size, encoding). The session manager assigns the connection to a specific GPU node (sticky routing) and allocates a KV-cache slot in GPU memory (~50MB per stream). The session is now pinned to this GPU until disconnection.',
                    },
                    {
                      title: 'Chunked Audio Processing',
                      desc: 'Client sends audio chunks every 100-500ms. Each chunk is preprocessed (mel spectrogram extraction) on CPU and appended to an audio buffer. When the buffer reaches 0.5-1 second of audio, a partial encoder forward pass runs on the GPU. The encoder uses chunked attention: it attends to the current chunk plus a configurable look-back window (typically 5 seconds of context).',
                    },
                    {
                      title: 'Incremental Decoding with Partial Results',
                      desc: 'The decoder runs after each encoder chunk, generating tokens autoregressively using the KV-cache. Partial (unstable) results are sent to the client immediately — these may change as more audio arrives. When a sentence boundary is detected (via punctuation prediction), the partial result becomes a final (stable) result. The client shows stable results in normal text and unstable results in gray/italic.',
                    },
                    {
                      title: 'Session Cleanup',
                      desc: 'When the client disconnects (or after 30 seconds of silence), the session is closed. KV-cache memory is freed, and the GPU slot becomes available for new streams. Final transcript is persisted to storage if the customer has requested it.',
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
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>The Streaming Latency Budget</strong>
                    <br />
                    Total budget: 300ms. Breakdown: Network round-trip: ~30ms. Audio buffering: ~100ms (we
                    need at least 100ms of audio for a meaningful prediction). CPU preprocessing: ~5ms.
                    GPU encoder: ~30ms (chunked attention on 100ms of audio). GPU decoder: ~50ms (10-15 tokens
                    per chunk). Post-processing: ~10ms. WebSocket send: ~5ms. Total: ~230ms.
                    Headroom: 70ms for variance. This budget is tight but achievable.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ MULTI-LANGUAGE & ACCENT HANDLING ============ */}
          <section id="multilanguage">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#127758;</span>
                  Multi-language and Accent Handling
                </h2>
                <p>
                  Supporting 100+ languages is one of the most complex aspects of ASR system design. Languages
                  differ in phonetic inventory (Mandarin has 4 tones; English has none), writing system
                  (Latin, Cyrillic, Arabic, CJK), and available training data (English has 100,000+ hours;
                  Yoruba has &lt;100 hours).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Single Multilingual Model vs Per-Language Models
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Pros</th>
                        <th>Cons</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single Multilingual Model</td>
                        <td>One model to deploy and maintain. Cross-lingual transfer (knowledge from English improves Yoruba). Handles code-switching natively.</td>
                        <td>"Curse of multilinguality" — adding too many languages degrades performance on each. High-resource languages subsidize low-resource ones.</td>
                        <td>Default choice. Whisper, Google USM, and Meta MMS all use this approach. Best for general-purpose APIs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Per-Language Specialized Models</td>
                        <td>Maximum accuracy per language. No interference between languages. Can optimize model size per language.</td>
                        <td>100+ models to train, deploy, and maintain. No cross-lingual transfer. Cannot handle code-switching. Language detection must be perfect to route correctly.</td>
                        <td>When a specific language needs the absolute best accuracy (e.g., Mandarin for a Chinese-market product). Deploy as override alongside the multilingual model.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  <strong>Our approach:</strong> A single multilingual model as the base (Whisper-style), with
                  optional per-language fine-tuned adapters (LoRA modules) that can be hot-loaded at inference time.
                  This gives us 95% of the accuracy of per-language models with the operational simplicity of
                  a single deployment.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Language Identification
                </h3>
                <p>
                  When the caller does not specify a language, the system must detect it automatically. Whisper
                  handles this elegantly: the first decoder token is a special <code>&lt;|language|&gt;</code> token
                  that identifies the spoken language. The encoder processes the first 30 seconds of audio, and
                  the decoder's first prediction is the language ID. This achieves 98.5% accuracy on language
                  detection across 99 languages.
                </p>
                <p>
                  For streaming mode, we run a lightweight language detection model (a small CNN on the first
                  3 seconds of mel features) to route to the correct language adapter immediately, without
                  waiting for 30 seconds. If the language changes mid-stream (code-switching), the system
                  detects this at the next chunk boundary and switches adapters.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Accent and Dialect Robustness
                </h3>
                <p>
                  Accents are a major source of ASR errors. A model trained primarily on American English
                  may fail on Indian English, Scottish English, or Nigerian English. We address this through:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '&#127911;',
                      title: 'Diverse Training Data',
                      desc: 'Whisper was trained on 680,000 hours of audio from the internet — inherently diverse. We supplement with targeted collection from underrepresented accents. Goal: at least 1,000 hours per major accent group (Indian English, Nigerian English, Singaporean English, etc.).',
                    },
                    {
                      icon: '&#127922;',
                      title: 'Data Augmentation',
                      desc: 'SpecAugment: randomly mask frequency bands and time steps during training. Speed perturbation: +-10% speed variation. Room impulse response simulation: add reverberation from 1000+ real room acoustics. These make the model robust to recording conditions without needing more real data.',
                    },
                    {
                      icon: '&#128295;',
                      title: 'Accent-Specific Adapters',
                      desc: 'LoRA (Low-Rank Adaptation) modules trained on accent-specific data. Only 2-4MB per adapter (vs 3.1GB for the full model). Can be loaded at inference time without restarting the model. A customer requesting Indian English transcription activates the Indian English LoRA adapter.',
                    },
                    {
                      icon: '&#128202;',
                      title: 'Accent-Stratified Evaluation',
                      desc: 'WER is tracked per accent group in our evaluation dashboard. If Indian English WER exceeds 8% (vs 4% for American English), it triggers a data collection and retraining cycle for that accent. We do not accept a single aggregate WER number — it hides disparities.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#128161;</span>
                  <div className="note__content">
                    <strong>Code-Switching: The Hardest Multilingual Problem</strong>
                    <br />
                    Code-switching is when a speaker switches languages mid-sentence: "I need to finish the
                    informe before the meeting manana." Traditional per-language models cannot handle this — they
                    are locked into one language's phonetic and lexical space. The multilingual encoder-decoder
                    handles code-switching because it was trained on naturally occurring multilingual audio from
                    the internet. The decoder's attention mechanism can shift between language-specific representations
                    within a single utterance.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRAINING PIPELINE & DATA AUGMENTATION ============ */}
          <section id="training-pipeline">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">&#128640;</span>
                  Training Pipeline and Data Augmentation
                </h2>
                <p>
                  The quality of an ASR model is determined primarily by its training data and training
                  methodology. Whisper's key insight was that <strong>weak supervision at massive scale</strong>
                  (680,000 hours of noisy internet audio with imperfect transcripts) outperforms strong
                  supervision at small scale (5,000 hours of perfectly annotated audio). This section
                  covers the training infrastructure.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Training Data Sources
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Source</th>
                        <th>Hours</th>
                        <th>Languages</th>
                        <th>Quality</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Internet Audio + Subtitles</td>
                        <td>680,000</td>
                        <td>100+</td>
                        <td>Noisy (auto-generated captions, timing misalignment)</td>
                        <td>Bulk training. Cross-lingual transfer. Robustness to noise.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>LibriSpeech</td>
                        <td>960</td>
                        <td>English</td>
                        <td>High (human-annotated read speech)</td>
                        <td>Baseline evaluation. Fine-tuning for clean audio accuracy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Common Voice</td>
                        <td>19,000</td>
                        <td>100+</td>
                        <td>Medium (crowd-sourced, some errors)</td>
                        <td>Multilingual diversity. Accent coverage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>VoxPopuli</td>
                        <td>400,000</td>
                        <td>23 (EU)</td>
                        <td>Medium (parliamentary proceedings)</td>
                        <td>Formal speech patterns. European language coverage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Production Audio (opt-in)</td>
                        <td>Growing</td>
                        <td>Varies</td>
                        <td>Variable</td>
                        <td>Domain adaptation. Continuous improvement from real-world usage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Data Augmentation Techniques
                </h3>
                <p>
                  Augmentation artificially increases the effective size and diversity of the training set.
                  Each technique addresses a specific robustness weakness:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'SpecAugment (Frequency and Time Masking)',
                      desc: 'Randomly mask 1-2 contiguous frequency bands (width: 0-27 mel bins) and 1-2 time segments (width: 0-100 frames) in the mel spectrogram. Forces the model to be robust to missing acoustic information — similar to how a human can understand speech even with background noise masking certain frequencies. Published by Google in 2019, it reduces WER by 10-20% with zero additional data.',
                    },
                    {
                      title: 'Speed Perturbation',
                      desc: 'Resample audio at 0.9x, 1.0x, and 1.1x speed. Effectively triples the dataset. Makes the model robust to fast and slow speakers. A person speaking at 180 words/minute sounds very different from someone at 120 words/minute — the formant frequencies shift, the prosody changes. Without speed perturbation, the model overfits to the average speaking rate in the training set.',
                    },
                    {
                      title: 'Room Impulse Response (RIR) Simulation',
                      desc: 'Convolve clean audio with impulse responses recorded from real rooms (offices, cars, conference rooms, outdoors). This simulates reverberation — the way sound bounces off walls and arrives at the microphone with delays. The model learns to separate the direct speech signal from echoes. We use a library of 5,000+ RIRs from the OpenSLR collection.',
                    },
                    {
                      title: 'Additive Noise Injection',
                      desc: 'Mix speech audio with noise samples at various signal-to-noise ratios (SNR: 0dB to 30dB). Noise types: cafe babble, street traffic, keyboard clicks, air conditioning, music. At 0dB SNR, the noise is as loud as the speech — extremely challenging. Training at low SNR makes the model robust to noisy environments (factory floors, busy streets).',
                    },
                    {
                      title: 'Codec Simulation',
                      desc: 'Encode audio through telephone codecs (G.711, AMR-NB at 8kHz) and VoIP codecs (Opus at various bitrates). Phone calls use aggressive compression that destroys high-frequency information. Without codec augmentation, a model trained on clean 16kHz audio degrades by 30-50% on phone call audio. With it, degradation is under 10%.',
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
                  Training Infrastructure
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Configuration</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hardware</td>
                        <td>256 x NVIDIA A100 (80GB), 8 per node</td>
                        <td>680K hours at batch size 256 requires ~2-3 weeks of training. Fewer GPUs = months. More GPUs hit diminishing returns from communication overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Distributed Strategy</td>
                        <td>Data-parallel with gradient accumulation</td>
                        <td>Model fits on a single GPU (3.1GB). Data parallelism splits the 680K hours across GPUs. Each GPU processes different audio samples, gradients are averaged via AllReduce.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Framework</td>
                        <td><TechTooltip techId="pytorch">PyTorch</TechTooltip> + DeepSpeed ZeRO</td>
                        <td>PyTorch for flexibility in custom attention implementations. DeepSpeed optimizes memory (optimizer states sharded across GPUs) and communication (gradient compression).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Data Loading</td>
                        <td>WebDataset (tar-based sharded dataset)</td>
                        <td>680K hours of audio cannot fit in memory. WebDataset streams shards from S3 at training time. Each shard is a tar file containing ~100 audio-transcript pairs, shuffled within and across shards.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Learning Rate</td>
                        <td>Cosine schedule, peak 1e-4, warmup 2000 steps</td>
                        <td>Warmup prevents gradient explosion in early training. Cosine decay with restarts helps escape local minima in the loss landscape.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Evaluation</td>
                        <td>WER on 15 benchmark datasets every 5000 steps</td>
                        <td>Multi-dataset evaluation catches regressions on specific languages or domains. A single aggregate metric hides problems.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#9989;</span>
                  <div className="note__content">
                    <strong>Continuous Training Loop</strong>
                    <br />
                    Training is not a one-time event. We run a continuous improvement loop: (1) Serve the model in
                    production. (2) Collect anonymized, opt-in audio with transcripts corrected by users. (3) Add
                    corrected data to the training set. (4) Retrain or fine-tune the model. (5) A/B test the new
                    model against the current one. (6) Promote if WER improves by statistically significant margin
                    (p &lt; 0.01). (7) Repeat. This loop typically yields 0.5-1% WER improvement per quarter.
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
                  <span className="content-section__title-icon">&#128268;</span>
                  API Design
                </h2>
                <p>
                  The API is the contract between the ASR system and its consumers. We provide two primary
                  interfaces: a REST API for batch transcription and a WebSocket API for real-time streaming.
                  Both are versioned (<code>/v1/</code>) and authenticated via API keys.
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
                        <td><code>/v1/audio/transcriptions</code></td>
                        <td>Batch transcribe an audio file</td>
                        <td>Accepts multipart upload or S3 URI. Returns job ID for polling. Async design prevents HTTP timeout on long files.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/audio/transcriptions/:id</code></td>
                        <td>Get transcription result</td>
                        <td>Returns status (queued/processing/completed/failed) and transcript when ready. Supports webhook callback as alternative to polling.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#8b5cf6' }}>WS</code></td>
                        <td><code>/v1/audio/stream</code></td>
                        <td>Real-time streaming transcription</td>
                        <td>WebSocket upgrade. Client sends binary audio frames, server sends JSON transcript events. Bidirectional full-duplex.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/v1/audio/translations</code></td>
                        <td>Transcribe and translate to English</td>
                        <td>Same as transcription but the decoder generates English tokens regardless of input language. Leverages Whisper's translation capability.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/v1/models</code></td>
                        <td>List available models</td>
                        <td>Returns model names, sizes, supported languages, and pricing. Lets clients choose speed vs accuracy trade-off.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Batch Transcription Request and Response
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Request</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`POST /v1/audio/transcriptions
Content-Type: multipart/form-data
Authorization: Bearer sk-...

{
  "file": "<binary audio data>",
  "model": "whisper-large-v3",
  "language": "en",           // optional, auto-detect if omitted
  "response_format": "verbose_json",
  "temperature": 0.0,
  "timestamp_granularities": ["word", "segment"],
  "hotwords": ["Kubernetes", "PostgreSQL", "gRPC"],
  "webhook_url": "https://myapp.com/webhooks/transcription"
}`}</pre>
                  </div>
                </div>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Response</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "id": "txn_abc123",
  "status": "completed",
  "model": "whisper-large-v3",
  "language": "en",
  "language_confidence": 0.99,
  "duration_seconds": 185.4,
  "text": "Welcome to the system design interview...",
  "segments": [
    {
      "id": 0,
      "start": 0.0,
      "end": 4.82,
      "text": "Welcome to the system design interview.",
      "confidence": 0.97,
      "words": [
        { "word": "Welcome", "start": 0.0, "end": 0.52, "confidence": 0.99 },
        { "word": "to", "start": 0.52, "end": 0.68, "confidence": 0.98 },
        { "word": "the", "start": 0.68, "end": 0.82, "confidence": 0.97 },
        { "word": "system", "start": 0.82, "end": 1.24, "confidence": 0.96 },
        { "word": "design", "start": 1.24, "end": 1.72, "confidence": 0.98 },
        { "word": "interview.", "start": 1.72, "end": 2.40, "confidence": 0.95 }
      ]
    }
  ],
  "usage": {
    "audio_seconds": 185.4,
    "estimated_cost_usd": 0.011
  }
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  WebSocket Streaming Protocol
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">WebSocket Message Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`// 1. Client opens connection with config
ws://api.asr.example.com/v1/audio/stream
  ?model=whisper-large-v3
  &language=en
  &encoding=pcm_s16le
  &sample_rate=16000

// 2. Client sends binary audio frames (every 100ms)
[binary: 3200 bytes of PCM audio]

// 3. Server sends partial results
{
  "type": "partial",
  "text": "welcome to the sys",
  "is_final": false
}

// 4. Server sends final result for a segment
{
  "type": "final",
  "text": "Welcome to the system design interview.",
  "start": 0.0,
  "end": 2.40,
  "confidence": 0.97,
  "words": [...]
}

// 5. Client sends stop signal
{ "type": "stop" }

// 6. Server sends session summary and closes
{
  "type": "session_end",
  "total_duration": 185.4,
  "total_segments": 42
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#129504;</span>
                  <div className="note__content">
                    <strong>Why Partial + Final Results (Not Just Final)?</strong>
                    <br />
                    Users expect to see text appearing as they speak (like Google's live captioning). Partial
                    results show the text being formed in real-time, giving immediate visual feedback. They may
                    change as more context arrives ("I scream" might become "ice cream" once the model hears
                    more). Final results are committed and will never change. This two-tier result system is
                    used by every major ASR API (Google, AWS, Azure) because it provides the best user experience
                    for live transcription scenarios.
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
                  <span className="content-section__title-icon">&#128200;</span>
                  Scaling Strategies
                </h2>
                <p>
                  Each scaling strategy addresses a specific bottleneck identified from our capacity
                  estimation. ASR scaling is uniquely challenging because the primary resource (GPUs)
                  is expensive, slow to provision, and has fundamentally different scaling characteristics
                  than CPU-based web services.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '&#9889;',
                      title: 'Dynamic Batching',
                      desc: 'The single most important optimization. A GPU kernel launch has fixed overhead (~1ms). Processing 1 audio segment costs ~50ms. Processing 32 segments in a batch costs ~55ms. Batching turns 32 x 50ms = 1,600ms of serial work into 55ms of parallel work — a 29x throughput improvement. The dynamic batcher collects requests for up to 10ms, forms the largest possible batch (up to 32), and dispatches to the GPU. This raises utilization from 5% to 70%+.',
                    },
                    {
                      icon: '&#128187;',
                      title: 'GPU Fleet Auto-Scaling',
                      desc: <>The GPU fleet scales based on <TechTooltip techId="kafka">Kafka</TechTooltip> queue depth and active stream count, not CPU utilization (which is misleading for GPU workloads). Scale-up trigger: queue depth &gt; 1000 messages or stream count &gt; 80% of capacity. Scale-down trigger: queue depth = 0 for 10 minutes. Pre-warmed instances (model loaded in GPU memory) are maintained in a warm pool to avoid 30-60s cold start. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> KEDA handles the auto-scaling policy.</>,
                    },
                    {
                      icon: '&#128640;',
                      title: 'Model Optimization (TensorRT)',
                      desc: 'The PyTorch model is compiled to NVIDIA TensorRT for serving. TensorRT applies operator fusion (combine MatMul + Bias + LayerNorm into a single kernel), precision reduction (FP16 or INT8 quantization), and memory planning (minimize GPU memory fragmentation). Result: 2-3x throughput improvement and 40% latency reduction vs raw PyTorch. INT8 quantization adds 0.2% WER degradation but doubles throughput — an acceptable trade-off for most use cases.',
                    },
                    {
                      icon: '&#127760;',
                      title: 'Multi-Region Deployment',
                      desc: 'GPU clusters in US-East, EU-West, AP-Southeast. Audio streams route to the nearest region via GeoDNS. Each region runs independent inference clusters (no cross-region inference traffic). Model weights sync from a central model registry. Why 3 regions? US covers Americas, EU covers Europe and Africa, AP covers Asia-Pacific. These 3 regions put 95%+ of users within 50ms network latency of a cluster.',
                    },
                    {
                      icon: '&#128230;',
                      title: 'Tiered Model Serving',
                      desc: 'Not all requests need the 1.55B parameter model. We serve 3 tiers: Tiny (39M) for keyword detection and simple commands, Small (244M) for conversational transcription, Large (1.55B) for maximum accuracy. Each tier runs on different GPU classes: Tiny fits on T4 ($0.50/hr), Small on A10 ($1.00/hr), Large needs A100 ($2.50/hr). Smart routing sends simple requests to cheaper tiers.',
                    },
                    {
                      icon: '&#128202;',
                      title: 'Observability-Driven Scaling',
                      desc: <><TechTooltip techId="prometheus">Prometheus</TechTooltip> + <TechTooltip techId="grafana">Grafana</TechTooltip> track GPU utilization, inference latency P50/P95/P99, queue depth, WER on live traffic, and cost-per-audio-hour. Alerts fire on: GPU utilization &lt;30% (overspending), P99 latency &gt;500ms (SLA violation), WER drift &gt;0.5% (model degradation). These metrics drive both reactive scaling (auto-scale) and proactive capacity planning (quarterly GPU procurement).</>,
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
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
                  <span className="content-section__title-icon">&#128293;</span>
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer doesn't just design a system — they anticipate where it will break.
                  Here are the most likely bottlenecks in our ASR system and how we address each one.
                  Interviewers often ask: "What would fail first if traffic doubled?"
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
                        <td>Too many concurrent streaming sessions on a single GPU. Each KV-cache consumes ~50MB. 80GB / 50MB = 1,600 max sessions, but model weights take 3.1GB, reducing to ~1,500.</td>
                        <td>Session admission control: reject new connections when GPU memory &gt;90%. Auto-scale adds new GPU nodes. Graceful session migration during scale-down.</td>
                        <td>CUDA out-of-memory error crashes the inference process. All active streams on that GPU are dropped simultaneously.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag</td>
                        <td>GPU inference cannot keep up with preprocessing throughput during traffic spikes. Preprocessed features queue up faster than GPUs can consume them.</td>
                        <td>Monitor consumer lag in <TechTooltip techId="prometheus">Prometheus</TechTooltip>. Auto-scale GPU consumers based on lag metric. Kafka retains messages for 1 hour — no data loss. Priority queue: streaming requests get higher priority than batch.</td>
                        <td>Batch transcription latency degrades from seconds to minutes. Streaming is unaffected (separate pipeline).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hot GPU Nodes</td>
                        <td>Sticky routing for streaming means some GPU nodes accumulate more long-running sessions. A node with 50 active 1-hour streams is fully loaded while new nodes sit idle.</td>
                        <td>Weighted load balancing: new connections route to nodes with the most free GPU memory (reported via heartbeat). Background rebalancer can migrate sessions during natural pauses (sentence boundaries).</td>
                        <td>New streaming connections are rejected because all routed-to GPU nodes are full, even though aggregate cluster utilization is only 60%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket Connection Limits</td>
                        <td>500K concurrent WebSocket connections. Each connection holds a TCP socket, memory for audio buffers, and session metadata. A single server handles ~50K connections.</td>
                        <td>10+ WebSocket gateway servers behind a load balancer. Connection draining during deployments. Health checks with automatic reconnection. Client-side exponential backoff on disconnect.</td>
                        <td>Connection refused errors. Clients cannot start new streaming sessions during peak hours.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Loading Cold Start</td>
                        <td>Loading a 3.1GB model from S3 to GPU memory takes 10-30 seconds. During auto-scale events, new GPU nodes are not ready to serve immediately.</td>
                        <td>Warm pool of pre-loaded GPU instances. Model weights cached on NVMe SSD (load from SSD: 2s vs S3: 15s). Predictive scaling based on historical traffic patterns (Monday 9 AM spike).</td>
                        <td>During traffic spikes, new GPU nodes take 30 seconds to become ready. Queue depth spikes, latency degrades for 30 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Segment Boundary Artifacts</td>
                        <td>When long audio is split into 30-second segments for parallel processing, words at segment boundaries may be cut mid-word, causing errors.</td>
                        <td>Overlapping segments: each segment includes 2 seconds from the previous segment. Transcript merging deduplicates the overlap using sequence alignment. VAD-based splitting at silence boundaries minimizes mid-word cuts.</td>
                        <td>Words at segment boundaries are garbled or duplicated. "infrastructure" becomes "infrastruc" at end of segment 1 and "ture" at start of segment 2.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">&#127919;</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU memory management and dynamic batching demonstrates that you have
                    built real ML serving systems. Say: "The biggest operational risk in this design is GPU memory
                    exhaustion from streaming sessions. Here's how I would implement admission control..." This
                    instantly signals senior-level thinking.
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
                  <span className="content-section__title-icon">&#9878;&#65039;</span>
                  Trade-offs and Key Decisions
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Encoder-decoder over CTC</td>
                        <td>3-8% lower WER, built-in language model, handles punctuation natively</td>
                        <td>Higher latency (autoregressive decoding), more complex streaming implementation</td>
                        <td>Accuracy is the #1 customer requirement. CTC "lite" model offered as option for latency-sensitive cases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Single multilingual model</td>
                        <td>One deployment, cross-lingual transfer, code-switching support</td>
                        <td>2-3% higher WER on high-resource languages vs dedicated models</td>
                        <td>Operational simplicity (1 model vs 100+). LoRA adapters close the accuracy gap to &lt;1% for key languages.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FP16 inference</td>
                        <td>2x throughput, 50% GPU memory, negligible accuracy impact (&lt;0.1% WER)</td>
                        <td>Rare numerical instability in edge cases (extremely long sequences)</td>
                        <td>The 2x throughput saves $300K/day in GPU costs. 0.1% WER impact is within measurement noise.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>30-second context window</td>
                        <td>Bounded memory, predictable latency, enables parallel processing of long files</td>
                        <td>Cannot use context beyond 30 seconds. Long-range references ("as I mentioned earlier") are lost.</td>
                        <td>99% of linguistic context needed for transcription is within 30 seconds. The 1% of cases (cross-sentence references) are better handled by a downstream NLP system, not the acoustic model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Greedy decoding for streaming</td>
                        <td>50% lower latency than beam search. Simpler implementation.</td>
                        <td>5-8% higher WER than beam search with LM fusion</td>
                        <td>In streaming mode, users tolerate small errors because they see text forming in real-time and their brain auto-corrects. In batch mode, we use beam search for best accuracy.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate CPU/GPU tiers</td>
                        <td>10x cost savings on preprocessing, independent scaling</td>
                        <td>Network hop between tiers adds 1-3ms latency. More complex deployment.</td>
                        <td>GPU costs dominate the budget at $600K/day. Running preprocessing on GPUs would waste 30% of that — $180K/day. The 2ms latency addition is negligible within the 300ms budget.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Weak supervision training</td>
                        <td>680K hours of training data (vs 5K hours of human-annotated data)</td>
                        <td>Noisy labels: ~10% of training transcripts contain errors</td>
                        <td>Scale wins. A model trained on 680K hours with noisy labels achieves 4.2% WER. A model trained on 5K hours with perfect labels achieves 6.5% WER. The volume of data overcomes the noise in individual samples.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">&#9888;&#65039;</span>
                  <div className="note__content">
                    <strong>Cost-Accuracy-Latency Triangle</strong>
                    <br />
                    ASR system design forces a three-way trade-off. You can optimize for any two, but not all three:
                    <br /><br />
                    <strong>High accuracy + low latency</strong> = expensive (large model on many GPUs with small batches).
                    <br />
                    <strong>High accuracy + low cost</strong> = high latency (large model with big batches, queued processing).
                    <br />
                    <strong>Low latency + low cost</strong> = lower accuracy (small model on cheap GPUs).
                    <br /><br />
                    Our tiered model serving strategy addresses this by letting customers choose their position
                    on this triangle. The API's <code>model</code> parameter is effectively a knob for navigating
                    this trade-off space.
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
                  <span className="content-section__title-icon">&#128218;</span>
                  References and Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>"Robust Speech Recognition via Large-Scale Weak Supervision" — Radford et al., OpenAI (2022). The Whisper paper.</li>
                  <li><span>2.</span>"Attention Is All You Need" — Vaswani et al., Google (2017). The Transformer architecture that underpins all modern ASR.</li>
                  <li><span>3.</span>"SpecAugment: A Simple Data Augmentation Method for ASR" — Park et al., Google (2019). The augmentation technique used universally.</li>
                  <li><span>4.</span>"Connectionist Temporal Classification" — Graves et al. (2006). The CTC loss function for sequence-to-sequence alignment.</li>
                  <li><span>5.</span>"Scaling Speech Technology to 1,000+ Languages" — Meta MMS (2023). Massively multilingual ASR scaling strategies.</li>
                  <li><span>6.</span>"Google USM: Scaling Automatic Speech Recognition Beyond 100 Languages" — Google (2023). Universal Speech Model architecture.</li>
                  <li><span>7.</span>"Efficient Inference on GPU with TensorRT" — NVIDIA Developer Documentation. Model optimization for production serving.</li>
                  <li><span>8.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) — Chapters on stream processing and distributed systems.</li>
                  <li><span>9.</span>"Deep Speech 2: End-to-End Speech Recognition in English and Mandarin" — Amodei et al., Baidu (2015). Pioneering large-scale ASR.</li>
                  <li><span>10.</span>"Conformer: Convolution-augmented Transformer for Speech Recognition" — Gulati et al., Google (2020). Alternative encoder architecture.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'pytorch', name: 'PyTorch', icon: '&#128293;' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '&#129504;' },
                    { id: 'kafka', name: 'Kafka', icon: '&#128232;' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '&#9781;&#65039;' },
                    { id: 'redis', name: 'Redis', icon: '&#9889;' },
                    { id: 's3', name: 'AWS S3', icon: '&#129683;' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '&#128024;' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '&#128269;' },
                    { id: 'prometheus', name: 'Prometheus', icon: '&#128202;' },
                    { id: 'grafana', name: 'Grafana', icon: '&#128200;' },
                    { id: 'nginx', name: 'NGINX', icon: '&#9878;&#65039;' },
                    { id: 'grpc', name: 'gRPC', icon: '&#128268;' },
                  ].map((tech) => (
                    <Link
                      to={`/tech/${tech.id}`}
                      key={tech.id}
                      className="card"
                      style={{ padding: 16, textDecoration: 'none' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '1.3rem' }} dangerouslySetInnerHTML={{ __html: tech.icon }} />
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

export default SpeechRecognitionSystem;
