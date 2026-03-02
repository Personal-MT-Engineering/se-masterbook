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
  { id: 'semantic-caching', label: 'Semantic Caching' },
  { id: 'kv-cache-management', label: 'KV-Cache Management' },
  { id: 'prompt-compression', label: 'Prompt Compression & Optimization' },
  { id: 'continuous-batching', label: 'Continuous Batching & Scheduling' },
  { id: 'speculative-decoding', label: 'Speculative Decoding' },
  { id: 'cost-aware-routing', label: 'Cost-Aware Routing' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function LLMCachingOptimization() {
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
            <h1 className="problem-detail__title">Design an LLM Caching &amp; Optimization Layer</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 50 min read</span>
              <span className="problem-detail__meta-item">🏢 OpenAI, Anthropic, Google, Together AI, Anyscale</span>
              <span className="problem-detail__meta-item">🏗️ Problem #88</span>
            </div>
            <div className="tags-container">
              <span className="tag tag--system-design">System Design</span>
              <span className="tag tag--distributed">AI Architecture</span>
              <span className="tag tag--caching">Caching</span>
              <span className="tag tag--scalability">Scalability</span>
              <span className="tag tag--cloud">Architecture</span>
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
                    <span className="summary-box__item-value">Design a multi-layer caching and optimization system that reduces LLM inference cost and latency at scale</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ daily requests, 500+ GPU cluster, sub-second P50 latency target</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Semantic cache matching, KV-cache memory management, continuous batching, cost-quality optimization</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Semantic cache (Redis + vector DB), PagedAttention, continuous batching, speculative decoding, cost-aware routing</span>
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
                  Large Language Models have become the backbone of modern AI applications, powering chatbots,
                  code assistants, search engines, and creative tools. However, serving LLMs at scale presents
                  an extraordinary engineering challenge: a single inference request on a 70B-parameter model
                  consumes <strong>hundreds of milliseconds of GPU time</strong> and costs between $0.001 and
                  $0.06 per request depending on token count. At 10 million requests per day, this translates
                  to <strong>$10,000-$600,000 daily in GPU costs alone</strong>.
                </p>
                <p>
                  The fundamental insight driving this design is that LLM workloads exhibit massive redundancy.
                  Studies show that <strong>20-40% of prompts are semantically similar</strong> to previously
                  seen prompts, system prompts are shared across millions of requests, and users frequently
                  ask variations of the same questions. An intelligent caching and optimization layer can
                  exploit these patterns to dramatically reduce both latency and cost.
                </p>
                <p>
                  This system design problem tests your ability to reason about GPU memory hierarchies,
                  semantic similarity at scale, inference scheduling algorithms, and cost-quality trade-offs
                  that are unique to the LLM serving domain. It is rapidly becoming a must-know topic at
                  AI-focused companies.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem sits at the intersection of systems engineering and ML infrastructure.
                    Interviewers expect you to understand both the systems aspects (caching, scheduling,
                    distributed systems) and the ML-specific aspects (KV-cache, attention mechanisms,
                    tokenization). Start by clarifying whether the interviewer wants emphasis on the
                    caching layer, the inference optimization, or the full stack.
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
                  Designing an LLM caching and optimization layer requires reasoning from first principles
                  about where time and money are spent in the inference pipeline. We do not start with
                  solutions — we start with the <strong>cost structure of LLM inference</strong> and work
                  backward to find optimization opportunities.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Understand the LLM Inference Cost Model
                </h3>
                <p>
                  An LLM inference request has two phases, each with distinct cost characteristics:
                </p>
                <ul className="inline-list">
                  <li><strong>Prefill phase (prompt processing):</strong> The model processes all input tokens in parallel, computing attention across the entire prompt. This is compute-bound. Cost scales linearly with prompt length. A 4K-token prompt takes ~200ms on an A100 GPU for a 70B model.</li>
                  <li><strong>Decode phase (token generation):</strong> The model generates output tokens one at a time (autoregressive). Each token requires a full forward pass but only computes attention for the new token against cached key-value pairs. This is memory-bandwidth-bound. Each token takes ~30ms on an A100 for a 70B model.</li>
                </ul>
                <p>
                  This decomposition reveals <strong>three distinct optimization surfaces</strong>: avoid the
                  computation entirely (caching), reduce the prefill cost (prompt compression, KV-cache reuse),
                  and improve decode throughput (batching, speculative decoding).
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>{"Interviewer's Perspective"}</strong>
                    When a candidate starts by decomposing inference into prefill vs. decode phases and
                    identifies the bottleneck of each (compute-bound vs. memory-bandwidth-bound), it
                    immediately signals deep understanding. This decomposition drives every optimization
                    choice in the system.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify Redundancy Patterns in LLM Workloads
                </h3>
                <p>
                  Real-world LLM traffic exhibits several exploitable patterns:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Redundancy Pattern</th>
                        <th>Prevalence</th>
                        <th>Optimization Opportunity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Exact duplicate prompts</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>5-15%</td>
                        <td>Exact-match cache (hash lookup). Zero GPU cost on hit. Trivial to implement.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantically similar prompts</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>20-40%</td>
                        <td>Semantic cache (embedding similarity). Near-zero GPU cost on hit. Requires careful threshold tuning.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Shared system prompts</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>60-90%</td>
                        <td>KV-cache prefix sharing. Eliminates redundant prefill computation. Saves 30-70% of prefill time.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Similar context windows</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>30-50%</td>
                        <td>Prompt compression and deduplication. Reduces token count by 2-5x for long contexts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Predictable token sequences</td>
                        <td style={{ color: '#60a5fa', fontWeight: 600 }}>40-70%</td>
                        <td>Speculative decoding with draft models. 2-3x decode speedup by verifying multiple tokens per step.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The combined effect of these optimizations is multiplicative,
                  not additive. A semantic cache hit avoids the request entirely. For cache misses, KV-cache
                  sharing reduces prefill cost, continuous batching improves GPU utilization, and speculative
                  decoding accelerates generation. Together, these can reduce effective cost by 60-80%.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Map Optimizations to System Components
                </h3>
                <p>
                  Each optimization requires a distinct system component with its own scaling characteristics:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Semantic Cache Layer',
                      desc: 'Intercepts requests before they reach GPU. Uses embedding similarity to match against cached responses. Backed by a vector database and Redis for fast lookup. Target: 20-40% hit rate.',
                    },
                    {
                      title: 'Prompt Optimizer',
                      desc: 'Compresses long prompts by removing redundancy, distilling context, and pruning irrelevant tokens. Reduces prefill cost by 2-5x for cache misses with long contexts.',
                    },
                    {
                      title: 'Batch Scheduler (ORCA-style)',
                      desc: 'Groups multiple requests for concurrent GPU processing using iteration-level scheduling. Improves GPU utilization from 30% (naive) to 80%+ by filling memory with concurrent sequences.',
                    },
                    {
                      title: 'KV-Cache Manager (PagedAttention)',
                      desc: 'Manages GPU memory for attention key-value pairs using paged virtual memory. Enables prefix sharing across requests with identical system prompts. Reduces memory waste from 60-80% to under 4%.',
                    },
                    {
                      title: 'Speculative Decoder',
                      desc: 'Uses a smaller draft model to propose multiple tokens, then verifies them in parallel with the target model. Achieves 2-3x speedup with 60-80% acceptance rates.',
                    },
                    {
                      title: 'Cost-Aware Router',
                      desc: 'Routes requests to the optimal model (large vs. small) based on query complexity, latency requirements, and cost budget. Achieves Pareto-optimal quality-cost trade-offs.',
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
                    Many candidates treat LLM optimization as purely a caching problem. Caching only helps
                    when you get a hit. For the 60-80% of requests that are cache misses, you need the full
                    inference optimization stack: KV-cache management, continuous batching, speculative
                    decoding, and cost-aware routing. A complete design addresses both cache hits and misses.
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
                  Before diving into the design, we establish both functional and non-functional requirements.
                  In an interview, discuss these with the interviewer to scope the problem.
                  <strong> Each requirement directly constrains our architecture.</strong>
                </p>

                <div className="requirements-grid">
                  <div className="requirements-card requirements-card--functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#10b981' }}>✓</span> Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Accept LLM inference requests (prompt + parameters) via API</li>
                      <li>Return cached responses for semantically similar prompts within a configurable similarity threshold</li>
                      <li>Manage KV-cache memory across GPU cluster with prefix sharing</li>
                      <li>Compress and optimize prompts before inference</li>
                      <li>Batch concurrent requests for maximum GPU utilization</li>
                      <li>Support speculative decoding with configurable draft models</li>
                      <li>Route requests to optimal model based on complexity and cost constraints</li>
                      <li>Provide real-time metrics on cache hit rates, latency, cost savings, and GPU utilization</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>P50 latency under 500ms for cache hits, under 2s for generation</li>
                      <li>P99 latency under 5s for long-form generation (1K+ tokens)</li>
                      <li>99.9% availability (8.7 hours max downtime per year)</li>
                      <li>Support 10M+ daily requests across multiple model sizes</li>
                      <li>Semantic cache accuracy above 95% (false positive rate below 5%)</li>
                      <li>GPU utilization above 70% during peak hours</li>
                      <li>Horizontal scalability: adding GPUs linearly increases throughput</li>
                      <li>Cost reduction of 50%+ compared to naive inference</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>{"\"Semantic cache accuracy above 95%\""}</strong> — This is the most critical quality
                    constraint. A false positive means returning a cached answer that does not actually match the
                    user{"'"}s intent. At 10M daily requests with a 30% cache hit rate, even a 5% false positive rate
                    means 150,000 incorrect responses per day. This drives the choice of embedding model, similarity
                    threshold, and the need for domain-specific fine-tuning of the cache matching logic.
                    <br /><br />
                    <strong>{"\"GPU utilization above 70%\""}</strong> — GPUs cost $2-3/hour each. At 500 GPUs, that
                    is $1,000-1,500/hour. If utilization is only 30% (common with naive request-at-a-time serving),
                    you are wasting $700-1,050/hour. Continuous batching and PagedAttention are not optional
                    optimizations — they are economic necessities at this scale.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    This design focuses on the inference optimization layer: caching, batching, memory
                    management, and routing. We will not cover model training, fine-tuning pipelines, or
                    RLHF infrastructure. We assume models are pre-trained and available for serving.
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
                  Back-of-envelope math is essential for LLM systems because GPU memory and compute are the
                  primary cost drivers. Every number below directly influences architecture decisions.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Traffic Estimates
                </h3>
                <div className="table-wrapper">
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily requests</td>
                        <td>10M</td>
                        <td>Given requirement</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak QPS</td>
                        <td>~230</td>
                        <td>10M / 86400 * 2 (peak factor)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average input tokens</td>
                        <td>1,500</td>
                        <td>System prompt (~800) + user message (~700)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Average output tokens</td>
                        <td>300</td>
                        <td>Typical assistant response length</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily tokens processed</td>
                        <td>~18B</td>
                        <td>10M * (1500 + 300) tokens</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic cache hit rate</td>
                        <td>25-35%</td>
                        <td>Industry benchmark for diverse workloads</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Effective requests to GPU</td>
                        <td>~7M/day</td>
                        <td>10M * (1 - 0.30 cache hit rate)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  GPU Memory Budget (per A100 80GB)
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Memory</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model weights (70B, FP16)</td>
                        <td>~140 GB</td>
                        <td>Requires 2x A100 with tensor parallelism</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV-cache per token (70B)</td>
                        <td>~1.2 MB</td>
                        <td>2 * num_layers * hidden_dim * 2 bytes = 2 * 80 * 8192 * 2</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>KV-cache per request (1.5K tokens)</td>
                        <td>~1.8 GB</td>
                        <td>1500 tokens * 1.2 MB/token</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent sequences per GPU pair</td>
                        <td>~8-12</td>
                        <td>(160 GB - 140 GB weights) / 1.8 GB per sequence (naive)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>With PagedAttention overhead reduction</td>
                        <td>~30-50</td>
                        <td>3-5x more sequences by eliminating fragmentation</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Cost Analysis
                </h3>
                <div className="table-wrapper">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>Daily Cost</th>
                        <th>Monthly Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Naive serving (no optimization)</td>
                        <td>$36,000</td>
                        <td>$1,080,000</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>With semantic caching (30% hit rate)</td>
                        <td>$25,200</td>
                        <td>$756,000</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Continuous batching (3x throughput)</td>
                        <td>$8,400</td>
                        <td>$252,000</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>+ Cost-aware routing (40% to smaller model)</td>
                        <td>$5,880</td>
                        <td>$176,400</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#ef4444', fontWeight: 700 }}>Total savings</td>
                        <td style={{ color: '#10b981', fontWeight: 700 }}>$30,120/day</td>
                        <td style={{ color: '#10b981', fontWeight: 700 }}>$903,600/mo (83.7% reduction)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The Business Case</strong>
                    At $903,600/month in savings, the optimization layer pays for its own infrastructure
                    (vector DB cluster, cache servers, routing logic) many times over. This is why every
                    major LLM provider invests heavily in inference optimization. The engineering complexity
                    is justified by the economics.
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
                  <span className="content-section__title-icon">🏛️</span>
                  Why This Architecture
                </h2>
                <p>
                  The architecture is driven by a simple principle: <strong>intercept and optimize at every
                  stage of the request lifecycle</strong>. We layer optimizations so that each one reduces
                  the load on the next, creating a cascade of savings.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Architecture Approach</th>
                        <th>Fits?</th>
                        <th>Reasoning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Simple LRU cache + single model</td>
                        <td style={{ color: '#ef4444' }}>No</td>
                        <td>Exact-match caching misses 85%+ of cacheable requests because users phrase the same question differently. Single model cannot balance cost vs. quality. GPU utilization stays at 30%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic cache only</td>
                        <td style={{ color: '#f59e0b' }}>Partial</td>
                        <td>Addresses 20-40% of requests but leaves the remaining 60-80% unoptimized. Does nothing for GPU utilization, memory management, or decode speed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Multi-layer optimization pipeline</td>
                        <td style={{ color: '#10b981' }}>Yes</td>
                        <td>Each layer targets a different inefficiency: caching (redundant computation), batching (GPU underutilization), KV-cache management (memory waste), speculative decoding (serial decode bottleneck), and routing (cost-quality mismatch).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 20 }}>
                  The multi-layer approach is not chosen for complexity{"'"}s sake. Each layer addresses a
                  <strong> specific, measurable inefficiency</strong> in the naive serving pipeline.
                  Remove any layer and you leave a quantifiable amount of money on the table.
                </p>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Design Philosophy</strong>
                    Think of this as a compiler optimization pipeline for LLM requests. Just as a compiler
                    applies multiple optimization passes (dead code elimination, loop unrolling, register
                    allocation), our system applies multiple optimization passes to each inference request.
                    Each pass is independent and composable.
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
                  The architecture is organized as a request pipeline where each stage either resolves the
                  request (cache hit) or optimizes it for the next stage. Here is the complete system diagram:
                </p>

                {/* SVG Architecture Diagram */}
                <div className="architecture-diagram" style={{ marginTop: 24, marginBottom: 24 }}>
                  <svg viewBox="0 0 900 680" style={{ width: '100%', height: 'auto', background: 'rgba(15, 23, 42, 0.6)', borderRadius: 12, border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    {/* Title */}
                    <text x="450" y="30" textAnchor="middle" fill="#e2e8f0" fontSize="16" fontWeight="700">LLM Caching &amp; Optimization Layer - Request Flow</text>

                    {/* Client */}
                    <rect x="370" y="50" width="160" height="40" rx="8" fill="#3b82f6" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="450" y="75" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">Client Request</text>

                    {/* Arrow: Client -> API Gateway */}
                    <line x1="450" y1="90" x2="450" y2="110" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* API Gateway */}
                    <rect x="350" y="110" width="200" height="36" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="450" y="133" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">API Gateway / Rate Limiter</text>

                    {/* Arrow: Gateway -> Semantic Cache */}
                    <line x1="450" y1="146" x2="450" y2="170" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Semantic Cache Check */}
                    <rect x="330" y="170" width="240" height="44" rx="8" fill="#059669" stroke="#34d399" strokeWidth="2" />
                    <text x="450" y="188" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Semantic Cache Check</text>
                    <text x="450" y="204" textAnchor="middle" fill="#d1fae5" fontSize="10">(Embedding Similarity Lookup)</text>

                    {/* Cache Hit Path - Left */}
                    <line x1="330" y1="192" x2="180" y2="192" stroke="#34d399" strokeWidth="2" strokeDasharray="6,3" markerEnd="url(#arrowGreen)" />
                    <rect x="60" y="175" width="120" height="36" rx="6" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                    <text x="120" y="193" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Cache HIT</text>
                    <text x="120" y="206" textAnchor="middle" fill="#a7f3d0" fontSize="9">(20-40% of requests)</text>

                    {/* Arrow from Cache Hit back to Client */}
                    <line x1="120" y1="175" x2="120" y2="75" stroke="#34d399" strokeWidth="1.5" strokeDasharray="6,3" />
                    <line x1="120" y1="75" x2="370" y2="75" stroke="#34d399" strokeWidth="1.5" strokeDasharray="6,3" markerEnd="url(#arrowGreen)" />
                    <text x="245" y="67" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">Return Cached Response</text>

                    {/* Cache Miss Path - Down */}
                    <line x1="450" y1="214" x2="450" y2="240" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowYellow)" />
                    <text x="480" y="232" fill="#f59e0b" fontSize="9" fontWeight="600">MISS</text>

                    {/* Prompt Optimizer */}
                    <rect x="340" y="240" width="220" height="40" rx="8" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1.5" />
                    <text x="450" y="257" textAnchor="middle" fill="#c4b5fd" fontSize="12" fontWeight="600">Prompt Optimizer</text>
                    <text x="450" y="272" textAnchor="middle" fill="#a78bfa" fontSize="9">(Compression + Context Distillation)</text>

                    {/* Arrow: Prompt Optimizer -> Cost Router */}
                    <line x1="450" y1="280" x2="450" y2="306" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Cost-Aware Router */}
                    <rect x="330" y="306" width="240" height="44" rx="8" fill="#7c3aed" stroke="#a78bfa" strokeWidth="2" />
                    <text x="450" y="324" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Cost-Aware Router</text>
                    <text x="450" y="340" textAnchor="middle" fill="#ddd6fe" fontSize="10">(Model Selector + Quality Estimator)</text>

                    {/* Model Selection Paths */}
                    {/* Left: Small Model */}
                    <line x1="370" y1="350" x2="250" y2="390" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <text x="290" y="365" fill="#94a3b8" fontSize="9" fontWeight="600">Simple queries</text>
                    <rect x="170" y="390" width="160" height="36" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="250" y="413" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="600">Small Model (7-13B)</text>

                    {/* Right: Large Model */}
                    <line x1="530" y1="350" x2="650" y2="390" stroke="#f59e0b" strokeWidth="1.5" markerEnd="url(#arrowYellow)" />
                    <text x="600" y="365" fill="#94a3b8" fontSize="9" fontWeight="600">Complex queries</text>
                    <rect x="570" y="390" width="160" height="36" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="650" y="413" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Large Model (70B+)</text>

                    {/* Arrows converge to Batch Scheduler */}
                    <line x1="250" y1="426" x2="350" y2="456" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
                    <line x1="650" y1="426" x2="550" y2="456" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrowhead)" />

                    {/* Batch Scheduler */}
                    <rect x="320" y="456" width="260" height="44" rx="8" fill="#dc2626" stroke="#f87171" strokeWidth="2" />
                    <text x="450" y="474" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Continuous Batch Scheduler</text>
                    <text x="450" y="490" textAnchor="middle" fill="#fecaca" fontSize="10">(ORCA Iteration-Level Scheduling)</text>

                    {/* Arrow: Batch Scheduler -> LLM Inference */}
                    <line x1="450" y1="500" x2="450" y2="526" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* LLM Inference Engine */}
                    <rect x="300" y="526" width="300" height="50" rx="8" fill="#b45309" stroke="#f59e0b" strokeWidth="2" />
                    <text x="450" y="547" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">LLM Inference Engine</text>
                    <text x="450" y="565" textAnchor="middle" fill="#fef3c7" fontSize="10">(KV-Cache + PagedAttention + Speculative Decode)</text>

                    {/* Side annotations: KV-Cache Manager */}
                    <rect x="660" y="526" width="180" height="50" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="750" y="547" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">KV-Cache Manager</text>
                    <text x="750" y="561" textAnchor="middle" fill="#64748b" fontSize="9">(PagedAttention + Prefix Sharing)</text>
                    <line x1="660" y1="551" x2="600" y2="551" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Side annotations: Cost Tracker */}
                    <rect x="660" y="456" width="180" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="750" y="473" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">Cost Tracker</text>
                    <text x="750" y="487" textAnchor="middle" fill="#64748b" fontSize="9">(Token counting + Budget enforcement)</text>
                    <line x1="660" y1="476" x2="580" y2="476" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Side annotations: Vector DB */}
                    <rect x="660" y="170" width="180" height="44" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="750" y="190" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">Vector DB (Embeddings)</text>
                    <text x="750" y="204" textAnchor="middle" fill="#64748b" fontSize="9">(Pinecone / Weaviate)</text>
                    <line x1="660" y1="192" x2="570" y2="192" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Side annotations: Redis */}
                    <rect x="60" y="240" width="140" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    <text x="130" y="257" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">Redis Cache</text>
                    <text x="130" y="271" textAnchor="middle" fill="#64748b" fontSize="9">(Exact match + metadata)</text>
                    <line x1="200" y1="260" x2="340" y2="260" stroke="#475569" strokeWidth="1.5" strokeDasharray="4,3" />

                    {/* Arrow: Inference -> Response Cache */}
                    <line x1="450" y1="576" x2="450" y2="602" stroke="#60a5fa" strokeWidth="2" markerEnd="url(#arrowhead)" />

                    {/* Response Cache + Return */}
                    <rect x="330" y="602" width="240" height="40" rx="8" fill="#059669" stroke="#34d399" strokeWidth="1.5" />
                    <text x="450" y="619" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">Cache Response + Return to Client</text>
                    <text x="450" y="635" textAnchor="middle" fill="#d1fae5" fontSize="9">(Store in semantic cache for future hits)</text>

                    {/* Monitoring bar at bottom */}
                    <rect x="100" y="655" width="700" height="20" rx="4" fill="rgba(99, 102, 241, 0.15)" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1" />
                    <text x="450" y="669" textAnchor="middle" fill="#818cf8" fontSize="10" fontWeight="600">Prometheus + Grafana Monitoring: Cache Hit Rate | GPU Utilization | Latency P50/P99 | Cost per Request</text>

                    {/* Arrow markers */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
                      </marker>
                      <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#34d399" />
                      </marker>
                      <marker id="arrowYellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                      </marker>
                    </defs>
                  </svg>
                </div>

                <p>
                  The request flows top-to-bottom through the optimization pipeline. The semantic cache
                  intercepts 20-40% of requests with zero GPU cost. Cache misses flow through the prompt
                  optimizer, cost-aware router, batch scheduler, and finally the inference engine with
                  KV-cache management and speculative decoding. Every generated response is stored back
                  into the semantic cache for future hits.
                </p>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Key Architectural Decision</strong>
                    The cache check happens <strong>before</strong> the cost-aware router. This is intentional:
                    if the response is cached, we do not care which model generated it originally. The cache
                    is model-agnostic. This means a response generated by the large 70B model can serve a
                    future request that the router would have sent to the small 7B model, effectively giving
                    large-model quality at zero cost.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SEMANTIC CACHING ============ */}
          <section id="semantic-caching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Semantic Caching
                </h2>
                <p>
                  Semantic caching is the highest-impact optimization in the system. Unlike traditional
                  exact-match caching, semantic caching uses <strong>embedding similarity</strong> to
                  match prompts that are worded differently but have the same intent. This is what
                  transforms a 5-15% exact-match hit rate into a 20-40% semantic hit rate.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Cache Lookup Pipeline
                </h3>
                <p>
                  Every incoming request passes through a three-stage cache lookup:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Stage 1: Exact Hash Match',
                      desc: 'Compute SHA-256 hash of the normalized prompt (lowercased, whitespace-stripped). Look up in Redis. This catches identical requests with O(1) latency (~1ms). Handles 5-15% of all requests.',
                    },
                    {
                      title: 'Stage 2: Embedding Similarity Search',
                      desc: 'Generate an embedding vector for the prompt using a lightweight embedding model (e.g., text-embedding-3-small, ~100 dimensions). Query the vector database for nearest neighbors with cosine similarity above the threshold. Latency: ~10-20ms.',
                    },
                    {
                      title: 'Stage 3: Semantic Verification',
                      desc: 'For candidates above the similarity threshold (e.g., 0.92), run a lightweight verification step: check that the cached response is appropriate for the new prompt by comparing key entities, intent class, and parameter values. This reduces false positives from ~8% to under 3%.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Similarity Threshold Tuning
                </h3>
                <p>
                  The similarity threshold is the most critical parameter in the semantic cache. It directly
                  controls the trade-off between hit rate and accuracy:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Threshold</th>
                        <th>Hit Rate</th>
                        <th>False Positive Rate</th>
                        <th>Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.98+</td>
                        <td>8-12%</td>
                        <td style={{ color: '#10b981' }}>{"<"}1%</td>
                        <td>Safety-critical applications (medical, legal)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.95</td>
                        <td>15-22%</td>
                        <td style={{ color: '#10b981' }}>1-2%</td>
                        <td>General-purpose assistants (recommended default)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.92</td>
                        <td>25-35%</td>
                        <td style={{ color: '#f59e0b' }}>3-5%</td>
                        <td>FAQ bots, customer support, informational queries</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>0.88</td>
                        <td>35-45%</td>
                        <td style={{ color: '#ef4444' }}>8-12%</td>
                        <td>High-volume, low-stakes applications (too aggressive for most)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Cache Storage Architecture
                </h3>
                <p>
                  The semantic cache uses a dual-store architecture:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong><TechTooltip techId="redis">Redis</TechTooltip> for metadata and exact matches:</strong>{' '}
                    Stores the hash-to-response mapping, cache entry metadata (creation time, hit count,
                    model version), and TTL management. Redis provides sub-millisecond lookup for exact
                    matches and serves as the fast path.
                  </li>
                  <li>
                    <strong><TechTooltip techId="pinecone">Pinecone</TechTooltip> / <TechTooltip techId="weaviate">Weaviate</TechTooltip> for vector similarity:</strong>{' '}
                    Stores embedding vectors with associated response IDs. Supports approximate nearest
                    neighbor (ANN) search with configurable recall. At 10M cached entries, a single
                    Pinecone pod handles ~200 QPS with P99 latency under 20ms.
                  </li>
                  <li>
                    <strong><TechTooltip techId="s3">S3</TechTooltip> for response body storage:</strong>{' '}
                    Full response text is stored in S3 with the cache entry ID as the key. This keeps
                    Redis and the vector DB lean (metadata only), enabling higher cache capacity. S3
                    retrieval adds ~10-30ms but only on cache hit, which is still far faster than
                    inference.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Cache Invalidation Strategy
                </h3>
                <p>
                  LLM cache invalidation is less complex than traditional web caching because most cached
                  responses remain valid indefinitely (factual answers do not change hourly). However, we
                  still need invalidation for:
                </p>
                <ul className="inline-list">
                  <li><strong>Model version updates:</strong> When the underlying model is updated, all cached responses from the previous version are tagged as stale. We use soft invalidation: stale entries are deprioritized but not immediately deleted, and are gradually replaced by fresh responses.</li>
                  <li><strong>Time-sensitive queries:</strong> Queries detected as time-sensitive (containing temporal markers like {"\"today\""}, {"\"current\""}, {"\"latest\""}) are either not cached or cached with a short TTL (1 hour).</li>
                  <li><strong>TTL-based expiration:</strong> Default TTL of 7 days for general queries. High-hit-count entries get TTL extensions. Low-hit entries are evicted using LFU (Least Frequently Used) policy.</li>
                  <li><strong>User feedback loop:</strong> If users rate a cached response poorly (thumbs down), the cache entry{"'"}s confidence score is decreased. Below a threshold, it is evicted.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Pitfall: Cache Poisoning</strong>
                    If the original model generates an incorrect response and it gets cached, every semantically
                    similar future query will receive the same incorrect answer. This is why the user feedback
                    loop and periodic cache quality auditing are essential. Some teams run a {"\"shadow evaluation\""}
                    pipeline that re-generates a random sample of cached responses and compares them against the
                    cache to detect drift.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ KV-CACHE MANAGEMENT ============ */}
          <section id="kv-cache-management">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧊</span>
                  KV-Cache Management
                </h2>
                <p>
                  The KV-cache (Key-Value cache) stores the intermediate attention states computed during
                  the prefill phase. Without it, every new token during decoding would require recomputing
                  attention over all previous tokens — an O(n^2) disaster. The KV-cache makes decoding
                  O(n) per token, but it consumes <strong>~1.2 MB per token for a 70B model</strong>.
                  For a 4K-token context, that is ~4.8 GB per request. Managing this memory efficiently
                  across hundreds of concurrent requests is the core challenge.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  The Memory Fragmentation Problem
                </h3>
                <p>
                  Naive KV-cache allocation pre-allocates a contiguous block of GPU memory for each request
                  based on the maximum possible sequence length. This causes three severe problems:
                </p>
                <ul className="inline-list">
                  <li><strong>Internal fragmentation:</strong> A request that generates only 200 tokens out of an allocated 2048-token block wastes 90% of its reserved memory. Across hundreds of concurrent requests, this wastes 60-80% of GPU memory.</li>
                  <li><strong>External fragmentation:</strong> As requests complete at different times, free memory becomes scattered into non-contiguous chunks. A new 4K-token request might fail even though total free memory is sufficient — it just is not contiguous.</li>
                  <li><strong>Low concurrency:</strong> Because each request reserves maximum memory upfront, far fewer requests can run concurrently. An 80GB GPU might support only 8-12 concurrent requests instead of 30-50.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  PagedAttention (vLLM)
                </h3>
                <p>
                  PagedAttention, introduced by the vLLM project, solves memory fragmentation by borrowing
                  the concept of <strong>virtual memory paging from operating systems</strong>. Instead of
                  allocating contiguous blocks, KV-cache is stored in fixed-size pages (blocks) that can
                  be placed anywhere in GPU memory.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Naive Allocation</th>
                        <th>PagedAttention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Memory allocation unit</td>
                        <td>Contiguous block for max sequence</td>
                        <td>Fixed-size pages (e.g., 16 tokens each)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Internal fragmentation</td>
                        <td style={{ color: '#ef4444' }}>60-80% waste</td>
                        <td style={{ color: '#10b981' }}>{"<"}4% waste (last page only)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>External fragmentation</td>
                        <td style={{ color: '#ef4444' }}>Severe</td>
                        <td style={{ color: '#10b981' }}>Zero (pages are non-contiguous)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Concurrent sequences (80GB GPU)</td>
                        <td>8-12</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>30-50 (3-5x improvement)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prefix sharing support</td>
                        <td style={{ color: '#ef4444' }}>Not possible</td>
                        <td style={{ color: '#10b981' }}>Native (copy-on-write pages)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Prefix Sharing (KV-Cache Reuse)
                </h3>
                <p>
                  One of the most powerful optimizations enabled by PagedAttention is <strong>prefix
                  sharing</strong>. When multiple requests share the same system prompt (which is the
                  case for 60-90% of requests in most deployments), the KV-cache pages for that shared
                  prefix are computed once and shared across all requests using copy-on-write semantics.
                </p>
                <ul className="inline-list">
                  <li><strong>Example:</strong> 100 concurrent requests all use the same 800-token system prompt. Without prefix sharing, we compute and store the KV-cache for those 800 tokens 100 times (~96 GB of memory, ~20 seconds of GPU time). With prefix sharing, we compute it once (~0.96 GB, ~0.2 seconds) and share the pages across all 100 requests.</li>
                  <li><strong>Memory savings:</strong> For an 800-token shared prefix, each request saves ~960 MB of KV-cache memory, enabling 3-5x more concurrent sequences per GPU.</li>
                  <li><strong>Latency savings:</strong> The prefill phase for the shared prefix is eliminated for all but the first request. This saves ~100-200ms per request for typical system prompt lengths.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Memory Pool Management
                </h3>
                <p>
                  The KV-cache manager maintains a global page pool across all GPUs in the cluster:
                </p>
                <ul className="inline-list">
                  <li><strong>Page table:</strong> Maps logical page indices (per sequence) to physical page addresses in GPU memory. Identical to OS virtual memory page tables but for KV-cache blocks.</li>
                  <li><strong>Free page list:</strong> A per-GPU free list of available pages. Allocation is O(1) — just pop from the free list. Deallocation is O(1) — push back to the free list.</li>
                  <li><strong>Reference counting:</strong> Shared prefix pages use reference counting. A page is freed only when all sequences referencing it have completed. This is essential for copy-on-write semantics.</li>
                  <li><strong>Eviction policy:</strong> When GPU memory is exhausted, the manager can preempt (swap to CPU memory or recompute) KV-cache for lower-priority or older requests. This enables graceful degradation under load.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Real-World Impact</strong>
                    vLLM with PagedAttention achieves <strong>2-4x higher throughput</strong> compared to
                    HuggingFace Transformers and <strong>24x higher throughput</strong> compared to naive
                    implementations. This is not incremental — it is transformational. Any production LLM
                    serving system that does not use paged KV-cache management is leaving the majority of
                    its GPU capacity on the table.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ PROMPT COMPRESSION ============ */}
          <section id="prompt-compression">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📦</span>
                  Prompt Compression &amp; Optimization
                </h2>
                <p>
                  Long prompts are expensive: a 8K-token prompt costs 5x more to prefill than a 1.6K-token
                  prompt and consumes 5x more KV-cache memory. Prompt compression reduces token count
                  while preserving the information needed for an accurate response. This optimization
                  sits between the semantic cache (which avoids computation entirely) and the inference
                  engine (which processes whatever tokens remain).
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Context Distillation
                </h3>
                <p>
                  Context distillation uses a smaller, faster model to summarize long context windows
                  before passing them to the main LLM. This is particularly effective for RAG (Retrieval
                  Augmented Generation) pipelines where the retrieved context often contains redundant
                  or irrelevant passages.
                </p>
                <ul className="inline-list">
                  <li><strong>Input:</strong> 10 retrieved passages (avg 500 tokens each = 5,000 tokens of context)</li>
                  <li><strong>Distillation model:</strong> A small 1B-parameter model fine-tuned for summarization extracts the key facts in ~200ms</li>
                  <li><strong>Output:</strong> 500-800 tokens of distilled context containing only the relevant information</li>
                  <li><strong>Compression ratio:</strong> 6-10x reduction in context length with less than 3% quality degradation on downstream tasks</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Prompt Pruning
                </h3>
                <p>
                  Not all tokens in a prompt contribute equally to the response. Prompt pruning identifies
                  and removes low-importance tokens using attention-based importance scoring:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Technique</th>
                        <th>Compression Ratio</th>
                        <th>Quality Impact</th>
                        <th>Latency Overhead</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Stop word removal</td>
                        <td>1.2-1.5x</td>
                        <td style={{ color: '#10b981' }}>Negligible</td>
                        <td>{"<"}1ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Token merging (similar tokens)</td>
                        <td>1.5-2x</td>
                        <td style={{ color: '#10b981' }}>Minimal (1-2%)</td>
                        <td>~5ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Attention-based pruning</td>
                        <td>2-4x</td>
                        <td style={{ color: '#f59e0b' }}>Moderate (3-5%)</td>
                        <td>~50ms (requires one forward pass)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context distillation (summarization)</td>
                        <td>5-10x</td>
                        <td style={{ color: '#f59e0b' }}>Moderate (2-4%)</td>
                        <td>~200ms (small model inference)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Selective retrieval (re-ranking)</td>
                        <td>3-5x</td>
                        <td style={{ color: '#10b981' }}>Minimal (often improves quality)</td>
                        <td>~30ms</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  System Prompt Optimization
                </h3>
                <p>
                  System prompts are a special optimization target because they are shared across millions
                  of requests but are often written by developers without token efficiency in mind:
                </p>
                <ul className="inline-list">
                  <li><strong>Prompt compilation:</strong> Static analysis of system prompts to remove redundant instructions, merge overlapping rules, and eliminate verbose examples. A 2,000-token system prompt can often be reduced to 600-800 tokens without behavioral change.</li>
                  <li><strong>Few-shot example caching:</strong> Instead of including few-shot examples in every prompt, pre-compute the KV-cache for the examples and load it directly. This converts 500+ tokens of prompt into a pre-computed memory blob loaded in microseconds.</li>
                  <li><strong>Instruction distillation:</strong> Fine-tune the model on the specific system prompt so the behavior is internalized, allowing the system prompt to be dramatically shortened or removed entirely. This is the most effective optimization (100% reduction) but requires model-specific training.</li>
                </ul>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>When to Compress</strong>
                    Prompt compression adds latency (5-200ms depending on technique). This is only
                    worthwhile when the compression savings exceed the overhead. Rule of thumb: compress
                    when the input exceeds 2,000 tokens. Below that threshold, the prefill time saved
                    is less than the compression overhead. The prompt optimizer should automatically
                    skip compression for short prompts.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CONTINUOUS BATCHING ============ */}
          <section id="continuous-batching">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Continuous Batching &amp; Request Scheduling
                </h2>
                <p>
                  GPU utilization is the single most important metric for inference economics. A GPU
                  doing nothing between requests is pure waste. <strong>Continuous batching</strong>{' '}
                  (also called iteration-level scheduling, pioneered by the ORCA system) is the technique
                  that transforms GPU utilization from 30% (static batching) to 80%+ by allowing new
                  requests to join the batch at every decode iteration.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Static vs. Continuous Batching
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>Static Batching</th>
                        <th>Continuous Batching (ORCA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch formation</td>
                        <td>Wait for N requests, process together</td>
                        <td>Requests join/leave at each iteration</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request completion</td>
                        <td>All requests must finish before new batch</td>
                        <td>Completed requests leave immediately</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU utilization</td>
                        <td style={{ color: '#ef4444' }}>20-40% (waiting for slowest request)</td>
                        <td style={{ color: '#10b981' }}>70-90% (slots always filled)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency</td>
                        <td style={{ color: '#ef4444' }}>High (queuing delay for batch formation)</td>
                        <td style={{ color: '#10b981' }}>Low (immediate slot allocation)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Throughput (tokens/sec)</td>
                        <td>~500-1,000</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>~2,000-5,000 (3-5x improvement)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Iteration-Level Scheduling
                </h3>
                <p>
                  The key innovation of continuous batching is operating at the <strong>iteration
                  level</strong> rather than the request level. At each decode step:
                </p>
                <ul className="inline-list">
                  <li><strong>Check for completions:</strong> Any sequence that has generated an end-of-sequence (EOS) token is removed from the batch. Its KV-cache pages are freed immediately.</li>
                  <li><strong>Admit new requests:</strong> If there is available KV-cache memory, new requests from the waiting queue are admitted to the batch. Their prefill is computed, and they begin generating tokens in the next iteration.</li>
                  <li><strong>Priority scheduling:</strong> Requests are admitted based on priority (SLA tier, wait time, estimated output length). High-priority requests can preempt lower-priority ones if memory is constrained.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Scheduling Policies
                </h3>
                <p>
                  The batch scheduler must balance multiple competing objectives: throughput, latency,
                  fairness, and cost. Different scheduling policies optimize for different goals:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Policy</th>
                        <th>Strategy</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>FCFS (First Come First Served)</td>
                        <td>Process requests in arrival order</td>
                        <td>Simple workloads, fairness guarantees</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>SJF (Shortest Job First)</td>
                        <td>Prioritize requests with short estimated output</td>
                        <td>Minimizing average latency, chat completions</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Priority-based</td>
                        <td>Route by SLA tier (premium vs. free users)</td>
                        <td>Tiered service offerings with different latency SLAs</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Preemptive (with swapping)</td>
                        <td>Pause low-priority sequences, swap KV-cache to CPU</td>
                        <td>Burst handling, maintaining SLAs under high load</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Prefill-Decode Disaggregation
                </h3>
                <p>
                  An advanced scheduling optimization is <strong>disaggregating prefill and decode
                  phases</strong> onto separate GPU pools:
                </p>
                <ul className="inline-list">
                  <li><strong>Prefill pool:</strong> Optimized for compute-bound operations. Uses high-utilization batching since all tokens are processed in parallel. These GPUs run at near 100% compute utilization.</li>
                  <li><strong>Decode pool:</strong> Optimized for memory-bandwidth-bound operations. Maximizes concurrent sequences since each iteration only generates one token per sequence. These GPUs optimize for memory capacity and bandwidth.</li>
                  <li><strong>KV-cache transfer:</strong> After prefill completes, the KV-cache is transferred to a decode GPU over NVLink or InfiniBand. Transfer latency is 1-5ms for typical cache sizes, negligible compared to generation time.</li>
                </ul>
                <p style={{ marginTop: 12 }}>
                  This disaggregation improves overall throughput by 20-40% because each GPU type can be
                  independently scaled and optimized for its specific workload profile.
                </p>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Monitoring Continuous Batching</strong>
                    The key metrics to track with <TechTooltip techId="prometheus">Prometheus</TechTooltip> and{' '}
                    <TechTooltip techId="grafana">Grafana</TechTooltip> are: batch size over time (should stay
                    consistently high), queue depth (should stay near zero under normal load), time-to-first-token
                    (measures queuing + prefill delay), and tokens-per-second per GPU (measures decode throughput).
                    A sudden drop in batch size with rising queue depth indicates a memory management issue.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SPECULATIVE DECODING ============ */}
          <section id="speculative-decoding">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  Speculative Decoding &amp; Draft Models
                </h2>
                <p>
                  Autoregressive decoding is inherently serial: each token depends on the previous one.
                  For a 70B model, each token takes ~30ms, so generating 300 tokens takes ~9 seconds.
                  The GPU is heavily underutilized during decoding because it performs a tiny amount of
                  computation (one token) relative to its capacity. <strong>Speculative decoding</strong>{' '}
                  breaks this bottleneck by using a smaller, faster draft model to propose multiple
                  tokens in parallel, then verifying them in a single forward pass of the target model.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  How Speculative Decoding Works
                </h3>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Draft Phase',
                      desc: 'A small draft model (e.g., 1-7B parameters) generates K candidate tokens autoregressively. This is fast because the draft model is 10-70x smaller. Generating K=5 draft tokens takes ~5ms (vs. ~150ms for the target model to generate 5 tokens).',
                    },
                    {
                      title: 'Verification Phase',
                      desc: 'The target model (70B) processes all K draft tokens in a single forward pass (parallel, like prefill). This takes ~35ms regardless of K (same cost as generating one token, because attention over K additional tokens is negligible compared to the full forward pass).',
                    },
                    {
                      title: 'Acceptance Decision',
                      desc: 'For each draft token, compare the target model\'s probability distribution with the draft model\'s. Accept the token if the target model would have generated it with high probability. Reject at the first mismatch and use the target model\'s token instead.',
                    },
                    {
                      title: 'Net Result',
                      desc: 'If 4 out of 5 draft tokens are accepted, we generated 5 tokens in ~40ms (5ms draft + 35ms verify) instead of ~150ms (5 * 30ms sequential). This is a 3.75x speedup for this iteration. Across an entire response, typical speedup is 2-3x.',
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

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Acceptance Rate Analysis
                </h3>
                <p>
                  The effectiveness of speculative decoding depends entirely on how well the draft model
                  predicts the target model{"'"}s outputs. The <strong>acceptance rate</strong> varies
                  significantly by task type:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Task Type</th>
                        <th>Acceptance Rate</th>
                        <th>Effective Speedup</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code generation</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>70-85%</td>
                        <td style={{ color: '#10b981' }}>2.5-3.5x</td>
                        <td>Code has predictable syntax and patterns. Draft model easily predicts boilerplate.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Factual Q&amp;A</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>65-80%</td>
                        <td style={{ color: '#10b981' }}>2.0-3.0x</td>
                        <td>Factual answers have limited variation. Both models converge on the same facts.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Translation</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>55-70%</td>
                        <td>1.5-2.5x</td>
                        <td>Grammar and word order are partially predictable but word choice varies.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Creative writing</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>40-55%</td>
                        <td>1.2-1.8x</td>
                        <td>Creative text is inherently unpredictable. Draft model frequently disagrees with target.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Reasoning / Chain-of-Thought</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>50-65%</td>
                        <td>1.5-2.2x</td>
                        <td>Reasoning steps have some predictability but non-obvious leaps reduce acceptance.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Draft Model Selection
                </h3>
                <p>
                  Choosing the right draft model is a critical design decision:
                </p>
                <ul className="inline-list">
                  <li><strong>Same-family distilled model:</strong> The best option. A 7B model distilled from the 70B target has high token agreement (70%+ acceptance rate) because it learned to mimic the target. This is how Anthropic{"'"}s and Meta{"'"}s speculative decoding systems work.</li>
                  <li><strong>Smaller model from same architecture:</strong> Using Llama-7B as a draft for Llama-70B. Acceptance rate is moderate (50-65%) because models share training data but not exact distributions.</li>
                  <li><strong>Retrieval-based drafting:</strong> Use cached token sequences from similar past requests as draft proposals. Works well for repetitive workloads (customer support, FAQ) with 60-75% acceptance rates.</li>
                  <li><strong>Medusa heads:</strong> Train additional prediction heads on top of the target model that predict tokens 2, 3, ... K steps ahead. No separate draft model needed. Acceptance rates of 60-70% with minimal memory overhead.</li>
                </ul>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Speculative Decoding Guarantees</strong>
                    A key mathematical property: speculative decoding produces <strong>exactly the same output
                    distribution</strong> as standard autoregressive decoding with the target model alone. It
                    is not an approximation. The acceptance/rejection sampling scheme guarantees that the final
                    token distribution is identical. This means speculative decoding is a pure speed optimization
                    with zero quality impact.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ COST-AWARE ROUTING ============ */}
          <section id="cost-aware-routing">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🎯</span>
                  Cost-Aware Routing &amp; Model Selection
                </h2>
                <p>
                  Not every query requires a 70B-parameter model. Asking {"\"What is the capital of France?\""}{' '}
                  and asking {"\"Explain the implications of quantum entanglement for cryptographic key distribution\""}{' '}
                  require vastly different model capabilities. <strong>Cost-aware routing</strong> matches
                  query complexity to model capability, achieving near-optimal quality at minimum cost.
                </p>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 24, marginBottom: 12, color: '#60a5fa' }}>
                  Quality-Cost Pareto Optimization
                </h3>
                <p>
                  The routing problem is fundamentally a Pareto optimization: maximize response quality
                  while minimizing inference cost. The router maintains a quality-cost model for each
                  available LLM:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Tier</th>
                        <th>Parameters</th>
                        <th>Cost per 1K tokens</th>
                        <th>Quality (MMLU)</th>
                        <th>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 1 (Small)</td>
                        <td>7-13B</td>
                        <td style={{ color: '#10b981' }}>$0.0002</td>
                        <td>65-72%</td>
                        <td>Simple factual Q&amp;A, classification, extraction</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 2 (Medium)</td>
                        <td>30-35B</td>
                        <td style={{ color: '#f59e0b' }}>$0.001</td>
                        <td>75-80%</td>
                        <td>Summarization, moderate reasoning, general chat</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 3 (Large)</td>
                        <td>65-70B</td>
                        <td style={{ color: '#ef4444' }}>$0.004</td>
                        <td>83-87%</td>
                        <td>Complex reasoning, creative writing, code generation</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tier 4 (Frontier)</td>
                        <td>400B+ / MoE</td>
                        <td style={{ color: '#ef4444' }}>$0.015</td>
                        <td>88-92%</td>
                        <td>Expert-level reasoning, research, multi-step analysis</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Router Architecture
                </h3>
                <p>
                  The cost-aware router is itself a lightweight ML model (or rule-based system) that classifies
                  incoming queries by complexity:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Feature extraction:</strong> Extract signals from the prompt including: token count, presence of reasoning keywords ({"\"analyze\""}, {"\"compare\""}, {"\"explain why\""}), question type (factual vs. open-ended), domain (code, math, general), and conversation history length.
                  </li>
                  <li>
                    <strong>Complexity classifier:</strong> A small BERT-based classifier (or even a decision tree) maps features to a complexity score (0-1). Trained on historical data where the label is {"\"did the small model produce an acceptable response?\""}. If the small model would succeed, route there. Latency overhead: ~5ms.
                  </li>
                  <li>
                    <strong>Cascade routing:</strong> An alternative approach where every request starts at the smallest model. If the model{"'"}s output confidence (token probabilities) is below a threshold, the request is escalated to the next tier. This adds latency for escalated requests but saves cost on the majority that are resolved at lower tiers.
                  </li>
                  <li>
                    <strong>Budget-aware constraints:</strong> Each customer or API key can have a cost budget. The router respects these constraints by adjusting the routing threshold — tighter budgets bias toward smaller models, while premium tiers default to larger models.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Routing Effectiveness
                </h3>
                <p>
                  Real-world routing studies show significant cost savings with minimal quality impact:
                </p>
                <ul className="inline-list">
                  <li><strong>40-50% of queries can be served by Tier 1 (7-13B models)</strong> with no measurable quality degradation. These are factual lookups, simple reformulations, and classification tasks.</li>
                  <li><strong>25-30% require Tier 2 (30-35B models)</strong> for moderate reasoning and summarization tasks.</li>
                  <li><strong>15-20% require Tier 3 (65-70B models)</strong> for complex generation and reasoning.</li>
                  <li><strong>5-10% require Tier 4 (frontier models)</strong> for the most challenging tasks.</li>
                  <li><strong>Blended cost savings: 55-65%</strong> compared to routing everything to the largest model, with less than 3% average quality regression.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Event-Driven Architecture for Routing Decisions
                </h3>
                <p>
                  Routing decisions and their outcomes are published to a{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> topic for offline analysis and router
                  retraining. Each event contains the prompt features, routing decision, model response,
                  latency, cost, and any user feedback. This feedback loop continuously improves routing
                  accuracy:
                </p>
                <ul className="inline-list">
                  <li><strong>A/B testing:</strong> New routing models are evaluated against the production router using shadow traffic. Only promoted when they demonstrate equal or better quality at lower cost.</li>
                  <li><strong>Drift detection:</strong> If query distribution shifts (e.g., a new feature launches that generates more complex queries), the router detects degraded performance and alerts the team via <TechTooltip techId="prometheus">Prometheus</TechTooltip> alerts.</li>
                  <li><strong>Per-domain tuning:</strong> Different API consumers have different query distributions. The router can maintain per-consumer routing models for higher accuracy.</li>
                </ul>

                <div className="note note--success" style={{ marginTop: 16 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Combined System Economics</strong>
                    The full optimization stack working together: semantic caching eliminates 30% of requests
                    (saving ~30% cost), cost-aware routing reduces per-request cost by 55-65% on the remaining
                    70%, continuous batching improves throughput by 3-5x (reducing GPU count), and speculative
                    decoding reduces latency by 2-3x (improving user experience). The net result is a{' '}
                    <strong>75-85% reduction in total cost of ownership</strong> compared to naive serving.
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
                  Scaling an LLM optimization layer requires addressing three independent dimensions:
                  the cache layer, the compute layer (GPUs), and the coordination layer. Each scales
                  differently and faces unique bottlenecks.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Component</th>
                        <th>Scaling Strategy</th>
                        <th>Key Metric</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic Cache</td>
                        <td>Horizontal sharding by embedding space partition. Each shard handles a subset of the vector space. Add shards as cache size grows.</td>
                        <td>Cache QPS and hit rate per shard</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Database</td>
                        <td>Partition by namespace (customer/use-case). Each partition maintains its own ANN index. <TechTooltip techId="pinecone">Pinecone</TechTooltip> handles this natively with pod scaling.</td>
                        <td>Search latency P99 and recall rate</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference Pool</td>
                        <td>Auto-scale based on queue depth and GPU utilization. Use <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with GPU node pools. Scale up when queue depth exceeds threshold; scale down when utilization drops below 50%.</td>
                        <td>Queue depth, GPU utilization, TTFT</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Batch Scheduler</td>
                        <td>One scheduler per GPU group. Schedulers are stateless and communicate with GPUs via <TechTooltip techId="grpc">gRPC</TechTooltip>. Add schedulers as GPU count grows.</td>
                        <td>Scheduling latency and batch utilization</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cost-Aware Router</td>
                        <td>Stateless service replicated behind a load balancer. Each instance runs the routing classifier independently. Horizontally scalable to any QPS.</td>
                        <td>Routing decision latency and accuracy</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Monitoring Pipeline</td>
                        <td><TechTooltip techId="kafka">Kafka</TechTooltip> for event streaming, <TechTooltip techId="prometheus">Prometheus</TechTooltip> for metrics, <TechTooltip techId="grafana">Grafana</TechTooltip> for dashboards. Scale Kafka partitions independently of compute.</td>
                        <td>Event lag and metric scrape interval</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Multi-Region Deployment
                </h3>
                <p>
                  For global deployments, the cache layer and inference layer have different replication
                  strategies:
                </p>
                <ul className="inline-list">
                  <li><strong>Cache replication:</strong> Semantic caches are replicated across regions with asynchronous sync. A cache hit in us-east can be propagated to eu-west within seconds. This means a popular query answered in one region quickly becomes cached globally.</li>
                  <li><strong>Inference locality:</strong> GPU inference runs in the region closest to the user to minimize latency. Each region maintains its own GPU pool with independent auto-scaling. Cross-region failover is supported but adds 50-100ms of network latency.</li>
                  <li><strong>Model distribution:</strong> Model weights are stored in regional <TechTooltip techId="s3">S3</TechTooltip> buckets and cached on GPU instance local NVMe storage. Model updates are rolled out region-by-region with canary deployments.</li>
                </ul>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 12, color: '#60a5fa' }}>
                  Auto-Scaling Configuration
                </h3>
                <p>
                  GPU auto-scaling is uniquely challenging because GPU instances take 3-10 minutes to boot
                  (download model weights, warm KV-cache). The scaling strategy must be predictive, not
                  reactive:
                </p>
                <ul className="inline-list">
                  <li><strong>Predictive scaling:</strong> Use historical traffic patterns to pre-scale GPU capacity 15-30 minutes before expected load increases. Monday morning spikes, for example, are predictable.</li>
                  <li><strong>Buffer capacity:</strong> Maintain 20-30% excess GPU capacity during business hours to absorb traffic bursts without queuing delays. During off-peak hours, scale down to 10% buffer.</li>
                  <li><strong>Warm instance pool:</strong> Keep a pool of GPU instances with model weights pre-loaded but not actively serving. These can begin accepting traffic in seconds rather than minutes.</li>
                  <li><strong>Spot/preemptible instances:</strong> Use spot instances for batch inference and low-priority workloads. Save 60-70% on GPU costs for workloads that tolerate occasional preemption.</li>
                </ul>

                <div className="note note--info" style={{ marginTop: 16 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Scaling Rule of Thumb</strong>
                    For every 100 QPS of LLM traffic (mixed model sizes), plan for approximately: 4-8 A100
                    GPUs for inference, 2 <TechTooltip techId="redis">Redis</TechTooltip> nodes for caching,
                    1 vector DB pod for semantic search, and 1 Kafka broker for event streaming. These numbers
                    assume continuous batching, a 30% cache hit rate, and a 40/30/20/10 split across model
                    tiers.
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
                  Bottlenecks &amp; Mitigations
                </h2>
                <p>
                  Every system has failure modes and performance bottlenecks. Identifying them proactively
                  and having mitigation strategies is what separates a production-ready design from a
                  whiteboard sketch.
                </p>

                <div className="table-wrapper" style={{ marginTop: 16 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Bottleneck</th>
                        <th>Impact</th>
                        <th>Mitigation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU memory exhaustion</td>
                        <td style={{ color: '#ef4444' }}>Requests are queued or rejected. Latency spikes to 10s+.</td>
                        <td>PagedAttention reduces waste by 90%. Preemptive swapping moves KV-cache to CPU when GPU memory is at 90%. Auto-scaling adds capacity within minutes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Semantic cache false positives</td>
                        <td style={{ color: '#ef4444' }}>Users receive incorrect cached answers. Trust erosion.</td>
                        <td>Multi-stage verification (hash + embedding + semantic check). Configurable per-domain thresholds. User feedback loop for rapid eviction of bad entries.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector DB latency spikes</td>
                        <td style={{ color: '#f59e0b' }}>Cache lookup exceeds 50ms budget, degrading overall latency.</td>
                        <td>Timeout with fallback to exact-match only. Circuit breaker pattern: if vector DB fails 3 times in 10 seconds, bypass for 30 seconds. Async cache population.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Draft model divergence</td>
                        <td style={{ color: '#f59e0b' }}>Low acceptance rate in speculative decoding, reducing speedup.</td>
                        <td>Monitor acceptance rate per task type. Dynamically disable speculative decoding when acceptance rate drops below 45% (net speedup becomes negative at that point).</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Router misclassification</td>
                        <td style={{ color: '#f59e0b' }}>Complex queries sent to small models produce low-quality responses.</td>
                        <td>Cascade routing with confidence checking. If small model output confidence is below threshold, escalate to larger model. Log and retrain router on misclassifications.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold start on GPU scale-up</td>
                        <td style={{ color: '#f59e0b' }}>New GPU instances take 3-10 minutes to load model weights.</td>
                        <td>Warm instance pool with pre-loaded models. Model weights on local NVMe (10x faster than network load). Predictive scaling based on traffic patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Kafka event lag</td>
                        <td style={{ color: '#10b981' }}>Routing feedback loop delayed, router uses stale data.</td>
                        <td>Increase Kafka partition count. Use separate consumer groups for real-time monitoring vs. batch retraining. Alert on consumer lag exceeding 5 minutes.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 16 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Graceful Degradation Hierarchy</strong>
                    When the system is under extreme load, degrade in this order: (1) disable speculative
                    decoding (saves GPU memory), (2) increase semantic cache threshold to serve more from
                    cache (may increase false positives slightly), (3) route more traffic to smaller models
                    (reduces quality marginally), (4) enable request queuing with SLA-based priority, (5)
                    shed non-priority traffic with HTTP 429. Each level trades a small amount of quality for
                    significant capacity relief.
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
                  Trade-offs &amp; Decisions
                </h2>
                <p>
                  Every design decision in this system involves a trade-off. In an interview, articulating
                  these trade-offs — and explaining <strong>why you chose one side</strong> — is more
                  important than the choice itself.
                </p>

                {[
                  {
                    title: 'Cache Hit Rate vs. Accuracy',
                    desc: 'Lower similarity thresholds increase hit rate (saving cost) but increase false positives (reducing quality). We chose a default threshold of 0.95 with per-domain overrides because: at 10M daily requests, even a 1% increase in false positives means 30,000 wrong answers. For most applications, accuracy is more valuable than the marginal cost savings of a lower threshold. Domains with high tolerance (FAQ bots) can opt into lower thresholds.',
                  },
                  {
                    title: 'Speculative Decoding Overhead vs. Speedup',
                    desc: 'Speculative decoding adds memory overhead (draft model weights + draft KV-cache) and complexity. For creative/unpredictable tasks with low acceptance rates (<45%), it can actually be slower than standard decoding due to wasted verification passes. We chose to make it adaptive: enable by default, but monitor acceptance rate per-request and disable dynamically when it drops below 45%.',
                  },
                  {
                    title: 'Cost-Aware Routing Complexity vs. Savings',
                    desc: 'A simple router (rule-based) is easy to maintain but leaves 10-15% cost savings on the table compared to an ML-based router. An ML router is more accurate but requires training data, monitoring, and retraining infrastructure. We chose the ML approach because the 55-65% cost savings (vs. 40-50% for rules) justifies the additional complexity at our scale. The Kafka feedback loop makes retraining automated.',
                  },
                  {
                    title: 'Prefill-Decode Disaggregation vs. Simplicity',
                    desc: 'Disaggregating prefill and decode onto separate GPU pools improves throughput by 20-40% but adds KV-cache transfer overhead and operational complexity (two separate auto-scaling policies, two GPU pools). We chose disaggregation at scale (500+ GPUs) because the throughput gains translate to 20-40% fewer GPUs needed. Below 50 GPUs, the operational complexity is not justified — use co-located prefill/decode instead.',
                  },
                  {
                    title: 'Cache Storage: Embedded vs. External Vector DB',
                    desc: 'An embedded vector index (FAISS on the application server) has lower latency (~2ms) but cannot be shared across instances or scaled independently. An external vector DB (Pinecone/Weaviate) adds 10-20ms latency but provides independent scaling, persistence, and multi-instance access. We chose external because: (a) the cache must be shared across all API servers, (b) the cache grows independently of compute, and (c) 10-20ms is negligible compared to the ~500ms+ we save on cache hits.',
                  },
                  {
                    title: 'Prompt Compression Quality vs. Latency',
                    desc: 'Aggressive compression (context distillation) achieves 5-10x compression but adds 200ms of overhead and risks 2-4% quality loss. Lightweight compression (stop word removal, token merging) achieves only 1.5-2x compression but adds under 5ms with negligible quality impact. We chose a tiered approach: lightweight compression for all prompts, aggressive compression only for prompts exceeding 4K tokens where the prefill savings far exceed the compression overhead.',
                  },
                ].map((tradeoff, i) => (
                  <div key={i} className="card" style={{ padding: 20, marginTop: i === 0 ? 16 : 12 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#60a5fa', marginBottom: 8 }}>
                      {tradeoff.title}
                    </h3>
                    <p style={{ margin: 0, lineHeight: 1.7, color: '#cbd5e1' }}>{tradeoff.desc}</p>
                  </div>
                ))}

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Strategy</strong>
                    When discussing trade-offs in an interview, use this framework: (1) State the trade-off
                    clearly, (2) explain what each side optimizes for, (3) state your choice and the
                    quantitative reasoning behind it, (4) mention under what conditions you would choose
                    the other side. This demonstrates maturity and systems thinking.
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
                  References &amp; Further Reading
                </h2>

                <ul className="references-list">
                  <li><span>1.</span>{"\"Efficient Memory Management for Large Language Model Serving with PagedAttention\""} - Kwon et al. (vLLM, UC Berkeley)</li>
                  <li><span>2.</span>{"\"ORCA: A Distributed Serving System for Transformer-Based Generative Models\""} - Yu et al. (Seoul National University)</li>
                  <li><span>3.</span>{"\"Fast Inference from Transformers via Speculative Decoding\""} - Leviathan et al. (Google Research)</li>
                  <li><span>4.</span>{"\"GPTCache: An Open-Source Semantic Cache for LLM Applications\""} - Zilliz</li>
                  <li><span>5.</span>{"\"Prompt Compression and Contrastive Conditioning for Controllability and Toxicity Reduction in Language Models\""} - Wingate et al. (BYU)</li>
                  <li><span>6.</span>{"\"FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance\""} - Chen et al. (Stanford)</li>
                  <li><span>7.</span>{"\"Medusa: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads\""} - Cai et al. (Princeton / Together AI)</li>
                  <li><span>8.</span>{"\"DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving\""} - Zhong et al. (Peking University)</li>
                  <li><span>9.</span>{"\"Splitwise: Efficient Generative LLM Inference Using Phase Splitting\""} - Patel et al. (Microsoft Research / UW)</li>
                  <li><span>10.</span>{"\"Optimizing LLM Inference: A Deep Dive into Continuous Batching\""} - Anyscale Engineering Blog</li>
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
                    { id: 's3', name: 'S3', icon: '🪣' },
                    { id: 'docker', name: 'Docker', icon: '🐳' },
                    { id: 'kubernetes', name: 'Kubernetes', icon: '☸️' },
                    { id: 'grpc', name: 'gRPC', icon: '🔗' },
                    { id: 'prometheus', name: 'Prometheus', icon: '📊' },
                    { id: 'grafana', name: 'Grafana', icon: '📈' },
                    { id: 'pinecone', name: 'Pinecone', icon: '🌲' },
                    { id: 'weaviate', name: 'Weaviate', icon: '🕸️' },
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

export default LLMCachingOptimization;
