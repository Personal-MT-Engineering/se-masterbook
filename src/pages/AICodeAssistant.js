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
  { id: 'context-window', label: 'Code Context Window' },
  { id: 'llm-architecture', label: 'LLM Architecture for Code' },
  { id: 'ide-integration', label: 'IDE Integration & Completion Pipeline' },
  { id: 'code-retrieval', label: 'Code Retrieval & RAG' },
  { id: 'safety-security', label: 'Safety & Security' },
  { id: 'evaluation', label: 'Evaluation & Quality Metrics' },
  { id: 'scaling', label: 'Scaling Strategies' },
  { id: 'bottlenecks', label: 'Bottlenecks & Mitigations' },
  { id: 'tradeoffs', label: 'Trade-offs & Decisions' },
  { id: 'references', label: 'References' },
];

function AICodeAssistant() {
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
            <h1 className="problem-detail__title">Design an AI-Powered Code Assistant (like Copilot)</h1>
            <div className="problem-detail__meta">
              <span className="problem-detail__meta-item">📖 55 min read</span>
              <span className="problem-detail__meta-item">🏢 GitHub, OpenAI, Google, Amazon, JetBrains</span>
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
                    <span className="summary-box__item-value">Design a real-time AI code completion and generation system integrated into IDEs</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Scale</span>
                    <span className="summary-box__item-value">10M+ developers, 1B+ completions/day, sub-300ms inline latency</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Key Challenges</span>
                    <span className="summary-box__item-value">Real-time code generation, context assembly, codebase-aware RAG, secret filtering</span>
                  </div>
                  <div className="summary-box__item">
                    <span className="summary-box__item-label">Core Tech</span>
                    <span className="summary-box__item-value">Code LLMs, fill-in-middle, vector embeddings, GPU inference, streaming gRPC</span>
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
                  An AI-powered code assistant is an intelligent system that integrates directly into a
                  developer's IDE to provide real-time code completions, multi-line suggestions, code
                  explanations, refactoring assistance, and natural-language-to-code generation. Products
                  like GitHub Copilot, Amazon CodeWhisperer (now Amazon Q Developer), Google Gemini Code Assist,
                  and JetBrains AI Assistant have redefined how software is written.
                </p>
                <p>
                  As of 2026, GitHub Copilot alone has over <strong>10 million paying subscribers</strong> and
                  generates over <strong>1 billion code suggestions per day</strong>. Developers accept
                  approximately <strong>30-40% of inline suggestions</strong>, and studies show Copilot
                  users complete tasks <strong>55% faster</strong> than those without it. This is not a
                  novelty tool — it is a core productivity multiplier reshaping the economics of software
                  engineering.
                </p>
                <p>
                  Designing such a system is one of the most challenging system design problems because it
                  sits at the intersection of <strong>large-scale ML inference</strong>,{' '}
                  <strong>real-time systems with strict latency budgets</strong>, and{' '}
                  <strong>deep integration with developer tooling</strong>. It tests your understanding of
                  LLM serving, streaming architectures, code understanding, retrieval-augmented generation,
                  and security-sensitive data handling.
                </p>

                <div className="note note--info">
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Interview Tip</strong>
                    This problem is increasingly asked at companies building AI developer tools. The interviewer
                    wants to see you reason about the unique constraints of code generation — sub-300ms latency
                    for inline completions, the fill-in-middle paradigm, context window management, and the
                    security implications of a model trained on public code. Start by clarifying the scope:
                    inline completions vs. chat-based generation vs. autonomous coding agents.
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
                  architecture from first principles</strong>. An AI code assistant has unique constraints
                  that distinguish it from a typical web application or even a standard LLM chatbot. Here
                  is the reasoning chain.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 28, marginBottom: 16, color: '#60a5fa' }}>
                  Step 1: Decompose the Problem into Core Behaviors
                </h3>
                <p>
                  Strip away the product name and identify the fundamental operations. An AI code assistant
                  does four things:
                </p>
                <ul className="inline-list">
                  <li><strong>Inline completion:</strong> As the developer types, predict the next tokens (characters, words, or lines) and display them as ghost text. Latency budget: under 300ms.</li>
                  <li><strong>Multi-line generation:</strong> Given a function signature, comment, or partial block, generate the full implementation. Latency budget: under 2 seconds for first token.</li>
                  <li><strong>Chat-based interaction:</strong> Developer asks a question about their codebase ("explain this function," "write a unit test for X") and receives a conversational response with code.</li>
                  <li><strong>Context assembly:</strong> Gather relevant code from the current file, open tabs, imported modules, and the broader repository to feed as context to the model.</li>
                </ul>
                <p>
                  This decomposition reveals the <strong>latency asymmetry</strong>. Inline completions
                  must feel instantaneous (under 300ms end-to-end) while chat responses can tolerate
                  1-3 seconds for first token. This single observation forces us to use different model
                  sizes and serving strategies for each mode.
                </p>

                <div className="note note--tip">
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interviewer's Perspective</strong>
                    When you say "inline completion and chat have fundamentally different latency requirements,
                    so they need different serving strategies," the interviewer knows you understand the problem
                    at a systems level, not just a product level.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 2: Identify the Hardest Sub-Problems
                </h3>
                <p>
                  Not all components are equally difficult. We rank sub-problems by complexity:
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Real-Time Inline Completion</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>Must generate meaningful code in under 300ms end-to-end including network round-trip. Requires speculative decoding, model distillation, and aggressive caching. Every keystroke can trigger a new request, creating massive request volume.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Assembly and RAG</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Very Hard</td>
                        <td>The model needs to understand not just the current file but the entire repository — types, imports, function signatures across hundreds of files. Context windows are finite (8K-128K tokens), so selecting the most relevant code is a retrieval problem at scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Inference at Scale</td>
                        <td style={{ color: '#ef4444', fontWeight: 600 }}>Hard</td>
                        <td>Serving a 15B-parameter model to 10M concurrent developers requires thousands of GPUs. Batching, KV-cache management, and model parallelism are non-trivial. GPU cost is the dominant expense — $2-5 per user per month.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Security and Secrets Filtering</td>
                        <td style={{ color: '#f59e0b', fontWeight: 600 }}>Medium</td>
                        <td>The model must never suggest hardcoded API keys, passwords, or secrets. It must also respect license compliance — not reproducing GPL code in a proprietary codebase. Requires post-processing filters and training data curation.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>IDE Plugin Development</td>
                        <td style={{ color: '#10b981', fontWeight: 600 }}>Low</td>
                        <td>VS Code, JetBrains, and Neovim all have well-documented extension APIs. The plugin is a thin client that collects context and renders suggestions. Well-understood engineering, not a design challenge.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ marginTop: 16 }}>
                  <strong>Key insight:</strong> The real-time inference pipeline is the hardest problem. This
                  is where 60% of your design time should go. The interviewer will probe how you achieve
                  sub-300ms latency while maintaining suggestion quality.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 3: Derive Constraints from Scale
                </h3>
                <p>
                  The numbers dictate the technology. We calculate requirements and let them force
                  our decisions:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>~12K completion requests per second</strong> — 10M developers, each typing
                    approximately 100 completions per active hour, across 8 active hours with timezone
                    distribution. A single GPU serving a 15B model handles approximately 20-50 requests/second.
                    We need 250-600 GPU instances just for inline completions.
                  </li>
                  <li>
                    <strong>Under 300ms end-to-end for inline</strong> — Network round-trip takes 20-80ms.
                    Context assembly takes 10-30ms. That leaves 190-270ms for model inference. At 15B parameters,
                    generating 30-50 tokens in that budget requires optimized serving (vLLM, TensorRT-LLM)
                    and potentially smaller distilled models (1B-7B) for inline.
                  </li>
                  <li>
                    <strong>Context windows of 8K-128K tokens</strong> — A typical source file is 200-500
                    tokens. A full repository can be 500K-10M tokens. We cannot send the entire repo to the
                    model. This forces a retrieval layer to select the most relevant snippets.
                  </li>
                  <li>
                    <strong>1B+ suggestions per day</strong> — At 30-40% acceptance rate, approximately 300-400M
                    acceptances per day. Each acceptance and rejection is a training signal. Telemetry
                    infrastructure must handle this volume.
                  </li>
                </ul>

                <div className="note note--success">
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>The "Why" Framework</strong>
                    Every technology choice answers: "Why this and not something simpler?" We use a 1B-parameter
                    distilled model for inline completions not because bigger is better, but because the 300ms
                    latency budget physically prevents using a 70B model. The constraint forced the choice. For
                    chat interactions, where 2-3 seconds is acceptable, we can use a larger, more capable model.
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Step 4: Design Top-Down, Then Validate Bottom-Up
                </h3>
                <p>
                  The process we follow from here:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'High-Level Architecture',
                      desc: 'Map the data flow from keystroke in the IDE to suggestion rendered on screen. Identify the IDE plugin, context collector, API gateway, inference cluster, and supporting services.',
                    },
                    {
                      title: 'Deep-Dive: Real-Time Completion Pipeline',
                      desc: 'Zoom into the critical path. How does the system assemble context, call the model, stream tokens back, and render a suggestion in under 300ms? This is where you prove depth.',
                    },
                    {
                      title: 'Code Retrieval and RAG Architecture',
                      desc: 'Design the embedding and indexing pipeline that makes the model codebase-aware. How do you index a 100K-file monorepo and retrieve relevant snippets in under 50ms?',
                    },
                    {
                      title: 'Safety, Security, and Compliance',
                      desc: 'How do you prevent the model from leaking secrets, reproducing copyrighted code, or generating insecure patterns? This is a unique constraint of code generation systems.',
                    },
                    {
                      title: 'Validate with Back-of-Envelope Math',
                      desc: 'Does the GPU cluster have enough capacity for 12K QPS? Does the vector store handle 10M repositories worth of embeddings? Numbers catch wishful thinking.',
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
                    Many candidates jump straight to "we use GPT-4 to generate code." This ignores the
                    fundamental constraints: GPT-4 has 500ms+ latency per token, costs $0.03/1K input tokens,
                    and is a general-purpose model. For inline completions at 12K QPS, you need a specialized,
                    smaller model served on your own GPU infrastructure with optimized inference. The interviewer
                    wants to see you reason about why, not just pick the biggest model.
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
                      <li>Real-time inline code completions as the developer types (ghost text)</li>
                      <li>Multi-line and full-function code generation from comments or signatures</li>
                      <li>Chat-based code Q&A: explain code, write tests, refactor, debug</li>
                      <li>Codebase-aware suggestions using repository context (imports, types, APIs)</li>
                      <li>Support for 20+ programming languages (Python, TypeScript, Java, Go, Rust, etc.)</li>
                      <li>IDE integration for VS Code, JetBrains, Neovim, and Visual Studio</li>
                      <li>Fill-in-middle completion (predict code between prefix and suffix)</li>
                      <li>Telemetry collection for acceptance rate, edit distance, and user retention</li>
                    </ul>
                  </div>

                  <div className="requirements-card requirements-card--non-functional">
                    <div className="requirements-card__title">
                      <span style={{ color: '#f59e0b' }}>⚡</span> Non-Functional Requirements
                    </div>
                    <ul className="requirements-list">
                      <li>Inline completion latency under 300ms (p95 end-to-end)</li>
                      <li>Chat first-token latency under 2 seconds (p95)</li>
                      <li>High availability (99.9% uptime SLA)</li>
                      <li>Support 10M+ concurrent developer sessions</li>
                      <li>Throughput: 1B+ suggestions per day</li>
                      <li>No secrets or API keys in generated code</li>
                      <li>License compliance — no verbatim reproduction of copyleft code</li>
                      <li>Graceful degradation when GPU capacity is exhausted</li>
                    </ul>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 24 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Why These Requirements Matter for the Design</strong>
                    <br />
                    <strong>"Under 300ms for inline completions"</strong> — This single constraint eliminates
                    using frontier models (GPT-4, Claude) for inline suggestions. A 70B+ parameter model
                    generates at approximately 30-60 tokens/second, meaning 30 tokens takes 500ms-1s of
                    pure inference time, excluding network overhead. We must use a smaller, specialized model
                    (1B-7B parameters) that generates at 200+ tokens/second. The latency requirement forces
                    the entire model architecture.
                    <br /><br />
                    <strong>"No secrets in generated code"</strong> — This means every suggestion must pass
                    through a post-processing filter that detects patterns matching API keys, passwords,
                    connection strings, and other secrets before being sent to the client. This adds latency
                    to the critical path, so the filter must run in under 5ms.
                  </div>
                </div>

                <div className="note note--warning" style={{ marginTop: 16 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>Scope Decision</strong>
                    For this design, we focus on the core code completion and chat pipeline. We will not
                    cover autonomous coding agents (multi-step planning), PR review automation, or
                    fine-tuning on proprietary codebases in detail, but will note how they extend the
                    architecture.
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
                    <div className="estimation-card__label">Active Developers</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">1B+</div>
                    <div className="estimation-card__label">Daily Suggestions</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">~12K</div>
                    <div className="estimation-card__label">Completion QPS</div>
                  </motion.div>
                  <motion.div className="estimation-card" whileHover={{ scale: 1.03 }}>
                    <div className="estimation-card__value">&lt;300ms</div>
                    <div className="estimation-card__label">Inline Latency</div>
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Inline Completion QPS</td>
                        <td>10M devs x 100 completions/hr x 0.42 (active ratio) / 3600s</td>
                        <td><code>~11,700</code></td>
                        <td>Each GPU serves 20-50 req/s. Need 250-600 GPU instances for inline alone.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Peak Completion QPS</td>
                        <td>11,700 x 3 (peak factor, US business hours)</td>
                        <td><code>~35,000</code></td>
                        <td>Auto-scaling GPU pools needed. Cannot pre-provision for peak — too expensive.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Chat QPS</td>
                        <td>10M devs x 10 chat queries/day / 28,800s (8hr window)</td>
                        <td><code>~3,500</code></td>
                        <td>Separate model pool. Larger models (15B-70B) acceptable due to relaxed latency.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory (Inline Model)</td>
                        <td>7B params x 2 bytes (FP16) + KV cache overhead</td>
                        <td><code>~18 GB per model</code></td>
                        <td>Fits on a single A100 (80GB) with room for batched KV caches of 4-8 concurrent requests.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory (Chat Model)</td>
                        <td>34B params x 2 bytes (FP16) + KV cache</td>
                        <td><code>~72 GB per model</code></td>
                        <td>Requires a full A100-80GB or tensor parallelism across 2x A10G GPUs.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Daily Telemetry Events</td>
                        <td>1B suggestions x 3 events (shown, accepted/rejected, edited)</td>
                        <td><code>~3B events/day</code></td>
                        <td>Requires streaming ingestion pipeline. Kafka to data warehouse.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Store Size</td>
                        <td>10M repos x 1000 chunks avg x 768-dim x 4 bytes</td>
                        <td><code>~30 TB vectors</code></td>
                        <td>Distributed vector database required. Cannot fit in single-node FAISS.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Key Insight: GPU Cost is the Dominant Constraint</strong>
                    A single A100 GPU costs approximately $2-3/hour on cloud. With 500 GPUs for inline and
                    200 for chat, the monthly GPU bill is approximately <strong>$1.2M-$1.5M</strong>. At $10/user/month
                    with 10M users, revenue is $100M/month — GPU costs are 1-2% of revenue. But if the acceptance
                    rate drops (bad suggestions), users churn, and the economics collapse. Quality is not just a
                    product metric — it is a business survival metric.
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
                      title: 'Why an IDE Plugin (Not a Web App)?',
                      desc: 'Constraint: The system must respond to every keystroke in under 300ms. A web app introduces browser overhead (DOM rendering, JavaScript GC pauses) and lacks access to the local filesystem (open files, git history, project structure). An IDE plugin runs natively, can read the entire project workspace, monitors cursor position and file changes in real time, and renders ghost text with zero additional latency. The plugin is a thin client — it collects context and sends it to the backend. All heavy computation happens server-side.',
                    },
                    {
                      title: 'Why a Context Collector (Separate from the Plugin)?',
                      desc: 'Constraint: The model\'s context window is finite (8K-128K tokens), but a repository can be millions of tokens. We need an intelligent component that selects the most relevant code snippets to include as context. The Context Collector gathers: (1) current file content with cursor position, (2) recently edited files, (3) imported modules and their type signatures, (4) relevant snippets from the repository index via vector search. Without this, the model would either see too little context (just the current file) or too much (exceeding the context window, diluting relevance).',
                    },
                    {
                      title: 'Why an API Gateway?',
                      desc: 'Constraint: 35K QPS at peak, authentication for 10M users, rate limiting per subscription tier (free users get fewer completions). The API Gateway centralizes JWT validation, subscription-tier rate limiting (free: 50 completions/hr, pro: unlimited), request routing (inline requests to small-model cluster, chat requests to large-model cluster), and request deduplication (if a user types quickly, cancel the in-flight request and send only the latest). Without it, every downstream service would need independent auth and rate-limiting logic.',
                    },
                    {
                      title: 'Why Two Model Pools (Small + Large)?',
                      desc: 'Constraint: Inline completions need under 300ms; chat interactions can tolerate 2 seconds. A single model cannot satisfy both. The small model (1B-7B params, e.g., a distilled CodeLlama or StarCoder variant) generates at 200-400 tokens/second — fast enough for 30-50 token inline suggestions in under 200ms. The large model (15B-34B params) generates at 40-80 tokens/second — too slow for inline but produces higher-quality, more contextually aware code for chat. This is not premature optimization — it is physics. Transformer inference time scales linearly with parameter count.',
                    },
                    {
                      title: 'Why a Vector Store for Code Embeddings?',
                      desc: 'Constraint: The model must understand code beyond the current file — referencing project-specific types, APIs, and patterns. Stuffing the entire repo into the context window is impossible (too many tokens). Instead, we embed each code chunk (function, class, module) as a vector and store it in a vector database. At query time, we embed the current coding context and retrieve the top-K most relevant chunks via approximate nearest neighbor search in under 20ms. This is Retrieval-Augmented Generation (RAG) applied to code.',
                    },
                    {
                      title: 'Why a Post-Processing Pipeline?',
                      desc: 'Constraint: The model must never suggest secrets (API keys, passwords) or reproduce copyrighted code verbatim. Raw model output cannot be trusted. The post-processing pipeline runs three filters in series: (1) secret detection via regex patterns matching common key formats (AWS, GitHub, Stripe keys), (2) license compliance check against a database of known copyleft-licensed code snippets, (3) syntax validation ensuring the suggestion is syntactically valid in the target language. Total filter latency budget: under 10ms.',
                    },
                    {
                      title: 'Why a Telemetry Pipeline?',
                      desc: 'Constraint: 3B events per day (suggestion shown, accepted, rejected, edited). This data feeds the model improvement loop — if acceptance rate drops for Python f-strings, the training team needs to know within hours. We use Kafka for streaming ingestion and a data warehouse for analytics. Without telemetry, we are flying blind — unable to measure quality, detect regressions, or prioritize model improvements.',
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
                    Notice that we did not start with "let's use GPT-4" or "let's deploy on Kubernetes."
                    We started with constraints (latency, throughput, context window size) and derived the
                    technology choices. This is the difference between a junior engineer who lists technologies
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
                  <span className="content-section__title-icon">🏗️</span>
                  High-Level Architecture
                </h2>
                <p>
                  Now that we have justified every component, let us see how they connect. The system
                  follows a pipeline architecture optimized for low-latency inference, with{' '}
                  <TechTooltip techId="grpc">gRPC streaming</TechTooltip> on the critical path and{' '}
                  <TechTooltip techId="kafka">Kafka</TechTooltip> for asynchronous side-effects.
                </p>

                {/* SVG Architecture Diagram */}
                <div style={{ margin: '32px 0', overflowX: 'auto' }}>
                  <svg viewBox="0 0 1100 620" style={{ width: '100%', maxWidth: 1100, height: 'auto', fontFamily: 'inherit' }}>
                    <defs>
                      <marker id="arrow-ai" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#60a5fa" />
                      </marker>
                      <marker id="arrow-ai-green" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#34d399" />
                      </marker>
                      <marker id="arrow-ai-orange" viewBox="0 0 10 7" refX="10" refY="3.5" markerWidth="8" markerHeight="6" orient="auto-start-auto">
                        <path d="M 0 0 L 10 3.5 L 0 7 z" fill="#fb923c" />
                      </marker>
                      <linearGradient id="bg-ide" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.08" />
                      </linearGradient>
                      <linearGradient id="bg-gateway" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.08" />
                      </linearGradient>
                      <linearGradient id="bg-inference" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.08" />
                      </linearGradient>
                      <linearGradient id="bg-support" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.08" />
                      </linearGradient>
                    </defs>

                    {/* Background labels */}
                    <text x="20" y="28" fill="#94a3b8" fontSize="11" fontWeight="600" letterSpacing="1">CLIENT LAYER</text>
                    <text x="20" y="168" fill="#94a3b8" fontSize="11" fontWeight="600" letterSpacing="1">EDGE LAYER</text>
                    <text x="20" y="298" fill="#94a3b8" fontSize="11" fontWeight="600" letterSpacing="1">INFERENCE LAYER</text>
                    <text x="20" y="458" fill="#94a3b8" fontSize="11" fontWeight="600" letterSpacing="1">SUPPORT SERVICES</text>

                    {/* IDE Plugin */}
                    <rect x="60" y="40" width="180" height="100" rx="12" fill="url(#bg-ide)" stroke="#7c3aed" strokeWidth="1.5" />
                    <text x="150" y="72" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700">IDE Plugin</text>
                    <text x="150" y="92" textAnchor="middle" fill="#94a3b8" fontSize="10">VS Code / JetBrains /</text>
                    <text x="150" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10">Neovim / Visual Studio</text>
                    <text x="150" y="125" textAnchor="middle" fill="#a78bfa" fontSize="9">Keystroke listener + Ghost text</text>

                    {/* Context Collector */}
                    <rect x="310" y="40" width="180" height="100" rx="12" fill="url(#bg-ide)" stroke="#7c3aed" strokeWidth="1.5" />
                    <text x="400" y="72" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontWeight="700">Context Collector</text>
                    <text x="400" y="92" textAnchor="middle" fill="#94a3b8" fontSize="10">Current file + Open tabs +</text>
                    <text x="400" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10">Imports + Git context</text>
                    <text x="400" y="125" textAnchor="middle" fill="#a78bfa" fontSize="9">Prefix + Suffix extraction</text>

                    {/* Arrow: IDE Plugin -> Context Collector */}
                    <line x1="240" y1="90" x2="308" y2="90" stroke="#7c3aed" strokeWidth="1.5" markerEnd="url(#arrow-ai)" />
                    <text x="274" y="82" textAnchor="middle" fill="#94a3b8" fontSize="8">keystrokes</text>

                    {/* API Gateway */}
                    <rect x="310" y="180" width="180" height="90" rx="12" fill="url(#bg-gateway)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="400" y="210" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">API Gateway</text>
                    <text x="400" y="230" textAnchor="middle" fill="#94a3b8" fontSize="10">Auth + Rate Limit +</text>
                    <text x="400" y="243" textAnchor="middle" fill="#94a3b8" fontSize="10">Routing + Dedup</text>
                    <text x="400" y="260" textAnchor="middle" fill="#60a5fa" fontSize="9">gRPC streaming</text>

                    {/* Arrow: Context Collector -> API Gateway */}
                    <line x1="400" y1="140" x2="400" y2="178" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-ai)" />
                    <text x="425" y="162" fill="#94a3b8" fontSize="8">context payload</text>

                    {/* Code LLM - Inline (Small) */}
                    <rect x="140" y="310" width="200" height="110" rx="12" fill="url(#bg-inference)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="240" y="340" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Code LLM (Inline)</text>
                    <text x="240" y="360" textAnchor="middle" fill="#94a3b8" fontSize="10">1B-7B params (distilled)</text>
                    <text x="240" y="375" textAnchor="middle" fill="#94a3b8" fontSize="10">Fill-in-Middle (FIM)</text>
                    <text x="240" y="390" textAnchor="middle" fill="#34d399" fontSize="9">200-400 tok/s per GPU</text>
                    <text x="240" y="408" textAnchor="middle" fill="#34d399" fontSize="9">vLLM / TensorRT-LLM</text>

                    {/* Code LLM - Chat (Large) */}
                    <rect x="420" y="310" width="200" height="110" rx="12" fill="url(#bg-inference)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="520" y="340" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">Code LLM (Chat)</text>
                    <text x="520" y="360" textAnchor="middle" fill="#94a3b8" fontSize="10">15B-34B params</text>
                    <text x="520" y="375" textAnchor="middle" fill="#94a3b8" fontSize="10">Instruct-tuned</text>
                    <text x="520" y="390" textAnchor="middle" fill="#34d399" fontSize="9">40-80 tok/s per GPU</text>
                    <text x="520" y="408" textAnchor="middle" fill="#34d399" fontSize="9">Streaming response</text>

                    {/* Post-Processing */}
                    <rect x="700" y="310" width="180" height="110" rx="12" fill="url(#bg-gateway)" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="790" y="340" textAnchor="middle" fill="#93c5fd" fontSize="13" fontWeight="700">Post-Processing</text>
                    <text x="790" y="360" textAnchor="middle" fill="#94a3b8" fontSize="10">Secret detection</text>
                    <text x="790" y="375" textAnchor="middle" fill="#94a3b8" fontSize="10">License compliance</text>
                    <text x="790" y="390" textAnchor="middle" fill="#94a3b8" fontSize="10">Syntax validation</text>
                    <text x="790" y="408" textAnchor="middle" fill="#60a5fa" fontSize="9">Under 10ms budget</text>

                    {/* Arrows: Gateway -> LLMs */}
                    <line x1="370" y1="270" x2="280" y2="308" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow-ai-green)" />
                    <text x="300" y="285" fill="#94a3b8" fontSize="8">inline req</text>
                    <line x1="430" y1="270" x2="490" y2="308" stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrow-ai-green)" />
                    <text x="480" y="285" fill="#94a3b8" fontSize="8">chat req</text>

                    {/* Arrows: LLMs -> Post-Processing */}
                    <line x1="340" y1="365" x2="698" y2="365" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-ai)" />
                    <line x1="620" y1="365" x2="698" y2="365" stroke="#60a5fa" strokeWidth="1.5" markerEnd="url(#arrow-ai)" />
                    <text x="530" y="355" textAnchor="middle" fill="#94a3b8" fontSize="8">raw tokens</text>

                    {/* Arrow: Post-Processing -> back to IDE (curved) */}
                    <path d="M 880 365 Q 950 365 950 225 Q 950 90 240 90" stroke="#34d399" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-ai-green)" strokeDasharray="6,3" />
                    <text x="970" y="230" fill="#6ee7b7" fontSize="9" fontWeight="600">Suggestion</text>
                    <text x="970" y="243" fill="#94a3b8" fontSize="8">streamed back</text>

                    {/* Support Services Row */}
                    {/* Codebase Index / Embedding Store */}
                    <rect x="60" y="475" width="200" height="100" rx="12" fill="url(#bg-support)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="160" y="505" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">Codebase Index</text>
                    <text x="160" y="525" textAnchor="middle" fill="#94a3b8" fontSize="10">Vector embeddings (768-dim)</text>
                    <text x="160" y="540" textAnchor="middle" fill="#94a3b8" fontSize="10">AST + symbol graph</text>
                    <text x="160" y="558" textAnchor="middle" fill="#fbbf24" fontSize="9">HNSW index, ~30TB total</text>

                    {/* Embedding Store */}
                    <rect x="320" y="475" width="180" height="100" rx="12" fill="url(#bg-support)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="410" y="505" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">Embedding Store</text>
                    <text x="410" y="525" textAnchor="middle" fill="#94a3b8" fontSize="10">Elasticsearch + pgvector</text>
                    <text x="410" y="540" textAnchor="middle" fill="#94a3b8" fontSize="10">Chunk-level retrieval</text>
                    <text x="410" y="558" textAnchor="middle" fill="#fbbf24" fontSize="9">Under 20ms ANN search</text>

                    {/* Telemetry */}
                    <rect x="560" y="475" width="180" height="100" rx="12" fill="url(#bg-support)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="650" y="505" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">Telemetry Pipeline</text>
                    <text x="650" y="525" textAnchor="middle" fill="#94a3b8" fontSize="10">Kafka + data warehouse</text>
                    <text x="650" y="540" textAnchor="middle" fill="#94a3b8" fontSize="10">Acceptance rate tracking</text>
                    <text x="650" y="558" textAnchor="middle" fill="#fbbf24" fontSize="9">3B events/day</text>

                    {/* Model Registry */}
                    <rect x="800" y="475" width="180" height="100" rx="12" fill="url(#bg-support)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="890" y="505" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">Model Registry</text>
                    <text x="890" y="525" textAnchor="middle" fill="#94a3b8" fontSize="10">S3 + versioned weights</text>
                    <text x="890" y="540" textAnchor="middle" fill="#94a3b8" fontSize="10">A/B test configs</text>
                    <text x="890" y="558" textAnchor="middle" fill="#fbbf24" fontSize="9">Blue-green deploy</text>

                    {/* Arrows: Support -> Inference */}
                    <line x1="160" y1="475" x2="200" y2="422" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrow-ai-orange)" />
                    <line x1="410" y1="475" x2="320" y2="422" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrow-ai-orange)" />
                    <text x="260" y="455" textAnchor="middle" fill="#94a3b8" fontSize="8">retrieved context</text>

                    {/* Telemetry arrow from Post-Processing */}
                    <line x1="790" y1="420" x2="700" y2="473" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#arrow-ai-orange)" />
                    <text x="760" y="450" fill="#94a3b8" fontSize="8">events</text>
                  </svg>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 28, marginBottom: 16 }}>
                  Layer-by-Layer Reasoning
                </h3>

                <div className="step-flow" style={{ marginTop: 20 }}>
                  {[
                    {
                      title: 'Client Layer (IDE Plugin + Context Collector)',
                      desc: 'The IDE plugin listens for keystrokes, cursor movements, and file changes. On each trigger (debounced to 150ms), it invokes the Context Collector which extracts: (1) prefix — code before the cursor, (2) suffix — code after the cursor (for fill-in-middle), (3) language identifier, (4) file path, (5) recently edited files. The context payload is sent to the backend via gRPC streaming. Why gRPC over REST? gRPC supports bidirectional streaming and binary serialization (protobuf), reducing payload size by 30-50% vs JSON and enabling server-push of streamed tokens without polling.',
                    },
                    {
                      title: 'Edge Layer (API Gateway)',
                      desc: 'The API Gateway handles authentication (validate JWT from IDE plugin), rate limiting (per user, per subscription tier), request deduplication (if a new request arrives while one is in-flight, cancel the old one — the user has typed more characters and the old suggestion is stale), and intelligent routing (inline requests to the fast-model cluster, chat requests to the large-model cluster). Built on Nginx or Envoy with custom Lua/WASM filters.',
                    },
                    {
                      title: 'Inference Layer (Dual Model Pools)',
                      desc: 'Two separate GPU clusters. The inline pool runs a 1B-7B parameter code model optimized for fill-in-middle (FIM) completion with speculative decoding. The chat pool runs a 15B-34B parameter instruct-tuned model for conversational code generation. Both use vLLM or TensorRT-LLM for optimized serving with continuous batching and PagedAttention for efficient KV-cache management. Post-processing filters run on CPU alongside each inference node.',
                    },
                    {
                      title: 'Support Services Layer',
                      desc: 'Four supporting systems: (1) Codebase Index — stores AST-derived code chunks and their vector embeddings for RAG retrieval. (2) Embedding Store — distributed vector database (Elasticsearch with dense_vector or pgvector) supporting sub-20ms ANN search. (3) Telemetry Pipeline — Kafka-based event streaming for 3B daily events feeding dashboards and model retraining. (4) Model Registry — versioned model weights in S3 with A/B test configuration for canary deployments of new model versions.',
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

          {/* ============ CODE CONTEXT WINDOW ============ */}
          <section id="context-window">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📐</span>
                  Code Context Window and Repository Understanding
                </h2>
                <p>
                  The context window is the single most important input to the model. A poorly constructed
                  context produces irrelevant suggestions regardless of model quality. A well-constructed
                  context with a mediocre model outperforms a frontier model with poor context. This
                  section explains how we assemble optimal context under tight token budgets.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Context Budget Allocation
                </h3>
                <p>
                  For inline completions, we typically use a model with an 8K-16K token context window.
                  For chat, 32K-128K tokens. The budget must be allocated strategically:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Context Source</th>
                        <th>Token Budget (Inline)</th>
                        <th>Token Budget (Chat)</th>
                        <th>Why This Allocation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Prefix (code before cursor)</td>
                        <td><code>2,048-4,096</code></td>
                        <td><code>4,096-8,192</code></td>
                        <td>Most important signal. The model needs to see what the developer has written to continue it coherently. Truncate from the beginning of the file, keeping the nearest code.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Suffix (code after cursor)</td>
                        <td><code>1,024-2,048</code></td>
                        <td><code>2,048-4,096</code></td>
                        <td>Critical for fill-in-middle. Knowing what comes AFTER the cursor lets the model generate code that flows into the existing structure. Without suffix, the model cannot close brackets, match patterns, or align with downstream logic.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Imported module signatures</td>
                        <td><code>1,024-2,048</code></td>
                        <td><code>4,096-8,192</code></td>
                        <td>Type signatures and function headers from imported modules. The model needs to know that "db.query()" expects a SQL string and returns a Promise of Row arrays. Without this, suggestions will have incorrect API usage.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Related file snippets (RAG)</td>
                        <td><code>1,024-2,048</code></td>
                        <td><code>8,192-16,384</code></td>
                        <td>Snippets retrieved from the codebase index that are semantically similar to the current context. For example, if writing a new API endpoint, retrieve existing endpoints as examples of the project coding patterns.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>System prompt and instructions</td>
                        <td><code>256-512</code></td>
                        <td><code>512-2,048</code></td>
                        <td>Language-specific instructions, formatting preferences, and safety guidelines. Kept minimal for inline to maximize code context.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Fill-in-Middle (FIM) Format
                </h3>
                <p>
                  Standard autoregressive LLMs predict the <em>next</em> token given a prefix. But code
                  completion often requires predicting code <em>in the middle</em> of existing code — for
                  example, filling in a function body between the signature and the closing brace. The
                  Fill-in-Middle (FIM) training objective solves this.
                </p>
                <div className="code-block">
                  <div className="code-block__header">
                    <span className="code-block__language">FIM Prompt Format</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`<|fim_prefix|>
def calculate_shipping_cost(weight: float, distance: float) -> float:
    """Calculate shipping cost based on weight and distance."""
    base_rate = 5.99
<|fim_suffix|>
    if total < 0:
        raise ValueError("Shipping cost cannot be negative")
    return round(total, 2)
<|fim_middle|>
    # MODEL GENERATES THIS PART:
    weight_charge = weight * 0.50
    distance_charge = distance * 0.02
    total = base_rate + weight_charge + distance_charge`}</pre>
                  </div>
                </div>
                <p style={{ marginTop: 16 }}>
                  The model is trained with a special objective: given prefix and suffix, predict the
                  middle. During training, random spans of code are extracted and the model learns to
                  reconstruct them. This is what makes the difference between a code-specific model and a
                  general-purpose LLM — general models only predict left-to-right and cannot leverage the
                  suffix context.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Repository-Level Understanding
                </h3>
                <p>
                  Beyond the current file, the system builds a persistent understanding of the repository:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '🌳',
                      title: 'AST Parsing',
                      desc: 'Parse every file into an Abstract Syntax Tree. Extract function signatures, class definitions, type annotations, and export declarations. This structured representation lets us retrieve "the interface definition for UserService" rather than "the file that mentions UserService somewhere."',
                    },
                    {
                      icon: '🔗',
                      title: 'Import Graph',
                      desc: 'Build a dependency graph from import/require statements. When a developer edits handler.ts, the system knows it imports from service.ts and types.ts, and can proactively include their type signatures in the context without waiting for RAG retrieval.',
                    },
                    {
                      icon: '📊',
                      title: 'Symbol Table',
                      desc: 'Maintain a project-wide symbol table mapping every function, class, variable, and type to its definition location and signature. This enables jump-to-definition-aware suggestions — the model knows that "db" refers to a PostgreSQL client, not a MongoDB client.',
                    },
                    {
                      icon: '🕐',
                      title: 'Recency Weighting',
                      desc: 'Files edited recently are weighted higher in context selection. If a developer just modified the User model, suggestions in the controller should reflect those changes. A least-recently-used cache of file contents ensures freshness without re-reading the filesystem on every keystroke.',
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
                    <strong>Context Window Sizes Across Models</strong>
                    <br />
                    StarCoder2 (3B/7B/15B): 8,192 tokens. CodeLlama (7B/13B/34B): 16,384 tokens (extended to
                    100K with RoPE scaling). GPT-4 Turbo: 128,000 tokens. DeepSeek-Coder-V2: 128,000 tokens.
                    Larger windows allow more context but increase inference latency linearly (attention is
                    O(n squared) without optimizations like FlashAttention). For inline completions, 8K-16K is the
                    sweet spot — enough context for meaningful suggestions without blowing the latency budget.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ LLM ARCHITECTURE ============ */}
          <section id="llm-architecture">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🧬</span>
                  LLM Architecture for Code Generation
                </h2>
                <p>
                  Code generation models are not just text models fine-tuned on code. They have
                  fundamental architectural differences optimized for the unique properties of
                  programming languages — structured syntax, long-range dependencies, and
                  multi-file coherence.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Code-Specific Tokenizers
                </h3>
                <p>
                  General-purpose tokenizers (GPT-4's cl100k_base, for example) are optimized for natural
                  language. They split code inefficiently — a common identifier like{' '}
                  <code>getUserById</code> might become 3-4 tokens, and indentation whitespace consumes
                  tokens wastefully. Code-specific tokenizers solve this:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>General Tokenizer</th>
                        <th>Code-Specific Tokenizer</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Indentation</td>
                        <td>4 spaces = 1-4 tokens</td>
                        <td>4 spaces = 1 token (special indent token)</td>
                        <td>30-40% fewer tokens for Python/YAML. More code fits in the context window.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CamelCase identifiers</td>
                        <td>getUserById = 3 tokens</td>
                        <td>getUserById = 1-2 tokens</td>
                        <td>Function names and variable names are treated as coherent units, improving prediction.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Common patterns</td>
                        <td>if (err != nil) = 5 tokens</td>
                        <td>Frequently occurring patterns merged = 2-3 tokens</td>
                        <td>Language idioms are learned as atomic units. The model is more likely to complete them correctly.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vocabulary size</td>
                        <td>100K tokens (mostly English words)</td>
                        <td>49K-64K tokens (balanced code + NL)</td>
                        <td>Smaller vocabulary = smaller embedding layer = faster inference. Quality maintained because code has a more regular structure than natural language.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Model Architecture Choices
                </h3>
                <p>
                  The code LLM landscape has converged on decoder-only transformers, but with key
                  variations for different use cases:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Model Tier</th>
                        <th>Parameters</th>
                        <th>Use Case</th>
                        <th>Throughput</th>
                        <th>GPU Requirement</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Tiny (distilled)</td>
                        <td>1B-3B</td>
                        <td>Single-line completions, bracket closing, variable naming</td>
                        <td>400-800 tok/s</td>
                        <td>Single T4 (16GB) or L4 (24GB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small</td>
                        <td>7B</td>
                        <td>Multi-line inline completions, function bodies</td>
                        <td>150-300 tok/s</td>
                        <td>Single A10G (24GB) or L40 (48GB)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Medium</td>
                        <td>15B-34B</td>
                        <td>Chat code generation, complex refactoring, multi-file edits</td>
                        <td>40-100 tok/s</td>
                        <td>Single A100 (80GB) or 2x A10G</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Large</td>
                        <td>70B+</td>
                        <td>Autonomous agents, architecture planning, complex reasoning</td>
                        <td>15-40 tok/s</td>
                        <td>2-4x A100 (tensor parallelism)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Speculative Decoding for Low Latency
                </h3>
                <p>
                  Even with a 7B model, generating 40 tokens takes approximately 130-260ms (at 150-300 tok/s).
                  To push latency even lower, we use <strong>speculative decoding</strong>:
                </p>
                <ul className="inline-list">
                  <li>A tiny draft model (1B params, 600+ tok/s) generates N candidate tokens quickly.</li>
                  <li>The larger target model (7B) verifies all N tokens in a single forward pass (batched verification is nearly free compared to sequential generation).</li>
                  <li>If the draft model is correct for the first K tokens (typically K is 3-6 out of N is 8), those tokens are accepted instantly. Only the remaining tokens need regeneration.</li>
                  <li>Net effect: 2-3x speedup in token generation with identical output quality. The target model is the final arbiter — speculative decoding never reduces quality.</li>
                </ul>

                <div className="code-block" style={{ marginTop: 16 }}>
                  <div className="code-block__header">
                    <span className="code-block__language">Speculative Decoding (Conceptual)</span>
                  </div>
                  <div className="code-block__body">
                    <pre>{`# Speculative decoding pseudocode
def speculative_generate(draft_model, target_model, prompt, n_spec=8):
    tokens = []
    while not done:
        # Step 1: Draft model generates n_spec tokens quickly
        draft_tokens = draft_model.generate(prompt + tokens, n=n_spec)

        # Step 2: Target model verifies ALL draft tokens in ONE forward pass
        target_probs = target_model.forward(prompt + tokens + draft_tokens)

        # Step 3: Accept tokens where draft agrees with target
        for i, (draft_tok, target_prob) in enumerate(zip(draft_tokens, target_probs)):
            if accept(draft_tok, target_prob):  # rejection sampling
                tokens.append(draft_tok)
            else:
                tokens.append(sample(target_prob))  # resample from target
                break  # reject remaining draft tokens

    return tokens  # Quality identical to target model, 2-3x faster`}</pre>
                  </div>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🧠</span>
                  <div className="note__content">
                    <strong>Training Data for Code Models</strong>
                    <br />
                    Code models are typically trained on: (1) The Stack v2 — 600+ GB of permissively licensed
                    code from GitHub, (2) curated high-quality repositories (top-starred, well-documented projects),
                    (3) code-related text (Stack Overflow, documentation, tutorials), and (4) synthetic data
                    (LLM-generated code problems and solutions for instruction tuning). The{' '}
                    <TechTooltip techId="pytorch">PyTorch</TechTooltip>-based training pipeline typically runs
                    on 256-2048 GPUs for 2-4 weeks.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ IDE INTEGRATION ============ */}
          <section id="ide-integration">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">⚡</span>
                  IDE Integration and Real-Time Completion Pipeline
                </h2>
                <p>
                  The completion pipeline is the critical path — the sequence of operations between a
                  developer pressing a key and seeing a suggestion appear as ghost text. Every millisecond
                  matters. Here we dissect the pipeline stage by stage with timing budgets.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  End-to-End Latency Budget (300ms total)
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Stage</th>
                        <th>Budget</th>
                        <th>What Happens</th>
                        <th>Optimization</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Debounce</td>
                        <td><code>75-150ms</code></td>
                        <td>Wait for the developer to pause typing. If a new keystroke arrives within the debounce window, reset the timer. This prevents sending a request for every single character.</td>
                        <td>Adaptive debounce: shorter (75ms) when typing slowly, longer (150ms) when typing fast. This reduces wasted requests by 60-70%.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Context Assembly</td>
                        <td><code>10-30ms</code></td>
                        <td>Extract prefix/suffix, read recently opened files from cache, query local symbol table for imported types, format the FIM prompt.</td>
                        <td>Pre-compute and cache file contents on file-open and file-save events. The context collector never reads from disk on the hot path — only from an in-memory cache.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Round-Trip</td>
                        <td><code>20-80ms</code></td>
                        <td>Send context to API Gateway, receive streamed tokens. Latency depends on user location relative to inference cluster.</td>
                        <td>Multi-region inference clusters (US-East, EU-West, AP-Southeast). Edge routing via DNS. gRPC with HTTP/2 multiplexing eliminates connection overhead.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Gateway Processing</td>
                        <td><code>5-10ms</code></td>
                        <td>JWT validation, rate limit check, request routing, in-flight deduplication.</td>
                        <td>JWT validation uses cached public keys (no network call). Rate limit check uses local Redis replica. Both are sub-millisecond with warm caches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Model Inference</td>
                        <td><code>80-200ms</code></td>
                        <td>Tokenize input, run forward pass(es), generate 20-50 output tokens, detokenize.</td>
                        <td>Continuous batching (vLLM), speculative decoding, FP16/INT8 quantization, FlashAttention-2 for O(n) attention instead of O(n-squared). KV-cache reuse for repeated prefixes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-Processing</td>
                        <td><code>3-8ms</code></td>
                        <td>Secret detection (regex scan), license check (bloom filter), syntax validation (incremental parser).</td>
                        <td>Filters run in parallel, not sequentially. Bloom filter for license check gives O(1) lookup. Regex is compiled and cached.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Rendering</td>
                        <td><code>5-10ms</code></td>
                        <td>IDE plugin receives tokens, applies syntax highlighting, renders as grey ghost text at cursor position.</td>
                        <td>First token renders immediately (streaming). Subsequent tokens append without full re-render. No layout thrash.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Request Cancellation and Deduplication
                </h3>
                <p>
                  Developers type fast. A 60 WPM typist generates approximately 5 characters per second.
                  Without deduplication, every character triggers a completion request, creating 5 QPS per
                  user and wasting GPU cycles on stale requests. The solution is a multi-level cancellation
                  strategy:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Client-Side Debouncing',
                      desc: 'The IDE plugin waits 75-150ms after the last keystroke before sending a request. If the developer types continuously, only the final state is sent. This eliminates 60-70% of potential requests.',
                    },
                    {
                      title: 'In-Flight Cancellation',
                      desc: 'If a new request arrives while the previous one is still in-flight (waiting for model inference), the client sends a gRPC cancellation signal. The API Gateway propagates the cancellation to the inference server, which aborts the generation and frees the GPU slot for the next request. Without this, stale requests would occupy GPU capacity.',
                    },
                    {
                      title: 'Server-Side Deduplication',
                      desc: 'The API Gateway maintains a per-user in-flight request map. If two requests arrive from the same user within 50ms (network race condition), only the latest is forwarded. The earlier request receives an empty response.',
                    },
                    {
                      title: 'Smart Triggering',
                      desc: 'Not every keystroke should trigger a completion. The plugin uses heuristics: trigger after typing a function name, after a dot (member access), after a newline at the end of a statement, or after a comment. Do NOT trigger in the middle of a string literal, inside a comment, or while the developer is actively deleting code.',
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
                  Multi-Line vs. Single-Line Suggestion Strategy
                </h3>
                <p>
                  Not every completion should be multi-line. Suggesting 10 lines when the developer
                  only needs to close a bracket is annoying. The system uses a <strong>suggestion length
                  classifier</strong>:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Trigger Context</th>
                        <th>Suggestion Type</th>
                        <th>Max Tokens</th>
                        <th>Latency Target</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>After a dot (obj.)</td>
                        <td>Single token (method name)</td>
                        <td>5-10</td>
                        <td>Under 150ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>End of statement</td>
                        <td>Single line</td>
                        <td>20-40</td>
                        <td>Under 250ms</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>After function signature</td>
                        <td>Multi-line (full body)</td>
                        <td>50-200</td>
                        <td>Under 500ms (first line under 300ms via streaming)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>After a docstring/comment</td>
                        <td>Full function implementation</td>
                        <td>100-500</td>
                        <td>Under 2s (streamed)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--success" style={{ marginTop: 20 }}>
                  <span className="note__icon">✅</span>
                  <div className="note__content">
                    <strong>Why Streaming Matters</strong>
                    <br />
                    For multi-line suggestions, waiting for the full generation (500ms-2s) before showing
                    anything would feel laggy. Instead, we stream tokens as they are generated. The first
                    line appears in under 300ms, and subsequent lines append progressively. The developer
                    can accept the partial suggestion (Tab key) at any point. This makes a 1-second
                    generation feel instant because the user sees content appearing immediately.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ CODE RETRIEVAL & RAG ============ */}
          <section id="code-retrieval">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔍</span>
                  Code Retrieval and RAG for Codebase Context
                </h2>
                <p>
                  Without retrieval, the model only sees the current file. With retrieval, it understands
                  the entire repository — project conventions, custom types, internal APIs, and coding
                  patterns. This is the difference between a generic autocomplete and a codebase-aware
                  assistant. We implement Retrieval-Augmented Generation (RAG) specifically designed for
                  code.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Indexing Pipeline
                </h3>
                <p>
                  When a developer connects a repository, the indexing pipeline processes it into a
                  searchable format:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Repository Cloning and File Filtering',
                      desc: 'Clone the repository (or read from local workspace). Filter out non-code files (images, binaries, lock files, node_modules, build outputs). Apply .gitignore rules. A typical 100K-file monorepo reduces to 10K-30K code files after filtering.',
                    },
                    {
                      title: 'AST-Aware Chunking',
                      desc: 'Unlike naive text chunking (split every 512 tokens), we parse each file into an AST and chunk at semantic boundaries: function definitions, class definitions, method boundaries. Each chunk is a self-contained unit of code with its own docstring, type annotations, and imports. This produces chunks that are meaningful for retrieval — a function chunk can be understood without its surrounding context.',
                    },
                    {
                      title: 'Embedding Generation',
                      desc: <>Each code chunk is embedded into a 768-dimensional vector using a code-specific embedding model (e.g., CodeBERT, StarEncoder, or a custom model). The embedding captures semantic meaning — two functions that implement sorting will have similar embeddings even if they use different variable names. Embeddings are stored in <TechTooltip techId="elasticsearch">Elasticsearch</TechTooltip> with dense_vector fields or a dedicated vector store.</>,
                    },
                    {
                      title: 'Metadata Extraction',
                      desc: 'For each chunk, extract metadata: file path, language, function name, class name, import dependencies, git blame (last modifier), and test coverage status. This metadata enables filtered retrieval — "find functions in the auth module that were modified in the last week."',
                    },
                    {
                      title: 'Incremental Updates',
                      desc: 'On every git push or file save, only re-index changed files. Use git diff to identify modified files, re-parse and re-embed only those chunks. For a typical commit touching 5-10 files, incremental indexing takes under 2 seconds. Full re-indexing only runs on initial setup or major refactors.',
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
                  Retrieval at Query Time
                </h3>
                <p>
                  When the developer triggers a completion, the retrieval pipeline runs in parallel
                  with context assembly (not sequentially — this is critical for latency):
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Retrieval Method</th>
                        <th>Latency</th>
                        <th>What It Finds</th>
                        <th>When to Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Vector Similarity (ANN)</td>
                        <td><code>10-20ms</code></td>
                        <td>Semantically similar code chunks — functions that do similar things, even with different names</td>
                        <td>Always. This is the primary retrieval method. Uses HNSW index for approximate nearest neighbor search.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Keyword/BM25 Search</td>
                        <td><code>5-10ms</code></td>
                        <td>Exact matches for identifiers, class names, function names referenced in the current code</td>
                        <td>When the current code references a specific identifier (e.g., UserRepository). Vector search might miss exact name matches.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Import Graph Traversal</td>
                        <td><code>1-3ms</code></td>
                        <td>Type signatures and function headers from directly imported modules</td>
                        <td>Always. The import graph is pre-computed and cached in memory. This is the fastest and most relevant retrieval signal.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Recently Edited Files</td>
                        <td><code>1-2ms</code></td>
                        <td>Content of files the developer edited in the last 10 minutes</td>
                        <td>Always. Recent edits are the strongest signal of what the developer is working on. Cached in memory by the IDE plugin.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ marginTop: 16 }}>
                  The retrieval results are <strong>ranked and deduplicated</strong>, then the top-K chunks
                  (typically K equals 3-5 for inline, 5-15 for chat) are inserted into the context window
                  along with the prefix and suffix. The ranking considers: (1) vector similarity score,
                  (2) file proximity (same directory scores higher), (3) recency of last edit, and
                  (4) import relationship to the current file.
                </p>

                <div className="note note--info" style={{ marginTop: 20 }}>
                  <span className="note__icon">💡</span>
                  <div className="note__content">
                    <strong>Hybrid Search: Why Both Vector and Keyword?</strong>
                    <br />
                    Vector search excels at semantic similarity ("find code that does authentication" even if
                    the word "authentication" never appears). But it can miss exact identifier matches — if
                    your code calls <code>processPayment()</code>, vector search might return{' '}
                    <code>handleTransaction()</code> as more similar, when you actually need the exact
                    definition of <code>processPayment()</code>. BM25 keyword search catches these exact
                    matches. Combining both (hybrid search with reciprocal rank fusion) gives the best of
                    both worlds: semantic understanding plus exact matching.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ SAFETY & SECURITY ============ */}
          <section id="safety-security">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">🔒</span>
                  Safety and Security
                </h2>
                <p>
                  A code assistant has unique security challenges that distinguish it from other AI
                  products. The model has been trained on billions of lines of public code, some of
                  which contains hardcoded secrets, copyleft-licensed code, and insecure patterns. Every
                  suggestion must pass through safety filters before reaching the developer.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Secret Detection Pipeline
                </h3>
                <p>
                  The model may generate code containing patterns that resemble real API keys, passwords,
                  or connection strings — either memorized from training data or hallucinated. The secret
                  detection filter catches these before they reach the IDE:
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Secret Type</th>
                        <th>Detection Pattern</th>
                        <th>Action</th>
                        <th>False Positive Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>AWS Access Keys</td>
                        <td><code>AKIA[0-9A-Z]&#123;16&#125;</code></td>
                        <td>Replace with placeholder: AKIA_YOUR_KEY_HERE</td>
                        <td>Under 0.1% (pattern is very specific)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GitHub Tokens</td>
                        <td><code>ghp_[a-zA-Z0-9]&#123;36&#125;</code></td>
                        <td>Replace with environment variable reference: os.environ["GITHUB_TOKEN"]</td>
                        <td>Under 0.01%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Generic Passwords</td>
                        <td>Entropy analysis on string literals assigned to password/secret variables</td>
                        <td>Replace high-entropy strings with placeholder or env var reference</td>
                        <td>2-5% (entropy heuristic is less precise)</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Connection Strings</td>
                        <td>URI patterns with credentials: <code>postgres://user:pass@host</code></td>
                        <td>Replace credentials portion with env var interpolation</td>
                        <td>Under 0.5%</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Private Keys</td>
                        <td>BEGIN RSA/EC/OPENSSH PRIVATE KEY headers</td>
                        <td>Block entire suggestion, log incident</td>
                        <td>Under 0.01%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  License Compliance
                </h3>
                <p>
                  When the model generates code that is a near-verbatim copy of training data, it may
                  reproduce code under restrictive licenses (GPL, AGPL). If this code enters a proprietary
                  codebase, it creates legal liability. The compliance pipeline addresses this:
                </p>
                <ul className="inline-list">
                  <li>
                    <strong>Training data deduplication:</strong> Before training, remove near-duplicate
                    code across the training corpus. This reduces memorization of specific code blocks.
                    MinHash-based deduplication reduces the training set by 10-30%.
                  </li>
                  <li>
                    <strong>Output matching filter:</strong> After generation, compare the output against
                    a bloom filter of 150-character shingles from copyleft-licensed code. If more than
                    3 consecutive lines match a known copyleft snippet, the suggestion is either blocked
                    or annotated with the source license. Bloom filter size: approximately 2GB for the
                    full training corpus.
                  </li>
                  <li>
                    <strong>License attribution:</strong> When a match is detected, attach a comment with
                    the source repository and license type. The developer can then decide whether to use
                    the suggestion. This is similar to GitHub Copilot's "public code filter" feature.
                  </li>
                  <li>
                    <strong>User-configurable policy:</strong> Enterprise customers can set policies —
                    "block all suggestions matching copyleft code," "allow with attribution," or
                    "allow all." This is stored in the user's subscription settings and enforced at the
                    API Gateway level.
                  </li>
                </ul>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Insecure Code Pattern Detection
                </h3>
                <p>
                  The model may suggest code with security vulnerabilities — SQL injection, XSS,
                  hardcoded credentials, or insecure deserialization. A static analysis post-filter
                  catches the most common patterns:
                </p>
                <div className="grid grid--2" style={{ marginTop: 16 }}>
                  {[
                    {
                      icon: '💉',
                      title: 'SQL Injection',
                      desc: 'Detect string concatenation in SQL queries (f"SELECT * FROM users WHERE id = {user_id}"). Suggest parameterized queries instead. Catches 90%+ of injection patterns via AST analysis of the generated code.',
                    },
                    {
                      icon: '🌐',
                      title: 'XSS Vulnerabilities',
                      desc: 'Detect unsanitized user input rendered in HTML templates (innerHTML = userInput). Suggest DOMPurify or framework-provided escaping. Pattern matching on DOM manipulation APIs.',
                    },
                    {
                      icon: '🔓',
                      title: 'Insecure Crypto',
                      desc: 'Detect usage of deprecated algorithms (MD5, SHA1 for passwords, ECB mode). Suggest bcrypt/argon2 for passwords, AES-GCM for encryption. Lookup table of insecure function names.',
                    },
                    {
                      icon: '📂',
                      title: 'Path Traversal',
                      desc: 'Detect file operations using unsanitized user input (open(user_path)). Suggest path sanitization and chroot. Pattern matching on file I/O functions with variable arguments.',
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
                    <strong>Enterprise Data Privacy</strong>
                    <br />
                    Enterprise customers require guarantees that their code is never used for model training
                    and never stored beyond the request lifecycle. The architecture addresses this with:
                    (1) zero-retention policy — code context is discarded after response generation, never
                    logged, (2) tenant isolation — enterprise traffic routes to dedicated inference instances,
                    not shared pools, (3) VPC deployment option — the inference cluster runs inside the
                    customer's cloud account, code never leaves their network, (4) SOC 2 Type II certification
                    for the SaaS offering. This is not optional for enterprise adoption — it is a hard
                    requirement.
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </section>

          {/* ============ EVALUATION & QUALITY METRICS ============ */}
          <section id="evaluation">
            <AnimatedSection>
              <div className="content-section">
                <h2 className="content-section__title">
                  <span className="content-section__title-icon">📊</span>
                  Evaluation and Quality Metrics
                </h2>
                <p>
                  An AI code assistant without rigorous evaluation is flying blind. We need metrics that
                  capture both <em>offline</em> quality (how well does the model generate code in
                  benchmarks?) and <em>online</em> quality (do real developers actually accept the
                  suggestions?). The gap between offline and online metrics is where most teams stumble.
                </p>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 24, marginBottom: 16, color: '#60a5fa' }}>
                  Offline Evaluation Benchmarks
                </h3>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Benchmark</th>
                        <th>What It Measures</th>
                        <th>Typical Scores</th>
                        <th>Limitations</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>HumanEval (pass@1)</td>
                        <td>164 Python function problems. Model generates function body from docstring. Evaluated by running unit tests.</td>
                        <td>GPT-4: ~87%, CodeLlama-34B: ~48%, StarCoder2-7B: ~35%</td>
                        <td>Only Python. Simple, self-contained functions. Does not test multi-file or real-world code.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MBPP (pass@1)</td>
                        <td>974 crowd-sourced Python problems. Broader than HumanEval, includes edge cases.</td>
                        <td>GPT-4: ~83%, CodeLlama-34B: ~55%, StarCoder2-7B: ~42%</td>
                        <td>Still single-function, single-language. No repository context needed.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>MultiPL-E</td>
                        <td>HumanEval translated to 18+ languages. Tests multi-language capability.</td>
                        <td>Varies by language. Rust/Go typically 20-30% lower than Python for same model.</td>
                        <td>Direct translation may not reflect idiomatic patterns in each language.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>CrossCodeEval</td>
                        <td>Code completion requiring cross-file context. Tests repository-level understanding.</td>
                        <td>Models with RAG score 15-25% higher than without.</td>
                        <td>Newer benchmark, limited adoption. But most representative of real-world usage.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  Online (Production) Metrics
                </h3>
                <p>
                  Offline benchmarks measure model capability. Online metrics measure real-world impact.
                  The gap is significant — a model with 50% HumanEval might have 35% acceptance rate in
                  production because real code is messier, more contextual, and developers are pickier.
                </p>
                <div className="table-wrapper" style={{ marginTop: 12 }}>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Definition</th>
                        <th>Target</th>
                        <th>Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Acceptance Rate</td>
                        <td>Percentage of shown suggestions that the developer accepts (Tab key)</td>
                        <td><code>30-40%</code></td>
                        <td>The primary quality metric. Below 25%, developers disable the feature (too many bad suggestions). Above 40%, likely undercounting rejections.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Persistence Rate</td>
                        <td>Percentage of accepted suggestions still present in the code 5 minutes later (not immediately deleted or rewritten)</td>
                        <td><code>70-85%</code></td>
                        <td>Acceptance alone is misleading — developers sometimes accept, then immediately edit. Persistence measures actual usefulness.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Completion Percentage of Code (CPC)</td>
                        <td>Percentage of a developer's total code that originated from accepted suggestions</td>
                        <td><code>25-45%</code></td>
                        <td>The ultimate productivity metric. GitHub reports Copilot generates ~46% of code for Java, ~40% for Python. Higher CPC = more developer productivity.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Edit Distance</td>
                        <td>Levenshtein distance between the accepted suggestion and the final code (after developer edits)</td>
                        <td><code>Under 15%</code></td>
                        <td>Low edit distance means the suggestion was nearly perfect. High edit distance means the developer accepted but rewrote most of it — the suggestion was a rough draft, not a final answer.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Time to Accept</td>
                        <td>Milliseconds between suggestion appearing and developer pressing Tab</td>
                        <td><code>500ms-3s</code></td>
                        <td>Very fast acceptance (under 300ms) suggests the developer is blindly accepting without reading — a quality risk. Very slow (over 5s) suggests the suggestion required too much review.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Latency (p50/p95/p99)</td>
                        <td>End-to-end time from keystroke to suggestion rendered</td>
                        <td><code>p50: 200ms, p95: 300ms, p99: 500ms</code></td>
                        <td>If p95 exceeds 500ms, developers perceive lag and disable inline suggestions. Latency is not a nice-to-have — it directly impacts acceptance rate.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 32, marginBottom: 16, color: '#60a5fa' }}>
                  A/B Testing and Model Iteration
                </h3>
                <p>
                  New model versions are deployed via canary rollout to measure real-world impact before
                  full deployment:
                </p>
                <div className="step-flow" style={{ marginTop: 16 }}>
                  {[
                    {
                      title: 'Shadow Evaluation',
                      desc: 'Run the new model in shadow mode — generate suggestions but do not show them to users. Compare new model suggestions against what the current model generated. Compute offline metrics (BLEU, exact match, pass@1 on a held-out test set). Gate: new model must match or exceed current model on all offline metrics.',
                    },
                    {
                      title: 'Canary Deployment (1% traffic)',
                      desc: 'Route 1% of users to the new model. Monitor acceptance rate, latency, error rate, and crash rate for 24 hours. Gate: no regression greater than 2% on any metric, no increase in error rate.',
                    },
                    {
                      title: 'Staged Rollout (10% / 50% / 100%)',
                      desc: 'Gradually increase traffic to the new model. At each stage, measure online metrics with statistical significance (typically need 100K+ suggestions per variant for reliable A/B test results). Gate: acceptance rate improvement is statistically significant (p < 0.05).',
                    },
                    {
                      title: 'Rollback Capability',
                      desc: 'The model registry maintains the last 3 model versions. If the new model shows regression after full rollout (sometimes detected only after days when rare languages are affected), rollback to the previous version takes under 5 minutes. Model weights are pre-loaded on all GPU instances.',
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
                    <strong>The Feedback Loop</strong>
                    <br />
                    Telemetry data (which suggestions were accepted, rejected, or edited) feeds back into
                    model training. Accepted suggestions are positive examples; rejections followed by the
                    developer typing different code are (input, preferred_output) pairs for RLHF or DPO
                    training. This creates a virtuous cycle: better model yields more acceptances yields
                    more training data yields better model. The telemetry pipeline built on{' '}
                    <TechTooltip techId="kafka">Kafka</TechTooltip> ingests 3B events/day and feeds a{' '}
                    <TechTooltip techId="postgresql">PostgreSQL</TechTooltip>-backed analytics warehouse
                    with nightly aggregation jobs.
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
                  estimation. GPU inference scaling is fundamentally different from traditional web
                  application scaling — GPUs are expensive, slow to provision, and memory-constrained.
                </p>

                <div className="grid grid--2" style={{ marginTop: 20 }}>
                  {[
                    {
                      icon: '🎮',
                      title: 'GPU Cluster Auto-Scaling',
                      desc: <>Inline completion pool scales from 300 to 600 GPU instances based on QPS. Scaling signal: request queue depth exceeding 50ms wait time. Scale-up takes 2-5 minutes (GPU instances are pre-warmed with model weights loaded). Scale-down is slower (15-minute cooldown) to avoid thrashing. <TechTooltip techId="kubernetes">Kubernetes</TechTooltip> with custom GPU-aware HPA manages the scaling.</>,
                    },
                    {
                      icon: '⚡',
                      title: 'Continuous Batching',
                      desc: 'Traditional batching waits for N requests before processing. Continuous batching (vLLM, TensorRT-LLM) processes requests as they arrive, sharing GPU compute across concurrent requests. A single A100 can serve 4-8 concurrent requests with continuous batching vs. 1 with naive sequential processing. This is the single most impactful optimization.',
                    },
                    {
                      icon: '🧊',
                      title: 'KV-Cache Management',
                      desc: 'Transformer inference caches key-value tensors from previous tokens to avoid recomputation. PagedAttention (vLLM) manages KV-cache like virtual memory pages — allocating and freeing cache blocks dynamically. This increases GPU memory utilization from 50-60% (naive allocation) to 90%+, enabling 2x more concurrent requests per GPU.',
                    },
                    {
                      icon: '🌐',
                      title: 'Multi-Region Inference',
                      desc: 'GPU clusters deployed in US-East, EU-West, and AP-Southeast. Developers are routed to the nearest region via DNS-based routing. Each region is independent — no cross-region data flow on the critical path. If a region goes down, traffic fails over to the next-nearest region (additional 50-100ms latency, but still functional).',
                    },
                    {
                      icon: '📦',
                      title: 'Model Quantization',
                      desc: <>INT8 quantization reduces model size by 50% (7B model: 14GB FP16 becomes 7GB INT8) with under 2% quality degradation. INT4 (GPTQ, AWQ) reduces further to 3.5GB with 3-5% quality loss. Quantization enables serving on cheaper GPUs (T4 instead of A100) and fitting more concurrent requests per GPU. The <TechTooltip techId="pytorch">PyTorch</TechTooltip> quantization pipeline runs offline during model preparation.</>,
                    },
                    {
                      icon: '💾',
                      title: 'Prompt Caching',
                      desc: <>Developers working in the same file send similar prefixes on consecutive requests. <TechTooltip techId="redis">Redis</TechTooltip>-based prompt cache stores KV-cache states for common prefixes. If the new request's prefix matches a cached prefix (80%+ overlap), reuse the cached KV-cache and only compute the delta. Reduces inference latency by 40-60% for subsequent requests in the same file.</>,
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
                  Bottlenecks and Mitigations
                </h2>
                <p>
                  A senior engineer does not just design a system — they anticipate where it will break.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>GPU Memory Exhaustion</td>
                        <td>KV-cache grows with sequence length. Long files with 128K context windows can exhaust A100 memory with just 1-2 concurrent requests.</td>
                        <td>PagedAttention (virtual memory for KV-cache). Automatic context truncation when memory pressure exceeds 85%. Priority eviction of least-recently-used cache pages.</td>
                        <td>Out-of-memory crash, request failures, cascading load to other GPU instances.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Cold Start Latency</td>
                        <td>Loading a 7B model into GPU memory takes 15-30 seconds. New GPU instances cannot serve traffic immediately after provisioning.</td>
                        <td>Pre-warm pool of standby instances with models loaded. Minimum pool size never drops below 80% of average demand. Model weights stored on local NVMe SSD for fast loading.</td>
                        <td>Traffic spikes hit cold instances, causing 15-30s timeouts for the first requests. Users see errors.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Request Queue Buildup</td>
                        <td>During peak hours (US morning), QPS triples. If GPU capacity cannot scale fast enough, requests queue up, increasing latency beyond 300ms.</td>
                        <td>Graceful degradation: when queue depth exceeds threshold, reduce max output tokens (30 instead of 50), or serve single-line only. Shed load for free-tier users before paid users.</td>
                        <td>Latency exceeds 1s. Developers perceive lag and disable the extension. Churn increases.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Embedding Index Staleness</td>
                        <td>Developer commits new code but the vector index has not yet been updated. RAG retrieves outdated code chunks.</td>
                        <td>Incremental indexing on every file save (2-5s latency). Local index maintained by IDE plugin for the most recent changes, merged with server-side index at query time.</td>
                        <td>Suggestions reference deleted functions or outdated APIs. Developer trust erodes.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Telemetry Pipeline Lag</td>
                        <td>3B events/day overwhelms Kafka consumers during peak hours. Dashboards show stale acceptance rate data.</td>
                        <td>Increase Kafka partition count for parallelism. Separate real-time metrics (last 5 minutes, sampled at 10%) from batch analytics (full dataset, processed hourly). Use Prometheus for real-time, warehouse for batch.</td>
                        <td>Cannot detect quality regressions from a bad model deploy for hours. By the time it is noticed, millions of developers have been affected.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Network Partition Between Regions</td>
                        <td>Cross-region connectivity fails. US-East cannot reach the model registry or shared configuration store in US-West.</td>
                        <td>Each region is fully self-contained: local model weights cache, local config replica, local vector index. No cross-region dependencies on the critical path. Configuration syncs are eventually consistent.</td>
                        <td>Entire region goes dark for code completions. Tens of thousands of developers lose productivity.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--tip" style={{ marginTop: 20 }}>
                  <span className="note__icon">🎯</span>
                  <div className="note__content">
                    <strong>Interview Gold</strong>
                    Proactively discussing GPU-specific bottlenecks demonstrates you understand ML systems,
                    not just web systems. Say: "The biggest risk is GPU memory exhaustion during long-context
                    requests. Here is how PagedAttention solves it..." This instantly signals experience
                    with production ML serving.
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
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Small model for inline, large for chat</td>
                        <td>Sub-300ms inline latency, high-quality chat responses</td>
                        <td>Two model pipelines to maintain, inline suggestions are less sophisticated than chat</td>
                        <td>A single large model cannot meet the 300ms inline budget. A single small model produces poor chat quality. The latency requirement forces this split — there is no single-model solution at this scale.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Self-hosted models over API providers</td>
                        <td>Full control over latency, cost, and data privacy. No vendor lock-in.</td>
                        <td>Must build and maintain GPU infrastructure, model serving, and MLOps pipeline</td>
                        <td>At 12K QPS, API costs would be $5-10M/month (GPT-4 pricing). Self-hosted GPU cluster costs $1-2M/month. 5-10x cost savings, plus latency control and data sovereignty.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Code-specific model over general-purpose LLM</td>
                        <td>Better code quality, efficient tokenization, FIM support, smaller model size</td>
                        <td>Cannot handle non-code tasks (documentation writing, meeting summaries)</td>
                        <td>A 7B code model outperforms a 70B general model on code tasks because of specialized training data and tokenizer. The 10x size reduction translates directly to 10x lower serving cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>RAG over fine-tuning for codebase context</td>
                        <td>No per-customer model training, instant updates when code changes, no training infrastructure per customer</td>
                        <td>RAG retrieval adds 10-20ms latency, context window is consumed by retrieved chunks, retrieval quality depends on embedding model</td>
                        <td>Fine-tuning a model per customer (10M customers) would require 10M model copies and continuous retraining on every commit. RAG achieves 80-90% of fine-tuning quality with zero per-customer training cost.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Aggressive request cancellation</td>
                        <td>60-70% reduction in GPU utilization (most requests are cancelled before completion)</td>
                        <td>Occasionally cancel a request the user would have waited for (premature cancellation)</td>
                        <td>Without cancellation, GPU costs would be 3x higher. The occasional premature cancellation (under 5% of cases) is far cheaper than 3x GPU bills.</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600, color: '#f1f5f9' }}>Post-processing filters on critical path</td>
                        <td>Zero risk of suggesting secrets or copyleft code to users</td>
                        <td>Adds 3-8ms to every request latency, occasional false positives block valid suggestions</td>
                        <td>A single leaked API key in a suggestion could result in a data breach and massive reputational damage. The 5ms latency cost is negligible compared to the risk. False positive rate is kept under 1% to avoid user frustration.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="note note--warning" style={{ marginTop: 24 }}>
                  <span className="note__icon">⚠️</span>
                  <div className="note__content">
                    <strong>The Cost-Quality-Latency Triangle</strong>
                    <br />
                    In AI code assistant design, you can optimize for two of three dimensions:
                    <br /><br />
                    <strong>Low cost + Low latency</strong> = Small model, fast but lower quality suggestions.
                    Acceptance rate drops to 20-25%.
                    <br />
                    <strong>Low cost + High quality</strong> = Large model with batching, but latency exceeds
                    1 second. Developers disable inline suggestions.
                    <br />
                    <strong>High quality + Low latency</strong> = Large model on many GPUs. Monthly GPU bill
                    exceeds $5M. Pricing must be $20+/user/month.
                    <br /><br />
                    The dual-model approach (small for inline, large for chat) is the industry's answer to
                    this triangle — it achieves acceptable quality and latency at manageable cost by using the
                    right model for each use case.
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
                  <li><span>1.</span>"The Impact of AI on Developer Productivity: Evidence from GitHub Copilot" - Peng et al. (2023), arXiv</li>
                  <li><span>2.</span>"Efficient Memory Management for Large Language Model Serving with PagedAttention" - Kwon et al. (2023), vLLM paper</li>
                  <li><span>3.</span>"StarCoder 2 and The Stack v2: The Next Generation" - Lozhkov et al. (2024), BigCode Project</li>
                  <li><span>4.</span>"CodeLlama: Open Foundation Models for Code" - Roziere et al. (2023), Meta AI</li>
                  <li><span>5.</span>"Speculative Decoding: Exploiting Speculative Execution for Accelerating Seq2Seq Generation" - Leviathan et al. (2023)</li>
                  <li><span>6.</span>"Fill in the Middle: Language Modeling and Code Infilling" - Bavarian et al. (2022), OpenAI</li>
                  <li><span>7.</span>"Retrieval-Augmented Generation for Code Completion" - GitHub Engineering Blog (2024)</li>
                  <li><span>8.</span>"Inside GitHub Copilot: How It Works and What We've Learned" - GitHub Universe Talk (2023)</li>
                  <li><span>9.</span>"Designing Data-Intensive Applications" by Martin Kleppmann (O'Reilly) - Chapters on streaming and distributed systems</li>
                  <li><span>10.</span>"DeepSeek-Coder-V2: Breaking the Barrier of Closed-Source Models in Code Intelligence" - DeepSeek AI (2024)</li>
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

export default AICodeAssistant;