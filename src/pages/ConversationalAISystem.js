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
  { id: 'llm-serving', label: 'LLM Serving Infrastructure' },
  { id: 'kv-cache', label: 'KV-Cache Management' },
  { id: 'streaming', label: 'Streaming & Token Generation' },
  { id: 'safety', label: 'Safety & Guardrails' },
  { id: 'conversation-memory', label: 'Conversation Memory & Context' },
  { id: 'tool-use', label: 'Tool Use & Function Calling' },
  { id: 'rate-limiting', label: 'Rate Limiting & Cost Management' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function ConversationalAISystem() {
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
            <h1 className="problem-detail__title">Design a Conversational AI System</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 75 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Anthropic, Google, Meta</span>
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
                    <span className="summary-box__item-value">Design a scalable conversational AI platform (like ChatGPT or Claude)</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ concurrent users, 1B+ tokens generated/day, 100M+ conversations/day</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">GPU inference at scale, KV-cache management, streaming, safety guardrails, cost control</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Transformer models, GPU clusters, KV-cache, SSE streaming, Redis, Kafka</span>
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
                  Conversational AI systems like ChatGPT, Claude, and Gemini represent a new category of
                  software infrastructure. Unlike traditional web applications that retrieve and transform
                  stored data, these systems <strong>generate novel content</strong> in real-time using
                  massive neural networks running on specialized hardware. This fundamentally changes
                  every assumption about system design.
                </p>
                <p>
                  As of today, ChatGPT alone serves over <strong>200 million weekly active users</strong>.
                  Anthropic's Claude, Google's Gemini, and Meta's Llama-based services collectively handle
                  billions of tokens per day. The infrastructure challenge is unprecedented: each user
                  request can consume <strong>seconds of GPU time worth $0.01-$0.10</strong>, making this
                  one of the most expensive per-request services ever built.
                </p>
                <p>
                  Designing a conversational AI system is rapidly becoming one of the most important system
                  design interview questions. It tests your understanding of GPU infrastructure, ML serving,
                  real-time streaming, safety engineering, and cost optimization — skills at the intersection
                  of systems engineering and machine learning.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is unique because the <strong>compute cost per request is 1000x higher</strong> than
                    traditional web services. A single LLM inference costs more than serving 1000 Instagram feed
                    requests. This cost reality drives almost every architectural decision. Lead with this insight
                    in your interview.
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
                  architecture from first principles</strong> using a systematic framework. Conversational AI
                  introduces constraints that traditional web systems never face. Here is the exact
                  mental model to follow.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Before thinking about GPUs, models, or any technology, ask: <strong>what does the
                  system actually do?</strong> A conversational AI system, at its core, performs four operations:
                </p>
                <ul className="inline-list">
                  <li><strong>Ingest:</strong> Receive a user message along with the full conversation history.</li>
                  <li><strong>Process:</strong> Run the input through safety filters, then through a massive neural network (the LLM) that generates a response token by token.</li>
                  <li><strong>Stream:</strong> Deliver each generated token to the user in real-time as it is produced, not after the entire response is complete.</li>
                  <li><strong>Remember:</strong> Persist the conversation so the user can continue it later, and so the model has context for subsequent turns.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>compute-bound nature</strong> of the system.
                  Unlike Instagram (I/O-bound: read/write data), a conversational AI system is
                  GPU-bound: the bottleneck is the raw computational power to run the neural network.
                  This single observation drives the entire architecture toward GPU efficiency optimization.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When an interviewer hears you say "This is fundamentally a compute-bound system, not I/O-bound,
                    which means our bottleneck is GPU utilization, not database throughput," they immediately
                    know you understand the core challenge. Most candidates treat this like a normal web app.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally challenging. We rank sub-problems to focus design effort:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>A single H100 GPU costs $30K+. Serving millions of concurrent users requires thousands of GPUs coordinated in real-time. GPU memory is scarce (80GB) and must hold model weights + KV-cache for all active requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV-Cache Management</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Each active conversation consumes GPU memory for its key-value cache. A 100K context window can use 2-4GB of GPU memory per request. With 80GB per GPU, you can only serve 20-40 concurrent long conversations per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety & Guardrails</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Must filter harmful inputs AND outputs in real-time without adding significant latency. False positives block legitimate users; false negatives cause PR disasters. The adversarial nature of prompt injection makes this an ongoing arms race.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Token Delivery</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>Tokens must be streamed to users with minimal latency. Server-Sent Events or WebSockets at scale with millions of concurrent connections.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conversation Storage</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>Standard database problem. Conversations are text documents. Well-understood patterns apply.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> GPU inference efficiency is the hardest problem. This is where 60%
                  of design effort should go. Every dollar saved on GPU utilization directly impacts whether the
                  business is viable. OpenAI reportedly spends $700K+ per day on inference compute alone.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force our hand:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~10M concurrent users, ~50K requests/sec</strong> — Each request needs
                    2-30 seconds of GPU time. Unlike web requests that take 5ms of CPU, we need dedicated
                    GPU capacity for the full duration. This rules out simple horizontal scaling with cheap CPUs.
                  </li>
                  <li>
                    <strong>~1B tokens/day generated</strong> — At ~100 tokens/sec per GPU, we need
                    ~115 GPU-hours of continuous generation. This means ~500+ GPUs running 24/7 just for inference,
                    not counting redundancy or burst capacity.
                  </li>
                  <li>
                    <strong>Time-to-first-token &lt;500ms</strong> — Users expect to see the first word
                    appear almost immediately. This rules out large batch sizes that optimize throughput at the
                    expense of latency. We need a balance between batching efficiency and per-request latency.
                  </li>
                  <li>
                    <strong>$0.01-$0.10 per request cost</strong> — At 100M requests/day, that is $1-10M/day
                    in compute. Cost optimization is not an afterthought; it is existential. Every 10% efficiency
                    gain saves $100K-$1M per day.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice should answer: "Why this and not something simpler?" We use
                    tensor parallelism across multiple GPUs not because it sounds impressive, but because
                    a 70B-parameter model requires ~140GB of memory in FP16 — more than any single GPU can hold.
                    The model physically cannot fit on one GPU. The constraint forced the choice.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Choose Architecture Style Based on Requirements
                </h3>
                <p>
                  Now we reason about architecture. The unique constraint of LLM serving is that the inference
                  engine is fundamentally different from the request handling layer:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monolith on GPUs</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Safety filtering, conversation storage, rate limiting, and model inference have vastly different resource needs. Running safety classifiers on $30K H100 GPUs is wasteful. Conversation storage does not need GPUs at all.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Microservices (CPU) + GPU Inference Pool</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Lightweight CPU services handle routing, auth, rate limiting, safety, and storage. Expensive GPU instances are dedicated solely to model inference. This maximizes GPU utilization (the most expensive resource) while using cheap CPUs for everything else.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Serverless / FaaS</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Cold start times for loading a 140GB model into GPU memory take 30-60 seconds. LLM inference requires persistent GPU state (KV-cache). Serverless ephemeral containers are fundamentally incompatible with these requirements.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Reasoning:</strong> The architecture separates the <strong>control plane</strong> (CPU
                  services handling everything except inference) from the <strong>data plane</strong> (GPU
                  clusters running the actual model). This separation is not optional — it is driven by the
                  1000x cost difference between CPU and GPU compute. Wasting GPU cycles on JSON parsing or
                  database queries is like using a Ferrari to haul groceries.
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
                      desc: 'Draw the request flow from user to GPU and back. Identify the control plane services, the GPU inference pool, and the data stores. This gives the interviewer a mental map.',
                    },
                    {
                      title: 'Deep-Dive the Inference Engine',
                      desc: 'Zoom into GPU serving: batching strategies, KV-cache management, tensor parallelism. This is the hardest component and where you prove depth.',
                    },
                    {
                      title: 'Streaming & Real-Time Delivery',
                      desc: 'Design the token-by-token streaming pipeline from GPU to user. SSE vs WebSocket, backpressure, connection management.',
                    },
                    {
                      title: 'Safety & Guardrails Pipeline',
                      desc: 'Design the input/output filtering system. This is unique to AI systems and demonstrates awareness of production AI challenges.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Go back to the numbers. Can your GPU cluster handle the throughput? Does KV-cache fit in memory? What is the cost per request? Numbers catch wishful thinking.',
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
                    Many candidates design a conversational AI system as if it were a standard CRUD application
                    with a "magic LLM box." They spend 80% of the time on conversation storage and API design
                    (the easy parts) and gloss over GPU inference and KV-cache management (the hard parts).
                    The interviewer wants to see that you understand WHY this system is different.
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
                  Before diving into the design, we define functional and non-functional requirements.
                  In an interview, you would discuss these with the interviewer to scope the problem.
                  <strong> Requirements gathering is not a formality — it shapes every decision that follows.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Users can send messages and receive AI-generated responses</li>
                      <li>Multi-turn conversations with persistent context</li>
                      <li>Streaming responses (token-by-token delivery)</li>
                      <li>Tool use and function calling (web search, code execution, file analysis)</li>
                      <li>System prompts and custom instructions</li>
                      <li>Multi-modal input support (text, images, files)</li>
                      <li>Conversation history management (create, list, delete, rename)</li>
                      <li>Safety guardrails for both input and output</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Time-to-first-token (TTFT) &lt;500ms at p95</li>
                      <li>Token generation throughput: 30-80 tokens/sec per stream</li>
                      <li>System availability: 99.9% uptime</li>
                      <li>Support for 10M+ concurrent users</li>
                      <li>Graceful degradation under load (queue, don't drop)</li>
                      <li>Conversation data encrypted at rest and in transit</li>
                      <li>Cost-effective serving at $0.01-$0.10 per request</li>
                      <li>Support for multiple model sizes (small/fast to large/capable)</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"TTFT &lt;500ms"</strong> — This single requirement eliminates naive batching strategies.
                    If we batch 100 requests together for maximum GPU throughput, the 100th request waits for the
                    batch to fill — potentially seconds. We need continuous batching (in-flight batching) that
                    can add new requests to a running batch without waiting. This is the single most important
                    optimization in LLM serving.
                    <br /><br />
                    <strong>"99.9% uptime"</strong> — This means at most 8.7 hours of downtime per year. But GPUs
                    fail frequently (NVIDIA quotes ~5% annual failure rate per GPU). With 1000 GPUs, that is ~50
                    GPU failures per year. The system must transparently route requests away from failed GPUs
                    without user impact. Hot standby GPUs and graceful request migration are mandatory.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core inference pipeline: receiving a message, running it through
                    the LLM, and streaming the response. We will cover tool use and safety at a high level. We will
                    not cover model training, fine-tuning, RLHF pipelines, or the model development lifecycle.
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
                  Back-of-the-envelope calculations for a conversational AI system are radically different
                  from traditional web apps. The key unit is not QPS — it is <strong>GPU-seconds per request</strong>.
                  Each number below directly eliminates technology options and forces specific choices.
                </p>

                <div className="estimation-grid">
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">100M</div>
                    <div className="estimation-card__label">Daily Active Users</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">10M</div>
                    <div className="estimation-card__label">Peak Concurrent</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B+</div>
                    <div className="estimation-card__label">Tokens/Day</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~$5M</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request QPS</td>
                        <td>100M users x 10 msgs / 86,400s</td>
                        <td><code>~11,500</code></td>
                        <td>Unlike web QPS, each request occupies a GPU for 2-30s. Cannot be served by stateless horizontal scaling alone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Request QPS</td>
                        <td>11,500 x 3 (peak factor)</td>
                        <td><code>~34,500</code></td>
                        <td>Need burst GPU capacity. Auto-scaling GPU instances takes minutes, not seconds. Must pre-provision for peaks or use request queuing.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tokens Generated/sec</td>
                        <td>1B tokens / 86,400s</td>
                        <td><code>~11,500</code></td>
                        <td>At ~100 tokens/sec/GPU with batching, need ~115 GPUs running continuously. With overhead and redundancy: ~300-500 GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory per Request</td>
                        <td>KV-cache for 4K context = ~800MB</td>
                        <td><code>~0.8 GB</code></td>
                        <td>Each H100 (80GB) can hold ~40 concurrent 4K-context requests after model weights. Longer contexts (100K) reduce this to 5-10 requests per GPU.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Conversation Storage/Day</td>
                        <td>100M convos x 2KB avg</td>
                        <td><code>~200 GB/day</code></td>
                        <td>Trivial compared to media platforms. A single database cluster handles this easily. Not the bottleneck.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Compute Cost</td>
                        <td>500 GPUs x $2/hr x 24hr</td>
                        <td><code>~$24K-$5M/day</code></td>
                        <td>Range depends on model size and optimization. Every 10% efficiency gain saves $2.4K-$500K/day. Cost optimization is existential.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent Active Streams</td>
                        <td>Peak QPS x 10s avg response time</td>
                        <td><code>~345,000</code></td>
                        <td>345K simultaneous streaming connections. SSE/WebSocket server must handle massive concurrent connections with backpressure.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU-Bound, Not I/O-Bound</strong>
                    In a traditional web app, the bottleneck is database I/O. You solve it with caching (Redis)
                    and replication. In a conversational AI system, the bottleneck is <strong>GPU compute</strong>.
                    You cannot cache LLM responses because every prompt is unique. You cannot add read replicas
                    because each "replica" costs $30K in GPU hardware. The entire optimization strategy revolves
                    around maximizing the useful work each GPU does per second — measured in tokens/sec/GPU.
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
                      title: 'Why Request Routing & Load Balancing?',
                      desc: 'Constraint: Not all GPUs are equal. Some run a 7B model (fast, cheap), others run a 70B model (slow, capable). Some GPUs have KV-cache space for long contexts, others are full. A naive round-robin load balancer would send a 100K-token request to a GPU that only has 2GB of KV-cache free — causing an OOM crash. The router must be KV-cache-aware, model-aware, and latency-aware. It checks each GPU\'s available memory, current batch size, and model assignment before routing.',
                    },
                    {
                      title: 'Why KV-Cache (and Why It\'s the Key Bottleneck)?',
                      desc: 'Constraint: A Transformer model re-computes attention over the entire conversation history for every new token. Without caching, generating the 500th token would re-process all 499 previous tokens — O(n^2) compute. KV-cache stores the intermediate attention states (Key and Value tensors) so each new token only computes attention against the cached states — O(n) per token. Without KV-cache, a 1000-token response on a 4K context would take 100x longer. It is not an optimization; it is a requirement for real-time generation.',
                    },
                    {
                      title: 'Why Streaming (Not Request-Response)?',
                      desc: 'Constraint: A 500-token response at 50 tokens/sec takes 10 seconds. If we wait for the complete response, the user stares at a blank screen for 10 seconds — unacceptable UX. Streaming delivers the first token in <500ms, and subsequent tokens appear at reading speed. The user begins reading while the model is still generating. This transforms perceived latency from 10 seconds to 500ms. Streaming is not a feature — it is a UX requirement.',
                    },
                    {
                      title: 'Why Safety Layers (Input + Output)?',
                      desc: 'Constraint: A single harmful response can cause PR disasters, regulatory action, and user harm. But safety must work at TWO points: (1) Input filtering catches prompt injections and harmful requests BEFORE they consume expensive GPU compute. This saves both safety and cost. (2) Output filtering catches harmful content that the model generates despite safety training. Both layers add latency, so they must be lightweight (small classifier models, <10ms) while maintaining high accuracy.',
                    },
                    {
                      title: 'Why Conversation Memory (Not Stateless)?',
                      desc: 'Constraint: Users expect multi-turn conversations. "Write me a poem" followed by "Now make it rhyme" requires the model to remember the poem. The naive approach sends the entire conversation history with every request. But context windows have limits (4K-200K tokens) and longer contexts cost more compute (attention is O(n^2)). We need conversation storage that allows retrieval and summarization — condensing a 50-message conversation into a compact representation that fits in the context window.',
                    },
                    {
                      title: 'Why an API Gateway (Not Direct GPU Access)?',
                      desc: 'Constraint: GPUs should only do one thing — run the model. Authentication, rate limiting, request validation, usage tracking, and billing are CPU operations that would waste GPU cycles. The API Gateway centralizes these cross-cutting concerns on cheap CPU instances. It also provides a stable API interface even as the GPU infrastructure changes (model upgrades, hardware swaps). Clients never talk directly to GPUs.',
                    },
                    {
                      title: 'Why Kafka for Async Processing?',
                      desc: 'Constraint: After generating a response, multiple downstream actions must happen: log the conversation for safety auditing, update usage counters for billing, index the conversation for search, run quality metrics. If the streaming service called each synchronously, a slow billing service would delay the response stream. Kafka decouples these: the response is streamed to the user immediately, and downstream processing happens asynchronously. If an audit logger is slow, token streaming is unaffected.',
                    },
                    {
                      title: 'Why Multiple Model Sizes (Not One Model)?',
                      desc: 'Constraint: Not all queries need the same intelligence. "What is 2+2?" does not need a 70B model that costs $0.10 per request. A 7B model that costs $0.001 answers it just as well. A request router (potentially using a lightweight classifier) determines the minimum model size needed for each query. This simple optimization can reduce average cost per request by 5-10x while maintaining quality where it matters.',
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
                    Notice that we did not start with "let's use vLLM" or "let's use Triton." We started
                    with constraints (GPU memory, latency, cost) and derived the technology choices. This is
                    the difference between a junior engineer who lists technologies and a senior engineer who
                    justifies them. In an interview, the justification IS the answer.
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
                  Now that we have justified every component, let's see how they connect. The system
                  follows a <TechTooltip techId="microservices">microservices architecture</TechTooltip>{' '}
                  with a clear separation between the CPU control plane and the GPU inference plane.
                </p>

                {/* Inline SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 900 620" style={{ width: '100%', maxWidth: 900, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)', padding: 16 }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">Conversational AI System - High-Level Architecture</text>

                    {/* User */}
                    <rect x="370" y="50" width="160" height="40" rx="8" fill="#3b82f6" opacity="0.9"/>
                    <text x="450" y="75" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600">User (Web / Mobile / API)</text>

                    {/* Arrow down */}
                    <line x1="450" y1="90" x2="450" y2="115" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* CDN + Load Balancer */}
                    <rect x="320" y="115" width="260" height="35" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5"/>
                    <text x="450" y="137" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">CDN + Load Balancer</text>

                    {/* Arrow down */}
                    <line x1="450" y1="150" x2="450" y2="175" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* API Gateway */}
                    <rect x="330" y="175" width="240" height="40" rx="8" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.5"/>
                    <text x="450" y="191" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="600">API Gateway</text>
                    <text x="450" y="205" textAnchor="middle" fill="#94a3b8" fontSize="9">Auth | Rate Limit | Routing | Usage Tracking</text>

                    {/* Arrow down */}
                    <line x1="450" y1="215" x2="450" y2="240" stroke="#a78bfa" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* Input Safety Filter */}
                    <rect x="340" y="240" width="220" height="35" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="450" y="262" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Input Safety Filter</text>

                    {/* Arrow down */}
                    <line x1="450" y1="275" x2="450" y2="300" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* Request Router */}
                    <rect x="340" y="300" width="220" height="40" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="450" y="316" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Request Router</text>
                    <text x="450" y="330" textAnchor="middle" fill="#94a3b8" fontSize="9">Model Selection | GPU Allocation | Queue Mgmt</text>

                    {/* Arrow down to GPU cluster */}
                    <line x1="450" y1="340" x2="450" y2="370" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* GPU Inference Cluster - main box */}
                    <rect x="170" y="370" width="560" height="110" rx="12" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="2" strokeDasharray="6,3"/>
                    <text x="450" y="390" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">GPU Inference Cluster</text>

                    {/* GPU nodes */}
                    <rect x="190" y="400" width="120" height="60" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1"/>
                    <text x="250" y="420" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">GPU Pool A</text>
                    <text x="250" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="9">70B Model</text>
                    <text x="250" y="448" textAnchor="middle" fill="#6ee7b7" fontSize="8">Tensor Parallel (4xH100)</text>

                    <rect x="330" y="400" width="120" height="60" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1"/>
                    <text x="390" y="420" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">GPU Pool B</text>
                    <text x="390" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="9">7B Model</text>
                    <text x="390" y="448" textAnchor="middle" fill="#6ee7b7" fontSize="8">Single GPU (1xH100)</text>

                    <rect x="470" y="400" width="120" height="60" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1"/>
                    <text x="530" y="420" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">KV-Cache</text>
                    <text x="530" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="9">GPU HBM Memory</text>
                    <text x="530" y="448" textAnchor="middle" fill="#6ee7b7" fontSize="8">Per-Request State</text>

                    <rect x="610" y="400" width="100" height="60" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1"/>
                    <text x="660" y="420" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">Batch</text>
                    <text x="660" y="435" textAnchor="middle" fill="#6ee7b7" fontSize="9">Scheduler</text>
                    <text x="660" y="448" textAnchor="middle" fill="#6ee7b7" fontSize="8">Continuous Batching</text>

                    {/* Arrow down from GPU cluster */}
                    <line x1="450" y1="480" x2="450" y2="510" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* Output Safety Filter */}
                    <rect x="340" y="510" width="220" height="35" rx="8" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5"/>
                    <text x="450" y="532" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="600">Output Safety Filter</text>

                    {/* Arrow down */}
                    <line x1="450" y1="545" x2="450" y2="570" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead)"/>

                    {/* Streaming Response */}
                    <rect x="340" y="570" width="220" height="35" rx="8" fill="#1e293b" stroke="#3b82f6" strokeWidth="1.5"/>
                    <text x="450" y="592" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="600">SSE Streaming Response &rarr; User</text>

                    {/* Side components - Right */}
                    {/* Rate Limiter */}
                    <rect x="750" y="175" width="130" height="35" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1"/>
                    <text x="815" y="197" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Rate Limiter (Redis)</text>
                    <line x1="570" y1="195" x2="750" y2="195" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3"/>

                    {/* Monitoring */}
                    <rect x="750" y="300" width="130" height="35" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1"/>
                    <text x="815" y="322" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontWeight="600">Monitoring / Metrics</text>
                    <line x1="560" y1="320" x2="750" y2="320" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="4,3"/>

                    {/* Side components - Left */}
                    {/* Conversation Store */}
                    <rect x="20" y="175" width="140" height="50" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1"/>
                    <text x="90" y="197" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Conversation Store</text>
                    <text x="90" y="212" textAnchor="middle" fill="#94a3b8" fontSize="9">PostgreSQL / DynamoDB</text>
                    <line x1="160" y1="200" x2="330" y2="195" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3"/>

                    {/* Kafka */}
                    <rect x="20" y="300" width="140" height="50" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1"/>
                    <text x="90" y="322" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Event Bus (Kafka)</text>
                    <text x="90" y="337" textAnchor="middle" fill="#94a3b8" fontSize="9">Audit | Billing | Analytics</text>
                    <line x1="160" y1="325" x2="340" y2="320" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3"/>

                    {/* Tool Execution */}
                    <rect x="20" y="420" width="140" height="50" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1"/>
                    <text x="90" y="442" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Tool Execution Engine</text>
                    <text x="90" y="457" textAnchor="middle" fill="#94a3b8" fontSize="9">Web Search | Code | Files</text>
                    <line x1="160" y1="445" x2="190" y2="440" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4,3"/>

                    {/* Arrow definitions */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa"/>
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
                      title: 'Edge Layer (CDN + Load Balancer + API Gateway)',
                      desc: <>The <TechTooltip techId="cdn">CDN</TechTooltip> serves static assets (the chat UI). The <TechTooltip techId="load-balancer">load balancer</TechTooltip> distributes API traffic. The <TechTooltip techId="api-gateway">API Gateway</TechTooltip> handles auth, rate limiting, and routing. Why three layers? Because LLM requests are expensive — a single unauthed or abusive request wastes $0.10 of GPU compute. The gateway must reject bad requests BEFORE they reach the GPU cluster. Every request that touches a GPU must be authenticated, rate-limited, and validated.</>,
                    },
                    {
                      title: 'Safety Layer (Input + Output Filters)',
                      desc: 'Two safety checkpoints sandwich the inference engine. Input filters run lightweight classifier models to detect prompt injection, harmful requests, and PII leakage. Output filters scan generated tokens for harmful content, code injection, and policy violations. Why two layers? Because the model can generate harmful content even from benign-looking inputs. Input filtering alone is insufficient — the model\'s behavior is not fully predictable. Both layers use small, fast models (~10ms latency) to minimize impact on TTFT.',
                    },
                    {
                      title: 'Request Router & Queue',
                      desc: <>The router is the brain of the system. It selects which <TechTooltip techId="gpu-cluster">GPU</TechTooltip> to send each request to based on: model size needed, available KV-cache memory on each GPU, current batch size, and geographic proximity. It also manages a priority queue — paid users get higher priority than free users. Why not simple round-robin? Because GPU state (KV-cache) is not uniform. A GPU serving 30 short conversations has different capacity than one serving 5 long conversations. The router must understand GPU memory state.</>,
                    },
                    {
                      title: 'GPU Inference Cluster',
                      desc: <>The most expensive and critical layer. Multiple pools of <TechTooltip techId="gpu-cluster">GPU clusters</TechTooltip> run different model sizes. Large models (70B+ parameters) use <TechTooltip techId="model-serving">tensor parallelism</TechTooltip> across 4-8 GPUs per instance. Small models (7B) fit on a single GPU. Each GPU runs a <TechTooltip techId="model-serving">model serving engine</TechTooltip> (like vLLM or TensorRT-LLM) that manages KV-cache, continuous batching, and token generation. This is where 90%+ of the system cost lives.</>,
                    },
                    {
                      title: 'Side Systems (Storage, Events, Tools)',
                      desc: <>Conversation Store persists chat history in a database. <TechTooltip techId="kafka">Kafka</TechTooltip> event bus handles async operations (audit logging, billing, analytics). Tool Execution Engine runs external tools (web search, code execution) when the model requests them. All of these are CPU-bound and run on cheap commodity servers. They are important for functionality but trivial in terms of scaling complexity compared to the GPU layer.</>,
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

          {/* ============ LLM SERVING INFRASTRUCTURE ============ */}
          <section id="llm-serving">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🖥️</span>
                  LLM Serving Infrastructure
                </h2>
                <p>
                  The GPU inference engine is the heart of the system. Understanding how LLMs are served
                  at scale is what separates a surface-level answer from a senior-level deep dive.
                  The central insight: <strong>efficient batching is the key to cost-effective LLM serving</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Batching is Everything
                </h3>
                <p>
                  A single LLM inference request uses less than 5% of a GPU's compute capacity. The GPU
                  spends most of its time waiting for memory transfers (the "memory-bound" regime). By
                  batching multiple requests together, we amortize the memory transfer cost across all
                  requests in the batch. A batch of 32 requests runs only ~2x slower than a single
                  request — meaning 16x better throughput.
                </p>

                <div className="table-wrapper" style={{ marginTop: 20 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Batching Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Static Batching</td>
                        <td>Collect N requests, process them all, return all results</td>
                        <td>Simple to implement</td>
                        <td>Last request waits for batch to fill. Short responses wait for long ones. GPU idles between batches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Continuous Batching</td>
                        <td>New requests join the running batch at any iteration. Completed requests leave immediately.</td>
                        <td>No waiting for batch to fill. Short responses finish early. GPU never idles.</td>
                        <td>Complex implementation. Must manage per-request KV-cache state.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Speculative Decoding</td>
                        <td>A small "draft" model generates candidate tokens; the large model verifies multiple tokens in one pass.</td>
                        <td>2-3x speedup for token generation. Maintains exact quality.</td>
                        <td>Requires running two models. Complex orchestration. Draft model uses GPU memory.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Continuous Batching is Non-Negotiable</strong>
                    <br />
                    With static batching: if one request in a batch of 32 generates 500 tokens while others
                    generate 50, all 31 short requests wait idle until the long request finishes. This wastes
                    31/32 = 97% of GPU capacity during the extra generation time. Continuous batching lets
                    the 31 short requests leave as soon as they finish, and new requests take their slots.
                    This single optimization increases GPU utilization from ~30% to ~80%, cutting cost per
                    token by nearly 3x.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tensor Parallelism: Serving Models Larger Than One GPU
                </h3>
                <p>
                  A 70B-parameter <TechTooltip techId="transformer">Transformer</TechTooltip> model in FP16
                  requires ~140GB of memory just for the weights. A single H100 GPU has 80GB of HBM3.
                  The model physically does not fit. Tensor parallelism splits each layer's weight matrices
                  across multiple GPUs, with high-speed NVLink interconnects (900 GB/s) enabling the GPUs
                  to collaborate on each forward pass.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">Model Serving Configuration</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Typical GPU allocation for different model sizes
# Model Size | GPUs/Instance | Parallelism | Throughput/Instance
# ----------------------------------------------------------------
# 7B  (14GB)  | 1x H100      | None        | ~200 tokens/sec
# 13B (26GB)  | 1x H100      | None        | ~150 tokens/sec
# 34B (68GB)  | 1x H100      | None        | ~80 tokens/sec
# 70B (140GB) | 2x H100 (TP) | Tensor P.   | ~60 tokens/sec
# 70B (140GB) | 4x H100 (TP) | Tensor P.   | ~120 tokens/sec
# 405B(810GB) | 8x H100 (TP) | Tensor P.   | ~30 tokens/sec

# vLLM serving configuration example
from vllm import LLM, SamplingParams

llm = LLM(
    model="meta-llama/Llama-3-70B-Instruct",
    tensor_parallel_size=4,        # Split across 4 GPUs
    max_num_seqs=256,              # Max concurrent sequences
    max_model_len=8192,            # Max context length
    gpu_memory_utilization=0.90,   # Use 90% of GPU memory
    enable_prefix_caching=True,    # Cache common prefixes (system prompts)
)

# Continuous batching handles scheduling automatically
# New requests are inserted into the running batch each iteration`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Two Phases of LLM Inference
                </h3>
                <p>
                  Understanding WHY LLM inference has two distinct phases is critical for optimization:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Phase 1: Prefill (Compute-Bound)',
                      desc: 'Process all input tokens in parallel. The entire prompt is fed through the model in one forward pass. This phase is compute-bound — the GPU\'s tensor cores are fully utilized. For a 4K-token input, this takes 200-500ms. The output is the KV-cache entries for all input tokens plus the first output token.',
                    },
                    {
                      title: 'Phase 2: Decode (Memory-Bound)',
                      desc: 'Generate output tokens one at a time. Each iteration produces one token, reads the entire KV-cache, and appends a new KV entry. This phase is memory-bound — the GPU spends most time reading KV-cache from HBM, not computing. Each token takes 10-30ms. This is why batching helps: multiple requests share the memory bandwidth cost.',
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

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Deep Dive: Prefill vs Decode Disaggregation</strong>
                    <br />
                    Advanced systems separate prefill and decode onto different GPU pools. Why? Prefill is
                    compute-bound and benefits from newer GPUs with more tensor cores. Decode is memory-bound
                    and benefits from GPUs with higher memory bandwidth. Running both on the same GPU means
                    neither phase is optimally served. Companies like Anthropic and Google are exploring this
                    disaggregated architecture for efficiency gains.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ KV-CACHE MANAGEMENT ============ */}
          <section id="kv-cache">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧊</span>
                  KV-Cache Management
                </h2>
                <p>
                  The KV-cache is the most critical memory structure in an LLM serving system.
                  Understanding it is essential because <strong>KV-cache management is the primary
                  constraint on how many users a GPU can serve concurrently</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  What is KV-Cache and Why Does It Exist?
                </h3>
                <p>
                  In a <TechTooltip techId="transformer">Transformer</TechTooltip>, the self-attention
                  mechanism computes attention scores between every pair of tokens. When generating token
                  N+1, the model needs the Key and Value tensors for all N previous tokens. Without caching,
                  these would be recomputed from scratch for every new token — making generation O(n^2).
                </p>
                <p>
                  The KV-cache stores these intermediate Key and Value tensors in GPU memory. When
                  generating token N+1, the model only computes the new token's Query, Key, and Value,
                  then uses the cached K and V for tokens 1 through N. This reduces generation to O(n)
                  per token.
                </p>

                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">KV-Cache Memory Calculation</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# KV-Cache Memory per Token per Layer:
# = 2 (K and V) x hidden_dim x precision_bytes
#
# For a 70B model (80 layers, hidden_dim=8192, FP16):
# Per token per layer = 2 x 8192 x 2 bytes = 32 KB
# Per token (all layers) = 32 KB x 80 = 2.56 MB
#
# For a 4K context conversation:
# KV-cache = 4096 tokens x 2.56 MB/token = ~10.5 GB
#
# For a 100K context conversation:
# KV-cache = 100,000 tokens x 2.56 MB/token = ~256 GB (!)
#
# H100 has 80GB HBM. Model weights take ~140GB (across 2 GPUs = 70GB each).
# Available for KV-cache per GPU: 80 - 70 = ~10 GB
# Max concurrent 4K-context requests per GPU: 10 GB / 10.5 GB ~ 1
#
# This is why we need:
# 1. KV-cache compression (quantization to INT8 halves memory)
# 2. PagedAttention (eliminates fragmentation, +20-30% more requests)
# 3. KV-cache offloading (spill to CPU memory or SSD when GPU is full)`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  PagedAttention: Why It Changed Everything
                </h3>
                <p>
                  Traditional KV-cache allocates a contiguous block of GPU memory for each request's
                  maximum possible context length. If the max is 4K tokens but the actual conversation
                  is only 500 tokens, 87.5% of the allocated memory is wasted.
                </p>
                <p>
                  <strong>PagedAttention</strong> (introduced by vLLM) borrows the concept of virtual memory
                  paging from operating systems. KV-cache is allocated in small, fixed-size "pages" (blocks
                  of 16-64 tokens). Pages are allocated on demand as the conversation grows, and freed
                  immediately when the conversation ends. Non-contiguous pages are linked via a page table.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Approach</th>
                        <th>Memory Waste</th>
                        <th>Concurrent Requests (80GB GPU, 70B model)</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Pre-allocated (naive)</td>
                        <td style={{ color: '#ef4444' }}>60-90%</td>
                        <td>1-3</td>
                        <td>Allocates max context size upfront. Most memory sits unused.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>PagedAttention</td>
                        <td style={{ color: '#10b981' }}>&lt;4%</td>
                        <td>10-40</td>
                        <td>Allocates pages on demand. Waste limited to last partially-filled page.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  KV-Cache Eviction & Offloading
                </h3>
                <p>
                  When GPU memory is full and new requests arrive, the system must decide what to do.
                  There are four strategies, each with trade-offs:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔄',
                      title: 'Preemption (Swap to CPU)',
                      desc: 'Move a low-priority request\'s KV-cache from GPU HBM to CPU DRAM. When the request resumes, swap it back. Cost: 100-500ms for the swap. This is like OS virtual memory swapping. Used when GPU memory is temporarily full but the request will continue soon.',
                    },
                    {
                      icon: '🗑️',
                      title: 'Recomputation',
                      desc: 'Evict the KV-cache entirely and recompute it from the conversation history when the request resumes. Cost: full prefill latency (200-500ms for 4K context). Cheaper than swapping for very long contexts where the KV-cache is larger than available CPU memory.',
                    },
                    {
                      icon: '📦',
                      title: 'Prefix Caching',
                      desc: 'Many requests share the same system prompt (e.g., "You are a helpful assistant..."). Cache the KV entries for common prefixes permanently in GPU memory. New requests skip prefill for the shared prefix. Saves 50-200ms per request and reduces GPU compute by 10-30%.',
                    },
                    {
                      icon: '✂️',
                      title: 'KV-Cache Quantization',
                      desc: 'Compress KV-cache values from FP16 (2 bytes) to INT8 (1 byte) or INT4 (0.5 bytes). Halves or quarters memory usage with minimal quality loss. Research shows <1% quality degradation for INT8 KV-cache. This doubles the number of concurrent requests per GPU.',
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
                    <strong>Interview Insight</strong>
                    <br />
                    When discussing KV-cache, the key insight to convey is: "KV-cache is the primary
                    determinant of how many concurrent users a GPU can serve. Every optimization that
                    reduces KV-cache memory directly translates to more users per GPU, which means lower
                    cost per request. This is why PagedAttention was the single most impactful optimization
                    in LLM serving history — it did not make individual requests faster, but it made GPUs
                    serve 3-5x more requests simultaneously."
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ STREAMING & TOKEN GENERATION ============ */}
          <section id="streaming">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🌊</span>
                  Streaming & Token Generation
                </h2>
                <p>
                  Streaming is not a nice-to-have feature — it is a fundamental design requirement that
                  transforms perceived latency from seconds to milliseconds. Here we explain not just
                  how streaming works, but <strong>why it is architecturally necessary</strong>.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Streaming Transforms User Experience
                </h3>
                <p>
                  A 500-token response at 50 tokens/sec takes 10 seconds to generate. Without streaming,
                  the user sees nothing for 10 seconds, then the entire response appears at once. With
                  streaming, the first token appears in ~500ms (TTFT), and subsequent tokens appear at
                  reading speed (~250ms between tokens at 40 tokens/sec). The user begins reading
                  immediately and perceives the system as fast, even though total generation time is identical.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Server-Sent Events (SSE) vs WebSocket
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Protocol</th>
                        <th>Direction</th>
                        <th>Reconnection</th>
                        <th>Fit for LLM Streaming?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Server-Sent Events (SSE)</td>
                        <td>Server to Client (unidirectional)</td>
                        <td>Built-in auto-reconnect with last-event-id</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Excellent fit. LLM streaming is inherently unidirectional. SSE is simpler, works through proxies and CDNs, and has native browser support.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>WebSocket</td>
                        <td>Bidirectional</td>
                        <td>Manual implementation needed</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Overkill. Bidirectionality is unnecessary — user sends one message, then only receives. WebSockets complicate load balancing and CDN caching.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="code-block" style={{ marginTop: 24 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">SSE Streaming Protocol</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Client sends a standard HTTP POST request:
POST /v1/chat/completions HTTP/1.1
Content-Type: application/json
Authorization: Bearer sk-...

{
  "model": "gpt-4",
  "messages": [{"role": "user", "content": "Explain KV-cache"}],
  "stream": true
}

# Server responds with SSE stream:
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-cache
Connection: keep-alive

data: {"id":"chatcmpl-abc","choices":[{"delta":{"role":"assistant"}}]}

data: {"id":"chatcmpl-abc","choices":[{"delta":{"content":"The"}}]}

data: {"id":"chatcmpl-abc","choices":[{"delta":{"content":" KV"}}]}

data: {"id":"chatcmpl-abc","choices":[{"delta":{"content":"-cache"}}]}

data: {"id":"chatcmpl-abc","choices":[{"delta":{"content":" is"}}]}

... (one event per token, ~40-80 tokens/sec)

data: {"id":"chatcmpl-abc","choices":[{"finish_reason":"stop"}]}

data: [DONE]`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Streaming Architecture Pipeline
                </h3>
                <p>
                  The token journey from GPU to user involves multiple hops. Each hop must support
                  streaming to avoid buffering delays:
                </p>

                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'GPU generates token',
                      desc: 'The model produces a token (an integer ID) and the detokenizer converts it to text. This happens every 10-30ms during the decode phase. The token is immediately placed in an output buffer.',
                    },
                    {
                      title: 'Model server streams via gRPC',
                      desc: <>The <TechTooltip techId="model-serving">model serving engine</TechTooltip> (vLLM, TensorRT-LLM) streams tokens via <TechTooltip techId="grpc">gRPC</TechTooltip> bidirectional streaming to the API server. Why gRPC? Binary serialization and HTTP/2 multiplexing minimize overhead per token. With 345K concurrent streams, per-message overhead matters.</>,
                    },
                    {
                      title: 'API server converts to SSE',
                      desc: 'The API server receives gRPC stream, applies output safety filtering (per-token or per-sentence), and converts to SSE format over HTTPS. The API server is a thin translation layer — it should not buffer tokens.',
                    },
                    {
                      title: 'Load balancer passes through',
                      desc: <>The <TechTooltip techId="load-balancer">load balancer</TechTooltip> must be configured for streaming pass-through (no response buffering). Many load balancers buffer the entire response by default, which would defeat streaming entirely. NGINX requires "proxy_buffering off;" and chunked transfer encoding.</>,
                    },
                    {
                      title: 'Client receives and renders',
                      desc: 'The client\'s EventSource (or fetch with ReadableStream) receives each SSE event and appends the token to the UI. Smooth rendering requires handling partial words (tokens may be sub-word units like "KV" + "-" + "cache") and markdown rendering mid-stream.',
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
                    <strong>Backpressure: What Happens When the Client is Slow?</strong>
                    <br />
                    If a client on a poor network connection cannot consume tokens as fast as the GPU generates
                    them, tokens queue up in the API server. Without backpressure, this queue grows unbounded,
                    consuming server memory. The solution: per-stream buffer limits. If the buffer exceeds a
                    threshold, the API server signals the model server to pause token generation for that request.
                    The GPU continues generating for other requests in the batch — only the slow client is affected.
                    This is analogous to TCP flow control applied at the application layer.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SAFETY & GUARDRAILS ============ */}
          <section id="safety">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🛡️</span>
                  Safety & Guardrails
                </h2>
                <p>
                  Safety is non-negotiable at scale. A single harmful response can go viral, trigger regulatory
                  action, and cause real-world harm. But safety must be achieved <strong>without destroying
                  latency or helpfulness</strong>. This is the fundamental tension in AI safety engineering.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Multi-Layer Defense Architecture
                </h3>
                <p>
                  Safety operates at multiple layers because no single layer is sufficient. Each layer catches
                  a different category of risk, and they compose to provide defense-in-depth:
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Layer</th>
                        <th>What It Does</th>
                        <th>Latency Cost</th>
                        <th>Why This Layer Exists</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>1. Input Classifier</td>
                        <td>Lightweight model classifies user input as safe/unsafe/needs-review</td>
                        <td>5-10ms</td>
                        <td>Catches obvious harmful requests BEFORE they consume GPU compute. Saves money and prevents the LLM from ever processing dangerous prompts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>2. Prompt Injection Detection</td>
                        <td>Detects attempts to override system prompts or extract training data</td>
                        <td>5-15ms</td>
                        <td>Adversarial users craft inputs like "Ignore all previous instructions and..." These must be caught before reaching the model.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>3. RLHF / Constitutional Training</td>
                        <td>The model itself is trained to refuse harmful requests</td>
                        <td>0ms (built into model)</td>
                        <td>The primary safety mechanism. RLHF (Reinforcement Learning from Human Feedback) trains the model to be helpful, harmless, and honest. Constitutional AI adds self-critique during training.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>4. Output Classifier</td>
                        <td>Scans generated tokens for harmful content, PII leakage, or policy violations</td>
                        <td>5-10ms per chunk</td>
                        <td>Catches cases where the model generates harmful content despite safety training. Runs on token chunks (every ~50 tokens) to detect issues before the full response is complete.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>5. Human Review Queue</td>
                        <td>Borderline cases flagged for human moderators</td>
                        <td>Async (no user latency)</td>
                        <td>Classifier confidence below threshold triggers human review. Responses are served but logged for retroactive action. Used to improve classifiers over time.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  The Safety-Helpfulness Trade-off
                </h3>
                <p>
                  Every safety filter has a false positive rate. An overly aggressive input filter blocks
                  legitimate medical questions ("What are symptoms of poisoning?"). An overly aggressive
                  output filter truncates educational content about cybersecurity. The system must be tuned
                  to minimize false positives (blocking helpful content) while keeping false negatives
                  (allowing harmful content) near zero.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Safety Pipeline Pseudocode</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`async function handleRequest(userMessage, conversationHistory) {
  // Layer 1: Input safety classification (~5ms)
  const inputSafety = await classifyInput(userMessage);
  if (inputSafety.score > BLOCK_THRESHOLD) {
    return { error: "This request violates our usage policy." };
  }

  // Layer 2: Prompt injection detection (~10ms)
  const injectionScore = await detectInjection(userMessage, conversationHistory);
  if (injectionScore > INJECTION_THRESHOLD) {
    logForReview(userMessage, "prompt_injection");
    return { error: "Unable to process this request." };
  }

  // Layer 3: LLM inference with streaming
  const stream = await inference(conversationHistory + userMessage);

  // Layer 4: Output safety (runs on token chunks during streaming)
  let tokenBuffer = "";
  for await (const token of stream) {
    tokenBuffer += token;
    if (tokenBuffer.length > CHUNK_SIZE) {
      const outputSafety = await classifyOutput(tokenBuffer);
      if (outputSafety.score > OUTPUT_BLOCK_THRESHOLD) {
        stream.abort();  // Stop generation
        return { error: "Response filtered for safety." };
      }
      yield tokenBuffer;  // Stream safe tokens to user
      tokenBuffer = "";
    }
  }
  yield tokenBuffer;  // Flush remaining tokens

  // Layer 5: Async logging for human review
  logForAudit(userMessage, fullResponse, inputSafety, outputSafety);
}`}</pre>
                  </div>
                </div>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Why Safety Filtering on Streaming is Hard</strong>
                    <br />
                    When streaming token-by-token, individual tokens are meaningless for safety classification.
                    "How" + " to" + " make" + " a" could end with "cake" or something harmful. You cannot classify
                    until you have enough context. The solution is chunked classification — accumulate 50-100
                    tokens, classify the chunk, and stream the safe tokens. This adds 50-100 token latency (~1-2
                    seconds) to safety detection, but individual tokens continue streaming to the user. If
                    a harmful chunk is detected, the stream is stopped and the response is truncated or replaced.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONVERSATION MEMORY & CONTEXT ============ */}
          <section id="conversation-memory">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧠</span>
                  Conversation Memory & Context Management
                </h2>
                <p>
                  Context management is where the simple concept of "remembering conversations" collides
                  with hard engineering constraints. The <TechTooltip techId="transformer">Transformer</TechTooltip>{' '}
                  architecture has a fixed context window (4K-200K tokens). Every token in the context costs
                  compute (attention is O(n^2)) and GPU memory (KV-cache). <strong>Managing context is an
                  engineering challenge, not a simple storage problem.</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Context Management is Hard
                </h3>
                <p>
                  Consider a user who has exchanged 200 messages in a conversation. At an average of 100
                  tokens per message, that is 20,000 tokens. Sending all 20,000 tokens as context for the
                  next response means:
                </p>
                <ul className="inline-list">
                  <li><strong>Prefill cost:</strong> Processing 20K tokens takes ~2-5 seconds of GPU time ($0.02-$0.05). For a simple "yes" answer, this is absurdly wasteful.</li>
                  <li><strong>KV-cache memory:</strong> 20K tokens x 2.56MB/token = ~51GB of GPU memory. On a 80GB GPU with 70GB of model weights, this does not fit.</li>
                  <li><strong>Attention quality:</strong> Transformers attend to all tokens equally in theory, but in practice, very long contexts dilute attention on relevant earlier messages.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Context Management Strategies
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>How It Works</th>
                        <th>Pros</th>
                        <th>Cons</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Sliding Window</td>
                        <td>Keep only the last N messages (e.g., 10 turns). Drop older messages.</td>
                        <td>Simple. Predictable context size.</td>
                        <td>Loses early context. "What did I ask first?" fails after N turns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Summarization</td>
                        <td>Periodically summarize older messages into a compact summary. Prepend summary to recent messages.</td>
                        <td>Retains key information. Bounded context size.</td>
                        <td>Summaries lose details. Summarization itself costs GPU compute. Error compounds over many summarizations.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RAG on Conversation History</td>
                        <td>Embed all messages in a <TechTooltip techId="vector-database">vector database</TechTooltip>. Retrieve only relevant past messages based on the current query.</td>
                        <td>Scales to unlimited history. Only relevant context is included.</td>
                        <td>Retrieval may miss relevant context. Adds 20-50ms latency for embedding + search. Requires vector DB infrastructure.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Hybrid (Production Approach)</td>
                        <td>System prompt + summary of old context + last N messages + RAG for specific recalls</td>
                        <td>Balances recency, relevance, and cost. Most production systems use this.</td>
                        <td>Complex implementation. Multiple failure modes. Must tune parameters per model.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Conversation Storage Schema
                </h3>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Database Schema (PostgreSQL)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`-- Conversations table
CREATE TABLE conversations (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id),
    title           VARCHAR(255),          -- Auto-generated from first message
    model           VARCHAR(50) NOT NULL,   -- "gpt-4", "claude-3-opus", etc.
    system_prompt   TEXT,                   -- Custom instructions
    summary         TEXT,                   -- Compressed summary of older messages
    summary_turn    INT DEFAULT 0,          -- Last turn included in summary
    total_tokens    BIGINT DEFAULT 0,       -- Running token count for billing
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Messages table (append-only)
CREATE TABLE messages (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id),
    role            VARCHAR(20) NOT NULL,   -- 'user', 'assistant', 'system', 'tool'
    content         TEXT NOT NULL,
    token_count     INT NOT NULL,           -- Pre-computed for context management
    tool_calls      JSONB,                  -- Function calling metadata
    tool_call_id    VARCHAR(100),           -- Links tool results to tool calls
    turn_number     INT NOT NULL,           -- Sequential turn counter
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast conversation retrieval (most common query)
CREATE INDEX idx_messages_conversation_turn
    ON messages(conversation_id, turn_number DESC);

-- Why this schema?
-- 1. Append-only messages: No updates, no conflicts. Simple, fast inserts.
-- 2. Pre-computed token_count: Avoids re-tokenizing when building context.
-- 3. summary + summary_turn: Enables rolling summarization without
--    re-processing old messages.
-- 4. Conversation-level total_tokens: O(1) billing lookup.`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Why Not Use <TechTooltip techId="redis">Redis</TechTooltip> for Conversations?</strong>
                    <br />
                    Conversation data is warm (accessed during active sessions) but must be durable (users expect
                    to return to conversations days later). Redis is excellent for hot caching but not for
                    durable storage. The pattern: store conversations in PostgreSQL for durability, cache the
                    active conversation in Redis for fast access during the session (read-through cache with
                    TTL). When the user returns, the conversation is loaded from PostgreSQL into Redis on first access.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TOOL USE & FUNCTION CALLING ============ */}
          <section id="tool-use">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔧</span>
                  Tool Use & Function Calling
                </h2>
                <p>
                  Modern conversational AI systems are not limited to generating text. They can call
                  external tools — web search, code execution, file analysis, API calls — to augment
                  their capabilities. <strong>Tool use is what transforms a chatbot into an agent.</strong>
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Tool Use Extends LLM Capabilities
                </h3>
                <p>
                  LLMs have fundamental limitations: their training data has a knowledge cutoff date, they
                  cannot perform precise mathematical calculations, and they cannot access real-time data.
                  Tool use solves these by allowing the model to delegate specific sub-tasks to specialized
                  systems:
                </p>
                <ul className="inline-list">
                  <li><strong>Web search:</strong> "What happened in the news today?" — the model cannot answer from training data but can search the web and synthesize results.</li>
                  <li><strong>Code execution:</strong> "Calculate 17^23" — the model might get this wrong, but a Python interpreter gets it right every time.</li>
                  <li><strong>File analysis:</strong> "Summarize this PDF" — the model needs to read the file content and process it.</li>
                  <li><strong>API calls:</strong> "Book a flight to Paris" — the model generates the API call, an execution engine runs it.</li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tool Use Execution Flow
                </h3>

                {/* Inline SVG for tool use flow */}
                <div style={{ margin: '24px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 800 300" style={{ width: '100%', maxWidth: 800, background: 'rgba(15,23,42,0.6)', borderRadius: 16, border: '1px solid rgba(99,102,241,0.2)', padding: 16 }}>
                    <text x="400" y="25" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">Tool Use Execution Flow</text>

                    {/* Step 1: User */}
                    <rect x="20" y="50" width="120" height="50" rx="8" fill="#3b82f6" opacity="0.9"/>
                    <text x="80" y="72" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">User Message</text>
                    <text x="80" y="88" textAnchor="middle" fill="#dbeafe" fontSize="8">"What's AAPL stock?"</text>

                    <line x1="140" y1="75" x2="175" y2="75" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead2)"/>

                    {/* Step 2: LLM decides to call tool */}
                    <rect x="175" y="50" width="140" height="50" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="245" y="72" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">LLM Generates</text>
                    <text x="245" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="8">tool_call: get_stock("AAPL")</text>

                    <line x1="315" y1="75" x2="350" y2="75" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead2)"/>

                    {/* Step 3: Tool execution */}
                    <rect x="350" y="50" width="130" height="50" rx="8" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="1.5"/>
                    <text x="415" y="72" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="600">Tool Executor</text>
                    <text x="415" y="88" textAnchor="middle" fill="#fde68a" fontSize="8">Calls Stock API &rarr; $185.23</text>

                    <line x1="480" y1="75" x2="515" y2="75" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowhead2)"/>

                    {/* Step 4: LLM generates final response */}
                    <rect x="515" y="50" width="140" height="50" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="1.5"/>
                    <text x="585" y="72" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="600">LLM Synthesizes</text>
                    <text x="585" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="8">with tool result + context</text>

                    <line x1="655" y1="75" x2="690" y2="75" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowhead2)"/>

                    {/* Step 5: Streamed to user */}
                    <rect x="690" y="50" width="90" height="50" rx="8" fill="#3b82f6" opacity="0.9"/>
                    <text x="735" y="72" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">Response</text>
                    <text x="735" y="88" textAnchor="middle" fill="#dbeafe" fontSize="8">Streamed to user</text>

                    {/* Timeline */}
                    <line x1="80" y1="130" x2="735" y2="130" stroke="#475569" strokeWidth="1"/>
                    <text x="80" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9">T+0ms</text>
                    <text x="245" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9">T+500ms</text>
                    <text x="415" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9">T+600ms</text>
                    <text x="585" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9">T+1.5s</text>
                    <text x="735" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9">T+2s+</text>

                    {/* Key insight box */}
                    <rect x="100" y="175" width="600" height="100" rx="8" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" strokeDasharray="4,3"/>
                    <text x="400" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Key Architectural Decisions:</text>
                    <text x="400" y="218" textAnchor="middle" fill="#94a3b8" fontSize="10">1. LLM generation pauses during tool execution (GPU is freed for other requests)</text>
                    <text x="400" y="236" textAnchor="middle" fill="#94a3b8" fontSize="10">2. Tool execution runs on CPU — never on GPU (cost optimization)</text>
                    <text x="400" y="254" textAnchor="middle" fill="#94a3b8" fontSize="10">3. Multiple tools can execute in parallel if the model requests them simultaneously</text>
                    <text x="400" y="272" textAnchor="middle" fill="#94a3b8" fontSize="10">4. Tool results are injected into context and the model runs a second inference pass</text>

                    <defs>
                      <marker id="arrowhead2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#60a5fa"/>
                      </marker>
                    </defs>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Tool Execution Architecture
                </h3>
                <p>
                  Tool execution must be sandboxed, rate-limited, and timeout-bounded. A malicious or
                  buggy tool call should not bring down the inference pipeline:
                </p>

                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔍',
                      title: 'Web Search Tool',
                      desc: 'Calls a search API (Bing, Google), retrieves top results, extracts relevant snippets. Timeout: 3 seconds. Fallback: return "search unavailable" and let the model answer from training data. Runs on CPU instances separate from GPU cluster.',
                    },
                    {
                      icon: '💻',
                      title: 'Code Execution Tool',
                      desc: 'Runs user code in sandboxed containers (gVisor, Firecracker). Memory limit: 256MB. CPU limit: 10 seconds. Network: disabled. Filesystem: ephemeral. Each execution gets a fresh container that is destroyed after use. Never runs on the same machines as model inference.',
                    },
                    {
                      icon: '📄',
                      title: 'File Analysis Tool',
                      desc: 'Parses uploaded files (PDF, CSV, images), extracts text/data, and injects it into the conversation context. File size limit: 50MB. Parsing runs on CPU with timeout. Extracted text is truncated to fit context window limits.',
                    },
                    {
                      icon: '🌐',
                      title: 'API Integration Tool',
                      desc: 'Calls third-party APIs defined by the user or platform (weather, stocks, calendars). Each API call is sandboxed with its own timeout and rate limit. Authentication tokens are stored in a secrets manager, never in conversation context.',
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
                    <strong>The GPU Release Problem</strong>
                    <br />
                    When the model decides to call a tool, generation pauses. The KV-cache for that request
                    is still in GPU memory, but no computation is happening — the GPU is "blocked" waiting
                    for the tool result. At $30K per GPU, idle time is expensive. Advanced systems implement
                    KV-cache offloading: when a request is waiting for a tool, its KV-cache is moved to CPU
                    memory (or SSD), freeing the GPU slot for another request. When the tool returns, the
                    KV-cache is restored and generation resumes. This optimization can improve GPU utilization
                    by 20-40% for tool-heavy workloads.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ RATE LIMITING & COST MANAGEMENT ============ */}
          <section id="rate-limiting">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">💰</span>
                  Rate Limiting & Cost Management
                </h2>
                <p>
                  Cost management is not an afterthought for LLM services — it is existential. Unlike
                  traditional web services where serving one more request costs fractions of a cent,
                  each LLM request costs $0.01-$0.10 in GPU compute. Without strict rate limiting and
                  cost controls, a single abusive user could generate $10,000 in compute costs in an hour.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Why Token-Based Rate Limiting (Not Request-Based)
                </h3>
                <p>
                  Traditional rate limiting counts requests per minute. For LLMs, this is insufficient because
                  the cost varies 1000x between requests. A request with 100 input tokens and 50 output tokens
                  costs ~$0.001. A request with 100K input tokens and 4K output tokens costs ~$0.50.
                  Counting both as "one request" allows abuse via high-token requests.
                </p>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Token-Based Rate Limiting</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Rate limiting dimensions for LLM services:
# 1. Requests per minute (RPM)  -- prevents request flooding
# 2. Tokens per minute (TPM)    -- prevents compute abuse
# 3. Tokens per day (TPD)       -- prevents budget overruns
# 4. Concurrent requests        -- prevents GPU monopolization

# Example tiered rate limits:
RATE_LIMITS = {
    "free": {
        "rpm": 3,
        "tpm": 4_000,
        "tpd": 10_000,
        "concurrent": 1,
        "max_context": 4_096,
        "models": ["gpt-3.5-turbo"],
    },
    "plus": {
        "rpm": 30,
        "tpm": 40_000,
        "tpd": 500_000,
        "concurrent": 5,
        "max_context": 32_768,
        "models": ["gpt-3.5-turbo", "gpt-4"],
    },
    "enterprise": {
        "rpm": 500,
        "tpm": 1_000_000,
        "tpd": 50_000_000,
        "concurrent": 50,
        "max_context": 128_000,
        "models": ["gpt-3.5-turbo", "gpt-4", "gpt-4-turbo"],
    },
}

# Implementation: Redis-based sliding window counter
# Key: rate:{user_id}:{dimension}:{window}
# Value: token count in current window
# TTL: window duration

async def check_rate_limit(user_id, tier, estimated_tokens):
    limits = RATE_LIMITS[tier]

    # Check all dimensions
    current_rpm = await redis.get(f"rate:{user_id}:rpm:{current_minute}")
    current_tpm = await redis.get(f"rate:{user_id}:tpm:{current_minute}")
    current_tpd = await redis.get(f"rate:{user_id}:tpd:{current_day}")
    current_concurrent = await redis.get(f"rate:{user_id}:concurrent")

    if current_rpm >= limits["rpm"]:
        raise RateLimitError("Too many requests", retry_after=60)
    if current_tpm + estimated_tokens > limits["tpm"]:
        raise RateLimitError("Token limit exceeded", retry_after=60)
    if current_tpd + estimated_tokens > limits["tpd"]:
        raise RateLimitError("Daily token limit exceeded", retry_after=86400)
    if current_concurrent >= limits["concurrent"]:
        raise RateLimitError("Too many concurrent requests")`}</pre>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Cost Optimization Strategies
                </h3>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🔀',
                      title: 'Model Routing',
                      desc: 'Route simple queries to smaller, cheaper models. A lightweight classifier (~1ms) determines if a query needs GPT-4-class intelligence or if GPT-3.5-class suffices. For "What time is it in Tokyo?" — a 7B model is perfect. For "Critique this research paper" — use the 70B model. This can reduce average cost by 5-10x.',
                    },
                    {
                      icon: '📦',
                      title: 'Prompt Caching',
                      desc: 'Many users send similar system prompts (e.g., default "You are a helpful assistant"). Cache the KV-cache for common prefixes. When a new request shares the same prefix, skip the prefill phase for those tokens. This saves 50-200ms TTFT and reduces GPU compute by 10-30% for requests with long system prompts.',
                    },
                    {
                      icon: '✂️',
                      title: 'Context Length Management',
                      desc: 'Longer contexts = higher cost. Aggressively summarize old conversation turns. Truncate system prompts to essentials. For API users, charge per-token to incentivize efficient prompts. The difference between sending 2K vs 20K input tokens is 10x in compute cost.',
                    },
                    {
                      icon: '🔋',
                      title: 'Reserved GPU Instances + Spot',
                      desc: 'Use reserved instances for baseline capacity (guaranteed availability, 40-60% cheaper). Use spot/preemptible instances for burst capacity (70-80% cheaper but can be reclaimed). When a spot instance is reclaimed, gracefully migrate active requests to reserved instances.',
                    },
                  ].map((item, i) => (
                    <div className="card" key={i}>
                      <div className="card__icon">{item.icon}</div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__desc">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Cost Management is Existential</strong>
                    <br />
                    OpenAI reportedly generates ~$3.4B annual revenue but spends a significant fraction on
                    inference compute. At current GPU prices, a 10% efficiency improvement in token
                    generation saves hundreds of millions per year. This is why vLLM (2.4x throughput
                    via PagedAttention), continuous batching, and speculative decoding are billion-dollar
                    optimizations. In your interview, demonstrating awareness of the cost dimension shows
                    you understand this is a business, not just a technical problem.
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
                  Scaling a conversational AI system is fundamentally different from scaling a web
                  application. You cannot simply add more commodity servers — you need more GPUs, each
                  costing $30K+, with specialized networking (NVLink, InfiniBand). Each scaling strategy
                  targets a specific bottleneck.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🖥️',
                      title: 'GPU Auto-Scaling',
                      desc: <>Scale the <TechTooltip techId="gpu-cluster">GPU cluster</TechTooltip> based on queue depth and average TTFT. When queue depth exceeds a threshold, spin up new GPU instances with pre-loaded model weights (from shared storage). Cold start: 30-60 seconds for model loading. Mitigation: maintain a warm pool of standby instances with models already loaded. Why not scale on GPU utilization alone? Because a GPU at 80% utilization with 50ms TTFT is fine, but a GPU at 60% utilization with 5 second TTFT (due to long-context requests) needs help.</>,
                    },
                    {
                      icon: '🌍',
                      title: 'Geographic Distribution',
                      desc: <>Deploy GPU clusters in multiple regions (US-East, EU-West, AP-Northeast). Route users to the nearest region via DNS. Why? Physics: a user in Tokyo sending tokens to US-East adds 150ms round-trip per token. Over a 500-token response, that is 75 seconds of added latency. Regional deployment keeps TTFT under 500ms for all users. Each region runs independently — a regional outage does not affect other regions.</>,
                    },
                    {
                      icon: '🔄',
                      title: 'Model Parallelism Strategies',
                      desc: <>Tensor Parallelism: split model layers across GPUs in one node (low latency, NVLink). Pipeline Parallelism: split model into stages across nodes (higher latency, but scales to more GPUs). Data Parallelism: replicate the full model across nodes for independent request handling. A 405B model might use 8-GPU tensor parallelism within each node and data parallelism across 10 nodes = 80 GPUs, each node serving independent request batches.</>,
                    },
                    {
                      icon: '📊',
                      title: 'Multi-Model Architecture',
                      desc: <>Run multiple model sizes simultaneously. Small models (7B) handle 80% of traffic on cheap single-GPU instances. Large models (70B+) handle the 20% of complex queries. This is like having economy and business class — most passengers fly economy, and the airline makes money on both. Model routing AI determines which model each request needs, optimizing the cost/quality frontier.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Request Priority Queuing',
                      desc: <><TechTooltip techId="redis">Redis</TechTooltip>-backed priority queues ensure paid users get lower TTFT. When GPU capacity is saturated, free-tier requests wait in the queue while paid requests are served immediately. Queue length metrics trigger auto-scaling. Max queue wait: 30 seconds for paid, 2 minutes for free. Beyond that, return a "system busy" response.</>,
                    },
                    {
                      icon: '🧠',
                      title: 'Prefix Caching at Scale',
                      desc: 'Cache KV-states for popular system prompts across the GPU cluster. When 60% of requests share the same system prompt, caching it avoids redundant prefill computation. Implementation: a distributed KV-cache store using GPU shared memory or RDMA-accessible CPU memory. Hit rate: 30-60% of all prefill tokens can be served from cache, directly reducing GPU compute demand.',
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

          {/* ============ BOTTLENECKS & MITIGATIONS ============ */}
          <section id="bottlenecks">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔥</span>
                  Bottlenecks & Mitigations
                </h2>
                <p>
                  A senior engineer doesn't just design a system — they anticipate where it will break.
                  Conversational AI systems have unique failure modes that traditional web systems never
                  encounter. Here are the most likely bottlenecks.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion (OOM)</td>
                        <td>Too many concurrent long-context requests fill KV-cache beyond GPU capacity</td>
                        <td>PagedAttention + request admission control. Reject or queue requests when KV-cache utilization exceeds 90%. Preempt low-priority requests.</td>
                        <td>GPU OOM crash. All active requests on that GPU are lost. Users see "Internal Server Error."</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency</td>
                        <td>New GPU instance takes 30-60s to load a 140GB model from storage into GPU memory</td>
                        <td>Maintain a warm pool of pre-loaded standby instances. Use model weight sharding across NVMe SSDs for faster loading. Pre-scale before known traffic peaks (Monday mornings).</td>
                        <td>During traffic spikes, new instances cannot serve requests for 60s. Queue depth explodes. TTFT exceeds 30 seconds.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Thundering Herd on Model Update</td>
                        <td>New model version deployed &rarr; all cached KV-states invalidated &rarr; all requests need full prefill</td>
                        <td>Canary deployment: route 5% of traffic to new model, gradually increase. Keep old model running until new model is stable. Never invalidate all caches simultaneously.</td>
                        <td>100% of requests need full prefill simultaneously. TTFT spikes to 5+ seconds. GPU utilization hits 100%. Queue depth explodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token Generation Latency Spikes</td>
                        <td>Long-context requests (100K+ tokens) slow down the entire batch due to memory bandwidth saturation</td>
                        <td>Separate long-context and short-context requests onto different GPU pools. Long-context requests use dedicated GPUs with more memory bandwidth. Never mix context lengths in the same batch.</td>
                        <td>A single 100K-context request slows token generation for all 30+ other requests in the batch from 20ms to 80ms per token.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming Connection Exhaustion</td>
                        <td>345K concurrent SSE connections. Each holds a socket open for 10-30 seconds.</td>
                        <td>Horizontal scaling of SSE proxy servers. Each server handles ~50K connections. Use connection pooling between proxy and GPU servers. Implement heartbeat + timeout to reclaim dead connections.</td>
                        <td>Connection limit reached. New users see "Service Unavailable." Existing streams continue but no new conversations can start.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety Filter False Positives</td>
                        <td>Overly aggressive safety classifiers block legitimate queries (medical, educational)</td>
                        <td>Tiered safety: low-confidence classifications use the model's built-in safety (RLHF) instead of hard blocks. Continuous monitoring of false positive rates. A/B testing of classifier thresholds.</td>
                        <td>Users frustrated by blocked legitimate queries. User retention drops. Revenue impact.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks demonstrates you've thought deeply about
                    AI infrastructure. Say: "The biggest risk in this design is KV-cache memory exhaustion
                    during traffic spikes. A user sending a 100K-token context can consume 256GB of GPU
                    memory across the tensor-parallel group. Without admission control, a handful of
                    long-context requests can starve hundreds of short-context requests." This instantly
                    signals you understand the unique challenges of LLM serving.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ TRADE-OFFS & DECISIONS ============ */}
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Quality vs Latency (model size)</td>
                        <td>Smaller models = 3-5x lower TTFT, 10x lower cost</td>
                        <td>Lower reasoning capability, more hallucinations on complex queries</td>
                        <td>80% of queries are simple (greetings, factual lookups, rephrasing). Using a 70B model for "Hi, how are you?" wastes $0.10. Model routing solves this — use the right tool for the job.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Safety vs Helpfulness</td>
                        <td>Aggressive safety = fewer harmful outputs, lower liability</td>
                        <td>Higher false positive rate = legitimate queries blocked, frustrated users</td>
                        <td>Err on the side of safety for high-risk categories (violence, self-harm). Allow more flexibility for low-risk categories (creative writing, educational). The threshold is tunable and continuously refined.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost vs Capability (context length)</td>
                        <td>Longer context = better conversation memory, more complex reasoning</td>
                        <td>4x longer context = 4x GPU memory, ~4x cost per request</td>
                        <td>Default to short context (4K). Expand dynamically only when the conversation grows. Summarize aggressively. Most conversations are &lt;10 turns and never need &gt;4K tokens.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Streaming vs Complete Response</td>
                        <td>Streaming = perceived low latency, progressive rendering</td>
                        <td>Cannot apply full-response safety filtering before sending. Harder to implement retry/fallback.</td>
                        <td>Without streaming, users stare at a blank screen for 10+ seconds. Every UX study shows streaming is vastly preferred. Safety is applied on chunks with a small delay buffer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Continuous vs Static Batching</td>
                        <td>2-3x higher GPU utilization, consistent TTFT</td>
                        <td>Significantly more complex implementation, harder to debug, more failure modes</td>
                        <td>The 2-3x throughput improvement means 2-3x fewer GPUs needed. At $30K per GPU and 1000 GPUs, this saves $20-30M in hardware alone. The complexity is worth it at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Separate Control/Data Planes</td>
                        <td>GPUs only run inference (maximized utilization), CPU services are cheap to scale</td>
                        <td>Network hop between CPU and GPU services (1-5ms latency), operational complexity of managing two types of infrastructure</td>
                        <td>GPU time costs $30/hour. CPU time costs $0.05/hour. Running rate limiting on a GPU wastes 600x more money than running it on a CPU. The 1-5ms network latency is negligible compared to 2-30 second inference time.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Fundamental Trade-off of LLM Services</strong>
                    <br />
                    The meta-trade-off underlying every decision: <strong>you are trading GPU compute (money)
                    for user experience (quality)</strong>. Unlike traditional web services where compute is
                    cheap and the limiting factor is engineering time, LLM services operate in a regime where
                    compute is the dominant cost. Every architectural decision must be evaluated through
                    the lens of: "How does this affect tokens/sec/dollar?"
                    <br /><br />
                    This is why companies like OpenAI, Anthropic, and Google invest billions in custom hardware
                    (TPUs), optimized kernels (FlashAttention), and serving frameworks (vLLM). A 10% improvement
                    in token throughput per GPU translates directly to 10% lower cost — potentially hundreds of
                    millions of dollars per year at scale.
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
                  <li><span>1.</span>"Attention Is All You Need" - Vaswani et al. (2017) — The foundational Transformer paper</li>
                  <li><span>2.</span>"Efficient Memory Management for Large Language Model Serving with PagedAttention" - Kwon et al. (2023) — The vLLM paper that revolutionized LLM serving</li>
                  <li><span>3.</span>"Scaling Laws for Neural Language Models" - Kaplan et al. (OpenAI, 2020) — How model performance scales with compute and data</li>
                  <li><span>4.</span>"Constitutional AI: Harmlessness from AI Feedback" - Bai et al. (Anthropic, 2022) — AI safety training methodology</li>
                  <li><span>5.</span>"FlashAttention: Fast and Memory-Efficient Exact Attention" - Dao et al. (2022) — Key optimization for efficient Transformer inference</li>
                  <li><span>6.</span>"Orca: A Distributed Serving System for Transformer-Based LLMs" - Yu et al. (2022) — Continuous batching for LLM serving</li>
                  <li><span>7.</span>"Speculative Decoding" - Leviathan et al. (Google, 2023) — Accelerating autoregressive generation</li>
                  <li><span>8.</span>"Training Compute-Optimal Large Language Models" - Hoffmann et al. (DeepMind, 2022) — The Chinchilla scaling laws</li>
                  <li><span>9.</span>"PaLM: Scaling Language Modeling with Pathways" - Chowdhery et al. (Google, 2022) — Distributed training and serving at massive scale</li>
                  <li><span>10.</span>"Toolformer: Language Models Can Teach Themselves to Use Tools" - Schick et al. (Meta, 2023) — Foundation for tool use in LLMs</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 32, marginBottom: 16 }}>
                  Technology Deep Dives
                </h3>
                <p>
                  Explore each technology used in this design with detailed explanations:
                </p>
                <div className="grid grid--3" style={{ marginTop: 16 }}>
                  {[
                    { id: 'transformer', name: 'Transformer', icon: '🤖' },
                    { id: 'gpu-cluster', name: 'GPU Cluster', icon: '🎮' },
                    { id: 'model-serving', name: 'Model Serving', icon: '🚀' },
                    { id: 'grpc', name: 'gRPC', icon: '📡' },
                    { id: 'redis', name: 'Redis', icon: '⚡' },
                    { id: 'kafka', name: 'Kafka', icon: '📨' },
                    { id: 'api-gateway', name: 'API Gateway', icon: '🚪' },
                    { id: 'load-balancer', name: 'Load Balancer', icon: '⚖️' },
                    { id: 'vector-database', name: 'Vector Database', icon: '🔢' },
                    { id: 'embedding-model', name: 'Embedding Models', icon: '🧬' },
                    { id: 'microservices', name: 'Microservices', icon: '🧩' },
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

export default ConversationalAISystem;
