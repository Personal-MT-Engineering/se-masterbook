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
  { id: 'ingestion', label: 'Video Ingestion & Preprocessing' },
  { id: 'scene-detection', label: 'Scene Detection & Shot Boundary' },
  { id: 'object-detection', label: 'Object Detection & Tracking' },
  { id: 'captioning', label: 'Video Captioning & Description' },
  { id: 'semantic-search', label: 'Semantic Search & Indexing' },
  { id: 'processing-arch', label: 'Real-Time vs Batch Processing' },
  { id: 'api', label: 'API Design' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function VideoUnderstandingPlatform() {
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
            <h1 className="problem-detail__title">Design a Video Understanding Platform</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 YouTube, Netflix, TikTok, Meta, Amazon</span>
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
                    <span className="summary-box__item-value">Design a platform that ingests video, extracts semantic understanding (scenes, objects, captions), and enables search</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">500M+ videos ingested daily, 10B+ frames processed, sub-second search over petabytes of video features</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU-intensive inference at scale, real-time vs batch tradeoffs, vector search over billions of embeddings</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">GPU clusters, PyTorch/TensorFlow, Kafka, S3, Elasticsearch, Spark, Redis, Vector DB</span>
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
                  A Video Understanding Platform is an AI-powered system that automatically analyzes video content
                  to extract meaningful information: what scenes are shown, what objects appear and how they move,
                  what actions are being performed, and what the video is about in natural language. Companies like
                  YouTube, Netflix, TikTok, Meta, and Amazon rely on these platforms for content moderation,
                  recommendation, search, accessibility (auto-captions), and advertising.
                </p>
                <p>
                  At YouTube scale, over <strong>500 hours of video are uploaded every minute</strong>, which
                  translates to roughly <strong>720,000 hours of new content per day</strong>. Each hour of video
                  at 30fps contains <strong>108,000 frames</strong>. Processing all of this requires a system
                  that orchestrates thousands of GPU nodes, manages petabytes of intermediate features, and serves
                  search queries with sub-second latency over billions of indexed video segments.
                </p>
                <p>
                  This is not a traditional CRUD application. It is a <strong>large-scale ML inference
                  pipeline</strong> married to a <strong>distributed data platform</strong>. The architecture
                  must handle the tension between compute-intensive model inference and the need for low-latency
                  serving. This makes it one of the most challenging system design problems at top tech companies.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem tests your understanding of ML systems at scale, not just web architecture.
                    Interviewers expect you to discuss model inference costs, GPU utilization, feature storage
                    strategies, and the tradeoffs between real-time and batch processing. If you only draw
                    boxes and arrows without discussing compute costs, you will miss the core challenge.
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
                  A video understanding platform is fundamentally different from a typical web service.
                  Instead of optimizing for request-response latency, we are optimizing for <strong>throughput
                  of compute-heavy ML inference</strong> while also enabling low-latency search. Let us
                  derive the architecture from first principles.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the product context and identify the fundamental operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest path:</strong> Raw video arrives, gets transcoded and stored.</li>
                  <li><strong>Analysis path:</strong> Frames are extracted, fed through ML models (scene detection, object detection, captioning), and features are stored.</li>
                  <li><strong>Serve path:</strong> Users query for videos by semantic meaning ("find all videos showing a red car on a highway") and get ranked results.</li>
                </ul>
                <p>
                  The critical observation is the <strong>massive compute asymmetry</strong>. Ingesting a
                  1-minute video takes seconds. Analyzing it through multiple ML models takes 5-30 minutes
                  on GPU hardware. Serving a search query should take under 200ms. These three paths have
                  wildly different latency profiles and scaling requirements, which forces us toward a
                  decoupled, pipeline-based architecture.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer Perspective</strong>
                    When you identify the compute asymmetry upfront, the interviewer knows you understand
                    the core challenge. Most candidates jump straight to "use a GPU cluster" without
                    explaining why the system cannot be a simple request-response service.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Rank each sub-problem by difficulty to know where to invest design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>ML Inference at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Running object detection on 10B+ frames/day requires thousands of GPUs. GPU scheduling, memory management, and model versioning are non-trivial. A single A100 GPU processes roughly 200 frames/second for object detection - we need 50,000+ GPU-seconds per day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Search at Billion Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each video segment produces a 768-dimensional embedding vector. With billions of segments, searching by semantic similarity requires approximate nearest neighbor (ANN) algorithms across a distributed vector index.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Storage and Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Each frame generates multiple feature vectors (scene, object, text). At 10B frames/day and 4KB per feature set, that is 40TB/day of features alone. Must support fast random access for serving and sequential access for reprocessing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pipeline Orchestration</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Multiple ML models must run in a specific DAG (directed acyclic graph) with dependencies. If scene detection fails, captioning cannot proceed. Must handle retries, dead-letter queues, and partial failures gracefully.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Transcoding</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Well-understood problem (FFmpeg-based), but scale is the challenge: 500M videos/day in diverse formats (MP4, MOV, WebM, AVI) at resolutions from 360p to 8K.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video Upload and Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Solved pattern: chunked upload to object storage. The raw video storage is straightforward with S3-compatible systems.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The hardest problems are ML inference throughput and vector
                  search. These should consume 70% of our design discussion. Video storage and transcoding
                  are well-understood and should be covered briefly.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. Let us calculate what the system needs to handle:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>500M videos/day at avg 2 min each = 1B minutes of video/day</strong> - At 24fps
                    keyframe extraction (1 frame/second), that is 60B frames/day for analysis. Even with
                    sampling at 1fps, we process 60B frames. This requires a massive GPU fleet.
                  </li>
                  <li>
                    <strong>60B frames x 4KB features = 240TB/day of feature data</strong> - No single
                    database handles this write throughput. We need distributed storage with append-only
                    semantics optimized for both sequential writes and random reads.
                  </li>
                  <li>
                    <strong>Billion-scale vector index for search</strong> - A brute-force cosine
                    similarity search over 10B vectors at 768 dimensions would take hours. We need ANN
                    indexes (HNSW, IVF) that trade recall for speed, achieving sub-100ms queries.
                  </li>
                  <li>
                    <strong>GPU cost: 10,000+ A100 GPUs at $2/hr each = $480K/day</strong> - GPU utilization
                    must be maximized. Idle GPUs at this scale burn millions per month. This forces us toward
                    batch processing and careful scheduling.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Cost-Driven Architecture</strong>
                    Unlike most system design problems where the primary constraint is latency or availability,
                    video understanding is fundamentally <strong>cost-constrained</strong>. GPU compute is
                    expensive. Every architectural decision must optimize for GPU utilization: batch inference
                    over single-item, shared feature stores to avoid recomputation, and intelligent frame
                    sampling to reduce unnecessary work.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  The compute asymmetry and cost constraints point toward a specific architecture:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request-Response Microservices</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>ML inference takes minutes, not milliseconds. Holding HTTP connections open for 5+ minutes while a model processes a video would exhaust connection pools and violate every timeout setting. Synchronous processing is not viable for the analysis path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Event-Driven Pipeline</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each stage (transcoding, frame extraction, scene detection, object detection, captioning, indexing) publishes events to a message bus. Downstream stages consume asynchronously. This decouples slow GPU inference from fast ingestion, allows independent scaling per stage, and provides natural backpressure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda Architecture (Batch + Stream)</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Batch processing handles the bulk of video analysis (cost-efficient GPU utilization). Stream processing handles urgent content (live streams, trending videos) with lower latency. The hybrid approach optimizes for both cost and freshness.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Conclusion:</strong> We use an <strong>event-driven pipeline with a Lambda-style
                  dual processing path</strong>. The batch path maximizes GPU utilization for cost efficiency.
                  The stream path provides low-latency analysis for time-sensitive content. Both paths write
                  to the same feature store and search index.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 5: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The design process from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Draw the pipeline stages, data stores, and communication patterns. Identify the GPU cluster, feature store, vector DB, and serving layer as distinct subsystems.',
                    },
                    {
                      title: 'Deep-Dive Each Pipeline Stage',
                      desc: 'For each ML model (scene detection, object detection, captioning), specify the model architecture, input/output format, inference time, and scaling strategy.',
                    },
                    {
                      title: 'Feature Store and Vector DB Design',
                      desc: 'Define how features are stored, indexed, and queried. This is the bridge between the analysis pipeline and the serving layer.',
                    },
                    {
                      title: 'API Design for Search and Query',
                      desc: 'Define the contract for semantic search, content-based retrieval, and metadata queries. Include pagination, filtering, and ranking.',
                    },
                    {
                      title: 'Validate with Cost and Throughput Math',
                      desc: 'Calculate GPU hours, storage costs, and query throughput. Ensure the design is financially viable at the target scale. A design that works technically but costs $10M/day is not a valid design.',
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
                    Many candidates describe the ML models in detail (transformer architecture, attention
                    heads, loss functions) but fail to discuss how to operate them at scale. The interviewer
                    cares less about model internals and more about: How do you deploy 10,000 model replicas?
                    How do you handle model version rollouts? How do you monitor inference quality drift?
                    This is a systems problem, not a modeling problem.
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
                  <strong> Requirements gathering shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Ingest video in multiple formats (MP4, MOV, WebM, AVI) at resolutions from 360p to 8K</li>
                      <li>Detect scene boundaries and classify scene types (indoor, outdoor, action, dialogue)</li>
                      <li>Detect, classify, and track objects across frames (people, vehicles, animals, text)</li>
                      <li>Generate natural language captions and descriptions for video segments</li>
                      <li>Extract and index audio transcripts synchronized with video timeline</li>
                      <li>Enable semantic search: query by natural language, return relevant video segments</li>
                      <li>Support content-based similarity search: find videos similar to a given video</li>
                      <li>Provide a REST API for submitting videos and querying results</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Process 500M+ videos per day (batch path: 95%, stream path: 5%)</li>
                      <li>Batch analysis completes within 2 hours of upload</li>
                      <li>Real-time stream analysis completes within 30 seconds of upload</li>
                      <li>Search query latency under 200ms at p99</li>
                      <li>GPU utilization above 85% to control costs</li>
                      <li>99.9% availability for the search/serving layer</li>
                      <li>Support model version rollouts with zero downtime</li>
                      <li>Feature store must handle 240TB/day write throughput</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Batch analysis within 2 hours"</strong> - This means we do not need real-time
                    inference for most videos. We can batch frames into large GPU jobs, maximizing utilization.
                    If the requirement were "under 10 seconds," we would need always-on GPU instances
                    (expensive) rather than batch schedulers.
                    <br /><br />
                    <strong>"GPU utilization above 85%"</strong> - This forces us toward dynamic batching,
                    where we accumulate frames from multiple videos into a single GPU batch. Running one
                    frame at a time through a model wastes 90% of GPU memory bandwidth. Batching 32-64
                    frames per inference call is essential.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the video analysis pipeline, feature storage, and semantic
                    search. We will not cover video playback/streaming (a separate CDN problem), user
                    authentication, or billing. We will note where these systems integrate.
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
                  Back-of-the-envelope calculations are critical for this problem because <strong>GPU
                  compute cost dominates the budget</strong>. Every number below directly affects the
                  fleet size, storage tier, and architecture decisions.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">500M</div>
                    <div className="estimation-card__label">Videos/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">60B</div>
                    <div className="estimation-card__label">Frames/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">240TB</div>
                    <div className="estimation-card__label">Features/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10K+</div>
                    <div className="estimation-card__label">GPUs Required</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frames to Process</td>
                        <td>500M videos x 2min avg x 1fps sampling</td>
                        <td><code>60B frames/day</code></td>
                        <td>At 200 frames/sec per A100 GPU for object detection, we need ~3,500 GPU-hours just for one model. Multiple models multiply this.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Full Frame Rate (Raw)</td>
                        <td>500M videos x 2min x 30fps average</td>
                        <td><code>1.8T frames/day</code></td>
                        <td>Processing every frame at 24-60fps is infeasible. Keyframe sampling at 1fps reduces work by 30-60x while retaining 95% of semantic information.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Object Detection GPU-Hours</td>
                        <td>60B frames / 200 fps per GPU / 3600</td>
                        <td><code>~83,000 GPU-hrs/day</code></td>
                        <td>At $2/hr per A100, object detection alone costs $166K/day. This is why batching and sampling are non-negotiable.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scene Detection Throughput</td>
                        <td>60B frames / 500 fps per GPU / 3600</td>
                        <td><code>~33,000 GPU-hrs/day</code></td>
                        <td>Scene detection models are lighter (CNN-based). Higher throughput per GPU reduces costs vs object detection.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Captioning GPU-Hours</td>
                        <td>500M videos x 10 segments avg / 50 captions/sec per GPU / 3600</td>
                        <td><code>~28,000 GPU-hrs/day</code></td>
                        <td>Captioning uses transformer models (BLIP-2, etc.) at ~50 captions/sec. Runs on video segments, not individual frames.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Total GPU Fleet</td>
                        <td>(83K + 33K + 28K) GPU-hrs / 24hrs x 1.2 headroom</td>
                        <td><code>~7,200 A100 GPUs</code></td>
                        <td>At $2/hr, total daily GPU cost is approximately $345K. Annual cost: ~$126M. This drives every optimization decision.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Storage Daily</td>
                        <td>60B frames x 4KB per feature set</td>
                        <td><code>~240 TB/day</code></td>
                        <td>Must use columnar storage with compression. Parquet on S3 achieves 3-5x compression, reducing to ~60TB/day actual.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Index Size</td>
                        <td>5B video segments x 768 dims x 4 bytes</td>
                        <td><code>~15 TB vectors</code></td>
                        <td>HNSW index with overhead is ~3x raw size = 45TB. Must shard across 100+ nodes with 512GB RAM each.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Raw Video Storage</td>
                        <td>500M videos x 50MB avg</td>
                        <td><code>~25 PB/day</code></td>
                        <td>Raw video is stored in S3 with lifecycle policies. Move to Glacier after 30 days. Only features are kept hot.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: Frame Sampling is the Single Most Important Optimization</strong>
                    Processing every frame at 30fps vs 1fps is a 30x cost difference: $10.35M/day vs
                    $345K/day. The semantic content of a video changes slowly - consecutive frames at 30fps
                    are nearly identical. Sampling at 1fps (or even 0.5fps for static scenes) retains
                    virtually all semantic information while cutting GPU costs by 30-60x. Adaptive sampling
                    (higher rate during scene transitions, lower during static shots) further optimizes.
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
                  Every component in this architecture exists because a specific constraint demands it.
                  Let us trace the logical chain from problem to solution.
                </p>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Why an Event-Driven Pipeline (not Request-Response)?',
                      desc: 'Constraint: ML inference takes minutes, not milliseconds. A synchronous API call that waits for object detection to finish would timeout (most HTTP clients timeout at 30s). An event-driven pipeline lets the upload API return immediately (202 Accepted), while Kafka events trigger each analysis stage asynchronously. This decouples fast ingestion from slow analysis.',
                    },
                    {
                      title: 'Why Kafka as the Backbone?',
                      desc: 'Constraint: Multiple stages (transcoding, frame extraction, scene detection, object detection, captioning, indexing) must execute in a specific DAG with reliable delivery. Kafka provides exactly-once semantics, consumer group scaling, and event replay. If the captioning service crashes, the events remain in Kafka and are reprocessed. No data is lost. RabbitMQ or SQS could work, but Kafka\'s log-based architecture makes event replay trivial for reprocessing when models are updated.',
                    },
                    {
                      title: 'Why a GPU Cluster Manager (Kubernetes + Custom Scheduler)?',
                      desc: 'Constraint: 7,200 A100 GPUs must maintain 85%+ utilization. Standard Kubernetes scheduling does not understand GPU memory fragmentation, model loading overhead, or batch-size optimization. A custom scheduler bins inference requests to maximize batch sizes (32-64 frames per forward pass), co-locates related model versions on the same node to share GPU memory, and preempts low-priority jobs when urgent content arrives.',
                    },
                    {
                      title: 'Why a Feature Store (not just a Database)?',
                      desc: 'Constraint: Features are written by the batch pipeline (sequential, high throughput) and read by the serving layer (random access, low latency). No single storage system optimizes for both. A feature store provides a write-optimized layer (Parquet files on S3 via Spark) and a read-optimized layer (Redis or Cassandra for online serving). Features are computed once and served many times, amortizing the expensive GPU inference cost.',
                    },
                    {
                      title: 'Why a Vector Database (not just Elasticsearch)?',
                      desc: 'Constraint: Semantic search requires finding the closest vectors in 768-dimensional space. Elasticsearch supports dense vector search, but at billion-scale with sub-100ms latency, a dedicated vector database with HNSW or IVF-PQ indexes is 5-10x faster. The vector DB shards the index across many nodes, each holding a portion of the graph in memory, enabling parallel ANN search.',
                    },
                    {
                      title: 'Why S3 for Raw Video and Features?',
                      desc: 'Constraint: 25PB/day of raw video, 240TB/day of features. No block storage or filesystem handles this. S3 provides effectively unlimited capacity, 11 nines of durability, lifecycle policies (auto-move to Glacier after 30 days), and native integration with Spark for batch processing. The cost is $0.023/GB/month for standard, $0.004/GB/month for Glacier - critical at petabyte scale.',
                    },
                    {
                      title: 'Why Redis for Hot Feature Caching?',
                      desc: 'Constraint: Search results must be hydrated with video metadata and feature summaries in under 200ms. Reading from S3 or Cassandra adds 5-50ms per read. For popular videos queried thousands of times per second, Redis provides sub-millisecond access to pre-computed feature summaries. The cache holds the most recent 30 days of features (~7.2TB compressed), fitting in a Redis cluster with 60 nodes at 128GB each.',
                    },
                    {
                      title: 'Why Dual Processing Paths (Batch + Stream)?',
                      desc: 'Constraint: 95% of content can tolerate 2-hour processing delay (batch). 5% needs sub-30-second processing (live streams, trending content, policy-violating content). Running everything through the streaming path would waste GPU resources (small batch sizes = low utilization). Running everything batch would miss urgent content. The dual path optimizes for both cost and freshness.',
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
                    We did not start with "let us use Kafka and GPUs." We started with constraints (compute
                    cost, latency profiles, throughput requirements) and derived the technology choices. Every
                    component exists because removing it would violate a constraint. This is the difference
                    between a junior engineer listing technologies and a senior engineer justifying them.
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
                  The platform follows an <strong>event-driven pipeline architecture</strong> with a Lambda-style
                  dual processing path. Data flows from ingestion through analysis to serving, with{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> as the central nervous system connecting
                  all stages.
                </p>

                {/* Architecture SVG Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 720" style={{ width: '100%', maxWidth: 1100, background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="550" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Video Understanding Platform - Pipeline Architecture</text>

                    {/* Row 1: Ingestion */}
                    <rect x="30" y="55" width="140" height="50" rx="8" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="100" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Video Upload</text>
                    <text x="100" y="92" textAnchor="middle" fill="#64748b" fontSize="9">REST API / Chunked</text>

                    <line x1="170" y1="80" x2="205" y2="80" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    <rect x="205" y="55" width="140" height="50" rx="8" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="275" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Transcoding</text>
                    <text x="275" y="92" textAnchor="middle" fill="#64748b" fontSize="9">FFmpeg / GPU-accel</text>

                    <line x1="345" y1="80" x2="380" y2="80" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    <rect x="380" y="55" width="140" height="50" rx="8" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="450" y="75" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Frame Extraction</text>
                    <text x="450" y="92" textAnchor="middle" fill="#64748b" fontSize="9">1fps keyframes</text>

                    {/* Arrow down from Frame Extraction to Kafka */}
                    <line x1="450" y1="105" x2="450" y2="145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 2: Kafka Event Bus */}
                    <rect x="200" y="145" width="500" height="45" rx="8" fill="rgba(234, 88, 12, 0.15)" stroke="#ea580c" strokeWidth="1.5" />
                    <text x="450" y="167" textAnchor="middle" fill="#fb923c" fontSize="12" fontWeight="700">Kafka Event Bus</text>
                    <text x="450" y="181" textAnchor="middle" fill="#64748b" fontSize="9">Topics: frames.extracted | scenes.detected | objects.detected | captions.generated</text>

                    {/* Arrows down from Kafka to ML stages */}
                    <line x1="310" y1="190" x2="310" y2="230" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="450" y1="190" x2="450" y2="230" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="590" y1="190" x2="590" y2="230" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 3: ML Analysis Stages */}
                    <rect x="230" y="230" width="160" height="55" rx="8" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="310" y="252" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="600">Scene Detection</text>
                    <text x="310" y="267" textAnchor="middle" fill="#64748b" fontSize="9">CNN classifier</text>
                    <text x="310" y="279" textAnchor="middle" fill="#64748b" fontSize="8">500 fps/GPU</text>

                    <rect x="410" y="230" width="160" height="55" rx="8" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="490" y="252" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="600">Object Detection</text>
                    <text x="490" y="267" textAnchor="middle" fill="#64748b" fontSize="9">YOLO v8 / DETR</text>
                    <text x="490" y="279" textAnchor="middle" fill="#64748b" fontSize="8">200 fps/GPU</text>

                    {/* Arrow from Scene + Object to Captioning */}
                    <line x1="310" y1="285" x2="310" y2="305" stroke="#475569" strokeWidth="1" />
                    <line x1="490" y1="285" x2="490" y2="305" stroke="#475569" strokeWidth="1" />
                    <line x1="310" y1="305" x2="490" y2="305" stroke="#475569" strokeWidth="1" />
                    <line x1="400" y1="305" x2="400" y2="325" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    <rect x="320" y="325" width="160" height="55" rx="8" fill="rgba(168, 85, 247, 0.15)" stroke="#a855f7" strokeWidth="1.5" />
                    <text x="400" y="347" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="600">Captioning</text>
                    <text x="400" y="362" textAnchor="middle" fill="#64748b" fontSize="9">BLIP-2 / LLaVA</text>
                    <text x="400" y="374" textAnchor="middle" fill="#64748b" fontSize="8">50 captions/sec/GPU</text>

                    {/* GPU Cluster box on the right */}
                    <rect x="750" y="230" width="160" height="150" rx="8" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,4" />
                    <text x="830" y="255" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">GPU Cluster</text>
                    <text x="830" y="275" textAnchor="middle" fill="#64748b" fontSize="9">7,200+ A100 GPUs</text>
                    <text x="830" y="295" textAnchor="middle" fill="#64748b" fontSize="9">Kubernetes + Custom</text>
                    <text x="830" y="310" textAnchor="middle" fill="#64748b" fontSize="9">Scheduler</text>
                    <rect x="775" y="325" width="110" height="30" rx="4" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" strokeWidth="1" />
                    <text x="830" y="344" textAnchor="middle" fill="#fbbf24" fontSize="9">85%+ utilization</text>
                    <text x="830" y="370" textAnchor="middle" fill="#64748b" fontSize="8">Dynamic batch sizing</text>

                    {/* Connecting lines to GPU cluster */}
                    <line x1="570" y1="258" x2="750" y2="280" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="570" y1="258" x2="750" y2="300" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Arrow from Captioning down */}
                    <line x1="400" y1="380" x2="400" y2="420" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 4: Feature Store + Indexing */}
                    <rect x="180" y="420" width="180" height="55" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="270" y="442" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Feature Store</text>
                    <text x="270" y="457" textAnchor="middle" fill="#64748b" fontSize="9">Parquet on S3 + Redis</text>
                    <text x="270" y="469" textAnchor="middle" fill="#64748b" fontSize="8">240TB/day write, sub-ms read</text>

                    <rect x="400" y="420" width="180" height="55" rx="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="490" y="442" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Indexing Service</text>
                    <text x="490" y="457" textAnchor="middle" fill="#64748b" fontSize="9">Embeddings + Metadata</text>
                    <text x="490" y="469" textAnchor="middle" fill="#64748b" fontSize="8">Elasticsearch + Vector DB</text>

                    {/* Arrows down to data stores */}
                    <line x1="270" y1="475" x2="270" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="490" y1="475" x2="490" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="490" y1="475" x2="630" y2="520" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 5: Data Stores */}
                    <rect x="60" y="520" width="130" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="125" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">S3 (Features)</text>
                    <text x="125" y="557" textAnchor="middle" fill="#64748b" fontSize="9">Parquet / Columnar</text>

                    <rect x="210" y="520" width="130" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="275" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Redis Cache</text>
                    <text x="275" y="557" textAnchor="middle" fill="#64748b" fontSize="9">Hot features</text>

                    <rect x="360" y="520" width="130" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="425" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Elasticsearch</text>
                    <text x="425" y="557" textAnchor="middle" fill="#64748b" fontSize="9">Text + metadata</text>

                    <rect x="570" y="520" width="130" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="635" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">Vector DB</text>
                    <text x="635" y="557" textAnchor="middle" fill="#64748b" fontSize="9">HNSW / 15TB index</text>

                    <rect x="720" y="520" width="130" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="785" y="542" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">PostgreSQL</text>
                    <text x="785" y="557" textAnchor="middle" fill="#64748b" fontSize="9">Video metadata</text>

                    {/* Additional connecting lines */}
                    <line x1="270" y1="475" x2="125" y2="520" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Arrows to Search API */}
                    <line x1="425" y1="570" x2="425" y2="610" stroke="#475569" strokeWidth="1.5" />
                    <line x1="635" y1="570" x2="635" y2="610" stroke="#475569" strokeWidth="1.5" />
                    <line x1="425" y1="610" x2="635" y2="610" stroke="#475569" strokeWidth="1" />
                    <line x1="530" y1="610" x2="530" y2="640" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Row 6: Search API */}
                    <rect x="430" y="640" width="200" height="55" rx="8" fill="rgba(236, 72, 153, 0.15)" stroke="#ec4899" strokeWidth="1.5" />
                    <text x="530" y="662" textAnchor="middle" fill="#f9a8d4" fontSize="12" fontWeight="700">Search API</text>
                    <text x="530" y="678" textAnchor="middle" fill="#64748b" fontSize="9">Semantic + keyword + filter</text>
                    <text x="530" y="690" textAnchor="middle" fill="#64748b" fontSize="8">p99 latency: 200ms</text>

                    {/* S3 Raw Video (top right) */}
                    <rect x="600" y="55" width="140" height="50" rx="8" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="670" y="75" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="600">S3 Raw Video</text>
                    <text x="670" y="92" textAnchor="middle" fill="#64748b" fontSize="9">25 PB/day</text>

                    <line x1="520" y1="80" x2="600" y2="80" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Monitoring (bottom right) */}
                    <rect x="750" y="640" width="160" height="55" rx="8" fill="rgba(100, 116, 139, 0.15)" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />
                    <text x="830" y="662" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Monitoring</text>
                    <text x="830" y="678" textAnchor="middle" fill="#64748b" fontSize="9">Prometheus + Grafana</text>
                    <text x="830" y="690" textAnchor="middle" fill="#64748b" fontSize="8">GPU util, latency, quality</text>

                    {/* Arrowhead marker */}
                    <defs>
                      <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#475569" />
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
                      title: 'Ingestion Layer (Upload, Transcode, Extract)',
                      desc: 'Accepts video uploads via chunked HTTP, transcodes to a standard format (H.264/H.265 at 720p for analysis), and extracts keyframes at 1fps. This layer is CPU-bound (transcoding) and I/O-bound (writing to S3). It runs on standard compute instances, not GPUs. Why transcode before analysis? Models expect consistent input (resolution, codec, color space). Processing raw user uploads in 50+ formats would require every model to handle format variations - a maintenance nightmare.',
                    },
                    {
                      title: 'Event Bus (Kafka)',
                      desc: 'All inter-stage communication flows through Kafka topics. Each stage publishes completion events with references to the processed data in S3/Redis. Why Kafka over direct service-to-service calls? Because the pipeline is a DAG with varying processing times. Scene detection (fast) should not wait for object detection (slow). Kafka provides natural backpressure, dead-letter queues for failed items, and event replay for reprocessing when models are updated.',
                    },
                    {
                      title: 'ML Analysis Layer (Scene, Object, Caption)',
                      desc: 'Three parallel/sequential ML stages running on the GPU cluster. Scene detection and object detection run in parallel (both consume raw frames). Captioning runs after both complete (it uses scene context and detected objects as input). Each stage is a Kubernetes deployment with horizontal pod autoscaling based on Kafka consumer lag.',
                    },
                    {
                      title: 'Feature Store and Index Layer',
                      desc: 'All ML outputs (scene labels, bounding boxes, object tracks, captions, embeddings) are written to the feature store. The indexing service reads features and builds both keyword indexes (Elasticsearch) and vector indexes (Vector DB). This layer bridges the write-heavy analysis pipeline with the read-heavy serving layer.',
                    },
                    {
                      title: 'Serving Layer (Search API)',
                      desc: 'Exposes REST/gRPC endpoints for semantic search, metadata queries, and similarity search. Combines keyword matching (Elasticsearch), vector similarity (Vector DB), and metadata filtering (PostgreSQL) into a unified ranking system. Results are hydrated with video metadata and feature summaries from Redis.',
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

          {/* ============ VIDEO INGESTION & PREPROCESSING ============ */}
          <section id="ingestion">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📥</span>
                  Video Ingestion and Preprocessing Pipeline
                </h2>
                <p>
                  The ingestion pipeline transforms raw video uploads into a standardized format ready for
                  ML analysis. This is the entry point of the entire system and must handle extreme variety
                  in input formats while producing consistent output.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Upload and Validation
                </h3>
                <p>
                  Videos arrive via a chunked upload API (similar to the tus protocol). Large videos (up to
                  12 hours for full-length content) are uploaded in 5MB chunks with resume capability. The
                  upload service validates format, checks for corruption, and writes chunks to{' '}
                  <TechTooltip techId="s3">S3</TechTooltip> with multipart upload.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Upload Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`1. Client requests upload URL → API returns pre-signed S3 multipart upload ID
2. Client uploads chunks (5MB each) directly to S3
3. Client signals completion → API triggers validation job
4. Validation: codec check, duration extraction, resolution detection
5. Publish "video.uploaded" event to Kafka with metadata:
   {
     "video_id": "v_abc123",
     "s3_path": "s3://raw-videos/2026/02/16/v_abc123.mp4",
     "duration_sec": 127,
     "resolution": "1920x1080",
     "codec": "h264",
     "fps": 30,
     "file_size_bytes": 52428800
   }`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Transcoding
                </h3>
                <p>
                  The transcoding stage normalizes all videos to a standard analysis format. Why not analyze
                  the raw upload directly? Because ML models expect consistent input dimensions and color
                  spaces. A model trained on 720p RGB frames will produce unreliable results on 4K YUV420
                  input without normalization.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Analysis Format</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Resolution</td>
                        <td><code>720p (1280x720)</code></td>
                        <td>Sufficient for object detection. 4K analysis provides diminishing returns but 4x compute cost. Models internally resize to 640x640 or 224x224 anyway.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Codec</td>
                        <td><code>H.264 Baseline</code></td>
                        <td>Universal decoder support. GPU-accelerated decoding via NVDEC. Baseline profile enables fast random access to any frame without decoding preceding frames.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Frame Rate</td>
                        <td><code>Preserved (24-60fps)</code></td>
                        <td>Original frame rate is kept in the transcoded file. Frame sampling happens at extraction time, not transcode time. This preserves temporal information for motion analysis.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Color Space</td>
                        <td><code>RGB, 8-bit</code></td>
                        <td>Standard input format for all vision models. YUV and HDR10 are converted during transcode.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Frame Extraction Strategy
                </h3>
                <p>
                  Frame extraction is the most critical preprocessing step because it directly determines
                  GPU cost. The strategy is <strong>adaptive keyframe sampling</strong>:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Base rate: 1 frame per second (1fps)</strong> - For a 2-minute video at 30fps,
                    this extracts 120 frames instead of 3,600. A 30x reduction in downstream processing.
                  </li>
                  <li>
                    <strong>Scene transition boost: 5fps for 2 seconds around detected cuts</strong> - When
                    the pixel histogram changes sharply (indicating a scene cut), we increase sampling to
                    capture the transition. This ensures no semantic content is missed at boundaries.
                  </li>
                  <li>
                    <strong>Motion-adaptive: 0.5fps for static scenes</strong> - If consecutive frames
                    have less than 2% pixel difference (e.g., a talking head on a static background), we
                    reduce sampling to 0.5fps. This saves 50% on static content which is common in
                    educational and news videos.
                  </li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Frame Extraction at Scale</strong>
                    <br />
                    Extracting frames from 500M videos/day at 1fps produces ~60 billion frames. Each frame
                    at 720p is approximately 1.5MB uncompressed (1280 x 720 x 3 bytes). Storing all extracted
                    frames would require 90PB/day - obviously infeasible. Instead, frames are extracted
                    on-the-fly by the ML inference workers. The transcoded video is read from{' '}
                    <TechTooltip techId="s3">S3</TechTooltip>, frames are decoded in GPU memory using
                    NVDEC, and fed directly to the model. No intermediate frame storage is needed.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SCENE DETECTION & SHOT BOUNDARY ============ */}
          <section id="scene-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎬</span>
                  Scene Detection and Shot Boundary Analysis
                </h2>
                <p>
                  Scene detection segments a video into semantically meaningful units. A "scene" is a
                  continuous sequence of frames with consistent visual context (same location, same action,
                  same participants). Shot boundary detection identifies the cuts between different camera
                  angles or locations. This is the first ML stage because its output guides all
                  downstream processing.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Scene Detection Runs First
                </h3>
                <p>
                  Scene boundaries define the fundamental units of video understanding. Object detection
                  results are grouped by scene. Captions are generated per scene, not per frame. The
                  search index stores scene-level features. Without scene segmentation, we would either
                  process the entire video as one unit (losing granularity) or process each frame
                  independently (losing temporal context).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Specification</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shot Boundary Detection</td>
                        <td><code>TransNetV2 (CNN)</code></td>
                        <td>Processes consecutive frame pairs. Outputs a probability of cut/transition between each pair. Runs at 500fps per GPU. Detects hard cuts, dissolves, wipes, and fades.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scene Classification</td>
                        <td><code>ResNet-50 + temporal pooling</code></td>
                        <td>Classifies each shot into scene categories (indoor, outdoor, sports, concert, interview, etc.). Uses a taxonomy of 365 scene types (Places365 dataset). Processes at 400fps per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scene Grouping</td>
                        <td><code>Hierarchical clustering</code></td>
                        <td>Groups consecutive shots with similar visual features into scenes. A scene may contain 1-50 shots. Uses cosine similarity of scene embeddings with a threshold of 0.85.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Output Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Scene Detection Output</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "video_id": "v_abc123",
  "total_scenes": 12,
  "total_shots": 47,
  "scenes": [
    {
      "scene_id": "s_001",
      "start_time_sec": 0.0,
      "end_time_sec": 15.3,
      "scene_type": "outdoor_beach",
      "confidence": 0.94,
      "scene_embedding": [0.123, -0.456, ...],  // 768-dim vector
      "shots": [
        {
          "shot_id": "sh_001",
          "start_time_sec": 0.0,
          "end_time_sec": 5.1,
          "transition_type": "hard_cut",
          "keyframe_timestamp": 2.5
        },
        {
          "shot_id": "sh_002",
          "start_time_sec": 5.1,
          "end_time_sec": 15.3,
          "transition_type": "dissolve",
          "keyframe_timestamp": 10.2
        }
      ]
    }
  ]
}`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Scaling Scene Detection
                </h3>
                <p>
                  At 60 billion frames/day and 500fps per GPU, scene detection requires approximately
                  33,000 GPU-hours/day. With a fleet of 1,400 GPUs dedicated to this stage (running 24/7),
                  we achieve the required throughput. The stage is embarrassingly parallel: each video is
                  processed independently. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip>{' '}
                  horizontal pod autoscaling adjusts the fleet size based on{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> consumer lag.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Insight</strong>
                    Scene detection quality directly impacts all downstream stages. If a scene boundary is
                    missed, the captioning model generates descriptions that span unrelated content. If too
                    many false boundaries are detected, the search index becomes fragmented with tiny,
                    meaningless segments. Discuss the precision/recall tradeoff: a conservative threshold
                    (fewer boundaries, risk missing real cuts) vs aggressive (more boundaries, risk
                    fragmenting continuous scenes).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ OBJECT DETECTION & TRACKING ============ */}
          <section id="object-detection">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Object Detection and Tracking in Video
                </h2>
                <p>
                  Object detection identifies what entities appear in each frame (people, vehicles, animals,
                  text overlays). Object tracking links detections across frames to understand motion
                  trajectories. Together, they answer "what is in this video and what are they doing?"
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Detection Model Selection
                </h3>
                <p>
                  Choosing the right detection model is a tradeoff between accuracy, speed, and cost.
                  At 60B frames/day, even small per-frame cost differences translate to millions of dollars
                  annually.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>mAP</th>
                        <th>Speed (A100)</th>
                        <th>GPU-hrs/day</th>
                        <th>Annual Cost</th>
                        <th>Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLOv8-X</td>
                        <td>53.9</td>
                        <td>120 fps</td>
                        <td>139K</td>
                        <td>$101M</td>
                        <td style={{ color: '#f59e0b' }}>Too slow at top accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLOv8-L</td>
                        <td>52.9</td>
                        <td>200 fps</td>
                        <td>83K</td>
                        <td>$61M</td>
                        <td style={{ color: '#10b981' }}>Best speed/accuracy tradeoff</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLOv8-M</td>
                        <td>50.2</td>
                        <td>350 fps</td>
                        <td>48K</td>
                        <td>$35M</td>
                        <td style={{ color: '#f59e0b' }}>Acceptable for non-critical paths</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>DETR (Transformer)</td>
                        <td>54.7</td>
                        <td>45 fps</td>
                        <td>370K</td>
                        <td>$270M</td>
                        <td style={{ color: '#ef4444' }}>Cost-prohibitive at scale</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Decision:</strong> We use <TechTooltip techId="pytorch">YOLOv8-L</TechTooltip>{' '}
                  for the batch path (best accuracy within budget) and YOLOv8-M for the streaming path
                  (faster, acceptable accuracy for time-sensitive content). The 1 mAP difference between
                  L and M is negligible for most use cases, but L catches 3% more small objects which
                  matters for content moderation.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Object Tracking Across Frames
                </h3>
                <p>
                  Detection alone tells us "there is a car in frame 100." Tracking tells us "the same
                  car appears in frames 50-200, moving left to right." This temporal information is
                  essential for understanding actions and generating meaningful captions.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Algorithm: ByteTrack (SORT-based)</strong> - Associates detections across
                    frames using a combination of IoU (intersection over union) and Re-ID appearance
                    features. Runs entirely on CPU after GPU detection, adding negligible cost.
                  </li>
                  <li>
                    <strong>Track output:</strong> Each track has a unique ID, a sequence of bounding
                    boxes with timestamps, a class label, and average confidence score. Tracks shorter
                    than 0.5 seconds are filtered as noise.
                  </li>
                  <li>
                    <strong>Re-identification:</strong> When an object disappears (occlusion) and
                    reappears, the Re-ID model matches appearance embeddings to reconnect the track.
                    This prevents counting the same person twice when they walk behind a pillar.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Detection Output Schema
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON - Object Detection Output</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "video_id": "v_abc123",
  "scene_id": "s_001",
  "total_tracks": 8,
  "tracks": [
    {
      "track_id": "t_001",
      "class": "person",
      "confidence_avg": 0.92,
      "first_seen_sec": 0.5,
      "last_seen_sec": 14.8,
      "duration_sec": 14.3,
      "bbox_count": 43,
      "appearance_embedding": [0.234, -0.567, ...],  // 256-dim Re-ID
      "keyframe_bboxes": [
        {
          "timestamp_sec": 2.5,
          "x": 0.15, "y": 0.22, "w": 0.31, "h": 0.68,
          "confidence": 0.96
        }
      ]
    },
    {
      "track_id": "t_002",
      "class": "surfboard",
      "confidence_avg": 0.87,
      "first_seen_sec": 3.2,
      "last_seen_sec": 14.8,
      "duration_sec": 11.6,
      "bbox_count": 35,
      "appearance_embedding": [0.112, -0.893, ...],
      "keyframe_bboxes": [...]
    }
  ],
  "unique_classes": ["person", "surfboard", "dog", "waves"],
  "class_histogram": {
    "person": 2,
    "surfboard": 1,
    "dog": 1
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Batching Strategy for Object Detection</strong>
                    <br />
                    A single YOLOv8-L inference on an A100 processes a batch of 32 frames in 160ms
                    (200fps effective). Processing frames one at a time achieves only 40fps - an 80%
                    waste of GPU bandwidth. The inference service accumulates frames from multiple videos
                    into a batch of 32 before running the forward pass. This <strong>dynamic batching</strong>{' '}
                    approach is implemented using <TechTooltip techId="grpc">gRPC</TechTooltip> streaming
                    with a 50ms timeout: either 32 frames accumulate or 50ms pass, whichever comes first.
                    This guarantees high utilization without excessive latency.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ VIDEO CAPTIONING ============ */}
          <section id="captioning">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📝</span>
                  Video Captioning and Description Generation
                </h2>
                <p>
                  Video captioning generates natural language descriptions for each scene. This is the
                  bridge between visual features (pixels, bounding boxes) and semantic understanding
                  (natural language). Captions power search, accessibility, content moderation, and
                  recommendation systems.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Captioning is the Most Complex Stage
                </h3>
                <p>
                  Scene detection and object detection are classification tasks with bounded outputs.
                  Captioning is a <strong>generative task</strong> - the model produces free-form text
                  that must be coherent, accurate, and descriptive. A bad detection model misses objects.
                  A bad captioning model hallucinates objects that do not exist - a far more dangerous
                  failure mode for search accuracy.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Model Architecture
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Model</th>
                        <th>Input</th>
                        <th>Output</th>
                        <th>Speed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Dense Caption</td>
                        <td>BLIP-2 (ViT-G + Flan-T5-XL)</td>
                        <td>Keyframe image + detected objects</td>
                        <td>Detailed per-frame caption (50-100 words)</td>
                        <td>50 captions/sec/GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Scene Summary</td>
                        <td>Fine-tuned LLaVA-7B</td>
                        <td>4 keyframes per scene + object tracks + audio transcript</td>
                        <td>Scene-level summary (100-200 words)</td>
                        <td>10 summaries/sec/GPU</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Video-Level Description</td>
                        <td>Fine-tuned LLM (Llama-3-8B)</td>
                        <td>All scene summaries + video metadata</td>
                        <td>Full video description (200-500 words)</td>
                        <td>5 descriptions/sec/GPU</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Grounded Captioning: Reducing Hallucination
                </h3>
                <p>
                  The biggest risk with vision-language models is <strong>hallucination</strong> - generating
                  plausible but incorrect descriptions. Our approach uses <strong>grounded captioning</strong>:
                  the captioning model receives the object detection results as explicit constraints.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Grounded Captioning Input</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`Input to captioning model:
  Image: [keyframe at t=2.5s]
  Detected objects: person (center, standing), surfboard (right, held),
                    dog (left, sitting), ocean (background)
  Scene type: outdoor_beach
  Audio transcript: "Look at those waves, buddy!"

Grounded output:
  "A person stands on a sandy beach holding a white surfboard,
   while a dog sits nearby. Ocean waves are visible in the
   background. The person appears to be talking to the dog
   about the waves."

Without grounding (hallucination risk):
  "A surfer rides a large wave while their dog watches from
   the beach." ← WRONG: nobody is surfing`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  By conditioning on detection results, the captioning model is constrained to describe
                  what is actually present. The hallucination rate drops from ~12% (ungrounded) to ~2%
                  (grounded) based on internal benchmarks.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Embedding Generation for Search
                </h3>
                <p>
                  Each caption is converted to a dense embedding vector using a sentence transformer
                  model (all-MiniLM-L6-v2 produces 384-dim vectors, or the larger E5-large produces
                  768-dim vectors). These embeddings are indexed in the vector database for semantic search.
                  When a user queries "surfer on beach with dog," the query is embedded and compared against
                  all caption embeddings via approximate nearest neighbor search.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Multi-Modal Embeddings</strong>
                    <br />
                    For maximum search quality, we generate embeddings from multiple modalities and combine
                    them. Each video segment gets three embedding vectors: (1) visual embedding from
                    frame features via CLIP, (2) text embedding from the generated caption, (3) audio
                    embedding from the transcript. At query time, the query is embedded using the same CLIP
                    model (for visual queries like image search) or the same text model (for text queries).
                    The final similarity score is a weighted combination of all three modalities.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEMANTIC SEARCH & INDEXING ============ */}
          <section id="semantic-search">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔎</span>
                  Semantic Search and Indexing
                </h2>
                <p>
                  The search system is the primary consumer-facing component. It takes natural language
                  queries and returns ranked video segments. Unlike traditional keyword search, semantic
                  search understands meaning: a query for "happy celebration" should match videos of
                  birthday parties, weddings, and sports victories - even if those exact words never appear.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Dual Index Architecture
                </h3>
                <p>
                  We maintain two complementary indexes that are queried in parallel and combined:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Index</th>
                        <th>Technology</th>
                        <th>What It Stores</th>
                        <th>Query Type</th>
                        <th>Latency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Keyword Index</td>
                        <td><TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip></td>
                        <td>Captions, transcripts, video titles, tags, object labels</td>
                        <td>BM25 full-text, filters (date, duration, resolution), faceted search</td>
                        <td>20-50ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Index</td>
                        <td>Milvus / Pinecone / Weaviate</td>
                        <td>768-dim embeddings per video segment (caption + visual + audio)</td>
                        <td>Approximate nearest neighbor (HNSW), cosine similarity</td>
                        <td>30-80ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Query Processing Pipeline
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Search Query Flow</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`User query: "red car chase scene at night"

Step 1: Query Understanding (5ms)
  - Extract entities: [red car, chase, night]
  - Generate keyword query: "red car" AND "chase" AND "night"
  - Generate embedding: embed("red car chase scene at night") → [0.12, -0.45, ...]

Step 2: Parallel Retrieval (50ms)
  - Elasticsearch: BM25 search on captions/transcripts → top 200 candidates
  - Vector DB: ANN search on embeddings → top 200 candidates
  - Metadata filter: night scenes only (scene_type contains "night")

Step 3: Fusion & Re-ranking (30ms)
  - Reciprocal Rank Fusion (RRF) combines ES and vector results
  - Cross-encoder re-ranker scores top 50 candidates (BERT-based)
  - Apply business rules (freshness boost, quality score, diversity)

Step 4: Result Hydration (20ms)
  - Fetch video metadata from PostgreSQL (cached in Redis)
  - Fetch thumbnail URLs and preview clips
  - Return top 20 results with timestamps and confidence scores

Total latency: ~105ms (well within 200ms p99 budget)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Vector Index Scaling
                </h3>
                <p>
                  The vector index is the most challenging component to scale. With 5 billion video
                  segments and 768-dimensional embeddings, the raw vector data is 15TB. The HNSW
                  graph index adds approximately 3x overhead, bringing the total to ~45TB. This must
                  fit in memory for sub-100ms queries.
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Sharding:</strong> The index is sharded across 100 nodes, each holding 150GB
                    of index data in RAM (512GB nodes with headroom for OS and query processing).
                  </li>
                  <li>
                    <strong>Replication:</strong> Each shard has 2 replicas for availability and read
                    throughput. Total fleet: 300 vector DB nodes.
                  </li>
                  <li>
                    <strong>Quantization:</strong> Product Quantization (PQ) compresses 768-dim float32
                    vectors from 3KB to 192 bytes (16x compression) with less than 5% recall loss. This
                    reduces the memory footprint to ~3TB, enabling fewer nodes.
                  </li>
                  <li>
                    <strong>Tiered search:</strong> Hot index (last 90 days, ~1B segments) is in memory.
                    Cold index (older content) is on SSD with memory-mapped access. Hot queries are 10x
                    faster than cold queries, which is acceptable since 95% of searches target recent content.
                  </li>
                </ul>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Not Just Use Elasticsearch for Everything?</strong>
                    <br />
                    <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> 8.x supports dense
                    vector search (kNN), but at billion-scale it is significantly slower than dedicated
                    vector databases. ES dense vector search uses brute-force or HNSW but shares resources
                    with text indexing. A dedicated vector DB (Milvus, Pinecone) is optimized exclusively
                    for ANN queries with GPU-accelerated index building and memory-mapped indexes. At our
                    scale (5B vectors, 10K QPS), the dedicated vector DB achieves 30-80ms while ES dense
                    vector search takes 200-500ms. We use ES for keyword search (where it excels) and a
                    vector DB for semantic search (where it excels).
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ REAL-TIME VS BATCH PROCESSING ============ */}
          <section id="processing-arch">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚙️</span>
                  Real-Time vs Batch Processing Architecture
                </h2>
                <p>
                  The platform uses a <strong>Lambda architecture</strong> with two parallel processing
                  paths. This is not a philosophical choice - it is driven by the fundamental tension
                  between GPU cost efficiency (favors large batches) and content freshness (favors
                  immediate processing).
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Batch Processing Path (95% of Content)
                </h3>
                <p>
                  The batch path processes the vast majority of uploaded videos with maximum GPU
                  efficiency. Videos are accumulated into batches, processed with optimal batch sizes,
                  and results are written to the feature store and search index.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Batch Path</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestration</td>
                        <td><TechTooltip techId="spark">Apache Spark</TechTooltip> + Airflow</td>
                        <td>Spark handles distributed frame processing. Airflow orchestrates the DAG: transcode, extract, detect, caption, index. Jobs run on 2-hour cycles.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Size</td>
                        <td>10,000 - 50,000 videos per batch</td>
                        <td>Large batches maximize GPU utilization. A batch of 50K videos produces ~6M frames, which are distributed across 500+ GPU workers.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Utilization</td>
                        <td>88-92%</td>
                        <td>Optimal batch sizes (32-64 frames per inference call) keep GPUs saturated. Dead time between batches is minimized by pre-fetching the next batch from S3.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency (Upload to Searchable)</td>
                        <td>30 min - 2 hours</td>
                        <td>Acceptable for most content. Users uploading casual videos do not expect instant searchability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Video</td>
                        <td>~$0.003</td>
                        <td>High batch efficiency translates to low per-unit cost. At 475M videos/day batch, total batch cost is ~$1.4M/day.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Stream Processing Path (5% of Content)
                </h3>
                <p>
                  The stream path handles time-sensitive content that requires immediate analysis:
                  live streams, content flagged for potential policy violations, trending videos, and
                  premium creator uploads. It trades GPU efficiency for speed.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Stream Path</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Orchestration</td>
                        <td><TechTooltip techId="flink">Apache Flink</TechTooltip> + Kafka Streams</td>
                        <td>Flink consumes from Kafka topics in real-time. Each stage processes frames as they arrive, with micro-batching at 1-second windows.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Size</td>
                        <td>1-8 frames per inference</td>
                        <td>Small batches for low latency. GPU utilization drops to 40-60%, but this is acceptable for the 5% of content on this path.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Fleet (Dedicated)</td>
                        <td>500 always-on A100 GPUs</td>
                        <td>Pre-warmed with loaded models. No cold-start delay. These GPUs are never shared with batch jobs to guarantee availability.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency (Upload to Searchable)</td>
                        <td>10-30 seconds</td>
                        <td>Enables near-real-time content moderation and live stream understanding.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost per Video</td>
                        <td>~$0.015</td>
                        <td>5x more expensive than batch due to lower GPU utilization. Only used when freshness justifies the premium.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Routing Logic: Which Path Gets Each Video?
                </h3>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Python - Router Service Logic</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`def route_video(video_metadata: VideoMetadata) -> ProcessingPath:
    """Determine whether a video goes to batch or stream path."""

    # Always stream: live content needs immediate analysis
    if video_metadata.is_live_stream:
        return ProcessingPath.STREAM

    # Always stream: policy-flagged content (nudity detector pre-check)
    if video_metadata.policy_risk_score > 0.7:
        return ProcessingPath.STREAM

    # Stream if creator is premium tier (paid for faster processing)
    if video_metadata.creator_tier == "premium":
        return ProcessingPath.STREAM

    # Stream if video is already trending (shared 1000+ times in 1 hour)
    if video_metadata.share_velocity > 1000:
        return ProcessingPath.STREAM

    # Everything else goes to cost-efficient batch
    return ProcessingPath.BATCH`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Feature Store: Bridging Both Paths
                </h3>
                <p>
                  Both paths write to the same feature store, ensuring a unified view regardless of
                  processing path. The feature store has two tiers:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Online tier (<TechTooltip techId="redis">Redis</TechTooltip> + <TechTooltip techId="cassandra">Cassandra</TechTooltip>):</strong>{' '}
                    Serves the search API with sub-millisecond reads. Redis caches the hottest features
                    (last 30 days). Cassandra persists all features for random access by video_id.
                  </li>
                  <li>
                    <strong>Offline tier (<TechTooltip techId="s3">S3</TechTooltip> Parquet files):</strong>{' '}
                    Stores all features in columnar format for batch analytics, model retraining, and
                    reprocessing. Organized by date partitions for efficient time-range scans. Used by{' '}
                    <TechTooltip techId="spark">Spark</TechTooltip> jobs for large-scale analysis.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Both Paths Write to the Same Feature Store</strong>
                    <br />
                    A common mistake in Lambda architectures is having separate data stores for batch and
                    stream outputs, leading to reconciliation nightmares. By writing to a single feature
                    store (with both online and offline tiers), we ensure that: (1) search results are
                    consistent regardless of processing path, (2) model retraining uses all data, not
                    just batch data, (3) a video initially processed via stream can be enriched later
                    by batch (with higher-accuracy models) without data migration.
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
                  The API exposes three categories of endpoints: video submission, analysis status,
                  and search/query. We use REST for the submission and query APIs, and{' '}
                  <TechTooltip techId="grpc">gRPC</TechTooltip> for internal service-to-service
                  communication where low latency matters.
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
                        <td><code>/api/v1/videos</code></td>
                        <td>Submit video for analysis</td>
                        <td>Returns 202 Accepted with video_id and pre-signed S3 upload URL. Client uploads directly to S3, avoiding proxy overhead. Async by design.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/videos/:id/status</code></td>
                        <td>Check analysis status</td>
                        <td>Returns pipeline stage progress: uploaded, transcoding, analyzing, indexing, complete. Clients poll or use webhooks for completion notification.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/videos/:id/analysis</code></td>
                        <td>Get full analysis results</td>
                        <td>Returns scenes, objects, captions, and embeddings. Paginated by scene. Fetches from Redis (hot) or Cassandra (warm).</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/search</code></td>
                        <td>Semantic search</td>
                        <td>Accepts natural language query, optional filters (date range, duration, resolution). Returns ranked video segments with timestamps and confidence scores.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#10b981' }}>POST</code></td>
                        <td><code>/api/v1/search/similar</code></td>
                        <td>Find similar videos</td>
                        <td>Given a video_id and optional segment timestamp, returns visually and semantically similar content. Uses vector similarity in the embedding space.</td>
                      </tr>
                      <tr>
                        <td><code style={{ color: '#3b82f6' }}>GET</code></td>
                        <td><code>/api/v1/videos/:id/scenes</code></td>
                        <td>Get scene breakdown</td>
                        <td>Returns timeline of scenes with types, durations, and keyframe thumbnails. Useful for video summarization and chapter generation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Search API Response Example
                </h3>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">JSON</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`{
  "query": "red car chase scene at night",
  "total_results": 14523,
  "processing_time_ms": 87,
  "results": [
    {
      "video_id": "v_xyz789",
      "segment": {
        "scene_id": "s_003",
        "start_time_sec": 45.2,
        "end_time_sec": 78.9,
        "duration_sec": 33.7
      },
      "relevance_score": 0.94,
      "match_sources": {
        "vector_similarity": 0.91,
        "keyword_match": 0.88,
        "metadata_match": 0.96
      },
      "caption": "A red sports car speeds through city streets at night, weaving between traffic. Police cars pursue with flashing lights. The chase ends at an intersection.",
      "detected_objects": ["car_red", "car_police", "street", "traffic_light", "night_scene"],
      "scene_type": "action_chase",
      "thumbnail_url": "https://cdn.platform.com/thumbs/v_xyz789_s003.jpg",
      "preview_clip_url": "https://cdn.platform.com/clips/v_xyz789_45.2_78.9.mp4",
      "video_metadata": {
        "title": "Downtown Pursuit - Short Film",
        "duration_sec": 342,
        "resolution": "1920x1080",
        "upload_date": "2026-02-14T10:30:00Z"
      }
    }
  ],
  "next_cursor": "eyJvZmZzZXQiOjIwLCJzY29yZSI6MC44NX0=",
  "has_more": true,
  "facets": {
    "scene_types": [
      { "type": "action_chase", "count": 8921 },
      { "type": "action_driving", "count": 3102 },
      { "type": "outdoor_night", "count": 2500 }
    ],
    "duration_ranges": [
      { "range": "0-30s", "count": 5200 },
      { "range": "30s-2m", "count": 6800 },
      { "range": "2m+", "count": 2523 }
    ]
  }
}`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why Cursor-Based Pagination for Search Results</strong>
                    <br />
                    Search results are ranked by relevance score, not by a monotonic ID. With offset
                    pagination, adding new indexed content between page loads would shift results.
                    Cursor pagination encodes the last result's score and ID, ensuring stable pagination.
                    The cursor is opaque (base64-encoded JSON) so the server can change the internal
                    format without breaking clients.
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
                  Every distributed system has bottlenecks. Identifying them proactively demonstrates
                  production experience. Here are the top bottlenecks in a video understanding platform
                  and how we mitigate each one.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Scenario</th>
                        <th>Mitigation</th>
                        <th>If Not Mitigated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Fragmentation</td>
                        <td>Different models loaded on the same GPU leave fragmented memory, reducing effective batch sizes from 64 to 16</td>
                        <td>Dedicate GPU pools per model type. Scene detection GPUs only run scene models. Use NVIDIA MPS (Multi-Process Service) for safe GPU sharing when necessary.</td>
                        <td>GPU utilization drops to 40%, effectively doubling the fleet cost from $345K/day to $690K/day.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka Consumer Lag Spike</td>
                        <td>A viral event causes 5x normal upload volume. Object detection consumers cannot keep up, causing Kafka lag to grow to millions of events.</td>
                        <td>Auto-scaling based on consumer lag metric. When lag exceeds 100K events, spin up additional GPU pods. Pre-provision 20% excess capacity. Use priority queues: stream-path events jump the line.</td>
                        <td>Processing latency degrades from 2 hours to 12+ hours. Trending content is unsearchable during the most relevant window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Index Hot Spot</td>
                        <td>Certain shards receive disproportionate query traffic (e.g., all "cat videos" vectors cluster on the same shard due to embedding similarity)</td>
                        <td>Random sharding (not embedding-based). Each shard holds a random subset of all vectors. Queries fan out to all shards in parallel. This ensures even load distribution.</td>
                        <td>One shard becomes a bottleneck, causing p99 latency to spike to 500ms+ while other shards sit idle.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Version Rollout</td>
                        <td>Deploying a new object detection model (v2) while v1 is still processing. Mixed results in the feature store cause search quality degradation.</td>
                        <td>Shadow deployment: v2 runs in parallel with v1, writing to a staging feature store. Compare quality metrics on a held-out set. Once validated, atomically swap the serving index. Reprocess the last 7 days of videos with v2 in batch.</td>
                        <td>Search result quality drops during transition. Users see inconsistent results: some videos analyzed with v1, others with v2.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>S3 Bandwidth Saturation</td>
                        <td>Reading 25PB/day of raw video from S3 for frame extraction saturates the S3 throughput quota for the region.</td>
                        <td>Distribute across multiple S3 buckets in multiple regions. Use S3 Transfer Acceleration. Pre-fetch videos to local NVMe SSD on GPU nodes before processing begins. Each GPU node maintains a 2TB local cache.</td>
                        <td>Frame extraction becomes I/O-bound instead of compute-bound. GPUs idle at 50% waiting for S3 reads, doubling effective processing time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Feature Store Write Amplification</td>
                        <td>Each video generates features from 4+ models. Writing all features individually to Cassandra causes 4x write amplification and compaction storms.</td>
                        <td>Batch feature writes: accumulate all features for a video in memory, then write a single wide row to Cassandra. Use time-windowed compaction strategy to spread compaction load evenly.</td>
                        <td>Cassandra compaction consumes 80% of disk I/O, causing read latency to spike from 5ms to 200ms during compaction cycles.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Monitoring and Observability
                </h3>
                <p>
                  A system this complex requires comprehensive monitoring. We use{' '}
                  <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metrics collection
                  and <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards, with
                  alerts on the following critical metrics:
                </p>
                <ul className="inline-list">
                  <li><strong>GPU utilization per pool:</strong> Alert if any pool drops below 75% (waste) or exceeds 95% (saturation) for 5 minutes.</li>
                  <li><strong>Kafka consumer lag per topic:</strong> Alert if lag exceeds 500K events (batch) or 10K events (stream).</li>
                  <li><strong>Search p99 latency:</strong> Alert if exceeds 200ms for 2 consecutive minutes.</li>
                  <li><strong>Model inference quality score:</strong> Run a canary set of 1000 pre-labeled videos through the pipeline hourly. Alert if mAP drops below threshold.</li>
                  <li><strong>Feature store write latency:</strong> Alert if p99 exceeds 50ms (indicates compaction pressure).</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing bottlenecks demonstrates production experience. Say: "The
                    biggest risk in this design is GPU memory fragmentation when running multiple model
                    versions during rollout. Here is how I would mitigate it with dedicated GPU pools
                    and shadow deployments..." This immediately signals staff-level thinking.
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
                  making the "right" choice - it is being able to <strong>articulate what you are giving
                  up and why the trade-off is worth it</strong> given the specific requirements.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1fps keyframe sampling</td>
                        <td>30x reduction in GPU cost ($345K/day vs $10.35M/day)</td>
                        <td>Miss fast-moving events shorter than 1 second (quick gestures, brief text overlays)</td>
                        <td>95%+ of semantic content is captured at 1fps. The remaining 5% (fast events) are caught by adaptive sampling around scene transitions. The 30x cost savings is non-negotiable at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>YOLOv8-L over DETR</td>
                        <td>4.4x faster inference, $209M/year cheaper</td>
                        <td>0.8 mAP lower accuracy (52.9 vs 53.7)</td>
                        <td>At 60B frames/day, the accuracy difference is negligible for search relevance. DETR excels on small objects, but most search queries target prominent objects that YOLO detects equally well.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Lambda architecture (batch + stream)</td>
                        <td>Cost-efficient batch processing + low-latency stream for urgent content</td>
                        <td>Two code paths to maintain, potential consistency gaps during transition, operational complexity</td>
                        <td>A single stream path at this scale would cost 5x more ($1.7M/day vs $345K/day). A single batch path would make content moderation dangerously slow (2 hours to detect policy violations). The hybrid approach is the only financially and operationally viable option.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate vector DB from Elasticsearch</td>
                        <td>5-10x faster vector search at billion scale (30-80ms vs 200-500ms)</td>
                        <td>Additional infrastructure to manage, data synchronization between ES and vector DB</td>
                        <td>Search latency directly impacts user experience. At 10K QPS, the 150ms difference saves 1,500 seconds of cumulative user wait time per second. The operational cost of a second system is fixed; the latency benefit scales with traffic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Grounded captioning over free-form</td>
                        <td>Hallucination rate drops from 12% to 2%, dramatically improving search precision</td>
                        <td>Captions are less creative/descriptive, depend on detection quality (if detection misses an object, caption will too)</td>
                        <td>For a search platform, precision matters more than creative description. A hallucinated "surfing" caption for a beach walking video would return incorrect search results, eroding user trust.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Product Quantization for vectors</td>
                        <td>16x memory reduction (45TB to 2.8TB), 5x fewer nodes needed</td>
                        <td>3-5% recall loss on ANN queries</td>
                        <td>At 300 nodes for uncompressed vs 60 nodes for PQ, the savings are ~$2M/year in infrastructure. The 3-5% recall loss means some marginally relevant results are missed, but top results (which users actually click) are unaffected.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost Reality Check</strong>
                    <br />
                    This system costs approximately <strong>$500K-$700K per day</strong> to operate at
                    YouTube scale (GPU compute + storage + serving infrastructure). That is $180M-$255M
                    per year. This is why only companies with massive video advertising revenue (YouTube,
                    TikTok, Meta) can afford to build this. For smaller companies, the architecture scales
                    down: use lighter models (YOLOv8-M), process fewer frames (0.2fps), use managed
                    services (AWS Rekognition at $0.10/min of video), and skip the vector DB in favor
                    of Elasticsearch dense vector search. The architecture principles remain the same;
                    the scale changes.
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
                  <li><span>1.</span>"Scaling Video Understanding at YouTube" - Google AI Blog (2024)</li>
                  <li><span>2.</span>"BLIP-2: Bootstrapping Language-Image Pre-training" - Salesforce Research (Li et al., 2023)</li>
                  <li><span>3.</span>"YOLOv8: Ultralytics Next-Generation Object Detection" - Ultralytics Documentation</li>
                  <li><span>4.</span>"Milvus: A Purpose-Built Vector Database" - Zilliz (Wang et al., 2021)</li>
                  <li><span>5.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters 10-11 on batch and stream processing</li>
                  <li><span>6.</span>"TransNetV2: Shot Boundary Detection Neural Network" - Souček and Lokoč (2020)</li>
                  <li><span>7.</span>"Approximate Nearest Neighbor Search in High Dimensions" - Andoni and Indyk (2018)</li>
                  <li><span>8.</span>"ByteTrack: Multi-Object Tracking by Associating Every Detection Box" - Zhang et al. (2022)</li>
                  <li><span>9.</span>"Building a Feature Store" - Feast Documentation and Tecton Architecture Guide</li>
                  <li><span>10.</span>"GPU Cluster Management at Scale" - NVIDIA Technical Blog (2024)</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 's3', name: 'AWS S3', icon: '🪣' },
                    { id: 'elasticsearch', name: 'Elasticsearch', icon: '🔍' },
                    { id: 'pytorch', name: 'PyTorch', icon: '🔥' },
                    { id: 'tensorflow', name: 'TensorFlow', icon: '🧠' },
                    { id: 'spark', name: 'Apache Spark', icon: '✨' },
                    { id: 'flink', name: 'Apache Flink', icon: '🌊' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'cassandra', name: 'Cassandra', icon: '👁️' },
                    { id: 'postgresql', name: 'PostgreSQL', icon: '🐘' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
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

export default VideoUnderstandingPlatform;
